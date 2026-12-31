"""atom_provenance_lib — 文章裡的年份／數字／引語，對回 frontmatter `researchReport` 指的研究報告。

atom-provenance 外掛（checks/atom_provenance.py）的判準住在這裡；外掛只負責包成 Violation、
截斷回報條數。全庫量測腳本直接呼叫 `analyze()` 拿未截斷的完整結果。

移植自 reports/research/2026-12/writing-loop/tools/atomlib.py（寫作流程實驗的原型）。
外掛不得 import reports/ 底下的東西，所以邏輯整段搬過來，跟原型的差異列在下方。

## 三類原子（只處理儀器判得了的）

  year   年份：西元四位數（1500–2100）、「民國 N 年」換成西元
  num    帶單位的數字：阿拉伯或中文數字＋單位字（年、人、元、％……），或帶萬／億／兆
  quote  「…」引語：引號內 ≥ quote_min_cjk 個中日韓字，**而且**從閉引號到句末（含句號後
         緊跟的腳註標記）之間有 [^n] 腳註。沒有腳註的「」是強調／術語／scare quote，不算。

人名、職稱、場景動作是語意判斷，不在這裡。

## 兩條規則

  AP1（寬鬆，孤兒候選）：原子的數值在研究報告全文任何地方都找不到。
       數值互通：中文數字↔阿拉伯數字、民國↔西元、萬／億倍率（6.7 萬 ↔ 67000）、N 成 ↔ N×10。
       引語：去標點後逐字找；中間有省略號就切段，每段（≥ 4 字）都要找得到。
  AP2（嚴格，錯綁候選）：數值找得到，但報告裡每一處出現的位置，前後 window 字內跟文章那一句
       共有的中文二字組都不到 min_shared 個。引語不判 AP2。
       文章那一句扣掉原子本身後不到 min_shared 個二字組（太短，沒得比）→ 不判 AP2。

找得到不代表對（年份對、場次錯），AP2 只是把「數值相同、上下文不同」的挑出來給人看。

## 正文範圍（不算原子的地方）

frontmatter、code fence（含 tw-* 資料圖表區塊）、行內 code、HTML 標籤與 HTML 註解、
連結網址與裸網址、腳註標記與腳註定義行、圖片行（`![…](…)`）與緊跟其後的圖說行
（中間最多隔一行空行、以 `_` `*` 或「圖片來源」開頭）、模板標籤「30 秒概覽」、
延伸閱讀／公開數據／圖片來源／參考資料／參考文獻／資料來源區段（從標題到下一個非附錄的 h2）。
遮罩一律「原地換成空白、保留換行」，所以位置與行號跟原檔一致。

## 跟原型 atomlib.py 的差異

1. 原型 `strip_protected` 是刪除＋截斷，位置對不回原檔；這裡改成原地遮罩。
   附錄區段原型是「從第一個附錄標題截到檔尾」，這裡是「到下一個非附錄的 h2」。
2. 原型 NFKC 正規化整串（長度會變）；這裡逐字正規化、展開成多字的字保留原樣，長度不變。
3. 原型 `.near()` 只認一部分出現位置：中文數字串、民國換算、萬／億倍率找到的數值
   `.has()` 算找得到、`.near()` 卻沒有位置可比，必判錯綁。這裡每一條 `.has()` 接受的路徑
   都記位置，AP2 一定有窗可看。
4. 原型的引語原子只看長度；這裡加上「要有腳註」（scare quote 不算），規則見上。
5. 純中文數字、沒有單位、以 百／千／萬／億／兆 開頭的（萬一、千萬別）是成語不是數字，跳過；
   單字「零」配量詞（零件、零食）也跳過。
6. 原型註解寫「3 成 ↔ 30」但沒做；這裡做了（只限單位是「成」）。
7. 比對窗口改成以數字整段為中心：[起點 − window, 終點 + window]（原型是 [起點 ± window]）。
8. 原型只遮圖片行；這裡連圖說行（圖片的拍攝年份、重製版年份、授權版本）與「30 秒概覽」
   模板標籤一起遮掉。

沿用原型、刻意沒改的寬鬆處：萬／億倍率是雙向互通（「兩萬」也對得到報告裡任何一個裸的 2），
報告裡的網址、日期、腳註編號裡的數字也算「找得到」。所以小數字、整萬整億的數幾乎不會是 AP1，
會落到 AP2 由上下文判。
"""

from __future__ import annotations

import os
import re
import unicodedata
from dataclasses import dataclass, field
from functools import lru_cache
from typing import Any

from .langs import TRANSLATION_LANGS

DEFAULT_WINDOW = 90
DEFAULT_MIN_SHARED = 4
DEFAULT_QUOTE_MIN_CJK = 8
QUOTE_SEGMENT_MIN_CJK = 4

CN_DIGIT = {"零": 0, "〇": 0, "○": 0, "一": 1, "二": 2, "兩": 2, "三": 3, "四": 4, "五": 5,
            "六": 6, "七": 7, "八": 8, "九": 9}
CN_UNIT = {"十": 10, "百": 100, "千": 1000}
CN_BIG = {"萬": 10_000, "億": 100_000_000, "兆": 1_000_000_000_000}
CN_CHARS = "".join(CN_DIGIT) + "".join(CN_UNIT) + "".join(CN_BIG) + "點"

# 單位字：數字後面跟著這些才算「具體數字」（原型原封搬來）
UNITS = (
    "年|個月|月|日|號|天|週|周|小時|分鐘|秒|歲|世紀|"
    "人|位|名|戶|家|間|棟|座|所|隻|頭|種|件|起|次|屆|場|票|席|條|項|篇|本|張|部|首|輛|艘|架|"
    "元|圓|塊|美元|英鎊|日圓|倍|成|％|%|趴|度|"
    "公里|公尺|公分|公頃|坪|甲|噸|公噸|公斤|公克|毫米|度C|℃|級"
)
_ARABIC = r"\d[\d,]*(?:\.\d+)?"
_CN = rf"[{CN_CHARS}]+"
_BIG = r"(?:萬|億|兆)?"
NUM_RX = re.compile(
    rf"(?<![\d.,{CN_CHARS}])(?P<n>{_ARABIC}|{_CN})\s*(?P<big>(?:多|餘)?{_BIG}(?:多|餘)?)\s*(?P<u>{UNITS})?"
)
YEAR_RX = re.compile(r"(?<![\d.])(1[5-9]\d\d|20\d\d)(?!\d)")
MINGUO_RX = re.compile(rf"民國\s*(?P<n>\d{{1,3}}|[{CN_CHARS}]{{1,5}})\s*年")
QUOTE_RX = re.compile(r"「([^「」\n]{6,})」")
CJK_RX = re.compile(r"[\u4e00-\u9fff]")
_NON_CJK_RX = re.compile(r"[^\u4e00-\u9fff]")
_PUNCT_RX = re.compile(r"[\s，。、；：！？,.;:!?「」『』（）()\[\]《》〈〉…⋯—\-–·・\"'“”‘’*_]+")
_BARE_ARABIC_RX = re.compile(r"(?<![\d.])\d[\d,]*(?:\.\d+)?(?![\d])")
_CN_RUN_RX = re.compile(rf"[{CN_CHARS}]{{2,}}")
_ELLIPSIS_RX = re.compile(r"[…⋯]+|\.\.\.+")

_FOOTNOTE_REF_RX = re.compile(r"\[\^[^\]\n]+\]")
_FOOTNOTE_DEF_LINE_RX = re.compile(r"^\s*\[\^[^\]\n]+\]:")
_IMAGE_LINE_RX = re.compile(r"^\s*!\[")
_HTML_COMMENT_RX = re.compile(r"<!--.*?-->", re.S)
_URL_RX = re.compile(r"https?://\S+")
_APPENDIX_HEAD_RX = re.compile(
    r"^(?:##\s*(?:延伸閱讀|公開數據|圖片來源|參考資料|參考文獻|資料來源)|\*\*延伸閱讀\*\*)"
)
_H2_RX = re.compile(r"^#{1,2}\s")
# 圖說：緊跟在圖片行後（中間最多一行空行）的斜體行或「圖片來源」行，是圖片的一部分
_CAPTION_LINE_RX = re.compile(r"^(?:\\?_(?![_\s])|\\?\*(?![*\s])|圖片來源)")
# 「**30 秒概覽：**」是全站模板標籤，不是數字細節
_OVERVIEW_LABEL_RX = re.compile(r"30\s*秒概覽")
_TRAILING_REFS_RX = re.compile(r"(?:\s*\[\^[^\]\n]+\])+")

# 句子邊界：NFKC 之後全形！？會變成半形，兩種都收。半形句點不收（小數點）。
_SENT_END = set("。！？!?\n")

_IDIOM_LEAD = set("百千萬億兆")


# ── 數字 ────────────────────────────────────────────────────────────────────


@lru_cache(maxsize=4096)
def _nfkc_char(c: str) -> str:
    if c == "臺":  # 臺／台異體：來源寫臺、文章寫台是同一個字，不算引語走樣
        return "台"
    n = unicodedata.normalize("NFKC", c)
    return n if len(n) == 1 else c


def nfkc_same_len(s: str) -> str:
    """逐字 NFKC（全形數字／標點轉半形），展開成多字的字保留原樣 → 長度與位置不變。"""
    if s.isascii():
        return s
    return "".join(c if c < "\x80" else _nfkc_char(c) for c in s)


def cn_to_number(s: str):
    """中文數字字串 → 數值；不像數字就回 None。支援位值（一千二百）、逐位（二〇〇二）、小數（六點七）。"""
    if not s:
        return None
    if "點" in s:
        a, _, b = s.partition("點")
        ia = cn_to_number(a) if a else 0
        if ia is None or not b or any(c not in CN_DIGIT for c in b):
            return None
        return float(f"{int(ia)}." + "".join(str(CN_DIGIT[c]) for c in b))
    if all(c in CN_DIGIT for c in s):
        return int("".join(str(CN_DIGIT[c]) for c in s))
    total, section, num = 0, 0, 0
    for c in s:
        if c in CN_DIGIT:
            num = CN_DIGIT[c]
        elif c in CN_UNIT:
            section += (num or 1) * CN_UNIT[c]
            num = 0
        elif c in CN_BIG:
            total += (section + num or 1) * CN_BIG[c]
            section, num = 0, 0
        else:
            return None
    return total + section + num


def to_number(raw: str):
    raw = raw.replace(",", "")
    if re.fullmatch(r"\d+(?:\.\d+)?", raw):
        return float(raw) if "." in raw else int(raw)
    return cn_to_number(raw)


def fmt_number(v) -> str:
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return f"{v:.6g}" if isinstance(v, float) else str(v)


# ── 原子 ────────────────────────────────────────────────────────────────────


@dataclass
class Atom:
    kind: str  # year / num / quote
    raw: str
    key: str  # 'y:1979' / 'n:6.7' / 去標點後的引語
    start: int
    end: int
    unit: str = ""


def extract_numeric(t: str) -> list[Atom]:
    """年份與帶單位數字（原型 extract_atoms 的 minguo / num / year 三段，順序與互斥規則照搬）。

    t 必須已經 nfkc_same_len 過、腳註標記已遮掉。
    """
    atoms: list[Atom] = []
    taken: list[tuple[int, int]] = []

    def overlaps(a: int, b: int) -> bool:
        return any(a < e and b > s for s, e in taken)

    for m in MINGUO_RX.finditer(t):
        v = to_number(m.group("n"))
        if v is None:
            continue
        atoms.append(Atom("year", m.group(0), f"y:{int(v) + 1911}", m.start(), m.end()))
        taken.append(m.span())
    for m in NUM_RX.finditer(t):
        if overlaps(*m.span()):
            continue
        n, big, u = m.group("n"), m.group("big"), m.group("u")
        is_cn = not re.match(r"\d", n)
        has_big = any(c in CN_BIG for c in big) or (is_cn and any(c in CN_BIG for c in n) and len(n) > 1)
        if not u and not has_big:
            continue
        if re.search(r"\d\s*$", t[max(0, m.start() - 2):m.start()]):
            continue
        v = to_number(n)
        if v is None:
            continue
        if is_cn:
            # 純中文數字：單字「一」「兩」配量詞多半是泛稱（一個人、一次），不算具體數字
            if n in ("一", "兩") and not big:
                continue
            # 單字「零」配量詞是詞不是數（零件、零食；原型沒有這條）
            if n in ("零", "〇", "○") and not big:
                continue
            if n in ("十", "百", "千", "萬") and not big:  # 「十年」留、「百年」「千人」是約數
                if n != "十":
                    continue
            # 沒單位、以位值字開頭的中文數字是成語（萬一、千萬別），不是數字（原型沒有這條）
            if not u and n[0] in _IDIOM_LEAD:
                continue
        for c in big:
            if c in CN_BIG:
                v = v * CN_BIG[c]
        # 沒有單位時 NUM_RX 尾巴的 \s* 會多吃空白；原子範圍收到單位、萬億字或數字為止
        end = m.end() if u else (m.end("big") if big else m.end("n"))
        raw = t[m.start():end]
        if u == "年" and isinstance(v, int) and 1500 <= v <= 2100 and not big:
            atoms.append(Atom("year", raw, f"y:{v}", m.start(), end, u or ""))
        else:
            atoms.append(Atom("num", raw, f"n:{fmt_number(v)}", m.start(), end, u or ""))
        taken.append(m.span())
    for m in YEAR_RX.finditer(t):
        if overlaps(*m.span()):
            continue
        atoms.append(Atom("year", m.group(0), f"y:{m.group(1)}", m.start(), m.end()))
    atoms.sort(key=lambda a: a.start)
    return atoms


def _sentence_end(t: str, pos: int) -> int:
    e = pos
    while e < len(t) and t[e] not in _SENT_END:
        e += 1
    return e


def sentence_span(t: str, pos: int) -> tuple[int, int]:
    """(start, end)：end 停在句末標點之前（不含）。"""
    s = pos
    while s > 0 and t[s - 1] not in _SENT_END:
        s -= 1
    return s, _sentence_end(t, pos)


_CLOSERS = "」』”）)》〉"


def display_end(t: str, e: int) -> int:
    """給人看的句尾：把句末標點、緊跟的收引號／收括號與腳註標記也吃進來。"""
    if e < len(t) and t[e] in "。！？!?":
        e += 1
    while e < len(t) and t[e] in _CLOSERS:
        e += 1
    m = _TRAILING_REFS_RX.match(t, e)
    return m.end() if m else e


def display_start(t: str, s: int, limit: int) -> int:
    """給人看的句首：跳過上一句留下的收引號、腳註標記與空白（它們屬於上一句）。"""
    while s < limit:
        if t[s] in _CLOSERS or t[s].isspace():
            s += 1
            continue
        m = _FOOTNOTE_REF_RX.match(t, s)
        if m and m.end() <= limit:
            s = m.end()
            continue
        break
    return s


def extract_quotes(t: str, min_cjk: int = DEFAULT_QUOTE_MIN_CJK) -> list[Atom]:
    """帶腳註的直接引語。t 必須**還留著**腳註標記（判斷有沒有腳註要看它）。"""
    out = []
    for m in QUOTE_RX.finditer(t):
        inner = m.group(1)
        if len(CJK_RX.findall(inner)) < min_cjk:
            continue
        tail_end = display_end(t, _sentence_end(t, m.end()))
        if "[^" not in t[m.end():tail_end]:
            continue  # 沒腳註＝scare quote／術語／強調，不當引語原子
        out.append(Atom("quote", m.group(0), _PUNCT_RX.sub("", inner), m.start(), m.end()))
    return out


# ── 文章遮罩 ────────────────────────────────────────────────────────────────


def mask_article(body: str, protected_regions: list[tuple[int, int, str]] | None = None) -> str:
    """不算原子的地方原地換成空白（保留換行），長度不變。腳註標記**不**在這裡遮。"""
    chars = list(body)

    def blank(s: int, e: int) -> None:
        for i in range(max(0, s), min(e, len(chars))):
            if chars[i] != "\n":
                chars[i] = " "

    for s, e, _kind in protected_regions or ():
        blank(s, e)
    text = "".join(chars)
    for m in _HTML_COMMENT_RX.finditer(text):
        blank(m.start(), m.end())
    text = "".join(chars)
    for m in _URL_RX.finditer(text):
        blank(m.start(), m.end())
    text = "".join(chars)

    for m in _OVERVIEW_LABEL_RX.finditer(text):
        blank(m.start(), m.end())
    text = "".join(chars)

    offset = 0
    in_appendix = False
    caption_budget = 0  # 圖片行之後，還容許幾行（含一行空行）找圖說
    for line in text.split("\n"):
        start, end = offset, offset + len(line)
        offset = end + 1
        stripped = line.strip()
        if _APPENDIX_HEAD_RX.match(stripped):
            in_appendix = True
        elif _H2_RX.match(stripped):
            in_appendix = False
        is_image = bool(_IMAGE_LINE_RX.match(line))
        is_caption = False
        if caption_budget and stripped:
            is_caption = bool(_CAPTION_LINE_RX.match(stripped))
            caption_budget = 0
        elif caption_budget:
            caption_budget -= 1
        if is_image:
            caption_budget = 2
        if in_appendix or is_image or is_caption or _FOOTNOTE_DEF_LINE_RX.match(line):
            blank(start, end)
    return "".join(chars)


def _blank_footnote_refs(t: str) -> str:
    return _FOOTNOTE_REF_RX.sub(lambda m: " " * len(m.group(0)), t)


def extract_article_atoms(norm_masked: str, quote_min_cjk: int = DEFAULT_QUOTE_MIN_CJK) -> list[Atom]:
    atoms = extract_quotes(norm_masked, quote_min_cjk)
    atoms += extract_numeric(_blank_footnote_refs(norm_masked))
    atoms.sort(key=lambda a: (a.start, a.kind != "quote"))
    return atoms


# ── 研究報告索引 ─────────────────────────────────────────────────────────────


def _bigrams(s: str) -> set[str]:
    han = _NON_CJK_RX.sub("", s)
    return {han[i:i + 2] for i in range(len(han) - 1)}


class SourceIndex:
    """研究報告的比對索引：每個數值鍵 → 報告裡所有出現位置（start, end），外加去標點全文（比引語）。"""

    def __init__(self, raw_text: str):
        self.raw = raw_text
        t = nfkc_same_len(raw_text)
        self.text = t
        self.flat = _PUNCT_RX.sub("", t)
        self.has_minguo = "民國" in t
        self.pos: dict[str, list[tuple[int, int]]] = {}

        def add(key: str, s: int, e: int) -> None:
            self.pos.setdefault(key, []).append((s, e))

        for a in extract_numeric(t):
            add(a.key, a.start, a.end)
        # 報告裡裸的數字（沒帶認得的單位）也算數：表格、英文頁常這樣寫
        for m in _BARE_ARABIC_RX.finditer(t):
            v = to_number(m.group(0))
            if v is None:
                continue
            add(f"n:{fmt_number(v)}", m.start(), m.end())
            if isinstance(v, int) and 1500 <= v <= 2100:
                add(f"y:{v}", m.start(), m.end())
        for m in _CN_RUN_RX.finditer(t):
            v = cn_to_number(m.group(0))
            if v is None:
                continue
            add(f"n:{fmt_number(v)}", m.start(), m.end())
            if isinstance(v, int) and 1500 <= v <= 2100:
                add(f"y:{v}", m.start(), m.end())

    def _alternates(self, atom: Atom) -> list[str]:
        if atom.kind == "year":
            alts = [atom.key]
            if self.has_minguo:
                y = int(atom.key[2:])
                if y > 1911:
                    alts.append(f"n:{y - 1911}")  # 報告寫「民國 68、69 年」這種沒被整段抽成年份的
            return alts
        if atom.kind == "num":
            try:
                v = float(atom.key[2:])
            except ValueError:
                return [atom.key]
            alts = [atom.key]
            for f in (10_000, 100_000_000, 1 / 10_000, 1 / 100_000_000):  # 6.7 萬 ↔ 67000
                alts.append(f"n:{fmt_number(v * f)}")
            if atom.unit == "成":  # 3 成 ↔ 30（%）
                alts.append(f"n:{fmt_number(v * 10)}")
            return alts
        return []

    def positions(self, atom: Atom) -> list[tuple[int, int]]:
        """數值在報告裡的每一處出現。同一處可能被幾條路徑各記一次（「1968 年」與裸的 1968、
        「民國 68 年」與裸的 68），重疊的區間併成一處。"""
        spans = sorted({sp for k in self._alternates(atom) for sp in self.pos.get(k, ())})
        merged: list[tuple[int, int]] = []
        for s, e in spans:
            if merged and s < merged[-1][1]:
                merged[-1] = (merged[-1][0], max(merged[-1][1], e))
            else:
                merged.append((s, e))
        return merged

    def quote_hit(self, atom: Atom) -> bool:
        if atom.key and atom.key in self.flat:
            return True
        # 引語中間有省略號：切段，每段（≥ 4 字）都要找得到
        inner = atom.raw[1:-1]
        if not _ELLIPSIS_RX.search(inner):
            return False
        segs = [s for s in _ELLIPSIS_RX.split(inner) if len(CJK_RX.findall(s)) >= QUOTE_SEGMENT_MIN_CJK]
        return bool(segs) and all(_PUNCT_RX.sub("", s) in self.flat for s in segs)

    def has(self, atom: Atom) -> bool:
        if atom.kind == "quote":
            return self.quote_hit(atom)
        return bool(self.positions(atom))

    def windows(self, atom: Atom, sentence: str, window: int) -> tuple[int, list[tuple[int, int, int]]]:
        """回傳 (文章句二字組數, [(共同二字組數, start, end)…]，依共同數遞減)。"""
        grams = _bigrams(sentence.replace(atom.raw, ""))
        scored = []
        for s, e in self.positions(atom):
            win = self.text[max(0, s - window):e + window]
            scored.append((sum(1 for g in grams if g in win), s, e))
        scored.sort(key=lambda x: (-x[0], x[1]))
        return len(grams), scored

    def raw_window(self, s: int, e: int, window: int) -> str:
        return self.raw[max(0, s - window):e + window]


@lru_cache(maxsize=16)
def _load_index_cached(path: str, mtime_ns: int, size: int) -> SourceIndex:
    with open(path, encoding="utf-8", errors="replace") as fh:
        return SourceIndex(fh.read())


def load_source_index(path: str) -> SourceIndex | None:
    try:
        st = os.stat(path)
    except OSError:
        return None
    try:
        return _load_index_cached(path, st.st_mtime_ns, st.st_size)
    except OSError:
        return None


# ── 文章層 ──────────────────────────────────────────────────────────────────


def is_excluded_path(path: str) -> bool:
    """翻譯版、`_` 開頭的 hub、memory／diary／reports 不掃（同 quote-fidelity）。"""
    p = str(path)
    if any(f"/knowledge/{lg}/" in p for lg in TRANSLATION_LANGS):
        return True
    if os.path.basename(p).startswith("_") and p.endswith(".md"):
        return True
    if "/memory/" in p or "/diary/" in p or "/reports/" in p:
        return True
    return False


def resolve_report_path(target: Any) -> str | None:
    """frontmatter `researchReport` → 存在的檔案路徑；沒寫、不是字串、找不到都回 None。"""
    rr = target.frontmatter.get("researchReport") if isinstance(target.frontmatter, dict) else None
    if not rr or not isinstance(rr, str):
        return None
    rr = rr.strip()
    if not rr:
        return None
    # 先從文章所在的 repo 往上找（含 reports/ 的那層），再退回 cwd：
    # 在主工作樹跑 worktree 裡的文章時，不能對到主工作樹那份報告。
    d = os.path.dirname(os.path.abspath(str(target.path)))
    for _ in range(6):
        cand = os.path.join(d, rr)
        if os.path.isfile(cand):
            return cand
        d = os.path.dirname(d)
    if os.path.isfile(rr):
        return rr
    return None


@dataclass
class AtomResult:
    atom: Atom
    rule: str  # "ok" / "AP1" / "AP2"
    line: int
    sentence: str  # 文章那一句原文（含句末標點與腳註標記）
    original: str = ""  # 原子在原檔裡的原文（atom.raw 是 NFKC 過的比對用字串）
    n_positions: int = 0  # 數值在報告裡出現幾處
    best_shared: int = 0  # AP2：最好的那一處共有幾個二字組
    sentence_bigrams: int = 0
    windows: list[tuple[int, int, int]] = field(default_factory=list)  # (shared, start, end)


@dataclass
class Analysis:
    report_path: str
    index: SourceIndex
    results: list[AtomResult]

    @property
    def atoms(self) -> int:
        return len(self.results)

    def count(self, rule: str) -> int:
        return sum(1 for r in self.results if r.rule == rule)


def analyze(
    target: Any,
    *,
    window: int = DEFAULT_WINDOW,
    min_shared: int = DEFAULT_MIN_SHARED,
    quote_min_cjk: int = DEFAULT_QUOTE_MIN_CJK,
) -> Analysis | None:
    """完整（不截斷）分析。沒有可讀的 researchReport → None（呼叫端安靜跳過）。"""
    report_path = resolve_report_path(target)
    if report_path is None:
        return None
    index = load_source_index(report_path)
    if index is None:
        return None

    body = target.body
    norm = nfkc_same_len(mask_article(body, target.protected_regions))
    results: list[AtomResult] = []
    for atom in extract_article_atoms(norm, quote_min_cjk):
        s, e = sentence_span(norm, atom.start)
        sentence_norm = _blank_footnote_refs(norm[s:e])
        sentence = body[display_start(body, s, atom.start):display_end(body, e)].strip()
        line = body.count("\n", 0, atom.start) + 1
        original = body[atom.start:atom.end]
        if atom.kind == "quote":
            rule = "ok" if index.has(atom) else "AP1"
            results.append(AtomResult(atom, rule, line, sentence, original=original))
            continue
        n_grams, scored = index.windows(atom, sentence_norm, window)
        if not scored:
            rule = "AP1"
        elif n_grams < min_shared or scored[0][0] >= min_shared:
            rule = "ok"
        else:
            rule = "AP2"
        results.append(
            AtomResult(
                atom,
                rule,
                line,
                sentence,
                original=original,
                n_positions=len(scored),
                best_shared=scored[0][0] if scored else 0,
                sentence_bigrams=n_grams,
                windows=scored,
            )
        )
    return Analysis(report_path=report_path, index=index, results=results)
