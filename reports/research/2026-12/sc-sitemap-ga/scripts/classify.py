#!/usr/bin/env python3
import json, sys, collections, re
LANGS = ["en","ja","ko","es","fr","vi","id","pt","hi","ar","ru","de"]
CATS = {c.lower() for c in "About Art Culture Economy Food Geography History Lifestyle Music Nature People Politics Society Technology".split()}
def classify(path):
    segs = [s for s in path.split("/") if s]
    lang = segs[0] if segs and segs[0] in LANGS else "zh-TW"
    rest = segs[1:] if lang != "zh-TW" else segs
    if not rest: t = "home"
    elif rest[0] in CATS and len(rest) == 2: t = "article"
    elif rest[0] in CATS and len(rest) == 1: t = "category-hub"
    elif rest[0] in CATS: t = "category-deep"
    elif rest[0] == "terminology": t = "terminology-entry" if len(rest) >= 2 else "terminology-hub"
    elif rest[0] == "semiont": t = "semiont"
    elif rest[0] in ("tags","tag"): t = "tag"
    elif rest[0] == "elections": t = "elections"
    elif rest[0] in ("people-tree","lifetree","life-tree"): t = "people-tree"
    else: t = "other:" + rest[0]
    return lang, t
if __name__ == "__main__":
    rows = [json.loads(l) for l in open(sys.argv[1])]
    by_lt = collections.Counter(); by_t = collections.Counter(); by_l = collections.Counter()
    lm_none = collections.Counter(); links_n = collections.Counter(); xdef = collections.Counter()
    paths = collections.Counter(r["path"] for r in rows)
    other = collections.Counter()
    for r in rows:
        l, t = classify(r["path"])
        tt = t if not t.startswith("other:") else "other"
        if t.startswith("other:"): other[(t, l)] += 1
        by_lt[(l, tt)] += 1; by_t[tt] += 1; by_l[l] += 1
        if not r["lastmod"]: lm_none[tt] += 1
        links_n[(tt, len(r["links"]))] += 1
        if any(h == "x-default" for h, _ in r["links"]): xdef[tt] += 1
    print("total", len(rows), "dupes", sum(1 for p, c in paths.items() if c > 1))
    print("by type", by_t.most_common())
    print("by lang", by_l.most_common())
    print("no lastmod by type", lm_none.most_common())
    print("x-default by type", xdef.most_common())
    print("other top", collections.Counter({k[0]: v for k, v in other.items()}).most_common(60))
    o2 = collections.Counter()
    for (t, l), v in other.items(): o2[t] += v
    print("other agg", o2.most_common(80))
    # links count dist for article
    print("article links dist", sorted([(k[1], v) for k, v in links_n.items() if k[0]=="article"]))
    print("terminology links dist", sorted([(k[1], v) for k, v in links_n.items() if k[0]=="terminology-entry"]))
    # lastmod year-month distribution
    ym = collections.Counter((r["lastmod"] or "none")[:7] for r in rows)
    print("lastmod ym", sorted(ym.items()))
    # by lang x type table
    types = [t for t, _ in by_t.most_common()]
    print("lang\t" + "\t".join(types))
    for l in ["zh-TW"] + LANGS:
        print(l + "\t" + "\t".join(str(by_lt[(l, t)]) for t in types))
