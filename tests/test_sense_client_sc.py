"""
test_sense_client_sc.py — lib/sense_client.sc_query 翻頁與結算狀態（2026-12-13）

sc_query 原本一次一呼叫、rowLimit 超過 25,000 會被 API 拒絕、不能指定 dataState。
日帳（fetch-sc-pages.py）每天要抓 2.5 萬列以上的頁×查詢，也只能收結算完的日子。
假的 API，不連網。
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools"))

from lib import sense_client  # noqa: E402


def _fake(monkeypatch, total, dates=None):
    bodies = []

    def execute(body, retries=3):
        bodies.append(dict(body))
        if body.get("dimensions") == ["date"]:
            return {"rows": [{"keys": [d]} for d in (dates or [])]}
        start = body.get("startRow", 0)
        n = max(0, min(body["rowLimit"], total - start))
        return {"rows": [{"keys": [f"r{start + i}"]} for i in range(n)]}

    monkeypatch.setattr(sense_client, "_sc_execute", execute)
    return bodies


def test_small_limit_is_one_call_and_old_body_shape(monkeypatch):
    bodies = _fake(monkeypatch, 5000)
    rows = sense_client.sc_query(["query"], "2026-12-01", "2026-12-07", row_limit=2000)
    assert len(rows) == 2000 and len(bodies) == 1
    assert "dataState" not in bodies[0] and "startRow" not in bodies[0]


def test_limit_above_page_size_pages_with_startrow(monkeypatch):
    bodies = _fake(monkeypatch, 60000)
    rows = sense_client.sc_query(["page", "query"], "d", "d", row_limit=55000)
    assert len(rows) == 55000
    assert [b.get("startRow", 0) for b in bodies] == [0, 25000, 50000]
    assert [b["rowLimit"] for b in bodies] == [25000, 25000, 5000]


def test_zero_limit_reads_until_short_page(monkeypatch):
    bodies = _fake(monkeypatch, 30001)
    rows = sense_client.sc_query(["page"], "d", "d", row_limit=0, data_state="final")
    assert len(rows) == 30001 and len(bodies) == 2
    assert all(b["dataState"] == "final" for b in bodies)


def test_search_type_and_filters_pass_through(monkeypatch):
    bodies = _fake(monkeypatch, 3)
    flt = [{"dimension": "page", "operator": "includingRegex", "expression": "x"}]
    sense_client.sc_query(["page"], "d", "d", dim_filters=flt, search_type="image")
    assert bodies[0]["type"] == "image"
    assert bodies[0]["dimensionFilterGroups"] == [{"filters": flt}]


def test_last_final_date(monkeypatch):
    bodies = _fake(monkeypatch, 0, dates=["2026-12-09", "2026-12-10", "2026-12-08"])
    assert sense_client.sc_last_final_date() == "2026-12-10"
    assert bodies[0]["dataState"] == "final"
    _fake(monkeypatch, 0, dates=[])
    assert sense_client.sc_last_final_date() is None
