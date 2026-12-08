#!/usr/bin/env python3
"""build-manifest.py：把看圖定稿（picks.json）轉成 cover-ingest.py 的清單（manifest.json）。

用法（在 repo 根目錄跑）：
  python3 reports/assets/timeline-redesign-2026-12-08/media/build-manifest.py

檢查：同一個 Commons 檔只能給一篇、存檔名不能重複、文章檔要存在。
reuse（沿用庫裡已入庫的圖）不進 manifest，另外印出來，由人手寫 frontmatter。
"""

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]

picks = json.loads((HERE / "picks.json").read_text(encoding="utf-8"))
manifest, seen_file, seen_name, errors = [], {}, {}, []

for batch, spec in picks.items():
    if batch.startswith("_"):
        continue
    cands = json.loads((HERE / f"candidates-{batch}.json").read_text(encoding="utf-8"))
    for p in spec["picks"]:
        ai, ci = (int(x) for x in p["key"].split("."))
        art = cands[ai - 1]
        c = art["candidates"][ci - 1]
        tag = f"{batch}:{p['key']}"
        if not (REPO / art["article"]).exists():
            errors.append(f"{tag} 文章不存在：{art['article']}")
        if c["file"] in seen_file:
            errors.append(f"{tag} 與 {seen_file[c['file']]} 用了同一個檔：{c['file']}")
        if c["name"] in seen_name:
            errors.append(f"{tag} 與 {seen_name[c['name']]} 存檔名重複：{c['name']}")
        seen_file[c["file"]] = tag
        seen_name[c["name"]] = tag
        manifest.append(
            {
                "article": art["article"],
                "file": c["file"],
                "name": c["name"],
                "credit": c["credit"],
                "note": p["reason"],
            }
        )
    for art, r in spec.get("reuse", {}).items():
        print(f"沿用（手寫 frontmatter）：{art} → {r['image']}")

if errors:
    print("\n".join(errors))
    sys.exit(1)

out = HERE / "manifest.json"
out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"寫入 {out.relative_to(REPO)}：{len(manifest)} 筆")
