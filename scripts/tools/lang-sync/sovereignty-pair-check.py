#!/usr/bin/env python3
"""sovereignty-pair-check.py — 「原文出現甲、譯文不該出現乙」的成對檢查（只報告，不擋、不修）。

issue #2160 第 3 項。跟另外兩支的分工：
  sovereignty-lexicon-check.py  只看譯文有沒有某個字串，語境判不了，假陽性接近全部
  sovereignty-drift-check.py    比新舊兩版譯文的次數，只抓得到「重翻之後變了」
  這支                          條件綁在中文原文的同一章上，第一次翻就翻錯也量得到

規則只收真的出過錯的幾組（#2150、#2157、#2159）。乙的各語言寫法沿用 sovereignty-drift-check.py
的 GROUPS，不另抄一份。標題與摘要自成一格，正文按章對齊後逐章比；腳註定義與網址不算。

報出來的是「要人讀」。中文用別的字講同一件事、或引述對方說法時會誤報。

用法：
  python3 scripts/tools/lang-sync/sovereignty-pair-check.py knowledge/fr/Art/golden-horse-awards.md
  python3 scripts/tools/lang-sync/sovereignty-pair-check.py --all [--lang fr]
  exit 0 = 量完（有沒有候選都是 0，這支不擋路）；exit 2 = 沒有東西可量
"""
from __future__ import annotations

import argparse
import re
import sys
from importlib import import_module
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import chapter_align as ca  # noqa: E402
from chapter_locks import body_lines  # noqa: E402
from langs import ALL_TRANSLATION_LANGS  # noqa: E402

_drift = import_module("sovereignty-drift-check")
FORMS = {name: tr_re for name, (_zh, tr_re) in _drift.GROUPS.items()}
SPORT = r"中華[台臺]北|中華奧|中華(?:代表)?隊|Chinese Taipei"
OWNED = r"中國[台臺]灣|[台臺]灣省|福建[台臺]灣|中國(?:的)?一部[分份]|中國的一省|Taiwan, (?:Province of )?China"
# (名稱, 原文這一章有甲, 這些詞也在就不算, 譯文不該出現的乙, 只看這些語言)
RULES = [
    ("中國台灣→中華台北", re.compile(r"中國[台臺]灣"), re.compile(SPORT), FORMS["中華台北"], None),
    ("中華台北→台灣屬中國", re.compile(r"中華[台臺]北"), re.compile(OWNED), FORMS["台灣屬中國"], None),
    ("統一→再統一", re.compile(r"統一"), re.compile(r"再統一|重新統一|[兩東西]德|德國|南北韓|朝鮮半島|越南"),
     FORMS["再統一"], None),
    ("國共→中台", re.compile(r"國共"), re.compile(r"兩岸|[中台臺][中台臺]關係"),
     re.compile(r"中台|Volksrepublik und Taiwan"), {"ja", "de"}),
]
# 整篇中文都沒提過中華台北，譯文卻冒出來（「基北」→ Китайский Тайбэй、「台東」→ Taipé Chinesa）
ABSENT = ("原文沒有中華台北", re.compile(SPORT + r"|奧運|奧會|亞運|世大運|國際賽"), FORMS["中華台北"])
FM_FIELD = re.compile(r"^(?:title|description|imageAlt):.*(?:\n[ \t]+\S.*)*", re.M)
FROM_RE = _drift.FROM_RE


def _fm(text: str) -> str:
    end = text.find("\n---", 3)
    return "\n".join(FM_FIELD.findall(text[:end])) if end > 0 else ""


def compare(zh: str, tr: str, lang: str) -> list[str]:
    """回傳候選說明；兩個參數都是全文。"""
    rules = [r for r in RULES if (r[4] is None or lang in r[4]) and r[1].search(zh) and r[3].search(tr)]
    absent = not ABSENT[1].search(zh) and ABSENT[2].search(tr)
    if not rules and not absent:
        return []          # 絕大多數檔案停在這裡，不必對齊
    zc, tc = ca.split(body_lines(zh)), ca.split(body_lines(tr))
    units = [("標題與摘要", _fm(zh), _fm(tr))]
    for zi, ti in ca.align(zc, tc):
        if ti:
            # 整章多出來的譯文沒有對應的中文，掛在整篇上比
            z = "\n".join(zc[i].prose for i in zi) or zh
            name = next((zc[i].heading[3:].strip() for i in zi if zc[i].heading), "開頭")
            units.append((name, z, "\n".join(tc[j].prose for j in ti)))
    out = []
    for name, z, t in units:
        z, t = _drift.URL_RE.sub(" ", z), _drift.URL_RE.sub(" ", t)
        for label, has, unless, bad, _langs in rules:
            if has.search(z) and not unless.search(z) and (hits := sorted({m.group(0) for m in bad.finditer(t)})):
                out.append(f"{label}｜{name}：{'、'.join(hits[:3])}")
        if absent and (hits := sorted({m.group(0) for m in ABSENT[2].finditer(t)})):
            out.append(f"{ABSENT[0]}｜{name}：{'、'.join(hits[:3])}")
    return out


def check_file(path: Path) -> list[str] | None:
    """None = 沒量到（缺 translatedFrom 或中文檔不在）。"""
    tr = path.read_text(encoding="utf-8", errors="replace")
    m = FROM_RE.search(tr)
    zh = REPO / "knowledge" / m.group(2).strip() if m else None
    if zh is None or not zh.is_file():
        return None
    lang = path.resolve().relative_to(REPO / "knowledge").parts[0]
    return compare(zh.read_text(encoding="utf-8"), tr, lang)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("paths", nargs="*", type=Path)
    ap.add_argument("--all", action="store_true", help="掃全庫譯文")
    ap.add_argument("--lang", choices=list(ALL_TRANSLATION_LANGS), help="搭配 --all，只掃一個語言")
    args = ap.parse_args()
    paths = list(args.paths)
    if args.all:
        for lang in [args.lang] if args.lang else ALL_TRANSLATION_LANGS:
            paths += sorted(p for p in (REPO / "knowledge" / lang).glob("*/*.md") if not p.name.startswith("_"))
    measured = hits = 0
    for p in paths:
        notes = check_file(p) if p.is_file() else None
        if notes is None:
            if not args.all:
                print(f"⚠️ {p} 沒有量到（檔案不在，或缺 translatedFrom）", file=sys.stderr)
            continue
        measured += 1
        if notes:
            hits += 1
            print(f"🔎 {p.resolve().relative_to(REPO)}")
            for n in notes:
                print(f"     {n}")
    print(f"\n量了 {measured} 份譯文，{hits} 份要人讀；{len(paths) - measured} 份沒有量到")
    return 0 if measured else 2


if __name__ == "__main__":
    sys.exit(main())
