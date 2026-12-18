#!/usr/bin/env python3
"""稿子裡每個年份、帶單位的數字、引語，對回來源。

兩種模式：
  無標記：  draft_atom_check.py DRAFT.md --sources DIR_OR_FILE [...]
            每個原子只要在任何一份來源裡找得到就算有出處。
  有標記：  draft_atom_check.py DRAFT.md --atoms atoms.verified.jsonl
            每個原子必須落在掛了 ⟦aNN⟧ 的句子裡，且那幾筆原子的逐字片段裡找得到它。
            推算出來的數字（相減、相除、換算）句尾掛 ⟦calc:算式⟧，另列一類交給人核算。

輸出：人看的缺口清單（stdout）；--json PATH 另存機器可讀結果。
找得到不代表對（槽位錯：年份對、場次錯），那一層是查核者的事；找不到的才是這支工具的產出。
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from atomlib import SourceIndex, extract_atoms, nfkc, quote_segments_hit, strip_protected  # noqa: E402

TAG_RX = re.compile(r"⟦(a\d+(?:\s*[,，、]\s*a\d+)*)⟧")
CALC_RX = re.compile(r"⟦calc[:：]([^⟧]*)⟧")
SENT_END = "。！？\n"


def load_sources(paths):
    texts = []
    for p in paths:
        p = Path(p)
        files = sorted(p.rglob("*.txt")) + sorted(p.rglob("*.md")) if p.is_dir() else [p]
        for f in files:
            if f.name in ("INDEX.md", "TIMING.txt"):
                continue
            texts.append(f.read_text(encoding="utf-8", errors="replace"))
    return "\n".join(texts)


def sentence_span(text, pos):
    s = pos
    while s > 0 and text[s - 1] not in SENT_END:
        s -= 1
    e = pos
    while e < len(text) and text[e] not in SENT_END:
        e += 1
    # 標記常掛在句號後面：把緊跟著的標記也吃進來
    m = re.match(r"[。！？]?(?:\s*⟦[^⟧]*⟧)+", text[e:])
    if m:
        e += m.end()
    return s, e


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("draft")
    ap.add_argument("--sources", nargs="*")
    ap.add_argument("--atoms")
    ap.add_argument("--json")
    ap.add_argument("--strict", action="store_true", help="無標記模式：數值還要在來源裡跟同一句的字詞相鄰才算有出處")
    a = ap.parse_args()

    raw = Path(a.draft).read_text(encoding="utf-8")
    body = nfkc(strip_protected(raw))
    atoms = extract_atoms(body)
    cjk = len(re.findall(r"[\u4e00-\u9fff]", body))
    rows = []

    if a.atoms:
        table = {}
        for line in Path(a.atoms).read_text(encoding="utf-8").splitlines():
            if line.strip():
                r = json.loads(line)
                table[r["id"]] = r
        cache = {}
        for at in atoms:
            s, e = sentence_span(body, at["pos"])
            sent = body[s:e]
            ids = [i.strip() for m in TAG_RX.finditer(sent) for i in re.split(r"[,，、]", m.group(1))]
            calc = CALC_RX.search(sent)
            status = "ok"
            if not ids and calc:
                status = "calc"
            elif not ids:
                status = "untagged"
            else:
                missing = [i for i in ids if i not in table]
                key = tuple(sorted(i for i in ids if i in table))
                if key not in cache:
                    cache[key] = SourceIndex("\n".join(table[i]["snippet"] + "\n" + table[i].get("slot", "") for i in key))
                idx = cache[key]
                hit = idx.has(at) or (at["kind"] == "quote" and quote_segments_hit(at["raw"][1:-1], idx))
                if missing:
                    status = "bad-id"
                elif not hit:
                    status = "calc" if calc else "mismatch"
            rows.append({**at, "status": status, "tags": ids, "context": sent.strip()[:120]})
    else:
        idx = SourceIndex(load_sources(a.sources or []))
        for at in atoms:
            s, e = sentence_span(body, at["pos"])
            if at["kind"] == "quote":
                hit = idx.has(at) or quote_segments_hit(at["raw"][1:-1], idx)
            else:
                hit = idx.near(at, body[s:e]) if a.strict else idx.has(at)
            rows.append({**at, "status": "ok" if hit else "unsourced", "tags": [], "context": body[s:e].strip()[:120]})

    total = len(rows)
    by = {}
    for r in rows:
        by.setdefault(r["status"], []).append(r)
    bad = [r for r in rows if r["status"] not in ("ok", "calc")]
    summary = {
        "draft": a.draft, "cjk": cjk, "atoms": total,
        "by_kind": {k: sum(1 for r in rows if r["kind"] == k) for k in ("year", "num", "quote")},
        "by_status": {k: len(v) for k, v in by.items()},
        "gap_rate": round(len(bad) / total, 4) if total else 0.0,
    }
    print(json.dumps(summary, ensure_ascii=False))
    for r in rows:
        if r["status"] != "ok":
            print(f"  [{r['status']}] {r['kind']} {r['raw']!r} ← {r['context']}")
    if a.json:
        Path(a.json).write_text(json.dumps({"summary": summary, "rows": rows}, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
