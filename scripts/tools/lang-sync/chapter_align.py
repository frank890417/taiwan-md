#!/usr/bin/env python3
"""chapter_align.py — 譯文章節數跟中文對不上時，算出「哪幾章可以原樣沿用、哪幾章要重翻」。

為什麼要這支（issue #2160，OBSERVER-QUEUE #136）：patch-translate.py 原本規定章節數不相等
就整篇重翻。法文〈金馬獎〉舊譯 9 個 `## `、中文 10 個，中文只改了第 63 屆那幾段，結果整篇被
重翻，沒改到的「中國台灣」從 « Taïwan chinois » 變成 « Taipei chinois »。

那份舊譯其實一段內容都沒少，少的是一行 `## ` 標題：第五章的內容完整接在第四章後面。所以
「少一章」要分三種，處置不同：
  整章不見     → 補翻那一章
  標題不見     → 依腳註、圖片與段落類型把併在一起的章切回來，內容原樣沿用，只補標題
  標題被抬高   → 中文的 `###` 被譯成 `##`，降回去，內容原樣沿用

算法（純函式，不呼叫模型、不碰檔案）：
  1. 舊中文 ↔ 舊譯文：照順序對齊。依據是跨語言不變的東西——腳註編號、網址、圖片、tw-* 模組、
     數字——加上篇幅比例。舊中文是譯文 frontmatter 的 sourceCommitSha 那一版。
  2. 舊中文 → 新中文：字面相同的章叫「沒改的章」。章節搬家、插入、刪除都不影響。
  3. 沒改、而且對得起來的章沿用舊譯文；其餘重翻。

「對得起來」刻意從嚴：腳註編號集合、網址、圖片要跟舊中文那一章完全相同。這組線索在全篇獨一無二、
段落類型又逐一相同，才能單獨認定；其餘的章要夾在兩個認定的章之間、而且兩邊章數相同才算。
任何一章不確定就當作要重翻，不猜：接錯章會帶著新的版本號寫出去，之後沒有路徑會回頭看。
腳註定義另外逐條處理：中文那一條沒改、譯文有同編號且網址相同，就沿用。
"""
from __future__ import annotations

import math
import re
from collections import Counter
from dataclasses import dataclass, field
from importlib import import_module

FN_DEF_LINE = re.compile(r"^\[\^([^\]]+)\]:")
FN_REF = re.compile(r"\[\^([^\]]+)\](?!:)")
IMG = re.compile(r"!\[[^\]]*\]\(([^)\s]+)")
FENCE = re.compile(r"^\s*(`{3,}|~{3,})\s*([\w-]*)")
NUM = re.compile(r"\d[\d,.]*\d|\d")
MAX_GROUP = 3            # 最多把幾章併成一組來對
MIN_LEN_FACTOR = 0.45    # 沿用的章，篇幅不得低於全篇平均比例的這個倍數（被截掉半章的不沿用）
MAX_LEN_FACTOR = 2.2
MIN_LEN_SAME_BLOCKS = 0.25   # 段落類型逐一相同時放寬：圖片來源那種章多半是不翻的英文，篇幅長不大


def _urls(text: str) -> Counter:
    # 跟 verify-translation 第 11 項同一把尺，不另抄 regex
    return Counter(import_module("verify-translation").extract_urls(text))


@dataclass
class Chapter:
    heading: str | None
    lines: list[str]                       # 原始行（含標題與腳註定義）
    prose: str = ""                        # 去掉腳註定義
    defs: dict[str, str] = field(default_factory=dict)
    refs: frozenset = frozenset()
    urls: Counter = field(default_factory=Counter)
    imgs: Counter = field(default_factory=Counter)
    weak: Counter = field(default_factory=Counter)
    strong: Counter = field(default_factory=Counter)   # refs＋urls＋imgs
    size: int = 1                          # 篇幅：扣掉網址，圖片來源那種章才比得出來

    @property
    def text(self) -> str:
        return "\n".join(self.lines).strip()


def make(lines: list[str]) -> Chapter:
    heading = lines[0] if lines and lines[0].startswith("## ") else None
    defs, prose = {}, []
    for line in lines:
        m = FN_DEF_LINE.match(line)
        if m:
            defs[m.group(1)] = line
        else:
            prose.append(line)
    p = "\n".join(prose).strip()
    weak = Counter("tw:" + m.group(2) for l in prose if (m := FENCE.match(l)) and m.group(2).startswith("tw-"))
    plain = FN_REF.sub("", re.sub(r"https?://\S+|\]\([^)]*\)", "", p))
    weak.update({n for x in NUM.findall(plain) if len(n := re.sub(r"[.,]", "", x)) >= 3})
    refs, urls, imgs = frozenset(FN_REF.findall(p)), _urls(p), Counter(IMG.findall(p))
    strong = Counter({("ref", r): 1 for r in refs})
    strong.update({("url", u): n for u, n in urls.items()})
    strong.update({("img", i): n for i, n in imgs.items()})
    return Chapter(heading, lines, p, defs, refs, urls, imgs, weak, strong, max(len(plain.strip()), 1))


def split(body_lines: list[str]) -> list[Chapter]:
    """intro（可能沒有）加每個 `## ` 一章；邊界跟 patch-translate.split_chapters 同一套。"""
    cuts = [i for i, l in enumerate(body_lines) if l.startswith("## ")]
    bounds = sorted({0, *cuts, len(body_lines)})
    return [make(body_lines[a:b]) for a, b in zip(bounds, bounds[1:])]


def join(chs: list[Chapter]) -> Chapter:
    return chs[0] if len(chs) == 1 else make([l for c in chs for l in c.lines])


def _overlap(a: Counter, b: Counter) -> float | None:
    union = sum((a | b).values())
    return sum((a & b).values()) / union if union else None


def _score(z: Chapter, t: Chapter, rate: float) -> float:
    strong, weak = _overlap(z.strong, t.strong), _overlap(z.weak, t.weak)
    dist = abs(math.log(t.size / z.size / rate))
    # 兩邊都沒有線索時給中性分，讓篇幅決定；一邊有一邊沒有會落在 0
    return 2 * (0.5 if strong is None else strong) + 0.6 * (0.4 if weak is None else weak) + max(0.0, 1 - dist)


def align(zh: list[Chapter], tr: list[Chapter]) -> list[tuple[list[int], list[int]]]:
    """回 [(舊中文章號, 譯文章號)]。一邊空的代表整章不見或多出來。順序不變、不跳號。"""
    rate = sum(c.size for c in tr) / sum(c.size for c in zh)
    n, m = len(zh), len(tr)
    zg = {(i, a): join(zh[i:i + a]) for i in range(n) for a in range(1, MAX_GROUP + 1) if i + a <= n}
    tg = {(j, b): join(tr[j:j + b]) for j in range(m) for b in range(1, MAX_GROUP + 1) if j + b <= m}
    best: dict[tuple[int, int], tuple[float, tuple | None]] = {(0, 0): (0.0, None)}
    steps = [(1, 1), (1, 0), (0, 1)] + [(k, 1) for k in range(2, MAX_GROUP + 1)] \
        + [(1, k) for k in range(2, MAX_GROUP + 1)]
    for i in range(n + 1):
        for j in range(m + 1):
            if (i, j) not in best:
                continue
            base = best[(i, j)][0]
            for a, b in steps:
                if i + a > n or j + b > m:
                    continue
                if not a or not b:
                    s = -0.3
                else:
                    s = _score(zg[i, a], tg[j, b], rate) - 0.3 * (a + b - 2)
                if (i + a, j + b) not in best or base + s > best[(i + a, j + b)][0] + 1e-9:
                    best[(i + a, j + b)] = (base + s, (i, j))
    out, cur = [], (n, m)
    while cur != (0, 0):
        prev = best[cur][1]
        out.append((list(range(prev[0], cur[0])), list(range(prev[1], cur[1]))))
        cur = prev
    return out[::-1]


def _same_anchors(z: Chapter, t: Chapter) -> bool:
    return z.refs == t.refs and z.urls == t.urls and z.imgs == t.imgs


def _blocks(c: Chapter) -> list[str]:
    """空行分段，程式碼區塊不拆。標題行自己不算（那是要找回來的東西）。"""
    out, cur, fence = [], [], None
    for line in (c.lines[1:] if c.heading else c.lines):
        if FN_DEF_LINE.match(line):
            continue
        m = FENCE.match(line)
        if m and fence is None:
            fence = m.group(1)
        elif fence and line.strip().startswith(fence):
            fence = None
        if not line.strip() and fence is None:
            if cur:
                out.append("\n".join(cur))
            cur = []
        else:
            cur.append(line)
    if cur:
        out.append("\n".join(cur))
    return out


def _kind(block: str) -> str:
    first = block.lstrip()
    if m := FENCE.match(first):
        return "fence:" + m.group(2)
    if first.startswith("!["):
        return "img"
    for mark, name in (("#", "h"), (">", "quote"), ("|", "table"), ("<", "html"), ("---", "hr")):
        if first.startswith(mark):
            return name + (str(len(first) - len(first.lstrip("#"))) if mark == "#" else "")
    return "list" if re.match(r"(?:[-*+]|\d+\.)\s", first) else "p"


def split_merged(zh: list[Chapter], t: Chapter) -> list[str] | None:
    """譯文把 zh 這幾章併成一章（標題不見）。切得回來就回每章的內文，切不準回 None。

    條件：每一段的類型（段落、圖、模組、引言）逐一相同，腳註編號集合、網址、圖片也要跟
    對應的中文章相同。段數對得上但腳註落在別章，就是切不準。"""
    zb, tb = [_blocks(z) for z in zh], _blocks(t)
    if [_kind(b) for bs in zb for b in bs] != [_kind(b) for b in tb]:
        return None
    parts, at = [], 0
    for z, bs in zip(zh, zb):
        part = "\n\n".join(tb[at:at + len(bs)])
        at += len(bs)
        body = make(part.split("\n"))
        if not part or not _same_anchors(z, body):
            return None
        parts.append(part)
    return parts


def demote(z: Chapter, ts: list[Chapter]) -> str | None:
    """中文一章被譯成好幾個 `## `：多出來的是被抬高的 `###` 就降回去，否則回 None。"""
    def h3(text: str) -> int:
        return sum(1 for l in text.split("\n") if l.startswith("### "))
    whole = join(ts)
    if h3(z.prose) != h3(whole.prose) + len(ts) - 1 or not _same_anchors(z, whole):
        return None
    out = [ts[0].prose]
    for t in ts[1:]:
        out.append("#" + t.prose)
    text = "\n\n".join(out)
    if [_kind(b) for b in _blocks(z)] != [_kind(b) for b in _blocks(make(text.split("\n")))]:
        return None
    return text


def _beside_hollow(i: int, zo: list[Chapter], pairs) -> bool:
    """隔壁有一章「只有標題、沒有內文」而且在譯文裡沒有自己的一章（腳註區常是這樣）。這時譯文那行標題
    可能是隔壁的，內容才是這一章的，從內容看不出來。"""
    unpaired = {z for zi, ti in pairs if not len(zi) == len(ti) == 1 for z in zi}
    return any(k in unpaired and not _blocks(zo[k]) for k in (i - 1, i + 1))


@dataclass
class Item:
    """新中文的一章要怎麼處理。"""
    index: int
    action: str               # keep 原樣沿用｜heading 內容沿用只補標題｜translate 重翻
    why: str
    prose: str | None = None  # 沿用的譯文（不含腳註定義；heading 時不含標題）


@dataclass
class Plan:
    items: list[Item]
    defs_keep: dict[str, str]     # 沿用的腳註定義（編號 → 譯文那一行）
    defs_send: list[str]          # 要重翻的腳註編號
    sent_chars: int               # 會送模型的中文字元數
    total_chars: int
    shape: str                    # 舊譯文跟舊中文的落差，給人看
    zh_new: list[Chapter]

    @property
    def ratio(self) -> float:
        return self.sent_chars / max(self.total_chars, 1)


def multiline_defs(lines: list[str]) -> bool:
    """腳註定義底下還有縮排的續行。逐條沿用只搬得動單行定義，遇到就不做。"""
    return any(FN_DEF_LINE.match(a) and b[:1] in (" ", "\t") and b.strip() for a, b in zip(lines, lines[1:]))


def plan(zh_old: list[str], zh_new: list[str], tr_old: list[str]) -> Plan | None:
    """三個參數都是去掉 frontmatter 的行。回 None 代表算不出來，要整篇重翻。"""
    if any(multiline_defs(x) for x in (zh_old, zh_new, tr_old)):
        return None
    zo, zn, tr = split(zh_old), split(zh_new), split(tr_old)
    pairs = align(zo, tr)
    rate = sum(c.size for c in tr) / sum(c.size for c in zo)
    found: dict[int, tuple[str, str, str]] = {}   # 舊中文章號 → (action, 說明, 譯文)
    weak: dict[int, int] = {}                     # 線索不足、待位置確認的 1:1
    fixed = [(-1, -1)]
    seen = Counter(frozenset(c.strong.items()) for c in zo)
    lost, headless, raised = [], [], []

    for zi, ti in pairs:
        if len(zi) == len(ti) == 1:
            z, t = zo[zi[0]], tr[ti[0]]
            factor = t.size / z.size / rate
            if bool(z.heading) != bool(t.heading) or not _same_anchors(z, t):
                continue
            same = [_kind(b) for b in _blocks(z)] == [_kind(b) for b in _blocks(t)]
            if not (MIN_LEN_SAME_BLOCKS if same else MIN_LEN_FACTOR) <= factor <= MAX_LEN_FACTOR:
                continue
            if z.strong and same and seen[frozenset(z.strong.items())] == 1 and not _beside_hollow(zi[0], zo, pairs):
                found[zi[0]] = ("keep", "", t.prose)
                fixed.append((zi[0], ti[0]))
            else:
                weak[zi[0]] = ti[0]
        elif len(zi) > 1 and len(ti) == 1:
            parts = split_merged([zo[i] for i in zi], tr[ti[0]])
            if parts is None or not tr[ti[0]].strong:
                continue
            for k, (i, part) in enumerate(zip(zi, parts)):
                if k:
                    headless.append(i)
                    found[i] = ("heading", "舊譯少了這一章的標題，內容完整", part)
                else:
                    head = tr[ti[0]].heading
                    found[i] = ("keep", "", f"{head}\n\n{part}" if head else part)
            fixed += [(zi[0], ti[0]), (zi[-1], ti[0])]
        elif len(zi) == 1 and len(ti) > 1:
            text = demote(zo[zi[0]], [tr[j] for j in ti])
            if text is not None:
                raised.append(zi[0])
                found[zi[0]] = ("keep", "多出來的 ## 降回 ###", text)
                fixed += [(zi[0], ti[0]), (zi[0], ti[-1])]
        elif not ti:
            lost += zi
    fixed.append((len(zo), len(tr)))
    for i, j in weak.items():
        before = max(p for p in fixed if p[0] < i)
        after = min(p for p in fixed if p[0] > i)
        if i - before[0] == j - before[1] and after[0] - i == after[1] - j:
            found[i] = ("keep", "", tr[j].prose)

    old_by_prose: dict[str, int | None] = {}
    for i, c in enumerate(zo):
        old_by_prose[c.prose] = None if c.prose in old_by_prose else i   # 兩章一字不差就不猜是哪一章
    items, sent = [], 0
    for k, c in enumerate(zn):
        i = old_by_prose.get(c.prose)
        if i is not None and i in found:
            action, why, text = found[i]
            items.append(Item(k, action, why, text))
            sent += len(c.heading or "") if action == "heading" else 0
        else:
            if c.prose not in old_by_prose:
                why = "中文改過或新增"
            elif i in lost:
                why = "舊譯整章不見"
            else:
                why = "舊譯對不起來"
            items.append(Item(k, "translate", why))
            sent += len(c.prose)

    od = {n: d for c in zo for n, d in c.defs.items()}
    td = {n: d for c in tr for n, d in c.defs.items()}
    keep, send = {}, []
    for c in zn:
        for n, d in c.defs.items():
            if od.get(n) == d and n in td and _urls(td[n]) == _urls(d):
                keep[n] = td[n]
            else:
                send.append(n)
                sent += len(d)
    shape = "、".join(s for s in (
        f"整章不見 {len(lost)}" if lost else "", f"標題不見 {len(headless)}" if headless else "",
        f"標題被抬高 {len(raised)}" if raised else "") if s) or f"舊中文 {len(zo)} 章、譯文 {len(tr)} 章"
    total = sum(len(c.prose) + sum(map(len, c.defs.values())) for c in zn)
    return Plan(items, keep, send, sent, total, shape, zn)


def compose(p: Plan, prose: dict[int, str], defs: dict[str, str]) -> list[str]:
    """照新中文的章序組回正文行。prose：重翻或補標題的章；defs：重翻的腳註定義。"""
    out: list[str] = [""]
    all_defs = {**p.defs_keep, **defs}
    for item, zh in zip(p.items, p.zh_new):
        text = prose[item.index] if item.index in prose else item.prose
        if text is None:
            raise ValueError(f"第 [{item.index}] 章沒有譯文")
        if text.strip():
            out += text.strip("\n").split("\n") + [""]
        for n in zh.defs:
            out += [all_defs[n], ""]
    while out and not out[-1].strip():
        out.pop()
    return out
