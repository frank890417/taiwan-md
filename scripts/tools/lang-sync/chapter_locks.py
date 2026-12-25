#!/usr/bin/env python3
"""chapter_locks.py — 不過期的章節鎖：人工改對的譯文章節，重翻時原樣保留（issue #2160 第 4 項）。

`config/babel-hold.tsv` 凍結的是整篇、有起訖時間；這裡鎖的是一篇譯文裡的一章，不會過期。
清單在 `config/babel-locks.tsv`，每列：
    <lang>\\t<zh_path>\\t<中文章節標題，開頭那段寫 (intro)>\\t<中文章雜湊>\\t<譯文章雜湊>\\t<出處>
雜湊只算內文，不含腳註定義。

什麼時候生效：中文那一章跟鎖定當時一字不差。中文改了，舊譯文就不再是它的譯文，繼續保留等於
把過期內容標成最新，所以那一章照常重翻，並印一行 ⚠️ 要人回頭看。
譯文那一章後來又被人改過（雜湊不同）時，鎖的是現在的版本，不是把人改的蓋回去。

三條重翻路徑：章節補丁（章數相同、章數不同）與 babel-dispatch.py 的整篇重翻。整篇重翻後找不到
那一章的位置時，dispatcher 不收那份產出、保留原譯文。委派給 agent 的批次不經過 dispatcher，
交件後跑 `check`。

用法：
  python3 scripts/tools/lang-sync/chapter_locks.py add --lang fr --zh Art/金馬獎.md \\
      --heading '台上的兩段話，和隔年空出來的座位' --note 'issue #2159'
  python3 scripts/tools/lang-sync/chapter_locks.py check      # exit 1 = 有鎖住的章跟鎖定時不同
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
import chapter_align as ca  # noqa: E402

LOCK_FILE = REPO / "config" / "babel-locks.tsv"
INTRO = "(intro)"


def digest(text: str) -> str:
    return hashlib.sha256(text.strip().encode("utf-8")).hexdigest()[:16]


def body_lines(text: str) -> list[str]:
    lines = text.splitlines()
    if lines and lines[0].strip() == "---" and "---" in (l.strip() for l in lines[1:]):
        end = next(i for i, l in enumerate(lines[1:], 1) if l.strip() == "---")
        return lines[end + 1:]
    return lines


def title(c: ca.Chapter) -> str:
    return c.heading[3:].strip() if c.heading else INTRO


def rows(warn=lambda m: print(m, file=sys.stderr)) -> list[dict]:
    if not LOCK_FILE.exists():
        return []
    out = []
    for n, line in enumerate(LOCK_FILE.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split("\t")]
        if len(parts) < 5 or not all(parts[:5]):
            warn(f"⚠️ {LOCK_FILE.name}:{n} 格式不對，這一列沒有生效：{line!r}")
            continue
        out.append(dict(zip(("lang", "zh", "heading", "zh_sha", "tr_sha"), parts), note=" ".join(parts[5:])))
    return out


def resolve(zh_path: str, lang: str, zh_lines: list[str], tr_lines: list[str],
            warn=lambda m: print(m, file=sys.stderr)) -> dict[int, str]:
    """回 {現行中文章號: 要保留的譯文內文}。沒有鎖就回空，不做任何計算。"""
    mine = [r for r in rows(warn) if r["lang"] == lang and r["zh"] == zh_path]
    if not mine:
        return {}
    zh, tr = ca.split(zh_lines), ca.split(tr_lines)
    out, aligned = {}, None
    for r in mine:
        where = f"🔒 {lang}:{zh_path}「{r['heading']}」"
        idx = [i for i, c in enumerate(zh) if digest(c.prose) == r["zh_sha"]]
        if len(idx) != 1:
            warn(f"⚠️ {where}：中文這一章改過了，鎖不適用，會照常重翻，請人回頭看")
            continue
        hit = [c.prose for c in tr if digest(c.prose) == r["tr_sha"]]
        if not hit:
            aligned = aligned or ca.plan(zh_lines, zh_lines, tr_lines)
            item = aligned.items[idx[0]] if aligned else None
            if not item or item.action != "keep":
                warn(f"⚠️ {where}：現行譯文裡找不到這一章，鎖沒有生效")
                continue
            hit = [item.prose]
        out[idx[0]] = hit[0]
    return out


def apply(zh_path: str, lang: str, zh_text: str, old_text: str, new_text: str,
          warn=lambda m: print(m, file=sys.stderr)) -> tuple[str, int, str | None]:
    """把鎖住的章放回整篇重翻的產出。回 (新全文, 放回幾章, 問題)；有問題就不該收這份產出。"""
    zh_lines, new_lines = body_lines(zh_text), body_lines(new_text)
    keep = resolve(zh_path, lang, zh_lines, body_lines(old_text), warn)
    if not keep:
        return new_text, 0, None
    zh, new = ca.split(zh_lines), ca.split(new_lines)
    place = {z[0]: t[0] for z, t in ca.align(zh, new) if len(z) == len(t) == 1}
    chunks = [c.lines for c in new]
    for i, prose in keep.items():
        j = place.get(i)
        if j is None or bool(new[j].heading) != bool(zh[i].heading):
            return new_text, 0, f"鎖住的章「{title(zh[i])}」在新譯文裡找不到位置"
        lines = ["", *prose.split("\n"), ""] if not zh[i].heading else [*prose.split("\n"), ""]
        for d in new[j].defs.values():
            lines += [d, ""]
        chunks[j] = lines
    head = new_text.splitlines()[:len(new_text.splitlines()) - len(new_lines)]
    text = "\n".join(head + [l for c in chunks for l in c]).rstrip() + "\n"
    return text, len(keep), None


def _translation(zh: str, lang: str) -> Path | None:
    table = json.loads((REPO / "knowledge" / "_translations.json").read_text(encoding="utf-8"))
    return next((REPO / "knowledge" / k for k, v in table.items() if v == zh and k.startswith(f"{lang}/")), None)


def add(lang: str, zh_path: str, heading: str, note: str) -> int:
    path = _translation(zh_path, lang)
    if not path or not path.exists():
        print(f"❌ {zh_path} 沒有 {lang} 譯文", file=sys.stderr)
        return 2
    zh_lines = body_lines((REPO / "knowledge" / zh_path).read_text(encoding="utf-8"))
    plan = ca.plan(zh_lines, zh_lines, body_lines(path.read_text(encoding="utf-8")))
    idx = [i for i, c in enumerate(ca.split(zh_lines)) if title(c) == heading.lstrip("# ").strip()]
    if len(idx) != 1 or plan is None or plan.items[idx[0]].action != "keep":
        print(f"❌ 鎖不了「{heading}」：中文符合的標題有 {len(idx)} 個，或譯文那一章對不起來", file=sys.stderr)
        return 2
    if any((r["lang"], r["zh"], r["heading"]) == (lang, zh_path, title(plan.zh_new[idx[0]])) for r in rows()):
        print("❌ 已經有這一章的鎖；要改鎖定的版本請先刪掉舊的那一列", file=sys.stderr)
        return 2
    row = [lang, zh_path, title(plan.zh_new[idx[0]]), digest(plan.zh_new[idx[0]].prose),
           digest(plan.items[idx[0]].prose), note.replace("\t", " ")]
    with LOCK_FILE.open("a", encoding="utf-8") as f:
        f.write("\t".join(row) + "\n")
    print(f"🔒 {path.relative_to(REPO)}「{row[2]}」")
    return 0


def check() -> int:
    bad, total = 0, 0
    for r in rows():
        total += 1
        path = _translation(r["zh"], r["lang"])
        zh = REPO / "knowledge" / r["zh"]
        state = "中文或譯文檔不存在"
        if path and path.exists() and zh.exists():
            zh_ok = any(digest(c.prose) == r["zh_sha"] for c in ca.split(body_lines(zh.read_text(encoding="utf-8"))))
            tr_ok = any(digest(c.prose) == r["tr_sha"] for c in ca.split(body_lines(path.read_text(encoding="utf-8"))))
            state = "" if zh_ok and tr_ok else "中文這一章改過" if not zh_ok else "譯文這一章跟鎖定時不同"
        bad += bool(state)
        print(f"{'⚠️' if state else '✅'} {r['lang']}:{r['zh']}「{r['heading']}」{state}")
    print(f"共 {total} 列，{bad} 列要人看")
    return 1 if bad else 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("add")
    for name in ("--lang", "--zh", "--heading", "--note"):
        a.add_argument(name, required=True)
    sub.add_parser("check")
    args = ap.parse_args()
    return add(args.lang, args.zh, args.heading, args.note) if args.cmd == "add" else check()


if __name__ == "__main__":
    sys.exit(main())
