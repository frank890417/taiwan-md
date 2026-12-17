import sys, json, re, collections
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
from lib.sense_client import reexec_in_venv
reexec_in_venv()
from lib.sense_client import ga_client, property_id
import suspected_automation as SA
from google.analytics.data_v1beta.types import (DateRange, Dimension, Filter, FilterExpression, FilterExpressionList, Metric, RunReportRequest, OrderBy)
client = ga_client()
W = {"W28": ("2026-11-17", "2026-12-14"), "P28": ("2026-10-20", "2026-11-16"), "W90": ("2026-09-16", "2026-12-14"), "P90": ("2026-06-18", "2026-09-15")}
def sf(field, value, mt="regex"):
    m = {"regex": Filter.StringFilter.MatchType.FULL_REGEXP, "exact": Filter.StringFilter.MatchType.EXACT, "begins": Filter.StringFilter.MatchType.BEGINS_WITH}[mt]
    return FilterExpression(filter=Filter(field_name=field, string_filter=Filter.StringFilter(match_type=m, value=value)))
def run(dims, mets, win, clean, extra=None, order=None, limit=None):
    a, b = W[win]
    exprs = []
    if clean: exprs.append(SA.excluding_filter())
    if extra is not None: exprs.append(extra)
    expr = None if not exprs else (exprs[0] if len(exprs) == 1 else FilterExpression(and_group=FilterExpressionList(expressions=exprs)))
    req = RunReportRequest(property=f"properties/{property_id()}", date_ranges=[DateRange(start_date=a, end_date=b)],
        dimensions=[Dimension(name=d) for d in dims], metrics=[Metric(name=m) for m in mets], dimension_filter=expr,
        order_bys=[OrderBy(metric=OrderBy.MetricOrderBy(metric_name=order), desc=True)] if order else None, limit=limit)
    resp = client.run_report(req)
    return [{"dims": [d.value for d in r.dimension_values], "mets": [float(m.value) for m in r.metric_values]} for r in resp.rows]
TOT = ["activeUsers", "newUsers", "sessions", "engagedSessions", "engagementRate", "userEngagementDuration", "screenPageViews", "averageSessionDuration", "bounceRate"]
out = {"definition": SA.definition(), "windows": W, "totals": {}, "channel": {}, "source": {}, "lang": {}, "pages": {}, "landing": {}, "ai": {}}
LANGS = ["en", "ja", "ko", "es", "fr", "vi", "id", "pt", "hi", "ar", "ru", "de"]
for win in W:
    for clean in (False, True):
        tag = f"{win}|{'clean' if clean else 'raw'}"
        out["totals"][tag] = dict(zip(TOT, run([], TOT, win, clean)[0]["mets"]))
        out["channel"][tag] = run(["sessionDefaultChannelGroup"], ["sessions", "activeUsers", "engagedSessions", "engagementRate", "userEngagementDuration"], win, clean, order="sessions")
        print(tag, {k: round(v, 3) for k, v in out["totals"][tag].items()}, flush=True)
for win in ("W28", "P28", "W90", "P90"):
    for clean in (True, False):
        tag = f"{win}|{'clean' if clean else 'raw'}"
        out["source"][tag] = run(["sessionSource"], ["sessions", "activeUsers", "engagedSessions", "userEngagementDuration"], win, clean, order="sessions", limit=300)
        # language: views & users by path prefix
        L = {}
        for l in LANGS:
            r = run([], ["screenPageViews", "activeUsers", "userEngagementDuration"], win, clean, extra=sf("pagePath", f"^/{l}/.*"))
            L[l] = r[0]["mets"] if r else [0, 0, 0]
        r = run([], ["screenPageViews", "activeUsers", "userEngagementDuration"], win, clean, extra=sf("pagePath", "^/(" + "|".join(LANGS) + ")/.*"))
        L["ALL_TRANSLATED"] = r[0]["mets"] if r else [0, 0, 0]
        L["SITE"] = [out["totals"][tag]["screenPageViews"], out["totals"][tag]["activeUsers"], out["totals"][tag]["userEngagementDuration"]]
        out["lang"][tag] = L
        print(tag, "translated", L["ALL_TRANSLATED"], "site", L["SITE"], flush=True)
for win in ("W28", "P28"):
    for clean in (True, False):
        tag = f"{win}|{'clean' if clean else 'raw'}"
        out["pages"][tag] = run(["pagePath"], ["screenPageViews", "activeUsers", "userEngagementDuration", "engagementRate"], win, clean, order="screenPageViews", limit=400)
        out["landing"][tag] = run(["landingPagePlusQueryString", "sessionDefaultChannelGroup"], ["sessions", "engagedSessions", "bounceRate", "userEngagementDuration"], win, clean, order="sessions", limit=400)
json.dump(out, open(WT + "/reports/research/2026-12/sc-sitemap-ga/ga4-pull.json", "w"), ensure_ascii=False, indent=0)
print("saved")
