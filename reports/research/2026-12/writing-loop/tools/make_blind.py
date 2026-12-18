#!/usr/bin/env python3
"""把一題的各流程成稿做成盲稿：亂數代碼、去掉流程痕跡（⟦⟧ 標記）；對照表寫到 repo 外的檔。
用法：make_blind.py T2 MAPFILE.json"""
import json, random, re, sys
from pathlib import Path
D = Path(__file__).resolve().parents[1]
T, mapfile = sys.argv[1], Path(sys.argv[2])
src = {"P0": D / T / "P0/draft.md", "P1": D / T / "P1/draft.md", "P3b": D / T / "P3b/draft.md", "P3c": D / T / "P3c/draft.md"}
rounds = sorted((D / T / "P2").glob("round-*.md"))
src["P2"] = rounds[-1]
m = json.loads(mapfile.read_text()) if mapfile.exists() else {}
rng = random.Random(f"{T}-20261219")
codes = rng.sample(range(100, 999), len(src))
out = D / "blind" / T
out.mkdir(parents=True, exist_ok=True)
m[T] = {}
for (p, f), c in zip(sorted(src.items()), codes):
    code = f"{T[1]}{chr(ord('A') + rng.randrange(26))}{c}"
    t = re.sub(r"⟦[^⟧]*⟧", "", f.read_text(encoding="utf-8"))
    (out / f"{code}.md").write_text(t, encoding="utf-8")
    m[T][code] = {"process": p, "file": str(f.relative_to(D))}
order = sorted(m[T])
rng.shuffle(order)
(out / "ORDER.txt").write_text("同一個題目的五份稿：" + " ".join(order) + "\n", encoding="utf-8")
mapfile.write_text(json.dumps(m, ensure_ascii=False, indent=1))
print(T, order)
