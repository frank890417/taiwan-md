import sys, json, pathlib
TOOLS = pathlib.Path("/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/scripts/tools")
sys.path.insert(0, str(TOOLS))
from lib.sense_client import reexec_in_venv
reexec_in_venv()
from lib.sense_client import sc_query
sample = json.load(open("/private/tmp/claude-501/s/187856153695/scratchpad/analysis/raw/inspect-sample.json"))
lost = [s for s in sample if s["stratum"].endswith("lost") or s["stratum"].endswith("never")][:14]
out = []
for s in lost:
    rows = sc_query(["page"], "2026-11-17", "2026-12-14", dim_filters=[{"dimension": "page", "operator": "equals", "expression": s["loc"]}], row_limit=10)
    imp = sum(r["impressions"] for r in rows); clk = sum(r["clicks"] for r in rows)
    pos = rows[0]["position"] if rows else None
    out.append({**s, "filtered_imp_28d": imp, "filtered_clk_28d": clk, "pos": pos})
    print(s["stratum"], s["loc"][-60:], "ledger28d", s["imp_28d"], "filtered28d", imp, clk, pos, flush=True)
# aggregate 28d page query distinct count
rows = sc_query(["page"], "2026-11-17", "2026-12-14", row_limit=0)
print("28d aggregate page rows:", len(rows), "imp>0", sum(1 for r in rows if r["impressions"]>0), "sum imp", sum(r["impressions"] for r in rows))
json.dump({"filtered": out, "agg28_npages": len(rows)}, open("/private/tmp/claude-501/s/451292465464/scratchpad/a/trunc_test.json","w"), ensure_ascii=False, indent=1)
json.dump([[r["keys"][0], r["clicks"], r["impressions"], r["position"]] for r in rows], open("/private/tmp/claude-501/s/451292465464/scratchpad/a/pages_28d_agg.json","w"), ensure_ascii=False)
