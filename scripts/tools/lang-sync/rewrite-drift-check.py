#!/usr/bin/env python3
"""rewrite-drift-check.py — 中文整篇重寫之後，哪些譯文還停在重寫前（只量，不動譯文）。

status.py 看的是來源版本號，中文改一個字也算過期；這支看內容差多少，回答的是
「該整篇重譯，還是補幾段就好」。2026-12-25 第一份清單只數 `[文字](網址)`，漏掉腳註裡的
裸網址，把〈台灣綜藝〉en、〈紙風車劇團〉fr 這種好譯文標成舊的，照它派工會蓋掉好頁。
所以網址改用 verify-translation.py 的 extract_urls()，不另寫一份規則。

三個讀數（都對指定的 git 版本量，預設 origin/main，不看工作樹）：
  kept  中文腳註的不重複網址，譯文裡還有幾成
  h2    現在的中文小標，在譯文當初依據的那版中文（sourceCommitSha）裡就有的占幾成；
        那版查不到就是空白
  nums  中文正文的年份與三位以上數字，譯文正文裡還有幾成

分類：
  ok       kept 達 60%，不列入清單
  retrans  整篇重譯：kept 不到 60%，而且小標多數換過（h2 不到 50%）
  patch    補譯：kept 不到 60%，但小標多數還在。只補缺的段落與腳註，不可整篇覆蓋
  look     kept 不到 60%，但查不到譯文依據的那版中文：先打開看
nums 只供人參考，不進分類：〈台灣米其林與精緻餐飲〉整篇換過，年份卻有八成相同，拿它當反證會誤放。
by 欄是譯文最後由誰翻的（contributor_guard）；human＝投稿者的譯文，不可直接覆蓋。
中文腳註網址少於 5 個的不判（比例沒有意義），篇數另外印出來。

用法：
  python3 rewrite-drift-check.py [--ref origin/main] [--out 清單.tsv]
  python3 rewrite-drift-check.py --zh Society/當兵.md        # 單篇，連 ok 的也印
"""
from __future__ import annotations

import argparse
import collections
import importlib.util
import re
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
sys.path.insert(0, str(HERE))
from contributor_guard import translation_authorship  # noqa: E402
from langs import ALL_TRANSLATION_LANGS  # noqa: E402

_spec = importlib.util.spec_from_file_location("verify_translation", HERE / "verify-translation.py")
_vt = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_vt)
extract_urls = _vt.extract_urls

KEPT_MIN = 0.6
H2_MIN = 0.5
MIN_URLS = 5

FM_RE = re.compile(r"^---\n(.*?)\n---\n", re.S)
FN_DEF_RE = re.compile(r"^\[\^[^\]]+\]:.*(?:\n[ \t]+\S.*)*", re.M)
H2_RE = re.compile(r"^##\s+(.+?)\s*$", re.M)
NUM_RE = re.compile(r"(?<![\d.,])\d{3,}(?![\d,])")
DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩०१२३४५६७८९", "01234567890123456789")


def field(text: str, name: str) -> str:
    m = FM_RE.match(text)
    m = m and re.search(rf"^{name}:\s*['\"]?(.+?)['\"]?\s*$", m.group(1), re.M)
    return m.group(1) if m else ""


def footnote_urls(text: str) -> set[str]:
    return {u for d in FN_DEF_RE.findall(text) for u in extract_urls(d)}


def headings(text: str) -> list[str]:
    return H2_RE.findall(FM_RE.sub("", text, count=1))


def numbers(text: str) -> set[str]:
    body = FN_DEF_RE.sub("", FM_RE.sub("", text, count=1))
    body = re.sub(r"https?://\S+|\]\([^)]*\)", " ", body).translate(DIGITS)
    return set(NUM_RE.findall(body))


def share(want, have) -> float | None:
    want = list(want)
    return sum(x in have for x in want) / len(want) if want else None


def classify(kept: float, h2: float | None) -> str:
    if kept >= KEPT_MIN:
        return "ok"
    if h2 is None:
        return "look"
    return "patch" if h2 >= H2_MIN else "retrans"


def measure(zh: str, tr: str, base_zh: str | None) -> dict:
    zu, tu = footnote_urls(zh), footnote_urls(tr)
    kept = share(zu, tu) or 0.0
    h2 = share(headings(zh), set(headings(base_zh))) if base_zh else None
    nums = share(numbers(zh), numbers(tr))
    return {"zh_urls": len(zu), "shared": len(zu & tu), "kept": kept, "h2": h2, "nums": nums,
            "zh_h2": len(headings(zh)), "tr_h2": len(headings(tr)), "verdict": classify(kept, h2)}


class Blobs:
    """一個 `git cat-file --batch` 行程讀完全部檔案。"""

    def __init__(self):
        self.p = subprocess.Popen(["git", "cat-file", "--batch"], cwd=REPO,
                                  stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        self.cache: dict[str, str | None] = {}

    def get(self, rev: str, path: str) -> str | None:
        key = f"{rev}:{path}"
        if key not in self.cache:
            self.p.stdin.write((key + "\n").encode())
            self.p.stdin.flush()
            head = self.p.stdout.readline().split()
            if len(head) == 3 and head[1] == b"blob":
                self.cache[key] = self.p.stdout.read(int(head[2])).decode("utf-8", "replace")
                self.p.stdout.read(1)
            else:
                self.cache[key] = None
        return self.cache[key]


def scan(job):
    ref, paths, only = job
    blobs, rows, few = Blobs(), [], set()
    for p in paths:
        _, lang, _, name = p.split("/")
        if not name.endswith(".md") or name.startswith("_"):
            continue
        tr = blobs.get(ref, p)
        zh_rel = field(tr, "translatedFrom")
        if not zh_rel or (only and zh_rel not in only):
            continue
        zh = blobs.get(ref, "knowledge/" + zh_rel)
        if zh is None:
            continue
        sha = field(tr, "sourceCommitSha")
        base = blobs.get(sha, "knowledge/" + zh_rel) if re.fullmatch(r"[0-9a-f]{6,40}", sha) else None
        m = measure(zh, tr, base)
        if m["zh_urls"] < MIN_URLS:
            few.add(zh_rel)
        else:
            rows.append((zh_rel, lang, p, m))
    return rows, few


def author(path: str) -> str:
    who = translation_authorship(REPO, path)
    return "?" if who is None else "machine" if who.machine else "human"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--ref", default="origin/main")
    ap.add_argument("--zh", action="append", help="只量這篇（相對 knowledge/），連 ok 也印")
    ap.add_argument("--out", help="把不是 ok 的列寫成 TSV")
    a = ap.parse_args()

    ref = subprocess.run(["git", "rev-parse", "--verify", a.ref + "^{commit}"], cwd=REPO,
                         capture_output=True, text=True, check=True).stdout.strip()
    paths = subprocess.run(["git", "-c", "core.quotepath=false", "ls-tree", "-r", "--name-only", ref, "knowledge/"],
                           cwd=REPO, capture_output=True, text=True, check=True).stdout.splitlines()
    paths = [p for p in paths if p.count("/") == 3 and p.split("/")[1] in ALL_TRANSLATION_LANGS]
    rows, few = [], set()
    with ProcessPoolExecutor(max_workers=4) as ex:      # 一語一份；4 個行程約 15 秒，不佔滿機器
        for got, skipped in ex.map(scan, [(ref, [p for p in paths if p.split("/")[1] == g], a.zh) for g in ALL_TRANSLATION_LANGS]):
            rows += got
            few |= skipped
    listed = [r for r in rows if a.zh or r[3]["verdict"] != "ok"]
    with ThreadPoolExecutor(max_workers=6) as ex:
        for r, by in zip(listed, ex.map(lambda r: author(r[2]), listed)):
            r[3]["by"] = by

    pct = lambda v: "" if v is None else f"{v * 100:.0f}"  # noqa: E731
    cols = "verdict zh_path lang translation_path zh_urls shared kept_pct h2_pct nums_pct zh_h2 tr_h2 by".split()
    fmt = lambda r: "\t".join(map(str, (r[3]["verdict"], r[0], r[1], r[2], r[3]["zh_urls"], r[3]["shared"],  # noqa: E731
                                        pct(r[3]["kept"]), pct(r[3]["h2"]), pct(r[3]["nums"]), r[3]["zh_h2"], r[3]["tr_h2"], r[3]["by"])))
    rows.sort(key=lambda r: (r[0], ALL_TRANSLATION_LANGS.index(r[1])))
    if a.zh:
        print("\t".join(cols))
        print("\n".join(map(fmt, rows)))
    if a.out:
        Path(a.out).write_text("\n".join(["\t".join(cols), *(fmt(r) for r in rows if r[3]["verdict"] != "ok")]) + "\n",
                               encoding="utf-8")
    n = collections.Counter(r[3]["verdict"] for r in rows)
    arts = collections.defaultdict(set)
    for r in rows:
        arts[r[3]["verdict"]].add(r[0])
    print(f"量的版本 {ref[:10]}；共 {len(rows)} 頁", file=sys.stderr)
    for v in ("retrans", "patch", "look", "ok"):
        print(f"{v}\t{n[v]} 頁\t{len(arts[v])} 篇", file=sys.stderr)
    print(f"中文腳註網址少於 {MIN_URLS} 個，不判：{len(few)} 篇", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
