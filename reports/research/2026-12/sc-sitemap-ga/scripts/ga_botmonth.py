import sys, json
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
exec(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/ga_pull.py").read().split("TOT = [")[0])
from google.analytics.data_v1beta.types import FilterExpression, FilterExpressionList
W["ALL"] = ("2026-03-01", "2026-12-14")
broad_bot = FilterExpression(and_group=FilterExpressionList(expressions=[sf("screenResolution", "1280x1200", "exact"), sf("sessionSource", "(direct)", "exact")]))
r = run(["yearMonth", "country"], ["screenPageViews", "activeUsers", "engagedSessions"], "ALL", False, extra=broad_bot, limit=200)
tot = run(["yearMonth"], ["screenPageViews", "activeUsers"], "ALL", False, limit=20)
T = {x["dims"][0]: x["mets"] for x in tot}
agg = {}
for x in r:
    if x["mets"][0] < 200: continue
    agg.setdefault(x["dims"][0], []).append((x["dims"][1], int(x["mets"][0]), int(x["mets"][1]), int(x["mets"][2])))
for m in sorted(agg): print(m, "site views", int(T[m][0]), agg[m])
json.dump({"by_month_country": r, "site_by_month": tot}, open(WT + "/reports/research/2026-12/sc-sitemap-ga/ga4-bot-1280x1200-by-month.json", "w"), ensure_ascii=False, indent=0)
