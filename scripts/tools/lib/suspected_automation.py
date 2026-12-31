"""suspected_automation.py — 「疑似自動化流量」在 GA4 端的唯一定義

為什麼存在：2026-10 底起一支無頭瀏覽器爬蟲（Cloudflare 看到 UA 在 Chrome 121–154 之間輪換）
每天在 GA 留下 2,000–5,000 次瀏覽，2026-12-11 占全站 8,634 次裡的 3,285 次（38%）。
這次不擋它，只讓儀表板同時報「原始」與「扣掉疑似自動化」兩組數字，並報占比。
2026-12-31 查到第二支（1920x1080、Chrome 154.0.8037.*，近 7 天約占中國流量 23%），併成指紋 B。
定義只寫在這裡，fetch-ga4.py（儀表板窗口）與 fetch-analytics-history.py（逐日）共用，
輸出 JSON 也帶著定義，讀數字的人知道扣掉的是什麼。

定義（任一成立就算）：
  1. GA4 指紋 A（2026-12-13 起）：country=China、deviceCategory=desktop、operatingSystem=Windows、
     browser=Chrome、screenResolution=1280x1200、sessionSource=(direct) 全部成立。
     集中在廣東珠三角，停留約 4 秒。
  2. GA4 指紋 B（2026-12-31 起）：同上前五項但 screenResolution=1920x1080，
     而且 browserVersion 以 154.0.8037. 開頭。九成打 /embed/，每次只看一頁、停留約 10 秒，
     小版號（.17／.93／.97…）均勻輪換。v1（2026-12-13〜12-31）只認 A，用 v1 算出來的
     「扣掉後」仍含 B。
  3. client_signals 帶任何旗標（webdriver / headless_ua / screen_1280x1200）：
     Layout.astro 2026-12-13 起送，USE_CLIENT_SIGNALS 打開才算進來。
     2026-12-31 打開：GA Admin 已註冊、instrumentation-audit --live 無漂移，12-13 起每天都有值，
     (not set) 從第一天 11.7% 降到 12-15 之後 1.5% 以下。12-13 以前的日子沒有這個維度，
     那幾天只靠指紋 A／B 扣除。定義 id 隨之變成 ga4-fingerprint-v2+client-signals。

GA4 指紋之間是 OR；每個指紋裡面的條件是 AND。exact 是完全相同，beginsWith 是前綴
（GA4 Data API StringFilter BEGINS_WITH）。加指紋或改條件就換 DEFINITION_VERSION，
前後兩段數字才不會被當成同一把尺。

USE_CLIENT_SIGNALS 什麼時候打開：GA Admin 已註冊 client_signals（instrumentation-audit.py
--live 沒有 ERROR），而且上線後累積了至少 7 天資料。沒註冊就打開，查詢會因為維度不存在
而失敗；資料不夠就打開，窗口裡多數事件還是 (not set)，第二條等於沒作用卻看起來像有。
打開時一併把 DEFINITION_ID 換掉，前後兩段數字才不會被當成同一把尺。

google library 一律在函式裡 lazy import（同 sense_client.py），這個 module 本身純 stdlib，
測試與沒有 venv 的環境都能載入。
"""

DEFINITION_VERSION = "ga4-fingerprint-v2"

_CN_WIN_CHROME_DIRECT = (
    ("country", "China"),
    ("deviceCategory", "desktop"),
    ("operatingSystem", "Windows"),
    ("browser", "Chrome"),
    ("sessionSource", "(direct)"),
)

GA4_FINGERPRINTS = (
    {
        "id": "A",
        "label": "廣東 1280x1200 無頭瀏覽器",
        "labelEn": "Guangdong 1280x1200 headless browser",
        "exact": _CN_WIN_CHROME_DIRECT + (("screenResolution", "1280x1200"),),
        "beginsWith": (),
    },
    {
        "id": "B",
        "label": "打 /embed/ 的 1920x1080 Chrome 154.0.8037.*",
        "labelEn": "1920x1080 Chrome 154.0.8037.* hitting /embed/",
        "exact": _CN_WIN_CHROME_DIRECT + (("screenResolution", "1920x1080"),),
        "beginsWith": (("browserVersion", "154.0.8037."),),
    },
)

CLIENT_SIGNALS_DIMENSION = "customEvent:client_signals"
CLIENT_SIGNALS_FLAGS = ("webdriver", "headless_ua", "screen_1280x1200")
USE_CLIENT_SIGNALS = True


def _use_signals(use_client_signals):
    return USE_CLIENT_SIGNALS if use_client_signals is None else bool(use_client_signals)


def definition_id(use_client_signals=None):
    return DEFINITION_VERSION + ("+client-signals" if _use_signals(use_client_signals) else "")


def describe_fingerprint(fp):
    """One fingerprint in one line: exact conditions, then prefix conditions with a trailing *."""
    parts = [f"{k}={v}" for k, v in fp["exact"]]
    parts += [f"{k}={v}*" for k, v in fp["beginsWith"]]
    return "、".join(parts)


def describe(use_client_signals=None):
    """Plain-language definition, written into the output JSON next to the numbers."""
    text = "；或 ".join(
        f"GA4 指紋 {fp['id']}：{describe_fingerprint(fp)}" for fp in GA4_FINGERPRINTS
    )
    if _use_signals(use_client_signals):
        text += "；或 client_signals 帶 " + " / ".join(CLIENT_SIGNALS_FLAGS) + " 任一旗標"
    return text


def definition(use_client_signals=None):
    return {
        "id": definition_id(use_client_signals),
        "text": describe(use_client_signals),
        "ga4Fingerprints": [
            {
                "id": fp["id"],
                "label": fp["label"],
                "labelEn": fp["labelEn"],
                "exact": dict(fp["exact"]),
                "beginsWith": dict(fp["beginsWith"]),
            }
            for fp in GA4_FINGERPRINTS
        ],
        "clientSignals": list(CLIENT_SIGNALS_FLAGS) if _use_signals(use_client_signals) else None,
    }


def fingerprint_filter(fp):
    """GA4 FilterExpression for one fingerprint: every exact and prefix condition must hold."""
    from google.analytics.data_v1beta.types import Filter, FilterExpression, FilterExpressionList

    match = Filter.StringFilter.MatchType

    def cond(field, value, match_type):
        return FilterExpression(
            filter=Filter(
                field_name=field,
                string_filter=Filter.StringFilter(match_type=match_type, value=value),
            )
        )

    return FilterExpression(
        and_group=FilterExpressionList(
            expressions=[cond(f, v, match.EXACT) for f, v in fp["exact"]]
            + [cond(f, v, match.BEGINS_WITH) for f, v in fp["beginsWith"]]
        )
    )


def suspected_filter(use_client_signals=None):
    """GA4 FilterExpression matching suspected automated traffic (any fingerprint, OR)."""
    from google.analytics.data_v1beta.types import Filter, FilterExpression, FilterExpressionList

    fingerprints = [fingerprint_filter(fp) for fp in GA4_FINGERPRINTS]
    any_fingerprint = FilterExpression(or_group=FilterExpressionList(expressions=fingerprints))
    if not _use_signals(use_client_signals):
        return any_fingerprint
    flagged = FilterExpression(
        filter=Filter(
            field_name=CLIENT_SIGNALS_DIMENSION,
            string_filter=Filter.StringFilter(
                match_type=Filter.StringFilter.MatchType.FULL_REGEXP,
                value=".*(" + "|".join(CLIENT_SIGNALS_FLAGS) + ").*",
            ),
        )
    )
    return FilterExpression(or_group=FilterExpressionList(expressions=[*fingerprints, flagged]))


def excluding_filter(use_client_signals=None):
    """GA4 FilterExpression for everything except suspected automated traffic."""
    from google.analytics.data_v1beta.types import FilterExpression

    return FilterExpression(not_expression=suspected_filter(use_client_signals))


def share(part, whole):
    """part / whole rounded to 4 places; None when whole is 0 or missing."""
    try:
        return round(float(part) / float(whole), 4) if whole else None
    except (TypeError, ValueError):
        return None
