#!/usr/bin/env python3
"""檢查一份七語補丁檔：136 個路徑齊全、沒有空字串、非中日韓語言沒有漢字。
用法：python3 check-patch.py eras.de.json"""
import json, re, sys
from pathlib import Path

here = Path(__file__).resolve().parent
src = json.load(open(here / "source.json", encoding="utf-8"))
patch = json.load(open(sys.argv[1], encoding="utf-8"))
vals = patch["values"]
paths = [e["path"] for e in src]
bad = 0
for p in paths:
    v = vals.get(p)
    if not isinstance(v, str) or not v.strip():
        print("缺或空：", p); bad += 1
    elif re.search(r"[一-鿿぀-ヿ]", v):
        print("有漢字或假名：", p, "→", v); bad += 1
for p in vals:
    if p not in paths:
        print("多出來的路徑：", p); bad += 1
# 年份裡的數字要跟英文版一致
for e in src:
    v = vals.get(e["path"], "")
    if e["path"].endswith((".year", ".yearsLabel")):
        if sorted(re.findall(r"\d+", v.replace(",", "").replace(".", "").replace(" ", "").replace(" ", ""))) != sorted(
            re.findall(r"\d+", e["en"].replace(",", "").replace(" ", ""))
        ):
            print("年份數字跟英文版不同：", e["path"], "en=", e["en"], "→", v); bad += 1
print(f"{patch.get('lang')}: {len(vals)} 筆，問題 {bad} 個")
sys.exit(1 if bad else 0)
