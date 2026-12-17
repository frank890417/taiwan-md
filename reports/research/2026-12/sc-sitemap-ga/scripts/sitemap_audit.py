import json, sys, collections, datetime
sys.path.insert(0, "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/scripts/tools/lib")
sys.path.insert(0, "/private/tmp/claude-501/s/451292465464/scratchpad/a")
from classify import classify
from sc_urls import normalize_url
from urllib.parse import unquote
SM = "/private/tmp/claude-501/s/187856153695/scratchpad/analysis/raw/sitemap-urls.jsonl"
rows = [json.loads(l) for l in open(SM)]
locs = {r["loc"]: r for r in rows}
paths = {r["path"]: r for r in rows}
out = {}
# 1 lastmod coverage by lang x type
cov = collections.defaultdict(lambda: [0, 0, 0, 0])  # n, has_lm, lm<=7d, lm<=30d
today = datetime.date(2026, 12, 17)
for r in rows:
    l, t = classify(r["path"]); t = "other" if t.startswith("other:") else t
    k = f"{l}|{t}"
    cov[k][0] += 1
    if r["lastmod"]:
        cov[k][1] += 1
        d = datetime.date.fromisoformat(r["lastmod"][:10])
        if (today - d).days <= 7: cov[k][2] += 1
        if (today - d).days <= 30: cov[k][3] += 1
out["lastmod_cov"] = cov
print("lang|type n has_lastmod <=7d <=30d")
for k, v in sorted(cov.items()):
    if v[0] >= 13: print(k, v)
# 2 hreflang reciprocity for articles
nonrecip = 0; missing_target = 0; checked = 0; selfmissing = 0; xdef_wrong = 0
ex = []
for r in rows:
    if not r["links"]: continue
    l, t = classify(r["path"])
    if t != "article": continue
    checked += 1
    hrefs = {h: u for h, u in r["links"]}
    if r["loc"] not in hrefs.values(): selfmissing += 1
    for h, u in r["links"]:
        if h == "x-default":
            if classify(unquote(u.replace("https://taiwan.md", "")))[0] != "zh-TW": xdef_wrong += 1
            continue
        tgt = locs.get(u)
        if not tgt:
            missing_target += 1
            if len(ex) < 8: ex.append(("missing", r["loc"], u))
            continue
        if r["loc"] not in {uu for _, uu in tgt["links"]}:
            nonrecip += 1
            if len(ex) < 16: ex.append(("nonrecip", r["loc"], u))
print("hreflang: articles checked", checked, "self-missing", selfmissing, "alternate not in sitemap", missing_target, "non-reciprocal", nonrecip, "x-default not zh", xdef_wrong)
for e in ex: print(" ", e)
out["hreflang"] = dict(checked=checked, selfmissing=selfmissing, missing_target=missing_target, nonrecip=nonrecip, xdef_wrong=xdef_wrong, ex=ex)
# 3 non-article localized pages with hreflang?
nl = collections.Counter()
for r in rows:
    l, t = classify(r["path"]); t = "other" if t.startswith("other:") else t
    nl[(t, bool(r["links"]))] += 1
print("links presence by type", sorted(nl.items()))
# 4 lastmod none for articles by lang
none_art = collections.Counter()
for r in rows:
    l, t = classify(r["path"])
    if t == "article" and not r["lastmod"]: none_art[l] += 1
print("articles without lastmod by lang", none_art.most_common())
# 5 trailing slash / encoding
noslash = sum(1 for r in rows if not r["path"].endswith("/"))
print("paths without trailing slash", noslash)
# 6 pages with 28d impressions not in sitemap
agg = json.load(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/pages_28d_agg.json"))
smnorm = {normalize_url(r["loc"]).path for r in rows}
cat = collections.Counter(); cimp = collections.Counter(); cclk = collections.Counter(); exs = collections.defaultdict(list)
tot_imp = sum(r[2] for r in agg)
for url, c, i, p in agg:
    n = normalize_url(url)
    if n.anchor: kind = "anchor(#)"
    elif n.path in smnorm: continue
    else:
        raw = unquote(url.replace("https://taiwan.md", ""))
        if not raw.endswith("/") and "?" not in raw and (raw + "/") in paths: kind = "no-trailing-slash"
        elif "?" in raw: kind = "query-string"
        else:
            l, t = classify(n.path); kind = "notin:" + (t if not t.startswith("other:") else t)
    cat[kind] += 1; cimp[kind] += i; cclk[kind] += c
    if len(exs[kind]) < 5: exs[kind].append((url, i, c))
print("28d page rows total", len(agg), "imp", tot_imp)
for k, v in cat.most_common(30): print(f"  {k:40s} urls={v:5d} imp={cimp[k]:8d} clk={cclk[k]:6d}", exs[k][:3])
out["notin"] = {k: [cat[k], cimp[k], cclk[k], exs[k]] for k in cat}
json.dump(out, open("/private/tmp/claude-501/s/451292465464/scratchpad/a/sitemap_audit.json", "w"), ensure_ascii=False, indent=1, default=list)
