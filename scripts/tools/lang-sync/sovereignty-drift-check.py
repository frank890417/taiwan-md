#!/usr/bin/env python3
"""sovereignty-drift-check.py — 重翻之後，譯文裡的主權用詞有沒有被換掉（只報告，不擋、不修）。

為什麼要這支（issue #2160，OBSERVER-QUEUE #136 選項 A 的「只報告」那半）：
2026-12-04 法文〈金馬獎〉整篇重翻，中文沒動到的「中國台灣」從 « Taïwan chinois » 變成
« Taipei chinois »。`retranslation-drift-check.py` 只比數字與拉丁專名，而且那篇舊譯文少一章，
按章對齊會直接報「結構變了」；`sovereignty-lexicon-check.py` 是絕對比對，語境判不了。
這支只問差值：某個主權寫法在新譯文裡變多了，中文對應的詞有沒有跟著變多？沒有就列出來。
先量全文；原文未改且譯文二級標題穩定時，另找跨節抵銷的候選。

三組寫法，各自綁中文原文的詞：
  中華台北   ← 中華台北／中華臺北／中華奧會
  再統一     ← 統一／併吞（中文寫「統一」，譯文卻從「統一」變成「重新統一」）
  台灣屬中國 ← 中國台灣／中國臺灣／台灣省／中國的一部分 等

已知限制：同節內增減仍會抵銷；段落搬家也可能列為候選；中文同時增減同一個詞時會少報。
報出來的是「要人讀」，不是錯誤判定。

用法：
  python3 scripts/tools/lang-sync/sovereignty-drift-check.py --since '7 days ago'
  python3 scripts/tools/lang-sync/sovereignty-drift-check.py --commit dfa988cf3 --show-skipped
  exit 0 = 量完（有沒有候選都是 0，這支不擋路）；exit 2 = 沒有東西可量或 git 讀取失敗
"""
from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from langs import ALL_TRANSLATION_LANGS  # noqa: E402

I = re.I
# 「據點包括台灣、中國、印度」譯成 "Taiwan, China, India" 是列舉，不是「中國台灣」。
# 2026-12-22 首跑 26 份候選有 6 份是緯創這種據點清單。
# 代價：真的寫成「Taiwan, China, …」（後面又接逗號）會漏掉。
NOT_LIST = r"(?!\s*(?:,|and\b|y\b|e\b|dan\b|và\b|und\b|continental|daratan|Festland|đại lục|\())"
GROUPS: dict[str, tuple[re.Pattern, re.Pattern]] = {
    "中華台北": (
        re.compile(r"中華[台臺]北|中華奧"),
        re.compile(
            r"Chinese Taipei|Taipei Chinese(?! Orch| Pen)|Taipei chinois|Taip[eé]i chino|Taip[eé]i? Chinesa|China Taip[eé]i"
            r"|Китайск\w* Тайб\w*|Chinesisch\w* Taipeh|Đài Bắc Trung Hoa|チャイニーズ・?タイペイ"
            r"|(?:중화|차이니스) ?타이베이|تايبيه الصينية|चीनी ताइपे|Taipei Tionghoa|Tionghoa Taipei", I),
    ),
    "再統一": (
        re.compile(r"統一|併吞"),
        re.compile(
            r"reunifi\w*|réunifi\w*|Wiedervereinig\w*|воссоедин\w*|tái thống nhất|再統一|재통일"
            r"|إعادة (?:ال)?توحيد|पुनर्मिलन|पुनर्एकीकरण|पुनःएकीकरण", I),
    ),
    "台灣屬中國": (
        re.compile(r"中國[台臺]灣|[台臺]灣省|福建[台臺]灣|中國(?:的)?一部[分份]|中國的一省"),
        re.compile(
            r"Taiwan, (?:Province of )?China" + NOT_LIST + r"|Taiwán, (?:provincia de )?China" + NOT_LIST + r"|Chinese Taiwan|China's Taiwan"
            r"|Taïwan,? (?:province de )?Chine|Taïwan chinois|Taiwan, (?:província da China|provinsi)|Taiwan, Tiongkok" + NOT_LIST
            + r"|Đài Loan(?:,| \() ?Trung Quốc" + NOT_LIST + r"|Trung Quốc Đài Loan|Тайвань,? Китай(?!ск)" + NOT_LIST + r"|китайск\w+ Тайван\w+"
            r"|chinesische\w* (?:Provinz )?Taiwan|Provinz Taiwan|provincia de Taiwán|província de Taiwan"
            r"|provinsi Taiwan|province de Taïwan|Taiwan Province|中国台湾|台湾省|중국 ?대만|대만성|타이완성"
            r"|تايوان،? الصين|مقاطعة تايوان|ताइवान, चीन|ताइवान प्रांत", I),
    ),
}
SHA_RE = re.compile(r"^sourceCommitSha:\s*['\"]?([0-9a-f]{6,40})", re.M)
FROM_RE = re.compile(r"^translatedFrom:\s*(['\"]?)(.+?)\1\s*$", re.M)
EMPTY_FROM_RE = re.compile(r"""translatedFrom:[ \t]*(?:""|''|~|null)?[ \t]*(?:#[^\r\n]*)?(?=\r?\n|$)""")
FN_DEF_RE = re.compile(r"^\[\^[^\]]+\]:.*$", re.M)
URL_RE = re.compile(r"https?://\S+|\]\([^)]*\)")


def body_of(text: str) -> str:
    """腳註定義與網址不算：來源標題本來就可能保留別人的用詞。"""
    return URL_RE.sub(" ", FN_DEF_RE.sub("", text))


def sections(text: str) -> dict[str, str]:
    """只在譯文內對齊。重複標題或不完整的程式碼區塊不猜位置。"""
    parts: dict[str, list[str]] = {"前言": []}
    current = "前言"
    fence = ""
    for line in text.splitlines():
        if fence:
            if re.fullmatch(r" {0,3}" + fence[0] + "{%d,}[ \t]*" % len(fence), line):
                fence = ""
        elif match := re.match(r"^ {0,3}(`{3,}|~{3,})", line):
            fence = match[1]
        elif re.match(r"^ {0,3}##[ \t]+\S", line):
            current = line.strip()
            if current in parts:
                return {}
            parts[current] = []
        parts[current].append(line)
    if fence or len(parts) == 1:
        return {}
    return {heading: "\n".join(lines) for heading, lines in parts.items()}


def compare(old: str, new: str, zh_old: str, zh_new: str) -> list[str]:
    """回傳候選說明；四個參數都是全文。"""
    o, n, zo, zn = map(body_of, (old, new, zh_old, zh_new))
    out = []
    before = sections(o) if zh_old == zh_new else {}
    after = sections(n) if before else {}
    aligned = bool(before) and list(before) == list(after)
    for name, (zh_re, tr_re) in GROUPS.items():
        a, b = len(tr_re.findall(o)), len(tr_re.findall(n))
        # 中文自己也會寫外文原名（「Taiwan, Province of China」），一起算進中文這邊
        za, zb = (len(zh_re.findall(z)) + len(tr_re.findall(z)) for z in (zo, zn))
        if b - a > max(0, zb - za):
            forms = sorted({m.group(0) for m in tr_re.finditer(n)})
            out.append(f"「{name}」類寫法 {a}→{b}，中文對應詞 {za}→{zb}：{'、'.join(forms[:4])}")
        elif aligned and a >= b > 0:
            # 全文沒有增加，仍可能從某節消失、在另一節出現。
            for heading, text in after.items():
                prev = len(tr_re.findall(before[heading]))
                hits = tr_re.findall(text)
                if len(hits) > prev:
                    out.append(
                        f"「{name}」類寫法 {heading[:80]!r} {prev}→{len(hits)}"
                        f"（全文 {a}→{b}，請核對是否移段）"
                    )
    return out


class Blobs:
    """一條長駐的 `git cat-file --batch`：一週幾千份檔案，逐檔開 git 會跑十幾分鐘。"""

    def __init__(self) -> None:
        self.cache: dict[str, str | None] = {}
        self.start()

    def start(self) -> None:
        # 不補抓：這個 repo 有些工作樹是 partial clone，譯文記的中文版本可能是 rebase 掉的 commit，
        # 遠端也沒有。補抓會讓整支 git 掛掉；讀不到就記成「沒有量」。
        self.p = subprocess.Popen(["git", "cat-file", "--batch"], cwd=REPO,
                                  env={**os.environ, "GIT_NO_LAZY_FETCH": "1"},
                                  stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)

    def get(self, rev: str, path: str) -> str | None:
        key = f"{rev}:{path}"
        if key not in self.cache:
            self.p.stdin.write((key + "\n").encode())
            self.p.stdin.flush()
            head = self.p.stdout.readline().decode().split()
            if not head:
                self.p.wait()
                self.start()
            if not head or head[-1] in ("missing", "ambiguous"):
                self.cache[key] = None
            else:
                self.cache[key] = self.p.stdout.read(int(head[-1])).decode("utf-8", "replace")
                self.p.stdout.read(1)
        return self.cache[key]


def changes(since: str | None, commits: list[str]) -> list[tuple[str, str]]:
    paths = [f"knowledge/{lang}" for lang in ALL_TRANSLATION_LANGS]
    base = ["git", "-c", "core.quotepath=off", "log", "--no-merges", "--diff-filter=M",
            "--name-only", "--format=\x01%H"]
    sel = [f"--since={since}"] if since else ["--no-walk", *commits]
    r = subprocess.run([*base, *sel, "--", *paths], cwd=REPO, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print(r.stderr.strip(), file=sys.stderr)
        sys.exit(2)
    out, sha = [], ""
    for line in r.stdout.splitlines():
        if line.startswith("\x01"):
            sha = line[1:]
        elif line.endswith(".md"):
            out.append((sha, line))
    return out


def read_versions(blobs: Blobs, sha: str, path: str) -> tuple[str, str, str, str] | str:
    """讀出比對用的四個版本，或回傳第一個使這筆無法比對的原因。"""
    old_rev = f"{sha}^"
    old, new = blobs.get(old_rev, path), blobs.get(sha, path)
    if not old:
        return f"讀不到舊譯文 {old_rev}:{path}" if old is None else f"舊譯文為空 {old_rev}:{path}"
    if not new:
        return f"讀不到新譯文 {sha}:{path}" if new is None else f"新譯文為空 {sha}:{path}"

    src = FROM_RE.search(new)
    s_old, s_new = SHA_RE.search(old), SHA_RE.search(new)
    if not src:
        return "新譯文缺 translatedFrom"
    if not s_old:
        return "舊譯文缺 sourceCommitSha 或格式無法辨識"
    if not s_new:
        return "新譯文缺 sourceCommitSha 或格式無法辨識"

    zh = f"knowledge/{src.group(2)}"
    old_src, new_src = s_old.group(1), s_new.group(1)
    zh_old, zh_new = blobs.get(old_src, zh), blobs.get(new_src, zh)
    # FROM_RE can cross an empty field into the next line. Keep the existing
    # lookup, but explain the field when the comparison already has to skip.
    if (zh_old is None or zh_new is None) and EMPTY_FROM_RE.match(new, src.start()):
        return "新譯文的 translatedFrom 為空"
    if zh_old is None:
        return f"讀不到舊中文母稿 {old_src}:{zh}"
    if zh_new is None:
        return f"讀不到新中文母稿 {new_src}:{zh}"
    return old, new, zh_old, zh_new


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--since", help="回頭量這段時間落地的重翻，例如 '7 days ago'")
    g.add_argument("--commit", action="append", default=[], help="只量這個 commit（可重複）")
    ap.add_argument("--show-skipped", action="store_true", help="列出未能比對的譯文、提交與原因")
    args = ap.parse_args()
    todo = changes(args.since, args.commit)
    if not todo:
        print("這段範圍沒有被修改的譯文，什麼都沒量", file=sys.stderr)
        return 2
    blobs = Blobs()
    measured = skipped = hits = 0
    for sha, path in todo:
        versions = read_versions(blobs, sha, path)
        if isinstance(versions, str):
            skipped += 1
            if args.show_skipped:
                print(f"略過 {path} @ {sha[:10]}：{versions}")
            continue
        measured += 1
        notes = compare(*versions)
        if notes:
            hits += 1
            print(f"🔎 {path} @ {sha[:10]}")
            for note in notes:
                print(f"     {note}")
    print(f"\n量了 {measured} 份修改過的譯文，{hits} 份要人讀；{skipped} 份缺版本資訊或讀不到舊版，沒有量")
    return 0 if measured else 2


if __name__ == "__main__":
    sys.exit(main())
