#!/usr/bin/env python3
"""這台機器能把孢子發到哪一步。macOS 和 Linux 都能跑，只檢查、不發文、不連平台。

  python3 scripts/tools/spore-doctor.py

權杖只看「有沒有、權限對不對」，內容不讀出來也不印。
結束碼：0＝產圖和 Threads 發文需要的都齊；1＝有缺。Instagram、X 走雲端發佈器，不在這裡檢查。
"""

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CREDS = Path(os.environ.get("TWMD_CREDS_DIR", Path.home() / ".config/taiwan-md/credentials"))
MAC = sys.platform == "darwin"


def run(*cmd):
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, cwd=REPO, timeout=60)
        return r.returncode, r.stdout.strip()
    except (OSError, subprocess.TimeoutExpired):
        return 127, ""


def node():
    code, out = run("node", "--version")
    major = int(out.lstrip("v").split(".")[0]) if code == 0 else 0
    return major >= 22, out or "沒有 node", "裝 Node 22 以上"


def browser():
    code, out = run("node", "-e", "import('playwright').then(async p=>{const b=await p.chromium.launch();"
                    "console.log(b.version());await b.close()}).catch(()=>process.exit(1))")
    return code == 0, f"Chromium {out}" if code == 0 else "開不起來", \
        "npm ci，再 npx playwright install --with-deps chromium（Ubuntu 用 24.04，26.04 還不支援）"


def rare_glyphs():
    if MAC:
        return True, "macOS 內建", ""
    _, out = run("fc-list", ":charset=20bb7", "family")  # 𠮷：網路字型沒有，要靠系統字型
    return bool(out), "有" if out else "罕用字會變成方框", "sudo apt-get install -y fonts-noto-cjk fonts-noto-cjk-extra"


def token(service):
    f = CREDS / f"{service}.token"
    if f.is_file():
        if f.stat().st_mode & 0o077:
            return False, "別的帳號也讀得到", f"chmod 600 {f}"
        return True, "權杖檔", ""
    if MAC and run("security", "find-generic-password", "-s", service, "-a", "taiwandotmd")[0] == 0:
        return True, "鑰匙圈", ""
    return False, "沒有", "哲宇本人跑 setup（scripts/tools/threads-api/README.md〈Linux 與營運機〉）"


def media_upload():
    if not shutil.which("cf"):
        return False, "沒有 cf", "npm install -g cf"
    code, out = run("cf", "auth", "whoami")
    try:
        ok = code == 0 and json.loads(out).get("authenticated") is True
    except ValueError:
        ok = False
    return ok, "已登入" if ok else "沒登入", "哲宇本人登入或設 CLOUDFLARE_API_TOKEN（只給 R2 那個桶的寫入權限）"


CHECKS = [
    ("產圖", "Node", node),
    ("產圖", "Playwright 瀏覽器", browser),
    ("產圖", "罕用字字型", rare_glyphs),
    ("上傳圖", "圖床登入", media_upload),
    ("發 Threads", "發文權杖", lambda: token("taiwanmd-threads-publish")),
    ("收成", "讀取權杖", lambda: token("taiwanmd-threads-readonly")),
]


def main():
    missing = 0
    print(f"# 孢子發文檢查：{'macOS' if MAC else sys.platform}")
    for step, name, check in CHECKS:
        ok, note, fix = check()
        missing += not ok
        print(f"{'✓' if ok else '✗'} {step}｜{name}：{note}" + ("" if ok else f"\n    → {fix}"))
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
