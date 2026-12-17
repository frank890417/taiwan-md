import sys, json, pathlib, time, gzip, os, collections, random
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
sys.path.insert(0, "/private/tmp/claude-501/s/451292465464/scratchpad/a")
from lib.sense_client import reexec_in_venv
reexec_in_venv()
from lib.sense_client import sc_service, sc_site_url
from sc_urls import normalize_url
from classify import classify
D = os.path.expanduser("~/.config/taiwan-md/cache/sc-pages/daily/")
def imp_window(a, b):
    imp = collections.Counter()
    for f in sorted(os.listdir(D)):
        if not (a <= f[:10] <= b): continue
        for url, c, i, p in json.load(gzip.open(D + f))["pages"]:
            n = normalize_url(url)
            if not n.anchor: imp[n.path] += i
    return imp
early = imp_window("2026-07-20", "2026-09-15"); recent = imp_window("2026-11-17", "2026-12-14")
sm = [json.loads(l) for l in open("/private/tmp/claude-501/s/187856153695/scratchpad/analysis/raw/sitemap-urls.jsonl")]
strata = collections.defaultdict(list)
LOW = {"ko","hi","ar","ru","pt","de","es","fr","id","vi"}
for r in sm:
    p = normalize_url(r["loc"]).path
    l, t = classify(p); e, rc = early[p], recent[p]
    st = "live" if rc > 0 else ("lost" if e > 0 else "never")
    if t == "article":
        if st == "live": s = f"ctrl-live-{l}"
        elif l in LOW: s = f"art-low-{st}-{l}"
        else: s = f"art-{l}-{st}"
    elif t == "terminology-entry": s = f"term-{st}"
    elif t == "semiont": s = f"semiont-{st}"
    elif t == "category-hub" or t.startswith("other:") or t in ("elections","terminology-hub"):
        s = f"nonart-{'zh' if l=='zh-TW' else 'xx'}-{'zero' if rc==0 else 'live'}"
    else: s = t
    strata[s].append((r["loc"], e, rc))
random.seed(20261217)
plan = {"ctrl-live-zh-TW": 2, "ctrl-live-en": 2, "ctrl-live-ja": 1, "ctrl-live-ko": 1, "ctrl-live-de": 1, "term-live": 1,
        "art-low-lost-ko": 2, "art-low-lost-hi": 2, "art-low-lost-ar": 2, "art-low-lost-ru": 2, "art-low-never-pt": 2,
        "art-low-never-de": 2, "art-low-lost-es": 1, "art-low-never-fr": 1, "art-low-lost-id": 1, "art-low-never-vi": 1,
        "art-en-lost": 1, "art-en-never": 1, "art-ja-lost": 1, "art-zh-TW-never": 1,
        "term-lost": 3, "term-never": 2, "semiont-never": 2, "semiont-lost": 1, "nonart-xx-zero": 3, "nonart-zh-zero": 1}
sizes = {k: len(v) for k, v in strata.items()}
sample = []
for s, k in plan.items():
    pool = strata.get(s, [])
    for loc, e, rc in random.sample(pool, min(k, len(pool))):
        sample.append({"stratum": s, "loc": loc, "imp_jul_sep": e, "imp_28d": rc})
print(len(sample), "sampled")
svc = sc_service(); site = sc_site_url()
out = []
for s in sample:
    try:
        r = svc.urlInspection().index().inspect(body={"inspectionUrl": s["loc"], "siteUrl": site, "languageCode": "zh-TW"}).execute()
        ir = r.get("inspectionResult", {}).get("indexStatusResult", {})
        rec = {**s, **{k: ir.get(k) for k in ("verdict","coverageState","robotsTxtState","indexingState","lastCrawlTime","pageFetchState","googleCanonical","userCanonical","crawledAs")},
               "sitemap": ir.get("sitemap"), "referringUrls": (ir.get("referringUrls") or [])[:3]}
    except Exception as ex:
        rec = {**s, "error": str(ex)[:300]}
    out.append(rec)
    gc = rec.get("googleCanonical"); uc = rec.get("userCanonical")
    print(rec["stratum"], "|", rec.get("coverageState") or rec.get("error"), "|", (rec.get("lastCrawlTime") or "")[:10], "|", "self" if gc == uc else f"g={gc} u={uc}", flush=True)
    time.sleep(0.5)
json.dump({"inspected_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "strata_sizes": sizes, "results": out},
          open(WT + "/reports/research/2026-12/sc-sitemap-ga/url-inspection-40.json", "w"), ensure_ascii=False, indent=1)
