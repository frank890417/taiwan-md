#!/usr/bin/env python3
"""
generate-dashboard-analytics.py — Merge sense cache → public/api/dashboard-analytics.json

Reads the three-source cache built by fetch-sense-data.sh:
  ~/.config/taiwan-md/cache/ga4-latest.json
  ~/.config/taiwan-md/cache/search-console-latest.json
  ~/.config/taiwan-md/cache/cloudflare-latest.json

And merges them into the hand-maintained dashboard-analytics.json, preserving
any sections we don't own (cloudflare24h breakdowns, hand-written highlights, etc).

What we write:
  - ga.topPages (20 items, with path + title + views + users)
  - ga.totals (active users / page views / bounce rate / engagement)
  - ga.totalsExcludingSuspectedAutomation / ga.topPagesExcludingSuspectedAutomation /
    ga.suspectedAutomation (2026-12-13) — the same numbers with suspected automated
    traffic taken out, plus how big that slice is. ga.totals and ga.topPages stay raw.
    Definition: scripts/tools/lib/suspected_automation.py (copied into
    ga.suspectedAutomation.definition). Old caches without the split leave these out.
    Since 2026-12-31 (ga4-fingerprint-v2, two fingerprints OR'd) ga.suspectedAutomation
    also carries byFingerprint: each fingerprint's views, share, engagement rate and
    session length. The dashboard defaults to the excluding numbers with a raw toggle.
  - ga.startDate / endDate / label
  - searchConsole7d (new section — 20 queries + totals + opportunities)

  - searchConsole24h (latest single day, from the SC cache's `last_day` block)

What we DON'T touch:
  - cloudflare24h (managed separately)

2026-11-04 evolve: searchConsole24h used to be in the "don't touch" list. It
was hand-written once ("2026-04-09 (24h)"), the generator never wrote it, so
the label sat there for seven months while `taiwanmd sense --range 24h` kept
printing April numbers. fetch-search-console.py now fetches the last day and
this script rebuilds the section from it; an old cache without `last_day`
leaves the section as it was (and says so).
  - sourcesUsed, lastUpdated (bumped here though)

2026-12-19 legacy top-level keys: `totals` / `topPages` / `countries` were
hand-assembled on 2026-04-09 (commit 26216f7373) as copies of ga.totals,
ga.topPages and cloudflare24h.traffic.topCountries, for readers of the
2026-03-28 schema. This script was born two days later and never wrote them,
so they sat frozen (top-level activeUsers 84,386 while ga.totals moved on).
They are now mirrored from their live counterparts on every run (see
LEGACY_MIRRORS), and a `deprecated` list in the output says which key to
read instead. `cloudflare24h` itself is still the frozen 2026-04-09 block;
it gets a date-precision startDate/endDate inferred from git history and is
listed in `deprecated` too.

2026-04-11 session α — built to support the "GA top 20 clickable" + "SC 7-day"
dashboard changes.
"""
from __future__ import annotations

import copy
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
CACHE = Path.home() / ".config" / "taiwan-md" / "cache"
TARGET = REPO_ROOT / "public" / "api" / "dashboard-analytics.json"
sys.path.insert(0, str(REPO_ROOT / "scripts" / "tools" / "lang-sync"))
from langs import ENABLED_TRANSLATION_LANGS  # noqa: E402


def load_json(path: Path):
    if not path.exists():
        print(f"⚠️  Missing: {path}", file=sys.stderr)
        return None
    try:
        return json.loads(path.read_text())
    except Exception as e:
        print(f"⚠️  Cannot parse {path}: {e}", file=sys.stderr)
        return None


def source_provenance(raw, previous=None, now=None):
    """Build time is not fetch time. Old offset-less receipts are explicitly unknown."""
    now = now or datetime.now(timezone.utc)
    previous = previous or {}
    if not isinstance(raw, dict) or raw.get('error'):
        return {**previous, 'status': 'missing' if not raw else 'error',
                'error': 'cache unavailable' if not raw else str(raw['error'])}
    fetched = raw.get('fetched_at')
    through = (raw.get('period') or {}).get('end')
    status = 'unknown'
    try:
        dt = datetime.fromisoformat(fetched.replace('Z', '+00:00'))
        if dt.tzinfo is not None:
            age = (now - dt).total_seconds()
            status = 'fresh' if 0 <= age <= 48 * 3600 else 'stale'
    except (TypeError, ValueError, AttributeError):
        pass
    return {'fetchedAt': fetched, 'dataThrough': through, 'status': status,
            'error': None if status != 'unknown' else 'missing or offset-less fetch timestamp'}


def parse_ga_metric(row, name):
    for m in row.get("metrics", []):
        if m["name"] == name:
            try:
                return float(m["value"])
            except (ValueError, TypeError):
                return 0
    return 0


def normalize_path(path: str) -> str:
    """Normalize a GA page path so /foo and /foo/ collapse to the same key.

    Rules:
      - lowercase (GA is case-sensitive, but our paths are already all-lowercase)
      - strip query string and hash
      - remove trailing slash except for root "/"
      - collapse multiple slashes
    """
    if not path:
        return "/"
    # Drop anything after ? or #
    path = path.split("?", 1)[0].split("#", 1)[0]
    # Collapse //
    while "//" in path:
        path = path.replace("//", "/")
    # Strip trailing slash except when path is just "/"
    if len(path) > 1 and path.endswith("/"):
        path = path.rstrip("/")
    if not path:
        path = "/"
    return path


def clean_title(title: str) -> str:
    return (title or "").replace(" | Taiwan.md", "").strip()


# Language detection from URL path prefix. zh-TW has no prefix.
ALL_LANGS = ("zh-TW", *ENABLED_TRANSLATION_LANGS)
_PREFIXES = "|".join(re.escape(lang) for lang in ENABLED_TRANSLATION_LANGS)
LANG_PREFIX_PATTERN = re.compile(rf"^/({_PREFIXES})(/|$)")


def derive_lang_from_path(path: str) -> str:
    """Extract language from URL path. Default to zh-TW when no language prefix."""
    if not path:
        return "zh-TW"
    m = LANG_PREFIX_PATTERN.match(path)
    return m.group(1) if m else "zh-TW"


def aggregate_by_lang(rows):
    """Aggregate GA pagePath rows by URL-prefix-derived language.

    Used for sovereignty preservation impact measurement (per
    reports/immune-score-redesign-2026-05-16.md §D — short-term lang regex
    approach; long-term GA4 custom dimension may replace this).

    Args:
        rows: list of GA cache rows with `dim_0` (path) + `metrics`.

    Returns:
        dict: {lang: {views, users, sessions, avgEngagementSeconds, pageCount}}
        Always includes every enabled language, with 0 for
        unobserved langs so dashboard can render consistent shape.
    """
    buckets = {
        lang: {
            "views": 0,
            "users": 0,
            "sessions": 0,
            "_engagement_seconds_weighted": 0.0,
            "pageCount": 0,
        }
        for lang in ALL_LANGS
    }

    for row in rows:
        path = row.get("dim_0", "")
        lang = derive_lang_from_path(path)
        if lang not in buckets:
            continue

        views = int(parse_ga_metric(row, "screenPageViews"))
        users = int(parse_ga_metric(row, "activeUsers"))
        sessions = int(parse_ga_metric(row, "sessions"))
        avg_dur = parse_ga_metric(row, "averageSessionDuration")

        b = buckets[lang]
        b["views"] += views
        b["users"] += users
        b["sessions"] += sessions
        # Weighted engagement: per-page avg_duration × page views (numerator).
        # Denominator is total views (b["views"]) for final weighted mean.
        b["_engagement_seconds_weighted"] += avg_dur * views
        b["pageCount"] += 1

    result = {}
    for lang in ALL_LANGS:
        b = buckets[lang]
        if b["views"] > 0:
            avg_engagement = round(b["_engagement_seconds_weighted"] / b["views"], 1)
        else:
            avg_engagement = 0
        result[lang] = {
            "views": b["views"],
            "users": b["users"],
            "sessions": b["sessions"],
            "avgEngagementSeconds": avg_engagement,
            "pageCount": b["pageCount"],
        }
    return result


def display_path(norm_path: str) -> str:
    """Convert normalized path → display/href form (restore trailing slash
    for non-root paths, to match how the site serves URLs)."""
    if norm_path == "/":
        return "/"
    return norm_path + "/"


def dedup_pages(rows, title_from="most_views"):
    """Dedup GA rows by normalized path, summing metrics. Returns sorted list.

    title_from:
      - "most_views" → pick the title of the row with highest views (winner's title)
      - "first"      → pick the first-seen title
    """
    buckets = {}
    for row in rows:
        norm = normalize_path(row.get("dim_0", ""))
        title = clean_title(row.get("dim_1", ""))
        views = int(parse_ga_metric(row, "screenPageViews"))
        users = int(parse_ga_metric(row, "activeUsers"))
        events = int(parse_ga_metric(row, "eventCount"))
        if norm not in buckets:
            buckets[norm] = {
                "path": display_path(norm),
                "title": title or display_path(norm),
                "views": 0,
                "users": 0,
                "events": 0,
                "_best_title_views": 0,
            }
        b = buckets[norm]
        b["views"] += views
        b["users"] += users
        b["events"] += events
        if title_from == "most_views" and views > b["_best_title_views"] and title:
            b["title"] = title
            b["_best_title_views"] = views
    out = sorted(buckets.values(), key=lambda x: x["views"], reverse=True)
    for row in out:
        row.pop("_best_title_views", None)
    return out


def build_ga_section(ga_raw):
    if not ga_raw or ga_raw.get('error'):
        return None
    period = ga_raw.get("period", {})

    # Main top_pages — dedup normalized paths, keep top 20
    top_pages = dedup_pages(ga_raw.get("top_pages", []))[:20]

    # Top articles last 7 days — dedup too (in case /foo/ and /foo collide),
    # already filtered by GA4 dimension filter to article paths only
    top_articles_7d = dedup_pages(ga_raw.get("top_articles_7d", []))[:20]

    # Per-language aggregation — sovereignty preservation impact (2026-05-16)
    # Prefer `by_lang_pages` (every pagePath row, paged; was limit=500 until 2026-11-04); fall back to
    # `top_pages` (limit=50) for older caches that haven't refreshed yet.
    by_lang_source = ga_raw.get("by_lang_pages") or ga_raw.get("top_pages", [])
    by_lang_source_kind = "by_lang_pages" if ga_raw.get("by_lang_pages") else "top_pages_fallback"
    by_lang = aggregate_by_lang(by_lang_source)

    totals = ga_totals(ga_raw.get("overall", {}))

    section = {
        "label": f"{period.get('start', '?')} to {period.get('end', '?')}",
        "startDate": period.get("start"),
        "endDate": period.get("end"),
        "days": period.get("days"),
        "totals": totals,
        "topPages": top_pages,
        "topArticles7d": top_articles_7d,
        "byLang": by_lang,
        "byLangSource": by_lang_source_kind,
    }
    section.update(build_suspected_automation_fields(ga_raw, totals))
    return section


def ga_totals(overall):
    """GA cache `overall` block → dashboard totals shape (raw or any filtered slice)."""
    return {
        "activeUsers": int(overall.get("activeUsers", 0)),
        "newUsers": int(overall.get("newUsers", 0)),
        "avgEngagementSeconds": round(overall.get("averageSessionDuration", 0), 1),
        "events": int(overall.get("eventCount", 0)),
        "screenPageViews": int(overall.get("screenPageViews", 0)),
        "engagementRate": round(overall.get("engagementRate", 0), 4),
        "bounceRate": round(overall.get("bounceRate", 0), 4),
    }


def _share(part, whole):
    return round(part / whole, 4) if whole else None


def build_suspected_automation_fields(ga_raw, raw_totals):
    """Fields that sit next to the raw GA numbers, never replacing them (2026-12-13).

    Needs the cache written by fetch-ga4.py since 2026-12-13; an older cache
    returns {} so the dashboard keeps showing raw numbers only.
    """
    suspected = ga_raw.get("overall_suspected_automation")
    excluding = ga_raw.get("overall_excluding_suspected_automation")
    if suspected is None or excluding is None:
        return {}
    sus = ga_totals(suspected)
    # 2026-12-31 (ga4-fingerprint-v2): each fingerprint's own size and behaviour.
    # Fingerprints may overlap, so these are shown side by side, not summed.
    by_fingerprint = []
    for fp_id, fp_overall in (ga_raw.get("overall_suspected_automation_by_fingerprint") or {}).items():
        fp = ga_totals(fp_overall)
        by_fingerprint.append({
            "id": fp_id,
            "screenPageViews": fp["screenPageViews"],
            "activeUsers": fp["activeUsers"],
            "engagementRate": fp["engagementRate"],
            "avgEngagementSeconds": fp["avgEngagementSeconds"],
            "shareOfPageViews": _share(fp["screenPageViews"], raw_totals["screenPageViews"]),
        })
    return {
        "totalsExcludingSuspectedAutomation": ga_totals(excluding),
        "topPagesExcludingSuspectedAutomation": dedup_pages(
            ga_raw.get("top_pages_excluding_suspected_automation", [])
        )[:20],
        "suspectedAutomation": {
            "definition": ga_raw.get("suspected_automation_definition"),
            "screenPageViews": sus["screenPageViews"],
            "activeUsers": sus["activeUsers"],
            "events": sus["events"],
            "shareOfPageViews": _share(sus["screenPageViews"], raw_totals["screenPageViews"]),
            "shareOfActiveUsers": _share(sus["activeUsers"], raw_totals["activeUsers"]),
            "shareOfEvents": _share(sus["events"], raw_totals["events"]),
            "byFingerprint": by_fingerprint,
        },
    }


BRAND_QUERY_PATTERNS = [
    r"taiwan\.md",
    r"\btaiwan\s*md\b",
    r"\bmd\s*taiwan\b",
    r"^\s*md\s*$",  # exact "md"
    r"taiwandotmd",
]


def _is_brand_query(q_str):
    """Classify a query as brand (contains 'taiwan.md' / 'taiwan md' / exact 'md' / 'taiwandotmd').

    2026-04-17 δ: SC 7d 總 CTR 8.54% 虛胖 — top queries 'taiwan md' 62% / 'taiwan.md' 71%
    (brand 詞) 撐起整體率。真實 non-brand 搜尋可見度 <3%。拆分揭露分層真相（REFLEXES #24
    第 5 種「加權平均掩蓋分層真相」的儀器化）。
    """
    import re as _re
    if not q_str:
        return False
    lower = q_str.lower().strip()
    for pattern in BRAND_QUERY_PATTERNS:
        if _re.search(pattern, lower):
            return True
    return False


def build_sc_7d_section(sc_raw):
    if not sc_raw or sc_raw.get('error'):
        return None
    period = sc_raw.get("period", {})
    totals = sc_raw.get("totals", {})
    queries_raw = sc_raw.get("queries", [])[:20]

    top_queries = []
    for q in queries_raw:
        query_str = q.get("keys", [""])[0] if q.get("keys") else q.get("query", "")
        ctr = q.get("ctr", 0)
        position = q.get("position", 0)
        top_queries.append({
            "query": query_str,
            "clicks": int(q.get("clicks", 0)),
            "impressions": int(q.get("impressions", 0)),
            "ctr": round(ctr * 100, 2) if ctr <= 1 else round(ctr, 2),
            "position": round(position, 2),
        })

    # Opportunities: 0-click queries with impressions, sorted by impressions desc
    opportunities_raw = [
        q for q in sc_raw.get("queries", [])
        if q.get("clicks", 0) == 0 and q.get("impressions", 0) > 0
    ]
    opportunities_raw.sort(key=lambda q: q.get("impressions", 0), reverse=True)
    opportunities = []
    for q in opportunities_raw[:10]:
        query_str = q.get("keys", [""])[0] if q.get("keys") else q.get("query", "")
        opportunities.append({
            "query": query_str,
            "clicks": 0,
            "impressions": int(q.get("impressions", 0)),
            "position": round(q.get("position", 0), 2),
        })

    # Word cloud: every query with ≥1 impression, sorted by impressions desc,
    # capped at 150 to prevent runaway render. Compact shape (query + impressions
    # + clicks only) so the JSON stays small.
    all_queries_raw = sorted(
        [q for q in sc_raw.get("queries", []) if q.get("impressions", 0) > 0],
        key=lambda q: q.get("impressions", 0),
        reverse=True,
    )
    word_cloud = []
    for q in all_queries_raw[:150]:
        query_str = q.get("keys", [""])[0] if q.get("keys") else q.get("query", "")
        if not query_str:
            continue
        word_cloud.append({
            "query": query_str,
            "impressions": int(q.get("impressions", 0)),
            "clicks": int(q.get("clicks", 0)),
        })

    ctr_pct = totals.get("ctr", 0)
    if ctr_pct <= 1:
        ctr_pct = round(ctr_pct * 100, 2)

    # Brand vs non-brand breakdown (2026-04-17 δ — REFLEXES #24 第 5 種儀器化)
    brand_clicks = brand_imp = 0
    nonbrand_clicks = nonbrand_imp = 0
    for q in sc_raw.get("queries", []):
        q_str = q.get("keys", [""])[0] if q.get("keys") else q.get("query", "")
        clicks = int(q.get("clicks", 0))
        imp = int(q.get("impressions", 0))
        if _is_brand_query(q_str):
            brand_clicks += clicks
            brand_imp += imp
        else:
            nonbrand_clicks += clicks
            nonbrand_imp += imp

    def _ctr(clicks, imp):
        return round(clicks / imp * 100, 2) if imp else 0

    return {
        "label": f"{period.get('start', '?')} to {period.get('end', '?')} ({period.get('days', '?')}d)",
        "startDate": period.get("start"),
        "endDate": period.get("end"),
        "days": period.get("days"),
        "totals": {
            "clicks": int(totals.get("clicks", 0)),
            "impressions": int(totals.get("impressions", 0)),
            "ctr": ctr_pct,
        },
        "brandBreakdown": {
            "brand": {
                "clicks": brand_clicks,
                "impressions": brand_imp,
                "ctr": _ctr(brand_clicks, brand_imp),
            },
            "nonBrand": {
                "clicks": nonbrand_clicks,
                "impressions": nonbrand_imp,
                "ctr": _ctr(nonbrand_clicks, nonbrand_imp),
            },
            "note": (
                "Brand = queries containing 'taiwan.md' / 'taiwan md' / exact 'md' / "
                "'taiwandotmd'. Total CTR aggregates both; brand CTR is usually 60-80%, "
                "nonBrand CTR reflects true external discoverability."
            ),
        },
        "topQueries": top_queries,
        "opportunities": opportunities,
        "wordCloud": word_cloud,
    }


def build_sc_24h_section(sc_raw):
    """searchConsole24h from the cache's `last_day` block (None if absent).

    Same field names as searchConsole7d (label / startDate / endDate / days /
    totals / topQueries / opportunities) so the dashboard fallback and the CLI
    `sense --range 24h` read either one the same way.
    """
    if not sc_raw or sc_raw.get("error"):
        return None
    last_day = sc_raw.get("last_day") or {}
    date = last_day.get("date")
    if not date:
        return None
    totals = last_day.get("totals", {})
    queries = last_day.get("queries", [])

    def _q(q):
        return q.get("keys", [""])[0] if q.get("keys") else q.get("query", "")

    def _pct(v):
        return round(v * 100, 2) if v <= 1 else round(v, 2)

    top_queries = [
        {
            "query": _q(q),
            "clicks": int(q.get("clicks", 0)),
            "impressions": int(q.get("impressions", 0)),
            "ctr": _pct(q.get("ctr", 0)),
            "position": round(q.get("position", 0), 2),
        }
        for q in queries[:20]
    ]
    zero_click = sorted(
        (q for q in queries if q.get("clicks", 0) == 0 and q.get("impressions", 0) > 0),
        key=lambda q: q.get("impressions", 0),
        reverse=True,
    )
    opportunities = [
        {
            "query": _q(q),
            "clicks": 0,
            "impressions": int(q.get("impressions", 0)),
            "position": round(q.get("position", 0), 2),
        }
        for q in zero_click[:10]
    ]
    brand_clicks = brand_imp = nonbrand_clicks = nonbrand_imp = 0
    for q in queries:
        clicks, imp = int(q.get("clicks", 0)), int(q.get("impressions", 0))
        if _is_brand_query(_q(q)):
            brand_clicks += clicks
            brand_imp += imp
        else:
            nonbrand_clicks += clicks
            nonbrand_imp += imp
    return {
        "label": f"{date} (24h)",
        "startDate": date,
        "endDate": date,
        "days": 1,
        "totals": {
            "clicks": int(totals.get("clicks", 0)),
            "impressions": int(totals.get("impressions", 0)),
            "ctr": _pct(totals.get("ctr", 0)),
            "position": round(totals.get("position", 0), 2),
            "brandClicks": brand_clicks,
            "brandImpressions": brand_imp,
            "nonBrandClicks": nonbrand_clicks,
            "nonBrandImpressions": nonbrand_imp,
        },
        "topQueries": top_queries,
        "opportunities": opportunities,
    }


# ISO 3166 alpha-2 → display name (only the codes we commonly see in CF cache;
# dashboard's countryFlags lookup table uses display names)
COUNTRY_CODE_TO_NAME = {
    "TW": "Taiwan",
    "US": "United States",
    "JP": "Japan",
    "KR": "South Korea",
    "CN": "China",
    "HK": "Hong Kong",
    "SG": "Singapore",
    "MY": "Malaysia",
    "TH": "Thailand",
    "VN": "Vietnam",
    "PH": "Philippines",
    "ID": "Indonesia",
    "IN": "India",
    "AU": "Australia",
    "NZ": "New Zealand",
    "CA": "Canada",
    "GB": "United Kingdom",
    "IE": "Ireland",
    "DE": "Germany",
    "FR": "France",
    "NL": "Netherlands",
    "ES": "Spain",
    "IT": "Italy",
    "PL": "Poland",
    "SE": "Sweden",
    "FI": "Finland",
    "NO": "Norway",
    "DK": "Denmark",
    "PT": "Portugal",
    "RU": "Russia",
    "BR": "Brazil",
    "MX": "Mexico",
    "PE": "Peru",
}


def build_ai_crawlers_dashboard(ai_raw):
    """Convert fetch-cloudflare.py's ai_crawlers cache shape → dashboard JSON
    shape that the template reads under `cloudflare.aiCrawlers`.

    Cache shape:  {period, totals, crawlers: [{name, category, requests, http200}]}
    Dashboard shape: {detectedRequests, http200, allowedRequests, unsuccessfulRequests,
                      topCrawler, crawlers: [{name, requests}, ...]}
    """
    if not ai_raw:
        return None
    totals = ai_raw.get("totals") or {}
    crawlers_raw = ai_raw.get("crawlers") or []
    # Template reads crawlers as [{name, requests}] for the horizontal bars.
    crawlers_simple = [
        {
            "name": c.get("name"),
            "requests": c.get("requests", 0),
            "http200": c.get("http200", 0),
            "category": c.get("category"),
        }
        for c in crawlers_raw
    ]
    top = crawlers_simple[0] if crawlers_simple else None
    out = {
        "detectedRequests": int(totals.get("detectedRequests", 0)),
        "http200": int(totals.get("http200", 0)),
        "allowedRequests": int(totals.get("allowedRequests", 0)),
        "unsuccessfulRequests": int(totals.get("unsuccessfulRequests", 0)),
        "topCrawler": top,
        "crawlers": crawlers_simple,
        "period": ai_raw.get("period"),
    }
    for key in ('http3xx', 'http4xx', 'http5xx', 'successRateExcl3xx'):
        out[key] = totals.get(key)  # missing is unknown, not zero
    for source, crawler in zip(crawlers_raw, crawlers_simple):
        for key in ('http3xx', 'http4xx', 'http5xx', 'successRateExcl3xx'):
            crawler[key] = source.get(key)
    # 主權巴別塔 per-language gauge（audit 2026-06-10 A-9）：AI 在各語言讀了
    # 多少 Taiwan.md — 翻譯 infrastructure 的真正 KPI。Pass-through，cache 有才有。
    if ai_raw.get("perLanguage"):
        out["perLanguage"] = ai_raw["perLanguage"]
    return out


def build_cloudflare_section(cf_raw, preserve_ai_crawlers=None):
    """Map fetch-cloudflare.py cache (httpRequests1dGroups + ai_crawlers) into
    the dashboard JSON shape. If the cache has fresh ai_crawlers data (from
    httpRequestsAdaptiveGroups userAgent grouping), it takes precedence.
    Otherwise falls back to the preserved stale copy from cloudflare24h.
    """
    if not cf_raw or cf_raw.get('error'):
        return None
    period = cf_raw.get("period", {})
    summary = cf_raw.get("summary", {}) or {}
    status_raw = cf_raw.get("status_breakdown", {}) or {}
    countries_raw = cf_raw.get("top_countries", {}) or {}

    # Top countries → array of {country, requests} sorted desc
    country_list = sorted(
        [
            {
                "country": COUNTRY_CODE_TO_NAME.get(code, code),
                "code": code,
                "requests": int(info.get("requests", 0)),
            }
            for code, info in countries_raw.items()
        ],
        key=lambda c: c["requests"],
        reverse=True,
    )[:10]

    # Status breakdown → list sorted by count desc
    status_list = sorted(
        [{"status": int(code), "count": int(count)} for code, count in status_raw.items()],
        key=lambda s: s["count"],
        reverse=True,
    )

    # 404 rate for quick diagnostic display
    total_status = sum(status_raw.values()) if status_raw else 0
    not_found = int(status_raw.get("404", 0))
    rate_404 = round(not_found / total_status * 100, 2) if total_status else 0

    days = period.get("days", 0)
    label_bilingual = (
        f"{period.get('start', '?')} to {period.get('end', '?')} ({days}d)"
    )

    out = {
        "label": label_bilingual,
        "startDate": period.get("start"),
        "endDate": period.get("end"),
        "days": days,
        "summary": {
            "requests": int(summary.get("requests", 0)),
            "pageViews": int(summary.get("pageViews", 0)),
            "uniques": int(summary.get("uniques", 0)),
            "cachedRequests": int(summary.get("cachedRequests", 0)),
            "threats": int(summary.get("threats", 0)),
            "bytes": int(summary.get("bytes", 0)),
        },
        "statusBreakdown": status_list,
        "fourOhFourRate": rate_404,
        "traffic": {"topCountries": country_list},
        "dailyBreakdown": cf_raw.get("daily_breakdown", []),
    }

    # AI crawlers: prefer fresh data from cache (httpRequestsAdaptiveGroups
    # userAgent grouping, works on Free tier). If absent (e.g. token lacks
    # permission or the feature was recently enabled), fall back to the
    # preserved stale copy so the section still renders something.
    fresh_ai = build_ai_crawlers_dashboard(cf_raw.get("ai_crawlers"))
    if fresh_ai:
        out["aiCrawlers"] = fresh_ai
        out["aiCrawlersStale"] = False
    elif preserve_ai_crawlers:
        out["aiCrawlers"] = preserve_ai_crawlers
        out["aiCrawlersStale"] = True

    return out


# ── 舊格式頂層鍵（2026-12-19）────────────────────────────────────────────
# 頂層 totals／topPages／countries 是 2026-03-28 舊格式的讀者留下的相容欄位，
# 2026-04-09 手抄一次後就沒人寫（本產生器只寫自己擁有的區塊，其餘原樣帶過）。
# 讀它們的地方：src/scripts/dashboard/analytics.js 三處 fallback、
# cli/src/commands/sense.js 的 raw.topPages fallback 與 raw.countries（優先讀）。
# 鍵不刪不改名，改成每次照右邊的活區塊整份鏡像；來源區塊不在時保留原值。
LEGACY_MIRRORS = [
    ("totals", ("ga", "totals"),
     "2026-04-09 手抄後凍結（activeUsers 停在 84,386）；2026-12-19 起照 ga.totals 整份鏡像"),
    ("topPages", ("ga", "topPages"),
     "2026-04-09 手抄後凍結；2026-12-19 起照 ga.topPages 整份鏡像，每筆欄位跟著變成 "
     "path／title／views／users／events，舊的 bounceRate 沒有了"),
    ("countries", ("cloudflare7d", "traffic", "topCountries"),
     "2026-04-09 從 cloudflare24h 手抄後凍結；2026-12-19 起照 cloudflare7d.traffic.topCountries "
     "鏡像。來源是 Cloudflare 請求數不是 GA 使用者，時間窗跟 cloudflare7d 一樣，不是 24 小時"),
]

# cloudflare24h 是 2026-04-09 從 Cloudflare 後台手抄的「Last 24 hours (GMT+8)」，
# 本產生器從沒寫過它。時間窗從 git 歷史推：commit 26216f7373 的
# docs/semiont/memory/2026-04-09.md 記「Cloudflare AI Crawl + Traffic by Country
# （2026-04-09 24h）」，當時檔案 lastUpdated 2026-04-09T16:30+08:00。
# 只到日期精度，不編小時；只在缺欄位時補，不覆寫。
CF24H_FROZEN_WINDOW = {"startDate": "2026-04-08", "endDate": "2026-04-09", "days": 1}
CF24H_DEPRECATION = {
    "key": "cloudflare24h",
    "status": "frozen",
    "frozenSince": "2026-04-09",
    "readInstead": "cloudflare7d",
    "note": "2026-04-09 從 Cloudflare 後台手抄的 24 小時讀數，產生器從沒寫過；"
            "startDate／endDate 是從 git 歷史推的（日期精度）。aiCrawlers 只在 "
            "cloudflare7d 抓不到 AI 爬蟲資料時被借用；404 率欄位從來不在這裡",
}


def _dig(doc, path):
    cur = doc
    for part in path:
        if not isinstance(cur, dict) or part not in cur:
            return None
        cur = cur[part]
    return cur


def sync_legacy_mirrors(doc):
    """Mirror the legacy top-level keys from their live blocks; return the
    `deprecated` list describing every legacy key in `doc`."""
    deprecated = []
    for key, path, note in LEGACY_MIRRORS:
        src = _dig(doc, path)
        if src is None:
            status, note = "unsynced", f"這次沒有 {'.'.join(path)} 可以鏡像，保留原值；{note}"
        else:
            doc[key] = copy.deepcopy(src)
            status = "mirror"
        deprecated.append({"key": key, "status": status,
                           "readInstead": ".".join(path), "note": note})
    cf24 = doc.get("cloudflare24h")
    if isinstance(cf24, dict):
        for k, v in CF24H_FROZEN_WINDOW.items():
            cf24.setdefault(k, v)
        deprecated.append(dict(CF24H_DEPRECATION))
    return deprecated


def main():
    ga_raw = load_json(CACHE / "ga4-latest.json")
    sc_raw = load_json(CACHE / "search-console-latest.json")
    cf_raw = load_json(CACHE / "cloudflare-latest.json")

    if not TARGET.exists():
        print(f"⚠️  Target not found: {TARGET} — creating new file", file=sys.stderr)
        existing = {}
    else:
        existing = load_json(TARGET) or {}

    ga_section = build_ga_section(ga_raw)
    sc_7d_section = build_sc_7d_section(sc_raw)
    sc_24h_section = build_sc_24h_section(sc_raw)

    # Preserve existing aiCrawlers from cloudflare24h (Free tier can't refresh it)
    existing_ai_crawlers = existing.get("cloudflare24h", {}).get("aiCrawlers")
    cf_section = build_cloudflare_section(cf_raw, preserve_ai_crawlers=existing_ai_crawlers)

    if ga_section:
        existing["ga"] = ga_section
        print(f"✅ ga.topPages: {len(ga_section['topPages'])} items "
              f"({ga_section.get('days', '?')}d window, deduped)")
        print(f"✅ ga.topArticles7d: {len(ga_section['topArticles7d'])} items "
              f"(articles only, 7d window)")
        sa = ga_section.get("suspectedAutomation")
        if sa:
            print(f"✅ ga.suspectedAutomation: {sa['shareOfPageViews'] or 0:.1%} of page views, "
                  f"{sa['shareOfActiveUsers'] or 0:.1%} of active users "
                  f"({(sa.get('definition') or {}).get('id', '?')}); "
                  f"totalsExcludingSuspectedAutomation written next to raw totals")
        else:
            print("⚠️  ga.suspectedAutomation skipped — GA cache predates the split "
                  "(re-run fetch-ga4.py)", file=sys.stderr)
    else:
        print("⚠️  Skipping ga — no cache data", file=sys.stderr)

    if sc_7d_section:
        existing["searchConsole7d"] = sc_7d_section
        print(f"✅ searchConsole7d: {len(sc_7d_section['topQueries'])} top queries, "
              f"{len(sc_7d_section['wordCloud'])} word cloud entries")
    else:
        print("⚠️  Skipping searchConsole7d — no cache data", file=sys.stderr)

    if sc_24h_section:
        existing["searchConsole24h"] = sc_24h_section
        print(f"✅ searchConsole24h: {sc_24h_section['label']}, "
              f"{sc_24h_section['totals']['impressions']:,} impressions")
    else:
        old_label = existing.get("searchConsole24h", {}).get("label", "—")
        print(f"⚠️  searchConsole24h left as is ({old_label}) — SC cache has no "
              f"last_day block; re-run fetch-search-console.py", file=sys.stderr)

    if cf_section:
        # Write to a new field so the old cloudflare24h (with fresh aiCrawlers
        # at the time it was hand-curated) stays untouched. The template
        # reads cloudflare7d first and falls back to cloudflare24h.
        existing["cloudflare7d"] = cf_section
        print(
            f"✅ cloudflare7d: {cf_section['summary']['requests']:,} requests, "
            f"{len(cf_section['traffic']['topCountries'])} countries, "
            f"404 rate {cf_section['fourOhFourRate']}% "
            f"({cf_section['days']}d window)"
        )
        ai = cf_section.get("aiCrawlers")
        stale = cf_section.get("aiCrawlersStale")
        if ai:
            print(
                f"✅ cloudflare7d.aiCrawlers: {ai.get('detectedRequests', 0):,} "
                f"detected across {len(ai.get('crawlers', []))} crawlers"
                f"{' (STALE — no fresh cache)' if stale else ''}"
            )
    else:
        print("⚠️  Skipping cloudflare7d — no cache data", file=sys.stderr)

    now = datetime.now(timezone.utc)
    existing['generatedAt'] = now.isoformat()
    old_sources = existing.get('sourceFreshness', {})
    existing['sourceFreshness'] = {
        key: source_provenance(raw, old_sources.get(key), now)
        for key, raw in [('ga', ga_raw), ('searchConsole7d', sc_raw), ('cloudflare7d', cf_raw)]
    }
    # Compatibility field now represents a source observation, never a rebuild.
    timestamps = [v['fetchedAt'] for v in existing['sourceFreshness'].values()
                  if v.get('fetchedAt') and v['status'] in ('fresh', 'stale')]
    if timestamps:
        existing['lastUpdated'] = max(timestamps)
    if cf_section:
        cf_section['aiCrawlersStale'] = cf_section.get('aiCrawlersStale', False) or existing['sourceFreshness']['cloudflare7d']['status'] != 'fresh'


    # Preserve existing 'sourcesUsed' and add an entry for this run
    sources = existing.get("sourcesUsed", [])
    if "sense-cache" not in sources:
        sources.append("sense-cache")
    existing["sourcesUsed"] = sources

    # 最後才鏡像：讀的是這次寫完（或原樣帶過）的 ga／cloudflare7d
    existing["deprecated"] = sync_legacy_mirrors(existing)
    print("✅ legacy keys: " + ", ".join(
        f"{d['key']}={d['status']}" for d in existing["deprecated"]))

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(json.dumps(existing, indent=2, ensure_ascii=False) + "\n")
    print(f"✅ Wrote {TARGET}")


if __name__ == "__main__":
    main()
