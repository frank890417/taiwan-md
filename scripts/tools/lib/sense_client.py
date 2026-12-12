#!/usr/bin/env python3
"""sense_client.py — 共用 GA4 + Search Console client（ANALYSIS-PIPELINE 地基）

把 fetch-ga4.py / fetch-search-console.py 的憑證機制抽成可重用 module，
讓 ga-query / sc-query / ga-window-compare / referral-attribution 共享同一條
auth 路徑，不各自重打。

憑證來源（沿用 fetch-ga4.py 慣例）:
    ~/.config/taiwan-md/credentials/google-service-account.json
    ~/.config/taiwan-md/credentials/.env  →  GA4_PROPERTY_ID / SC_SITE_URL
    venv: ~/.config/taiwan-md/venv/（自動 re-exec）

用法（在每支 script main 最前面）:
    import sys, pathlib
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    from lib.sense_client import reexec_in_venv
    reexec_in_venv()                       # 必須在 import google 之前
    from lib.sense_client import ga_client, sc_service, property_id, sc_site_url

設計鐵律:
    - google library 一律 lazy import（function 內），module load 時不碰 google，
      否則 reexec 前就會 ImportError。
    - cred 檔在 repo 內 = SECURITY abort（不可把金鑰 commit 進 git）。

來源: 2026-06-05 ANALYSIS-PIPELINE 造橋（design: reports/analysis-pipeline-design-2026-06-05.md）
"""
import os
import sys
from pathlib import Path

CONFIG_DIR = Path.home() / ".config" / "taiwan-md"
CREDENTIALS_DIR = CONFIG_DIR / "credentials"
VENV_DIR = CONFIG_DIR / "venv"
ENV_FILE = CREDENTIALS_DIR / ".env"
SERVICE_ACCOUNT_FILE = CREDENTIALS_DIR / "google-service-account.json"
SETUP_GUIDE = "docs/pipelines/SENSE-FETCHER-SETUP.md"


def fail(msg, code=1):
    print(f"❌ {msg}", file=sys.stderr)
    print(f"   Setup guide: {SETUP_GUIDE}", file=sys.stderr)
    sys.exit(code)


def reexec_in_venv():
    """Re-exec into ~/.config/taiwan-md/venv if it exists and we're not already in it.

    Must be called BEFORE any google library import. venv python is usually a symlink
    to system python, so compare sys.prefix vs sys.base_prefix (Python's venv detection)
    rather than executable paths.
    """
    venv_python = VENV_DIR / "bin" / "python3"
    if not venv_python.exists():
        return  # no venv, proceed with system python
    in_venv = sys.prefix != sys.base_prefix
    if in_venv and Path(sys.prefix).resolve() == VENV_DIR.resolve():
        return  # already in the right venv
    os.execv(str(venv_python), [str(venv_python), *sys.argv])


def load_env():
    env = dict(os.environ)
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text().splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, _, v = line.partition("=")
            env[k.strip()] = v.strip().strip("'\"")
    return env


def _cred_path():
    env = load_env()
    cred_path = env.get("GOOGLE_APPLICATION_CREDENTIALS", "").strip()
    if cred_path:
        cred_path = Path(cred_path).expanduser()
    elif SERVICE_ACCOUNT_FILE.exists():
        cred_path = SERVICE_ACCOUNT_FILE
    else:
        fail(
            f"Google service account key not found at {SERVICE_ACCOUNT_FILE}\n"
            f"   Set GOOGLE_APPLICATION_CREDENTIALS or put the JSON key there."
        )
    # Guard rail: never read a key that lives inside the repo (would mean it's committed)
    try:
        if cred_path.resolve().is_relative_to(Path.cwd().resolve()):
            fail(f"SECURITY: service account key {cred_path} is inside the repo!")
    except AttributeError:  # py<3.9 fallback
        if str(Path.cwd().resolve()) in str(cred_path.resolve()):
            fail(f"SECURITY: service account key {cred_path} is inside the repo!")
    return cred_path


def property_id():
    pid = load_env().get("GA4_PROPERTY_ID", "").strip()
    if not pid:
        fail(f"GA4_PROPERTY_ID not set in {ENV_FILE}")
    return pid


def sc_site_url():
    url = load_env().get("SC_SITE_URL", "").strip() or load_env().get(
        "SEARCH_CONSOLE_SITE_URL", "").strip()
    if not url:
        fail(f"SC_SITE_URL not set in {ENV_FILE}")
    return url


def _ga_credentials():
    from google.oauth2 import service_account
    return service_account.Credentials.from_service_account_file(str(_cred_path()))


def ga_client():
    """Return a GA4 BetaAnalyticsDataClient (Data API: runReport + runRealtimeReport)."""
    try:
        from google.analytics.data_v1beta import BetaAnalyticsDataClient
    except ImportError as e:
        fail(
            f"Missing library {e.name}. Install into venv:\n"
            f"   {VENV_DIR}/bin/pip install google-analytics-data google-auth"
        )
    return BetaAnalyticsDataClient(credentials=_ga_credentials())


_SC_SERVICE = None


def sc_service():
    """Return a Search Console API service (webmasters v1, readonly). Built once per process."""
    global _SC_SERVICE
    if _SC_SERVICE is not None:
        return _SC_SERVICE
    try:
        from google.oauth2 import service_account
        from googleapiclient.discovery import build
    except ImportError as e:
        fail(
            f"Missing library {e.name}. Install into venv:\n"
            f"   {VENV_DIR}/bin/pip install google-api-python-client google-auth"
        )
    creds = service_account.Credentials.from_service_account_file(
        str(_cred_path()),
        scopes=["https://www.googleapis.com/auth/webmasters.readonly"],
    )
    _SC_SERVICE = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
    return _SC_SERVICE


# ── GA4 query helpers (used by ga-query.py / ga-window-compare.py) ────────────

def ga_run(dimensions, metrics, start, end, dim_filter=None, order_by=None,
           desc=True, limit=None):
    """Run a GA4 report. dim_filter: list of (field, op, value); op in
    {exact, contains, begins, regex}, joined with AND. Returns list of
    {"dims": [...], "mets": [...]}."""
    from google.analytics.data_v1beta.types import (
        DateRange, Dimension, Filter, FilterExpression, FilterExpressionList,
        Metric, RunReportRequest, OrderBy,
    )
    client = ga_client()

    def _one(field, op, value):
        sf = Filter.StringFilter
        mt = {
            "exact": sf.MatchType.EXACT,
            "contains": sf.MatchType.CONTAINS,
            "begins": sf.MatchType.BEGINS_WITH,
            "regex": sf.MatchType.FULL_REGEXP,
        }.get(op, sf.MatchType.EXACT)
        return FilterExpression(filter=Filter(
            field_name=field, string_filter=sf(match_type=mt, value=value)))

    expr = None
    if dim_filter:
        exprs = [_one(f, o, v) for (f, o, v) in dim_filter]
        expr = exprs[0] if len(exprs) == 1 else FilterExpression(
            and_group=FilterExpressionList(expressions=exprs))

    req = RunReportRequest(
        property=f"properties/{property_id()}",
        date_ranges=[DateRange(start_date=start, end_date=end)],
        dimensions=[Dimension(name=d) for d in dimensions],
        metrics=[Metric(name=m) for m in metrics],
        dimension_filter=expr,
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name=order_by), desc=desc)]
        if order_by else None,
        limit=limit,
    )
    resp = client.run_report(req)
    return [{"dims": [d.value for d in r.dimension_values],
             "mets": [m.value for m in r.metric_values]} for r in resp.rows]


def ga_realtime(dimensions, metrics, limit=None):
    from google.analytics.data_v1beta.types import (
        Dimension, Metric, RunRealtimeReportRequest)
    client = ga_client()
    req = RunRealtimeReportRequest(
        property=f"properties/{property_id()}",
        dimensions=[Dimension(name=d) for d in dimensions],
        metrics=[Metric(name=m) for m in metrics],
        limit=limit,
    )
    resp = client.run_realtime_report(req)
    return [{"dims": [d.value for d in r.dimension_values],
             "mets": [m.value for m in r.metric_values]} for r in resp.rows]


SC_PAGE_SIZE = 25000  # Search Analytics API 單次上限


def _sc_execute(body, retries=3):
    """一次 API 呼叫；429／5xx 退避重試（日帳回填一次打幾百次，偶發限流不該整批失敗）。"""
    import time
    for attempt in range(retries + 1):
        try:
            return sc_service().searchanalytics().query(
                siteUrl=sc_site_url(), body=body).execute()
        except Exception as e:  # noqa: BLE001
            status = getattr(getattr(e, "resp", None), "status", None)
            if attempt < retries and status in (429, 500, 502, 503, 504):
                time.sleep(2 ** attempt * 5)
                continue
            raise


def sc_query(dimensions, start, end, dim_filters=None, row_limit=1000,
             data_state=None, search_type=None):
    """Run a Search Console query. dim_filters: list of dicts
    {dimension, operator, expression}. Returns list of
    {keys, clicks, impressions, ctr, position}.

    row_limit > 25,000 時用 startRow 往下翻到 row_limit 或 API 沒資料為止；
    row_limit <= 0 = 抓到底。data_state: None/'final'（只要結算完的日子，API 預設）
    或 'all'（含最近一兩天還在變的數字）。search_type: web（預設）/image/video/news/discover。
    """
    rows = []
    start_row = 0
    while True:
        want = SC_PAGE_SIZE if row_limit <= 0 else min(SC_PAGE_SIZE, row_limit - len(rows))
        if want <= 0:
            break
        body = {"startDate": start, "endDate": end,
                "dimensions": dimensions, "rowLimit": want}
        if start_row:
            body["startRow"] = start_row
        if dim_filters:
            body["dimensionFilterGroups"] = [{"filters": dim_filters}]
        if data_state:
            body["dataState"] = data_state
        if search_type:
            body["type"] = search_type
        batch = _sc_execute(body).get("rows", [])
        rows.extend(batch)
        if len(batch) < want:
            break
        start_row += len(batch)
    return rows


def sc_last_final_date(lookback_days=10):
    """SC 結算完（dataState=final）的最後一天，YYYY-MM-DD；查不到回 None。

    SC 約落後兩到三天；dataState=all 會多給一兩天還在長的數字（2026-12-11 在
    12-12 抓是 688 點擊，12-13 再抓是 1,606）。日帳只收 final 的日子。
    """
    from datetime import date, timedelta
    end = date.today().isoformat()
    start = (date.today() - timedelta(days=lookback_days)).isoformat()
    rows = sc_query(["date"], start, end, row_limit=lookback_days + 2, data_state="final")
    dates = sorted(r["keys"][0] for r in rows if r.get("keys"))
    return dates[-1] if dates else None


if __name__ == "__main__":
    # smoke test
    reexec_in_venv()
    print("property_id:", property_id())
    print("sc_site_url:", sc_site_url())
    print("cred:", _cred_path())
    print("✅ sense_client OK")
