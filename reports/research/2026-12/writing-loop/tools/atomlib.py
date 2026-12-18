"""原子抽取與比對的共用邏輯（寫作流程實驗用的原型；之後移植成 article-health 檢查）。

只處理儀器判得了的三類具體細節：
  year   年份（西元四位數、民國 N 年）
  num    帶單位的數字（阿拉伯或中文數字＋單位字）
  quote  「…」引語（引號內 ≥ 8 個中日韓字）
人名、職稱、場景動作是語意判斷，留給查核者。
"""
from __future__ import annotations

import re
import unicodedata

CN_DIGIT = {"零": 0, "〇": 0, "○": 0, "一": 1, "二": 2, "兩": 2, "三": 3, "四": 4, "五": 5,
            "六": 6, "七": 7, "八": 8, "九": 9}
CN_UNIT = {"十": 10, "百": 100, "千": 1000}
CN_BIG = {"萬": 10_000, "億": 100_000_000, "兆": 1_000_000_000_000}
CN_CHARS = "".join(CN_DIGIT) + "".join(CN_UNIT) + "".join(CN_BIG) + "點"

# 單位字：數字後面跟著這些才算「具體數字」
UNITS = (
    "年|個月|月|日|號|天|週|周|小時|分鐘|秒|歲|世紀|"
    "人|位|名|戶|家|間|棟|座|所|隻|頭|種|件|起|次|屆|場|票|席|條|項|篇|本|張|部|首|輛|艘|架|"
    "元|圓|塊|美元|英鎊|日圓|倍|成|％|%|趴|度|"
    "公里|公尺|公分|公頃|坪|甲|噸|公噸|公斤|公克|毫米|度C|℃|級"
)
_ARABIC = r"\d[\d,]*(?:\.\d+)?"
_CN = rf"[{CN_CHARS}]+"
_BIG = r"(?:萬|億|兆)?"
NUM_RX = re.compile(rf"(?<![\d.,{CN_CHARS}])(?P<n>{_ARABIC}|{_CN})\s*(?P<big>(?:多|餘)?{_BIG}(?:多|餘)?)\s*(?P<u>{UNITS})?")
YEAR_RX = re.compile(r"(?<![\d.])(1[5-9]\d\d|20\d\d)(?!\d)")
MINGUO_RX = re.compile(rf"民國\s*(?P<n>\d{{1,3}}|[{CN_CHARS}]{{1,5}})\s*年")
QUOTE_RX = re.compile(r"「([^「」]{6,})」")
CJK_RX = re.compile(r"[\u4e00-\u9fff]")
_PUNCT_RX = re.compile(r"[\s，。、；：！？,.;:!?「」『』（）()\[\]《》〈〉…⋯—\-–·・\"'“”‘’*_]+")


def nfkc(s: str) -> str:
    return unicodedata.normalize("NFKC", s)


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


def _fmt(v) -> str:
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return f"{v:.6g}" if isinstance(v, float) else str(v)


def strip_protected(text: str) -> str:
    """去掉不該被當成正文細節的區塊：frontmatter、腳註定義行、URL、code fence、HTML 標籤、圖片行。"""
    text = re.sub(r"\A---\n.*?\n---\n", "", text, flags=re.S)
    # 正文到附錄為止：延伸閱讀、公開數據、圖片來源、參考資料之後不算正文細節
    m = re.search(r"^(?:\*\*延伸閱讀\*\*|##\s*(?:延伸閱讀|公開數據|圖片來源|參考資料|參考文獻|資料來源))", text, flags=re.M)
    if m:
        text = text[:m.start()]
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    text = re.sub(r"^\[\^[^\]]+\]:.*$", "", text, flags=re.M)
    text = re.sub(r"^!\[.*$", "", text, flags=re.M)
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"\]\([^)]*\)", "]", text)
    text = re.sub(r"https?://\S+", "", text)
    text = re.sub(r"\[\^[^\]]+\]", "", text)
    return text


def extract_atoms(text: str) -> list[dict]:
    """從正文抽出儀器可判的原子。回傳 [{kind, raw, key, pos}]。

    key 是比對用的正規形：year→'y:1979'；num→'n:6.7'（只比數值，單位換寫法不算錯）；quote→去標點後的字串。
    """
    t = nfkc(text)
    atoms, taken = [], []

    def overlaps(a, b):
        return any(a < e and b > s for s, e in taken)

    for m in MINGUO_RX.finditer(t):
        v = to_number(m.group("n"))
        if v is None:
            continue
        atoms.append({"kind": "year", "raw": m.group(0), "key": f"y:{int(v) + 1911}", "pos": m.start()})
        taken.append(m.span())
    for m in QUOTE_RX.finditer(t):
        inner = m.group(1)
        if len(CJK_RX.findall(inner)) < 8:
            continue
        atoms.append({"kind": "quote", "raw": m.group(0), "key": _PUNCT_RX.sub("", inner), "pos": m.start()})
    for m in NUM_RX.finditer(t):
        if overlaps(*m.span()):
            continue
        n, big, u = m.group("n"), m.group("big"), m.group("u")
        has_big = any(c in CN_BIG for c in big) or (not re.match(r"\d", n) and any(c in CN_BIG for c in n) and len(n) > 1)
        if not u and not has_big:
            continue
        if re.search(r"\d\s*$", t[max(0, m.start() - 2):m.start()]):
            continue
        v = to_number(n)
        if v is None:
            continue
        if not re.match(r"\d", n):
            # 純中文數字：單字「一」配量詞多半是泛稱（一個人、一次），不算具體數字
            if n in ("一", "兩") and not big:
                continue
            if n in ("十", "百", "千", "萬") and not big:  # 「十年」留、「百年」「千人」是約數
                if n != "十":
                    continue
        for c in big:
            if c in CN_BIG:
                v = v * CN_BIG[c]
        if u == "年" and isinstance(v, int) and 1500 <= v <= 2100 and not big:
            atoms.append({"kind": "year", "raw": m.group(0), "key": f"y:{v}", "pos": m.start()})
        else:
            atoms.append({"kind": "num", "raw": m.group(0), "key": f"n:{_fmt(v)}", "pos": m.start()})
        taken.append(m.span())
    for m in YEAR_RX.finditer(t):
        if overlaps(*m.span()):
            continue
        atoms.append({"kind": "year", "raw": m.group(0), "key": f"y:{m.group(1)}", "pos": m.start()})
    atoms.sort(key=lambda a: a["pos"])
    return atoms


class SourceIndex:
    """來源文字的比對索引：年份集合、數值集合、去標點全文（比引語用）。"""

    def __init__(self, text: str):
        t = nfkc(text)
        self.flat = _PUNCT_RX.sub("", t)
        self._text = t
        self._pos: dict[str, list[int]] = {}
        self.years, self.nums = set(), set()
        for a in extract_atoms(t):
            if a["kind"] == "year":
                self.years.add(a["key"])
            elif a["kind"] == "num":
                self.nums.add(a["key"])
            if a["kind"] != "quote":
                self._pos.setdefault(a["key"], []).append(a["pos"])
        # 來源裡裸的數字（沒帶我們認得的單位）也算數：表格、英文頁常這樣寫
        for m in re.finditer(r"(?<![\d.])\d[\d,]*(?:\.\d+)?(?![\d])", t):
            v = to_number(m.group(0))
            if v is not None:
                self.nums.add(f"n:{_fmt(v)}")
                self._pos.setdefault(f"n:{_fmt(v)}", []).append(m.start())
                if isinstance(v, int) and 1500 <= v <= 2100:
                    self.years.add(f"y:{v}")
                    self._pos.setdefault(f"y:{v}", []).append(m.start())
        for m in re.finditer(rf"[{CN_CHARS}]{{2,}}", t):
            v = cn_to_number(m.group(0))
            if v is not None:
                self.nums.add(f"n:{_fmt(v)}")
                if isinstance(v, int) and 1500 <= v <= 2100:
                    self.years.add(f"y:{v}")

    def near(self, atom: dict, context: str, window: int = 90, need: int = 4) -> bool:
        """嚴格模式：來源裡出現這個數值的地方，前後 window 字內，要跟稿子那一句共有 need 個以上不同的二字組。"""
        if atom["kind"] == "quote":
            return self.has(atom)
        t = self._text
        ctx = re.sub(r"[^\u4e00-\u9fff]", "", context.replace(atom["raw"], ""))
        grams = {ctx[i:i + 2] for i in range(len(ctx) - 1)}
        if len(grams) < need:
            return self.has(atom)
        for pos in self._pos.get(atom["key"], ()):
            win = t[max(0, pos - window):pos + window]
            if sum(1 for g in grams if g in win) >= need:
                return True
        return False

    def has(self, atom: dict) -> bool:
        k = atom["key"]
        if atom["kind"] == "year":
            if k in self.years:
                return True
            y = int(k[2:])
            return f"n:{y - 1911}" in self.nums and ("民國" in self.flat)
        if atom["kind"] == "num":
            if k in self.nums:
                return True
            # 6.7萬 ↔ 67000、3成 ↔ 30
            try:
                v = float(k[2:])
            except ValueError:
                return False
            for f in (10_000, 100_000_000, 1 / 10_000, 1 / 100_000_000):
                if f"n:{_fmt(v * f)}" in self.nums:
                    return True
            return False
        if atom["kind"] == "quote":
            return self.quote_hit(k)
        return False

    def quote_hit(self, key: str) -> bool:
        if key in self.flat:
            return True
        # 引語中間有省略號：切段，各段都要在
        return False


def quote_segments_hit(raw_inner: str, src: SourceIndex) -> bool:
    segs = [s for s in re.split(r"[…⋯]+|\.\.\.+", nfkc(raw_inner)) if len(CJK_RX.findall(s)) >= 4]
    if not segs:
        return False
    return all(_PUNCT_RX.sub("", s) in src.flat for s in segs)
