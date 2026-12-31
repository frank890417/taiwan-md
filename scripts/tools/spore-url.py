#!/usr/bin/env python3
"""產生孢子／留言回覆用的文章網址：優先英文別名，沒有才退回 percent-encode 中文網址。

用法：
  python3 scripts/tools/spore-url.py 國安基金                         # 裸網址（IG、留言回覆）
  python3 scripts/tools/spore-url.py 國安基金 --platform x --n 184    # 加 UTM（threads／x／facebook）
  python3 scripts/tools/spore-url.py 國安基金 --check                 # 另外確認線上真的打得開

SSOT 是 config/article-aliases.json。英文別名頁會轉址到中文正文，query（UTM）原樣保留。
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[2]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("slug", help="中文檔名，不含 .md")
    ap.add_argument("--platform", choices=["threads", "x", "facebook"])
    ap.add_argument("--n", type=int, help="孢子編號")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    if bool(a.platform) != (a.n is not None):
        ap.error("--platform 和 --n 要一起給")

    hits = [p for p in (ROOT / "knowledge").glob(f"*/{a.slug}.md") if p.parent.name[:1].isupper()]
    if len(hits) != 1:
        print(f"❌ knowledge/ 找到 {len(hits)} 篇「{a.slug}」", file=sys.stderr)
        return 1
    category = hits[0].parent.name
    aliases = json.loads((ROOT / "config/article-aliases.json").read_text())
    alias = next((k for k, v in aliases.items() if v == f"{category}/{a.slug}"), None)
    if alias:
        path = alias
    else:
        path = f"{category.lower()}/{quote(a.slug)}"
        print("⚠️ 還沒有英文網址：到 knowledge/_slug-map.json 登記英文 slug，再跑 "
              "node scripts/core/generate-article-aliases.mjs", file=sys.stderr)
    url = f"https://taiwan.md/{path}/"
    if a.platform:
        url += f"?utm_source={a.platform}&utm_medium=spore&utm_campaign=s{a.n}"
    if a.check:
        code = subprocess.run(["curl", "-s", "-o", "/dev/null", "-w", "%{http_code}", url],
                              capture_output=True, text=True).stdout
        if code != "200":
            print(f"❌ 線上回 {code}，部署完再發：{url}", file=sys.stderr)
            return 1
    print(url)
    return 0


if __name__ == "__main__":
    sys.exit(main())
