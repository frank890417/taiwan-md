import gzip, json, os, sys, collections
sys.path.insert(0, "/private/tmp/claude-501/s/451292465464/scratchpad/a")
sys.path.insert(0, "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/scripts/tools/lib")
from classify import classify, LANGS
from sc_urls import normalize_url
D = os.path.expanduser("~/.config/taiwan-md/cache/sc-pages/daily/")
imp = collections.Counter(); clk = collections.Counter()
for f in sorted(os.listdir(D)):
    if "2026-09-16" <= f[:10] <= "2026-12-14":
        for url, c, i, p in json.load(gzip.open(D + f))["pages"]:
            n = normalize_url(url)
            if not n.anchor: imp[n.path] += i; clk[n.path] += c
sm = [json.loads(l) for l in open("/private/tmp/claude-501/s/187856153695/scratchpad/analysis/raw/sitemap-urls.jsonl")]
cov = collections.defaultdict(lambda: [0, 0, 0, 0])
for r in sm:
    p = normalize_url(r["loc"]).path
    l, t = classify(p)
    if t != "article": continue
    segs = [s for s in p.split("/") if s]
    cat = segs[1] if l != "zh-TW" else segs[0]
    for key in ((l, cat), (l, "ALL"), ("xx10" if l not in ("zh-TW", "en", "ja") else l, cat)):
        if key[0] == l and key[1] == cat and key[0] in ("zh-TW", "en", "ja"): pass
    cov[(l, cat)][0] += 1; cov[(l, cat)][1] += imp[p] > 0; cov[(l, cat)][2] += imp[p]; cov[(l, cat)][3] += clk[p]
    if l not in ("zh-TW", "en", "ja"):
        g = ("other10", cat); cov[g][0] += 1; cov[g][1] += imp[p] > 0; cov[g][2] += imp[p]; cov[g][3] += clk[p]
cats = sorted({k[1] for k in cov})
print("cat".ljust(12), "zh%".rjust(6), "en%".rjust(6), "ja%".rjust(6), "10語%".rjust(6), " n(zh)", "zh clk", "10語 clk")
rows = {}
for c in cats:
    def pct(l): v = cov[(l, c)]; return round(100 * v[1] / v[0]) if v[0] else None
    rows[c] = {l: cov[(l, c)] for l in ["zh-TW", "en", "ja", "other10"] + [x for x in LANGS if x not in ("en", "ja")]}
    print(c.ljust(12), *(str(pct(l)).rjust(6) for l in ("zh-TW", "en", "ja", "other10")), str(cov[("zh-TW", c)][0]).rjust(6), str(cov[("zh-TW", c)][3]).rjust(6), str(cov[("other10", c)][3]).rjust(6))
lang_tot = {}
for l in ["zh-TW"] + LANGS:
    n = sum(v[0] for k, v in cov.items() if k[0] == l); w = sum(v[1] for k, v in cov.items() if k[0] == l)
    lang_tot[l] = [n, w, round(100 * w / n)]
print(lang_tot)
json.dump({"window": "2026-09-16..2026-12-14", "note": "article URLs in sitemap with >=1 impression (page-level ledger); proxy for visibility, not indexing; affected by the 2026-08-02 low-impression reporting change", "by_lang_cat": {f"{k[0]}|{k[1]}": v for k, v in cov.items()}, "by_lang": lang_tot},
          open("/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/reports/research/2026-12/sc-sitemap-ga/visibility-lang-category-W90.json", "w"), ensure_ascii=False, indent=0)
