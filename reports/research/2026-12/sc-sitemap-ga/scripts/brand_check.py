import sys
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
from lib.sense_client import reexec_in_venv
reexec_in_venv()
from lib.sense_client import sc_query
for a, b in [("2026-08-19", "2026-11-17"), ("2026-09-16", "2026-12-14"), ("2026-11-17", "2026-12-14"), ("2026-10-20", "2026-11-16")]:
    for expr in ("taiwan.md", "taiwan md", "taiwanmd"):
        rows = sc_query(["query"], a, b, dim_filters=[{"dimension": "query", "operator": "contains", "expression": expr}], row_limit=0)
        site = [r for r in rows if "site:" in r["keys"][0]]
        nons = [r for r in rows if "site:" not in r["keys"][0]]
        print(a, b, repr(expr), "rows", len(rows), "non-site imp/clk", sum(r["impressions"] for r in nons), sum(r["clicks"] for r in nons), "| site: imp", sum(r["impressions"] for r in site))
