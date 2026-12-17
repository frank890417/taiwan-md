import sys, json, gzip, os
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
from lib.sense_client import reexec_in_venv
reexec_in_venv()
from lib.sense_client import sc_query
D = os.path.expanduser("~/.config/taiwan-md/cache/sc-pages/daily/")
out = []
for day in ("2026-12-07", "2026-11-10", "2026-08-01"):
    led = json.load(gzip.open(D + day + ".json.gz"))["pages"]
    for lang in ("ko", "hi", "ar", "en", "ja"):
        lr = [r for r in led if f"taiwan.md/{lang}/" in r[0]]
        fr = sc_query(["page"], day, day, dim_filters=[{"dimension": "page", "operator": "contains", "expression": f"taiwan.md/{lang}/"}], row_limit=0, data_state="final")
        rec = {"day": day, "lang": lang, "ledger_rows": len(lr), "ledger_imp": sum(r[2] for r in lr), "filtered_rows": len(fr), "filtered_imp": sum(r["impressions"] for r in fr),
               "filtered_rows_imp_le3": sum(1 for r in fr if r["impressions"] <= 3)}
        out.append(rec); print(rec, flush=True)
json.dump(out, open(WT + "/reports/research/2026-12/sc-sitemap-ga/sc-ledger-floor-test.json", "w"), indent=1)
