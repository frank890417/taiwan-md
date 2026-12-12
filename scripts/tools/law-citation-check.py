#!/usr/bin/env python3
"""law-citation-check.py — 文章引用的「某某法第 N 條（第 N 項／款）」對全國法規資料庫查三件事：
這部法還在不在（已廢止、改名）、這一條存不存在、引用的項款存不存在。只報告，不擋 commit。

判準住 scripts/tools/lib/law_citation.py（article-health 的 law-citation plugin 用同一份）。
資料源：法務部全國法規資料庫開放資料（法律 + 命令），政府資料開放授權條款。
快取：主工作樹 .cache/law-db/（gitignored；TAIWANMD_LAW_DB 可覆寫），整個法規庫不進 git。

用法：
  law-citation-check.py --fetch                 # 下載法律＋命令兩個 zip，建精簡索引
  law-citation-check.py --build-from DIR        # 用已下載的 zip 建索引（DIR 內 law.zip / order.zip）
  law-citation-check.py --status                # 索引在哪、多舊、別名表有沒有指不到的
  law-citation-check.py --selftest              # 正控制：已知不存在的條號、已廢止法規…必須叫
  law-citation-check.py --calibrate             # 拿法規自己的「本法第X條第Y項」量項款計數器
  law-citation-check.py <files...>              # 掃指定檔
  law-citation-check.py --all [--json OUT]      # 掃全部中文母稿
  law-citation-check.py --all --show=definite,needs-look   # 只印這幾類

exit code：0 跑完、沒有「確定錯」／1 有「確定錯」／2 用法錯／3 沒有資料（沒有檢查，不是通過）
"""

from __future__ import annotations

import argparse
import json
import random
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

if sys.stdout.encoding and sys.stdout.encoding.lower() not in ("utf-8", "utf8"):
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

_TOOLS = Path(__file__).resolve().parent
sys.path.insert(0, str(_TOOLS))

from lib import law_citation as lc  # noqa: E402

NO_DATA = 3

GROUPS = {
    "definite": lc.DEFINITE,
    "needs-look": lc.NEEDS_LOOK,
    "undetermined": lc.UNDETERMINED,
    "funnel": lc.FUNNEL_ONLY,
    "ok": (lc.OK,),
}


def _no_data(path: Path) -> int:
    print(
        f"⛔ 沒有法規資料，沒有檢查（索引不存在或版本不符：{path}）。\n"
        f"   這不是「全部通過」。先跑：python3 scripts/tools/law-citation-check.py --fetch",
        file=sys.stderr,
    )
    return NO_DATA


def _zh_files() -> list[Path]:
    from lib.article_health import TRANSLATION_LANGS

    root = Path("knowledge")
    files = []
    for cat in sorted(root.iterdir()):
        if not cat.is_dir() or cat.name in TRANSLATION_LANGS:
            continue
        for md in sorted(cat.glob("*.md")):
            if not md.name.startswith("_"):
                files.append(md)
    return files


def _body(path: Path) -> tuple[str, str]:
    """回 (遮掉網址與程式碼的正文, 原文)。跟 plugin 同一個 loader，行號一致。"""
    from lib.article_health.loader import load_target

    t = load_target(path)
    return t.body_without_protected(), t.body


def cmd_fetch(args) -> int:
    cache = Path(args.cache) if args.cache else lc.default_cache_dir()
    zips = lc.fetch(cache)
    return _build(zips, cache)


def cmd_build_from(args) -> int:
    d = Path(args.build_from)
    zips = {}
    for kind, names in (("law", ("law.zip", "chlaw.zip", "chlaw.bin")), ("order", ("order.zip", "chorder.zip", "chorder.bin"))):
        for n in names:
            if (d / n).exists():
                zips[kind] = d / n
                break
    if "law" not in zips:
        print(f"⚠️  {d} 裡找不到 law.zip", file=sys.stderr)
        return 2
    cache = Path(args.cache) if args.cache else lc.default_cache_dir()
    return _build(zips, cache)


def _build(zips, cache: Path) -> int:
    print("🔨 建索引…")
    idx = lc.build_index(zips)
    p = lc.write_index(idx, cache)
    st = idx["stats"]
    print(f"✅ {p}（{p.stat().st_size:,} bytes）")
    print(f"   法規 {len(idx['laws']):,} 部、條文 {st['articles']:,} 條，其中 {st['unparsed']:,} 條結構不可計數（項款判定會落「無法判定」）")
    return 0


def cmd_status(args) -> int:
    p = lc.index_path(Path(args.cache) if args.cache else None)
    idx = lc.load_index(p)
    if idx is None:
        return _no_data(p)
    n_ab = sum(1 for l in idx.laws if l.abolished)
    print(f"📚 索引：{p}")
    print(f"   建立 {idx.built_at}；資料庫更新 法律 {idx.source_update.get('law')}、命令 {idx.source_update.get('order')}")
    print(f"   法規 {len(idx.laws):,} 部（已廢止 {n_ab:,}）、舊名 {len(idx.old_names):,} 個、簡稱 {len(idx.aliases):,} 個")
    bad = idx.alias_problems()
    if bad:
        print(f"⚠️  簡稱表有 {len(bad)} 項指不到資料庫：{'；'.join(bad)}")
        return 1
    print("   簡稱表全部指得到資料庫")
    return 0


# ── 正控制 ──────────────────────────────────────────────────────────────────
SELFTEST = [
    # (文字, 期望的桶, 說明)
    ("依《國葬法》第 99 條辦理", lc.ART_NONEXISTENT, "不存在的條號必須叫"),
    ("違反懲治叛亂條例第 2 條第 1 項", lc.ABOLISHED, "已廢止的法規必須叫"),
    ("刑法第 239 條規定通姦罪", lc.ART_DELETED, "現行為（刪除）的條文落刪除桶，不落錯"),
    ("《國家語言發展法》第 3 條第 2 項", lc.PARA_NONEXISTENT, "制定後沒修正過的條文，超出項次必須叫"),
    ("《國葬法》第 11 條第 3 項", lc.PARA_BEYOND, "曾全文修正的法規，超出項次只能落「可能舊版」"),
    ("《地方制度法》第 59-61 條", lc.OK, "連字號寫的區間要讀成區間"),
    ("依條例第 9 條", lc.ANAPHORA, "泛稱「條例」沒有法名，只計數"),
    ("「本法依總統府組織法第十七條規定制定之。」第 1 條", lc.NO_ANCHOR, "引號裡整句條文不是法名"),
    ("勞基法第 30 條第 9 項", lc.PARA_BEYOND, "修正過的條文超出項次只能落「可能舊版」"),
    ("勞動基準法第 84 條之 1", lc.OK, "之一條號要認得"),
    ("勞動基準法第八十四條之一第一項第三款", lc.OK, "國字條號與項款要認得"),
    ("勞基法第 84-1 條", lc.OK, "84-1 寫法要認得"),
    ("中華民國憲法第 175 條", lc.OK, "憲法最後一條"),
    ("憲法第 176 條", lc.ART_NONEXISTENT, "憲法只有 175 條"),
    ("台灣第一條鐵路從基隆通到新竹", lc.NO_ANCHOR, "量詞「條」不是法條引用"),
    ("日本民法第 1 條", lc.UNRES_FOREIGN, "外國法不拿台灣資料庫判"),
    ("中華人民共和國刑法第 102 條", lc.UNRES_FOREIGN, "中國法律不拿台灣資料庫判"),
    ("性平法第 3 條", lc.UNRES_AMBIG, "一對多的簡稱不解析"),
    ("《台灣關係法》第 2 條", lc.UNRES_NAME, "美國法律名不在資料庫，落無法判定"),
    ("兩性工作平等法第 1 條", lc.RENAMED, "舊名要認得並標改名"),
    ("同法第 5 條", lc.ANAPHORA, "同法沒有法名，只計數"),
]


def cmd_selftest(args) -> int:
    p = lc.index_path(Path(args.cache) if args.cache else None)
    idx = lc.load_index(p)
    if idx is None:
        return _no_data(p)
    fails = 0
    for text, want, why in SELFTEST:
        fs = lc.scan_text(text, idx)
        fs = fs[-1:]  # 判最後一處（控制句裡引號內另有條號時，驗的是引號外那一處）
        got = fs[0].bucket if fs else "(沒抽到)"
        mark = "✅" if got == want else "❌"
        if got != want:
            fails += 1
        print(f"{mark} {why}：「{text}」→ {got}" + ("" if got == want else f"（應為 {want}）"))
        if fs and args.verbose:
            print(f"     {fs[0].message}")
    print(f"\n{'全部' if not fails else ''}正控制 {len(SELFTEST) - fails}/{len(SELFTEST)} 符合")
    return 1 if fails else 0


# ── 項款計數器校準 ─────────────────────────────────────────────────────────────
# 「本法」前面不能是「基」「日」：原住民族基本法、日本法的「本法」不是自我引用
# （2026-12-12 第一版沒擋，把「原住民族基本法第十九條」當成水利法自己的第十九條，讀數 48% 對不上）。
# 只量法律層級：命令（施行細則等）裡的「本條例」指的是母法，不是自己。
_SELFREF = re.compile(
    rf"(?<![基日])本(?:法|條例|通則)第\s*({lc.NUM})\s*條(?:\s*之\s*({lc.NUM}))?"
    rf"\s*第\s*({lc.NUM})\s*項(?:\s*第\s*({lc.NUM})\s*款)?"
)


def cmd_calibrate(args) -> int:
    """拿法規自己條文裡的「本法第X條第Y項（第Z款）」餵計數器：解析失敗應該只是零頭。

    需要原始 zip（索引不存條文內文）。
    """
    cache = Path(args.cache) if args.cache else lc.default_cache_dir()
    p = lc.index_path(cache)
    idx = lc.load_index(p)
    if idx is None:
        return _no_data(p)
    by_name = {l.name: l for l in idx.laws}
    tot = ok = para_bad = kuan_bad = missing = unparsed = deleted = 0
    bad_examples = []
    for kind in ("law",):
        zp = cache / "raw" / f"{kind}.zip"
        if not zp.exists():
            print(f"⚠️  沒有 {zp}，略過 {kind}", file=sys.stderr)
            continue
        data = lc._read_zip_json(zp)
        for law in data["Laws"]:
            L = by_name.get(law["LawName"])
            if L is None:
                continue
            for a in law["LawArticles"]:
                for m in _SELFREF.finditer(a.get("ArticleContent", "") or ""):
                    tot += 1
                    base = lc.cn2int(m.group(1))
                    sub = lc.cn2int(m.group(2)) if m.group(2) else None
                    para = lc.cn2int(m.group(3))
                    kuan = lc.cn2int(m.group(4)) if m.group(4) else None
                    key = lc.article_key(base or 0, sub)
                    st = L.articles.get(key, "__missing__")
                    if st == "__missing__":
                        missing += 1
                        continue
                    if st == "D":
                        deleted += 1
                        continue
                    if st is None:
                        unparsed += 1
                        continue
                    if para > len(st):
                        para_bad += 1
                        if len(bad_examples) < 12:
                            bad_examples.append((L.name, a["ArticleNo"], m.group(0), f"計得 {len(st)} 項"))
                        continue
                    if kuan is not None and kuan > st[para - 1]:
                        kuan_bad += 1
                        if len(bad_examples) < 12:
                            bad_examples.append((L.name, a["ArticleNo"], m.group(0), f"第 {para} 項計得 {st[para - 1]} 款"))
                        continue
                    ok += 1
        del data
    # 第二份樣本：法律條文裡不帶法名的「第X條第Y項（第Z款）」，指的幾乎都是同一部法。
    # 用工具自己的抽取器挑（左邊沒有法名、也不是接在別的法名後面的），再用同一套 judge 判。
    big = Counter()
    big_examples = []
    zp = cache / "raw" / "law.zip"
    if zp.exists():
        data = lc._read_zip_json(zp)
        for law in data["Laws"]:
            L = by_name.get(law["LawName"])
            if L is None or L.abolished:
                continue
            for a in law["LawArticles"]:
                content = a.get("ArticleContent", "") or ""
                for c in lc.extract(content, idx):
                    if c.name_kind != "none" or (c.para is None and c.kuan is None):
                        continue
                    c.name, c.name_kind, c.name_pos, c.left_ctx = L.name, "bracket", 0, ""
                    b = lc.judge(c, idx).bucket
                    big[b] += 1
                    if b not in (lc.OK, lc.UNRES_STRUCTURE, lc.ART_NOT_CURRENT, lc.ART_DELETED) and len(big_examples) < 8:
                        big_examples.append((L.name, a["ArticleNo"], c.raw, b))
        del data
    judged = ok + para_bad + kuan_bad
    print(f"法規自我引用（本法第X條第Y項…）共 {tot:,} 處")
    print(f"  條號不在現行 {missing:,}／指向（刪除） {deleted:,}／結構不可計數 {unparsed:,}（三者不進分母）")
    print(f"  可判 {judged:,}：計數吻合 {ok:,}、項不夠 {para_bad:,}、款不夠 {kuan_bad:,}")
    if judged:
        rate = (para_bad + kuan_bad) / judged
        print(f"  計數器對不上的比例 {rate:.2%}（含法規條文本身引用舊項次、修法沒同步的真實情況）")
    for e in bad_examples:
        print("   ", " ｜ ".join(e))
    if big:
        n_struct = sum(big[b] for b in (lc.OK, lc.PARA_NONEXISTENT, lc.PARA_BEYOND, lc.KUAN_NONEXISTENT, lc.KUAN_BEYOND))
        n_bad = n_struct - big[lc.OK]
        print(f"\n法律條文裡不帶法名的「第X條第Y項…」（多半指同一部法）共 {sum(big.values()):,} 處")
        print("  " + "、".join(f"{lc.BUCKET_LABEL[b]} {n:,}" for b, n in big.most_common()))
        if n_struct:
            print(f"  項款可計數的 {n_struct:,} 處裡，對不上 {n_bad:,}（{n_bad / n_struct:.2%}；含條文本身的舊引用與跨法引用沒寫法名）")
        for e in big_examples:
            print("   ", " ｜ ".join(e))
    return 0


# ── 掃描 ────────────────────────────────────────────────────────────────────
def scan(files: list[Path], idx: lc.Index) -> list[dict]:
    rows = []
    for f in files:
        try:
            masked, _raw = _body(f)
        except Exception as e:  # noqa: BLE001
            print(f"⚠️  {f}: 讀不進來（{e}）", file=sys.stderr)
            continue
        raw_lines = _raw.splitlines()
        for fd in lc.scan_text(masked, idx):
            c = fd.citation
            # 行號與上下文都取原文：遮罩把跨行的程式碼區塊連換行一起換成空白，位置不變、行數會變
            line = lc.line_of(_raw, c.pos)
            src_line = raw_lines[line - 1] if line - 1 < len(raw_lines) else ""
            rows.append({
                "file": str(f),
                "line": line,
                "bucket": fd.bucket,
                "name": c.name,
                "name_kind": c.name_kind,
                "article": lc.article_key(c.base or 0, c.sub),
                "para": c.para,
                "kuan": c.kuan,
                "raw": c.raw,
                "message": fd.message,
                "law": fd.law.name if fd.law else None,
                "law_url": fd.law.url if fd.law else None,
                "context": src_line.strip()[:160],
            })
    return rows


def _group_of(bucket: str) -> str:
    for g, bs in GROUPS.items():
        if bucket in bs:
            return g
    return "?"


def print_summary(rows: list[dict], n_files: int, idx: lc.Index) -> None:
    by_bucket = Counter(r["bucket"] for r in rows)
    files_with = {r["file"] for r in rows if r["bucket"] not in lc.FUNNEL_ONLY}
    files_definite = {r["file"] for r in rows if r["bucket"] in lc.DEFINITE}
    print(f"\n══ 法條引用檢查：{n_files:,} 篇中文母稿，對照全國法規資料庫 {idx.data_date} ══")
    print(f"「第 N 條」字樣共 {len(rows):,} 處")
    print(f"  ├ 沒有法規名（量詞「條」、本法／同法）：{by_bucket[lc.NO_ANCHOR] + by_bucket[lc.ANAPHORA]:,}"
          f"（左邊沒法名 {by_bucket[lc.NO_ANCHOR]:,}、本法同法 {by_bucket[lc.ANAPHORA]:,}）")
    anchored = len(rows) - by_bucket[lc.NO_ANCHOR] - by_bucket[lc.ANAPHORA]
    undet = sum(by_bucket[b] for b in lc.UNDETERMINED)
    print(f"  └ 有法規名的引用：{anchored:,}（{len(files_with):,} 篇）")
    print(f"      ├ 無法判定：{undet:,}")
    for b in lc.UNDETERMINED:
        if by_bucket[b]:
            print(f"      │   {lc.BUCKET_LABEL[b]}：{by_bucket[b]:,}")
    resolved = anchored - undet
    print(f"      └ 解析到資料庫：{resolved:,}")
    print(f"          ├ 通過：{by_bucket[lc.OK]:,}")
    for b in lc.NEEDS_LOOK:
        if by_bucket[b]:
            print(f"          ├ {lc.BUCKET_LABEL[b]}：{by_bucket[b]:,}")
    for b in lc.DEFINITE:
        if by_bucket[b]:
            print(f"          ├ {lc.BUCKET_LABEL[b]}：{by_bucket[b]:,}")
    print(f"          └ 確定錯合計：{sum(by_bucket[b] for b in lc.DEFINITE):,}（{len(files_definite):,} 篇）")


def print_rows(rows: list[dict], show: set[str]) -> None:
    cur = None
    for r in sorted(rows, key=lambda r: (list(lc.ALL_BUCKETS).index(r["bucket"]), r["file"], r["line"])):
        if _group_of(r["bucket"]) not in show:
            continue
        if r["bucket"] != cur:
            cur = r["bucket"]
            print(f"\n── {lc.BUCKET_LABEL[cur]} ──")
        print(f"  {r['file']}:{r['line']}  {r['raw']}  ← {r['name']}")
        print(f"      {r['message']}")
        print(f"      …{r['context']}")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("files", nargs="*", type=Path)
    ap.add_argument("--fetch", action="store_true")
    ap.add_argument("--build-from", default=None)
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--calibrate", action="store_true")
    ap.add_argument("--all", action="store_true", help="掃全部中文母稿 knowledge/<分類>/*.md")
    ap.add_argument("--json", default=None, help="把每一處判定寫成 JSON")
    ap.add_argument("--show", default="definite,needs-look", help="要逐筆印哪幾類：definite,needs-look,undetermined,funnel,ok")
    ap.add_argument("--sample", type=int, default=0, help="每類隨機抽 N 筆印出來（人工抽驗用）")
    ap.add_argument("--seed", type=int, default=20261212)
    ap.add_argument("--cache", default=None, help="快取目錄（預設主工作樹 .cache/law-db 或 TAIWANMD_LAW_DB）")
    ap.add_argument("-v", "--verbose", action="store_true")
    args = ap.parse_args()

    if args.fetch:
        return cmd_fetch(args)
    if args.build_from:
        return cmd_build_from(args)
    if args.status:
        return cmd_status(args)
    if args.selftest:
        return cmd_selftest(args)
    if args.calibrate:
        return cmd_calibrate(args)

    if args.all:
        files = _zh_files()
    elif args.files:
        files = args.files
    else:
        ap.print_help()
        return 2

    p = lc.index_path(Path(args.cache) if args.cache else None)
    idx = lc.load_index(p)
    if idx is None:
        return _no_data(p)

    rows = scan(files, idx)
    show = {s.strip() for s in args.show.split(",") if s.strip()}
    if args.sample:
        rng = random.Random(args.seed)
        by = defaultdict(list)
        for r in rows:
            by[r["bucket"]].append(r)
        for b in lc.ALL_BUCKETS:
            if b not in by or _group_of(b) not in show:
                continue
            pick = by[b] if len(by[b]) <= args.sample else rng.sample(by[b], args.sample)
            print(f"\n── 抽樣：{lc.BUCKET_LABEL[b]}（{len(pick)}/{len(by[b])}）──")
            for r in pick:
                print(f"  {r['file']}:{r['line']}  {r['raw']}  ← {r['name']}")
                print(f"      {r['message']}")
                print(f"      …{r['context']}")
    else:
        print_rows(rows, show)
    print_summary(rows, len(files), idx)
    if args.json:
        Path(args.json).write_text(json.dumps({
            "data_date": idx.data_date,
            "source_update": idx.source_update,
            "files": len(files),
            "rows": rows,
        }, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"\n📝 {args.json}")
    return 1 if any(r["bucket"] in lc.DEFINITE for r in rows) else 0


if __name__ == "__main__":
    raise SystemExit(main())
