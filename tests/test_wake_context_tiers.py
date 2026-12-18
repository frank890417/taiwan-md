"""
test_wake_context_tiers.py — wake-context.py 分級輸出原型（2026-12-19 wake-audit）

守三件事：
1. 只擷取不改寫：分級檔裡留下來的每一行都要在來源檔找得到。
2. 判不準就全載：不認得的班別、沒給班別，都回 full。
3. 讀取憑證缺一段就不開收據。
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("wake_context_tiers", ROOT / "scripts/tools/wake-context.py")
wc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wc)

MAN_LINES = (ROOT / "docs/semiont/MANIFESTO.md").read_text(encoding="utf-8").split("\n")
MAN_SET = {l.strip() for l in MAN_LINES}


def _kernel_lines(tier):
    text, _ = wc.kernel_section(MAN_LINES, tier)
    return [l.strip() for l in text.split("\n") if l.strip() and not l.startswith("（此處一張")]


def test_kernel_is_verbatim_extraction_not_a_rewrite():
    for tier in ("lean", "core"):
        foreign = [l for l in _kernel_lines(tier) if l not in MAN_SET]
        assert foreign == [], f"{tier} 級身份核心出現來源檔沒有的行：{foreign[:3]}"


def test_core_kernel_always_carries_the_load_bearing_sections_in_full():
    text, _ = wc.kernel_section(MAN_LINES, "core")
    for anchor in ("### 需要人類決策（Human 必做）", "### 缺席協議", "涉及政治立場的內容",
                   "六種最常見的幻覺 pattern", "場景動作 + 場地細節 detail",
                   "## 我怎麼說話", "### 自稱：台灣，不是「這座島」",
                   "### 11. 書寫節制", "#### 11.4 電報腔", "### 14. 高儀器化"):
        assert anchor in text, f"core 級身份核心少了：{anchor}"


def test_core_is_smaller_than_lean_is_smaller_than_full():
    full = wc.sec_manifesto_core(MAN_LINES)
    lean, _ = wc.kernel_section(MAN_LINES, "lean")
    core, _ = wc.kernel_section(MAN_LINES, "core")
    assert len(core) < len(lean) < len(full)


def test_strip_history_drops_footers_and_long_tables_only():
    src = "\n".join([
        "### 一條規則", "", "規則本文。", "",
        "| a | b |", "| - | - |", *[f"| {i} | x |" for i in range(12)], "",
        "| 短 | 表 |", "| - | - |", "| 1 | 2 |", "",
        "_v1.2 | 某次改版的註腳_", "",
        "**誕生**：某天有人說了一句話。", "",
        "規則的第二段。",
    ])
    out, dropped = wc.strip_history(src)
    assert "規則本文。" in out and "規則的第二段。" in out and "| 短 | 表 |" in out
    assert "_v1.2" not in out and "某天有人說" not in out and "| 11 | x |" not in out
    assert "此處一張 12 列的表省略" in out
    assert len(dropped) == 3


def test_top5_core_keeps_rule_and_operation_drops_verification_history():
    src = ("**#15 反覆浮現要儀器化** — 規則本句。\n\n"
           "- **觸發**：某次事件\n- **操作**：升 canonical\n"
           "- **驗證**：20 次\n  - #8（2026-04-18）一長串\n"
           "- **延伸（某某層）**：另一長串\n- **元規則**：pipeline 會膨脹")
    out, dropped = wc.top5_core(src)
    assert "規則本句" in out and "升 canonical" in out and "pipeline 會膨脹" in out
    assert "一長串" not in out and "20 次" not in out
    assert dropped == 3


def test_neural_split_keeps_recent_in_full_and_titles_for_the_rest():
    import datetime as dt
    src = ("## 神經迴路\n\n- **舊教訓**：四月的事（2026-04-03）很長的說明\n"
           "- **新教訓**（2026-12-10）：上週才加的完整內容\n- **沒日期的本能**：說明")
    body, n_recent, n_titles = wc.neural_split(src, 45, today=dt.date(2026, 12, 19))
    assert (n_recent, n_titles) == (1, 2)
    assert "上週才加的完整內容" in body and "很長的說明" not in body
    assert "- 舊教訓（2026-04）" in body and "- 沒日期的本能" in body
    body0, r0, t0 = wc.neural_split(src, 0, today=dt.date(2026, 12, 19))
    assert (r0, t0) == (0, 3) and "上週才加的完整內容" not in body0


def test_groundtruth_digest_counts_what_it_hides():
    commits = [f"{i:07x}aaa 2026-12-18 10:00:00 +0800 🧬 [semiont] babel: ja 批次 12 篇" for i in range(30)]
    commits += [f"{i:07x}bbb 2026-12-18 11:00:00 +0800 🧬 [semiont] heal: 修第 {i} 件" for i in range(50)]
    gt = "📊 vitals | articles=1\n\n🕐 過去 48hr commits（本機 HEAD 與 origin/main 同步）：\n" + "\n".join(commits)
    out, dropped = wc.groundtruth_digest(gt, 10)
    assert "📊 vitals" in out
    assert out.count("heal: 修第") == 10 and "babel: ja 批次" not in out
    assert "48 小時共 80 筆：babel 批次 30 筆不列、其餘 50 筆列最新 10 筆" in out
    assert dropped == ["commit 清單 70 筆"]


def test_unknown_or_missing_shift_falls_back_to_full():
    assert wc.resolve_tier(None, None)[0] == "full"
    assert wc.resolve_tier(None, "twmd-some-new-routine")[0] == "full"
    assert wc.resolve_tier(None, "twmd-maintainer-daily")[0] == "full"   # 高風險席位刻意不在表裡
    assert wc.resolve_tier(None, "twmd-rewrite-daily")[0] == "full"
    assert wc.resolve_tier(None, "twmd-routine-sync")[0] == "core"
    assert wc.resolve_tier("lean", "twmd-routine-sync")[0] == "lean"      # 明確指定優先


def test_high_stake_seats_are_not_in_the_tier_table():
    for seat in ("twmd-maintainer-daily", "twmd-rewrite-daily", "twmd-distill-weekly",
                 "twmd-self-evolve-weekly", "twmd-weekly-report-sun", "twmd-review-stock",
                 "twmd-spore-publish-daily", "twmd-routine-audit-weekly"):
        assert seat not in wc.SHIFT_TIERS


def test_ack_refuses_a_receipt_when_any_section_is_missing(tmp_path, monkeypatch, capsys):
    monkeypatch.setattr(wc, "RECEIPT_PENDING", tmp_path / "pending.json")
    monkeypatch.setattr(wc, "RECEIPT_FILE", tmp_path / "receipt.json")
    monkeypatch.setattr(wc, "REPO", tmp_path)
    (tmp_path / "pending.json").write_text(json.dumps({
        "issued_at": "2026-12-19T01:00:00", "tier": "core", "file": "x.md",
        "canaries": {"kernel": "a1b2", "handoff": "c3d4", "neural-recent": "e5f6"}}), encoding="utf-8")
    assert wc.ack("a1b2,c3d4") == 2
    assert "neural-recent" in capsys.readouterr().out
    assert not (tmp_path / "receipt.json").exists()
    assert wc.ack("kernel:a1b2, handoff:c3d4, e5f6") == 0
    assert json.loads((tmp_path / "receipt.json").read_text(encoding="utf-8"))["tier"] == "core"
    assert wc.receipt_status() == 0


def test_receipt_status_is_loud_without_a_receipt(tmp_path, monkeypatch):
    monkeypatch.setattr(wc, "RECEIPT_FILE", tmp_path / "nope.json")
    assert wc.receipt_status() == 2


def test_diverse_commits_keeps_one_of_each_kind():
    commits = [f"{i:07x}ccc 2026-12-18 12:00:00 +0800 🧬 [routine] heal: 第 {i} 件" for i in range(20)]
    commits += ["1234567ddd 2026-12-17 06:00:00 +0800 🧬 [semiont] data: 每日資料刷新，文章 1,453 篇",
                "1234568eee 2026-12-17 05:00:00 +0800 🧬 [semiont] rewrite: 重寫一篇",
                "1234569fff 2026-12-17 04:00:00 +0800 Merge pull request #1 from x/y"]
    out = wc.diverse_commits(commits, 5)
    assert len(out) == 5
    assert any("[semiont] data:" in l for l in out), "最舊的那一種也要留一筆當範例"
    assert any("[semiont] rewrite:" in l for l in out)
    assert out == [l for l in commits if l in out], "輸出維持原本的新舊順序"
    assert wc.diverse_commits(commits[:3], 5) == commits[:3]


def test_commit_rule_is_verbatim_from_become():
    text = wc.commit_rule_section()
    assert text, "BECOME §Commit 標記規則 找不到"
    become = (wc.REPO / "BECOME_TAIWANMD.md").read_text(encoding="utf-8")
    assert text in become, "必須是原文擷取"
    assert "🧬 [semiont] <type>: <描述>" in text and "寫人話" in text


def test_only_approved_seats_are_tiered():
    """2026-12-19 哲宇核准先試三席；其他席位要加進來得先問他。"""
    assert wc.SHIFT_TIERS == {
        "twmd-routine-sync": "core", "twmd-embeddings-nightly": "core", "twmd-flywheel-watch": "core"}
    assert wc.resolve_tier(None, "semiont-heartbeat")[0] == "full"


def test_budget_warns_when_a_section_grows():
    ok = {k: "x" * (v - 10) for k, v in wc.SECTION_BUDGET.items()}
    assert [w for w in wc.budget_warnings(ok) if "BECOME" not in w] == []
    ok["neural"] = "x" * (wc.SECTION_BUDGET["neural"] + 1)
    warns = wc.budget_warnings(ok)
    assert any(w.startswith("neural ") for w in warns)
    assert wc.budget_lines(warns)[0].startswith("⚠️")
    assert any("core 級落檔" in w for w in wc.budget_warnings({}, "core", wc.TIER_BUDGET["core"] + 1))


def test_static_load_surface_is_within_budget():
    """靜態段必須在上限內；這個測試紅了＝有人加了東西沒拿掉等量的。每班都會變的段不在這裡驗。"""
    man = wc.MANIFESTO.read_text(encoding="utf-8").split("\n")
    mem = wc.MEMORY.read_text(encoding="utf-8").split("\n")
    ref = wc.REFLEXES.read_text(encoding="utf-8").split("\n")
    dia = wc.DIARY.read_text(encoding="utf-8").split("\n")
    static = {
        "manifesto-core": wc.sec_manifesto_core(man), "reflexes-index": wc.sec_reflexes_index(ref),
        "reflexes-top5": wc.sec_reflexes_top5(ref)[0], "memory-head": wc.sec_memory_head(mem),
        "neural": wc.sec_neural(mem), "diary-recur": wc.sec_diary_recur(dia),
    }
    assert wc.budget_warnings(static) == []


def test_quiz_spans_the_file_and_checks_answers(tmp_path, monkeypatch):
    import random
    body = []
    for sec in ("alpha", "beta", "gamma"):
        body.append(f"════════ 🧬 wake:{sec} ════════")
        body += [f"{sec} 第 {i:04d} 行，這一行夠長可以拿來出題，結尾是編號 {sec}{i:04d}" for i in range(40)]
    text = "\n".join(body) + "\n════════ 🧬 wake:selftest ════════\n這一行在體檢段，夠長但不可以被抽到出題喔喔喔喔喔喔喔喔喔喔喔喔\n"
    qs = wc.make_quiz(text, random.Random(1))
    assert [s for s, _, _ in qs] == ["alpha", "beta", "gamma"], "前中後段各一題"
    f = tmp_path / "wake.md"
    f.write_text(text, encoding="utf-8")
    monkeypatch.setattr(wc, "QUIZ_FILE", tmp_path / "quiz.json")
    monkeypatch.setattr(wc, "_newest_wake_file", lambda: f)
    monkeypatch.setattr(wc, "REPO", tmp_path)
    monkeypatch.setattr(wc, "make_quiz", lambda t, rng=None, n=3: qs)
    assert wc.quiz() == 0
    assert qs[0][2] not in (tmp_path / "quiz.json").read_text(), "答案只存雜湊"
    assert wc.answer("亂答|亂答|亂答") == 2
    assert wc.answer("|".join(a for _, _, a in qs)) == 0
