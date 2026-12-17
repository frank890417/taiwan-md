import sys, json, gzip, os, statistics
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
exec(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/ga_pull.py").read().split("TOT = [")[0])
from google.analytics.data_v1beta.types import FilterExpression, FilterExpressionList
D = os.path.expanduser("~/.config/taiwan-md/cache/sc-pages/daily/")
EVENT = {"2026-11-27", "2026-11-28", "2026-11-29", "2026-12-05", "2026-12-06", "2026-12-07"}
sc = {}
for f in sorted(os.listdir(D)):
    d = json.load(gzip.open(D + f)); sc[d["date"]] = d["totals"]
def days(a, b):
    import datetime
    x = datetime.date.fromisoformat(a); y = datetime.date.fromisoformat(b); out = []
    while x <= y: out.append(x.isoformat()); x += datetime.timedelta(days=1)
    return out
res = {}
for k, (a, b) in (("W28", W["W28"]), ("P28", W["P28"])):
    ds = [d for d in days(a, b) if d not in EVENT]
    c = [sc[d]["clicks"] for d in ds]; i = [sc[d]["impressions"] for d in ds]
    res[k] = {"sc_days": len(ds), "sc_clicks_median": statistics.median(c), "sc_clicks_mean": round(statistics.mean(c)), "sc_imp_median": statistics.median(i)}
broad_bot = FilterExpression(and_group=FilterExpressionList(expressions=[sf("screenResolution", "1280x1200", "exact"), sf("sessionSource", "(direct)", "exact")]))
notbot = FilterExpression(not_expression=broad_bot)
for k in ("W28", "P28"):
    r = run(["date", "sessionDefaultChannelGroup"], ["sessions", "engagedSessions", "activeUsers"], k, False, extra=notbot, limit=1000)
    byd = {}
    for x in r:
        dd = x["dims"][0]; dd = f"{dd[:4]}-{dd[4:6]}-{dd[6:]}"
        byd.setdefault(dd, {})[x["dims"][1]] = x["mets"]
    ds = [d for d in sorted(byd) if d not in EVENT]
    org = [byd[d].get("Organic Search", [0, 0, 0])[0] for d in ds]
    eng = [sum(v[1] for v in byd[d].values()) for d in ds]
    res[k].update({"ga_days": len(ds), "ga_organic_sessions_median": statistics.median(org), "ga_engaged_sessions_median": statistics.median(eng)})
    res[k]["ga_daily"] = {d: {ch: v for ch, v in byd[d].items()} for d in sorted(byd)}
for k in ("W28", "P28"): print(k, {kk: vv for kk, vv in res[k].items() if kk != "ga_daily"})
for kk in ("sc_clicks_median", "sc_imp_median", "ga_organic_sessions_median", "ga_engaged_sessions_median"):
    print(kk, f"{100*(res['W28'][kk]-res['P28'][kk])/res['P28'][kk]:+.1f}%")
json.dump({"event_days_excluded": sorted(EVENT), **res}, open(WT + "/reports/research/2026-12/sc-sitemap-ga/event-excluded-medians.json", "w"), ensure_ascii=False, indent=0)
