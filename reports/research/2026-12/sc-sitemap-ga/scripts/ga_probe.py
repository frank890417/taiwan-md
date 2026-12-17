import sys, json
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
exec(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/ga_pull.py").read().split("TOT = [")[0])
LANGS = ["en", "ja", "ko", "es", "fr", "vi", "id", "pt", "hi", "ar", "ru", "de"]
tr = sf("pagePath", "^/(" + "|".join(LANGS) + ")/.*")
res = {}
for win in ("P28", "W28"):
    for dims in (["country"], ["deviceCategory", "operatingSystem", "browser"], ["sessionSource"], ["screenResolution"], ["date"]):
        r = run(dims, ["screenPageViews", "activeUsers", "engagedSessions", "sessions"], win, True, extra=tr, order="screenPageViews", limit=12 if dims != ["date"] else 40)
        res[f"{win}|{'+'.join(dims)}"] = r
        print(win, dims)
        for x in (r if dims != ["date"] else sorted(r, key=lambda x: x["dims"][0])):
            print("   ", x["dims"], [int(v) for v in x["mets"]])
json.dump(res, open(WT + "/reports/research/2026-12/sc-sitemap-ga/ga4-translated-probe.json", "w"), ensure_ascii=False, indent=0)
