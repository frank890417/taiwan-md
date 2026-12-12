"""
test_sc_query_article.py — sc-query.py --article（2026-12-13）

用迷你 repo（test_sc_urls 的 fixture）＋假日帳驗：當期／前期數字、網址拆分與查詢只算
當期、錨點分開、可疑旗標、git 月彙總來源、找不到／多篇時的結束碼、API 正規表達式。
不連網。
"""
import importlib.util
import re
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools"))
sys.path.insert(0, str(ROOT / "scripts" / "tools" / "lib"))
sys.path.insert(0, str(Path(__file__).resolve().parent))

from test_sc_urls import repo, res  # noqa: E402,F401  pytest fixtures
from test_sc_pages_history import FP, _day  # noqa: E402

_spec = importlib.util.spec_from_file_location("sc_query_cli", ROOT / "scripts/tools/sc-query.py")
SQ = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(SQ)

ZH = "https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/"
EN = "https://taiwan.md/en/people/jay-chou/"
ALIAS = "https://taiwan.md/people/jay-chou"
PIX = "https://taiwan.md/en/culture/pixnet/"


@pytest.fixture()
def ledger(tmp_path):
    led = tmp_path / "ledger"
    # 前期 12-01、12-02；當期 12-03、12-04（--days 2）
    FP.write_day(led, _day("2026-12-01", [(ZH, 1, 10, 5.0)], query_rows=[(ZH, "舊查詢", 1, 10, 5.0)]))
    FP.write_day(led, _day("2026-12-02", [(ZH, 1, 10, 5.0)]))
    FP.write_day(led, _day("2026-12-03",
                           [(ZH, 4, 40, 3.0), (ZH + "#a", 1, 30, 2.0), (EN, 2, 20, 6.0), (PIX, 0, 2000, 6.0)],
                           device_rows=[(PIX, "DESKTOP", 0, 1990, 6.0), (ZH, "MOBILE", 4, 40, 3.0)],
                           query_rows=[(ZH, "周杰倫", 3, 30, 3.0), (EN, "jay chou", 2, 15, 6.0),
                                       (ZH + "#a", "周杰倫 歌", 1, 30, 2.0)]))
    FP.write_day(led, _day("2026-12-04", [(ALIAS, 1, 10, 4.0)]))
    return led


def test_report_from_ledger(res, ledger):
    rep = SQ.build_report("People/周杰倫.md", res, days=2, source="ledger", ledger_dir=ledger)
    assert rep["window"] == {"start": "2026-12-03", "end": "2026-12-04", "days": 2, "daysWithData": 2}
    t = rep["totals"]
    assert (t["clicks"], t["bodyClicks"], t["anchorClicks"]) == (8, 7, 1)
    assert (t["impressions"], t["anchorImpressions"]) == (70, 30)
    assert t["position"] == round((3 * 40 + 6 * 20 + 4 * 10) / 70, 1)
    assert (rep["previous"]["clicks"], rep["previous"]["impressions"]) == (2, 20)
    assert [d["impressions"] for d in rep["daily"]] == [60, 10]
    labels = {s["label"]: s for s in rep["split"]}
    assert set(labels) == {"zh-TW", "en", "#", "zh-TW/alias/noslash"}
    assert labels["zh-TW"]["impressions"] == 40  # 前期的 20 不算進當期拆分
    assert [q["query"] for q in rep["queries"]] == ["周杰倫", "jay chou"]  # 前期「舊查詢」與錨點列不算
    assert rep["queryCoveragePct"] == round(45 / 70 * 100, 1)
    assert rep["flags"] == []


def test_flag_shows_on_the_flagged_article(res, ledger):
    rep = SQ.build_report("Culture/痞客邦.md", res, days=2, source="ledger", ledger_dir=ledger)
    assert [f["path"] for f in rep["flags"]] == ["/en/culture/pixnet/"]
    assert rep["totals"]["impressions"] == 2000  # 標記不剔除
    assert "可疑" in SQ.render(rep)


def test_report_from_git_rollup(tmp_path, res, ledger):
    out = tmp_path / "rollup"
    FP.write_month(out, "2026-12", ledger, res)
    rep = SQ.build_report("People/周杰倫.md", res, days=2, source="rollup", rollup_dir=out,
                          query_limit=0)
    assert rep["splitIsMonthly"] is True
    assert (rep["totals"]["clicks"], rep["totals"]["impressions"]) == (8, 70)
    assert (rep["previous"]["clicks"], rep["previous"]["impressions"]) == (2, 20)
    assert rep["queries"] == []
    text = SQ.render(rep)
    assert "月合計" in text and "git 月彙總" in text


def test_auto_source_prefers_ledger(res, ledger, tmp_path):
    rep = SQ.build_report("People/周杰倫.md", res, days=2, ledger_dir=ledger, rollup_dir=tmp_path / "none")
    assert rep["source"] == "ledger" and rep["window"]["end"] == "2026-12-04"


def _args(text, **kw):
    base = dict(article=text, days=2, end=None, source="ledger", queries=5, no_compare=False,
                save=None, json=False, ledger_dir="", rollup_dir="")
    base.update(kw)
    return SimpleNamespace(**base)


def test_run_article_exit_codes(monkeypatch, res, ledger, capsys):
    import sc_urls
    monkeypatch.setattr(sc_urls, "Resolver", lambda: res)
    assert SQ.run_article(_args("jay")) == 2  # 周杰倫、孫燕姿都含 jay
    err = capsys.readouterr().err
    assert "People/周杰倫.md" in err and "People/孫燕姿.md" in err
    assert SQ.run_article(_args("沒有這篇")) == 1
    assert SQ.run_article(_args("jay chou", ledger_dir=str(ledger))) == 0
    assert "📄 周杰倫｜People/周杰倫.md" in capsys.readouterr().out


def test_article_regex_matches_all_variants_only(res):
    rx = re.compile(SQ.article_regex(res, "People/周杰倫.md"))
    for u in (ZH, ZH[:-1], ZH + "#a", EN, ALIAS, "https://taiwan.md/en/people/jay-chou-old/",
              "https://www.taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/"):
        assert rx.match(u), u
    for u in (PIX, "https://taiwan.md/en/people/jay-chou-live/", "https://taiwan.md/people/"):
        assert not rx.match(u), u
    body = re.compile(SQ.article_regex(res, "People/周杰倫.md", anchors=False))
    assert body.match(ZH) and body.match(ZH[:-1]) and not body.match(ZH + "#a")


def test_sparkline():
    assert SQ.sparkline([0, 0]) == "▁▁"
    assert SQ.sparkline([1, 8]) == "▁█"
    assert len(SQ.sparkline([3, 1, 4, 1, 5])) == 5


def test_rollup_source_survives_missing_credentials(tmp_path, res, ledger, monkeypatch):
    out = tmp_path / "rollup"
    FP.write_month(out, "2026-12", ledger, res)

    def no_creds(*_a, **_k):
        raise SystemExit(1)  # sense_client.fail() 沒憑證時就是這樣

    monkeypatch.setattr(SQ, "collect_api_queries", no_creds)
    rep = SQ.build_report("People/周杰倫.md", res, days=2, source="rollup", rollup_dir=out, query_limit=5)
    assert rep["totals"]["impressions"] == 70 and rep["queries"] == []


def test_cell_pads_by_display_width():
    assert SQ._cell("議員", 6) == "議員  "
    assert SQ._cell("abc", 5) == "abc  "
    assert SQ._cell("議員跟立委差別", 5) == "議員 "  # 第三個字放不下就停
