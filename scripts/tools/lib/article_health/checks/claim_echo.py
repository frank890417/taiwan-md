"""claim-echo — 同一句話在不同段落又講一次（跨段落複述）。

## 為什麼存在

prose-health 的四十多個維度都在看「一句話／一段話本身」：塑膠句、對位句、
破折號、歐化、後台洩漏。沒有一支在問：

    這一句，文章前面是不是已經講過一次了？

長文分段改寫、多輪 polish、補段落時最容易留下這種殘渣：開場寫過的離世經過，
結尾又逐字貼一次；前段已經給過的統計，後段換個標點再給一次；改寫時把舊句
改壞了，新舊兩個版本同時留在文中。單句看都通順，所以句子層的儀器全綠。

## 判準

- 只比**正文散文**：跳過 frontmatter、標題、blockquote（引語、30 秒概覽、
  圖片授權說明）、圖片、表格、HTML、code fence、腳註定義、純連結清單行，
  以及 `## 參考資料`／延伸閱讀／圖片來源三個區段。
- 以句（。！？）為單位，去掉腳註標記與連結網址後取**中文字元 bigram 集合**
  （中文沒有詞界，bigram 是不靠斷詞的最小比對單位）。
- 兩句**位於不同段落**（空行分段）、各自至少 `min_bigrams` 個 bigram，且 Jaccard
  相似度 ≥ `threshold`（預設 0.6）就算一對。同段內的重複不算（那是修辭，不是殘渣）。
- 每篇只回一筆 WARN（列出前幾對），不逐對刷屏；不進 prose-health score budget。

## 豁免（每一條都來自全庫實跑看到的誤報）

- **圖片來源／授權行**：不一定包在 blockquote（`*圖片來源：…*`、「照片由 X 拍攝，
  採 CC BY-SA 授權」、「檔案：xxx.jpg」），一篇幾張 Commons 圖就有幾行幾乎一樣的說明。
- **導覽列**：「民主化 → 台灣民主轉型 → 大罷免」這種連結清單。
- **數字／英文詞互不包含的平行句**：「第 56 屆金鐘獎」vs「第 59 屆金鐘獎」字元
  幾乎一樣，講的是兩件事。一方的數字是另一方的子集則照算（「1 分 20 秒」⊂
  「80 秒的握手是 1 分 20 秒」是改壞的複述）。
- **結尾段回扣開場**：EDITORIAL §四「核心矛盾 anchor 整篇貫穿」的典範之一，是 30 秒概覽結尾
  與全文最後一句一字不差重複。概覽是 blockquote 本來就跳過；這裡把同樣精神延伸到正文，
  最後一段對正文前三段的呼應不算。結尾重抄中段的句子照算。
- **內容幾乎全在引號裡的句子**：回扣同一句引語是 anchor 手法。

## 校準（2026-12-13，全庫 1,277 篇 zh-TW，門檻 0.6）

53 篇、69 對，由 AI agent 逐對閱讀分類（未經真人覆核）。豁免規則用同一批語料調整，
「誤報 0」是樣本內數字；漏抓率沒有量。

| 類別 | 對數 | 例 |
|---|---|---|
| 單純重複句（改寫殘渣、整段貼兩次） | 53 | AAMA台北搖籃計畫 L91/L100 整段兩次；台灣素食文化 L81/L85；馬英九 L169/L193 |
| 清單重述正文 | 5 | 日月光半導體 L55/L76 |
| 可能是刻意呼應（中段的核心句、引語回扣） | 11 | 中選會制度 L25/L166；宜蘭縣 L91/L238 |
| 誤報 | 0 | （導覽列、圖檔路徑兩類已在校準時加入豁免） |

門檻 0.45 時是 119 篇、166 對，多出來的以「同一事實換句話說」為主，噪音比例
明顯上升，所以預設 0.6；`threshold` 可在 profile options 調。

## 不是什麼

不判斷「該不該重複」。刻意的疊句、正文中段的 anchor 回扣仍會被抓到，
這是預期行為：儀器只負責指出兩句長得幾乎一樣，留不留由人決定。
中段逐字重現 anchor 句一樣會列出；中文數字（第五十六屆／第五十九屆）不在平行句豁免內；
換句話說的複述抓不到。

## 來源

判準源自我們（ChronicleCore）自用寫作掃描器的同名維度，那支掃描器改寫自本 repo 已退役的
quality-scan.sh v3.3。原版比對全文，套在 Taiwan.md 文類上會被腳註、圖說、frontmatter 灌爆，
這裡改為只比正文散文。
"""

from __future__ import annotations

import re
from typing import Any, Iterator

from ..types import FileTarget, Severity, Violation

CHECK_NAME = "claim-echo"
DIMENSION = "prose-quality"
DEFAULT_SEVERITY = Severity.WARN
EDITORIAL_REF = "EDITORIAL.md §四 核心矛盾 anchor 整篇貫穿"
APPLIES_TO = ["zh-TW"]

DEFAULT_THRESHOLD = 0.6
DEFAULT_MIN_BIGRAMS = 10
DEFAULT_MIN_SENTENCE_CHARS = 20
MAX_PAIRS_IN_MESSAGE = 3
OPENING_PARAGRAPHS = 3  # 「開場」= 正文前三段散文

_SKIP_SECTIONS = ("references", "further-reading", "image-sources")

_RE_SKIP_LINE = re.compile(
    r"^(?:#|>|!\[|\||<|\[\^[^\]]+\]:|[-*+]\s*\[[^\]]*\]\([^)]*\)\s*$|_{1,2}[^_]|---|\*\*\*)"
)
# 圖片來源／授權說明不一定包在 blockquote 裡（`*圖片來源：…*`、「照片由 X 拍攝，採 CC BY-SA 授權」），
# 同一篇有幾張 Commons 圖就有幾行幾乎一樣的說明，那是格式不是複述。
_RE_CREDIT_LINE = re.compile(
    r"圖片來源|照片來源|影像來源|圖片作者|照片由.{0,30}(?:拍攝|提供)|Wikimedia Commons|授權[：:]|CC BY"
    r"|\.(?:jpe?g|png|webp|gif|svg)\b"
)
_RE_ITALIC_LINE = re.compile(r"^\*(?!\*)")
# 導覽列「民主化 → 台灣民主轉型 → 大罷免」「延伸：A · B · C」：連結清單不是句子。
# 整行沒有句末標點才當導覽列——「莫那·魯道與瓦歷斯·諾幹」這種正文不能靜默漏掃。
# 間隔號三種碼位全庫都有：U+00B7「·」560 處、U+30FB「・」231 處、U+2027「‧」67 處。
_RE_NAV_LINE = re.compile(r"(?:[^。！？→·・‧｜]*[→·・‧｜]){2}[^。！？]*$")
# 圖片授權豁免只套用在說明長度的行；正文提到「採 CC BY-SA 授權」不能整段跳過。
CREDIT_LINE_MAX_CHARS = 120
# 數字與拉丁字詞：只差年份、屆次、英文名的兩句，中文 bigram 會算成幾乎一樣。
_RE_DISTINCT_TOKEN = re.compile(r"\d+(?:[.,]\d+)*|[A-Za-z][A-Za-z0-9]+")
_RE_QUOTED = re.compile(r"「[^「」]*」|『[^『』]*』|“[^“”]*”")
_RE_FOOTNOTE_REF = re.compile(r"\[\^[^\]]+\]")
_RE_MD_LINK = re.compile(r"\[([^\]]*)\]\([^)]*\)")
_RE_WIKILINK = re.compile(r"\[\[([^\]|]*)(?:\|([^\]]*))?\]\]")
# 句末標點後面緊跟的收引號歸前一句（「…高歌。」），不然引語會被切成兩半。
_RE_SENTENCE = re.compile(r"[^。！？]*[。！？]+[」』”）)]*|[^。！？]+$")
_RE_NON_HAN = re.compile(r"[^㐀-鿿]")


def _bigrams(sentence: str) -> frozenset[str]:
    han = _RE_NON_HAN.sub("", sentence)
    return frozenset(han[i : i + 2] for i in range(len(han) - 1))


def _clean(line: str) -> str:
    line = _RE_FOOTNOTE_REF.sub("", line)
    line = _RE_MD_LINK.sub(r"\1", line)
    line = _RE_WIKILINK.sub(lambda m: m.group(2) or m.group(1), line)
    return line.strip()


def _skip_ranges(target: FileTarget) -> list[tuple[int, int]]:
    return [target.sections[k] for k in _SKIP_SECTIONS if k in target.sections]


def _sentences(target: FileTarget, min_chars: int) -> list[tuple[int, int, str, frozenset[str]]]:
    """(lineno, paragraph_id, sentence, bigrams) for every prose sentence."""
    body = target.body_without_protected()
    skip = _skip_ranges(target)
    out: list[tuple[int, int, str, frozenset[str]]] = []
    para = 0
    in_para = False
    offset = 0
    for lineno, raw in enumerate(body.split("\n"), start=1):
        start = offset
        offset += len(raw) + 1
        line = raw.strip()
        if not line:
            in_para = False
            continue
        if (
            any(a <= start < b for a, b in skip)
            or _RE_SKIP_LINE.match(line)
            or _RE_ITALIC_LINE.match(line)
            or (_RE_CREDIT_LINE.search(line) and len(line) <= CREDIT_LINE_MAX_CHARS)
            or _RE_NAV_LINE.match(line)
        ):
            in_para = False
            continue
        if not in_para:
            para += 1
            in_para = True
        for s in _RE_SENTENCE.findall(_clean(line)):
            s = s.strip()
            if len(s) >= min_chars:
                out.append((lineno, para, s, _bigrams(s)))
    return out


def _tokens_conflict(a: str, b: str) -> bool:
    """兩句都帶數字／英文詞、且誰的都不是對方的子集 → 句型相同的平行句，不是複述。

    「DD52 拿下第 56 屆金鐘獎」vs「未來少女拿下第 59 屆金鐘獎」字元幾乎一樣，
    講的是兩件事。反過來「那次握手是 1 分 20 秒」⊂「那 80 秒的握手是 1 分 20 秒」
    仍算複述（後者只是多塞了一個數字）。
    """
    ta, tb = set(_RE_DISTINCT_TOKEN.findall(a)), set(_RE_DISTINCT_TOKEN.findall(b))
    return bool(ta and tb and not (ta <= tb or tb <= ta))


def _mostly_quoted(sentence: str, min_bigrams: int) -> bool:
    """句子的內容幾乎都在引號裡（「他說：『…』」）→ 回扣引語是 anchor 手法，不算複述。"""
    return len(_bigrams(_RE_QUOTED.sub("", sentence))) < min_bigrams


def find_pairs(
    target: FileTarget,
    threshold: float = DEFAULT_THRESHOLD,
    min_bigrams: int = DEFAULT_MIN_BIGRAMS,
    min_chars: int = DEFAULT_MIN_SENTENCE_CHARS,
) -> list[tuple[float, int, str, int, str]]:
    all_sents = _sentences(target, min_chars)
    # EDITORIAL §核心矛盾 anchor：結尾回扣開場（甚至一字不差）是典範，不是殘渣。
    last_para = all_sents[-1][1] if all_sents else -1
    sents = [s for s in all_sents if len(s[3]) >= min_bigrams]
    pairs: list[tuple[float, int, str, int, str]] = []
    for i, (la, pa, sa, ba) in enumerate(sents):
        for lb, pb, sb, bb in sents[i + 1 :]:
            # 結尾回扣「開場」才是 anchor 手法；結尾重抄中段某句（馬英九 L169→L193
            # 把「1 分 20 秒」改壞成「80 秒的握手是 1 分 20 秒」）照算。
            bookend = pb == last_para and pa <= OPENING_PARAGRAPHS
            if pa == pb or bookend or _tokens_conflict(sa, sb):
                continue
            if _mostly_quoted(sa, min_bigrams) and _mostly_quoted(sb, min_bigrams):
                continue
            union = len(ba | bb)
            if not union:
                continue
            j = len(ba & bb) / union
            if j >= threshold:
                pairs.append((j, la, sa, lb, sb))
    return pairs


def check(target: FileTarget, config: dict[str, Any]) -> Iterator[Violation]:
    opts = config if isinstance(config, dict) else {}
    pairs = find_pairs(
        target,
        threshold=float(opts.get("threshold", DEFAULT_THRESHOLD)),
        min_bigrams=int(opts.get("min_bigrams", DEFAULT_MIN_BIGRAMS)),
        min_chars=int(opts.get("min_sentence_chars", DEFAULT_MIN_SENTENCE_CHARS)),
    )
    if not pairs:
        return

    pairs.sort(key=lambda p: (-p[0], p[1]))
    shown = "；".join(
        f"L{la}「{sa[:24]}⋯」≈ L{lb}（{j:.0%}）" for j, la, sa, lb, _ in pairs[:MAX_PAIRS_IN_MESSAGE]
    )
    more = f"，另有 {len(pairs) - MAX_PAIRS_IN_MESSAGE} 對" if len(pairs) > MAX_PAIRS_IN_MESSAGE else ""
    first = min(pairs, key=lambda p: p[1])
    yield Violation(
        check=CHECK_NAME,
        severity=Severity.WARN,
        message=f"跨段落複述 {len(pairs)} 對：{shown}{more}",
        line=first[1],
        snippet=first[2][:80],
        fix_suggestion=(
            "同一句話在兩個段落都出現：刪掉較弱的那一處，或把後一處改寫成接續的新資訊。"
            "刻意回扣核心矛盾 anchor（EDITORIAL §四）可以保留，由作者判斷。"
        ),
        editorial_ref=EDITORIAL_REF,
    )
