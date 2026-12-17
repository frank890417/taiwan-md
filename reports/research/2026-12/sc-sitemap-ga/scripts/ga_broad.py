import sys, json
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
exec(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/ga_pull.py").read().split("TOT = [")[0])
from google.analytics.data_v1beta.types import FilterExpression, FilterExpressionList
broad_bot = FilterExpression(and_group=FilterExpressionList(expressions=[sf("screenResolution", "1280x1200", "exact"), sf("sessionSource", "(direct)", "exact")]))
notbot = FilterExpression(not_expression=broad_bot)
LANGS = ["en", "ja", "ko", "es", "fr", "vi", "id", "pt", "hi", "ar", "ru", "de"]
TOT = ["activeUsers", "newUsers", "sessions", "engagedSessions", "engagementRate", "userEngagementDuration", "screenPageViews", "averageSessionDuration", "bounceRate"]
def both(extra):
    return notbot if extra is None else FilterExpression(and_group=FilterExpressionList(expressions=[notbot, extra]))
out = {"definition": "exclude screenResolution=1280x1200 AND sessionSource=(direct) (any country; superset of ga4-fingerprint-v1)", "totals": {}, "channel": {}, "lang": {}, "bot_country_P28": None}
for win in W:
    out["totals"][win] = dict(zip(TOT, run([], TOT, win, False, extra=notbot)[0]["mets"]))
    out["channel"][win] = run(["sessionDefaultChannelGroup"], ["sessions", "activeUsers", "engagedSessions", "engagementRate"], win, False, extra=notbot, order="sessions")
    L = {}
    for l in LANGS + ["ALL"]:
        pat = f"^/{l}/.*" if l != "ALL" else "^/(" + "|".join(LANGS) + ")/.*"
        r = run([], ["screenPageViews", "activeUsers", "userEngagementDuration", "engagedSessions"], win, False, extra=both(sf("pagePath", pat)))
        L[l] = r[0]["mets"] if r else [0, 0, 0, 0]
    out["lang"][win] = L
    t = out["totals"][win]
    print(win, {k: round(v, 3) for k, v in t.items()}, "translated", L["ALL"], flush=True)
out["bot_country_P28"] = run(["country"], ["screenPageViews", "activeUsers"], "P28", False, extra=broad_bot, order="screenPageViews", limit=10)
out["bot_country_W28"] = run(["country"], ["screenPageViews", "activeUsers"], "W28", False, extra=broad_bot, order="screenPageViews", limit=10)
print(out["bot_country_P28"]); print(out["bot_country_W28"])
json.dump(out, open(WT + "/reports/research/2026-12/sc-sitemap-ga/ga4-broad-clean.json", "w"), ensure_ascii=False, indent=0)
