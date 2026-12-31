"""
test_ga_precision.py — GA 量測精確化（2026-12-13）

嵌入中心 /embed/ 一個網址服務上千篇文章，GA 收到的標題從同一個改成一篇一個
（Layout.astro gaTitleQueryKeys）。這裡驗證儀表板那一側跟得上：
  - fetch-ga4.py 排行用 pagePath，標題另查，查詢後綴拿掉再挑（不讓 /embed/ 碎掉）
  - client_signals 走 gtag('config') 的 cfg，instrumentation-audit 看得到它、SSOT 有宣告
  - 疑似自動化：定義只有一份；儀表板原始數字不動，旁邊多「扣掉後」與占比；舊快取照常產出

全部用假資料，不連線、不碰 ~/.config/taiwan-md/cache。
"""
import importlib.util
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools" / "lib"))
import suspected_automation as SA  # noqa: E402


def _load(name, rel):
    spec = importlib.util.spec_from_file_location(name, ROOT / rel)
    mod = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(mod)
    return mod


GA = _load("fetch_ga4_precision", "scripts/tools/fetch-ga4.py")
AUDIT = _load("instrumentation_audit_precision", "scripts/tools/instrumentation-audit.py")
GEN = _load("generate_dashboard_analytics_precision", "scripts/tools/generate-dashboard-analytics.py")
HIST = _load("fetch_analytics_history_precision", "scripts/tools/fetch-analytics-history.py")


# ── 標題後綴：Layout.astro 的格式「<標題> · key=value | Taiwan.md」 ──────────
def test_page_own_title_strips_query_suffix_before_brand():
    assert (
        GA.page_own_title("嵌入中心：把台灣放進你的網站 · p=people/草東沒有派對 | Taiwan.md")
        == "嵌入中心：把台灣放進你的網站 | Taiwan.md"
    )


def test_page_own_title_strips_every_key_and_titles_without_brand():
    assert (
        GA.page_own_title("台灣市值前 50 大企業排名 · industry=24 · county=新竹市 | Taiwan.md")
        == "台灣市值前 50 大企業排名 | Taiwan.md"
    )
    assert GA.page_own_title("歷史 - Taiwan.md · route=nightMarkets") == "歷史 - Taiwan.md"


def test_page_own_title_leaves_ordinary_titles_alone():
    for t in (
        "開源台灣知識庫 | Taiwan.md",
        "三毛：把逃離寫成自由的人 | Taiwan.md",
        "Taiwan · Food | Taiwan.md",  # 「 · 」後面不是 key= 就不是後綴
        "",
    ):
        assert GA.page_own_title(t) == t


def test_pick_page_titles_sums_suffixed_variants_into_the_page_title():
    rows = [
        ("/embed/", "嵌入中心：把台灣放進你的網站 · p=a | Taiwan.md", 1),
        ("/embed/", "嵌入中心：把台灣放進你的網站 · p=b | Taiwan.md", 1),
        ("/embed/", "嵌入中心：把台灣放進你的網站 · term=video | Taiwan.md", 2),
        # 瀏覽器翻譯過的版本單一列較多，但合併後仍輸給本來的標題
        ("/embed/", "嵌入中心：把台湾放进你的网站 | Taiwan.md", 3),
        ("/people/x/", "某人 | Taiwan.md", 5),
    ]
    assert GA.pick_page_titles(rows) == {
        "/embed/": "嵌入中心：把台灣放進你的網站 | Taiwan.md",
        "/people/x/": "某人 | Taiwan.md",
    }


# ── client_signals：config 參數 → page_view 與所有事件 ────────────────────────
def test_audit_reads_config_params_into_page_view_and_every_event(tmp_path):
    f = tmp_path / "Tracker.astro"
    f.write_text(
        """
        var cfg = {};
        cfg.client_signals = 'none';
        if (cfg.page_title === 'x') {}
        gtag('set', { only_set: 1 });
        gtag('config', 'G-TEST', cfg);
        gtag('event', 'sound_play', { sound_file: 'a.mp3' });
        """,
        encoding="utf-8",
    )
    events = AUDIT.parse_fired_events([f])
    assert events["page_view"] == {"client_signals"}
    assert events["sound_play"] == {"sound_file", "client_signals"}
    # gtag('set') 的自訂參數 GA4 不會帶（2026-12-13 實測），不算 fire
    assert not any("only_set" in ps for ps in events.values())


def test_repo_client_signals_is_fired_declared_and_audit_clean():
    events = AUDIT.parse_fired_events(AUDIT.TRACKER_FILES)
    declared, deprecated = AUDIT.load_ssot()
    assert "client_signals" in events["page_view"]
    assert "client_signals" in declared
    fired = set().union(*events.values())
    assert fired - declared - set(AUDIT.IGNORE_PARAMS) - deprecated == set()


# ── 疑似自動化：定義與儀表板欄位 ───────────────────────────────────────────
_CN_WIN_CHROME_DIRECT = {
    "country": "China",
    "deviceCategory": "desktop",
    "operatingSystem": "Windows",
    "browser": "Chrome",
    "sessionSource": "(direct)",
}


def test_definition_v2_has_both_fingerprints_and_client_signals_is_on():
    # 2026-12-31 起預設打開 client_signals
    assert SA.USE_CLIENT_SIGNALS is True
    assert SA.definition()["id"] == "ga4-fingerprint-v2+client-signals"
    d = SA.definition(use_client_signals=False)
    assert d["id"] == "ga4-fingerprint-v2" and d["clientSignals"] is None
    fps = {fp["id"]: fp for fp in d["ga4Fingerprints"]}
    assert set(fps) == {"A", "B"}
    assert fps["A"]["exact"] == {**_CN_WIN_CHROME_DIRECT, "screenResolution": "1280x1200"}
    assert fps["A"]["beginsWith"] == {}
    # 2026-12-31 第二支：1920x1080，Chrome 154.0.8037.* 小版號輪換
    assert fps["B"]["exact"] == {**_CN_WIN_CHROME_DIRECT, "screenResolution": "1920x1080"}
    assert fps["B"]["beginsWith"] == {"browserVersion": "154.0.8037."}
    for fp in fps.values():
        assert fp["label"] and fp["labelEn"]
    # 說明文字兩個指紋都要列出來，前綴條件帶 *
    assert "指紋 A" in d["text"] and "指紋 B" in d["text"]
    assert "screenResolution=1280x1200" in d["text"]
    assert "browserVersion=154.0.8037.*" in d["text"]
    on = SA.definition(use_client_signals=True)
    assert on == SA.definition()
    assert on["id"] != d["id"] and on["clientSignals"] == list(SA.CLIENT_SIGNALS_FLAGS)
    # 旗標名要跟 Layout.astro 送的一致
    layout = (ROOT / "src" / "layouts" / "Layout.astro").read_text(encoding="utf-8")
    for flag in SA.CLIENT_SIGNALS_FLAGS:
        assert f"sig.push('{flag}')" in layout


def _flatten(expr):
    """FilterExpression → nested tuples, so the tests can read its shape."""
    kind = expr._pb.WhichOneof("expr")
    if kind == "and_group":
        return ("and", [_flatten(e) for e in expr.and_group.expressions])
    if kind == "or_group":
        return ("or", [_flatten(e) for e in expr.or_group.expressions])
    if kind == "not_expression":
        return ("not", _flatten(expr.not_expression))
    f = expr.filter
    return (f.field_name, f.string_filter.match_type.name, f.string_filter.value)


def test_suspected_filter_ors_the_fingerprints_and_b_matches_version_prefix():
    pytest = __import__("pytest")
    pytest.importorskip("google.analytics.data_v1beta")
    kind, groups = _flatten(SA.suspected_filter(use_client_signals=False))
    assert kind == "or" and len(groups) == 2
    a, b = groups
    assert a[0] == "and" and b[0] == "and"
    assert ("screenResolution", "EXACT", "1280x1200") in a[1]
    assert ("screenResolution", "EXACT", "1920x1080") in b[1]
    assert ("browserVersion", "BEGINS_WITH", "154.0.8037.") in b[1]
    assert not any(c[0] == "browserVersion" for c in a[1])
    for field, value in _CN_WIN_CHROME_DIRECT.items():
        assert (field, "EXACT", value) in a[1] and (field, "EXACT", value) in b[1]
    # client_signals 打開：多一個 OR 分支，兩個指紋都還在
    kind_on, groups_on = _flatten(SA.suspected_filter(use_client_signals=True))
    assert kind_on == "or" and len(groups_on) == 3 and groups_on[:2] == groups
    assert groups_on[2][0] == SA.CLIENT_SIGNALS_DIMENSION
    # 扣掉後 = NOT(疑似)，同一個運算式
    assert _flatten(SA.excluding_filter(use_client_signals=False)) == ("not", (kind, groups))


def test_share_handles_zero_and_missing():
    assert SA.share(77307, 253915) == 0.3045
    assert SA.share(5, 0) is None and SA.share(5, None) is None


def _overall(views, users, events, eng):
    return {"screenPageViews": views, "activeUsers": users, "eventCount": events,
            "newUsers": users, "averageSessionDuration": 10.0, "engagementRate": eng,
            "bounceRate": 1 - eng}


def _page(path, title, views):
    return {"dim_0": path, "dim_1": title, "metrics": [
        {"name": "screenPageViews", "value": str(views)},
        {"name": "activeUsers", "value": str(views)},
        {"name": "eventCount", "value": str(views)}]}


def test_generator_keeps_raw_totals_and_adds_excluding_and_share():
    ga_raw = {
        "period": {"start": "2026-11-15", "end": "2026-12-13", "days": 28},
        "overall": _overall(1000, 800, 5000, 0.4),
        "top_pages": [_page("/embed/", "嵌入中心 | Taiwan.md", 600), _page("/", "首頁 | Taiwan.md", 400)],
        "overall_suspected_automation": _overall(300, 320, 2000, 0.04),
        "overall_excluding_suspected_automation": _overall(700, 480, 3000, 0.59),
        "top_pages_excluding_suspected_automation": [_page("/", "首頁 | Taiwan.md", 390)],
        "suspected_automation_definition": SA.definition(),
    }
    ga = GEN.build_ga_section(ga_raw)
    assert ga["totals"]["screenPageViews"] == 1000  # 原始數字不動
    assert ga["topPages"][0]["path"] == "/embed/"
    assert ga["totalsExcludingSuspectedAutomation"]["screenPageViews"] == 700
    assert ga["totalsExcludingSuspectedAutomation"]["engagementRate"] == 0.59  # 率另查，不是相減
    assert [p["path"] for p in ga["topPagesExcludingSuspectedAutomation"]] == ["/"]
    sa = ga["suspectedAutomation"]
    assert sa["shareOfPageViews"] == 0.3 and sa["shareOfActiveUsers"] == 0.4
    assert sa["shareOfEvents"] == 0.4 and sa["definition"]["id"] == SA.definition_id()
    assert sa["byFingerprint"] == []  # 快取沒有逐指紋報告時是空的，不是缺


def test_generator_adds_each_fingerprints_size_and_behaviour():
    ga_raw = {
        "period": {"start": "2026-12-03", "end": "2026-12-31", "days": 28},
        "overall": _overall(1000, 800, 5000, 0.4),
        "top_pages": [],
        "overall_suspected_automation": _overall(400, 420, 2500, 0.1),
        "overall_excluding_suspected_automation": _overall(600, 380, 2500, 0.6),
        "top_pages_excluding_suspected_automation": [],
        "overall_suspected_automation_by_fingerprint": {
            "A": _overall(300, 310, 2000, 0.065),
            "B": _overall(100, 110, 500, 0.324),
        },
        "suspected_automation_definition": SA.definition(),
    }
    sa = GEN.build_ga_section(ga_raw)["suspectedAutomation"]
    by = {f["id"]: f for f in sa["byFingerprint"]}
    assert by["A"]["screenPageViews"] == 300 and by["A"]["shareOfPageViews"] == 0.3
    assert by["B"]["screenPageViews"] == 100 and by["B"]["shareOfPageViews"] == 0.1
    assert by["B"]["engagementRate"] == 0.324 and by["B"]["avgEngagementSeconds"] == 10.0


def test_generator_reads_old_cache_without_the_split():
    ga = GEN.build_ga_section({"period": {}, "overall": _overall(10, 8, 50, 0.5), "top_pages": []})
    assert ga["totals"]["screenPageViews"] == 10
    for key in ("totalsExcludingSuspectedAutomation", "topPagesExcludingSuspectedAutomation",
                "suspectedAutomation"):
        assert key not in ga


def test_history_adds_excluding_fields_next_to_raw():
    section = {"totals": {"activeUsers": 9, "screenPageViews": 12},
               "daily": [{"date": "2026-12-11", "activeUsers": 5, "screenPageViews": 7},
                         {"date": "2026-12-12", "activeUsers": 4, "screenPageViews": 5}]}
    HIST.add_excluding_suspected_automation(section, {"2026-12-11": (3, 4)}, (3, 4))
    d11, d12 = section["daily"]
    assert d11["screenPageViews"] == 7 and d11["screenPageViewsExcludingSuspectedAutomation"] == 4
    assert d12["activeUsersExcludingSuspectedAutomation"] == 0  # 扣完沒有列 = 0，不是缺
    assert section["totals"]["screenPageViewsExcludingSuspectedAutomation"] == 4
    assert section["suspectedAutomationDefinition"]["id"] == SA.definition_id()
