"""source_registry：來源分級名單（data/sources/registry.json）的讀取、格式檢查、最長比對，
以及 SOURCES.md §四 兩張表跟名單一致。

2026-12-31：名單從 SOURCES.md 的 Markdown 表搬成結構化檔，評分程式只 import 這個模組。
"""
import copy
import importlib.util
import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools"))
from lib import citation_score as cs  # noqa: E402
from lib import source_registry as sr  # noqa: E402

DATA = sr.load()


def _bad(mutate):
    d = copy.deepcopy(DATA)
    mutate(d)
    return sr.validate(d)


# ── 真檔 ──────────────────────────────────────────────────────────

def test_real_registry_passes():
    assert sr.validate(DATA) == []
    assert sr.weights(DATA) == {"高": 1.0, "中": 0.6, "低": 0.2}


def test_sources_md_tables_match_registry():
    # 改了名單沒跑 --write-table，這條會紅
    assert sr.table_diff(DATA) == []


def test_weights_table_displays_the_same_precision_as_scoring():
    data = copy.deepcopy(DATA)
    data["weights"][1]["weight"] = 0.625
    assert sr.validate(data) == []
    assert sr.weights(data)["中"] == 0.625
    assert "| 中 | 0.625 |" in sr.render_weights_table(data)


def test_cli_check_passes():
    r = subprocess.run([sys.executable, str(ROOT / "scripts/tools/source-registry.py"), "--check"],
                       capture_output=True, text=True)
    assert r.returncode == 0, r.stderr


def test_scoring_reads_the_registry():
    w, d, _l = cs.load_registry()
    assert w == sr.weights(DATA)
    assert [x["domain"] for x in d] == [x["domain"] for x in DATA["domains"]]


# 2026-12-31 哲宇決定：先前等決定的五個網域給暫定等級上線，之後再調整
DECIDED_2026_12_31 = {"csmonitor.com": "中", "scmp.com": "中", "mfa.gov.cn": "中",
                      "news.cn": "低", "chinanews.com.cn": "低"}


def test_decided_domains_have_provisional_grades():
    rows = {d["domain"]: d for d in DATA["domains"]}
    for host, grade in DECIDED_2026_12_31.items():
        r = rows[host]
        assert r["grade"] == grade, host
        assert "2026-12-31 暫定，之後調整" in r["reason"], host
        assert sr.match_domain("www." + host, sr.domains(DATA))["domain"] == host
    for host in ("mfa.gov.cn", "news.cn", "chinanews.com.cn"):
        assert "引述中國官方立場可用" in rows[host]["reason"], host


# ── 格式錯誤要被抓到 ────────────────────────────────────────────

def test_bad_grade():
    errs = _bad(lambda d: d["domains"][0].update(grade="極高"))
    assert any("只能是 高／中／低／平台" in e for e in errs)


def test_duplicate_domain():
    errs = _bad(lambda d: d["domains"].append(copy.deepcopy(d["domains"][0])))
    assert any("網域重複" in e for e in errs)


@pytest.mark.parametrize("field", sr.DOMAIN_FIELDS)
def test_missing_required_field(field):
    errs = _bad(lambda d: d["domains"][3].pop(field))
    assert any(f"缺 {field}" in e for e in errs)


def test_empty_reason():
    errs = _bad(lambda d: d["domains"][0].update(reason="  "))
    assert any("reason 不能是空的" in e for e in errs)


@pytest.mark.parametrize("dom", ["https://pbs.org", "PBS.org", "pbs.org/newshour", "pbs .org", ""])
def test_bad_domain_format(dom):
    errs = _bad(lambda d: d["domains"][0].update(domain=dom))
    assert any("格式不對" in e for e in errs)


def test_bad_date():
    errs = _bad(lambda d: d["domains"][0].update(updated="2026/12/31"))
    assert any("YYYY-MM-DD" in e for e in errs)


def test_non_platform_needs_a_name():
    errs = _bad(lambda d: d["domains"][0].update(names=[]))
    assert any("names 至少要有一個名稱" in e for e in errs)


def test_alias_with_slash_rejected():
    errs = _bad(lambda d: d["domains"][0].update(names=["中研院／中央研究院"]))
    assert any("別名請分開" in e for e in errs)


def test_unknown_field_rejected():
    errs = _bad(lambda d: d["domains"][0].update(grde="高"))
    assert any("不認得的欄位" in e for e in errs)


def test_weights_missing_grade_and_bad_weight():
    def m(d):
        d["weights"] = [w for w in d["weights"] if w["grade"] != "低"]
        d["weights"][0]["weight"] = 1.5
    errs = _bad(m)
    assert any("少了等級 低" in e for e in errs)
    assert any("0 到 1" in e for e in errs)


def test_all_errors_listed_at_once():
    def m(d):
        d["domains"][0]["grade"] = "X"
        d["domains"][1]["updated"] = "昨天"
    assert len(_bad(m)) >= 2


def test_load_raises_with_messages(tmp_path):
    bad = copy.deepcopy(DATA)
    bad["domains"][0]["grade"] = "極高"
    p = tmp_path / "r.json"
    p.write_text(json.dumps(bad, ensure_ascii=False), encoding="utf-8")
    with pytest.raises(sr.RegistryError, match="極高"):
        sr.load(p)
    p.write_text("{不是 json", encoding="utf-8")
    with pytest.raises(sr.RegistryError, match="不是合法的 JSON"):
        sr.load(p)
    with pytest.raises(sr.RegistryError, match="讀不到"):
        sr.load(tmp_path / "nope.json")


def test_table_diff_catches_drift(tmp_path):
    md = tmp_path / "S.md"
    md.write_text((ROOT / "SOURCES.md").read_text(encoding="utf-8"), encoding="utf-8")
    drift = copy.deepcopy(DATA)
    drift["domains"][0]["reason"] = "改過的理由"
    assert sr.table_diff(drift, md)
    assert sr.write_tables(drift, md) is True
    assert sr.table_diff(drift, md) == []
    assert sr.write_tables(drift, md) is False


# ── 最長比對 ────────────────────────────────────────────────────

DOMS = sr.domains(DATA)


@pytest.mark.parametrize("host,want", [
    ("booksfromtaiwan.moc.gov.tw", "moc.gov.tw"),
    ("www.ey.gov.tw", ".gov.tw"),
    ("drnh.gov.tw", "drnh.gov.tw"),
    ("par.npac-ntch.org", "par.npac-ntch.org"),
    ("npac-ntch.org", "npac-ntch.org"),
    ("zh.wikipedia.org", "wikipedia.org"),
    ("x.gov.taipei", ".gov.taipei"),   # 同長度：名單裡先出現的勝出
    ("gov.taipei", "gov.taipei"),
    ("notgov.tw", None),
    ("evilpbs.org", None),
])
def test_longest_match(host, want):
    got = sr.match_domain(host, DOMS)
    assert (got["domain"] if got else None) == want


def test_publisher_longest_alias():
    assert sr.match_publisher("《國家影視聽中心 修復版》", DOMS)["domain"] == "tfai.org.tw"
    assert sr.match_publisher("PAR 表演藝術雜誌專訪", DOMS)["domain"] == "par.npac-ntch.org"
    assert sr.match_publisher("某個網友", DOMS) is None


# ── citation-score.py 的兩個新入口 ───────────────────────────────

spec = importlib.util.spec_from_file_location("citation_score_cli2", ROOT / "scripts/tools/citation-score.py")
cli = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cli)
W, D, L = cs.load_registry()


def test_lookup_listed():
    r = cli.lookup_url("https://www.pbs.org/newshour/x", None, W, D, L)
    assert r["grade"] == "中" and r["row"]["domain"] == "pbs.org" and r["row"]["reason"]


def test_lookup_platform_uses_title():
    r = cli.lookup_url("https://www.youtube.com/watch?v=a", "國家影視聽中心 修復", W, D, L)
    assert r["grade"] == "高" and r["row"]["grade"] == "平台" and r["publisher_row"]["domain"] == "tfai.org.tw"
    r = cli.lookup_url("https://youtu.be/a", None, W, D, L)
    assert r["grade"] == "低" and r["publisher_row"] is None


def test_lookup_unlisted_and_archive():
    r = cli.lookup_url("https://unlisted-example.invalid/x", None, W, D, L)
    assert r["grade"] == cs.UNLISTED and r["row"] is None and r["weight"] == 0.2
    r = cli.lookup_url("https://web.archive.org/web/2020/https://www.drnh.gov.tw/a", None, W, D, L)
    assert r["archived"] and r["grade"] == "高" and r["row"]["domain"] == "drnh.gov.tw"


def test_lookup_matches_scoring_grade():
    # --url 的等級跟算分同一條路徑
    for url, title in [("https://www.pbs.org/a", ""), ("https://www.youtube.com/watch?v=a", "公視 紀錄"),
                       ("https://unlisted-example.invalid/a", ""), ("https://taiwan.md/x", "")]:
        r = cli.lookup_url(url, title, W, D, L)
        c = cs.classify({"ref": "1", "title": title, "url": url}, W, D, L)
        assert (r["grade"], r["weight"]) == (c["grade"], c["weight"])


def test_unlisted_scan(monkeypatch, tmp_path):
    a = tmp_path / "a.md"
    a.write_text("甲[^1]乙[^2]丙[^3]。\n\n[^1]: [x](https://u1.invalid/a)\n[^2]: [y](https://u1.invalid/b)\n"
                 "[^3]: [z](https://www.pbs.org/a)\n", encoding="utf-8")
    b = tmp_path / "b.md"
    b.write_text("甲[^1]乙[^2]。\n\n[^1]: [x](https://u1.invalid/c)\n[^2]: [y](https://u2.invalid/a)\n",
                 encoding="utf-8")
    monkeypatch.setattr(cli, "site_articles", lambda: iter([("People", a), ("Art", b)]))
    hosts = cli.collect_unlisted(W, D, L)
    assert [h["host"] for h in hosts] == ["u1.invalid", "u2.invalid"]
    assert hosts[0]["count"] == 3 and hosts[0]["article_count"] == 2
    assert hosts[0]["articles"][0] == {"article": "People/a", "count": 2}
