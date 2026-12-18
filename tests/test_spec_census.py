"""spec-census.py：解析、達成率、崩潰與逾時、無儀器不填數字。

用假的檢查器輸出測；不碰真的 knowledge/。整合測試（execute）用真的子程序，
但子程序是 `python -c` 的假檢查器：一支崩潰、一支逾時、一支正常。
"""
import argparse
import importlib.util
import json
import sys
from pathlib import Path

import pytest

LANG_SYNC_DIR = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync"
SPEC = importlib.util.spec_from_file_location("spec_census", LANG_SYNC_DIR / "spec-census.py")
sc = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(sc)


def M(mid):
    return next(m for m in sc.MEASURES if m["id"] == mid)


def ctx_of(tmp_path, nonhub, hub=None):
    """假分母：nonhub／hub 是 {lang: [檔名]}，路徑一律放在 Art/ 底下。"""
    hub = hub or {}
    langs = sorted(set(nonhub) | set(hub))
    return sc.Context(
        tmp_path, langs,
        nonhub={l: {f"knowledge/{l}/Art/{n}" for n in nonhub.get(l, [])} for l in langs},
        hub={l: {f"knowledge/{l}/Art/{n}" for n in hub.get(l, [])} for l in langs},
    )


def rr(key, stdout="", stderr="", rc=0, **kw):
    return sc.RunResult(key, ["fake"], rc=rc, stdout=stdout, stderr=stderr, **kw)


# ───────────── 解析與達成率 ─────────────

def test_section_parity_tsv_is_parsed_and_rate_uses_nonhub_denominator(tmp_path):
    ctx = ctx_of(tmp_path, {"en": [f"a{i}.md" for i in range(8)]}, {"en": ["_Art Hub.md"]})
    out = ("en\tknowledge/en/Art/a1.md\t10\t9\t1\tmachine\n"
           "en\tknowledge/en/Art/a2.md\t10\t8\t2\tmachine\n")
    cell = sc.evaluate_cell(M("T3a"), "en", rr("section", out, "\n缺節譯文 2 份（人寫 0）｜…", rc=1), ctx, sc.RUNS["section"])
    assert cell["status"] == sc.OK
    assert cell["failed"] == 2
    assert cell["checked"] == 8          # 分母是非 Hub 譯文檔數，Hub 不算
    assert cell["hub_total"] == 1
    assert cell["rate"] == 75.0


def test_rate_is_floored_so_any_failure_is_below_100(tmp_path):
    names = [f"a{i}.md" for i in range(30000)]
    ctx = ctx_of(tmp_path, {"en": names})
    out = "❌ knowledge/en/Art/a7.md — 1 處漢字黏著拉丁字母\n1/30000 檔命中，合計 1 處\n"
    cell = sc.evaluate_cell(M("T7a"), "en", rr("adjacency", out, rc=1), ctx, sc.RUNS["adjacency"])
    assert cell["failed"] == 1
    assert cell["rate"] < 100.0           # 四捨五入會變 100.00%，往下取不會
    assert sc.fmt_cell(cell) == "99.99%"


def test_hub_failures_are_counted_separately_and_unknown_paths_are_not_counted(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md"]}, {"en": ["_Art Hub.md"]})
    out = ("❌ knowledge/en/Art/_Art Hub.md\n   - 正文 CJK leak\n"
           "❌ knowledge/en/Art/gone.md\n   - 正文 CJK leak\n"
           "\n2/3 files flagged for zh leakage\n")
    cell = sc.evaluate_cell(M("T7c"), "en", rr("leak", out, rc=1), ctx, sc.RUNS["leak"])
    assert cell["failed"] == 0
    assert cell["hub_failed"] == 1
    assert cell["unmatched"] == 1         # 不在分母清單裡的路徑只記下來，不算不合格


def test_status_parser_uses_tracked_translations_as_denominator(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md", "c.md", "d.md"]})
    status = {"_meta": {}, "byArticle": {
        "Art/甲.md": {"translations": {"en": {"status": "fresh", "path": "en/Art/a.md"}}},
        "Art/乙.md": {"translations": {"en": {"status": "stale", "reason": "body-drift", "path": "en/Art/b.md"}}},
        "Art/丙.md": {"translations": {"en": {"status": "metadata-stale", "reason": "trailer-only-drift", "path": "en/Art/c.md"}}},
        "Art/丁.md": {"translations": {"en": {"status": "missing"}}},
    }}
    cell = sc.evaluate_cell(M("T6"), "en", rr("status", json.dumps(status)), ctx, sc.RUNS["status"])
    assert cell["failed"] == 2
    assert cell["checked"] == 3           # 缺譯不在分母
    assert "缺譯不在分母" in cell["denominator_note"]
    assert cell["hub_failed"] is None     # status.py 不追蹤 Hub：寫「沒掃」不寫 0


def test_currency_ko_report_without_paths_uses_count_and_hub_unknown(tmp_path):
    ctx = ctx_of(tmp_path, {"ko": [f"k{i}.md" for i in range(10)]})
    out = "\n── 疑似台幣寫成위안（中文母稿沒有「人民幣」）：3 檔，40 處 ──\n    …\n"
    cell = sc.evaluate_cell(M("T9b"), "ko", rr("currency_ko", out), ctx, sc.RUNS["currency_ko"])
    assert cell["failed"] == 3
    assert cell["hub_failed"] is None     # 工具不列路徑，Hub 分不出來，不假裝是 0
    assert cell["hits"] == 40


# ───────────── 崩潰、逾時、解析不出來：沒量成，不是合格 ─────────────

def test_crash_exit_code_marks_not_measured_without_numbers(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md"]})
    bad = rr("adjacency", "", "Traceback (most recent call last):\nKeyError: 'x'", rc=2)
    cell = sc.evaluate_cell(M("T7a"), "en", bad, ctx, sc.RUNS["adjacency"])
    assert cell["status"] == sc.NOT_MEASURED
    assert "崩潰：exit 2" in cell["reason"] and "KeyError" in cell["reason"]
    assert "rate" not in cell and "failed" not in cell


def test_timeout_marks_not_measured(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md"]})
    res = sc.run_cmd("adjacency", [sys.executable, "-c", "import time; time.sleep(5)"], timeout=0.5, cwd=tmp_path)
    assert res.error and "逾時" in res.error
    cell = sc.evaluate_cell(M("T7a"), "en", res, ctx, sc.RUNS["adjacency"])
    assert cell["status"] == sc.NOT_MEASURED
    assert "rate" not in cell


def test_truncated_output_is_not_read_as_zero(tmp_path):
    # 有命中行、但沒有收尾行＝工具跑到一半；不能當成「0 處」或用半截的數字
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md"]})
    out = "⚠️ knowledge/en/Art/a.md\n      L3「9 करोड़」= 90,000,000，中文是 900,000,000（小 10 倍）\n"
    cell = sc.evaluate_cell(M("T8a"), "en", rr("magnitude", out, rc=1), ctx, sc.RUNS["magnitude"])
    assert cell["status"] == sc.NOT_MEASURED
    assert "輸出解析不出來" in cell["reason"]


def test_garbage_json_and_count_mismatch_are_not_measured(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md"]})
    cell = sc.evaluate_cell(M("T12a"), "en", rr("target", "not json at all"), ctx, sc.RUNS["target"])
    assert cell["status"] == sc.NOT_MEASURED
    # 收尾行說 2 檔、只列出 1 檔：輸出不完整
    out = "❌ knowledge/en/Art/a.md — 1 處漢字黏著拉丁字母\n2/2 檔命中，合計 2 處\n"
    cell2 = sc.evaluate_cell(M("T7a"), "en", rr("adjacency", out, rc=1), ctx, sc.RUNS["adjacency"])
    assert cell2["status"] == sc.NOT_MEASURED


def test_parser_bug_is_isolated(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md"]})
    measure = dict(M("T7a"), parse=lambda r, l, c: {}["boom"])
    cell = sc.evaluate_cell(measure, "en", rr("adjacency", "x"), ctx, sc.RUNS["adjacency"])
    assert cell["status"] == sc.NOT_MEASURED
    assert "解析時出錯" in cell["reason"]


def test_frontmatter_helper_failure_is_not_measured(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md"]})
    out = json.dumps({"ok": False, "error": "載不到 gray-matter：Cannot find module"})
    cell = sc.evaluate_cell(M("T1a"), "en", rr("fm", out, rc=3), ctx, sc.RUNS["fm"])
    assert cell["status"] == sc.NOT_MEASURED
    assert "gray-matter" in cell["reason"]


# ───────────── 無儀器、無詞表、不適用、讀數不可信 ─────────────

def test_no_instrument_properties_carry_no_numbers(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md"], "ja": ["b.md"]})
    for mid in ("T5", "T14", "T16", "T17"):
        m = M(mid)
        cells = {l: sc.evaluate_cell(m, l, None, ctx) for l in ctx.langs}
        total = sc.total_of(m, cells)
        for c in list(cells.values()) + [total]:
            assert c["status"] == sc.NO_INSTRUMENT
            assert not ({"rate", "failed", "checked"} & set(c))
        assert m["gate"] == sc.GATE_NONE


def test_sovereignty_language_without_lexicon_has_no_number(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md"], "ar": ["c.md"]})
    out = json.dumps({"hits": [
        {"path": "knowledge/en/Art/a.md", "lang": "en", "term": "x", "severity": "critical"},
        {"path": "knowledge/en/Art/b.md", "lang": "en", "term": "y", "severity": "medium"},
    ], "critical": 1, "langs_without_terms": "ar fr ja ko".split()})
    run = rr("sov", out)
    ar = sc.evaluate_cell(M("T11"), "ar", run, ctx, sc.RUNS["sov"])
    en = sc.evaluate_cell(M("T11"), "en", run, ctx, sc.RUNS["sov"])
    assert ar["status"] == sc.NO_LEXICON and "rate" not in ar
    assert en["failed"] == 1              # medium 不計入不合格
    assert en["unreliable"]               # 工具自述語境判不了


def test_not_applicable_and_unreliable_are_per_language(tmp_path):
    ctx = ctx_of(tmp_path, {"en": ["a.md"], "ja": ["b.md"]})
    assert sc.evaluate_cell(M("T7a"), "ja", None, ctx, sc.RUNS["adjacency"])["status"] == sc.NOT_APPLICABLE
    ok = "\n✅ 1 檔無可疑人物替換\n"
    ja = sc.evaluate_cell(M("T10b"), "ja", rr("person", ok), ctx, sc.RUNS["person"])
    en = sc.evaluate_cell(M("T10b"), "en", rr("person", ok), ctx, sc.RUNS["person"])
    assert "結構上必為 0" in ja["unreliable"]
    assert "unreliable" not in en
    nc = sc.evaluate_cell(M("T8c"), "en", rr("numconv", json.dumps({"files": 1, "hits": 0, "detail": {}})),
                          ctx, sc.RUNS["numconv"])
    assert "未校準" in nc["unreliable"]


# ───────────── 全庫合計 ─────────────

def test_total_skips_unmeasured_languages_and_says_so():
    m = M("T7c")
    cells = {
        "en": {"status": sc.OK, "failed": 1, "checked": 10, "hub_failed": 0, "rate": 90.0},
        "es": {"status": sc.OK, "failed": 0, "checked": 10, "hub_failed": 0, "rate": 100.0},
        "ja": {"status": sc.NOT_MEASURED, "reason": "逾時"},
    }
    t = sc.total_of(m, cells)
    assert (t["failed"], t["checked"], t["rate"]) == (1, 20, 95.0)
    assert t["partial"] is True and t["missing_langs"] == ["ja"]
    assert "缺 ja" in sc.fmt_cell(t)
    all_skipped = sc.total_of(m, {"en": {"status": sc.SKIPPED, "reason": "--fast"}})
    assert all_skipped["status"] == sc.SKIPPED and "rate" not in all_skipped


# ───────────── 整合：一支崩潰、一支逾時，整支照跑完 ─────────────

def test_execute_survives_crash_and_timeout(tmp_path, monkeypatch):
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md"]})
    py = sys.executable
    good_out = "❌ knowledge/en/Art/a.md\\n\\n1/2 files flagged for zh leakage"
    specs = {
        "fake_good": sc.RunSpec("fake_good", "lang", lambda o, c, l: [py, "-c", f"print('{good_out}'); raise SystemExit(1)"], (0, 1), 1),
        "fake_crash": sc.RunSpec("fake_crash", "lang", lambda o, c, l: [py, "-c", "raise RuntimeError('壞掉')"], (0, 1), 1),
        "fake_hang": sc.RunSpec("fake_hang", "lang", lambda o, c, l: [py, "-c", "import time; time.sleep(10)"], (0, 1), 1),
        "fake_slow": sc.RunSpec("fake_slow", "lang", lambda o, c, l: [py, "-c", "print('never')"], (0, 1), 999),
    }
    for k, v in specs.items():
        monkeypatch.setitem(sc.RUNS, k, v)
    measures = [dict(M("T7c"), id=f"X-{k}", run=k) for k in specs]
    opts = argparse.Namespace(fast=True, jobs=3, timeout=1.5, checker_python=py)
    results = sc.execute(measures, ctx, opts, log=lambda s: None)
    rows = {r["id"]: r for r in sc.census(measures, ctx, results)}
    assert rows["X-fake_good"]["cells"]["en"]["failed"] == 1
    assert rows["X-fake_crash"]["cells"]["en"]["status"] == sc.NOT_MEASURED
    assert "RuntimeError" in rows["X-fake_crash"]["cells"]["en"]["reason"]
    assert "逾時" in rows["X-fake_hang"]["cells"]["en"]["reason"]
    assert rows["X-fake_slow"]["cells"]["en"]["status"] == sc.SKIPPED      # --fast 跳過慢的
    md = sc.render_md({"meta": {"langs": ["en"], "skipped_runs": ["fake_slow"]}, "measures": list(rows.values())})
    assert "沒量成" in md and "--fast 跳過的檢查器" in md


def test_missing_node_is_not_measured(tmp_path, monkeypatch):
    ctx = ctx_of(tmp_path, {"en": ["a.md"]})
    monkeypatch.setattr(sc.shutil, "which", lambda name: None)
    opts = argparse.Namespace(fast=False, jobs=1, timeout=5, checker_python=sys.executable)
    results = sc.execute([M("T1a")], ctx, opts, log=lambda s: None)
    row = sc.census([M("T1a")], ctx, results)[0]
    assert row["cells"]["en"]["status"] == sc.NOT_MEASURED
    assert "找不到 node" in row["cells"]["en"]["reason"]


# ───────────── 內建對賬（T2c、T15）正控制 ─────────────

def _fake_repo(tmp_path):
    k = tmp_path / "knowledge"
    (k / "History").mkdir(parents=True)
    (k / "en" / "History").mkdir(parents=True)
    (k / "History" / "甲.md").write_text("---\ntitle: '甲'\n---\n", encoding="utf-8")
    (k / "History" / "乙.md").write_text("---\ntitle: '乙'\n---\n", encoding="utf-8")
    (k / "en" / "History" / "jia.md").write_text("---\ntitle: 'Jia'\ntranslatedFrom: 'History/甲.md'\n---\n", encoding="utf-8")
    (k / "en" / "History" / "ghost.md").write_text("---\ntitle: 'G'\ntranslatedFrom: 'History/不存在.md'\n---\n", encoding="utf-8")
    (k / "en" / "History" / "held-slug.md").write_text("---\ntitle: 'Y'\ntranslatedFrom: 'History/甲.md'\n---\n", encoding="utf-8")
    (k / "_translations.json").write_text(json.dumps({
        "en/History/jia.md": "History/甲.md", "en/History/ghost.md": "History/不存在.md",
        "en/History/held-slug.md": "History/甲.md"}, ensure_ascii=False), encoding="utf-8")
    (k / "_slug-hold.json").write_text(json.dumps({"articles": {"History/乙.md": "held-slug"}}, ensure_ascii=False),
                                       encoding="utf-8")
    return sc.Context(tmp_path, ["en"])


def test_registry_and_hold_leak_catch_planted_defects(tmp_path):
    ctx = _fake_repo(tmp_path)
    reg = sc.evaluate_cell(M("T2c"), "en", None, ctx)
    assert reg["extra"]["母稿不存在"] == 1
    assert reg["extra"]["同語言同母稿兩份以上"] == 2     # jia 與 held-slug 都指向 甲
    hold = sc.evaluate_cell(M("T15"), "en", None, ctx)
    assert hold["failed"] == 1
    assert hold["fail_examples"] == ["knowledge/en/History/held-slug.md"]


def test_every_measure_declares_gate_and_sample_precision_field():
    gates = {sc.GATE_BLOCKED, sc.GATE_AFTER, sc.GATE_NONE}
    for m in sc.MEASURES:
        assert m["gate"] in gates, m["id"]
        assert m.get("none") or "sample_precision" in m, m["id"]
        assert m["prop"] in sc.PROPS
    covered = {m["prop"] for m in sc.MEASURES}
    assert {f"T{i}" for i in range(1, 18)} <= covered        # T1–T17 每一條都有一列（沒儀器也要列出來）


# ───────────── 第一次全庫實跑抓到的兩個解析 bug（2026-12-19）─────────────

def test_vt_gate_counts_only_files_with_a_fail(tmp_path):
    # GATE-vt 是「任何 FAIL」：沒有 FAIL 的檔不能被算進去（第一次實跑全庫顯示 0.00% 就是這個 bug）
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md", "c.md"]})
    out = json.dumps({"results": [
        {"path": "knowledge/en/Art/a.md", "parsed": True, "fail": ["URL count"], "warn": []},
        {"path": "knowledge/en/Art/b.md", "parsed": True, "fail": [], "warn": ["section count"]},
        {"path": "knowledge/en/Art/c.md", "parsed": False, "fail": [], "warn": []},
    ]})
    run = rr("vt", out)
    gate = sc.evaluate_cell(M("GATE-vt"), "en", run, ctx, sc.RUNS["vt"])
    assert gate["failed"] == 1
    assert gate["checked"] == 2           # 解析不出來的那份從分母扣掉，不算合格
    t4b = sc.evaluate_cell(M("T4b"), "en", run, ctx, sc.RUNS["vt"])
    t4a = sc.evaluate_cell(M("T4a"), "en", run, ctx, sc.RUNS["vt"])
    assert (t4b["failed"], t4a["failed"]) == (1, 0)


def test_json_list_output_is_parsed_from_the_bracket(tmp_path):
    # name-absence --json 的頂層是清單；從第一個 { 開始解會變成 Extra data
    ctx = ctx_of(tmp_path, {"en": ["a.md", "b.md"]})
    out = json.dumps([{"path": "knowledge/en/Art/a.md", "line": 3, "form": "Robert Tsao", "person": "曹興誠"},
                      {"path": "knowledge/en/Art/a.md", "line": 9, "form": "Chen", "person": "陳"}], indent=1)
    cell = sc.evaluate_cell(M("T10d"), "en", rr("nameabs", out), ctx, sc.RUNS["nameabs"])
    assert cell["status"] == sc.OK
    assert (cell["failed"], cell["hits"]) == (1, 2)
