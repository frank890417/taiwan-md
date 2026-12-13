#!/usr/bin/env python3
"""audit-quotes.py — FACTCHECK-PIPELINE Phase 4：把文章裡掛著腳註的引語拿去比對來源原文。

## 為什麼存在

FACTCHECK-PIPELINE「工具化路徑（待造）」表上的 `audit-quotes`（Phase 4，P2）。Phase 4 的
鐵律是「引號 = 承諾這是原話」，要逐字 Ctrl-F 來源；目前全靠人手 curl。`verify-health-quotes.py`
已經在 /health 的 stances.json 上做同一件事，這支把它推到 knowledge/ 文章的 `[^N]` 腳註。

## 只報告，不當閘門，也永遠不給 ✅

輸出四態，沒有一態叫「通過」——命中不等於支持（REFLEXES #98：命中之後還要問「它在來源裡
是這件事嗎」）：

- `HIT`        引語逐字出現在它所掛腳註的來源頁。只代表「字在那裡」。
- `ELSEWHERE`  不在所掛腳註的來源，卻在同篇另一條腳註的來源裡逐字找到 → 可能掛錯腳註。
- `MISS`       所掛腳註的來源抓得到、是可比對的中文正文，但全文找不到這段引語。
                依 v2.7「查無也要用原文證明」，MISS 是待人讀的線索，不是 HARD-FIX 判決。
- `UNREACHABLE` 所掛來源抓不到、轉回首頁、正文太短（JS 殼）、或不是中文頁（翻譯引語無從逐字比）。

## 判準

- 引語 = 正文裡「…」『…』包住、去掉標點後至少 `--min-chars`（預設 10）個字的片段。
  更短的多半是專名或用語（「緣粉」），不是原話。
- 一段引語歸給**它後面最近的腳註標記**：`…說：「X」。[^3]` → 歸 [^3]；同一行在下一個
  腳註標記之前的引語都歸那一組標記。沒有腳註的引語不比（另計數）。
- 正規化：HTML 去標籤與 script/style、unescape、NFKC（全形英數→半形）、去掉所有空白與
  標點。只比內容字元，不比標點。
- 抓取沿用 article-health `footnote-url` 的瀏覽器標頭、Python 3.13 憑證旗標、中文路徑編碼
  與「轉址回首頁」判定；結果快取在 `.cache/audit-quotes/`。

## 抓不到的錯（限制）

- 換句話說的錯置（引語沒有逐字、只是意思搬錯段落）——這支只看逐字。
- 來源是簡體、日文漢字、或圖片 PDF 掃描：會落在 MISS／UNREACHABLE，要人判。
- 動態載入的頁面（正文在 JS 裡）：多半落在 UNREACHABLE；但影音頁（如中央社 /news/amov/）
  導覽列文字夠長，會被當成可比對正文而落在 MISS。
- 引號不全是原話：專名、強調、作者自己的概括（「抽象機構如何變成人話」）也會被比，落在 MISS。
  2026-12-13 抽 50 條 MISS 判讀，這類約三成。
- 數字不比：同一輪實測，數字的 MISS 一半以上是寫法差異（2萬9018／29,018）、文中自算的年數、
  登錄號被拆段，噪音太高，第一版不收。

用法：
  python3 scripts/tools/audit-quotes.py knowledge/People/某人.md [更多檔案…]
  python3 scripts/tools/audit-quotes.py --json knowledge/People/某人.md
  python3 scripts/tools/audit-quotes.py --pairs knowledge/People/某人.md   # 加印同一腳註多處引用並排
退出碼：0（只報告）；參數錯誤 2。
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import sys
import unicodedata
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Callable

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib.article_health.checks.footnote_url import (  # noqa: E402
    _HEADERS,
    _encode,
    _redirected_home,
    _ssl_context,
)

CACHE_DIR = ROOT / ".cache" / "audit-quotes"
MIN_SOURCE_HAN = 200  # 正文少於這麼多漢字 → 當作抓不到正文（JS 殼、轉址頁、登入牆）

RE_DEF = re.compile(r"^\[\^([^\]]+)\]:\s*(.*)$", re.M)
RE_DEF_URL = re.compile(r"\]\((https?://[^)\s]+)\)")
RE_MARKS = re.compile(r"(?:\[\^[^\]]+\])+")
RE_ONE_MARK = re.compile(r"\[\^([^\]]+)\]")
RE_QUOTE = re.compile(r"「([^「」]+)」|『([^『』]+)』")
RE_SENTENCE = re.compile(r"[^。！？]*[。！？]+[」』”）)]*|[^。！？]+$")
RE_HAN = re.compile(r"[㐀-鿿]")
RE_SCRIPT = re.compile(r"<(script|style|noscript)\b.*?</\1>", re.S | re.I)
RE_TAG = re.compile(r"<[^>]+>")
RE_CHARSET = re.compile(rb"charset=[\"']?([A-Za-z0-9_-]+)", re.I)


# ── 正規化 ──────────────────────────────────────────────────────────────────


def norm(s: str) -> str:
    """只留內容字元：NFKC 後去掉所有空白、標點、符號。"""
    s = unicodedata.normalize("NFKC", html.unescape(s))
    return "".join(ch for ch in s if unicodedata.category(ch)[0] in "LN")


def html_to_text(raw: str) -> str:
    return html.unescape(RE_TAG.sub(" ", RE_SCRIPT.sub(" ", raw)))


# ── 抓取 ────────────────────────────────────────────────────────────────────


@dataclass
class Source:
    url: str
    ok: bool
    reason: str = ""
    text: str = ""  # 已正規化

    @property
    def comparable(self) -> bool:
        return self.ok and len(RE_HAN.findall(self.text)) >= MIN_SOURCE_HAN


def _decode(body: bytes, header_charset: str | None) -> str:
    # 頁面有宣告編碼就照宣告解，個別壞位元組換成替換字元；不往下試 big5，
    # 免得一個壞位元組讓整頁 UTF-8 被解成亂碼、引語全變 MISS。
    m = RE_CHARSET.search(body[:4096])
    declared = header_charset or (m.group(1).decode("ascii", "ignore") if m else None)
    if declared:
        try:
            return body.decode(declared, "replace")
        except LookupError:
            pass
    for enc in ("utf-8", "big5", "gb18030"):
        try:
            return body.decode(enc)
        except UnicodeDecodeError:
            continue
    return body.decode("utf-8", "replace")


TRANSIENT_PREFIXES = (
    "HTTP 429", "HTTP 5", "Timeout", "TimeoutError", "URLError", "RemoteDisconnected",
    "ConnectionResetError", "ConnectionRefusedError", "IncompleteRead", "SSLError", "SSLEOFError",
)


def is_transient(src: Source) -> bool:
    """限流、5xx、逾時、連線中斷：下次可能就好了，不寫進快取。"""
    return not src.ok and src.reason.startswith(TRANSIENT_PREFIXES)


def fetch_url(url: str, timeout: float = 20.0, retries: int = 2) -> Source:
    """GET 一次；HTTP 429 依 Retry-After（上限 20 秒）等待後重試。"""
    import time

    for attempt in range(retries + 1):
        src, retry_after = _fetch_once(url, timeout)
        if src.reason != "HTTP 429" or attempt == retries:
            return src
        time.sleep(min(20.0, retry_after or 5.0 * (attempt + 1)))
    return src


# 維基媒體的 User-Agent 規範要求爬蟲用可辨識的 UA；冒充瀏覽器反而一律 429
# （2026-12-13 實測〈台灣鄉土文學論戰〉：瀏覽器 UA 429、下面這個 UA 200）。
_WIKIMEDIA_HOSTS = ("wikipedia.org", "wiktionary.org", "wikisource.org", "wikimedia.org", "wikiquote.org")
_WIKIMEDIA_UA = "TaiwanMdAuditQuotes/0.1 (https://github.com/frank890417/taiwan-md; scripts/tools/audit-quotes.py)"


def _headers_for(url: str) -> dict[str, str]:
    from urllib.parse import urlsplit

    host = (urlsplit(url).hostname or "").lower()
    if host.endswith(_WIKIMEDIA_HOSTS):
        return {**_HEADERS, "User-Agent": _WIKIMEDIA_UA}
    return _HEADERS


def _fetch_once(url: str, timeout: float) -> tuple[Source, float | None]:
    import urllib.error
    import urllib.request

    try:
        req = urllib.request.Request(_encode(url), headers=_headers_for(url))
        with urllib.request.urlopen(req, timeout=timeout, context=_ssl_context()) as resp:
            if _redirected_home(url, resp.geturl()):
                return Source(url, False, f"轉址回首頁 → {resp.geturl()}"), None
            ctype = resp.headers.get("Content-Type", "")
            if "pdf" in ctype.lower() or url.lower().endswith(".pdf"):
                return Source(url, False, "PDF（不解析）"), None
            body = resp.read(8_000_000)
            text = _decode(body, resp.headers.get_content_charset())
            return Source(url, True, f"HTTP {resp.status}", norm(html_to_text(text))), None
    except urllib.error.HTTPError as e:
        ra = e.headers.get("Retry-After", "") if e.headers else ""
        return Source(url, False, f"HTTP {e.code}"), (float(ra) if ra.isdigit() else None)
    except Exception as e:  # noqa: BLE001 — 網路錯誤一律記成抓不到，不中斷整份報告
        return Source(url, False, type(e).__name__), None


def cached_fetch(
    url: str, cache_dir: Path = CACHE_DIR, fetcher: Callable[[str], Source] = fetch_url, refresh: bool = False
) -> Source:
    """快取存的是正規化後的正文；改了 norm() 要用 --refresh 重抓。"""
    cache_dir.mkdir(parents=True, exist_ok=True)
    p = cache_dir / (hashlib.sha1(url.encode("utf-8")).hexdigest() + ".json")
    if p.exists() and not refresh:
        try:
            return Source(**json.loads(p.read_text(encoding="utf-8")))
        except (ValueError, TypeError):
            pass  # 快取檔壞了就重抓
    src = fetcher(url)
    if not is_transient(src):
        p.write_text(json.dumps(asdict(src), ensure_ascii=False), encoding="utf-8")
    return src


# ── 文章解析 ────────────────────────────────────────────────────────────────


@dataclass
class Quote:
    line: int
    text: str
    marks: list[str]
    status: str = ""
    found_in: list[str] = field(default_factory=list)
    note: str = ""


def parse_defs(text: str) -> dict[str, str]:
    """腳註編號 → 第一個網址（沒有網址的腳註不收）。"""
    out: dict[str, str] = {}
    for key, rest in RE_DEF.findall(text):
        m = RE_DEF_URL.search(rest)
        if m:
            out[key] = m.group(1)
    return out


def _body_lines(text: str):
    lines = text.split("\n")
    i = 0
    if lines and lines[0].strip() == "---":
        i = 1
        while i < len(lines) and lines[i].strip() != "---":
            i += 1
        i += 1
    fence = False
    for n in range(i, len(lines)):
        s = lines[n]
        if s.lstrip().startswith("```"):
            fence = not fence
            continue
        if fence or RE_DEF.match(s):
            continue
        yield n + 1, s


RE_MD_LINK = re.compile(r"!?\[([^\]]*)\]\([^)]*\)")
RE_WIKILINK = re.compile(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]")


def display_text(s: str) -> str:
    """把引語裡的 Markdown 連結、wikilink、HTML 標籤還原成讀者看到的字。"""
    s = RE_WIKILINK.sub(r"\1", s)
    s = RE_MD_LINK.sub(r"\1", s)
    return RE_TAG.sub("", s)


def extract_quotes(text: str, min_chars: int = 10) -> tuple[list[Quote], int]:
    """回傳（掛著腳註的引語, 沒掛腳註而略過的引語數）。"""
    atoms: list[Quote] = []
    uncited = 0
    for lineno, line in _body_lines(text):
        pos = 0
        segments: list[tuple[str, list[str]]] = []
        for m in RE_MARKS.finditer(line):
            segments.append((line[pos : m.start()], RE_ONE_MARK.findall(m.group(0))))
            pos = m.end()
        tail = line[pos:]
        for seg, marks in segments:
            for q in RE_QUOTE.finditer(seg):
                body = display_text(q.group(1) or q.group(2))
                if len(norm(body)) >= min_chars:
                    atoms.append(Quote(lineno, body, marks))
        for q in RE_QUOTE.finditer(tail):
            body = display_text(q.group(1) or q.group(2))
            if len(norm(body)) >= min_chars:
                uncited += 1
    return atoms, uncited


# ── 判定 ────────────────────────────────────────────────────────────────────


RE_ELLIPSIS = re.compile(r"[⋯…]+|\.{3,}")


def _fold(s: str) -> str:
    return s.replace("臺", "台")


def _present(atom: Quote, src: Source) -> bool:
    # 引語裡用「⋯⋯」標示省略：拆段，每段都要依序出現在來源裡
    pieces = [_fold(norm(p)) for p in RE_ELLIPSIS.split(atom.text)]
    text = _fold(src.text)
    pos = 0
    for p in (p for p in pieces if p):
        i = text.find(p, pos)
        if i < 0:
            return False
        pos = i + len(p)
    return True


def judge(atoms: list[Quote], defs: dict[str, str], sources: dict[str, Source]) -> None:
    for a in atoms:
        own = [k for k in a.marks if k in defs]
        own_src = [sources[defs[k]] for k in own]
        if any(s.comparable and _present(a, s) for s in own_src):
            a.status = "HIT"
            a.found_in = [k for k in own if sources[defs[k]].comparable and _present(a, sources[defs[k]])]
            continue
        others = [k for k in defs if k not in a.marks and sources[defs[k]].comparable and _present(a, sources[defs[k]])]
        # 同一組腳註（[^2][^3]）只要有一條讀不到——打不開、正文太短、或根本沒有網址（紙本書）——
        # 引語就可能在那一條裡，不能說「沒有」或「掛錯」（鄉土文學論戰 [^20] 維基 429 的教訓）。
        unread = [k for k in a.marks if k not in defs or not sources[defs[k]].comparable]
        if not unread and others:
            a.status, a.found_in = "ELSEWHERE", others
        elif not unread:
            a.status = "MISS"
        else:
            a.status = "UNREACHABLE"
            reasons = []
            for k in unread:
                if k not in defs:
                    reasons.append(f"[^{k}] 腳註沒有網址")
                else:
                    src = sources[defs[k]]
                    reasons.append(f"[^{k}] {src.reason if not src.ok else '正文太短或非中文'}")
            a.note = "；".join(reasons)
            if others:
                a.found_in = others
                a.note += "；另在 " + "".join(f"[^{k}]" for k in others) + " 的來源找到"


# ── 報告 ────────────────────────────────────────────────────────────────────


def audit_file(path: Path, args, fetcher: Callable[[str], Source] = fetch_url, cache_dir: Path = CACHE_DIR) -> dict:
    text = path.read_text(encoding="utf-8-sig")
    defs = parse_defs(text)
    atoms, uncited = extract_quotes(text, args.min_chars)
    # 判 ELSEWHERE 要看同篇所有來源，所以有引語就抓全部腳註網址
    need = sorted(set(defs.values())) if atoms else []
    refresh = getattr(args, "refresh", False)
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        fetched = dict(zip(need, ex.map(lambda u: cached_fetch(u, cache_dir, fetcher, refresh), need)))
    judge(atoms, defs, fetched)
    return {
        "file": str(path),
        "footnotes_with_url": len(defs),
        "sources_fetched": len(fetched),
        "sources_comparable": sum(s.comparable for s in fetched.values()),
        "uncited_quotes": uncited,
        "quotes": [asdict(a) for a in atoms],
        "pairs": _pairs(text) if args.pairs else [],
    }


def _pairs(text: str) -> list[dict]:
    """同一腳註被引用兩次以上：把各處引用句與定義行並排，交人對讀（不打分）。"""
    defs = dict(RE_DEF.findall(text))
    uses: dict[str, list[tuple[int, str]]] = defaultdict(list)
    for lineno, line in _body_lines(text):
        pos = 0
        for m in RE_MARKS.finditer(line):
            seg = line[pos : m.start()].strip()
            # 句末標點後面的收引號（。」』）歸前一句，免得最後一句只剩「』」」
            sents = [s for s in RE_SENTENCE.findall(seg) if len(norm(s)) >= 4]
            for k in RE_ONE_MARK.findall(m.group(0)):
                uses[k].append((lineno, (sents[-1] if sents else seg)[-80:]))
            pos = m.end()
    return [{"mark": k, "definition": defs.get(k, ""), "uses": v} for k, v in uses.items() if len(v) >= 2]


def render(report: dict) -> str:
    out = [f"## {report['file']}", ""]
    atoms = report["quotes"]
    cnt = defaultdict(int)
    for a in atoms:
        cnt[a["status"]] += 1
    out.append(
        f"腳註（有網址）{report['footnotes_with_url']}｜抓取 {report['sources_fetched']}，可比對正文 "
        f"{report['sources_comparable']}｜引語 {len(atoms)}："
        + "、".join(f"{k} {cnt[k]}" for k in ("HIT", "ELSEWHERE", "MISS", "UNREACHABLE") if cnt[k])
        + f"｜沒掛腳註的引語 {report['uncited_quotes']}（不比）"
    )
    out.append("")
    for a in atoms:
        if a["status"] == "HIT":
            continue
        marks = "".join(f"[^{m}]" for m in a["marks"])
        extra = ""
        if a["status"] == "ELSEWHERE":
            extra = " → 在 " + "".join(f"[^{k}]" for k in a["found_in"]) + " 的來源找到"
        elif a["note"]:
            extra = f"（{a['note']}）"
        shown = a["text"] if len(a["text"]) <= 60 else a["text"][:60] + "⋯"
        out.append(f"- L{a['line']} {a['status']} {marks}「{shown}」{extra}")
    for p in report["pairs"]:
        out.append(f"\n### [^{p['mark']}] 被引用 {len(p['uses'])} 次")
        out.append(f"定義：{p['definition'][:160]}")
        out += [f"- L{ln}：{s}" for ln, s in p["uses"]]
    out.append("\n> HIT 只代表字在來源頁上，不代表來源支持這句話；MISS 是待人讀的線索，不是判決。")
    return "\n".join(out)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("files", nargs="+", type=Path)
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--pairs", action="store_true", help="加印同一腳註多處引用並排")
    ap.add_argument("--min-chars", type=int, default=10)
    ap.add_argument("--refresh", action="store_true", help="不讀快取，全部重抓")
    ap.add_argument("--workers", type=int, default=6)
    args = ap.parse_args(argv)
    missing = [f for f in args.files if not f.is_file()]
    if missing:
        print(f"找不到檔案：{', '.join(map(str, missing))}", file=sys.stderr)
        return 2
    reports = [audit_file(f, args) for f in args.files]
    if args.json:
        print(json.dumps(reports, ensure_ascii=False, indent=1))
    else:
        print("\n\n".join(render(r) for r in reports))
    return 0


if __name__ == "__main__":
    sys.exit(main())
