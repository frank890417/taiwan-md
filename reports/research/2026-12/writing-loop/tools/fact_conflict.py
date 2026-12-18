#!/usr/bin/env python3
"""跨篇生卒年矛盾掃描（寫作流程實驗用的原型，只用標準庫，不呼叫模型）。

問題：同一個人的生年、卒年，在不同中文文章裡有沒有寫成不同的值？

抽兩類三元組（人名, 屬性, 年份）：
  paren      生卒年括號：人名（1900–1976）、人名（1900 年－1976 年）、人名（1900–）、
             人名（1900 年生）、人名（生於 1900 年）、人名（?–1921）、人名（外文名，1836–1921）
  narrative  敘述句：該篇 frontmatter title 的主詞（「：」之前、2–4 個中文字）後 12 字內出現
             「生於／出生於 YYYY 年」「逝世／病逝／過世／去世於 YYYY 年」「YYYY 年出生／生／逝世」
民國年換成西元。抽之前先把 frontmatter、code fence、腳註定義行、HTML 註解清成空行（保留行號），
行內再去掉 URL、圖片、腳註引用、markdown 強調與連結外殼。

括號前人名的取法：括號前連續中文字 2–4 字就整段採用（前綴是職稱或虛詞、剩下的是 People 文章
主詞時去掉前綴）；超過 4 字時取詞庫裡有的後綴（詞庫＝People 文章 title 主詞＋全庫前有邊界的
2–4 字括號前字串），沒有就看倒數第三字是不是常見姓氏，是就取最後三字，否則丟棄並計數。

同一（人名, 屬性）在兩篇以上出現、且不同檔案之間的值不同，列為候選矛盾（同一篇內的不一致不算）。
另附「寬鬆補充量測」：拿掉 title 主詞限制、窗口放寬到 25 字，只用來估主掃描漏掉多少，不進主數字。
另外量全庫腳註定義裡 URL 的集中度（維基百科 /wiki/、/zh-tw/、/zh-hant/ 視為同一條目）。

用法：
  python3 fact_conflict.py                       # 根目錄由本檔位置推得
  python3 fact_conflict.py --root <repo> --json out.json --review review.txt
"""
from __future__ import annotations

import argparse
import collections
import json
import math
import random
import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote, urlsplit, urlunsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
from atomlib import cn_to_number  # noqa: E402  （同資料夾的共用工具，只讀不改）

SEED = 20261219
SAMPLE_N = 40
LANG_DIR_RX = re.compile(r"[a-z]{2}(?:-[a-zA-Z]+)?")  # en/ ja/ ko/ … 語言子資料夾

CJK = r"\u4e00-\u9fff"
SEP = "\x1f"  # 去掉 ** 與連結外殼時留下的邊界記號（不是中文字，所以會切斷人名）

# ── 年份記號 ───────────────────────────────────────────────
Y = r"(?:民國\s*(?:\d{1,3}|[零〇○一二三四五六七八九十]{1,5})|(?<!\d)\d{4}(?!\d))"
DT = r"(?:\s*年(?!代)(?:\s*\d{1,2}\s*月(?:\s*\d{1,2}\s*日)?)?)?"  # 可帶「年 M 月 D 日」，排除「年代」
Q = r"\s*\??"
APPROX = r"(?:約\s*)?"
DASH = r"(?:[-–—─‐‑‒―~〜]|至|到)"
OPEN_END = r"(?:至今|迄今|現在|現今|今)"
TAIL = r"(?:\s*[,、;/][^()]{0,30})?"  # 括號內年份後可再接「，台南人」之類

PAREN_RX = re.compile(
    r"\((?P<pre>[^()\d]{0,40}?[,、;:]\s*)?"
    r"(?:"
    rf"{APPROX}(?P<b1>{Y}){DT}{Q}\s*{DASH}\s*(?:{APPROX}(?P<d1>{Y}){DT}{Q}|{OPEN_END})?"
    rf"|生於\s*(?P<b2>{Y}){DT}"
    rf"|(?P<b3>{Y}){DT}\s*(?:[{CJK}]{{0,6}}?出生|生)(?:於[^(),]{{0,10}})?"
    rf"|(?:\?|不詳|生年不詳)\s*{DASH}\s*(?P<d2>{Y}){DT}{Q}"
    rf"|(?:卒於|逝於|歿於)\s*(?P<d3>{Y}){DT}"
    rf"|(?P<d4>{Y}){DT}\s*(?:卒|逝世|過世|去世|病逝|歿)"
    r")"
    rf"{TAIL}\s*\)"
)
PRE_FORBID = re.compile(r"在位|任期|執政|任內|活躍|成立|創立|營運|存續|發行|任")

NARR_BIRTH = [
    re.compile(rf"(?:出生於|生於)\s*(?P<y>{Y})\s*年(?!代)"),
    re.compile(rf"(?P<y>{Y})\s*年(?!代)(?:\s*\d{{1,2}}\s*月(?:\s*\d{{1,2}}\s*日)?)?\s*(?:出生|生於|生(?=[,，、。;；\s)]|$))"),
]
NARR_DEATH = [
    re.compile(rf"(?:逝世|病逝|過世|去世|辭世|離世)(?:於)?\s*(?P<y>{Y})\s*年(?!代)"),
    re.compile(rf"(?P<y>{Y})\s*年(?!代)(?:\s*\d{{1,2}}\s*月(?:\s*\d{{1,2}}\s*日)?)?\s*(?:逝世|病逝|過世|去世|辭世|離世|病故)"),
]
NARR_WINDOW = 12
GAP_STOP = re.compile(r"[。!?！？]|父親|母親|妻子|丈夫|太太|夫人|兒子|女兒|祖父|祖母|哥哥|弟弟|姊姊|姐姐|妹妹|長子|次子|長女|之父|之母|之子|之女|老師|學生")

# 括號前人名的取法
ROLE_PREFIX = (
    "前總統", "副總統", "總統", "作家", "詩人", "畫家", "導演", "歌手", "牧師", "醫師", "法師", "教授",
    "先生", "校長", "院長", "社長", "學者", "律師", "記者", "演員", "將軍", "總督", "巡撫", "神父",
    "修女", "市長", "縣長", "議員", "委員", "藝術家", "音樂家", "作曲家", "歷史學家", "創辦人",
    "父親", "母親", "祖父", "祖母", "妻子", "丈夫", "兒子", "女兒", "長子", "次子",
    "與", "和", "及", "由", "是", "的", "為", "即", "如", "像", "從", "把", "讓", "給", "跟", "向", "對",
)
NAME_STOP_SUFFIX = (
    "時期", "時代", "年代", "期間", "政權", "政府", "王朝", "戰爭", "事件", "運動", "階段", "統治",
    "公司", "樂團", "樂隊", "計畫", "計劃", "任期", "在位", "年間", "總督府", "殖民",
)
TRANSLIT_DOT = "·・‧•"
# 長字串退路：倒數第三字是常見姓氏，就取最後三字（「大嵙崁總理呂建邦」取「呂建邦」）
SURNAMES = set(
    "王李張劉陳楊黃趙吳周徐孫朱胡郭何林羅鄭梁謝宋唐許韓馮鄧曹彭曾蕭董袁潘蔣蔡余杜葉程蘇魏呂"
    "丁沈姚盧姜崔鍾譚陸汪范廖賈韋鄒孟熊秦邱尹薛閻段侯史陶黎賀顧毛郝龔邵錢嚴覃戴莫孔湯柯游簡"
    "賴翁洪施詹莊涂卓辜傅童紀巫邢藍阮歐鄞褚俞倪龐殷"
)


def to_year(tok: str | None):
    if not tok:
        return None
    tok = tok.strip()
    m = re.fullmatch(r"民國\s*(\S+)", tok)
    if m:
        n = m.group(1)
        v = int(n) if n.isdigit() else cn_to_number(n)
        return None if v is None else int(v) + 1911
    if re.fullmatch(r"\d{4}", tok):
        return int(tok)
    return None


# ── 檔案清單與清洗 ─────────────────────────────────────────
def list_articles(root: Path) -> list[Path]:
    kn = root / "knowledge"
    out = []
    for d in sorted(kn.iterdir()):
        if not d.is_dir() or LANG_DIR_RX.fullmatch(d.name):
            continue
        for f in sorted(d.rglob("*.md")):
            if f.name.startswith("_"):
                continue
            out.append(f)
    return out


IMG_RX = re.compile(r"!\[[^\]]*\]\((?:<[^>]*>|[^()\s]*(?:\([^()\s]*\)[^()\s]*)*)(?:\s+\"[^\"]*\")?\)")
LINK_RX = re.compile(r"\[([^\]]*)\]\((?:<[^>]*>|[^()\s]*(?:\([^()\s]*\)[^()\s]*)*)(?:\s+\"[^\"]*\")?\)")
FNREF_RX = re.compile(r"\[\^[^\]]+\]")
URL_RX = re.compile(r"https?://[^\s<>\"'）」』，。]+")
HTML_TAG_RX = re.compile(r"<[^>]+>")
FNDEF_RX = re.compile(r"^\[\^([^\]]+)\]:")


def read_article(path: Path):
    """回傳 (title, raw_lines, clean_lines)。clean_lines 與 raw_lines 一一對應（同行號）。"""
    raw = path.read_text(encoding="utf-8").split("\n")
    clean = [""] * len(raw)
    title = ""
    i = 0
    if raw and raw[0].strip() == "---":
        j = 1
        while j < len(raw) and raw[j].strip() != "---":
            m = re.match(r"^title:\s*(.*)$", raw[j])
            if m and not title:
                t = m.group(1).strip()
                if len(t) >= 2 and t[0] == t[-1] and t[0] in "'\"":
                    t = t[1:-1]
                title = t.replace("''", "'")
            j += 1
        i = j + 1
    in_fence = False
    in_comment = False
    for k in range(i, len(raw)):
        line = raw[k]
        s = line.strip()
        if s.startswith("```") or s.startswith("~~~"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if in_comment:
            if "-->" in line:
                in_comment = False
                line = line.split("-->", 1)[1]
            else:
                continue
        if "<!--" in line:
            before, _, after = line.partition("<!--")
            if "-->" in after:
                line = before + after.split("-->", 1)[1]
            else:
                line = before
                in_comment = True
        if FNDEF_RX.match(line):
            continue
        clean[k] = clean_inline(line)
    return title, raw, clean


def clean_inline(line: str) -> str:
    line = IMG_RX.sub(" ", line)
    line = LINK_RX.sub(lambda m: SEP + m.group(1) + SEP, line)
    line = FNREF_RX.sub("", line)
    line = URL_RX.sub(" ", line)
    line = HTML_TAG_RX.sub(" ", line)
    line = line.replace("**", SEP).replace("__", SEP).replace("*", SEP)
    return unicodedata.normalize("NFKC", line)


def title_subject(title: str) -> str | None:
    t = unicodedata.normalize("NFKC", title)
    t = re.split(r"[:|｜]|\s[—–-]\s", t)[0]
    t = re.sub(r"\([^()]*\)", "", t).strip()
    return t if re.fullmatch(rf"[{CJK}]{{2,4}}", t) else None


# ── 抽取 ───────────────────────────────────────────────────
def trailing_run(pre: str):
    """括號前的中文字串（略過 SEP 與空白）。回傳 (run, 前一字元)。"""
    p = pre.rstrip(SEP + " \t")
    m = re.search(rf"[{CJK}]+$", p)
    if not m:
        return None, None
    before = p[m.start() - 1] if m.start() > 0 else ""
    return m.group(0), before


def pick_name(run: str, before: str, strong: set[str], lexicon: set[str]):
    """依規則從括號前中文字串取人名。回傳 (name, method) 或 (None, 丟棄原因)。"""
    if before and before in TRANSLIT_DOT:
        return None, "translit_dot"
    L = len(run)
    if L < 2:
        return None, "run_too_short"
    if L <= 4:
        for k in range(L - 2, 0, -1):  # 去掉職稱或虛詞前綴，剩下的是已知人名才採用
            prefix, suffix = run[:k], run[k:]
            if prefix in ROLE_PREFIX and suffix in strong:
                return suffix, "role_strip"
        return run, "bounded"
    for k in (4, 3, 2):
        if run[-k:] in strong or run[-k:] in lexicon:
            return run[-k:], "lexicon"
    if run[-3] in SURNAMES:
        return run[-3:], "surname3"
    return None, "long_run_no_lexicon"


def scan_paren_raw(clean: list[str]):
    """第一輪：只找括號年份與括號前的中文字串，不決定人名。"""
    for ln, line in enumerate(clean, 1):
        if "(" not in line:
            continue
        for m in PAREN_RX.finditer(line):
            pre = m.group("pre") or ""
            if pre and PRE_FORBID.search(pre):
                continue
            b = to_year(m.group("b1") or m.group("b2") or m.group("b3"))
            d = to_year(m.group("d1") or m.group("d2") or m.group("d3") or m.group("d4"))
            if b is not None and not (1400 <= b <= 2015):
                continue
            if d is not None and not (1400 <= d <= 2026):
                continue
            if b is not None and d is not None and not (15 <= d - b <= 110):
                continue
            if b is None and d is None:
                continue
            run, before = trailing_run(line[: m.start()])
            yield ln, m, run, before, b, d


def extract(path: Path, rel: str, strong: set[str], lexicon: set[str], drops: collections.Counter):
    title, raw, clean = read_article(path)
    triples = []
    seen = set()

    def add(ln, name, attr, val, kind, method, span):
        key = (ln, name, attr, val)
        if key in seen:
            return
        seen.add(key)
        triples.append({
            "file": rel, "line": ln, "name": name, "attr": attr, "value": val,
            "kind": kind, "method": method, "match": span,
        })

    for ln, m, run, before, b, d in scan_paren_raw(clean):
        if not run:
            drops["no_cjk_before_paren"] += 1
            continue
        name, how = pick_name(run, before, strong, lexicon)
        if name is None:
            drops[how] += 1
            continue
        if name.endswith(NAME_STOP_SUFFIX):
            drops["stop_suffix"] += 1
            continue
        span = clean[ln - 1][max(0, m.start() - len(run) - 2): m.end()].replace(SEP, "")
        if b is not None:
            add(ln, name, "birth", b, "paren", how, span)
        if d is not None:
            add(ln, name, "death", d, "paren", how, span)

    subj = title_subject(title)
    if subj:
        for ln, line in enumerate(clean, 1):
            for attr, v, span in narrative_hits(line, subj, NARR_WINDOW):
                add(ln, subj, attr, v, "narrative", "title_subject", span)
    return title, subj, raw, triples


def narrative_hits(line: str, name: str, window: int):
    """name 每次出現後 window 字內的出生／逝世敘述。回傳 [(attr, year, span)]。"""
    out = []
    start = 0
    while True:
        p = line.find(name, start)
        if p < 0:
            break
        start = p + 1
        e = p + len(name)
        rest = line[e: e + window + 40]
        for attr, rxs in (("birth", NARR_BIRTH), ("death", NARR_DEATH)):
            best = None
            for rx in rxs:
                for mm in rx.finditer(rest):
                    if mm.start() > window or GAP_STOP.search(rest[: mm.start()]):
                        break
                    if best is None or mm.start() < best.start():
                        best = mm
                    break
            if best is not None:
                v = to_year(best.group("y"))
                if v is not None and 1400 <= v <= 2026:
                    out.append((attr, v, line[p: e + best.end()].replace(SEP, "")))
    return out


LOOSE_WINDOW = 25


def loose_probe(files, rels, strong, main_triples):
    """補充量測（不進主數字）：拿掉「必須是該篇 title 主詞」的限制，窗口放寬到 25 字，
    對「已知人名」在每一篇的敘述句都抽，看主掃描漏掉多少跨篇候選。
    已知人名＝People 文章 title 主詞，加上主掃描括號抽到、首字是常見姓氏的名字。"""
    names = set(strong) | {
        t["name"] for t in main_triples
        if t["kind"] == "paren" and t["name"][0] in SURNAMES
    }
    seen = {(t["file"], t["line"], t["name"], t["attr"], t["value"]) for t in main_triples}
    extra = []
    for f in files:
        _title, raw, clean = read_article(f)
        for ln, line in enumerate(clean, 1):
            if not line:
                continue
            for n in names:
                if n not in line:
                    continue
                for attr, v, span in narrative_hits(line, n, LOOSE_WINDOW):
                    key = (rels[f], ln, n, attr, v)
                    if key in seen:
                        continue
                    seen.add(key)
                    extra.append({
                        "file": rels[f], "line": ln, "name": n, "attr": attr, "value": v,
                        "kind": "loose", "method": "known_name", "match": span,
                        "raw": snippet(raw[ln - 1], n),
                    })
    return names, extra


def find_candidates(triples):
    groups = collections.defaultdict(lambda: collections.defaultdict(list))
    for t in triples:
        groups[(t["name"], t["attr"])][t["file"]].append(t)
    candidates, intra = [], 0
    for (name, attr), byfile in groups.items():
        vals_by_file = {f: {t["value"] for t in ts} for f, ts in byfile.items()}
        if any(len(vs) > 1 for vs in vals_by_file.values()):
            intra += 1
        if len(byfile) < 2:
            continue
        fs = sorted(vals_by_file)
        conflict = any(
            vals_by_file[a] - vals_by_file[b] or vals_by_file[b] - vals_by_file[a]
            for i, a in enumerate(fs) for b in fs[i + 1:]
        )
        if conflict:
            candidates.append({
                "name": name, "attr": attr,
                "values": sorted({v for vs in vals_by_file.values() for v in vs}),
                "files": len(byfile),
                "occurrences": sorted(
                    ({k: t[k] for k in ("file", "line", "value", "kind", "method", "match", "raw")}
                     for ts in byfile.values() for t in ts),
                    key=lambda o: (o["value"], o["file"], o["line"])),
            })
    candidates.sort(key=lambda c: (c["name"], c["attr"]))
    multi = sum(1 for v in groups.values() if len(v) >= 2)
    return groups, multi, candidates, intra


# ── URL 集中度 ─────────────────────────────────────────────
FN_URL_RX = re.compile(r"\]\((<[^>]+>|[^()\s]+(?:\([^()\s]*\)[^()\s]*)*)\)|(https?://[^\s<>\"'）」』，。\]]+)")


def norm_url(u: str) -> str | None:
    u = u.strip().strip("<>").rstrip(".,;:，。、)")
    if not re.match(r"https?://", u, re.I):
        return None
    try:
        sp = urlsplit(u)
    except ValueError:
        return None
    host = sp.netloc.lower()
    if host.startswith("www."):
        host = host[4:]
    if host.startswith("m."):
        host = host[2:]
    host = host.replace(".m.wikipedia.org", ".wikipedia.org")
    path = unquote(sp.path).rstrip("/")
    query = unquote(sp.query)
    if host.endswith("wikipedia.org"):  # /wiki/、/zh-tw/、/zh-hant/ 指向同一條目
        path = re.sub(r"^/(?:wiki|zh|zh-tw|zh-hant|zh-hk|zh-cn|zh-hans|zh-mo)/", "/wiki/", path)
    return urlunsplit(("", host, path, query, ""))[2:]


def footnote_urls(path: Path):
    """回傳這篇每一條腳註定義的 URL 集合（list of set）。code fence 內的不算。"""
    raw = path.read_text(encoding="utf-8").split("\n")
    out = []
    in_fence = False
    for line in raw:
        s = line.strip()
        if s.startswith("```") or s.startswith("~~~"):
            in_fence = not in_fence
            continue
        if in_fence or not FNDEF_RX.match(line):
            continue
        urls = set()
        for m in FN_URL_RX.finditer(line):
            u = norm_url(m.group(1) or m.group(2))
            if u:
                urls.add(u)
        out.append(urls)
    return out


# ── 主程式 ─────────────────────────────────────────────────
def snippet(raw_line: str, needle: str, width: int = 70) -> str:
    p = raw_line.find(needle)
    if p < 0:
        p = 0
    a = max(0, p - width)
    b = min(len(raw_line), p + len(needle) + width)
    return ("…" if a > 0 else "") + raw_line[a:b] + ("…" if b < len(raw_line) else "")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[5])
    ap.add_argument("--json", type=Path, default=None, help="明細 JSON 輸出路徑")
    ap.add_argument("--review", type=Path, default=None, help="抽樣候選的人工判讀清單（純文字）")
    ap.add_argument("--seed", type=int, default=SEED)
    ap.add_argument("--sample", type=int, default=SAMPLE_N)
    args = ap.parse_args()

    root = args.root.resolve()
    files = list_articles(root)
    rels = {f: str(f.relative_to(root)) for f in files}

    # 第一輪：建人名詞庫。strong＝People 文章 title 主詞；lexicon＝語料裡「前後有邊界」的 2–4 字括號前字串
    strong, lexicon = set(), set()
    cache = {}
    for f in files:
        title, raw, clean = read_article(f)
        cache[f] = (title, raw, clean)
        subj = title_subject(title)
        if subj and rels[f].startswith("knowledge/People/"):
            strong.add(subj)
        for _ln, _m, run, before, _b, _d in scan_paren_raw(clean):
            if run and 2 <= len(run) <= 4 and not (before and before in TRANSLIT_DOT):
                lexicon.add(run)

    drops = collections.Counter()
    all_triples = []
    titles_with_subject = 0
    raw_lines = {}
    for f in files:
        title, subj, raw, triples = extract(f, rels[f], strong, lexicon, drops)
        raw_lines[rels[f]] = raw
        titles_with_subject += 1 if subj else 0
        all_triples.extend(triples)

    for t in all_triples:
        t["raw"] = snippet(raw_lines[t["file"]][t["line"] - 1], t["name"])

    # 分組（主掃描）
    groups, multi, candidates, intra = find_candidates(all_triples)
    for i, c in enumerate(candidates, 1):
        c["id"] = f"C{i:03d}"
    if len(candidates) > args.sample:
        sample = random.Random(args.seed).sample(candidates, args.sample)
        sample.sort(key=lambda c: c["id"])
    else:
        sample = list(candidates)

    # 補充量測：放寬主詞限制（不進主數字）
    loose_names, loose_extra = loose_probe(files, rels, strong, all_triples)
    _lg, loose_multi, loose_cands_all, _li = find_candidates(all_triples + loose_extra)
    main_keys = {(c["name"], c["attr"]) for c in candidates}
    loose_cands = [c for c in loose_cands_all if (c["name"], c["attr"]) not in main_keys]
    for i, c in enumerate(loose_cands, 1):
        c["id"] = f"L{i:03d}"
    if len(loose_cands) > args.sample:
        loose_sample = random.Random(args.seed).sample(loose_cands, args.sample)
        loose_sample.sort(key=lambda c: c["id"])
    else:
        loose_sample = list(loose_cands)

    # URL 集中度
    fn_total = 0
    fn_with_url = 0
    url_fn = collections.Counter()
    url_articles = collections.defaultdict(set)
    fn_records = []
    for f in files:
        for urls in footnote_urls(f):
            fn_total += 1
            if urls:
                fn_with_url += 1
                fn_records.append((rels[f], urls))
                for u in urls:
                    url_fn[u] += 1
                    url_articles[u].add(rels[f])
    distinct = len(url_fn)
    ranked = sorted(url_fn.items(), key=lambda kv: (-kv[1], kv[0]))
    top_k = math.ceil(distinct * 0.10)
    top_set = {u for u, _ in ranked[:top_k]}
    covered = sum(1 for _, urls in fn_records if urls & top_set)
    cross = {u for u, arts in url_articles.items() if len(arts) >= 2}
    covered_cross = sum(1 for _, urls in fn_records if urls & cross)
    incidences = sum(url_fn.values())
    url_stats = {
        "footnote_definitions": fn_total,
        "footnote_definitions_with_url": fn_with_url,
        "distinct_urls": distinct,
        "url_incidences": incidences,
        "top10pct_k": top_k,
        "top10pct_min_count": ranked[top_k - 1][1] if top_k else None,
        "top10pct_covered_footnotes": covered,
        "top10pct_coverage": round(covered / fn_with_url, 4) if fn_with_url else None,
        "urls_cited_once": sum(1 for c in url_fn.values() if c == 1),
        "urls_in_2plus_footnotes": sum(1 for c in url_fn.values() if c >= 2),
        "footnotes_citing_repeated_url": sum(
            1 for _, urls in fn_records if any(url_fn[u] >= 2 for u in urls)),
        "urls_in_2plus_articles": len(cross),
        "footnotes_citing_cross_article_url": covered_cross,
        "cross_article_coverage": round(covered_cross / fn_with_url, 4) if fn_with_url else None,
        "reads_saved_if_each_url_read_once": incidences - distinct,
        "reads_saved_cross_article_only": sum(len(a) - 1 for a in url_articles.values()),
        "top20": [{"url": u, "footnotes": c, "articles": len(url_articles[u])} for u, c in ranked[:20]],
    }

    by_kind = collections.Counter((t["kind"], t["attr"]) for t in all_triples)
    by_method = collections.Counter(t["method"] for t in all_triples)
    summary = {
        "files_scanned": len(files),
        "titles_with_2to4_cjk_subject": titles_with_subject,
        "strong_lexicon_size": len(strong),
        "bootstrap_lexicon_size": len(lexicon),
        "triples_total": len(all_triples),
        "triples_by_kind_attr": {f"{k}/{a}": n for (k, a), n in sorted(by_kind.items())},
        "triples_by_name_method": dict(sorted(by_method.items())),
        "paren_drops": dict(sorted(drops.items())),
        "name_attr_keys": len(groups),
        "name_attr_keys_in_2plus_files": multi,
        "name_attr_keys_in_2plus_files_agreeing": multi - len(candidates),
        "multi_file_keys": sorted(
            f"{n}/{a}" for (n, a), v in groups.items() if len(v) >= 2),
        "candidate_conflicts": len(candidates),
        "name_attr_keys_with_intra_file_conflict": intra,
        "sample_size": len(sample),
        "sample_seed": args.seed,
        "sample_ids": [c["id"] for c in sample],
        "loose_probe": {
            "known_names": len(loose_names),
            "window": LOOSE_WINDOW,
            "extra_triples": len(loose_extra),
            "name_attr_keys_in_2plus_files": loose_multi,
            "new_candidate_conflicts": len(loose_cands),
            "sample_size": len(loose_sample),
            "sample_ids": [c["id"] for c in loose_sample],
        },
        "url_concentration": url_stats,
    }

    print(json.dumps({k: v for k, v in summary.items() if k not in ("url_concentration", "multi_file_keys")},
                     ensure_ascii=False, indent=2))
    print(json.dumps({k: v for k, v in url_stats.items() if k != "top20"}, ensure_ascii=False, indent=2))

    if args.json:
        args.json.write_text(json.dumps({
            "summary": summary, "candidates": candidates, "loose_candidates": loose_cands,
        }, ensure_ascii=False, indent=1), encoding="utf-8")
    if args.review:
        with args.review.open("w", encoding="utf-8") as fh:
            for c in sample + loose_sample:
                fh.write(f"=== {c['id']} {c['name']} {c['attr']} values={c['values']} files={c['files']}\n")
                for o in c["occurrences"]:
                    fh.write(f"  [{o['value']}] {o['file']}:{o['line']} ({o['kind']}/{o['method']})\n")
                    fh.write(f"      match: {o['match']}\n")
                    fh.write(f"      raw:   {o['raw']}\n")
                fh.write("\n")


if __name__ == "__main__":
    main()
