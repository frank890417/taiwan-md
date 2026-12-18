#!/usr/bin/env python3
"""解碼盲稿並彙整：盲評名次與分數、查核抽驗、可數的人味量。
用法：aggregate.py MAP.json [T2 T3 ...] → 印 markdown；--json PATH 另存。"""
import sys, json, re
from pathlib import Path
D = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).parent))
from atomlib import extract_atoms, nfkc, strip_protected

mp = json.load(open(sys.argv[1]))
topics = [a for a in sys.argv[2:] if a.startswith("T")] or sorted(mp)
ORDER = ["P0", "P2", "P1", "P3b", "P3c"]
out = {}

def body_of(p):
    t = p.read_text(encoding="utf-8")
    t = re.split(r"\n#+\s*參考資料", t)[0]
    t = "\n".join(l for l in t.splitlines() if not re.match(r"\[\^[^\]]+\]:", l))
    t = re.sub(r"\[\^[^\]]+\]", "", t)  # 腳註標號不算數字
    return t

def human_counts(p):
    t = body_of(p); cjk = len(re.findall(r"[\u4e00-\u9fff]", t)) or 1
    quotes = [q for q in re.findall(r"「([^」]{8,})」", t)]
    said = len(re.findall(r"(?:說|寫道|回憶|表示|告訴|問|答|喊|寫)[^。]{0,12}[:：]?「[^」]{8,}」", t))
    backstage = len(re.findall(r"30 秒概覽|策展人筆記", t))
    paras = [x for x in re.split(r"\n\s*\n", t) if len(re.findall(r"[\u4e00-\u9fff]", x)) > 40 and not x.lstrip().startswith(("#", "|", ">"))]
    dense = sum(1 for x in paras if len(re.findall(r"\d[\d,\.]*", x)) >= 8)
    return {"cjk": cjk, "quotes_per_k": round(len(quotes) / cjk * 1000, 2), "said_quotes_per_k": round(said / cjk * 1000, 2),
            "backstage_boxes": backstage, "num_dense_paras": dense, "paras": len(paras)}

for T in topics:
    bd = D / "blind" / T
    rows = {v["process"]: {"code": k, "file": v["file"]} for k, v in mp[T].items()}
    revs = {}
    for tag in "AB":
        f = bd / f"review-{tag}.json"
        if f.exists():
            revs[tag] = json.load(open(f))
    for proc, r in rows.items():
        c = r["code"]
        for tag, rv in revs.items():
            rk = rv.get("ranking", [])
            r[f"rank{tag}"] = rk.index(c) + 1 if c in rk else None
            d = next((x for x in rv.get("drafts", []) if x.get("id", x.get("code")) == c), None)
            if d:
                sc = d.get("scores", {})
                r[f"total{tag}"] = sum(v for v in sc.values() if isinstance(v, (int, float)))
                r[f"scores{tag}"] = sc
                r[f"first{tag}"] = d.get("first_screen"); r[f"retell{tag}"] = d.get("retell")
            r[f"rec{tag}"] = rv.get("recommend") == c; r[f"least{tag}"] = rv.get("least_human") == c
        f = bd / f"fc-{c}.json"
        if f.exists():
            j = json.load(open(f)); items = j.get("items", [])
            cnt = {}
            for it in items: cnt[it.get("verdict", "?")] = cnt.get(it.get("verdict", "?"), 0) + 1
            bad = sum(v for k, v in cnt.items() if k in ("不符", "無出處", "推算錯誤"))
            r["fc"] = {"n": len(items), **cnt, "bad": bad, "bad_rate": round(bad / max(1, len(items)), 3), "start": j.get("start"), "end": j.get("end")}
        r["human"] = human_counts(D / r["file"])
    out[T] = rows
    print(f"\n### {T}\n")
    print("| 流程 | 代碼 | 名次A | 名次B | 分A | 分B | 推薦 | 最不像人 | 抽驗條數 | 不符 | 無出處 | 推算錯 | 問題率 | 字數 | 長引語/千字 | 數字密段 |")
    print("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|")
    for proc in ORDER:
        r = rows.get(proc)
        if not r: continue
        fc = r.get("fc", {}); h = r["human"]
        rec = "".join(t for t in "AB" if r.get(f"rec{t}")); lh = "".join(t for t in "AB" if r.get(f"least{t}"))
        print(f"| {proc} | {r['code']} | {r.get('rankA','')} | {r.get('rankB','')} | {r.get('totalA','')} | {r.get('totalB','')} | {rec} | {lh} | {fc.get('n','')} | {fc.get('不符',0) if fc else ''} | {fc.get('無出處',0) if fc else ''} | {fc.get('推算錯誤',0) if fc else ''} | {fc.get('bad_rate','')} | {h['cjk']} | {h['quotes_per_k']} | {h['num_dense_paras']} |")
if "--json" in sys.argv:
    json.dump(out, open(sys.argv[sys.argv.index("--json") + 1], "w"), ensure_ascii=False, indent=1)
