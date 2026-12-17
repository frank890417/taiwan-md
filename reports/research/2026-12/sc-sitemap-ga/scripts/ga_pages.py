import sys, json, re
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
exec(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/ga_pull.py").read().split("TOT = [")[0])
from google.analytics.data_v1beta.types import FilterExpression, FilterExpressionList
from urllib.parse import unquote
broad_bot = FilterExpression(and_group=FilterExpressionList(expressions=[sf("screenResolution", "1280x1200", "exact"), sf("sessionSource", "(direct)", "exact")]))
notbot = FilterExpression(not_expression=broad_bot)
pages = run(["pagePath"], ["screenPageViews", "activeUsers", "userEngagementDuration", "engagementRate", "sessions"], "W28", False, extra=notbot, order="screenPageViews", limit=300)
rows = []
for p in pages:
    v, u, dur, er, s = p["mets"]
    rows.append({"path": unquote(p["dims"][0]), "views": int(v), "users": int(u), "eng_s_per_view": round(dur / max(v, 1), 1), "sess_eng_rate": round(er, 3)})
print("top 30 by views (W28, broad-clean)")
for r in rows[:30]: print(f"  {r['path'][:55]:55s} v={r['views']:6d} u={r['users']:6d} eng/view={r['eng_s_per_view']:6.1f}s ER={r['sess_eng_rate']:.2f}")
poor = sorted([r for r in rows if r["views"] >= 800], key=lambda r: r["eng_s_per_view"])[:20]
print("\npoor engagement among views>=800")
for r in poor: print(f"  {r['path'][:55]:55s} v={r['views']:6d} eng/view={r['eng_s_per_view']:6.1f}s ER={r['sess_eng_rate']:.2f}")
land = run(["landingPage"], ["sessions", "engagedSessions", "bounceRate", "userEngagementDuration"], "W28", False, extra=FilterExpression(and_group=FilterExpressionList(expressions=[notbot, sf("sessionDefaultChannelGroup", "Organic Search", "exact")])), order="sessions", limit=200)
print("\norganic landing pages W28 top 15 + worst bounce among sessions>=500")
for x in land[:15]: print("  ", unquote(x["dims"][0])[:55].ljust(55), [round(v, 2) if v < 1 else int(v) for v in x["mets"]])
for x in sorted([x for x in land if x["mets"][0] >= 500], key=lambda x: -x["mets"][2])[:12]: print("  B", unquote(x["dims"][0])[:55].ljust(55), [round(v, 2) if v < 1 else int(v) for v in x["mets"]])
thr = run(["date", "sessionSource"], ["sessions"], "W28", False, extra=sf("sessionSource", "l.threads.com|google|\\(direct\\)", "regex"), limit=200)
byd = {}
for x in thr: byd.setdefault(x["dims"][0], {})[x["dims"][1]] = int(x["mets"][0])
print("\ndaily sessions threads/google/direct(raw)")
for d in sorted(byd): print("  ", d, byd[d])
json.dump({"pages_W28": rows, "organic_landing_W28": land, "daily_src": byd}, open(WT + "/reports/research/2026-12/sc-sitemap-ga/ga4-pages-W28.json", "w"), ensure_ascii=False, indent=0)
