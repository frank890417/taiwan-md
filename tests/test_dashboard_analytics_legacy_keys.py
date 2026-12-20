"""
test_dashboard_analytics_legacy_keys.py — generate-dashboard-analytics.py 舊格式頂層鍵（2026-12-19）

頂層 totals／topPages／countries 從 2026-04-09 手抄後就凍結（activeUsers 停在
84,386，ga.totals 早已 20 萬），cloudflare24h 整塊也是那天手抄的。這裡驗證：

1. 有快取時，三個頂層鍵照 ga.totals／ga.topPages／cloudflare7d.traffic.topCountries
   鏡像，鍵名不變；`deprecated` 說清楚每個鍵該改讀哪裡。
2. 沒有快取時也照檔案裡現有的活區塊鏡像；活區塊不在就保留原值、標 unsynced。
3. 四個流量區塊（SC／CF × 24h／7d）都有 startDate／endDate；凍結的 cloudflare24h
   只補日期、不覆寫已有的欄位。

全部用假資料，CACHE 與 TARGET 都指到 tmp_path，不連線、不碰 ~/.config 與 public/api。
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "generate_dashboard_analytics_legacy",
    ROOT / "scripts" / "tools" / "generate-dashboard-analytics.py",
)
GEN = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(GEN)

FETCHED = "2026-12-18T00:17:10+00:00"

# 2026-04-09 手抄的樣子（commit 26216f7373），只留測試需要的欄位
FROZEN_DOC = {
    "lastUpdated": "2026-04-09T16:30:00+08:00",
    "sourcesUsed": ["ga", "searchConsole24h", "cloudflare24h"],
    "cloudflare24h": {
        "label": "Last 24 hours (GMT+8)",
        "aiCrawlers": {"detectedRequests": 1060, "crawlers": []},
        "traffic": {"topCountries": [{"country": "Taiwan", "requests": 1945}]},
    },
    "totals": {"activeUsers": 84386, "newUsers": 84580,
               "avgEngagementSeconds": 41.5, "events": 612864},
    "topPages": [{"title": "台灣知識庫 | Taiwan.md", "views": 78683,
                  "users": 56755, "bounceRate": 52.7}],
    "countries": [{"country": "Taiwan", "requests": 1945}],
}


def _metric(name, value):
    return {"name": name, "value": str(value)}


def _write_cache(cache):
    cache.mkdir(parents=True, exist_ok=True)
    ga = {
        "fetched_at": FETCHED,
        "period": {"start": "2026-11-20", "end": "2026-12-18", "days": 28},
        "overall": {"activeUsers": 208146, "newUsers": 200736, "screenPageViews": 264770,
                    "eventCount": 1789777, "averageSessionDuration": 170.4,
                    "engagementRate": 0.3815, "bounceRate": 0.6185},
        "top_pages": [{"dim_0": "/", "dim_1": "開源台灣知識庫 | Taiwan.md",
                       "metrics": [_metric("screenPageViews", 900),
                                   _metric("activeUsers", 700),
                                   _metric("eventCount", 2000)]}],
        "top_articles_7d": [],
    }
    sc = {
        "fetched_at": FETCHED,
        "period": {"start": "2026-12-10", "end": "2026-12-16", "days": 7},
        "totals": {"clicks": 100, "impressions": 5000, "ctr": 0.02, "position": 7.0},
        "queries": [],
        "last_day": {"date": "2026-12-16",
                     "totals": {"clicks": 10, "impressions": 500, "ctr": 0.02, "position": 7.0},
                     "queries": []},
    }
    cf = {
        "fetched_at": FETCHED,
        "period": {"start": "2026-12-10", "end": "2026-12-17", "days": 7},
        "summary": {"requests": 1000},
        "status_breakdown": {"200": 990, "404": 10},
        "top_countries": {"TW": {"requests": 800}, "US": {"requests": 150}},
    }
    for name, data in (("ga4-latest.json", ga), ("search-console-latest.json", sc),
                       ("cloudflare-latest.json", cf)):
        (cache / name).write_text(json.dumps(data, ensure_ascii=False))


def _run(monkeypatch, tmp_path, doc, with_cache):
    cache = tmp_path / "cache"
    cache.mkdir()
    if with_cache:
        _write_cache(cache)
    target = tmp_path / "dashboard-analytics.json"
    target.write_text(json.dumps(doc, ensure_ascii=False))
    monkeypatch.setattr(GEN, "CACHE", cache)
    monkeypatch.setattr(GEN, "TARGET", target)
    GEN.main()
    return json.loads(target.read_text())


def _deprecated(out):
    return {d["key"]: d for d in out["deprecated"]}


def test_legacy_keys_follow_live_blocks_with_cache(monkeypatch, tmp_path):
    out = _run(monkeypatch, tmp_path, json.loads(json.dumps(FROZEN_DOC)), with_cache=True)

    assert out["totals"] == out["ga"]["totals"]
    assert out["totals"]["activeUsers"] == 208146  # 不再停在 84,386
    assert out["topPages"] == out["ga"]["topPages"]
    assert out["topPages"][0]["path"] == "/"
    assert out["countries"] == out["cloudflare7d"]["traffic"]["topCountries"]
    assert out["countries"][0] == {"country": "Taiwan", "code": "TW", "requests": 800}

    dep = _deprecated(out)
    assert list(dep) == ["totals", "topPages", "countries", "cloudflare24h"]
    assert dep["totals"]["readInstead"] == "ga.totals"
    assert dep["topPages"]["readInstead"] == "ga.topPages"
    assert dep["countries"]["readInstead"] == "cloudflare7d.traffic.topCountries"
    assert {dep[k]["status"] for k in ("totals", "topPages", "countries")} == {"mirror"}
    assert dep["cloudflare24h"]["status"] == "frozen"
    assert dep["cloudflare24h"]["frozenSince"] == "2026-04-09"
    assert dep["cloudflare24h"]["readInstead"] == "cloudflare7d"


def test_every_traffic_block_has_a_window(monkeypatch, tmp_path):
    out = _run(monkeypatch, tmp_path, json.loads(json.dumps(FROZEN_DOC)), with_cache=True)
    for key in ("ga", "searchConsole24h", "searchConsole7d", "cloudflare24h", "cloudflare7d"):
        block = out[key]
        assert block["startDate"] and block["endDate"], key
        assert block["startDate"] <= block["endDate"], key
    assert (out["searchConsole24h"]["startDate"], out["searchConsole24h"]["endDate"]) == (
        "2026-12-16", "2026-12-16")
    assert (out["cloudflare7d"]["startDate"], out["cloudflare7d"]["endDate"]) == (
        "2026-12-10", "2026-12-17")
    # 凍結區塊：補日期精度的窗，原本的欄位一個不動
    cf24 = out["cloudflare24h"]
    assert (cf24["startDate"], cf24["endDate"], cf24["days"]) == ("2026-04-08", "2026-04-09", 1)
    assert cf24["label"] == "Last 24 hours (GMT+8)"
    assert cf24["aiCrawlers"]["detectedRequests"] == 1060


def test_without_cache_mirrors_existing_blocks_or_keeps_value(monkeypatch, tmp_path):
    doc = json.loads(json.dumps(FROZEN_DOC))
    doc["ga"] = {"totals": {"activeUsers": 5}, "topPages": [{"path": "/x/", "views": 1}]}
    doc["cloudflare24h"]["startDate"] = "2026-04-09"  # 已有的值不覆寫
    out = _run(monkeypatch, tmp_path, doc, with_cache=False)

    assert out["totals"] == {"activeUsers": 5}
    assert out["topPages"] == [{"path": "/x/", "views": 1}]
    # 沒有 cloudflare7d 可以鏡像：保留原值，誠實標 unsynced
    assert out["countries"] == [{"country": "Taiwan", "requests": 1945}]
    dep = _deprecated(out)
    assert dep["countries"]["status"] == "unsynced"
    assert dep["totals"]["status"] == "mirror"
    assert out["cloudflare24h"]["startDate"] == "2026-04-09"
    assert out["cloudflare24h"]["endDate"] == "2026-04-09"
