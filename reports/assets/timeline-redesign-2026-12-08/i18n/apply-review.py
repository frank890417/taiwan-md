#!/usr/bin/env python3
"""apply-review.py：把審稿檔（review.<lang>.json）的建議整筆寫回翻譯補丁（eras.<lang>.json）。

用法（在這個資料夾裡跑）：
  python3 apply-review.py pt de ru                 # 套用全部建議
  python3 apply-review.py ar --skip 'eras[3].title'  # 跳過指定的 path（可重複）

審稿只列問題、不改檔；採不採是編輯（Fable 指揮官）看過後的決定，跳過的要在設計報告寫原因。
套完請再跑 check-patch.py。
"""

import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

ap = argparse.ArgumentParser()
ap.add_argument("langs", nargs="+")
ap.add_argument("--skip", action="append", default=[])
args = ap.parse_args()

for lang in args.langs:
    patch_p = HERE / f"eras.{lang}.json"
    review_p = HERE / f"review.{lang}.json"
    patch = json.loads(patch_p.read_text(encoding="utf-8"))
    review = json.loads(review_p.read_text(encoding="utf-8"))
    done = skipped = 0
    for r in review:
        path = r["path"]
        if path in args.skip:
            skipped += 1
            continue
        if path not in patch["values"]:
            raise SystemExit(f"{lang}: 審稿的 path 不在補丁裡：{path}")
        if not r.get("suggestion", "").strip():
            raise SystemExit(f"{lang}: {path} 沒有 suggestion")
        patch["values"][path] = r["suggestion"]
        done += 1
    patch_p.write_text(json.dumps(patch, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{lang}: 套用 {done} 筆，跳過 {skipped} 筆")
