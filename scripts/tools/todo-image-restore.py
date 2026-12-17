#!/usr/bin/env python3
"""todo-image-restore.py — 把投稿文裡「先註解掉、等維護者上傳」的 Commons 圖收進站內並解除註解。

投稿者（idlccp1984 系列）常把圖片寫成：
  frontmatter  # TODO … / # image: '/article-images/x/y.webp' / # imageCredit / # imageLicense / # imageSource
  正文        <!-- ![alt](/article-images/x/y.webp) -->            （單行）
              <!-- TODO 圖片上傳到 … 後，移除本註釋的頭尾即可恢復圖片
              ![alt](/article-images/x/y.webp)
              *圖說* -->                                            （多行）
  §圖片來源   - 說明：作者，授權，[檔案頁](https://commons.wikimedia.org/wiki/File:…)（可附「站內路徑 `/article-images/…`」）

image-health 把註解裡的路徑也當成要存在的檔，所以這種文章一律 hard。2026-12-13 那班照 P1 逐篇手做
（pr-2337…2342 的 heal commit）；本工具把同一件事做成機械步驟：

  1. 路徑 ↔ Commons 檔名對應：§圖片來源 明寫的站內路徑 > frontmatter imageSource 對封面 > 其餘依出現順序
     一對一配（數量對不上就不猜，整篇列 unmapped）
  2. 授權與作者以 Commons API extmetadata 為準（同 cover-ingest.py 的允收清單：CC BY／BY-SA／CC0／
     Public domain／OGDL-Taiwan-1.0），不收的那張連同圖說一起拿掉，不保留壞掉的註解
  3. 下載標準寬度縮圖（cover-ingest.download_url，避開原檔 429），交給 image-ingest.mjs 轉檔
  4. 解除註解；封面比例超出 0.75–2.5 時不當封面（正文仍放）
  5. frontmatter 補 curation: incubating、featured: false（投稿新文預設）

預設 dry-run；--apply 才下載、改檔。不動腳註、不動散文。
用法：python3 scripts/tools/todo-image-restore.py knowledge/History/凱達格蘭.md … [--apply] [--sleep 6]
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import re
import subprocess
import sys
import tempfile
import time
import urllib.parse
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
_spec = importlib.util.spec_from_file_location("cover_ingest", REPO / "scripts/tools/cover-ingest.py")
_ci = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_ci)

RE_PATH = re.compile(r"/article-images/[A-Za-z0-9_\-/]+\.(?:webp|jpe?g|png)")
RE_FILE = re.compile(r"commons\.wikimedia\.org/wiki/File:(.+?\.(?:jpe?g|png|tiff?|gif|webp|svg))", re.I)
RE_COMMENT = re.compile(r"<!--(.*?)-->", re.S)
FM_KEYS = ("image", "imageCredit", "imageLicense", "imageSource", "imageAlt")


def split_fm(text: str) -> tuple[str, str]:
    end = text.find("\n---", 3)
    return text[: end + 4], text[end + 4 :]


def commons_name(raw: str) -> str:
    return urllib.parse.unquote(raw).replace("_", " ")


def source_lines(body: str) -> list[tuple[str, str | None]]:
    """§圖片來源 每一行 → (Commons 檔名, 明寫的站內路徑或 None)。"""
    m = re.search(r"\n## (?:圖片來源|Image sources)\n(.*?)(?=\n## |\Z)", body, re.S)
    out = []
    if not m:
        return out
    for line in m.group(1).splitlines():
        f = RE_FILE.search(line)
        if f:
            p = RE_PATH.search(line)
            out.append((commons_name(f.group(1)), p.group(0) if p else None))
    return out


def plan(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    fm, body = split_fm(text)
    hero = re.search(r"(?m)^# image:\s*'([^']+)'", fm)
    hero_src = re.search(r"(?m)^# imageSource:\s*'([^']+)'", fm)
    body_paths: list[str] = []
    for m in RE_COMMENT.finditer(body):
        for p in RE_PATH.findall(m.group(1)):
            if p not in body_paths:
                body_paths.append(p)
    want = list(body_paths)
    if hero and hero.group(1) not in want:
        want.insert(0, hero.group(1))
    srcs = source_lines(body)
    mapping: dict[str, str] = {}
    used = set()
    for i, (fn, p) in enumerate(srcs):
        if p and p in want and p not in mapping:
            mapping[p] = fn
            used.add(i)
    if hero and hero_src and hero.group(1) not in mapping:
        f = RE_FILE.search(hero_src.group(1))
        if f:
            mapping[hero.group(1)] = commons_name(f.group(1))
            for i, (fn, _) in enumerate(srcs):
                if fn == mapping[hero.group(1)]:
                    used.add(i)
    rest_p = [p for p in want if p not in mapping]
    rest_s = [fn for i, (fn, _) in enumerate(srcs) if i not in used]
    unmapped: list[str] = []
    if len(rest_p) == len(rest_s):
        mapping.update(zip(rest_p, rest_s))
    else:
        unmapped = rest_p
    return {"path": str(path), "hero": hero.group(1) if hero else None, "want": want,
            "mapping": mapping, "unmapped": unmapped}


def uncomment(text: str, ok: set[str], drop: set[str], hero_ok: bool) -> str:
    fm, body = split_fm(text)
    lines = fm.splitlines(keepends=True)
    out = []
    for ln in lines:
        if re.match(r"#\s*TODO", ln):
            continue
        m = re.match(r"# (%s):" % "|".join(FM_KEYS), ln)
        if m:
            if hero_ok:
                out.append(ln[2:])
            continue
        out.append(ln)
    fm = "".join(out)
    if not re.search(r"(?m)^curation:", fm):
        fm = fm.replace("\nlastHumanReview:", "\ncuration: incubating\nlastHumanReview:", 1) \
            if "\nlastHumanReview:" in fm else fm[:-4] + "curation: incubating\n---"
    fm = re.sub(r"(?m)^featured:\s*true\s*$", "featured: false", fm)

    def repl(m: re.Match) -> str:
        blk = m.group(1)
        ps = RE_PATH.findall(blk)
        if not ps:
            return m.group(0)
        if all(p in ok for p in ps):
            inner = "\n".join(l for l in blk.strip("\n").splitlines() if "TODO" not in l)
            return inner.strip()
        if all(p in drop for p in ps):
            return "\x00DROP\x00"
        return m.group(0)

    body = RE_COMMENT.sub(repl, body)
    # 拿掉的圖：連同緊接在後的圖說（*…* 或 _…_）一起拿掉，§圖片來源 對應那行也拿掉
    body = re.sub(r"\x00DROP\x00\n*(?:[*_][^\n]*[*_]\n)?", "", body)
    for p in drop:
        body = re.sub(r"(?m)^- [^\n]*%s[^\n]*\n" % re.escape(p), "", body)
    return fm + body


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--sleep", type=float, default=6.0)
    ap.add_argument("--report", help="寫 JSON 結果")
    args = ap.parse_args()

    plans = [plan(Path(f)) for f in args.files]
    names = sorted({fn for pl in plans for fn in pl["mapping"].values()})
    info = _ci.commons_info(names) if names else {}
    report = []
    for pl in plans:
        ok, drop, notes = set(), set(), []
        hero_ok = bool(pl["hero"])
        for p in pl["unmapped"]:
            if (REPO / "public" / p.lstrip("/")).exists():  # 檔已在站內（前一班收過）就不需要對應
                ok.add(p)
            else:
                drop.add(p)
                notes.append(f"unmapped {p}")
        for p, fn in pl["mapping"].items():
            local = REPO / "public" / p.lstrip("/")
            meta = info.get(fn) or info.get(fn.replace(" ", "_"))
            if local.exists():
                ok.add(p)
                continue
            if not meta:
                drop.add(p); notes.append(f"commons 查無 {fn}"); continue
            if not _ci.license_ok(meta.get("license", "")):
                drop.add(p); notes.append(f"授權不收 {meta.get('license')} {fn}"); continue
            if not args.apply:
                ok.add(p); continue
            w = int(meta.get("width") or 0)
            url = _ci.download_url(meta.get("url", ""), w)
            ext = p.rsplit(".", 1)[1].lower().replace("jpeg", "jpg")
            cat, name = p.split("/")[2], p.rsplit("/", 1)[1].rsplit(".", 1)[0]
            with tempfile.TemporaryDirectory() as td:
                dest = Path(td) / ("src." + (meta.get("url", "x.jpg").rsplit(".", 1)[-1].split("?")[0] or "jpg"))
                err = _ci.fetch_image(url, dest)
                if err:
                    drop.add(p); notes.append(f"下載失敗 {fn}: {err[:80]}"); continue
                r = subprocess.run(["node", "scripts/tools/image-ingest.mjs", "ingest", "--src", str(dest),
                                    "--cat", cat, "--name", name, "--format", ext, "--role", "inline"],
                                   cwd=REPO, capture_output=True, text=True)
            if local.exists():
                ok.add(p)
            else:
                drop.add(p); notes.append(f"轉檔失敗 {fn}: {(r.stdout + r.stderr)[-160:]}")
            time.sleep(args.sleep)
        if pl["hero"]:
            fn = pl["mapping"].get(pl["hero"])
            meta = info.get(fn or "") or {}
            w, h = int(meta.get("width") or 0), int(meta.get("height") or 0)
            if pl["hero"] in drop or not fn:
                hero_ok = False
            elif w and h and not (_ci.ASPECT_MIN <= w / h <= _ci.ASPECT_MAX):
                hero_ok = False; notes.append(f"封面比例 {w/h:.2f} 超出，不當封面")
        if args.apply:
            path = Path(pl["path"])
            path.write_text(uncomment(path.read_text(encoding="utf-8"), ok, drop, hero_ok), encoding="utf-8")
        report.append({"file": pl["path"], "ok": sorted(ok), "drop": sorted(drop), "hero": hero_ok, "notes": notes})
        mark = "✅" if not drop else "⚠️"
        print(f"{mark} {pl['path']}: 收 {len(ok)}、拿掉 {len(drop)}{'；' + '；'.join(notes) if notes else ''}", flush=True)
    if args.report:
        Path(args.report).write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
