#!/usr/bin/env python3
"""
fetch-ga4.py — 抓 Google Analytics 4 (taiwan.md) 的關鍵指標

用法:
    python3 scripts/tools/fetch-ga4.py [--days 1]

憑證來源（優先序）:
    1. ~/.config/taiwan-md/credentials/google-service-account.json
    2. 環境變數 GOOGLE_APPLICATION_CREDENTIALS

屬性 ID 來源:
    ~/.config/taiwan-md/credentials/.env 裡的 GA4_PROPERTY_ID

輸出:
    ~/.config/taiwan-md/cache/ga4-latest.json
    ~/.config/taiwan-md/cache/ga4-{YYYY-MM-DD}.json

依賴:
    google-analytics-data
    google-auth

    推薦安裝到 ~/.config/taiwan-md/venv/:
        python3 -m venv ~/.config/taiwan-md/venv
        ~/.config/taiwan-md/venv/bin/pip install google-analytics-data google-auth

    script 會自動偵測這個 venv 並使用。

來源: 2026-04-11 session α
"""
import json
import os
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "lib"))
from categories import CONTENT_CATEGORY_SLUGS  # noqa: E402
from suspected_automation import (  # noqa: E402
    GA4_FINGERPRINTS,
    definition as automation_definition,
    excluding_filter,
    fingerprint_filter,
    share,
    suspected_filter,
)

CONFIG_DIR = Path.home() / ".config" / "taiwan-md"
CREDENTIALS_DIR = CONFIG_DIR / "credentials"
CACHE_DIR = CONFIG_DIR / "cache"
VENV_DIR = CONFIG_DIR / "venv"
ENV_FILE = CREDENTIALS_DIR / ".env"
SERVICE_ACCOUNT_FILE = CREDENTIALS_DIR / "google-service-account.json"
SETUP_GUIDE = "docs/pipelines/SENSE-FETCHER-SETUP.md"


def load_env():
    env = dict(os.environ)
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text().splitlines():
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" in line:
                k, _, v = line.partition("=")
                env[k.strip()] = v.strip().strip("'\"")
    return env


def fail(msg, code=1):
    print(f"❌ {msg}", file=sys.stderr)
    print(f"   Setup guide: {SETUP_GUIDE}", file=sys.stderr)
    sys.exit(code)


def reexec_in_venv():
    """If a venv exists at ~/.config/taiwan-md/venv, re-exec this script with its python.

    Note: venv python is typically a symlink to the system python, so we can't compare
    executable paths (.resolve() would collapse both sides). Instead use sys.prefix vs
    sys.base_prefix — Python's built-in venv detection.
    """
    venv_python = VENV_DIR / "bin" / "python3"
    if not venv_python.exists():
        return  # no venv, proceed with system python

    # Already in a venv AND that venv is the one we want?
    in_venv = sys.prefix != sys.base_prefix
    if in_venv and Path(sys.prefix).resolve() == VENV_DIR.resolve():
        return  # already in the right venv

    # Re-exec
    os.execv(str(venv_python), [str(venv_python), *sys.argv])


# GA4 Data API：單次 runReport 的 limit 上限是 250,000 列，超過要用 offset 翻頁。
GA4_PAGE_SIZE = 100000


def collect_report_rows(run_page, max_rows=0, page_size=GA4_PAGE_SIZE):
    """Page through a GA4 report with offset/limit until row_count is reached.

    run_page(offset, limit) -> (rows, row_count, metric_headers); row_count is
    the report's total row count as GA4 reports it. max_rows <= 0 means no cap.
    Returns (rows, metric_headers, truncated).

    2026-11-04 evolve: by_lang_pages was one request with limit=500, ordered by
    views — every small-language long tail fell off the end, so the dashboard's
    ga.byLang showed pt / hi / ru / de at 0 and en at 4,612 while GA4 itself had
    en 14,066 / pt 431 / hi 330 / ru 436 / de 1,164 real views.
    """
    rows, headers, offset = [], None, 0
    while True:
        limit = page_size if max_rows <= 0 else min(page_size, max_rows - len(rows))
        if limit <= 0:
            return rows, headers, True
        batch, total, page_headers = run_page(offset, limit)
        batch = list(batch or [])
        if headers is None:
            headers = page_headers
        rows.extend(batch)
        offset += len(batch)
        if not batch or offset >= (total or 0):
            return rows, headers, False
        if max_rows > 0 and len(rows) >= max_rows:
            return rows, headers, True


# GA 收到的標題可能帶查詢後綴：靠查詢參數換內容的殼頁（Layout.astro 的
# gaTitleQueryKeys）把「 · key=value」接在品牌後綴前，例如
# 「嵌入中心：把台灣放進你的網站 · p=people/草東沒有派對 | Taiwan.md」。
# 排行要的是那一頁自己的標題，所以比對前把後綴拿掉。
_TITLE_QUERY_SUFFIX = re.compile(r" · [A-Za-z_]+=.*?(?=(?: \| Taiwan\.md)?$)")


def page_own_title(title):
    """Drop the ' · key=value' part Layout.astro adds for query-driven pages."""
    return _TITLE_QUERY_SUFFIX.sub("", title or "", count=1)


def pick_page_titles(title_rows):
    """{path: title} from (path, title, views) rows, one title per path.

    Titles are first reduced to the page's own title (page_own_title), views
    summed per reduced title, and the title with the most views wins. Without
    the reduction a query-driven page (/embed/) has thousands of one-view
    titles and whichever one GA lists first would be shown.
    """
    sums = {}
    for path, title, views in title_rows:
        own = page_own_title(title)
        per_path = sums.setdefault(path, {})
        per_path[own] = per_path.get(own, 0) + views
    return {
        path: max(per_title.items(), key=lambda kv: (kv[1], kv[0]))[0]
        for path, per_title in sums.items()
    }


def main():
    import argparse

    parser = argparse.ArgumentParser(description="Fetch GA4 data")
    parser.add_argument("--days", type=int, default=1, help="How many days back (end today)")
    parser.add_argument("--max-lang-rows", type=int, default=0,
                        help="Cap on pagePath rows for the per-language report (0 = all rows)")
    args = parser.parse_args()

    # Re-exec in venv if available (must happen before google imports)
    reexec_in_venv()

    try:
        from google.analytics.data_v1beta import BetaAnalyticsDataClient
        from google.analytics.data_v1beta.types import (
            DateRange,
            Dimension,
            Filter,
            FilterExpression,
            Metric,
            RunReportRequest,
            OrderBy,
        )
        from google.oauth2 import service_account
    except ImportError as e:
        fail(
            f"Missing Python library: {e.name}\n"
            f"   Install with:\n"
            f"     python3 -m venv {VENV_DIR}\n"
            f"     {VENV_DIR}/bin/pip install google-analytics-data google-auth\n"
            f"   Or pip install google-analytics-data google-auth --user\n"
            f"   See {SETUP_GUIDE}"
        )

    env = load_env()
    property_id = env.get("GA4_PROPERTY_ID", "").strip()
    if not property_id:
        fail(f"GA4_PROPERTY_ID not set in {ENV_FILE}")

    # Credential file
    cred_path = env.get("GOOGLE_APPLICATION_CREDENTIALS", "").strip()
    if cred_path:
        cred_path = Path(cred_path).expanduser()
    elif SERVICE_ACCOUNT_FILE.exists():
        cred_path = SERVICE_ACCOUNT_FILE
    else:
        fail(
            f"Google service account key not found at {SERVICE_ACCOUNT_FILE}\n"
            f"   Set GOOGLE_APPLICATION_CREDENTIALS or put the JSON key at that path."
        )

    # Guard rail
    if cred_path.resolve().is_relative_to(Path.cwd().resolve()):
        fail(f"SECURITY: service account key {cred_path} is inside the repo!")

    credentials = service_account.Credentials.from_service_account_file(str(cred_path))
    client = BetaAnalyticsDataClient(credentials=credentials)

    end_date = datetime.now().strftime("%Y-%m-%d")
    start_date = (datetime.now() - timedelta(days=args.days)).strftime("%Y-%m-%d")
    date_range = DateRange(start_date=start_date, end_date=end_date)

    # Report 1: Overall metrics
    # overall_request(filter) is reused for the suspected-automation split below.
    def overall_request(dimension_filter=None):
        return RunReportRequest(
            property=f"properties/{property_id}",
            date_ranges=[date_range],
            metrics=[
                Metric(name="activeUsers"),
                Metric(name="newUsers"),
                Metric(name="screenPageViews"),
                Metric(name="eventCount"),
                Metric(name="averageSessionDuration"),
                Metric(name="engagementRate"),
                Metric(name="bounceRate"),
            ],
            dimension_filter=dimension_filter,
        )

    overall_req = overall_request()

    # Report 2: Top pages (include pagePath so dashboard rows can be clickable)
    # Ranked by pagePath alone; titles come from a second lookup (page_titles_for).
    # 2026-12-13: pages that serve many contents under one path now send one GA
    # title per target (/embed/?p=… → "… · p=people/… | Taiwan.md"). Ranking on
    # pagePath+pageTitle would split /embed/ into thousands of one-view rows that
    # all fall out of the top 50, and the dashboard would silently lose it.
    def pages_request(dimension_filter=None):
        return RunReportRequest(
            property=f"properties/{property_id}",
            date_ranges=[date_range],
            dimensions=[Dimension(name="pagePath")],
            metrics=[
                Metric(name="screenPageViews"),
                Metric(name="activeUsers"),
                Metric(name="eventCount"),
                # Per-page stickiness — EVOLVE-PIPELINE Phase 1A documents needing
                # "per-page bounce rate (哪些文章讀者看了就跑)" + dwell, but only the
                # site-wide `overall` block had bounceRate, so EVOLVE was blind to it
                # per article. 2026-06-14 data-state-analysis B10: surface it per page.
                Metric(name="bounceRate"),
                Metric(name="averageSessionDuration"),
            ],
            order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name="screenPageViews"), desc=True)],
            limit=50,
            dimension_filter=dimension_filter,
        )

    pages_req = pages_request()

    # Report 2b: Top *articles* in last 7 days (dimension-filtered to
    # content-article paths only — excludes /, /about, /graph, /map, /dashboard,
    # category hubs (/food/, /history/), etc).
    # Article path shape: /[lang/]?{category}/{slug}/?
    # 分類讀 src/config/categories.json 的內容分類（不含 about）；2026-12-02 前這裡
    # 手寫且漏了 politics，政治類文章不會出現在「本週熱門文章」。
    ARTICLE_CATEGORIES = "|".join(CONTENT_CATEGORY_SLUGS)
    article_regex = rf"^/(en/|ja/|ko/)?({ARTICLE_CATEGORIES})/[^/]+/?$"
    articles_7d_req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[DateRange(start_date="7daysAgo", end_date="today")],
        dimensions=[Dimension(name="pagePath"), Dimension(name="pageTitle")],
        metrics=[
            Metric(name="screenPageViews"),
            Metric(name="activeUsers"),
            Metric(name="eventCount"),
        ],
        dimension_filter=FilterExpression(
            filter=Filter(
                field_name="pagePath",
                string_filter=Filter.StringFilter(
                    match_type=Filter.StringFilter.MatchType.FULL_REGEXP,
                    value=article_regex,
                ),
            )
        ),
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name="screenPageViews"), desc=True)],
        limit=50,
    )

    # Report 3: Traffic sources
    source_req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[date_range],
        dimensions=[Dimension(name="sessionSourceMedium")],
        metrics=[Metric(name="sessions"), Metric(name="activeUsers")],
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name="sessions"), desc=True)],
        limit=25,
    )

    # Report 4: Countries / cities
    geo_req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[date_range],
        dimensions=[Dimension(name="country"), Dimension(name="city")],
        metrics=[Metric(name="activeUsers")],
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name="activeUsers"), desc=True)],
        limit=50,
    )

    # Report 6: All article paths for per-lang aggregation (2026-05-16)
    # Path-prefix based lang derivation (zh-TW = no prefix, en/ja/ko/es/fr = prefix).
    # Powers dashboard-analytics.json `ga.byLang` — sovereignty preservation impact
    # 量測（per reports/immune-score-redesign-2026-05-16.md §D 短期方案）。
    # 2026-11-04 evolve: was limit=500 (top 500 paths by views), which cut off
    # the small-language tail. Now paged with offset to every row GA4 has
    # (collect_report_rows below); limit/offset are set per page.
    by_lang_req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[date_range],
        dimensions=[Dimension(name="pagePath")],
        metrics=[
            Metric(name="screenPageViews"),
            Metric(name="activeUsers"),
            Metric(name="sessions"),
            Metric(name="averageSessionDuration"),
        ],
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name="screenPageViews"), desc=True)],
    )

    # Report 5: 404 events (if instrumented)
    event_404_req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[date_range],
        dimensions=[
            Dimension(name="eventName"),
            Dimension(name="customEvent:failed_path"),
        ],
        metrics=[Metric(name="eventCount")],
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name="eventCount"), desc=True)],
        limit=30,
    )

    print(f"📊 Fetching GA4 reports (property {property_id}, {args.days}d)...", file=sys.stderr)

    try:
        overall = client.run_report(overall_req)
        pages = client.run_report(pages_req)
        sources = client.run_report(source_req)
        geo = client.run_report(geo_req)
    except Exception as e:
        fail(f"GA4 API error: {type(e).__name__}: {e}")

    # Suspected automation split (2026-12-13, scripts/tools/lib/suspected_automation.py).
    # The raw `overall` / `top_pages` above are left exactly as they were; these
    # sit next to them. Rates (engagementRate, bounceRate, averageSessionDuration)
    # can't be subtracted, so "excluding" is its own query, not raw − suspected.
    # Isolated try: if it fails the cache simply has no split and the dashboard
    # shows raw numbers only.
    try:
        overall_suspected = client.run_report(overall_request(suspected_filter()))
        overall_excluding = client.run_report(overall_request(excluding_filter()))
        pages_excluding = client.run_report(pages_request(excluding_filter()))
        automation_ok = True
    except Exception as e:  # noqa: BLE001
        print(f"⚠️  suspected-automation split failed: {type(e).__name__}: {e}", file=sys.stderr)
        overall_suspected = overall_excluding = pages_excluding = None
        automation_ok = False

    # Each fingerprint on its own (2026-12-31, v2 has A and B), so the dashboard
    # and whoever reads the cache can see how big each one is and whether it
    # still behaves like a bot (engagement rate, session length). Fingerprints
    # can overlap in principle, so these are not required to add up to the total.
    overall_by_fingerprint = {}
    if automation_ok:
        try:
            for fp in GA4_FINGERPRINTS:
                overall_by_fingerprint[fp["id"]] = client.run_report(
                    overall_request(fingerprint_filter(fp))
                )
        except Exception as e:  # noqa: BLE001 — breakdown is extra; the split itself stands
            print(f"⚠️  per-fingerprint split failed: {type(e).__name__}: {e}", file=sys.stderr)
            overall_by_fingerprint = {}

    # Try articles 7d — isolated try so a regex/filter issue doesn't kill the
    # whole fetch. Leaves empty list if filter isn't supported or returns nothing.
    try:
        articles_7d = client.run_report(articles_7d_req)
        articles_7d_ok = True
    except Exception as e:
        print(f"⚠️  articles_7d report failed: {type(e).__name__}: {e}", file=sys.stderr)
        articles_7d = None
        articles_7d_ok = False

    # Try by_lang — isolated try; defaults to empty list if API errors.
    def run_by_lang_page(offset, limit):
        by_lang_req.offset = offset
        by_lang_req.limit = limit
        resp = client.run_report(by_lang_req)
        return resp.rows, resp.row_count, resp.metric_headers

    by_lang_truncated = False
    try:
        from types import SimpleNamespace

        lang_rows, lang_headers, by_lang_truncated = collect_report_rows(
            run_by_lang_page, max_rows=args.max_lang_rows
        )
        by_lang = SimpleNamespace(rows=lang_rows, metric_headers=lang_headers or [])
        by_lang_ok = True
        print(
            f"   by_lang: {len(lang_rows):,} pagePath rows"
            f"{' (capped by --max-lang-rows)' if by_lang_truncated else ''}",
            file=sys.stderr,
        )
    except Exception as e:
        print(f"⚠️  by_lang report failed: {type(e).__name__}: {e}", file=sys.stderr)
        by_lang = None
        by_lang_ok = False

    # Try 404 events — might fail if custom dimension not registered yet
    try:
        event_404 = client.run_report(event_404_req)
        events_404 = [
            {
                "event_name": row.dimension_values[0].value,
                "failed_path": row.dimension_values[1].value,
                "count": int(row.metric_values[0].value),
            }
            for row in event_404.rows
            if row.dimension_values[0].value == "page_404"
        ]
    except Exception as e:
        events_404 = {"error": f"404 custom dimension not available: {e}"}

    def parse_rows(report, dim_count):
        return [
            {
                **{f"dim_{i}": row.dimension_values[i].value for i in range(dim_count)},
                "metrics": [
                    {"name": report.metric_headers[i].name, "value": mv.value}
                    for i, mv in enumerate(row.metric_values)
                ],
            }
            for row in report.rows
        ]

    def page_titles_for(paths):
        """{path: the page's own title} for these paths, from one paged report."""
        if not paths:
            return {}
        titles_req = RunReportRequest(
            property=f"properties/{property_id}",
            date_ranges=[date_range],
            dimensions=[Dimension(name="pagePath"), Dimension(name="pageTitle")],
            metrics=[Metric(name="screenPageViews")],
            dimension_filter=FilterExpression(
                filter=Filter(
                    field_name="pagePath",
                    in_list_filter=Filter.InListFilter(values=sorted(paths)),
                )
            ),
        )

        def run_titles_page(offset, limit):
            titles_req.offset = offset
            titles_req.limit = limit
            resp = client.run_report(titles_req)
            return resp.rows, resp.row_count, resp.metric_headers

        rows, _, _ = collect_report_rows(run_titles_page)
        return pick_page_titles(
            (
                r.dimension_values[0].value,
                r.dimension_values[1].value,
                int(float(r.metric_values[0].value or 0)),
            )
            for r in rows
        )

    def with_titles(path_rows, titles):
        """Path-ranked rows (dim_0 = path) → same shape as before, plus dim_1 = title."""
        return [
            {"dim_0": r["dim_0"], "dim_1": titles.get(r["dim_0"], ""), "metrics": r["metrics"]}
            for r in path_rows
        ]

    def parse_overall(report):
        if not report.rows:
            return {}
        return {
            m.name: float(report.rows[0].metric_values[i].value)
            for i, m in enumerate(report.metric_headers)
        }

    top_page_rows = parse_rows(pages, 1)
    top_page_rows_excluding = parse_rows(pages_excluding, 1) if automation_ok else []
    try:
        page_titles = page_titles_for(
            {r["dim_0"] for r in top_page_rows + top_page_rows_excluding}
        )
    except Exception as e:  # noqa: BLE001 — titles are cosmetic; the generator falls back to the path
        print(f"⚠️  page title lookup failed: {type(e).__name__}: {e}", file=sys.stderr)
        page_titles = {}

    output = {
        "fetched_at": datetime.now(timezone.utc).isoformat(),
        "property_id": property_id,
        "period": {"start": start_date, "end": end_date, "days": args.days},
        "overall": parse_overall(overall),
        "top_pages": with_titles(top_page_rows, page_titles),
        "top_articles_7d": parse_rows(articles_7d, 2) if articles_7d_ok else [],
        "by_lang_pages": parse_rows(by_lang, 1) if by_lang_ok else [],
        "by_lang_pages_truncated": by_lang_truncated,
        "traffic_sources": parse_rows(sources, 1),
        "geo": parse_rows(geo, 2),
        "events_404": events_404,
    }
    if automation_ok:
        output["suspected_automation_definition"] = automation_definition()
        output["overall_suspected_automation"] = parse_overall(overall_suspected)
        output["overall_excluding_suspected_automation"] = parse_overall(overall_excluding)
        output["top_pages_excluding_suspected_automation"] = with_titles(
            top_page_rows_excluding, page_titles
        )
        if overall_by_fingerprint:
            output["overall_suspected_automation_by_fingerprint"] = {
                fp_id: parse_overall(report) for fp_id, report in overall_by_fingerprint.items()
            }

    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    latest_path = CACHE_DIR / "ga4-latest.json"
    dated_path = CACHE_DIR / f"ga4-{datetime.now().strftime('%Y-%m-%d')}.json"
    latest_path.write_text(json.dumps(output, indent=2, ensure_ascii=False))
    dated_path.write_text(json.dumps(output, indent=2, ensure_ascii=False))

    users = output["overall"].get("activeUsers", 0)
    views = output["overall"].get("screenPageViews", 0)
    print(f"✅ GA4: {users:.0f} active users / {views:.0f} views", file=sys.stderr)
    if automation_ok:
        sus = output["overall_suspected_automation"]
        exc = output["overall_excluding_suspected_automation"]
        sus_views, exc_views = sus.get("screenPageViews", 0), exc.get("screenPageViews", 0)
        print(
            f"   suspected automation: {sus_views:.0f} views "
            f"({(share(sus_views, views) or 0) * 100:.1f}% of raw), "
            f"{sus.get('activeUsers', 0):.0f} users "
            f"({(share(sus.get('activeUsers', 0), users) or 0) * 100:.1f}%); "
            f"excluding: {exc_views:.0f} views / {exc.get('activeUsers', 0):.0f} users",
            file=sys.stderr,
        )
        for fp_id, fp_overall in output.get("overall_suspected_automation_by_fingerprint", {}).items():
            print(
                f"   fingerprint {fp_id}: {fp_overall.get('screenPageViews', 0):.0f} views, "
                f"engagement rate {fp_overall.get('engagementRate', 0) * 100:.1f}%, "
                f"avg session {fp_overall.get('averageSessionDuration', 0):.1f}s",
                file=sys.stderr,
            )
        # Page views are event counts, so suspected + excluding must add back up to raw.
        gap = views - sus_views - exc_views
        print(f"   raw − suspected − excluding views = {gap:.0f}", file=sys.stderr)
        if abs(gap) > max(1, views * 0.001):
            print(f"⚠️  suspected + excluding views differ from raw by {gap:.0f}", file=sys.stderr)
    print(f"   → {latest_path}", file=sys.stderr)

    print(json.dumps({
        "source": "ga4",
        "period_days": args.days,
        "active_users": users,
        "page_views": views,
        "top_5_pages": [
            {"path": p["dim_0"], "title": p["dim_1"], "views": float(p["metrics"][0]["value"])}
            for p in output["top_pages"][:5]
        ],
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
