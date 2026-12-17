import sys, json, re, collections
sys.path.insert(0, "/private/tmp/claude-501/s/451292465464/scratchpad/a")
sys.path.insert(0, "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/scripts/tools/lib")
from classify import classify
from sc_urls import normalize_url
from urllib.parse import unquote
SC = "/private/tmp/claude-501/s/451292465464/scratchpad/a/"
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/"
flags = set()
for m in ["2026-10", "2026-11", "2026-12"]:
    for f in json.load(open(WT + f"data/search-console/pages-{m}.json"))["flags"]: flags.add(f["path"])
def exp_ctr(pos):  # rough organic CTR curve; stated in report
    curve = {1: .25, 2: .14, 3: .095, 4: .065, 5: .048, 6: .036, 7: .028, 8: .022, 9: .018, 10: .015}
    p = max(1, round(pos))
    return curve.get(p, 0.01 if p <= 15 else 0.005)
pg = json.load(open(SC + "pg_W28.json"))
rows = []
for r in pg:
    url = r["keys"][0]; n = normalize_url(url)
    if n.anchor or n.path in flags: continue
    l, t = classify(n.path)
    rows.append({"path": n.path, "lang": l, "type": t, "clk": r["clicks"], "imp": r["impressions"], "ctr": r["ctr"], "pos": round(r["position"], 1)})
# A. high-imp low-CTR (pos<=10, imp>=3000, ctr < 0.5*expected)
A = []
for r in rows:
    if r["imp"] >= 3000 and r["pos"] <= 10:
        e = exp_ctr(r["pos"])
        if r["ctr"] < 0.5 * e:
            r2 = dict(r, exp=e, gap=round(r["imp"] * e - r["clk"]))
            A.append(r2)
A.sort(key=lambda r: -r["gap"])
print("A pages pos<=10 imp>=3000 ctr<half expected:", len(A), "sum gap", sum(r["gap"] for r in A))
for r in A[:25]: print(f"  {r['path'][:58]:58s} imp={r['imp']:7d} clk={r['clk']:5d} ctr={100*r['ctr']:.2f}% pos={r['pos']} gap~{r['gap']}")
# B. striking distance pos 5-20 (page avg) with imp>=2000
B = [r for r in rows if 5 <= r["pos"] <= 20 and r["imp"] >= 2000]
B.sort(key=lambda r: -r["imp"])
print("\nB pages avg pos 5-20 imp>=2000:", len(B), "imp", sum(r["imp"] for r in B), "clk", sum(r["clk"] for r in B))
for r in B[:25]: print(f"  {r['path'][:58]:58s} imp={r['imp']:7d} clk={r['clk']:5d} ctr={100*r['ctr']:.2f}% pos={r['pos']}")
bt = collections.Counter(); bl = collections.Counter()
for r in B: bt[r["type"] if not r["type"].startswith("other:") else "other"] += 1; bl[r["lang"]] += 1
print("  B by type", bt.most_common(), "by lang", bl.most_common())
# C. page x query: high-imp low-ctr queries
pq = json.load(open(SC + "pq_W28.json"))
C = []
for r in pq:
    url, qq = r["keys"]; n = normalize_url(url)
    if n.anchor or n.path in flags: continue
    if r["impressions"] >= 1500 and r["position"] <= 10:
        e = exp_ctr(r["position"])
        if r["ctr"] < 0.5 * e:
            C.append({"query": qq, "path": n.path, "imp": r["impressions"], "clk": r["clicks"], "ctr": r["ctr"], "pos": round(r["position"], 1), "gap": round(r["impressions"] * e - r["clicks"])})
C.sort(key=lambda r: -r["gap"])
print("\nC query x page pos<=10 imp>=1500 ctr<half exp:", len(C), "sum gap", sum(r["gap"] for r in C))
for r in C[:25]: print(f"  {r['query'][:24]:24s} {r['path'][:44]:44s} imp={r['imp']:6d} clk={r['clk']:4d} ctr={100*r['ctr']:.2f}% pos={r['pos']}")
# D. striking-distance queries pos 5-20 imp>=1000
D = [{"query": r["keys"][1], "path": normalize_url(r["keys"][0]).path, "imp": r["impressions"], "clk": r["clicks"], "pos": round(r["position"], 1)} for r in pq
     if 5 <= r["position"] <= 20 and r["impressions"] >= 1000 and not normalize_url(r["keys"][0]).anchor and normalize_url(r["keys"][0]).path not in flags]
D.sort(key=lambda r: -r["imp"])
print("\nD queries pos 5-20 imp>=1000:", len(D))
for r in D[:20]: print(f"  {r['query'][:24]:24s} {r['path'][:44]:44s} imp={r['imp']:6d} clk={r['clk']:4d} pos={r['pos']}")
json.dump({"exp_ctr_curve": "1:25% 2:14% 3:9.5% 4:6.5% 5:4.8% 6:3.6% 7:2.8% 8:2.2% 9:1.8% 10:1.5% 11-15:1% 16+:0.5%",
           "A_low_ctr_pages": A[:60], "B_striking_pages": B[:80], "C_low_ctr_queries": C[:80], "D_striking_queries": D[:80]},
          open(WT + "reports/research/2026-12/sc-sitemap-ga/sc-opportunities-W28.json", "w"), ensure_ascii=False, indent=1)
