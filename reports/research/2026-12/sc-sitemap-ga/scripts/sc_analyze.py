import sys, json, re, collections
sys.path.insert(0, "/private/tmp/claude-501/s/451292465464/scratchpad/a")
sys.path.insert(0, "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/scripts/tools/lib")
from classify import classify
from sc_urls import normalize_url
from urllib.parse import unquote
SC = "/private/tmp/claude-501/s/451292465464/scratchpad/a/"
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/"
BRAND = re.compile(r"taiwan\s*[\.\-_]?\s*md|台灣\s*[\.\-]?\s*md|臺灣\s*[\.\-]?\s*md|taiwanmd", re.I)
SITE = re.compile(r"site:|inurl:", re.I)
ELEC = re.compile(r"選舉|選情|開票|投票|候選人|市長|縣長|議員|九合一|地方選舉|罷免|公投|選區|得票|當選|民調|election|vote|voting|candidate|mayor|bầu cử|pemilu|選挙", re.I)
flags = set()
for m in ["2026-10", "2026-11", "2026-12"]:
    for f in json.load(open(WT + f"data/search-console/pages-{m}.json"))["flags"]: flags.add(f["path"])
tot = json.load(open(SC + "sc_perf_totals.json"))
out = {}
def qsplit(k):
    q = json.load(open(SC + f"q_{k}.json"))
    b = collections.defaultdict(lambda: [0, 0])
    for r in q:
        s = r["keys"][0]
        cat = "site:" if SITE.search(s) else ("brand" if BRAND.search(s) else ("election" if ELEC.search(s) else "nonbrand"))
        b[cat][0] += r["clicks"]; b[cat][1] += r["impressions"]
    T = tot[k]["totals"]
    anon_c = T["clicks"] - sum(v[0] for v in b.values()); anon_i = T["impressions"] - sum(v[1] for v in b.values())
    b["(anonymized/hidden)"] = [anon_c, anon_i]
    return {c: {"clicks": v[0], "imp": v[1], "ctr": round(100*v[0]/max(v[1],1), 2)} for c, v in b.items()}
for k in ("W28", "P28", "W90", "P90"):
    out[f"qsplit_{k}"] = qsplit(k)
    print(k, json.dumps(out[f"qsplit_{k}"], ensure_ascii=False))
# brand queries top
q = json.load(open(SC + "q_W28.json"))
print("top brand queries W28", sorted([(r["keys"][0], r["clicks"], r["impressions"]) for r in q if BRAND.search(r["keys"][0]) and not SITE.search(r["keys"][0])], key=lambda x: -x[2])[:8])
# page-level splits
def psplit(k):
    pg = json.load(open(SC + f"pg_{k}.json"))
    by = collections.defaultdict(lambda: [0, 0, 0, 0.0])  # clk, imp, n, posw
    for r in pg:
        url = r["keys"][0]; n = normalize_url(url)
        if n.anchor: key = ("anchor", "-")
        else:
            l, t = classify(n.path); t = "other" if t.startswith("other:") else t
            if "/elections/" in n.path: t = "elections"
            if n.path in flags: t = "flagged(desktopNoClick)"
            key = (l, t)
        by[key][0] += r["clicks"]; by[key][1] += r["impressions"]; by[key][2] += 1; by[key][3] += r["position"] * r["impressions"]
    return by
for k in ("W28", "P28"):
    by = psplit(k)
    out[f"psplit_{k}"] = {f"{a}|{b}": v for (a, b), v in by.items()}
lang_t = collections.defaultdict(lambda: {"W28": [0, 0], "P28": [0, 0]})
type_t = collections.defaultdict(lambda: {"W28": [0, 0, 0], "P28": [0, 0, 0]})
for k in ("W28", "P28"):
    for key, v in out[f"psplit_{k}"].items():
        l, t = key.split("|")
        if t not in ("anchor", "flagged(desktopNoClick)", "elections"):
            lang_t[l][k][0] += v[0]; lang_t[l][k][1] += v[1]
        type_t[t][k][0] += v[0]; type_t[t][k][1] += v[1]; type_t[t][k][2] += v[2]
print("\nby lang (excl anchors/flagged/elections): W28 clk imp ctr | P28 clk imp | Δclk%")
for l, v in sorted(lang_t.items(), key=lambda x: -x[1]["W28"][0]):
    w, p = v["W28"], v["P28"]
    print(f"  {l:6s} {w[0]:7d} {w[1]:9d} {100*w[0]/max(w[1],1):5.2f}% | {p[0]:7d} {p[1]:9d} {100*p[0]/max(p[1],1):5.2f}% | {100*(w[0]-p[0])/max(p[0],1):+.0f}%")
print("\nby type all langs: W28 clk imp npages | P28")
for t, v in sorted(type_t.items(), key=lambda x: -x[1]["W28"][0]):
    print(f"  {t:26s} {v['W28']} {v['P28']}  ctrW28={100*v['W28'][0]/max(v['W28'][1],1):.2f}%")
out["lang_t"] = lang_t; out["type_t"] = type_t
json.dump(out, open(WT + "reports/research/2026-12/sc-sitemap-ga/sc-performance-splits.json", "w"), ensure_ascii=False, indent=1)
