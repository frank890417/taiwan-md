#!/usr/bin/env python3
"""原子表機械驗證：每筆原子的逐字片段，必須真的是它標的那份來源檔的子字串。

  atom_table_verify.py atoms.jsonl --sources SOURCES_DIR --out atoms.verified.jsonl

atoms.jsonl 每行一筆：{"id":"a12","type":"引語","source":"03-pts.txt","snippet":"…逐字…","slot":"誰、哪一年、哪一場"}
比對時忽略空白差異，其他一個字都不放。webfetch-summary 的來源檔撐不了原子，一律丟。
過不了的筆不進 verified 檔，並列在 stdout（抽取者抄錯、改寫或憑記憶寫的片段會在這裡現形）。
"""
import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path


def norm(s):
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", s))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("atoms")
    ap.add_argument("--sources", required=True)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    src_dir = Path(a.sources)
    cache, kept, dropped = {}, [], []
    for n, line in enumerate(Path(a.atoms).read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        try:
            r = json.loads(line)
        except json.JSONDecodeError as e:
            dropped.append((n, "?", f"JSON 壞了：{e}"))
            continue
        sid, snip = r.get("source", ""), r.get("snippet", "")
        f = src_dir / sid
        if not f.is_file():
            dropped.append((n, r.get("id"), f"來源檔不存在：{sid}"))
            continue
        if sid not in cache:
            t = f.read_text(encoding="utf-8", errors="replace")
            cache[sid] = (norm(t), "webfetch-summary" in t[:400])
        flat, is_summary = cache[sid]
        if is_summary:
            dropped.append((n, r.get("id"), "來源是摘要，撐不了原子"))
        elif len(norm(snip)) < 6:
            dropped.append((n, r.get("id"), "片段太短"))
        elif norm(snip) not in flat:
            dropped.append((n, r.get("id"), f"片段不在來源檔裡：{snip[:40]}…"))
        else:
            kept.append(r)
    Path(a.out).write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in kept), encoding="utf-8")
    print(json.dumps({"kept": len(kept), "dropped": len(dropped)}, ensure_ascii=False))
    for n, i, why in dropped:
        print(f"  DROP L{n} {i}: {why}")
    sys.exit(0)


if __name__ == "__main__":
    main()
