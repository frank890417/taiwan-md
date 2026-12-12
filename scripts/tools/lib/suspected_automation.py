"""suspected_automation.py — 「疑似自動化流量」在 GA4 端的唯一定義

為什麼存在：2026-10 底起一支無頭瀏覽器爬蟲（Cloudflare 看到 UA 在 Chrome 121–154 之間輪換）
每天在 GA 留下 2,000–5,000 次瀏覽，2026-12-11 占全站 8,634 次裡的 3,285 次（38%）。
這次不擋它，只讓儀表板同時報「原始」與「扣掉疑似自動化」兩組數字，並報占比。
定義只寫在這裡，fetch-ga4.py（儀表板窗口）與 fetch-analytics-history.py（逐日）共用，
輸出 JSON 也帶著定義，讀數字的人知道扣掉的是什麼。

定義（任一成立就算）：
  1. GA4 指紋：country=China、deviceCategory=desktop、operatingSystem=Windows、
     browser=Chrome、screenResolution=1280x1200、sessionSource=(direct) 全部成立。
  2. client_signals 帶任何旗標（webdriver / headless_ua / screen_1280x1200）：
     Layout.astro 2026-12-13 起送，USE_CLIENT_SIGNALS 打開才算進來。

USE_CLIENT_SIGNALS 什麼時候打開：GA Admin 已註冊 client_signals（instrumentation-audit.py
--live 沒有 ERROR），而且上線後累積了至少 7 天資料。沒註冊就打開，查詢會因為維度不存在
而失敗；資料不夠就打開，窗口裡多數事件還是 (not set)，第二條等於沒作用卻看起來像有。
打開時一併把 DEFINITION_ID 換掉，前後兩段數字才不會被當成同一把尺。

google library 一律在函式裡 lazy import（同 sense_client.py），這個 module 本身純 stdlib，
測試與沒有 venv 的環境都能載入。
"""

GA4_FINGERPRINT = (
    ("country", "China"),
    ("deviceCategory", "desktop"),
    ("operatingSystem", "Windows"),
    ("browser", "Chrome"),
    ("screenResolution", "1280x1200"),
    ("sessionSource", "(direct)"),
)

CLIENT_SIGNALS_DIMENSION = "customEvent:client_signals"
CLIENT_SIGNALS_FLAGS = ("webdriver", "headless_ua", "screen_1280x1200")
USE_CLIENT_SIGNALS = False


def _use_signals(use_client_signals):
    return USE_CLIENT_SIGNALS if use_client_signals is None else bool(use_client_signals)


def definition_id(use_client_signals=None):
    return "ga4-fingerprint-v1" + ("+client-signals" if _use_signals(use_client_signals) else "")


def describe(use_client_signals=None):
    """Plain-language definition, written into the output JSON next to the numbers."""
    text = "GA4 指紋：" + "、".join(f"{k}={v}" for k, v in GA4_FINGERPRINT)
    if _use_signals(use_client_signals):
        text += "；或 client_signals 帶 " + " / ".join(CLIENT_SIGNALS_FLAGS) + " 任一旗標"
    return text


def definition(use_client_signals=None):
    return {
        "id": definition_id(use_client_signals),
        "text": describe(use_client_signals),
        "ga4Fingerprint": dict(GA4_FINGERPRINT),
        "clientSignals": list(CLIENT_SIGNALS_FLAGS) if _use_signals(use_client_signals) else None,
    }


def suspected_filter(use_client_signals=None):
    """GA4 FilterExpression matching suspected automated traffic."""
    from google.analytics.data_v1beta.types import Filter, FilterExpression, FilterExpressionList

    exact = Filter.StringFilter.MatchType.EXACT
    fingerprint = FilterExpression(
        and_group=FilterExpressionList(
            expressions=[
                FilterExpression(
                    filter=Filter(
                        field_name=field,
                        string_filter=Filter.StringFilter(match_type=exact, value=value),
                    )
                )
                for field, value in GA4_FINGERPRINT
            ]
        )
    )
    if not _use_signals(use_client_signals):
        return fingerprint
    flagged = FilterExpression(
        filter=Filter(
            field_name=CLIENT_SIGNALS_DIMENSION,
            string_filter=Filter.StringFilter(
                match_type=Filter.StringFilter.MatchType.FULL_REGEXP,
                value=".*(" + "|".join(CLIENT_SIGNALS_FLAGS) + ").*",
            ),
        )
    )
    return FilterExpression(or_group=FilterExpressionList(expressions=[fingerprint, flagged]))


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
