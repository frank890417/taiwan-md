import sys, json, re, gzip, os, collections, time
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
from lib.sense_client import reexec_in_venv
reexec_in_venv()
from lib.sense_client import sc_query, sc_last_final_date
print("last final", sc_last_final_date())
W = {"W28": ("2026-11-17", "2026-12-14"), "P28": ("2026-10-20", "2026-11-16"),
     "W90": ("2026-09-16", "2026-12-14"), "P90": ("2026-06-18", "2026-09-15")}
SC = "/private/tmp/claude-501/s/451292465464/scratchpad/a/"
res = {}
for k, (a, b) in W.items():
    t = sc_query([], a, b, row_limit=1)[0]
    q = sc_query(["query"], a, b, row_limit=0)
    res[k] = {"start": a, "end": b, "totals": t, "nq": len(q)}
    json.dump(q, open(SC + f"q_{k}.json", "w"), ensure_ascii=False)
    print(k, a, b, "clicks", t["clicks"], "imp", t["impressions"], "ctr", round(100*t["ctr"],2), "pos", round(t["position"],2), "queries", len(q), "q imp sum", sum(r["impressions"] for r in q), "q clk sum", sum(r["clicks"] for r in q), flush=True)
for k in ("W28", "P28"):
    a, b = W[k]
    pq = sc_query(["page", "query"], a, b, row_limit=0)
    json.dump(pq, open(SC + f"pq_{k}.json", "w"), ensure_ascii=False)
    print(k, "page x query rows", len(pq), flush=True)
    for dim in ("country", "device"):
        r = sc_query([dim], a, b, row_limit=0); res[k][dim] = r
    pg = sc_query(["page"], a, b, row_limit=0); json.dump(pg, open(SC + f"pg_{k}.json", "w"), ensure_ascii=False)
    sa = sc_query(["searchAppearance"], a, b, row_limit=0); res[k]["searchAppearance"] = sa
json.dump(res, open(SC + "sc_perf_totals.json", "w"), ensure_ascii=False, indent=1)
