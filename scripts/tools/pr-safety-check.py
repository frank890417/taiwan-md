#!/usr/bin/env python3
"""pr-safety-check.py — 這個 PR 能不能在本機處理（不會執行投稿者的程式）。

## 為什麼存在（2026-12-15，威脅模型 reports/security-threat-model-2026-12-15.md 路徑 1）

審 PR 時切到投稿者分支、在那棵樹上執行 `scripts/tools/*`、在那個分支上 `git commit`
（跑的是那個分支的 `.husky` hooks）——只要 PR 改了一行 hook 或腳本，就等於在本機以
全權限執行他的程式，而這台機器上放著 Supabase、GitHub App、Cloudflare 的金鑰。
2026-12-13 夜裡總管就是這樣處理第三、四批投稿的；那幾批只動 knowledge/ 與圖片，才沒出事。

CI 端是安全的（三個 PR workflow 都是 `pull_request`、`contents: read`）。危險只在本機。

## 判準

PR 改到的每一個路徑都要落在內容白名單：
  knowledge/**/*.md、public/article-images/**（圖片）
其他任何路徑（scripts/、.husky/、.github/、package.json、src/、config/…）→ exit 1：
不准在本機 checkout 或執行，改成人看 diff；要合併就用 --match-head-commit 鎖住審過的 commit。

用法：
  python3 scripts/tools/pr-safety-check.py 2316
  python3 scripts/tools/pr-safety-check.py 2316 2317 2318   # 多個

exit：0 全部只動內容／1 有 PR 動到內容以外的路徑／2 查不到 PR
"""
from __future__ import annotations

import json
import re
import subprocess
import sys

CONTENT = [
    re.compile(r"^knowledge/.+\.md$"),
    re.compile(r"^public/article-images/[^/]+/[^/]+\.(webp|jpe?g|png|svg|avif)$", re.I),
]


def pr_files(n: str) -> tuple[list[str], str] | None:
    r = subprocess.run(
        ["gh", "pr", "view", n, "--json", "files,headRefOid", "-q", "."],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        return None
    d = json.loads(r.stdout)
    return [f["path"] for f in d.get("files", [])], d.get("headRefOid", "")


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__)
        return 2
    worst = 0
    for n in argv:
        got = pr_files(n)
        if got is None:
            print(f"❓ #{n}：查不到這個 PR")
            worst = max(worst, 2)
            continue
        files, head = got
        bad = [f for f in files if not any(rx.match(f) for rx in CONTENT)]
        if bad:
            worst = max(worst, 1)
            print(f"⛔ #{n}（head {head[:10]}）動到內容以外的路徑，不准在本機 checkout 或執行：")
            for f in bad[:20]:
                print(f"     {f}")
            print("   → 用 `gh pr diff N` 人看；要合併用 "
                  f"`gh pr merge {n} --merge --match-head-commit {head}`")
        else:
            print(f"✅ #{n}（head {head[:10]}）只動內容檔（{len(files)} 個），可以在本機處理")
    return worst


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
