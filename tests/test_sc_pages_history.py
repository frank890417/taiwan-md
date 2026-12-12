"""
test_sc_pages_history.py — SC 逐頁日帳與月彙總（scripts/tools/fetch-sc-pages.py，2026-12-13）

驗：月彙總的總量等於原始列加總、同一天重抓是取代不是疊加、排名曝光加權、
可疑流量旗標規則、換機器時不覆寫比日帳多的彙總、要抓哪幾天。
迷你 repo 沿用 test_sc_urls 的 fixture；不連網、不碰 ~/.config。
"""
import importlib.util
import json
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools"))
sys.path.insert(0, str(ROOT / "scripts" / "tools" / "lib"))
sys.path.insert(0, str(Path(__file__).resolve().parent))

from test_sc_urls import repo, res  # noqa: E402,F401  pytest fixtures

_spec = importlib.util.spec_from_file_location("fetch_sc_pages", ROOT / "scripts/tools/fetch-sc-pages.py")
FP = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(FP)

ZH = "https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/"
EN = "https://taiwan.md/en/people/jay-chou/"
PIX = "https://taiwan.md/en/culture/pixnet/"


def _rows(page_rows, device_rows=(), query_rows=()):
    as_api = lambda rs, nk: [{"keys": list(r[:nk]), "clicks": r[nk], "impressions": r[nk + 1],  # noqa: E731
                              "position": r[nk + 2]} for r in rs]
    return as_api(page_rows, 1), as_api(device_rows, 2), as_api(query_rows, 2)


def _day(d, page_rows, device_rows=(), query_rows=(), total=None):
    p, dv, q = _rows(page_rows, device_rows, query_rows)
    tot = total or {"clicks": sum(r[1] for r in page_rows), "impressions": sum(r[2] for r in page_rows),
                    "position": 5.0}
    return FP.day_record(d, "https://taiwan.md/", tot, p, dv, q)


DAY1 = [(ZH, 10, 100, 3.0), (ZH + "#x", 1, 50, 2.0), (EN, 2, 40, 8.0), (PIX, 0, 3000, 6.0)]
DAY2 = [(ZH, 6, 60, 5.0), (EN, 0, 10, 9.0), (PIX, 0, 2500, 6.0),
        ("https://taiwan.md/en/people/nobody/", 0, 4, 9.0)]
DEV1 = [(PIX, "DESKTOP", 0, 2990, 6.0), (PIX, "MOBILE", 0, 5, 7.0), (ZH, "MOBILE", 9, 90, 3.0)]


def test_build_month_conserves_page_rows(res):
    days = [_day("2026-12-01", DAY1, DEV1), _day("2026-12-02", DAY2)]
    m = FP.build_month("2026-12", days, res)
    assert m["dates"] == ["2026-12-01", "2026-12-02"]
    for di, raw in enumerate((DAY1, DAY2)):
        body_c = sum(p["c"][di] + p.get("ac", [0, 0])[di] for p in m["pages"].values())
        body_i = sum(p["i"][di] + p.get("ai", [0, 0])[di] for p in m["pages"].values())
        assert body_c == sum(r[1] for r in raw) == m["siteDaily"]["pageRowClicks"][di]
        assert body_i == sum(r[2] for r in raw) == m["siteDaily"]["pageRowImpressions"][di]
    j = m["pages"]["People/周杰倫.md"]
    assert j["c"] == [12, 6] and j["i"] == [140, 70]
    assert j["ac"] == [1, 0] and j["ai"] == [50, 0]
    # 曝光加權：(3*100 + 8*40)/140 = 4.43 → 4.4；(5*60 + 9*10)/70 = 5.57 → 5.6
    assert j["p"] == [4.4, 5.6]
    assert j["split"]["zh-TW"] == [16, 160, 3.8]  # (3*100+5*60)/160 = 3.75 → 3.8
    assert j["split"]["#"] == [1, 50, 2.0]
    assert "unresolved:/en/people/nobody/" in m["pages"]


def test_flag_is_per_url_and_not_removed(res):
    days = [_day("2026-12-01", DAY1, DEV1), _day("2026-12-02", DAY2)]
    m = FP.build_month("2026-12", days, res)
    assert [f["path"] for f in m["flags"]] == ["/en/culture/pixnet/"]
    f = m["flags"][0]
    assert f["impressions"] == 5500 and f["desktopShare"] >= 0.95 and f["key"] == "Culture/痞客邦.md"
    assert m["siteDaily"]["flaggedImpressions"] == [3000, 2500]
    assert sum(m["pages"]["Culture/痞客邦.md"]["i"]) == 5500  # 只標記，不剔除


def _pix_month(res, page_clicks, page_imp, desktop, mobile=0, dev_clicks=0):
    rows = [(ZH, 10, 100, 3.0), (PIX, page_clicks, page_imp, 6.0)]
    dev = [(PIX, "DESKTOP", dev_clicks, desktop, 6.0)]
    if mobile:
        dev.append((PIX, "MOBILE", 0, mobile, 6.0))
    return FP.build_month("2026-12", [_day("2026-12-01", rows, dev)], res)


def test_flag_uses_page_row_clicks_not_device_sample(res):
    # 裝置樣本 0 點擊，但網址本身 3 點擊／3000 曝光（0.1%）：不算（樣本只含看得到查詢的點擊）
    assert _pix_month(res, 3, 3000, 2990)["flags"] == []
    # 1 點擊／3000（0.033%）：算——一個點擊不該洗掉旗標（pixnet 十一月 127 萬曝光、1 點擊）
    assert [f["clicks"] for f in _pix_month(res, 1, 3000, 2990)["flags"]] == [1]
    assert _pix_month(res, 0, 900, 900)["flags"] == []  # 網址曝光不到 1000
    assert _pix_month(res, 0, 3000, 400)["flags"] == []  # 裝置樣本不到 500
    assert _pix_month(res, 0, 3000, 900, mobile=100)["flags"] == []  # 桌機 90%


@pytest.mark.parametrize("page_imp,page_clicks,sample,desktop,expect", [
    (1_000_000, 3, 900_000, 899_000, True),
    (1_000_000, 0, 900_000, 840_000, False),  # 桌機不到 95%
    (2000, 1, 2000, 2000, False),  # 0.05% 整：不算
    (999, 0, 999, 999, False),
    (5000, 0, 499, 499, False),
])
def test_is_flagged(page_imp, page_clicks, sample, desktop, expect):
    assert FP.is_flagged(page_imp, page_clicks, sample, desktop) is expect


def test_rewrite_same_day_replaces_not_adds(tmp_path, res):
    led, out = tmp_path / "led", tmp_path / "out"
    FP.write_day(led, _day("2026-12-01", DAY1, DEV1))
    FP.write_day(led, _day("2026-12-02", DAY2))
    _, first = FP.write_month(out, "2026-12", led, res)
    FP.write_day(led, _day("2026-12-02", DAY2))  # 重抓同一天
    _, second = FP.write_month(out, "2026-12", led, res)
    assert FP.ledger_dates(led) == ["2026-12-01", "2026-12-02"]
    assert first["pages"] == second["pages"]
    on_disk = json.loads((out / "pages-2026-12.json").read_text(encoding="utf-8"))
    assert on_disk["pages"] == second["pages"]


def test_dump_is_valid_json_one_page_per_line(res):
    m = FP.build_month("2026-12", [_day("2026-12-01", DAY1, DEV1)], res)
    text = FP.dump_rollup(m)
    assert json.loads(text) == json.loads(json.dumps(m))
    page_lines = [ln for ln in text.splitlines() if ln.startswith('"People/') or ln.startswith('"Culture/')]
    assert len(page_lines) == 2


def test_write_month_keeps_rollup_with_more_days(tmp_path, res):
    led, out = tmp_path / "led", tmp_path / "out"
    FP.write_day(led, _day("2026-12-01", DAY1))
    FP.write_day(led, _day("2026-12-02", DAY2))
    FP.write_month(out, "2026-12", led, res)
    (led / "2026-12-01.json.gz").unlink()  # 換到一台只有部分日帳的機器
    status, rollup = FP.write_month(out, "2026-12", led, res)
    assert rollup is None and status.startswith("skip")
    status, rollup = FP.write_month(out, "2026-12", led, res, force=True)
    assert rollup["dates"] == ["2026-12-02"]


@pytest.mark.parametrize("final_end,days,have,refetch,expect", [
    ("2026-12-10", 3, set(), 2, ["2026-12-08", "2026-12-09", "2026-12-10"]),
    ("2026-12-10", 3, {"2026-12-08", "2026-12-09", "2026-12-10"}, 2, ["2026-12-09", "2026-12-10"]),
    ("2026-12-10", 3, {"2026-12-09"}, 0, ["2026-12-08", "2026-12-10"]),
    ("2026-12-10", 9999, set(), 0, None),  # 上限 16 個月
])
def test_plan_dates(final_end, days, have, refetch, expect):
    got = FP.plan_dates(final_end, days, have, refetch)
    if expect is None:
        assert len(got) == FP.SC_RETENTION_DAYS and got[-1] == final_end
    else:
        assert got == expect


def test_main_returns_nonzero_when_a_month_is_skipped(tmp_path, res, monkeypatch, capsys):
    import sc_urls
    monkeypatch.setattr(sc_urls, "Resolver", lambda: res)
    led, out = tmp_path / "led", tmp_path / "out"
    FP.write_day(led, _day("2026-12-01", DAY1))
    FP.write_day(led, _day("2026-12-02", DAY2))
    assert FP.main(["--rollup-only", "--ledger-dir", str(led), "--out-dir", str(out)]) == 0
    (led / "2026-12-01.json.gz").unlink()
    assert FP.main(["--rollup-only", "--ledger-dir", str(led), "--out-dir", str(out)]) == 3
    assert "沒有更新" in capsys.readouterr().err
