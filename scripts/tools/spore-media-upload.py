#!/usr/bin/env python3
"""把孢子圖放上公開圖床 media.taiwan.md（Cloudflare R2 桶 taiwanmd-media），給 Threads／IG／X 的 API 抓。

  python3 scripts/tools/spore-media-upload.py --slug <文章或孢子代號> 圖1.png 圖2.jpg [--dry-run]

- 傳上去就是公開的：只放內容已經點頭的圖。
- 檔名帶內容雜湊：同一張圖重傳是同一個網址，換了圖就是新網址，不會蓋掉已經發出去的貼文用的圖。
- 傳完從外面抓回來逐位元組比對，對不上就回傳 1。
- 登入沿用 cf CLI（cf auth whoami），這支腳本不碰權杖。
"""

import argparse
import hashlib
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BUCKET = "taiwanmd-media"
BASE = "https://media.taiwan.md"
MAX_BYTES = 8 * 1024 * 1024  # Threads 與 IG 的上限


def sniff(data):
    """看檔頭認格式，不信副檔名。"""
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return "png", "image/png"
    if data[:3] == b"\xff\xd8\xff":
        return "jpg", "image/jpeg"
    return None, None


def object_key(slug, data):
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,80}", slug):
        raise ValueError("--slug 只能用小寫英數與連字號，網址裡不放中文（Threads 會斷開）")
    ext, _ = sniff(data)
    if not ext:
        raise ValueError("只收 PNG 或 JPEG")
    if len(data) > MAX_BYTES:
        raise ValueError(f"{len(data) / 1048576:.1f} MB，超過 8 MB")
    return f"spores/{slug}/{hashlib.sha256(data).hexdigest()[:16]}.{ext}"


def fetch(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (spore-media-upload)"})
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code in (403, 404):
            return None
        raise


def upload(path, slug, dry_run=False):
    data = Path(path).read_bytes()
    key = object_key(slug, data)
    url = f"{BASE}/{key}"
    if dry_run:
        return url, "只試算"
    # 傳之前不能碰正式網址：邊緣會把 404 快取幾分鐘，傳完 Meta 還是抓不到。先問時加亂數查詢字串。
    if fetch(f"{url}?probe={time.time_ns()}") == data:
        return url, "已經在上面"
    subprocess.run(
        ["cf", "r2", "objects", "put", key, "--bucket-name", BUCKET,
         "--content-type", sniff(data)[1], "--file", str(path)],
        check=True, stdout=subprocess.DEVNULL)
    for _ in range(5):
        if fetch(url) == data:
            return url, "已上傳並核對"
        time.sleep(3)
    raise RuntimeError(f"傳了但從外面抓回來對不上：{url}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--slug", required=True)
    p.add_argument("--dry-run", action="store_true")
    p.add_argument("files", nargs="+")
    a = p.parse_args()
    for f in a.files:
        try:
            url, note = upload(f, a.slug, a.dry_run)
        except (ValueError, RuntimeError, OSError, subprocess.CalledProcessError) as e:
            print(f"✗ {f}：{e}", file=sys.stderr)
            return 1
        print(f"{url}\t{note}\t{f}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
