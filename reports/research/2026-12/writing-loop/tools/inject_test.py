#!/usr/bin/env python3
"""有標記模式的注入錯誤測試：把稿子裡已通過檢查的年份、數字改掉，把引語換掉兩個字，
看 draft_atom_check 的有標記比對（原子片段）抓不抓得到。
用法：inject_test.py DRAFT.tagged.md atoms.verified.jsonl [--n 80]"""
import sys, re, json, random
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from atomlib import SourceIndex, extract_atoms, nfkc, quote_segments_hit, strip_protected
from draft_atom_check import sentence_span, TAG_RX

draft, atomsf = sys.argv[1], sys.argv[2]
n = int(sys.argv[sys.argv.index("--n") + 1]) if "--n" in sys.argv else 80
table = {}
for line in Path(atomsf).read_text(encoding="utf-8").splitlines():
    if line.strip():
        r = json.loads(line); table[r["id"]] = r
body = nfkc(strip_protected(Path(draft).read_text(encoding="utf-8")))
random.seed(11)

def idx_for(sent):
    ids = [i.strip() for m in TAG_RX.finditer(sent) for i in re.split(r"[,，、]", m.group(1))]
    ids = [i for i in ids if i in table]
    return SourceIndex("\n".join(table[i]["snippet"] + "\n" + table[i].get("slot", "") for i in ids)) if ids else None

def hit(at, idx):
    return idx.has(at) or (at["kind"] == "quote" and quote_segments_hit(at["raw"][1:-1], idx))

cands = []
for at in extract_atoms(body):
    s, e = sentence_span(body, at["pos"]); idx = idx_for(body[s:e])
    if idx and hit(at, idx):
        cands.append((at, idx))
res = {"year": [0, 0], "num": [0, 0], "quote": [0, 0]}
SWAP = "的了在是有不人年台"
for at, idx in random.sample(cands, min(n, len(cands))):
    raw = at["raw"]
    if at["kind"] in ("year", "num"):
        m = re.search(r"\d[\d,]*(?:\.\d+)?", raw)
        if not m: continue
        old = m.group(0); v = float(old.replace(",", ""))
        if at["kind"] == "year": new = str(int(v) + random.choice([-3, -2, -1, 1, 2, 3]))
        else:
            nv = v * random.choice([0.5, 0.8, 1.2, 1.5, 2])
            new = f"{nv:.1f}" if "." in old else str(int(round(nv)) if int(round(nv)) != int(v) else int(v) + 1)
        b = extract_atoms(raw.replace(old, new, 1))
        if not b: continue
        res[at["kind"]][0 if not hit(b[0], idx) else 1] += 1
        if hit(b[0], idx) and "--show" in sys.argv: print("MISS", raw, "→", b[0]["raw"])
    else:
        inner = raw[1:-1]
        pos = [i for i, c in enumerate(inner) if "\u4e00" <= c <= "\u9fff"]
        if len(pos) < 6: continue
        i = random.choice(pos[1:-2])
        new = inner[:i] + "".join(random.choice([c for c in SWAP if c != inner[i]]) for _ in range(2)) + inner[i + 2:]
        b = dict(at); b["raw"] = raw[0] + new + raw[-1]
        b2 = [x for x in extract_atoms(b["raw"]) if x["kind"] == "quote"]
        if not b2: continue
        res["quote"][0 if not hit(b2[0], idx) else 1] += 1
tot = [sum(v[0] for v in res.values()), sum(v[1] for v in res.values())]
print(json.dumps({"draft": draft.split("writing-loop/")[-1], "candidates": len(cands),
  **{k: {"caught": v[0], "missed": v[1]} for k, v in res.items()},
  "all": {"caught": tot[0], "missed": tot[1], "recall": round(tot[0] / max(1, sum(tot)), 3)}}, ensure_ascii=False))
