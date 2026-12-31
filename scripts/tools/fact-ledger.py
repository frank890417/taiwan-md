#!/usr/bin/env python3
"""fact-ledger.py — 事實原子對帳：把文章裡可查核的細節抽成清單，自動對腳註來源原文，只把對不上的交給人。

## 為什麼存在

存量文章的事實查核現在全靠判斷力逐句讀。這支儀器先把每篇的「事實原子」（年份、日期、
數字、引語、屆次、最高級說法、書名、外文專名、現在式說法）抽成清單，拿去比對腳註來源原文，
判斷力只需要看對不上的那一疊（待判清單）。

`audit-quotes.py` 已經做了「引語對腳註來源原文」這一段，這支直接 import 它的抓取、快取、
正規化、腳註解析函式。它當初沒收數字，因為寫法差異噪音太高（2萬9018／29,018）；
這支把數字與年份的寫法差異用程式處理掉：每個原子產生一組等價寫法再去來源裡找。

## 只報告，不當閘門，也永遠不說「這句沒問題」

來源裡找得到字面，不代表來源支持那句話。狀態：

- `HIT`         在它所掛腳註的來源裡找到（年份與數字另看 near：有沒有落在這件事附近）。
- `ELSEWHERE`   不在所掛來源，但在同篇另一條腳註的來源找到 → 可能掛錯腳註。
- `MISS`        所掛來源抓得到、可比對，但找不到。是待人讀的線索，不是判決。
- `UNREACHABLE` 所掛來源抓不到、轉回首頁、是 PDF、正文太短，或腳註沒有網址。
- `NO_FOOTNOTE` 句子與段落都沒有腳註；仍對全篇來源找一次，找到就標
                `NO_FOOTNOTE_BUT_IN_SOURCES` 並記是哪條。
- `NOT_CHECKED` `--no-network` 模式，沒有去比。

「自動對上」的定義（決定一個原子要不要進待判清單）：
- 年份、數字：HIT 而且 near=true（來源裡該數值前後 120 字內，出現這句話裡較少見的詞）。
- 引語、日期、屆次、書名、外文專名、最高級：HIT 即可。
- 現在式（現任、目前、至今仍…）：一律交人判，因為風險在時間，不在字面。
待判數 + 自動對上數 = 原子總數。

## 判準摘要

- 只看正文：去掉 frontmatter、腳註定義行、`## 參考資料`／`## 延伸閱讀`／`## 圖片來源` 之後的清單、
  程式碼區塊（含 ```tw-stat 這類站上模組，照規格排除）、HTML 註解、圖說裡的「照片：…」授權尾巴。
  標題行保留（where=heading）；frontmatter 的 title、description 各當一句（where=title／description）。
- 斷句：。！？；與換行；句末標點後面的收引號與 [^n] 黏回前一句；引號裡的句號不切。
- 腳註歸屬：原子之後、同句內最近的那組 [^n]；句內沒有就用同段最後一組（attribution=paragraph）；
  都沒有就 attribution=none。
- 來源文字另存一份「保留標點」的版本（快取在 `.cache/fact-ledger/`），數字邊界才比得準
  （audit-quotes 的快取已去掉標點，1999, 2000 會黏成 19992000）。引語仍用 audit-quotes 的 norm 逐字比。
- 等價寫法的邊界：阿拉伯數字前後不可緊鄰數字；中文數字前後不可緊鄰中文數字（十萬≠五十萬）。
  1500–2100 之間的非年份數字（兩千首）只連單位一起找，免得撞上年份。沒有「民國」兩字的
  88年／八十八年、四捨五入的 2.9萬、文章寫整數而來源寫細數（22 萬 vs 221,839），對上時標 approx。

## 抓不到的錯（限制）

- 數字在來源裡出現、而且附近也有同句的詞，仍可能在講別件事（例如同一年有兩件事）。near 只是
  「字面在這件事附近」的粗篩。
- 沒有數字、沒有引號、沒有書名號的錯（例如把歌曲副標寫錯）抽不成原子，這支看不到。
- 來源是 PDF、圖片、動態載入頁、簡體或日文：多半落在 UNREACHABLE 或 MISS。
- 程式碼區塊裡的站上模組（tw-stat、tw-timeline…）照規格不抽，但它們帶著讀者看得到的數字。

用法：
  python3 scripts/tools/fact-ledger.py knowledge/People/某人.md [更多檔案…]
  python3 scripts/tools/fact-ledger.py --md knowledge/People/某人.md        # 人讀的待判清單
  python3 scripts/tools/fact-ledger.py --json knowledge/People/某人.md
  python3 scripts/tools/fact-ledger.py --no-network knowledge/People/某人.md # 只抽原子
  python3 scripts/tools/fact-ledger.py knowledge/People/某人.md --text 舊版.md  # 餵歷史版本
  python3 scripts/tools/fact-ledger.py --selftest
退出碼：0（只報告）；參數錯誤 2；--selftest 有案例不符預期 1。
"""
from __future__ import annotations

import argparse
import hashlib
import html
import importlib.util
import json
import re
import sys
import tempfile
import time
import unicodedata
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass, field
from pathlib import Path
from types import SimpleNamespace
from typing import Callable, Dict, List, Optional, Tuple

_TOOLS = Path(__file__).resolve().parent
ROOT = _TOOLS.parents[1]


def _load_audit_quotes():
    """audit-quotes.py 檔名有連字號，只能用檔案路徑載入。"""
    if "audit_quotes" in sys.modules:
        return sys.modules["audit_quotes"]
    if str(_TOOLS) not in sys.path:
        sys.path.insert(0, str(_TOOLS))
    spec = importlib.util.spec_from_file_location("audit_quotes", _TOOLS / "audit-quotes.py")
    mod = importlib.util.module_from_spec(spec)
    sys.modules["audit_quotes"] = mod  # dataclass 需要在 sys.modules 找得到模組
    spec.loader.exec_module(mod)
    return mod


aq = _load_audit_quotes()
Source = aq.Source

CACHE_DIR = ROOT / ".cache" / "fact-ledger"
NEAR_WINDOW = 120  # 來源裡數值前後幾個字內要出現同句的詞，才算「在這件事附近」
MIN_SOURCE_CHARS = 500  # 年份、數字、外文專名可以在外文頁比；正文少於這麼多字當作抓不到正文
MIN_QUOTE_CHARS = 8

MASK = "\ue000"  # 遮罩字元：把網址、腳註標記、Markdown 符號換成等長的這個字，位置不會跑掉
HAN = "\u3400-\u9fff"
RE_HAN_RUN = re.compile(f"[{HAN}]+")
FULLWIDTH = str.maketrans("０１２３４５６７８９％．", "0123456789%.")

# ── 文字正規化 ─────────────────────────────────────────────────────────────


def light(s: str) -> str:
    """來源比對用的「輕正規化」：NFKC（全形英數→半形）、壓空白、去掉中文字旁邊的空白；保留標點。"""
    s = unicodedata.normalize("NFKC", html.unescape(s))
    s = re.sub(r"\s+", " ", s)
    s = re.sub(rf"(?<=[{HAN}%])\s+|\s+(?=[{HAN}%])", "", s)
    return s.strip()


def fold(s: str) -> str:
    return s.replace("臺", "台")


# ── 中文數字 ───────────────────────────────────────────────────────────────

CN_DIGIT = {"零": 0, "〇": 0, "○": 0, "一": 1, "二": 2, "兩": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
CN_UNIT = {"十": 10, "百": 100, "千": 1000}
CN_BIG = {"萬": 10 ** 4, "億": 10 ** 8, "兆": 10 ** 12}
CN_CHARS = "零〇○一二兩三四五六七八九十百千萬億兆廿卅"
DIG = "零一二三四五六七八九"


def cn2num(s: str) -> Optional[int]:
    """兩千三百萬 → 23000000；二十一 → 21；一九九九 → 1999（逐位寫法）。看不懂回 None。"""
    s = s.replace("廿", "二十").replace("卅", "三十")
    if len(s) > 1 and all(ch in CN_DIGIT for ch in s):
        return int("".join(str(CN_DIGIT[c]) for c in s))
    total = section = num = 0
    for ch in s:
        if ch in CN_DIGIT:
            num = CN_DIGIT[ch]
        elif ch in CN_UNIT:
            section += (num or 1) * CN_UNIT[ch]
            num = 0
        elif ch in CN_BIG:
            section += num
            total += (section or 1) * CN_BIG[ch]
            section = num = 0
        else:
            return None
    return total + section + num


def _under_10k(x: int) -> str:
    out, zero = [], False
    for val, ch in ((1000, "千"), (100, "百"), (10, "十"), (1, "")):
        d, x = divmod(x, val)
        if d:
            if zero:
                out.append("零")
                zero = False
            out.append(DIG[d] + ch)
        elif out:
            zero = True
    return "".join(out)


def num2cn(n: int) -> str:
    """23000000 → 二千三百萬；21 → 二十一（另產「兩」與省略「一十」的寫法由 cn_forms 處理）。"""
    if n == 0:
        return "零"
    parts = []
    for val, ch in ((10 ** 12, "兆"), (10 ** 8, "億"), (10 ** 4, "萬"), (1, "")):
        d, n = divmod(n, val)
        if d:
            if parts and d < 1000:
                parts.append("零")
            parts.append(_under_10k(d) + ch)
    s = "".join(parts)
    s = re.sub(r"零+", "零", s).rstrip("零")
    return s


def cn_forms(n: int) -> List[str]:
    """一個數的幾種常見中文寫法：二十一／廿一不收；十一（省略一十）、兩千（開頭的二寫成兩）。"""
    base = num2cn(n)
    forms = {base}
    if base.startswith("一十"):
        forms.add(base[1:])
    if base.startswith("二") and len(base) > 1 and base[1] in "千百萬億":
        forms.add("兩" + base[1:])
    return sorted(forms, key=len)


def cn_digits(n: int) -> str:
    return "".join(DIG[int(c)] if c != "0" else "〇" for c in str(n))


# ── 抓取（重用 audit-quotes 的標頭、憑證、轉址判定、解碼與快取）──────────────────

RE_PUBDATE = (
    re.compile(
        r"(?:article:published_time|datePublished|pubdate|publishdate|publish_date|dc\.date)[\"']?\s*"
        r"(?:content\s*=\s*|:\s*)[\"'](\d{4}-\d{2}-\d{2})",
        re.I,
    ),
    re.compile(r"content\s*=\s*[\"'](\d{4}-\d{2}-\d{2})[^\"']*[\"'][^>]{0,80}?(?:article:published_time|pubdate)", re.I),
)
RE_REASON_DATE = re.compile(r"發布 (\d{4}-\d{2}-\d{2})")


def _fetch_light_once(url: str, timeout: float) -> Tuple[Source, Optional[float]]:
    import urllib.error
    import urllib.request

    try:
        req = urllib.request.Request(aq._encode(url), headers=aq._headers_for(url))
        with urllib.request.urlopen(req, timeout=timeout, context=aq._ssl_context()) as resp:
            if aq._redirected_home(url, resp.geturl()):
                return Source(url, False, f"轉址回首頁 → {resp.geturl()}"), None
            ctype = resp.headers.get("Content-Type", "")
            if "pdf" in ctype.lower() or url.lower().endswith(".pdf"):
                return Source(url, False, "PDF（不解析）"), None
            body = resp.read(8_000_000)
            raw = aq._decode(body, resp.headers.get_content_charset())
            reason = f"HTTP {resp.status}"
            for rx in RE_PUBDATE:
                m = rx.search(raw)
                if m:
                    reason += f"｜發布 {m.group(1)}"
                    break
            return Source(url, True, reason, light(aq.html_to_text(raw))), None
    except urllib.error.HTTPError as e:
        ra = e.headers.get("Retry-After", "") if e.headers else ""
        return Source(url, False, f"HTTP {e.code}"), (float(ra) if ra.isdigit() else None)
    except Exception as e:  # noqa: BLE001 — 網路錯誤一律記成抓不到，不中斷整份報告
        return Source(url, False, type(e).__name__), None


def fetch_light(url: str, timeout: float = 20.0, retries: int = 2) -> Source:
    """跟 audit-quotes 的 fetch_url 一樣抓，但存「保留標點」的正文，數字邊界才比得準。"""
    src = Source(url, False, "未抓")
    for attempt in range(retries + 1):
        src, retry_after = _fetch_light_once(url, timeout)
        if src.reason != "HTTP 429" or attempt == retries:
            return src
        time.sleep(min(20.0, retry_after or 5.0 * (attempt + 1)))
    return src


def _cache_path(url: str, cache_dir: Path) -> Path:
    # 跟 audit-quotes 的 cached_fetch 同一套檔名，用來判斷這次是不是讀快取
    return cache_dir / (hashlib.sha1(url.encode("utf-8")).hexdigest() + ".json")


@dataclass
class Prepared:
    """一個來源頁的幾種比對用版本。"""

    url: str
    ok: bool
    reason: str
    M: str = ""  # 輕正規化 + 臺→台，保留標點
    N: str = ""  # audit-quotes 的 norm（只留字母數字）+ 臺→台
    han: int = 0
    _ngram: Dict[str, int] = field(default_factory=dict)
    _nums: Optional[List[Tuple[float, int]]] = None

    @property
    def date(self) -> Optional[str]:
        m = RE_REASON_DATE.search(self.reason)
        return m.group(1) if m else None

    def comparable(self, kind: str) -> bool:
        """引語與中文字串要中文正文；年份、數字、外文專名在外文頁也能比。"""
        if not self.ok:
            return False
        if kind == "han":
            return self.han >= aq.MIN_SOURCE_HAN
        return len(self.N) >= MIN_SOURCE_CHARS

    def count(self, frag: str) -> int:
        if frag not in self._ngram:
            self._ngram[frag] = self.M.count(frag)
        return self._ngram[frag]


def prepare(src: Source) -> Prepared:
    M = fold(src.text)
    N = fold(aq.norm(src.text))
    return Prepared(src.url, src.ok, src.reason, M, N, len(aq.RE_HAN.findall(src.text)))


# ── 文章解析 ───────────────────────────────────────────────────────────────

SKIP_SECTIONS = re.compile(r"^(參考資料|參考文獻|延伸閱讀|圖片來源|資料來源|註釋|References|Further reading)\s*$", re.I)
RE_HEADING = re.compile(r"^(#{1,6})\s+(.*?)\s*#*\s*$")
RE_FM_FIELD = re.compile(r"^(title|description|date|lastVerified):\s*(.*)$")
RE_CAPTION_CREDIT = re.compile(r"(照片|圖片|圖說|攝影|圖|Photo|Image|Credit)\s*[:：]")

RE_IMG = re.compile(r"!\[[^\]]*\]\([^)]*\)")
RE_LINK = re.compile(r"\[([^\]\[]*)\]\(([^)]*)\)")
RE_WIKI = re.compile(r"\[\[(?:([^\]|]*)\|)?([^\]]*)\]\]")
RE_CODE = re.compile(r"`[^`]*`")
RE_TAG = re.compile(r"<[^>]+>")
RE_URL = re.compile(r"https?://[^\s)）\]」』>]+")
RE_EMPH = re.compile(r"\*\*|__|~~|(?<![\w*])\*(?=\S)|(?<=\S)\*(?![\w*])")
RE_LEAD = re.compile(r"^(\s*(?:>\s*)+|\s*[-*+]\s+|\s*\d+[.)]\s+)")


@dataclass
class Sentence:
    line: int
    where: str
    masked: str  # 抽原子用：遮罩後、全形數字轉半形、長度與原句相同
    text: str  # 給人看的句子
    marks: List[Tuple[int, List[str]]]  # (在 masked 裡的位置, 這組腳註編號)
    para_marks: List[str] = field(default_factory=list)


def _mask(chars: List[str], a: int, b: int) -> None:
    for i in range(a, b):
        chars[i] = MASK


def mask_line(line: str) -> Tuple[str, List[Tuple[int, List[str]]]]:
    """把 Markdown 語法、網址、腳註標記換成等長遮罩；回傳（遮罩後字串, 腳註組位置）。"""
    chars = list(line)
    marks = []
    for m in aq.RE_MARKS.finditer(line):
        marks.append((m.start(), aq.RE_ONE_MARK.findall(m.group(0))))
        _mask(chars, m.start(), m.end())
    cur = "".join(chars)
    for m in RE_IMG.finditer(cur):
        _mask(chars, m.start(), m.end())
    cur = "".join(chars)
    for m in RE_WIKI.finditer(cur):
        _mask(chars, m.start(), m.start(2))
        _mask(chars, m.end(2), m.end())
    cur = "".join(chars)
    for m in RE_LINK.finditer(cur):
        _mask(chars, m.start(), m.start(1))
        _mask(chars, m.end(1), m.end())
    cur = "".join(chars)
    for rx in (RE_CODE, RE_TAG, RE_URL, RE_EMPH, RE_LEAD):
        for m in rx.finditer(cur):
            _mask(chars, m.start(), m.end())
        cur = "".join(chars)
    # 圖說（整行斜體）裡的「照片：…」授權尾巴不是內容
    stripped = cur.replace(MASK, "").strip()
    if stripped.startswith("_") or line.strip().startswith("_"):
        m = RE_CAPTION_CREDIT.search(cur)
        if m:
            _mask(chars, m.start(), len(chars))
        cur = "".join(chars)
        for m in re.finditer(r"(?:^|(?<=\s))_|_(?=\s|$)", cur):
            _mask(chars, m.start(), m.end())
    return "".join(chars).translate(FULLWIDTH), marks


TERMS = "。！？；!?;"
CLOSERS = "」』”’）)》〉】\"'" + MASK


def split_sentences(masked: str) -> List[Tuple[int, int]]:
    """以 。！？； 切句；句末標點後面的收引號與腳註標記（已遮罩）黏回前一句；引號裡不切。"""
    spans, start, i, depth, n = [], 0, 0, 0, len(masked)
    while i < n:
        ch = masked[i]
        if ch in "「『":
            depth += 1
        elif ch in "」』":
            depth = max(0, depth - 1)
        if ch in TERMS and depth == 0:
            j = i + 1
            while j < n and (masked[j] in TERMS or masked[j] in CLOSERS or masked[j] == " "):
                j += 1
            spans.append((start, j))
            start = i = j
            continue
        i += 1
    if start < n:
        spans.append((start, n))
    return [(a, b) for a, b in spans if masked[a:b].replace(MASK, "").strip()]


def _yaml_scalar(v: str, following: List[str]) -> str:
    v = v.strip()
    if v in (">", ">-", "|", "|-", ">+", "|+"):
        return " ".join(s.strip() for s in following)
    if len(v) >= 2 and v[0] == v[-1] == "'":
        return v[1:-1].replace("''", "'")
    if len(v) >= 2 and v[0] == v[-1] == '"':
        try:
            return json.loads(v)
        except ValueError:
            return v[1:-1]
    return v


def parse_article(text: str) -> Tuple[Dict[str, Tuple[int, str]], List[List[Tuple[int, str, str]]]]:
    """回傳（frontmatter 欄位 → (行號, 值), 段落清單）；段落 = [(行號, where, 原始行)…]。"""
    lines = text.split("\n")
    fm: Dict[str, Tuple[int, str]] = {}
    i = 0
    if lines and lines[0].strip() == "---":
        j = 1
        while j < len(lines) and lines[j].strip() != "---":
            m = RE_FM_FIELD.match(lines[j])
            if m:
                k = j + 1
                following = []
                while k < len(lines) and lines[k].startswith((" ", "\t")):
                    following.append(lines[k])
                    k += 1
                fm[m.group(1)] = (j + 1, _yaml_scalar(m.group(2), following))
            j += 1
        i = j + 1
    paras: List[List[Tuple[int, str, str]]] = []
    cur: List[Tuple[int, str, str]] = []

    def flush():
        nonlocal cur
        if cur:
            paras.append(cur)
        cur = []

    fence = in_comment = skipping = False
    skip_level = 0
    for n in range(i, len(lines)):
        s = lines[n]
        # HTML 註解（可能跨行）
        if in_comment:
            if "-->" in s:
                s = s.split("-->", 1)[1]
                in_comment = False
            else:
                continue
        s = re.sub(r"<!--.*?-->", "", s)
        if "<!--" in s:
            s = s.split("<!--", 1)[0]
            in_comment = True
        st = s.strip()
        if st.startswith("```") or st.startswith("~~~"):
            fence = not fence
            flush()
            continue
        if fence:
            continue
        hm = RE_HEADING.match(st)
        if hm:
            flush()
            level, title = len(hm.group(1)), hm.group(2)
            if SKIP_SECTIONS.match(title.strip()):
                skipping, skip_level = True, level
                continue
            if skipping and level <= skip_level:
                skipping = False
            if not skipping:
                paras.append([(n + 1, "heading", title)])
            continue
        if skipping:
            continue
        if not st or aq.RE_DEF.match(s):
            flush()
            continue
        cur.append((n + 1, "body", s))
    flush()
    return fm, paras


def build_sentences(text: str) -> Tuple[Dict[str, Tuple[int, str]], List[Sentence]]:
    fm, paras = parse_article(text)
    out: List[Sentence] = []
    for key in ("title", "description"):
        if key in fm and fm[key][1]:
            ln, val = fm[key]
            masked, marks = mask_line(val)
            for a, b in split_sentences(masked):
                out.append(_mk_sentence(ln, key, masked, a, b, marks))
    for para in paras:
        group: List[Sentence] = []
        last_group: List[str] = []
        for ln, where, raw in para:
            masked, marks = mask_line(raw)
            if marks:
                last_group = marks[-1][1]
            for a, b in split_sentences(masked):
                group.append(_mk_sentence(ln, where, masked, a, b, marks))
        for s in group:
            s.para_marks = list(last_group)
        out.extend(group)
    return fm, out


def _mk_sentence(ln: int, where: str, masked: str, a: int, b: int, marks) -> Sentence:
    seg = masked[a:b]
    local = [(p - a, keys) for p, keys in marks if a <= p < b]
    text = seg.replace(MASK, "").strip()
    return Sentence(ln, where, seg, text, local)


# ── 原子 ───────────────────────────────────────────────────────────────────


@dataclass
class Atom:
    type: str
    raw: str
    line: int
    where: str
    sentence: str
    value: object = None
    unit: str = ""
    qualifier: str = ""
    start: int = 0
    end: int = 0
    marks: List[str] = field(default_factory=list)
    attribution: str = "none"  # sentence / paragraph / none
    variants: List[str] = field(default_factory=list)
    approx_variants: List[str] = field(default_factory=list)
    status: str = ""
    found_in: List[str] = field(default_factory=list)
    matched: str = ""
    approx: bool = False
    near: Optional[bool] = None
    keywords: List[str] = field(default_factory=list)
    note: str = ""
    extra: Dict[str, object] = field(default_factory=dict)

    @property
    def auto_matched(self) -> bool:
        """自動對上：不進待判清單。"""
        if self.status != "HIT":
            return False
        if self.type in ("year", "number"):
            return bool(self.near)
        return self.type != "present_tense"


NUM = r"(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?"
UNITS = sorted(
    """% 個百分點 百分點 平方公里 公里 公尺 公分 公頃 公斤 公噸 噸 坪 人次 人 位 名 美元 日圓 元 座 家 間 所 屆 次
    歲 週年 周年 年 個月 週 天 小時 分鐘 票 張 件 冊 本 首 部 篇 集 場 期 項 種 株 棵 隻 頭 戶 艘 架 輛 倍 成 度
    層 條 個 支 隊 國 縣市 鄉鎮 校 筆 份 字 頁 幅 棟 席 床 班 線 站 屆次 例 起""".split(),
    key=len,
    reverse=True,
)
UNIT_RX = "|".join(re.escape(u) for u in UNITS)
QUAL_PRE = re.compile(r"(約|近|逾|超過|將近|大約|僅|至少|多達|上|達)\s*$")
MULT = {"萬": 10 ** 4, "億": 10 ** 8, "兆": 10 ** 12}

RE_QUOTE = aq.RE_QUOTE
RE_TITLE_WORK = re.compile(r"《([^《》]+)》|〈([^〈〉]+)〉")
CN_NUM_CLASS = "零〇○一二兩三四五六七八九十廿卅"
RE_DATE = re.compile(
    rf"(?:(?:民國\s*(\d{{1,3}}|[{CN_NUM_CLASS}百]+)|(1[5-9]\d\d|20\d\d|[〇○零一二三四五六七八九]{{4}}))\s*年\s*)?"
    rf"(\d{{1,2}}|[{CN_NUM_CLASS}]{{1,3}})\s*月\s*(\d{{1,2}}|[{CN_NUM_CLASS}]{{1,3}})\s*[日號]"
)
RE_MINGUO = re.compile(rf"民國\s*(\d{{1,3}}|[{CN_NUM_CLASS}百]+)\s*年")
RE_Y4 = re.compile(r"(?<![\dA-Za-z.,/])(1[5-9]\d\d|20\d\d|2100)(?!\d)")
RE_CN_YEAR = re.compile(r"([〇○零一二三四五六七八九]{4})\s*年")
RE_DECADE_CN = re.compile(rf"([{CN_NUM_CLASS}]{{1,3}})\s*年代")
RE_DECADE_2 = re.compile(r"(?<![\d.,])(\d0)\s*年代")
RE_ORDINAL = re.compile(rf"第\s*(\d+|[{CN_NUM_CLASS}百千]+)\s*(屆|任|次|代|期)")
RE_ANUM = re.compile(
    rf"(?<![\dA-Za-z.,/#_])({NUM})(?:\s*([萬億兆])(?:\s*(\d+(?:,\d{{3}})*)(?!\d)(?!\s*年)\s*(萬)?)?)?"
    rf"\s*([多餘]?)\s*(?:({UNIT_RX}))?"
)
RE_CNUM = re.compile(rf"([{CN_NUM_CLASS}百千萬億兆]+)\s*([多餘]?)\s*({UNIT_RX})")
RE_PCT_CN = re.compile(rf"百分之([{CN_NUM_CLASS}百點]+)")
RE_CHENG = re.compile(r"([一二三四五六七八九])成([一二三四五六七八九])?(?![一二三四五六七八九十百千萬])")
RE_LATIN = re.compile(r"(?<![A-Za-z])(?:[A-Z][a-z]+(?:[ \-][A-Z][a-z]+)+|[A-Z]{3,})(?![A-Za-z])")

SUPERLATIVES = sorted(
    """首位 首次 首度 首座 首部 首創 第一個 第一位 第一次 第一座 第一部 第一本 第一間 第一家 唯一 最早 最大 最高 最長
    最多 最久 最年輕 最年長 最小 最低 最短 最後一位 最後一個 空前 史上最 史上首""".split(),
    key=len,
    reverse=True,
)
PRESENT = sorted("現任 目前 現為 現今 至今仍 迄今仍 至今 迄今 仍在營運 營運中 如今仍 現在仍 仍持續 持續至今".split(), key=len, reverse=True)
RE_SUPER = re.compile("|".join(SUPERLATIVES))
RE_PRESENT = re.compile("|".join(PRESENT))

TYPE_RANK = {"quote": 1, "ordinal": 2, "superlative": 3, "year": 4, "date": 5, "number": 6}
STATUS_RANK = {"MISS": 0, "ELSEWHERE": 1, "NO_FOOTNOTE": 2, "HIT": 3, "UNREACHABLE": 4, "NO_FOOTNOTE_BUT_IN_SOURCES": 5, "NOT_CHECKED": 6}
MONTHS_EN = "January February March April May June July August September October November December".split()


def _int_or_float(v: float):
    return int(v) if float(v).is_integer() else v


def _parse_arabic(s: str) -> float:
    return float(s.replace(",", ""))


def _num_cn_or_arabic(s: str) -> Optional[int]:
    s = s.strip()
    if s.isdigit():
        return int(s)
    return cn2num(s)


def _overlaps(spans: List[Tuple[int, int]], a: int, b: int) -> bool:
    return any(a < y and x < b for x, y in spans)


def _year_context(s: str, a: int, b: int) -> Optional[str]:
    """4 位數字是不是年份：後面接「年」、範圍、西元前綴、年份列表。回傳 'year'／'decade'／None。"""
    after = s[b:].lstrip(" " + MASK)
    before = s[:a].rstrip(" " + MASK)
    if after.startswith("年代") or (after[:1] == "s" and not after[1:2].isalpha()):
        return "decade"
    if after.startswith("年"):
        return "year"
    if re.match(r"^[–—\-~～至到]\s*(\d{4}|[)）]|$)", after):
        return "year"
    if re.search(r"\d{4}\s*年?\s*[–—\-~～至到]$", before):
        return "year"
    if before.endswith(("西元", "公元")):
        return "year"
    if after.startswith("|"):
        return "year"
    if re.match(r"^[、，,與和及跟]\s*\d{4}\s*年", after):
        return "year"
    return None


def extract_atoms(sent: Sentence) -> List[Atom]:
    s = sent.masked
    atoms: List[Atom] = []
    consumed: List[Tuple[int, int]] = []

    def add(type_, raw, a, b, **kw):
        atoms.append(Atom(type_, raw, sent.line, sent.where, sent.text, start=a, end=b, **kw))

    # 引語（去標點後至少 8 字）：裡面的數字不另抽
    for m in RE_QUOTE.finditer(s):
        body = (m.group(1) or m.group(2) or "").replace(MASK, "")
        body = aq.display_text(body)
        if len(aq.norm(body)) >= MIN_QUOTE_CHARS:
            add("quote", body, m.start(), m.end())
            consumed.append((m.start(), m.end()))
    # 書名、篇名
    for m in RE_TITLE_WORK.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        name = (m.group(1) or m.group(2) or "").replace(MASK, "").strip()
        if aq.norm(name):
            add("title_work", name, m.start(), m.end(), value=name)
            consumed.append((m.start(), m.end()))
    # 日期（含年就併成完整日期，不另出年份）
    for m in RE_DATE.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        mg, y4, mo, d = m.groups()
        month, day = _num_cn_or_arabic(mo), _num_cn_or_arabic(d)
        if not month or not day or not (1 <= month <= 12 and 1 <= day <= 31):
            continue
        year = None
        if mg:
            r = _num_cn_or_arabic(mg)
            year = r + 1911 if r else None
        elif y4:
            year = int(y4) if y4.isdigit() else cn2num(y4)
        add("date", m.group(0).replace(MASK, ""), m.start(), m.end(), value=[year, month, day])
        consumed.append((m.start(), m.end()))
    # 民國年
    for m in RE_MINGUO.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        r = _num_cn_or_arabic(m.group(1))
        if r and 1 <= r <= 200:
            add("year", m.group(0), m.start(), m.end(), value=r + 1911, unit="年", extra={"minguo": r})
            consumed.append((m.start(), m.end()))
    # 中文逐位年份（一九九九年）
    for m in RE_CN_YEAR.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        y = cn2num(m.group(1))
        if y and 1500 <= y <= 2100:
            add("year", m.group(0), m.start(), m.end(), value=y, unit="年")
            consumed.append((m.start(), m.end()))
    # 西元四位數年、年代
    for m in RE_Y4.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        kind = _year_context(s, m.start(), m.end())
        if not kind:
            continue
        y = int(m.group(1))
        end = m.end()
        if kind == "decade":
            tail = re.match(r"\s*(年代|s)", s[end:])
            end += tail.end() if tail else 0
            add("year", s[m.start():end], m.start(), end, value=y, unit="年代")
        else:
            tail = re.match(r"\s*年", s[end:])
            end += tail.end() if tail else 0
            add("year", s[m.start():end].strip(), m.start(), end, value=y, unit="年")
        consumed.append((m.start(), end))
    for rx, base in ((RE_DECADE_CN, None), (RE_DECADE_2, 1900)):
        for m in rx.finditer(s):
            if _overlaps(consumed, m.start(), m.end()):
                continue
            v = cn2num(m.group(1)) if base is None else int(m.group(1))
            if v is None or v >= 100 or v % 10:
                continue
            add("year", m.group(0), m.start(), m.end(), value=1900 + v, unit="年代")
            consumed.append((m.start(), m.end()))
    # 最高級說法（整句一個原子），先抽，好讓「第一次」不再當屆次重複算
    sm = RE_SUPER.search(s)
    if sm:
        phrase = _phrase_after(s, sm.start(), sm.end())
        add("superlative", phrase, sm.start(), sm.end(), value=sm.group(0))
        consumed_super = [(x.start(), x.end()) for x in RE_SUPER.finditer(s)]
    else:
        consumed_super = []
    # 屆次
    for m in RE_ORDINAL.finditer(s):
        if _overlaps(consumed + consumed_super, m.start(), m.end()):
            continue
        n = _num_cn_or_arabic(m.group(1))
        if n:
            add("ordinal", m.group(0).replace(" ", ""), m.start(), m.end(), value=n, unit=m.group(2))
            consumed.append((m.start(), m.end()))
    # 百分之N、N成M
    for m in RE_PCT_CN.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        body = m.group(1)
        v = cn2num(body.split("點")[0])
        if v is None:
            continue
        val: float = v
        if "點" in body:
            frac = "".join(str(CN_DIGIT.get(c, "")) for c in body.split("點")[1])
            val = float(f"{v}.{frac}") if frac else v
        add("number", m.group(0), m.start(), m.end(), value=_int_or_float(val), unit="%")
        consumed.append((m.start(), m.end()))
    for m in RE_CHENG.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        v = CN_DIGIT[m.group(1)] * 10 + (CN_DIGIT[m.group(2)] if m.group(2) else 0)
        add("number", m.group(0), m.start(), m.end(), value=v, unit="%")
        consumed.append((m.start(), m.end()))
    # 阿拉伯數字 + 單位
    for m in RE_ANUM.finditer(s):
        a, b = m.start(), m.end()
        if _overlaps(consumed, a, b):
            continue
        num, mult, tail, mult2, more, unit = m.groups()
        if not unit and not mult:
            continue  # 沒有單位的純數字（序號、編號）不抽
        before = s[:a].rstrip(" " + MASK)
        nxt = s[b:b + 1]
        if before.endswith(("第", "No.", "#")) or nxt in "×xX*" or before[-1:] in "×xX*":
            continue
        if before[-1:] == "-" and re.search(r"[A-Za-z]-$", before):
            continue
        v = _parse_arabic(num)
        if mult:
            v *= MULT[mult]
            if tail:
                v += _parse_arabic(tail) * (MULT[mult2] if mult2 else 1)
        if unit == "成":
            v, unit = v * 10, "%"
        if unit == "年" and not mult and 1500 <= v <= 2100 and float(v).is_integer():
            continue  # 年份由上面處理；沒抓到的是語境不明的四位數，寧可不抽
        q = QUAL_PRE.search(s[:a].replace(MASK, ""))
        qual = (q.group(1) if q else "") + (more or "")
        decimals = len(num.split(".")[1]) if "." in num else 0
        add("number", s[a:b].replace(MASK, "").strip(), a, b, value=_int_or_float(v), unit=unit or "",
            qualifier=qual, extra={"mult": mult or "", "decimals": decimals, "mult_only": bool(mult and not tail)})
        consumed.append((a, b))
    # 中文數字 + 單位
    for m in RE_CNUM.finditer(s):
        a, b = m.start(), m.end()
        if _overlaps(consumed, a, b):
            continue
        body, more, unit = m.groups()
        if not re.search(f"[{CN_NUM_CLASS}]", body):
            continue  # 「萬年」「百年」這類沒有數詞的慣用語不抽
        if s[:a].rstrip(" " + MASK).endswith("第"):
            continue
        v = cn2num(body)
        if v is None:
            continue
        if v < 10 and not re.search(r"[十百千萬億兆]", body):
            continue  # 「一生」「兩度」「三部曲」：單字數詞多半是慣用語，不抽
        if unit == "年" and 1500 <= v <= 2100:
            continue
        if unit == "成":
            v, unit = v * 10, "%"
        q = QUAL_PRE.search(s[:a].replace(MASK, ""))
        qual = (q.group(1) if q else "") + (more or "")
        add("number", m.group(0), a, b, value=v, unit=unit, qualifier=qual, extra={"cn": True})
        consumed.append((a, b))
    # 外文專名
    for m in RE_LATIN.finditer(s):
        if _overlaps(consumed, m.start(), m.end()):
            continue
        add("latin_name", m.group(0), m.start(), m.end(), value=m.group(0))
    # 現在式
    pm = RE_PRESENT.search(s)
    if pm:
        add("present_tense", _phrase_after(s, pm.start(), pm.end()), pm.start(), pm.end(), value=pm.group(0))
    # 腳註歸屬
    for at in atoms:
        after = [keys for p, keys in sent.marks if p >= at.end]
        if after:
            at.marks, at.attribution = list(after[0]), "sentence"
        elif sent.para_marks:
            at.marks, at.attribution = list(sent.para_marks), "paragraph"
        at.variants, at.approx_variants = variants_for(at)
    return sorted(atoms, key=lambda x: x.start)


def _phrase_after(s: str, a: int, b: int, cap: int = 8) -> str:
    """關鍵字加後面到標點為止（最多 cap 字），當作要在來源裡找的說法。"""
    tail = re.match(r"[^，。！？；、,.!?;:：「」『』（）()]*", s[b:]).group(0).replace(MASK, "")
    return (s[a:b] + tail[:cap]).strip()


# ── 等價寫法 ───────────────────────────────────────────────────────────────


def year_variants(y: int) -> Tuple[List[str], List[str]]:
    """（確定的寫法, 有歧義的寫法）。沒有「民國」兩字的 88年／八十八年 也可能是時長，對上時標 approx。"""
    out = [str(y), cn_digits(y) + "年"]
    weak: List[str] = []
    if y >= 1912:
        r = y - 1911
        out += [f"民國{r}年", f"民國{r}"] + [f"民國{c}" for c in cn_forms(r)]
        weak += [f"{c}年" for c in cn_forms(r) if r >= 10] + [f"{r}年"]
    return list(dict.fromkeys(out)), [w for w in dict.fromkeys(weak) if w not in out]


def number_variants(v, unit: str, extra: Dict[str, object]) -> Tuple[List[str], List[str]]:
    exact: List[str] = []
    approx: List[str] = []
    if unit == "%":
        fv = f"{v:g}" if isinstance(v, float) else str(v)
        exact += [f"{fv}%"]
        if isinstance(v, int):
            exact += [f"百分之{c}" for c in cn_forms(v)]
            if 10 <= v < 100:
                tens, ones = divmod(v, 10)
                exact.append(f"{DIG[tens]}成" + (DIG[ones] if ones else ""))
        return list(dict.fromkeys(exact)), approx
    if isinstance(v, float):
        exact.append(f"{v:g}{unit}")
        return exact, approx
    if v < 100:
        exact += [f"{v}{unit}"] + [f"{c}{unit}" for c in cn_forms(v)]
        if v == 2:
            exact.append(f"兩{unit}")
        return list(dict.fromkeys(exact)), approx
    if unit and 1500 <= v <= 2100:
        # 「兩千首」的裸寫法 2000 在來源裡多半是年份：這個區間的數字一定要連單位一起找
        exact += [f"{v}{unit}", f"{v:,}{unit}", f"{v:,}"] + [f"{c}{unit}" for c in cn_forms(v)]
        return list(dict.fromkeys(exact)), approx
    exact += [str(v), f"{v:,}"]
    if v >= 10 ** 4:
        w, r = divmod(v, 10 ** 4)
        if r == 0:
            exact += [f"{w}萬", f"{w:,}萬"]
        else:
            exact += [f"{w}萬{r}", f"{w}萬{r:,}"]
            a1 = f"{round(v / 10 ** 4, 1):g}萬"
            if a1 not in exact:
                approx.append(a1)
    if v >= 10 ** 8:
        y, r = divmod(v, 10 ** 8)
        if r == 0:
            exact.append(f"{y}億")
        elif r % 10 ** 4 == 0:
            exact.append(f"{y}億{r // 10 ** 4}萬")
        approx.append(f"{round(v / 10 ** 8, 1):g}億")
    exact += cn_forms(v)
    return list(dict.fromkeys(exact)), [a for a in dict.fromkeys(approx) if a not in exact]


def date_variants(y: Optional[int], m: int, d: int) -> List[str]:
    md = [f"{m}月{d}日"] + [f"{cm}月{cd}日" for cm in cn_forms(m) for cd in cn_forms(d)]
    en = [f"{MONTHS_EN[m - 1]} {d}", f"{d} {MONTHS_EN[m - 1]}"]
    if not y:
        return md + en
    out = [f"{y}年{m}月{d}日", f"{y}/{m}/{d}", f"{y}-{m:02d}-{d:02d}", f"{y}.{m}.{d}", f"{y}/{m:02d}/{d:02d}"]
    out += [f"{MONTHS_EN[m - 1]} {d}, {y}", f"{d} {MONTHS_EN[m - 1]} {y}"]
    if y >= 1912:
        r = y - 1911
        out += [f"民國{r}年{m}月{d}日", f"{r}年{m}月{d}日", f"{r}/{m}/{d}", f"{r}.{m}.{d}"]
    return out


def variants_for(at: Atom) -> Tuple[List[str], List[str]]:
    if at.type == "year":
        if at.unit == "年代":
            y = at.value
            return [f"{y}年代", f"{y}s", f"{str(y)[2:]}年代", f"{cn_digits(y % 100)}年代"], []
        return year_variants(at.value)
    if at.type == "date":
        y, m, d = at.value
        return date_variants(y, m, d), []
    if at.type == "number":
        exact, approx = number_variants(at.value, at.unit, at.extra)
        more = "".join(q for q in "多餘" if q in at.qualifier)
        if more and at.unit:
            # 「兩千多首」：連單位一起找的寫法也要帶上「多」
            exact += [v[: -len(at.unit)] + more + at.unit for v in exact if v.endswith(at.unit)]
        return list(dict.fromkeys(exact)), approx
    if at.type == "ordinal":
        return [f"第{at.value}{at.unit}"] + [f"第{c}{at.unit}" for c in cn_forms(at.value)], []
    return [at.raw], []


# ── 在來源裡找 ─────────────────────────────────────────────────────────────


def _digit_ok(text: str, a: int, b: int) -> bool:
    """數字前後不可緊鄰數字；1,999 裡的 999、2000.5 裡的 2000 不算。"""
    if a > 0:
        c = text[a - 1]
        if c.isdigit():
            return False
        if c in ".," and a >= 2 and text[a - 2].isdigit():
            if c == ".":
                return False
            run = re.match(r"\d+", text[a:])
            if run and len(run.group(0)) == 3:
                return False
    if b < len(text):
        c = text[b]
        if c.isdigit():
            return False
        if c in ".," and b + 1 < len(text) and text[b + 1].isdigit():
            if c == ".":
                return False
            run = re.match(r"\d+", text[b + 1:])
            if run and len(run.group(0)) == 3:
                return False
    return True


CN_BOUND = set("零〇○一二兩三四五六七八九十百千萬億兆廿卅")


def _cn_ok(text: str, a: int, b: int, needle: str) -> bool:
    """中文數字寫法前後不可緊鄰中文數字：「十萬」不能從「五十萬」裡找到，「十一年」不能從「二十一年」裡找到。"""
    if needle[:1] in CN_BOUND and a > 0 and text[a - 1] in CN_BOUND:
        return False
    if needle[-1:] in CN_BOUND and b < len(text) and text[b] in CN_BOUND:
        return False
    return True


def find_all(text: str, needle: str, digit_bound: bool) -> List[int]:
    out, i = [], text.find(needle)
    while i >= 0:
        j = i + len(needle)
        if (not digit_bound or _digit_ok(text, i, j)) and _cn_ok(text, i, j, needle):
            out.append(i)
        i = text.find(needle, i + 1)
    return out


RE_SRC_NUM = re.compile(r"(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?\s*([萬億])?(?!\d)\s*[多餘]?\s*")


def _source_numbers(P: Prepared) -> List[Tuple[float, int, str]]:
    """來源裡的阿拉伯數字（含千分位、萬、億）：(數值, 位置, 後面緊接的文字)。像年份的不收。"""
    if P._nums is None:
        nums = []
        for m in RE_SRC_NUM.finditer(P.M):
            v = float(m.group(1).replace(",", "") + ("." + m.group(2) if m.group(2) else ""))
            after = P.M[m.end():m.end() + 6]
            if not m.group(3) and "," not in m.group(1) and 1500 <= v <= 2100 and float(v).is_integer():
                continue  # 1940、2025 這種多半是年份，不拿來當近似數字
            if m.group(3):
                v *= MULT[m.group(3)]
            nums.append((v, m.start(), after))
        P._nums = nums
    return P._nums


def _precision(at: Atom) -> Optional[float]:
    """文章裡的數字寫到哪一位：22 萬 → 1 萬；2.9 萬 → 1000；13,000 → 1000。"""
    if at.type != "number" or at.unit == "%" or not isinstance(at.value, int) or at.value < 1000:
        return None
    ex = at.extra or {}
    if ex.get("mult") and ex.get("mult_only"):
        return MULT[ex["mult"]] / (10 ** int(ex.get("decimals", 0)))
    v, z = at.value, 0
    while v % 10 == 0 and v:
        v //= 10
        z += 1
    return float(10 ** z) if z >= 2 else None


def locate(at: Atom, P: Prepared) -> Tuple[List[int], str, bool]:
    """回傳（在 P.M 或 P.N 裡的位置, 對上的寫法, 是不是近似）。"""
    if at.type == "quote":
        ok = aq._present(SimpleNamespace(text=at.raw), SimpleNamespace(text=P.N))
        return ([0] if ok else []), (at.raw if ok else ""), False
    if at.type in ("title_work", "superlative", "present_tense"):
        needle = fold(aq.norm(at.raw))
        pos = find_all(P.N, needle, False) if needle else []
        return pos, (at.raw if pos else ""), False
    if at.type == "latin_name":
        low = P.M.lower()
        needle = at.raw.lower()
        pos = [i for i in find_all(low, needle, False)
               if not (i > 0 and low[i - 1].isalpha()) and not (i + len(needle) < len(low) and low[i + len(needle)].isalpha())]
        return pos, (at.raw if pos else ""), False
    for v in at.variants:
        fv = fold(v)
        pos = find_all(P.M, fv, fv[:1].isdigit() or fv[-1:].isdigit())
        if pos:
            return pos, v, False
    for v in at.approx_variants:
        pos = find_all(P.M, fold(v), True)
        if pos:
            return pos, v, True
    p = _precision(at)
    if p:
        # 文章寫整數（22 萬票），來源寫細數（221,839 票）：數值在精度一半內、而且單位一樣才算近似
        hits = [(s, i) for s, i, after in _source_numbers(P)
                if s != at.value and abs(s - at.value) <= p / 2 and (not at.unit or after.startswith(at.unit))]
        if hits:
            s0 = hits[0][0]
            return [i for _, i in hits], f"{_int_or_float(s0):,}（近似）", True
    return [], "", False


STOP_CHARS = set("的了是在和與及也而但就都又被把將為於其這那有一個上下中他她它們之以並從到對向後前時年月日之所等以及或更已曾仍才再")


def pick_keywords(at: Atom, sent_masked: str, P: Prepared, k: int = 3) -> List[str]:
    """從句子挑 2–3 個在來源裡出現次數最少（但至少一次）的片段，排除原子本身與數字。"""
    s = sent_masked[:at.start] + "｜" + sent_masked[at.end:]
    s = fold(s.replace(MASK, "｜"))
    cands: Dict[str, int] = {}
    for m in RE_TITLE_WORK.finditer(s):
        name = fold(aq.norm(m.group(1) or m.group(2) or ""))
        if len(name) >= 2 and name in P.N:
            cands[name] = P.N.count(name)
    for m in RE_LATIN.finditer(s):
        c = P.M.lower().count(m.group(0).lower())
        if c:
            cands[m.group(0)] = c
    for run in RE_HAN_RUN.findall(s):
        for n in (4, 3, 2):
            for i in range(len(run) - n + 1):
                frag = run[i:i + n]
                if all(ch in STOP_CHARS or ch in CN_NUM_CLASS for ch in frag):
                    continue
                if frag in cands:
                    continue
                c = P.count(frag)
                if c:
                    cands[frag] = c
    ranked = sorted(cands.items(), key=lambda kv: (kv[1], -len(kv[0])))
    out: List[str] = []
    spans: List[Tuple[int, int]] = []
    for frag, _ in ranked:
        # 在句子裡位置重疊的片段（民進黨無／進黨無法）其實是同一個詞，只取一個
        at_ = s.find(frag)
        span = (at_, at_ + len(frag)) if at_ >= 0 else (-1, -1)
        if any(frag in o or o in frag for o in out) or (at_ >= 0 and _overlaps(spans, *span)):
            continue
        out.append(frag)
        if at_ >= 0:
            spans.append(span)
        if len(out) >= k:
            break
    return out


def compute_near(at: Atom, positions: List[int], P: Prepared, sent_masked: str) -> Tuple[bool, List[str]]:
    kws = pick_keywords(at, sent_masked, P)
    if not kws:
        return False, []
    low = P.M.lower()
    for kw in kws:
        hay, needle = (low, kw.lower()) if kw.isascii() else (P.M, kw)
        for kp in find_all(hay, needle, False):
            if any(abs(kp - p) <= NEAR_WINDOW for p in positions):
                return True, kws
    return False, kws


def comparable_kind(at: Atom) -> str:
    if at.type in ("year", "date", "number", "latin_name"):
        return "any"
    if at.type == "title_work" and not aq.RE_HAN.search(at.raw):
        return "any"
    return "han"


def judge(at: Atom, defs: Dict[str, str], preps: Dict[str, Prepared], sent_masked: str) -> None:
    """跟 audit-quotes 的 judge 同一套狀態規則：一組腳註裡有一條讀不到，就不能說找不到或掛錯。"""
    kind = comparable_kind(at)

    def look(key: str):
        P = preps.get(defs[key])
        if P is None or not P.comparable(kind):
            return None
        pos, how, approx = locate(at, P)
        return (pos, how, approx, P) if pos else None

    if not at.marks:
        found = [k for k in defs if look(k)]
        at.status = "NO_FOOTNOTE_BUT_IN_SOURCES" if found else "NO_FOOTNOTE"
        at.found_in = found
        if found:
            r = look(found[0])
            at.matched, at.approx = r[1], r[2]
        return
    own = [k for k in at.marks if k in defs]
    hits = []
    for k in own:
        r = look(k)
        if r:
            hits.append((k, r))
    if hits:
        at.status = "HIT"
        at.found_in = [k for k, _ in hits]
        at.matched, at.approx = hits[0][1][1], hits[0][1][2]
        if at.type in ("year", "number"):
            near_any, kws_all = False, []
            for _, (pos, _, _, P) in hits:
                near, kws = compute_near(at, pos, P, sent_masked)
                kws_all += [w for w in kws if w not in kws_all]
                if near:
                    near_any = True
                    break
            at.near, at.keywords = near_any, kws_all
        return
    others = [k for k in defs if k not in at.marks and look(k)]
    unread = [k for k in at.marks if k not in defs or preps.get(defs[k]) is None or not preps[defs[k]].comparable(kind)]
    if not unread and others:
        at.status, at.found_in = "ELSEWHERE", others
    elif not unread:
        at.status = "MISS"
    else:
        at.status = "UNREACHABLE"
        reasons = []
        for k in unread:
            if k not in defs:
                reasons.append(f"[^{k}] 腳註沒有網址或沒有定義")
            else:
                P = preps.get(defs[k])
                why = "未抓" if P is None else (P.reason if not P.ok else "正文太短或不是中文頁")
                reasons.append(f"[^{k}] {why}")
        at.note = "；".join(reasons)
        if others:
            at.found_in = others
            at.note += "；另在 " + "".join(f"[^{k}]" for k in others) + " 的來源找到"


# ── 同篇一致性與算術 ───────────────────────────────────────────────────────


def _year_of(at: Atom) -> Optional[int]:
    if at.type == "year" and at.unit == "年":
        return at.value
    if at.type == "date" and at.value[0]:
        return at.value[0]
    return None


def intra_checks(sents: List[Sentence], per_sent: List[List[Atom]], fm: Dict[str, Tuple[int, str]]):
    entities: Dict[str, Dict[int, List[int]]] = defaultdict(lambda: defaultdict(list))
    names = set()
    for atoms in per_sent:
        for at in atoms:
            if at.type in ("title_work", "latin_name"):
                names.add(at.raw)
    subject = ""
    if "title" in fm:
        subject = re.split(r"[：:｜|，,]", fm["title"][1])[0].strip()
        if 2 <= len(subject) <= 20:
            names.add(subject)
    for sent, atoms in zip(sents, per_sent):
        ys = {_year_of(a) for a in atoms} - {None}
        if not ys:
            continue
        t = fold(sent.text)
        for name in names:
            if fold(name) in t:
                for y in ys:
                    entities[name][y].append(sent.line)
    conflicts = []
    for name, ys in entities.items():
        if len(ys) >= 2:
            conflicts.append({
                "entity": name,
                "is_title_subject": name == subject,
                "years": {str(y): sorted(set(lines)) for y, lines in sorted(ys.items())},
                "broad": len(ys) > 5,
            })
    conflicts.sort(key=lambda c: (c["broad"], c["is_title_subject"], len(c["years"])))
    arith = []
    for sent, atoms in zip(sents, per_sent):
        ys = sorted({_year_of(a) for a in atoms} - {None})
        durs = [a for a in atoms if a.type == "number" and a.unit == "年" and isinstance(a.value, int)]
        if len(ys) < 2 or not durs:
            continue
        diffs = sorted({b - a for i, a in enumerate(ys) for b in ys[i + 1:]})
        for d in durs:
            q = d.qualifier
            if any(x in q for x in ("約", "近", "將近", "大約")):
                ok = any(abs(x - d.value) <= 1 for x in diffs)
            elif any(x in q for x in ("多", "餘", "逾", "超過")):
                ok = any(x >= d.value for x in diffs)
            else:
                ok = d.value in diffs
            if not ok:
                off1 = any(abs(x - d.value) == 1 for x in diffs)
                arith.append({
                    "line": sent.line, "where": sent.where, "sentence": sent.text, "years": ys,
                    "duration": d.raw, "duration_value": d.value, "diffs": diffs,
                    "note": "差 1 年，可能是頭尾算法不同" if off1 else "句中年份相減對不上這個年數",
                })
    return conflicts, arith


# ── 主流程 ─────────────────────────────────────────────────────────────────


def audit_text(
    text: str,
    label: str,
    *,
    fetcher: Optional[Callable[[str], Source]] = None,
    cache_dir: Path = CACHE_DIR,
    network: bool = True,
    workers: int = 6,
    refresh: bool = False,
    fallback_defs_text: Optional[str] = None,
) -> dict:
    t0 = time.time()
    fetcher = fetcher or fetch_light
    defs = aq.parse_defs(text)
    if not defs and fallback_defs_text:
        defs = aq.parse_defs(fallback_defs_text)
    fm, sents = build_sentences(text)
    per_sent = [extract_atoms(s) for s in sents]
    urls = sorted(set(defs.values()))
    preps: Dict[str, Prepared] = {}
    from_cache = 0
    if network and urls:
        cache_dir.mkdir(parents=True, exist_ok=True)
        from_cache = sum(_cache_path(u, cache_dir).exists() and not refresh for u in urls)
        with ThreadPoolExecutor(max_workers=workers) as ex:
            got = list(ex.map(lambda u: aq.cached_fetch(u, cache_dir, fetcher, refresh), urls))
        preps = {u: prepare(s) for u, s in zip(urls, got)}
    atoms: List[Atom] = []
    article_date = (fm.get("lastVerified") or fm.get("date") or (0, ""))[1]
    for sent, sat in zip(sents, per_sent):
        for at in sat:
            if network:
                judge(at, defs, preps, sent.masked)
            else:
                at.status = "NOT_CHECKED" if at.marks else "NO_FOOTNOTE"
            if at.type == "present_tense":
                at.extra = {
                    "article_date": article_date,
                    "source_dates": {k: (preps[defs[k]].date if defs.get(k) in preps else None) for k in at.marks if k in defs},
                }
            atoms.append(at)
    conflicts, arith = intra_checks(sents, per_sent, fm)
    by_status: Dict[str, int] = defaultdict(int)
    for at in atoms:
        by_status[at.status] += 1
    auto_n = sum(a.auto_matched for a in atoms)
    residual = [a for a in atoms if not a.auto_matched]
    high = {"title", "description", "heading"}
    residual.sort(key=lambda a: (0 if a.where in high else 1, TYPE_RANK.get(a.type, 7), STATUS_RANK.get(a.status, 9), a.line))
    unreachable = [
        {"url": u, "reason": P.reason if not P.ok else f"{P.reason}，但正文太短（多半是動態載入頁）",
         "keys": [k for k, v in defs.items() if v == u]}
        for u, P in preps.items() if not P.ok or not P.comparable("any")
    ]
    total = len(atoms)
    return {
        "file": label,
        "elapsed_sec": round(time.time() - t0, 2),
        "footnotes_with_url": len(defs),
        "urls": len(urls),
        "urls_from_cache": from_cache if network else 0,
        "urls_fetched_now": (len(urls) - from_cache) if network else 0,
        "network": network,
        "summary": {
            "atoms": total,
            "by_status": dict(sorted(by_status.items(), key=lambda kv: STATUS_RANK.get(kv[0], 9))),
            "by_type": dict(sorted(_count(a.type for a in atoms).items())),
            "auto_matched": auto_n,
            "auto_match_rate": round(auto_n / total, 3) if total else 0.0,
            "residual": len(residual),
            "no_footnote_ratio": round(sum(a.attribution == "none" for a in atoms) / total, 3) if total else 0.0,
            "unreachable_sources": len(unreachable),
        },
        "unreachable_sources": unreachable,
        "intra_conflicts": conflicts,
        "arithmetic_flags": arith,
        "residual": [_row(a, defs) for a in residual],
        "atoms": [_row(a, defs) for a in atoms],
    }


def _count(it) -> Dict[str, int]:
    d: Dict[str, int] = defaultdict(int)
    for x in it:
        d[x] += 1
    return d


def _row(a: Atom, defs: Dict[str, str]) -> dict:
    r = asdict(a)
    r.pop("start")
    r.pop("end")
    r["urls"] = {k: defs.get(k, "") for k in a.marks}
    r["auto_matched"] = a.auto_matched
    return r


# ── 報告 ───────────────────────────────────────────────────────────────────

STATUS_ZH = {
    "HIT": "所掛來源有",
    "ELSEWHERE": "在別條腳註的來源",
    "MISS": "所掛來源找不到",
    "UNREACHABLE": "來源讀不到",
    "NO_FOOTNOTE": "沒有腳註",
    "NO_FOOTNOTE_BUT_IN_SOURCES": "沒腳註但全篇來源有",
    "NOT_CHECKED": "未比對",
}
TYPE_ZH = {"year": "年份", "date": "日期", "number": "數字", "quote": "引語", "ordinal": "屆次", "superlative": "最高級",
           "title_work": "書名篇名", "latin_name": "外文專名", "present_tense": "現在式"}
FOOTER = ("> 對上只代表字面在來源頁上（年份與數字另要求落在同一件事附近），不代表來源支持這句話；"
          "待判清單是線索，不是判決。")


def render_summary(rep: dict) -> List[str]:
    s = rep["summary"]
    lines = [f"## {rep['file']}", ""]
    lines.append(
        f"原子 {s['atoms']}｜自動對上 {s['auto_matched']}（{s['auto_match_rate']:.0%}）｜待判 {s['residual']}｜"
        f"沒有任何腳註的原子 {s['no_footnote_ratio']:.0%}"
    )
    lines.append("狀態：" + "、".join(f"{k} {v}" for k, v in s["by_status"].items()))
    lines.append("類型：" + "、".join(f"{TYPE_ZH.get(k, k)} {v}" for k, v in s["by_type"].items()))
    if rep["network"]:
        lines.append(
            f"腳註網址 {rep['urls']}（這次實抓 {rep['urls_fetched_now']}、讀快取 {rep['urls_from_cache']}）｜"
            f"讀不到的來源 {s['unreachable_sources']}｜耗時 {rep['elapsed_sec']} 秒"
        )
        for u in rep["unreachable_sources"]:
            lines.append(f"  - {''.join('[^' + k + ']' for k in u['keys'])} {u['reason']}：{u['url']}")
    else:
        lines.append(f"--no-network：只抽原子，沒有比對來源｜耗時 {rep['elapsed_sec']} 秒")
    return lines


def _residual_line(i: int, r: dict) -> str:
    marks = "".join(f"[^{m}]" for m in r["marks"]) or "（無）"
    bits = [f"{i}. L{r['line']}［{r['where']}］{TYPE_ZH.get(r['type'], r['type'])}「{r['raw']}」→ {r['status']}（{STATUS_ZH.get(r['status'], '')}）"]
    detail = [f"腳註 {marks}" + (f"（{r['attribution']}）" if r["marks"] else "")]
    if r["status"] == "HIT" and r["near"] is False:
        detail.append("字面在來源裡，但附近沒有這句話的詞" + (f"（找的詞：{'、'.join(r['keywords'])}）" if r["keywords"] else ""))
    if r["status"] in ("ELSEWHERE", "NO_FOOTNOTE_BUT_IN_SOURCES") and r["found_in"]:
        detail.append("在 " + "".join(f"[^{k}]" for k in r["found_in"]) + " 的來源找到")
    if r["approx"]:
        detail.append(f"近似：{r['matched']}")
    if r["note"]:
        detail.append(r["note"])
    if r["type"] == "present_tense":
        ex = r["extra"]
        detail.append(f"文章查核日 {ex.get('article_date') or '未記'}；來源日期 "
                      + ("、".join(f"[^{k}] {v or '不明'}" for k, v in ex.get("source_dates", {}).items()) or "無"))
    urls = [u for u in r["urls"].values() if u]
    if urls:
        detail.append("網址 " + " ".join(urls[:2]))
    sent = r["sentence"] if len(r["sentence"]) <= 90 else r["sentence"][:90] + "⋯"
    return bits[0] + "\n   " + "｜".join(detail) + f"\n   句：{sent}"


def render_md(rep: dict, limit: Optional[int] = None) -> str:
    out = render_summary(rep)
    res = rep["residual"]
    shown = res if limit is None else res[:limit]
    out += ["", f"### 待判清單（{len(res)} 筆，依風險排序：標題／描述／小標最前，其次引語、屆次、最高級、年份、日期、數字）", ""]
    out += [_residual_line(i + 1, r) for i, r in enumerate(shown)]
    if limit is not None and len(res) > limit:
        out.append(f"⋯另有 {len(res) - limit} 筆，用 --md 看全部")
    if rep["arithmetic_flags"]:
        out += ["", "### 算術對不上（年份相減 vs 文中年數）", ""]
        for f in rep["arithmetic_flags"]:
            out.append(f"- L{f['line']}［{f['where']}］「{f['duration']}」vs 年份 {f['years']}（差值 {f['diffs']}）：{f['note']}")
    if rep["intra_conflicts"]:
        out += ["", "### 同篇一致性線索（同一個名稱跟不同年份同句出現；這是線索不是判決）", ""]
        for c in rep["intra_conflicts"]:
            ys = "；".join(f"{y}（L{','.join(map(str, ls))}）" for y, ls in c["years"].items())
            tag = "（主體名，年份多半是生平時間軸）" if c["is_title_subject"] else ""
            if c["broad"]:
                out.append(f"- {c['entity']}{tag}：{len(c['years'])} 個不同年份，列太多，從略")
            else:
                out.append(f"- {c['entity']}{tag}：{ys}")
    out += ["", FOOTER]
    return "\n".join(out)


# ── 自我測試（不連網，假 fetcher 注入來源文字）───────────────────────────────

SELFTEST_FILLER = "這是一段用來把來源正文撐過最短長度門檻的中文內容，與本案無關。" * 12


def fake_fetcher_from(pages: Dict[str, str]) -> Callable[[str], Source]:
    def f(url: str) -> Source:
        if url not in pages:
            return Source(url, False, "HTTP 404")
        return Source(url, True, "HTTP 200", light(aq.html_to_text(pages[url])))
    return f


def _st_case(body: str, pages: Dict[str, str], defs: str, tmp: Path) -> dict:
    text = "---\ntitle: '測試文章'\ndescription: '測試'\n---\n\n" + body + "\n\n## 參考資料\n\n" + defs
    return audit_text(text, "selftest.md", fetcher=fake_fetcher_from(pages), cache_dir=tmp / "c", workers=2)


def _st_atom(rep: dict, raw_sub: str, type_: Optional[str] = None) -> Optional[dict]:
    for a in rep["atoms"]:
        if raw_sub in a["raw"] and (type_ is None or a["type"] == type_):
            return a
    return None


def selftest() -> int:
    F = SELFTEST_FILLER
    pages = {
        "https://a.example/1": F + "許某於民國88年5月發表聲明，宣布退出民進黨。" + F,
        "https://b.example/2": F + "全縣人口為29,018人，較前一年增加。" + F,
        "https://c.example/3": F + "這座水庫每年供應300萬噸用水，是當地主要水源。" + F,
        "https://d.example/4": F + "另一篇報導：該團體在1987年成立於台北。" + F,
        # 1987 在開頭，句子裡的「團體」「成立」在一千多字之後才出現：字面有，但不在這件事附近
        "https://e.example/5": "1987年。" + F + F + F + "完全不同的話題：海港城市的漁業團體去年成立合作社。",
        "https://f.example/6": F + "他說：我們要把台灣的故事講給世界聽。" + F,
    }
    defs = "\n\n".join(f"[^{k}]: [來源{k}]({u})" for k, u in zip("123456", pages))
    checks: List[Tuple[str, bool, str]] = []
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        r = _st_case("他在 1999 年退出民進黨。[^1]", pages, defs, tmp)
        a = _st_atom(r, "1999", "year")
        checks.append(("民國年換算：1999 對來源的民國88年", bool(a and a["status"] == "HIT" and a["matched"].startswith("民國88")), str(a and (a["status"], a["matched"]))))
        r = _st_case("全縣人口有 2萬9018 人。[^2]", pages, defs, tmp)
        a = _st_atom(r, "2萬9018", "number")
        checks.append(("2萬9018 對 29,018", bool(a and a["status"] == "HIT" and a["near"]), str(a and (a["status"], a["matched"], a["near"]))))
        r = _st_case("這座水庫每年供應三百萬噸用水。[^3]", pages, defs, tmp)
        a = _st_atom(r, "三百萬", "number")
        checks.append(("三百萬 對 300萬", bool(a and a["status"] == "HIT" and a["value"] == 3000000), str(a and (a["status"], a["value"], a["matched"]))))
        r = _st_case("該團體 1987 年成立於台北。[^1]", pages, defs, tmp)
        a = _st_atom(r, "1987", "year")
        checks.append(("ELSEWHERE：所掛 [^1] 沒有，[^4] 有", bool(a and a["status"] == "ELSEWHERE" and "4" in a["found_in"]), str(a and (a["status"], a["found_in"]))))
        r = _st_case("該團體 1987 年成立於台北。[^5]", pages, defs, tmp)
        a = _st_atom(r, "1987", "year")
        checks.append(("near=false：來源有 1987 但不在這件事附近", bool(a and a["status"] == "HIT" and a["near"] is False and not a["auto_matched"]), str(a and (a["status"], a["near"]))))
        r = _st_case("這座水庫每年供應 300 萬噸用水。\n\n另一段沒有腳註，1987 年有人來過。", pages, "[^3]: [x](https://c.example/3)\n\n[^4]: [y](https://d.example/4)", tmp)
        a = _st_atom(r, "1987", "year")
        b = _st_atom(r, "300", "number")
        checks.append(("NO_FOOTNOTE：沒有腳註仍對全篇來源找", bool(a and a["status"] == "NO_FOOTNOTE_BUT_IN_SOURCES" and a["found_in"] == ["4"] and b and b["attribution"] == "none"), str(a and (a["status"], a["found_in"]))))
        r = _st_case("他說：「我們要把台灣的故事唱給整個世界聽」。[^6]", pages, defs, tmp)
        a = _st_atom(r, "我們要把", "quote")
        checks.append(("引語 MISS", bool(a and a["status"] == "MISS"), str(a and a["status"])))
        r = _st_case("他 1920 年畢業後任教，1940 年辭職，教職二十一年。[^2]", pages, defs, tmp)
        fl = r["arithmetic_flags"]
        checks.append(("算術旗標：1920→1940 對「二十一年」", bool(fl and fl[0]["duration_value"] == 21 and 20 in fl[0]["diffs"]), str(fl[:1])))
        r = _st_case("他 1920 年畢業後任教，1940 年辭職，教職二十年。[^2]", pages, defs, tmp)
        checks.append(("算術負控制：1920→1940 對「二十年」不該叫", not r["arithmetic_flags"], str(r["arithmetic_flags"][:1])))
        rendered = render_md(r) + json.dumps(r, ensure_ascii=False)
        checks.append(("輸出不含判定字眼", "通過" not in rendered and "PASS" not in rendered, ""))
    good = sum(ok for _, ok, _ in checks)
    for name, ok, info in checks:
        print(f"{'符合預期' if ok else '不符預期'}｜{name}" + ("" if ok else f"｜實際：{info}"))
    print(f"\n{good}/{len(checks)} 個案例符合預期")
    return 0 if good == len(checks) else 1


# ── 命令列 ─────────────────────────────────────────────────────────────────


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("files", nargs="*", type=Path)
    fmt = ap.add_mutually_exclusive_group()
    fmt.add_argument("--json", action="store_true", help="完整 JSON（含每個原子）")
    fmt.add_argument("--md", action="store_true", help="人讀的待判清單（全部）")
    ap.add_argument("--no-network", action="store_true", help="只抽原子，不抓來源")
    ap.add_argument("--cache-dir", type=Path, default=CACHE_DIR)
    ap.add_argument("--text", type=Path, help="把這個檔的內容當文章內容（例如歷史版本），路徑只用來標示")
    ap.add_argument("--refresh", action="store_true", help="不讀快取，全部重抓")
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--limit", type=int, default=15, help="預設輸出只列前幾筆待判（--md 列全部）")
    ap.add_argument("--selftest", action="store_true", help="跑內建案例（不連網）")
    args = ap.parse_args(argv)
    if args.selftest:
        return selftest()
    if not args.files:
        print("要給至少一個文章路徑（或用 --selftest）", file=sys.stderr)
        return 2
    if args.text and len(args.files) != 1:
        print("--text 只能搭配一個文章路徑", file=sys.stderr)
        return 2
    if args.text and not args.text.is_file():
        print(f"找不到 --text 檔案：{args.text}", file=sys.stderr)
        return 2
    missing = [f for f in args.files if not f.is_file()] if not args.text else []
    if missing:
        print(f"找不到檔案：{', '.join(map(str, missing))}", file=sys.stderr)
        return 2
    reports = []
    for f in args.files:
        if args.text:
            text = args.text.read_text(encoding="utf-8-sig")
            fallback = f.read_text(encoding="utf-8-sig") if f.is_file() else None
            label = f"{f}（內容取自 {args.text}）"
        else:
            text, fallback, label = f.read_text(encoding="utf-8-sig"), None, str(f)
        reports.append(audit_text(text, label, cache_dir=args.cache_dir, network=not args.no_network,
                                  workers=args.workers, refresh=args.refresh, fallback_defs_text=fallback))
    if args.json:
        print(json.dumps(reports, ensure_ascii=False, indent=1))
    elif args.md:
        print("\n\n".join(render_md(r) for r in reports))
    else:
        print("\n\n".join(render_md(r, limit=args.limit) for r in reports))
    return 0


if __name__ == "__main__":
    sys.exit(main())
