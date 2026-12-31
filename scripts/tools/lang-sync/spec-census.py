#!/usr/bin/env python3
"""spec-census.py — 譯文終點規格 T1–T17 全庫達成率彙總（唯讀）。

為什麼要這支：每條性質各有一支檢查器，散在 lang-sync/ 底下，沒有一個地方能回答
「T1 到 T17 現在全庫各達成幾成」。這支逐條呼叫既有檢查器、解析它們的輸出，
算出「性質 × 語言」的不合格檔數／受檢檔數／達成率。規格定義見
reports/stock-verify-and-babel-overhaul-2026-12-19.md §1.2；每支檢查器怎麼跑、會量錯在哪，
照 reports/pipeline-overhaul-2026-12-19/notes/02-translation-corpus-census.md。

幾條紀律（每一條都有測試在守，tests/test_spec_census.py）：
  - 分母一律是「該語言非 Hub 譯文檔數」（檔名不以 _ 開頭）；Hub 另列。工具自己的分母不同時
    （例如 T6 只算已有譯文、不算缺譯），在格子裡寫明。
  - 檢查器崩潰、逾時、輸出解析不出來：那一格標「沒量成：原因」，整支照跑；沒量成不算合格。
  - 沒有儀器的性質（T5、T14、T16、T17）、沒有詞表的語言：標「無儀器」「此語言無詞表」，不填數字。
  - 工具自述未校準、或筆記 02 記錄會量錯的：格子照算，但標「讀數不可信」與原因。
  - 全程唯讀：status.py 加 --no-write；cross-lang-audit 用 --out 導到暫存目錄；
    sync-translations-json 只用 --check；numeral-magnitude 不加 --fix-split；
    section-parity 不加 --requeue；name-consistency 不用 --rebuild。

用法：
  python3 scripts/tools/lang-sync/spec-census.py                       # 全部語言、全部性質，印人讀總表
  python3 scripts/tools/lang-sync/spec-census.py --langs en,ja --props T1,T3
  python3 scripts/tools/lang-sync/spec-census.py --fast --json out.json --md
  python3 scripts/tools/lang-sync/spec-census.py --jobs 6 --timeout 1800

旗標：
  --langs   只量這些語言（逗號分隔）
  --props   只量這些性質（T1…T17，另有 GATE＝收件閘門重放）
  --json F  完整結果寫成 JSON 檔
  --md      印人讀的總表（列是量尺、欄是語言，格子是達成率；另附全庫合計欄）。
            沒給 --json 時預設就印這個。
  --fast    跳過全庫跑一次超過一分鐘的檢查器（2026-12-19 在本機量的時間），並在輸出標明
  --jobs N  同時跑幾個「檢查器 × 語言」（語言層級平行）
  --timeout 每一次檢查器呼叫的逾時秒數（預設 1800）
  --checker-python  跑檢查器用的直譯器（預設 PATH 上的 python3；lang-sync 的檢查器多數要 3.10+）

只用標準函式庫，python3.9 相容。
"""
from __future__ import annotations

import argparse
import concurrent.futures
import contextlib
import io
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime
from pathlib import Path
from typing import Callable, Dict, List, Optional, Set

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
KNOWLEDGE = REPO / "knowledge"
import sys as _sys

_sys.path.insert(0, str(HERE))
from langs import ALL_TRANSLATION_LANGS  # noqa: E402  語言清單 SSOT bridge（src/config/languages.mjs）

LANGS = [l for l in ALL_TRANSLATION_LANGS if (KNOWLEDGE / l).is_dir()]
FAST_LIMIT_SECS = 60

# 格子狀態
OK = "量成"
NOT_MEASURED = "沒量成"
NO_INSTRUMENT = "無儀器"
NO_LEXICON = "此語言無詞表"
NOT_APPLICABLE = "不適用"
SKIPPED = "跳過"

GATE_BLOCKED = "dispatcher 已擋"
GATE_AFTER = "只有事後檢查"
GATE_NONE = "無儀器"

PROPS = {
    "T1": "frontmatter 用站上同一個解析器解析成功，必填欄位齊全且型別正確",
    "T2": "translatedFrom 指到存在的中文檔；登記表與檔案一致；沒有孤兒，沒有同篇兩個網址",
    "T3": "章節數與層級跟中文相同",
    "T4": "腳註定義與引用一個不少，腳註網址集合跟中文相同",
    "T5": "圖、表格、HTML 區塊、內文連結的數量跟中文相同",
    "T6": "內容新鮮：記錄的來源雜湊等於中文現況",
    "T7": "沒有沒翻的中文殘留",
    "T8": "數字、量級、單位跟中文相同",
    "T9": "幣別正確",
    "T10": "人名、地名跟權威表一致；沒有拿名人填空",
    "T11": "主權用語合該語言指南",
    "T12": "譯文確實是目標語言與目標文字系統，沒有退化重複",
    "T13": "內部連結指得到存在的頁面",
    "T14": "讀起來像該語言母語者寫的",
    "T15": "不該翻的沒有翻：暫不翻清單與未查核原文沒有譯文",
    "T16": "時效：中文內文變動後，各語在時限內恢復新鮮",
    "T17": "已交付：譯文在 origin/main，站上對應網址回 200",
    "GATE": "（不是規格條目）今天的收件閘門重放在存量上會擋幾份",
}

NOTE02 = "reports/pipeline-overhaul-2026-12-19/notes/02-translation-corpus-census.md"
NOTE01 = "reports/pipeline-overhaul-2026-12-19/notes/01-babel-pipeline-as-built.md"


# ───────────────────────────── 資料型別 ─────────────────────────────

class ParseError(Exception):
    """檢查器的輸出解析不出來（格式變了、跑到一半、印了別的東西）。"""


class RunResult:
    """一次檢查器呼叫的結果。error 有值＝沒跑完（逾時、跑不起來、被跳過）。"""

    def __init__(self, key: str, cmd: List[str], rc: Optional[int] = None, stdout: str = "",
                 stderr: str = "", secs: float = 0.0, error: Optional[str] = None,
                 skipped: Optional[str] = None):
        self.key = key
        self.cmd = cmd
        self.rc = rc
        self.stdout = stdout
        self.stderr = stderr
        self.secs = secs
        self.error = error
        self.skipped = skipped
        self._json_cache = None

    def json(self):
        """stdout 裡的 JSON（從第一個 { 或 [ 起算）。解析一次、各語言共用。"""
        if self._json_cache is None:
            text = self.stdout
            starts = [i for i in (text.find("{"), text.find("[")) if i >= 0]
            if not starts:
                raise ParseError("輸出裡沒有 JSON")
            start = min(starts)            # 頂層可能是物件也可能是清單（name-absence --json 是清單）
            try:
                self._json_cache = json.loads(text[start:])
            except ValueError as e:
                raise ParseError(f"JSON 解析失敗：{e}")
        return self._json_cache


class Parsed:
    """解析器回傳：某一個語言的不合格清單。

    fail_paths：不合格檔的 repo 相對路徑（knowledge/<lang>/…）。工具只給數字、不給路徑時用 fail_count。
    checked：分母覆寫（預設是該語言非 Hub 譯文檔數）；有覆寫時 denominator_note 要寫明。
    special：整格不是數字（例如「此語言無詞表」）。"""

    def __init__(self, fail_paths: Optional[Set[str]] = None, fail_count: Optional[int] = None,
                 hits: Optional[int] = None, scanned: Optional[int] = None,
                 checked: Optional[int] = None, denominator_note: Optional[str] = None,
                 extra: Optional[dict] = None, special: Optional[str] = None,
                 special_reason: Optional[str] = None):
        self.fail_paths = fail_paths
        self.fail_count = fail_count
        self.hits = hits
        self.scanned = scanned
        self.checked = checked
        self.denominator_note = denominator_note
        self.extra = extra or {}
        self.special = special
        self.special_reason = special_reason


class Context:
    """分母：每個語言的非 Hub 譯文與 Hub 檔（repo 相對路徑）。"""

    def __init__(self, repo: Path, langs: List[str], nonhub: Optional[Dict[str, Set[str]]] = None,
                 hub: Optional[Dict[str, Set[str]]] = None):
        self.repo = repo
        self.knowledge = repo / "knowledge"
        self.langs = langs
        if nonhub is None or hub is None:
            nonhub, hub = {}, {}
            for lang in langs:
                files = sorted((self.knowledge / lang).rglob("*.md")) if (self.knowledge / lang).is_dir() else []
                rels = [p.relative_to(repo).as_posix() for p in files]
                nonhub[lang] = {r for r in rels if not r.rsplit("/", 1)[-1].startswith("_")}
                hub[lang] = {r for r in rels if r.rsplit("/", 1)[-1].startswith("_")}
        self.nonhub = nonhub
        self.hub = hub
        self.tmpdir = None

    def files(self, lang: str) -> List[str]:
        return sorted(self.nonhub.get(lang, set()) | self.hub.get(lang, set()))


# ───────────────────────────── 路徑與文字小工具 ─────────────────────────────

PATH_IN_LINE = re.compile(r"(knowledge/[a-z]{2}/.+?\.md)(?![\w.-])")
REL_IN_LINE = re.compile(r"((?:knowledge/)?[a-z]{2}/[^\s/][^/]*/.+?\.md)(?![\w.-])")


def norm_path(p: str, repo: Path = REPO) -> str:
    """把各工具五花八門的路徑寫法統一成 knowledge/<lang>/<分類>/<檔名>.md。"""
    s = str(p).strip().strip("'\"")
    rs = str(repo)
    if s.startswith(rs + "/"):
        s = s[len(rs) + 1:]
    if s.startswith("./"):
        s = s[2:]
    if not s.startswith("knowledge/"):
        s = "knowledge/" + s
    return s


def lines_with_paths(text: str, markers) -> Set[str]:
    """抓「以 marker 開頭、帶 knowledge 路徑」的行裡的路徑。"""
    out = set()
    for line in text.splitlines():
        t = line.strip()
        if not any(t.startswith(m) for m in markers):
            continue
        m = PATH_IN_LINE.search(t) or REL_IN_LINE.search(t)
        if m:
            out.add(norm_path(m.group(1)))
    return out


def need(pattern: str, text: str, what: str):
    """找不到收尾那行＝工具沒跑完或格式變了，不能當成 0。"""
    m = re.search(pattern, text, re.M)
    if not m:
        raise ParseError(f"找不到{what}（工具可能沒跑完或輸出格式變了）")
    return m


def lang_of_path(p: str) -> Optional[str]:
    parts = p.split("/")
    return parts[1] if len(parts) > 2 and parts[0] == "knowledge" else None


FROM_RE = re.compile(r"^translatedFrom:\s*['\"]?([^'\"\n]+?)['\"]?\s*$", re.M)
FM_RE = re.compile(r"^---\r?\n(.*?)\r?\n---", re.S)


def translated_from(path: Path) -> Optional[str]:
    text = path.read_text(encoding="utf-8", errors="replace")
    m = FM_RE.match(text)
    f = FROM_RE.search(m.group(1)) if m else None
    return f.group(1).strip() if f else None


# ───────────────────────────── 解析器（每支檢查器一個） ─────────────────────────────
# 簽名一律 parse(rr: RunResult, lang: str, ctx: Context) -> Parsed；格式不對就丟 ParseError。

def p_section_parity(rr, lang, ctx):
    m = need(r"缺節譯文 (\d+) 份", rr.stderr + rr.stdout, "「缺節譯文 N 份」收尾行")
    paths = set()
    for line in rr.stdout.splitlines():
        cols = line.split("\t")
        if len(cols) >= 5 and cols[1].endswith(".md"):
            paths.add(norm_path(cols[1]))
    if len(paths) != int(m.group(1)):
        raise ParseError(f"TSV 列數 {len(paths)} 跟收尾行說的 {m.group(1)} 份對不上")
    return Parsed(fail_paths=paths, hits=len(paths))


def p_adjacency(rr, lang, ctx):
    m = need(r"^(\d+)/(\d+) 檔命中，合計 (\d+) 處", rr.stdout, "「x/y 檔命中」收尾行")
    paths = lines_with_paths(rr.stdout, ("❌",))
    if len(paths) != int(m.group(1)):
        raise ParseError(f"列出 {len(paths)} 檔，收尾行說 {m.group(1)} 檔")
    return Parsed(fail_paths=paths, hits=int(m.group(3)), scanned=int(m.group(2)))


def p_residue(rr, lang, ctx):
    m = re.search(r"❌ (\d+) 行裸 CJK 殘留", rr.stdout)
    ok = re.search(r"✅ (\d+) 檔無裸 CJK 殘留", rr.stdout)
    if not m and not ok:
        raise ParseError("找不到收尾行（❌ N 行裸 CJK 殘留／✅ N 檔無…）")
    paths = lines_with_paths(rr.stdout, ("⚠️",))
    return Parsed(fail_paths=paths, hits=int(m.group(1)) if m else 0,
                  scanned=int(ok.group(1)) if ok else None)


def p_untranslated(rr, lang, ctx):
    m = re.search(r"════ (\d+) 檔，合計 (\d+) 行整行未翻", rr.stdout)
    ok = re.search(r"✅ (\d+) 檔，沒有整行未翻", rr.stdout)
    if not m and not ok:
        raise ParseError("找不到收尾行（════ N 檔，合計…／✅ N 檔…）")
    paths = lines_with_paths(rr.stdout, ("❌",))
    if m and len(paths) != int(m.group(1)):
        raise ParseError(f"列出 {len(paths)} 檔，收尾行說 {m.group(1)} 檔")
    return Parsed(fail_paths=paths, hits=int(m.group(2)) if m else 0,
                  scanned=int(ok.group(1)) if ok else None)


def p_leak(rr, lang, ctx):
    m = need(r"(\d+)/(\d+) files flagged for zh leakage", rr.stdout, "「x/y files flagged」收尾行")
    paths = lines_with_paths(rr.stdout, ("❌",))
    if len(paths) != int(m.group(1)):
        raise ParseError(f"列出 {len(paths)} 檔，收尾行說 {m.group(1)} 檔")
    return Parsed(fail_paths=paths, scanned=int(m.group(2)))


def p_body_simplified(rr, lang, ctx):
    m = need(r"^\s*" + re.escape(lang) + r": (\d+)/(\d+) 檔命中，(\d+) 處", rr.stdout,
             f"「{lang}: x/y 檔命中」收尾行")
    paths = {p for p in lines_with_paths(rr.stdout, ("⚠️",)) if lang_of_path(p) == lang}
    if len(paths) != int(m.group(1)):
        raise ParseError(f"列出 {len(paths)} 檔，收尾行說 {m.group(1)} 檔")
    return Parsed(fail_paths=paths, hits=int(m.group(3)), scanned=int(m.group(2)))


def p_magnitude(rr, lang, ctx):
    m = need(r"════ (\d+) 檔，(\d+) 檔 (\d+) 處疑似換算錯一個量級", rr.stdout, "收尾行")
    paths = lines_with_paths(rr.stdout, ("⚠️",))
    if len(paths) != int(m.group(2)):
        raise ParseError(f"列出 {len(paths)} 檔，收尾行說 {m.group(2)} 檔")
    return Parsed(fail_paths=paths, hits=int(m.group(3)), scanned=int(m.group(1)))


def p_json_detail(rr, lang, ctx):
    """numeral-magnitude／numeral-conversion／internal-link 的 --json：{"files", "hits"|"dead", "detail": {路徑: [...]}}"""
    d = rr.json()
    if not isinstance(d, dict) or "detail" not in d:
        raise ParseError("JSON 沒有 detail 欄")
    paths = {norm_path(k) for k, v in d["detail"].items() if v}
    hits = d.get("hits", d.get("dead"))
    return Parsed(fail_paths={p for p in paths if lang_of_path(p) == lang}, hits=hits,
                  scanned=d.get("files"))


def p_currency(rr, lang, ctx):
    m = re.search(r"════ (\d+) 檔，合計 (\d+) 處", rr.stdout)
    ok = re.search(r"✅ (\d+) 檔，沒有把台幣寫成", rr.stdout)
    if not m and not ok:
        raise ParseError("找不到收尾行（════ N 檔，合計…／✅ N 檔…）")
    paths = lines_with_paths(rr.stdout, ("❌",))
    if m and len(paths) != int(m.group(1)):
        raise ParseError(f"列出 {len(paths)} 檔，收尾行說 {m.group(1)} 檔")
    return Parsed(fail_paths=paths, hits=int(m.group(2)) if m else 0,
                  scanned=int(ok.group(1)) if ok else None)


def p_currency_ko(rr, lang, ctx):
    m = need(r"疑似台幣寫成위안（中文母稿沒有「人民幣」）：(\d+) 檔，(\d+) 處", rr.stdout,
             "「疑似台幣寫成위안…N 檔」那一行")
    review = re.search(r"要人看[^：]*：(\d+) 檔，(\d+) 處", rr.stdout)
    extra = {"母稿有人民幣、要人看": f"{review.group(1)} 檔 {review.group(2)} 處"} if review else {}
    return Parsed(fail_count=int(m.group(1)), hits=int(m.group(2)), extra=extra,
                  denominator_note="工具只印檔數不列全部路徑，Hub 分不出來")


def p_target_language(rr, lang, ctx):
    d = rr.json()
    if not isinstance(d, dict) or "results" not in d:
        raise ParseError("JSON 沒有 results 欄")
    fails = {norm_path(r["path"]) for r in d["results"] if r.get("verdict") == "fail"}
    warns = {norm_path(r["path"]) for r in d["results"] if r.get("verdict") == "warn"}
    return Parsed(fail_paths=fails, scanned=len(d["results"]),
                  extra={"warn 檔數": len(warns), "warn 範例": sorted(warns)[:3]})


def p_degenerate(rr, lang, ctx):
    text = rr.stdout
    if "掃到 0 檔" in text:
        raise ParseError("檢查器說掃到 0 檔（尺量不到東西）")
    m = re.search(r"❌ (\d+) 處退化重複（掃 (\d+) 檔）", text)
    ok = re.search(r"✅ (\d+) 檔無退化重複", text)
    if not m and not ok:
        raise ParseError("找不到收尾行（❌ N 處退化重複／✅ N 檔無退化重複）")
    paths = lines_with_paths(text, ("⚠️",))
    unreadable = lines_with_paths(text, ("❓",))
    return Parsed(fail_paths=paths, hits=int(m.group(1)) if m else 0,
                  scanned=int(m.group(2)) if m else int(ok.group(1)),
                  extra={"讀不到的檔": len(unreadable)} if unreadable else {})


def p_script_presence(rr, lang, ctx):
    m = re.search(r"── " + re.escape(lang) + r": (\d+)/(\d+) 檔可疑", rr.stdout)
    ok = re.search(r"✅ (\d+) 檔語言真偽檢查通過", rr.stdout)
    if not m and not ok:
        raise ParseError("找不到收尾行")
    paths = lines_with_paths(rr.stdout, ("⚠️",))
    return Parsed(fail_paths=paths, scanned=int(m.group(2)) if m else int(ok.group(1)))


def p_sovereignty(rr, lang, ctx):
    d = rr.json()
    if not isinstance(d, dict) or "hits" not in d:
        raise ParseError("JSON 沒有 hits 欄")
    if lang in (d.get("langs_without_terms") or []):
        return Parsed(special=NO_LEXICON, special_reason="sovereignty-lexicon-check 自己回報這個語言沒有詞表，等於沒掃")
    sev = {}
    for h in d["hits"]:
        sev[h.get("severity")] = sev.get(h.get("severity"), 0) + 1
    hard = {norm_path(h["path"]) for h in d["hits"] if h.get("severity") in ("critical", "high")}
    anyhit = {norm_path(h["path"]) for h in d["hits"]}
    return Parsed(fail_paths=hard, hits=sum(1 for h in d["hits"] if h.get("severity") in ("critical", "high")),
                  extra={"各嚴重度處數": sev, "任一嚴重度命中檔數（含 medium）": len(anyhit)})


def p_name_consistency(rr, lang, ctx):
    m = re.search(r"════ (\d+) 處張冠李戴", rr.stdout)
    ok = "✅ 沒有把某個人寫成另一個人" in rr.stdout
    if not m and not ok:
        raise ParseError("找不到收尾行")
    hard = lines_with_paths(rr.stdout, ("❌",))
    review = lines_with_paths(rr.stdout, ("👀",))
    return Parsed(fail_paths=hard, hits=int(m.group(1)) if m else 0,
                  extra={"規則 A 需人看檔數（不計入不合格）": len(review)})


def _p_fidelity(rr, lang, ctx, bad: str, good: str):
    m = re.search(r"❌ (\d+) 處" + bad, rr.stdout)
    ok = re.search(r"✅ (\d+) 檔" + good, rr.stdout)
    if not m and not ok:
        raise ParseError("找不到收尾行")
    paths = lines_with_paths(rr.stdout, ("⚠️",))
    return Parsed(fail_paths=paths, hits=int(m.group(1)) if m else 0,
                  scanned=int(ok.group(1)) if ok else None)


def p_person(rr, lang, ctx):
    return _p_fidelity(rr, lang, ctx, "疑似人物張冠李戴", "無可疑人物替換")


def p_geo(rr, lang, ctx):
    return _p_fidelity(rr, lang, ctx, "可疑地理遷移", "無可疑地理遷移")


def p_name_absence(rr, lang, ctx):
    d = rr.json()
    if not isinstance(d, list):
        raise ParseError("JSON 不是清單")
    return Parsed(fail_paths={norm_path(h["path"]) for h in d}, hits=len(d))


def p_name_substitution(rr, lang, ctx):
    d = rr.json()
    if not isinstance(d, dict) or "files" not in d:
        raise ParseError("JSON 沒有 files 欄")
    paths = {norm_path(k) for k in d["files"]}
    return Parsed(fail_paths={p for p in paths if lang_of_path(p) == lang},
                  hits=sum(sum(v.values()) for k, v in d["files"].items() if lang_of_path(norm_path(k)) == lang))


def p_status(rr, lang, ctx):
    d = rr.json()
    if not isinstance(d, dict) or "byArticle" not in d:
        raise ParseError("JSON 沒有 byArticle 欄")
    counts, reasons, fails = {}, {}, set()
    for art in d["byArticle"].values():
        t = (art.get("translations") or {}).get(lang)
        if not t:
            continue
        st = t.get("status")
        counts[st] = counts.get(st, 0) + 1
        if st in ("stale", "metadata-stale"):
            if t.get("path"):
                fails.add(norm_path(t["path"]))
            key = f"{st}:{t.get('reason', '?')}"
            reasons[key] = reasons.get(key, 0) + 1
    tracked = sum(v for k, v in counts.items() if k in ("fresh", "stale", "metadata-stale"))
    if not counts:
        raise ParseError(f"status.py 輸出裡沒有 {lang} 的任何一格")
    return Parsed(fail_paths=fails, checked=tracked,
                  denominator_note="分母是 status.py 追蹤到、已有譯文的格數（fresh＋metadata-stale＋stale）；缺譯不在分母",
                  extra={"狀態分佈": counts, "原因": reasons})


def p_sync_translations(rr, lang, ctx):
    text = rr.stdout
    scanned = need(r"Scanned: (\d+) translation files", text, "「Scanned:」那一行")
    missing = need(r"Missing translatedFrom: (\d+)", text, "「Missing translatedFrom」那一行")
    orphans = need(r"Orphans \(source gone\):\s+(\d+)", text, "「Orphans」那一行")
    in_sync = "OK: _translations.json is in sync" in text
    out_of_sync = "FAIL: _translations.json out of sync" in text
    if not in_sync and not out_of_sync:
        raise ParseError("找不到 in sync／out of sync 的判定")
    n_missing, n_orphans = int(missing.group(1)), int(orphans.group(1))
    listed = {norm_path(m.group(1)) for m in re.finditer(r"^\s+- (\S.*?\.md) -> .*\(source missing\)", text, re.M)}
    listed |= {norm_path(m.group(1)) for m in re.finditer(r"^\s+- (\S.*?\.md)\s*$", text, re.M)}
    extra = {"全庫 Missing translatedFrom": n_missing, "全庫 Orphans": n_orphans,
             "_translations.json 與 frontmatter 一致": in_sync}
    if out_of_sync:
        raise ParseError("_translations.json 跟 frontmatter 不同步，工具只列前 5 筆，分不出各語言")
    if n_missing + n_orphans == 0:
        return Parsed(fail_paths=set(), scanned=int(scanned.group(1)), extra=extra)
    if len(listed) == n_missing + n_orphans:
        return Parsed(fail_paths={p for p in listed if lang_of_path(p) == lang}, extra=extra)
    raise ParseError(f"全庫有 {n_missing + n_orphans} 份問題，但工具只列出 {len(listed)} 份，分不出各語言")


def _cross_lang_issues(rr, lang, types):
    d = rr.json()
    if not isinstance(d, dict) or "issues" not in d:
        raise ParseError("JSON 沒有 issues 欄")
    paths = set()
    for it in d["issues"]:
        if it.get("lang") != lang:
            continue
        if any(x.get("type") in types for x in it.get("issues", [])):
            paths.add(norm_path(it["path"]))
    return paths


def p_crosslang_slug(rr, lang, ctx):
    return Parsed(fail_paths=_cross_lang_issues(rr, lang, {"slug_mismatch"}))


def p_crosslang_bodylang(rr, lang, ctx):
    return Parsed(fail_paths=_cross_lang_issues(rr, lang, {"body_lang_mismatch"}))


def _vt_results(rr):
    d = rr.json()
    if not isinstance(d, dict) or "results" not in d:
        raise ParseError("driver 輸出沒有 results 欄")
    return d["results"]


def _vt_fail_names(names):
    def parse(rr, lang, ctx):
        res = _vt_results(rr)
        broken = [r["path"] for r in res if r.get("error") or not r.get("parsed")]
        fails = {norm_path(r["path"]) for r in res
                 if not r.get("error") and r.get("parsed") and r.get("fail")
                 and (names is None or set(r["fail"]) & names)}
        checked = len(ctx.nonhub.get(lang, ())) - len(broken)
        note = None
        if broken:
            note = f"{len(broken)} 份 verify-translation 崩潰或輸出解析不出來，從分母扣掉"
        return Parsed(fail_paths=fails, checked=checked if broken else None, denominator_note=note,
                      scanned=len(res), extra={"沒量成的檔": sorted(broken)[:5]} if broken else {})
    return parse


VT_FM_FAILS = {"passthrough fields", "tags ASCII", "tags not identical to zh", "frontmatter not untranslated",
               "no quoted scalar types"}


def _ah_hard(checks: Optional[Set[str]]):
    def parse(rr, lang, ctx):
        d = rr.json()
        if not isinstance(d, dict) or "reports" not in d:
            raise ParseError("JSON 沒有 reports 欄")
        fails, hits = set(), 0
        for rep in d["reports"]:
            for res in rep.get("results", []):
                if checks is not None and res.get("check") not in checks:
                    continue
                hard = [v for v in res.get("violations", []) if v.get("severity") == "hard"]
                if hard:
                    fails.add(norm_path(rep["file"]))
                    hits += len(hard)
        return Parsed(fail_paths=fails, hits=hits, scanned=len(d["reports"]))
    return parse


def p_frontmatter(rr, lang, ctx):
    d = rr.json()
    if not isinstance(d, dict):
        raise ParseError("JSON 不是物件")
    if not d.get("ok"):
        raise ParseError(d.get("error") or "spec-census-fm.mjs 回報失敗")
    info = (d.get("langs") or {}).get(lang)
    if info is None:
        raise ParseError(f"輸出裡沒有 {lang}")
    kinds = {}
    for f in info["fails"]:
        for k in f.get("kinds", []):
            kinds[k] = kinds.get(k, 0) + 1
    return Parsed(fail_paths={norm_path(f["path"]) for f in info["fails"]}, scanned=info.get("scanned"),
                  extra={"不合格種類": kinds, "解析器": d.get("parser"),
                         "解析失敗": [f"{f['path']}：{f.get('reason')}" for f in info["fails"] if "parse" in f.get("kinds", [])][:5]})


# ─────────────── 內建對賬（沒有現成工具，照筆記 02 自算的判準；在行程內跑） ───────────────

def i_registry(ctx: Context, lang: str) -> Parsed:
    """T2：translatedFrom 有寫、指到存在的中文檔；_translations.json 登記的值跟檔案一致；同語言不重複。"""
    tj = json.loads((ctx.knowledge / "_translations.json").read_text(encoding="utf-8"))
    reasons: Dict[str, List[str]] = {"沒有 translatedFrom": [], "母稿不存在": [], "沒登記": [],
                                     "登記值不同": [], "同語言同母稿兩份以上": []}
    by_src: Dict[str, List[str]] = {}
    for rel in sorted(ctx.nonhub.get(lang, ())):
        tf = translated_from(ctx.repo / rel)
        key = rel[len("knowledge/"):]
        if not tf:
            reasons["沒有 translatedFrom"].append(rel)
            continue
        if not (ctx.knowledge / tf).exists():
            reasons["母稿不存在"].append(rel)
        if key not in tj:
            reasons["沒登記"].append(rel)
        elif tj[key] != tf:
            reasons["登記值不同"].append(rel)
        by_src.setdefault(tf, []).append(rel)
    for rels in by_src.values():
        if len(rels) > 1:
            reasons["同語言同母稿兩份以上"].extend(rels)
    fails = set().union(*[set(v) for v in reasons.values()])
    return Parsed(fail_paths=fails, extra={k: len(v) for k, v in reasons.items()})


def i_hold_leak(ctx: Context, lang: str) -> Parsed:
    """T15：暫不翻清單（_slug-hold.json）裡的文章沒有任何譯文——比 translatedFrom 與預留 slug 檔名兩種。"""
    hold = json.loads((ctx.knowledge / "_slug-hold.json").read_text(encoding="utf-8"))["articles"]
    reserved = {v: k for k, v in hold.items()}
    fails, by_tf, by_slug = set(), 0, 0
    for rel in sorted(ctx.nonhub.get(lang, ())):
        stem = rel.rsplit("/", 1)[-1][:-3]
        tf = translated_from(ctx.repo / rel)
        if tf in hold:
            fails.add(rel)
            by_tf += 1
        if stem in reserved:
            fails.add(rel)
            by_slug += 1
    return Parsed(fail_paths=fails, extra={"暫不翻清單篇數": len(hold), "translatedFrom 指向清單": by_tf,
                                           "檔名用了預留 slug": by_slug})


# ───────────────────────────── 檢查器呼叫（runs） ─────────────────────────────

def _py(opts) -> str:
    return opts.checker_python


def _ls(name: str) -> str:
    return str(HERE / name)


class RunSpec:
    def __init__(self, key: str, scope: str, build: Callable, ok_rcs=(0, 1), est_secs: float = 0.0,
                 template: str = "", needs: Optional[str] = None):
        self.key = key
        self.scope = scope          # "lang"：每語言跑一次；"global"：全庫跑一次
        self.build = build          # (opts, ctx, lang) -> cmd list
        self.ok_rcs = tuple(ok_rcs)
        self.est_secs = est_secs    # 全庫依序跑一次的秒數（2026-12-19 本機實測／估）
        self.template = template    # 給人看的指令
        self.needs = needs          # 需要的外部執行檔（node）


def _vt_cmd(opts, ctx, lang):
    return [_py(opts), str(Path(__file__).resolve()), "--_vt-driver", lang]


def _ah_cmd(opts, ctx, lang):
    return [_py(opts), str(REPO / "scripts/tools/article-health.py"), *ctx.files(lang),
            "--profile=pre-commit", "--output", "json", "--quiet"]


RUNS: Dict[str, RunSpec] = {s.key: s for s in [
    RunSpec("fm", "lang", lambda o, c, l: ["node", _ls("spec-census-fm.mjs"), str(c.repo), l], (0, 3), 12,
            "node scripts/tools/lang-sync/spec-census-fm.mjs <repo> <l>", needs="node"),
    RunSpec("vt", "lang", _vt_cmd, (0,), 2400,
            "spec-census.py --_vt-driver <l>（同一行程逐份呼叫 verify-translation.py 的 main(..., --json)，照筆記 02 的 vt_driver）"),
    RunSpec("sync", "global", lambda o, c, l: [_py(o), str(REPO / "scripts/tools/sync-translations-json.py"), "--check"],
            (0, 1), 7, "python3 scripts/tools/sync-translations-json.py --check"),
    RunSpec("crosslang", "global",
            lambda o, c, l: [_py(o), _ls("cross-lang-audit.py"), "--out", str(Path(c.tmpdir) / "cross-lang-audit.json"),
                             "--json-only"], (0, 1), 118,
            "python3 scripts/tools/lang-sync/cross-lang-audit.py --out <暫存目錄>/cross-lang-audit.json --json-only"),
    RunSpec("section", "lang", lambda o, c, l: [_py(o), _ls("section-parity-check.py"), "--lang", l, "--tsv"], (0, 1), 18,
            "python3 scripts/tools/lang-sync/section-parity-check.py --lang <l> --tsv"),
    RunSpec("ah", "lang", _ah_cmd, (0, 1), 360,
            "python3 scripts/tools/article-health.py <knowledge/<l> 全部 .md> --profile=pre-commit --output json --quiet"),
    RunSpec("status", "global", lambda o, c, l: [_py(o), _ls("status.py"), "--no-write", "--json"], (0,), 27,
            "python3 scripts/tools/lang-sync/status.py --no-write --json"),
    RunSpec("adjacency", "lang", lambda o, c, l: [_py(o), _ls("cjk-adjacency-check.py"), "--glob", f"knowledge/{l}/**/*.md"],
            (0, 1), 270, "python3 scripts/tools/lang-sync/cjk-adjacency-check.py --glob 'knowledge/<l>/**/*.md'"),
    RunSpec("untranslated", "lang", lambda o, c, l: [_py(o), _ls("untranslated-line-check.py"), *c.files(l)], (0, 1), 20,
            "python3 scripts/tools/lang-sync/untranslated-line-check.py <knowledge/<l> 全部 .md>"),
    RunSpec("leak", "lang", lambda o, c, l: [_py(o), _ls("cjk-leak-check.py"), "--glob", f"knowledge/{l}/**/*.md"],
            (0, 1), 32, "python3 scripts/tools/lang-sync/cjk-leak-check.py --glob 'knowledge/<l>/**/*.md'"),
    RunSpec("bodysimp", "lang", lambda o, c, l: [_py(o), _ls("cjk-body-simplified-check.py"), "--lang", l], (0, 1), 11,
            "python3 scripts/tools/lang-sync/cjk-body-simplified-check.py --lang <l>（報告模式，不加 --strict）"),
    RunSpec("residue", "lang", lambda o, c, l: [_py(o), _ls("cjk-residue-check.py"), "--lang", l], (0, 1), 16,
            "python3 scripts/tools/lang-sync/cjk-residue-check.py --lang <l>"),
    RunSpec("magnitude", "lang", lambda o, c, l: [_py(o), _ls("magnitude-conversion-check.py"), "--lang", l], (0, 1), 65,
            "python3 scripts/tools/lang-sync/magnitude-conversion-check.py --lang <l>"),
    RunSpec("nummag", "lang", lambda o, c, l: [_py(o), _ls("numeral-magnitude-check.py"), "--lang", l, "--json"], (0, 1), 94,
            "python3 scripts/tools/lang-sync/numeral-magnitude-check.py --lang <l> --json（不加 --fix-split）"),
    RunSpec("numconv", "lang", lambda o, c, l: [_py(o), _ls("numeral-conversion-check.py"), "--lang", l, "--json"], (0, 1), 35,
            "python3 scripts/tools/lang-sync/numeral-conversion-check.py --lang <l> --json"),
    RunSpec("currency", "lang", lambda o, c, l: [_py(o), _ls("currency-identity-check.py"), *c.files(l)], (0, 1), 20,
            "python3 scripts/tools/lang-sync/currency-identity-check.py <knowledge/<l> 全部 .md>"),
    RunSpec("currency_ko", "global", lambda o, c, l: [_py(o), _ls("currency-identity-check.py"), "--ko-report"], (0,), 1,
            "python3 scripts/tools/lang-sync/currency-identity-check.py --ko-report"),
    RunSpec("namecons", "lang", lambda o, c, l: [_py(o), _ls("name-consistency-check.py"), *c.files(l)], (0, 1), 30,
            "python3 scripts/tools/lang-sync/name-consistency-check.py <knowledge/<l> 全部 .md>"),
    RunSpec("person", "lang", lambda o, c, l: [_py(o), _ls("person-fidelity-check.py"), "--lang", l], (0, 1), 89,
            "python3 scripts/tools/lang-sync/person-fidelity-check.py --lang <l>"),
    RunSpec("geo", "lang", lambda o, c, l: [_py(o), _ls("geo-fidelity-check.py"), "--lang", l], (0, 1), 105,
            "python3 scripts/tools/lang-sync/geo-fidelity-check.py --lang <l>"),
    RunSpec("nameabs", "lang", lambda o, c, l: [_py(o), _ls("name-absence-check.py"), "--json", *c.files(l)], (0,), 120,
            "python3 scripts/tools/lang-sync/name-absence-check.py --json <knowledge/<l> 全部 .md>"),
    RunSpec("namesub", "lang", lambda o, c, l: [_py(o), _ls("name-substitution-check.py"), "--json", *c.files(l)], (0, 1), 64,
            "python3 scripts/tools/lang-sync/name-substitution-check.py --json <knowledge/<l> 全部 .md>"),
    RunSpec("sov", "lang", lambda o, c, l: [_py(o), _ls("sovereignty-lexicon-check.py"), "--scan", l, "--json"], (0, 1), 47,
            "python3 scripts/tools/lang-sync/sovereignty-lexicon-check.py --scan <l> --json"),
    RunSpec("target", "lang", lambda o, c, l: [_py(o), _ls("target-language-check.py"), "--scan", l, "--json"], (0, 1), 34,
            "python3 scripts/tools/lang-sync/target-language-check.py --scan <l> --json"),
    RunSpec("degen", "lang", lambda o, c, l: [_py(o), _ls("degenerate-repetition-check.py"), "--scan", l], (0, 1), 15,
            "python3 scripts/tools/lang-sync/degenerate-repetition-check.py --scan <l>"),
    RunSpec("script", "lang", lambda o, c, l: [_py(o), _ls("script-presence-check.py"), "--lang", l], (0, 1), 7,
            "python3 scripts/tools/lang-sync/script-presence-check.py --lang <l>"),
    RunSpec("ilink", "lang", lambda o, c, l: [_py(o), _ls("internal-link-check.py"), "--lang", l, "--json"], (0, 1), 10,
            "python3 scripts/tools/lang-sync/internal-link-check.py --lang <l> --json"),
]}


# ───────────────────────────── 量尺清單（性質 × 檢查器） ─────────────────────────────

NON_CJK = [l for l in LANGS if l not in ("ja", "ko")]

MEASURES: List[dict] = [
    # T1
    dict(id="T1a", prop="T1", title="gray-matter 解析＋title／description／date", instrument="spec-census-fm.mjs（gray-matter 4.0.3／js-yaml 3.15.2，站上同一顆）",
         run="fm", parse=p_frontmatter, gate=GATE_BLOCKED,
         gate_note="整篇引擎寫檔前用 PyYAML safe_load 判 YAML（筆記 01 §2a），跟站上的 gray-matter 不是同一顆：PyYAML 遇到重複鍵不報錯、取後值（2026-12-19 拿 hi〈TAIDE〉實跑），所以重複鍵擋不到",
         sample_precision="1/1（D 族：唯一一份解析失敗，人工確認是真壞）"),
    dict(id="T1b", skips_hub=True, prop="T1", title="verify-translation 的 frontmatter 類 FAIL", instrument="verify-translation.py",
         run="vt", parse=_vt_fail_names(VT_FM_FAILS), gate=GATE_BLOCKED,
         gate_note="verify_one 第 2 道，任何 FAIL 擋下（筆記 01 §2b）。算的 FAIL 項：" + "、".join(sorted(VT_FM_FAILS)),
         sample_precision=None),
    # T2
    dict(id="T2a", skips_hub=True, prop="T2", title="孤兒與 _translations.json 同步", instrument="sync-translations-json.py --check",
         run="sync", parse=p_sync_translations, gate=GATE_BLOCKED,
         gate_note="調度器每批 commit 前重算 _translations.json；pre-push 有孤兒譯文閘門（筆記 01 §1 步驟 20、23）",
         sample_precision=None),
    dict(id="T2b", skips_hub=True, prop="T2", title="同篇各語 slug 不一致", instrument="cross-lang-audit.py（slug_mismatch）",
         run="crosslang", parse=p_crosslang_slug, gate=GATE_AFTER, gate_note="沒有任何程式呼叫（筆記 01 §3 C）",
         sample_precision="8/8 真不一致（F 族：〈巴克禮〉en 是 thomas-barclay、其他八語是 barclay）"),
    dict(id="T2c", skips_hub=True, prop="T2", title="登記表對賬（自算）", instrument="spec-census 內建（照筆記 02 F 族自算判準：沒有 translatedFrom、母稿不存在、沒登記、登記值不同、同語言同母稿兩份）",
         internal=i_registry, gate=GATE_AFTER, gate_note="同語言同母稿重複沒有閘門；其餘項目 _translations.json 每批重算",
         sample_precision=None),
    # T3
    dict(id="T3a", skips_hub=True, prop="T3", title="## 章節數少於中文", instrument="section-parity-check.py",
         run="section", parse=p_section_parity, langs=LANGS, gate=GATE_AFTER,
         gate_note="沒有任何程式呼叫；verify-translation 的章節數差一節只警告、會放行（筆記 01 §2d、§8）",
         sample_precision="隨機 10 份：正文整章不見 0/10、標題掉了 10/10；另把少 4 行以上的 24 份全看完：正文整章不見 13、書目／延伸閱讀整節不見 2（A 族）",
         caveat="只數 ## 標題；不合格多數是標題被吞、內容還在，不能讀成整章不見的份數。工具跳過 Hub"),
    dict(id="T3b", skips_hub=True, prop="T3", title="verify-translation 的 section count FAIL（差兩節以上）", instrument="verify-translation.py",
         run="vt", parse=_vt_fail_names({"section count"}), gate=GATE_BLOCKED,
         gate_note="verify_one 第 2 道；差一節只 WARN 不算在這裡", sample_precision=None),
    # T4
    dict(id="T4a", skips_hub=True, prop="T4", title="腳註定義數跟中文不同", instrument="verify-translation.py（footnote count）",
         run="vt", parse=_vt_fail_names({"footnote count"}), gate=GATE_BLOCKED, gate_note="verify_one 第 2 道",
         sample_precision=None),
    dict(id="T4b", skips_hub=True, prop="T4", title="http(s) 網址多重集合跟中文不同", instrument="verify-translation.py（URL count）",
         run="vt", parse=_vt_fail_names({"URL count"}), gate=GATE_BLOCKED,
         gate_note="verify_one 第 2 道；比的是全文 http(s) 網址，不只腳註", sample_precision=None),
    dict(id="T4c", prop="T4", title="腳註格式 hard 違規", instrument="article-health.py --profile=pre-commit（footnote-format）",
         run="ah", parse=_ah_hard({"footnote-format"}), gate=GATE_BLOCKED,
         gate_note="verify_one 第 5 道；工具崩潰沒輸出時當成通過（筆記 01 §2b）", sample_precision=None,
         caveat="正文引用位置對不對沒有硬閘門（footnote-reference 在 pre-commit 是警告級）"),
    # T5
    dict(id="T5", prop="T5", title="圖、表格、HTML 區塊、內文連結數量", none=True, gate=GATE_NONE,
         none_reason="沒有檢查器數這四種結構原子。verify-translation 只比 http(s) 網址多重集合（記在 T4b）與「譯文裡的站內圖片路徑存在」，譯文少一張站內圖片量不到（筆記 01 §8）"),
    # T6
    dict(id="T6", skips_hub=True, prop="T6", title="來源雜湊等於中文現況（fresh）", instrument="status.py --no-write --json",
         run="status", parse=p_status, gate=GATE_AFTER,
         gate_note="status.py 是調度器排佇列的依據，不是收件閘門：stale 會被重派，但只看版本號與雜湊、不看內容（筆記 02 H 族）",
         sample_precision=None),
    # T7
    dict(id="T7a", prop="T7", title="漢字黏拉丁字母", instrument="cjk-adjacency-check.py",
         run="adjacency", parse=p_adjacency, langs=NON_CJK, na_reason="工具設計上排除 ja/ko（借 cjk-leak 的 NON_CJK_SCRIPT_LANGS）",
         gate=GATE_AFTER, gate_note="只在委派層 verify-delegation-batch.sh 跑；調度器不叫（筆記 01 §3 A）",
         sample_precision="10/10 真漏譯（1 筆輕微邊界）（B 族，抽樣池是每檔印出的前 6 處、各語等權）"),
    dict(id="T7b", skips_hub=True, prop="T7", title="整行未翻", instrument="untranslated-line-check.py",
         run="untranslated", parse=p_untranslated, langs=NON_CJK, na_reason="工具跳過 ja/ko（原生使用漢字）",
         gate=GATE_AFTER, gate_note="只在委派層跑（筆記 01 §3 A）；產線閘門 cjk-leak 對它抓到的 146 份一份都看不到（筆記 02 B 族）",
         sample_precision=None, caveat="工具跳過 Hub"),
    dict(id="T7c", prop="T7", title="正文連續漢字漏譯（cjk-leak）", instrument="cjk-leak-check.py",
         run="leak", parse=p_leak, gate=GATE_BLOCKED, gate_note="verify_one 第 3 道；整篇引擎寫檔前也跑同一把尺",
         sample_precision=None),
    dict(id="T7d", prop="T7", title="ja/ko 正文簡體字形", instrument="cjk-body-simplified-check.py",
         run="bodysimp", parse=p_body_simplified, langs=["ja", "ko"], na_reason="只掃 ja/ko",
         gate=GATE_BLOCKED, gate_note="verify_one 第 4 道（--strict）；工具 exit 2 時只印警告、放行", sample_precision=None,
         caveat="工具自述是下限（字集不完整）"),
    dict(id="T7e", prop="T7", title="括號外任何漢字（寬尺）", instrument="cjk-residue-check.py",
         run="residue", parse=p_residue, langs=NON_CJK, na_reason="TARGET_LANGS 不含 ja/ko",
         gate=GATE_AFTER, gate_note="沒有任何程式呼叫", sample_precision=None,
         caveat="寬尺：不遮書目來源標題，依規定保留的中文原名也算進去；筆記 02 B 族非 ja/ko 聯集裡 4,077 檔只被這支抓到，多半是書目保留原名。不能讀成漏譯份數"),
    # T8
    dict(id="T8a", prop="T8", title="換算了但錯一個量級", instrument="magnitude-conversion-check.py",
         run="magnitude", parse=p_magnitude, gate=GATE_AFTER, gate_note="沒接進 verify_one（筆記 01 §2d）",
         sample_precision="7/10 真錯；3 筆誤報裡 2 筆是 frontmatter 雜湊（C 族，各語等權；雜湊誤報 2026-12-19 已修）",
         caveat="工具自述是線索不是裁決：中文剛好有十倍的數字時會巧合命中"),
    dict(id="T8b", prop="T8", title="沒換算（數字串照抄在量級詞旁）", instrument="numeral-magnitude-check.py",
         run="nummag", parse=p_json_detail, langs=NON_CJK, na_reason="ja/ko 原生用万／億，量級與中文同構，不適用",
         gate=GATE_BLOCKED, gate_note="verify_one 第 7 道（閘門版加 --fix-split 會改檔；這裡不加）；工具崩潰時放行", sample_precision=None),
    dict(id="T8c", skips_hub=True, prop="T8", title="有效數字相同、差 10 的整數次方", instrument="numeral-conversion-check.py",
         run="numconv", parse=p_json_detail, langs=NON_CJK, na_reason="ja/ko 原生用万／億，不適用",
         gate=GATE_AFTER, gate_note="沒有任何程式呼叫", sample_precision=None,
         unreliable={"*": "工具 docstring 自述「未校準完成，不可當量測依據」"}),
    # T9
    dict(id="T9a", prop="T9", title="新台幣寫成裸 yuan／當地幣別", instrument="currency-identity-check.py",
         run="currency", parse=p_currency, langs=NON_CJK,
         na_reason="CURRENCY 表沒有 ja/ko（ko 的「위안」見 T9b）", gate=GATE_BLOCKED,
         gate_note="verify_one 第 6 道；只認 exit 1，其他放行", sample_precision=None),
    dict(id="T9b", prop="T9", title="ko「위안」疑似台幣", instrument="currency-identity-check.py --ko-report",
         run="currency_ko", parse=p_currency_ko, langs=["ko"], na_reason="只掃 ko", gate=GATE_AFTER,
         gate_note="只報告不擋（OBSERVER-QUEUE #154 A）", sample_precision=None),
    # T10
    dict(id="T10a", prop="T10", title="張冠李戴（規則 B，硬失敗）", instrument="name-consistency-check.py",
         run="namecons", parse=p_name_consistency, gate=GATE_AFTER, gate_note="只在委派層跑（筆記 01 §3 A）",
         sample_precision=None, caveat="規則 A（新拼法、需人看）不計入不合格，數字放在 extra"),
    dict(id="T10b", prop="T10", title="譯文提了中文源沒有的總統級人物", instrument="person-fidelity-check.py",
         run="person", parse=p_person, gate=GATE_AFTER, gate_note="沒有任何程式呼叫", sample_precision=None,
         caveat="線索不是裁決，docstring 記載誤報族；只能當上限讀",
         unreliable={"ja": "人名表沒有日文寫法，結構上必為 0（筆記 02 I 族）",
                     "ko": "人名表沒有韓文寫法，結構上必為 0（筆記 02 I 族）"}),
    dict(id="T10c", prop="T10", title="譯文提了中文源沒有的中國地點", instrument="geo-fidelity-check.py",
         run="geo", parse=p_geo, gate=GATE_AFTER, gate_note="沒有任何程式呼叫", sample_precision=None,
         caveat="線索不是裁決；只能當上限讀"),
    dict(id="T10d", prop="T10", title="譯文出現中文源沒提到的人", instrument="name-absence-check.py",
         run="nameabs", parse=p_name_absence, gate=GATE_AFTER, gate_note="只報告", sample_precision=None,
         caveat="線索不是裁決；只能當上限讀"),
    dict(id="T10e", skips_hub=True, prop="T10", title="名人或首都頂替", instrument="name-substitution-check.py",
         run="namesub", parse=p_name_substitution, gate=GATE_AFTER, gate_note="babel-pulse 只拿來報告", sample_precision=None,
         caveat="線索不是裁決；只能當上限讀"),
    # T11
    dict(id="T11", skips_hub=True, prop="T11", title="主權詞表 critical／high 命中", instrument="sovereignty-lexicon-check.py",
         run="sov", parse=p_sovereignty, gate=GATE_AFTER, gate_note="沒有任何程式呼叫；工具自述只能盤點", sample_precision=None,
         unreliable={"*": "工具自述語境判不了（只能盤點）；筆記 02 抽看 de 的 critical 多是歷史機關名（台灣省立博物館之類）"}),
    # T12
    dict(id="T12a", skips_hub=True, prop="T12", title="目標語言判定 fail", instrument="target-language-check.py",
         run="target", parse=p_target_language, gate=GATE_BLOCKED, gate_note="verify_one 第 1 道，非 0 都擋",
         sample_precision=None, caveat="--scan 只掃非 Hub；warn 不計入不合格"),
    dict(id="T12b", prop="T12", title="退化重複", instrument="degenerate-repetition-check.py",
         run="degen", parse=p_degenerate, gate=GATE_BLOCKED, gate_note="verify_one 第 8 道", sample_precision=None),
    dict(id="T12c", prop="T12", title="宣稱已譯但實為英文", instrument="script-presence-check.py",
         run="script", parse=p_script_presence, langs=[l for l in LANGS if l != "en"], na_reason="工具不支援 en",
         gate=GATE_BLOCKED, gate_note="整篇引擎寫檔前內嵌同一把尺；分段、補丁引擎與 verify_one 不跑（筆記 01 §2a）",
         sample_precision=None),
    dict(id="T12d", skips_hub=True, prop="T12", title="正文文字系統比例不對", instrument="cross-lang-audit.py（body_lang_mismatch）",
         run="crosslang", parse=p_crosslang_bodylang, gate=GATE_AFTER, gate_note="沒有任何程式呼叫",
         sample_precision="0/1（F 族：唯一一筆 hi 是誤報）",
         unreliable={l: "語言表只認 zh/en/es/fr/ja/ko，其他一律套「拉丁字母 ≥50%」，這個語言結構上量錯（筆記 02 F 族）"
                     for l in "hi ar ru".split()}),  # 刻意的子集：cross-lang-audit 對這三語量錯，並非語言清單
    # T13
    dict(id="T13a", prop="T13", title="站內死連結", instrument="internal-link-check.py",
         run="ilink", parse=p_json_detail, gate=GATE_AFTER, gate_note="只在委派層跑（--vs-source）；調度器不叫", sample_precision=None),
    dict(id="T13b", prop="T13", title="wikilink 目標不存在（hard）", instrument="article-health.py --profile=pre-commit（wikilink-target）",
         run="ah", parse=_ah_hard({"wikilink-target"}), gate=GATE_BLOCKED,
         gate_note="verify_one 第 5 道；工具崩潰沒輸出時當成通過", sample_precision=None),
    # T14
    dict(id="T14", prop="T14", title="母語感", none=True, gate=GATE_NONE,
         none_reason="要判斷力或母語者；規格把它定義成「乾淨評審抽樣」，目前沒有留紀錄的評審"),
    # T15
    dict(id="T15", skips_hub=True, prop="T15", title="暫不翻清單漏出（自算）", instrument="spec-census 內建（照筆記 02 G 族自算判準：translatedFrom 指向清單、檔名用了預留 slug）",
         internal=i_hold_leak, gate=GATE_BLOCKED,
         gate_note="調度器派工時擋（load_holds）；不是收件閘門，手動派工單、委派層、投稿者 PR 可以繞過（筆記 01 §5）",
         sample_precision=None, caveat="「未查核原文沒有譯文」這半條沒有清單可對，沒量"),
    # T16
    dict(id="T16", prop="T16", title="過期多久恢復新鮮", none=True, gate=GATE_NONE,
         none_reason="時限還沒訂；status.py 只給現在 stale／metadata-stale 的狀態（見 T6），沒有工具算「過期了幾小時」"),
    # T17
    dict(id="T17", prop="T17", title="在 origin/main 且線上回 200", none=True, gate=GATE_NONE,
         none_reason="沒有現成工具對賬推送狀態與線上網址；這支不打網路"),
    # 閘門重放
    dict(id="GATE-vt", skips_hub=True, prop="GATE", title="verify-translation 任何 FAIL", instrument="verify-translation.py",
         run="vt", parse=_vt_fail_names(None), gate=GATE_BLOCKED, gate_note="verify_one 第 2 道", sample_precision=None),
    dict(id="GATE-ah", prop="GATE", title="article-health pre-commit 任何 hard", instrument="article-health.py --profile=pre-commit",
         run="ah", parse=_ah_hard(None), gate=GATE_BLOCKED, gate_note="verify_one 第 5 道", sample_precision=None),
]


# ───────────────────────────── 執行 ─────────────────────────────

def run_cmd(key: str, cmd: List[str], timeout: float, cwd: Path = REPO) -> RunResult:
    """跑一支檢查器。逾時或跑不起來都回 RunResult(error=…)，不丟例外。"""
    t0 = time.time()
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    try:
        p = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True, errors="replace",
                           timeout=timeout, env=env)
    except subprocess.TimeoutExpired:
        return RunResult(key, cmd, secs=time.time() - t0, error=f"逾時（{timeout:g} 秒沒跑完）")
    except OSError as e:
        return RunResult(key, cmd, secs=time.time() - t0, error=f"跑不起來：{e}")
    return RunResult(key, cmd, rc=p.returncode, stdout=p.stdout, stderr=p.stderr, secs=time.time() - t0)


def last_line(text: str) -> str:
    lines = [l for l in text.strip().splitlines() if l.strip()]
    return lines[-1][:200] if lines else ""


def floor_pct(rate: float) -> float:
    """達成率往下取到 0.01%：有不合格就不會顯示成 100%。"""
    return math.floor(rate * 10000) / 100


def evaluate_cell(measure: dict, lang: str, rr: Optional[RunResult], ctx: Context,
                  spec: Optional[RunSpec] = None) -> dict:
    """一格＝一條量尺 × 一個語言。不會丟例外：任何狀況都落成一個有狀態的格子。"""
    if measure.get("none"):
        return {"status": NO_INSTRUMENT, "reason": measure["none_reason"]}
    langs = measure.get("langs")
    if langs is not None and lang not in langs:
        return {"status": NOT_APPLICABLE, "reason": measure.get("na_reason", "")}
    try:
        if measure.get("internal"):
            parsed = measure["internal"](ctx, lang)
        else:
            if rr is None:
                return {"status": NOT_MEASURED, "reason": "沒有執行結果"}
            if rr.skipped:
                return {"status": SKIPPED, "reason": rr.skipped}
            if rr.error:
                return {"status": NOT_MEASURED, "reason": rr.error}
            ok_rcs = spec.ok_rcs if spec else (0, 1)
            # Python 沒接住的例外也是 exit 1，跟「有命中」同一個碼；看 stderr 有沒有 Traceback 才分得出來
            if rr.rc not in ok_rcs or "Traceback (most recent call last)" in rr.stderr:
                tail = last_line(rr.stderr) or last_line(rr.stdout)
                return {"status": NOT_MEASURED, "reason": f"崩潰：exit {rr.rc}" + (f"；{tail}" if tail else "")}
            parsed = measure["parse"](rr, lang, ctx)
    except ParseError as e:
        return {"status": NOT_MEASURED, "reason": f"輸出解析不出來：{e}"}
    except Exception as e:  # noqa: BLE001 — 解析器自己的 bug 也不能讓整支停下或被當成合格
        return {"status": NOT_MEASURED, "reason": f"解析時出錯：{type(e).__name__}: {e}"}

    if parsed.special:
        return {"status": parsed.special, "reason": parsed.special_reason}

    nonhub = ctx.nonhub.get(lang, set())
    hub = ctx.hub.get(lang, set())
    cell = {"status": OK}
    if parsed.fail_paths is not None:
        fp = {norm_path(p, ctx.repo) for p in parsed.fail_paths}
        fail_nonhub = fp & nonhub
        fail_hub = fp & hub
        unmatched = fp - nonhub - hub
        failed = len(fail_nonhub)
        cell["hub_failed"] = len(fail_hub)
        cell["fail_examples"] = sorted(fail_nonhub)[:5]
        if unmatched:
            cell["unmatched"] = len(unmatched)
            cell["unmatched_examples"] = sorted(unmatched)[:5]
            cell["note"] = "工具回報的路徑有些不在分母清單裡（量測途中檔案被搬動或刪掉？），沒有算進不合格"
    else:
        failed = int(parsed.fail_count or 0)
        cell["hub_failed"] = None
    if measure.get("skips_hub"):
        cell["hub_failed"] = None
        cell["hub_note"] = "這支檢查器不掃 Hub"
    checked = parsed.checked if parsed.checked is not None else len(nonhub)
    cell["failed"] = failed
    cell["checked"] = checked
    cell["hub_total"] = len(hub)
    cell["rate"] = floor_pct((checked - failed) / checked) if checked else None
    if parsed.hits is not None:
        cell["hits"] = parsed.hits
    if parsed.scanned is not None:
        cell["tool_scanned"] = parsed.scanned
    if parsed.denominator_note:
        cell["denominator_note"] = parsed.denominator_note
    if parsed.extra:
        cell["extra"] = parsed.extra
    unreliable = measure.get("unreliable") or {}
    reason = unreliable.get(lang) or unreliable.get("*")
    if reason:
        cell["unreliable"] = reason
    return cell


def total_of(measure: dict, cells: Dict[str, dict]) -> dict:
    """全庫合計：只加量成的格子；沒量成、跳過的語言列出來，不算合格。"""
    if measure.get("none"):
        return {"status": NO_INSTRUMENT, "reason": measure["none_reason"]}
    ok = {l: c for l, c in cells.items() if c["status"] == OK}
    missing = sorted(l for l, c in cells.items() if c["status"] in (NOT_MEASURED, SKIPPED))
    na = sorted(l for l, c in cells.items() if c["status"] == NOT_APPLICABLE)
    nolex = sorted(l for l, c in cells.items() if c["status"] == NO_LEXICON)
    if not ok:
        if missing:
            all_skipped = all(cells[l]["status"] == SKIPPED for l in missing)
            status = SKIPPED if all_skipped else NOT_MEASURED
        else:
            status = NO_LEXICON if nolex and not na else NOT_APPLICABLE
        return {"status": status, "missing_langs": missing, "not_applicable_langs": na, "no_lexicon_langs": nolex}
    failed = sum(c["failed"] for c in ok.values())
    checked = sum(c["checked"] for c in ok.values())
    hub_known = [c["hub_failed"] for c in ok.values() if c.get("hub_failed") is not None]
    hub_failed = sum(hub_known) if len(hub_known) == len(ok) else None
    out = {"status": OK, "failed": failed, "checked": checked,
           "rate": floor_pct((checked - failed) / checked) if checked else None,
           "hub_failed": hub_failed, "langs_counted": sorted(ok),
           "missing_langs": missing, "not_applicable_langs": na, "no_lexicon_langs": nolex,
           "partial": bool(missing)}
    hits = [c.get("hits") for c in ok.values() if c.get("hits") is not None]
    if hits:
        out["hits"] = sum(hits)
    unrel = sorted(l for l, c in ok.items() if c.get("unreliable"))
    if unrel:
        out["includes_unreliable_langs"] = unrel
    return out


def plan_runs(measures: List[dict], langs: List[str]) -> List[tuple]:
    """需要跑的 (run key, lang 或 None)。全庫型的只跑一次。"""
    need_runs = []
    seen = set()
    for m in measures:
        key = m.get("run")
        if not key:
            continue
        spec = RUNS[key]
        applicable = [l for l in langs if m.get("langs") is None or l in m["langs"]]
        if not applicable:
            continue
        targets = [None] if spec.scope == "global" else applicable
        for l in targets:
            if (key, l) not in seen:
                seen.add((key, l))
                need_runs.append((key, l))
    return need_runs


def execute(measures: List[dict], ctx: Context, opts, log=print) -> Dict[tuple, RunResult]:
    runs = plan_runs(measures, ctx.langs)
    results: Dict[tuple, RunResult] = {}
    todo = []
    for key, lang in runs:
        spec = RUNS[key]
        if opts.fast and spec.est_secs > FAST_LIMIT_SECS:
            results[(key, lang)] = RunResult(key, [], skipped=f"--fast：這支全庫依序跑一次約 {spec.est_secs:g} 秒（>{FAST_LIMIT_SECS} 秒）")
            continue
        if spec.needs and not shutil.which(spec.needs):
            results[(key, lang)] = RunResult(key, [], error=f"找不到 {spec.needs}")
            continue
        try:
            cmd = spec.build(opts, ctx, lang or "")
        except Exception as e:  # noqa: BLE001
            results[(key, lang)] = RunResult(key, [], error=f"組不出指令：{e}")
            continue
        todo.append((key, lang, cmd))
    # 慢的先排，平行時比較早收尾
    todo.sort(key=lambda x: -RUNS[x[0]].est_secs)
    total = len(todo)
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, opts.jobs)) as ex:
        futs = {ex.submit(run_cmd, key, cmd, opts.timeout): (key, lang) for key, lang, cmd in todo}
        done = 0
        for fut in concurrent.futures.as_completed(futs):
            key, lang = futs[fut]
            rr = fut.result()
            results[(key, lang)] = rr
            done += 1
            state = rr.error or f"exit {rr.rc}"
            log(f"[{done}/{total}] {key} {lang or '全庫'} {rr.secs:.1f}s {state}")
    return results


def census(measures: List[dict], ctx: Context, results: Dict[tuple, RunResult]) -> List[dict]:
    out = []
    for m in measures:
        cells = {}
        spec = RUNS.get(m.get("run")) if m.get("run") else None
        for lang in ctx.langs:
            rr = None
            if spec:
                rr = results.get((m["run"], None if spec.scope == "global" else lang))
            cells[lang] = evaluate_cell(m, lang, rr, ctx, spec)
        row = {k: m.get(k) for k in ("id", "prop", "title", "instrument", "gate", "gate_note", "sample_precision", "caveat")}
        row["property"] = PROPS[m["prop"]]
        row["command"] = spec.template if spec else ("（行程內自算）" if m.get("internal") else None)
        row["unreliable"] = m.get("unreliable")
        if m.get("none"):
            row["instrument"] = None
            row["none_reason"] = m["none_reason"]
        if spec:
            secs = [results[k].secs for k in results if k[0] == m["run"] and not results[k].skipped]
            row["run_secs_total"] = round(sum(secs), 1) if secs else None
        row["cells"] = cells
        row["total"] = total_of(m, cells)
        out.append(row)
    return out


# ───────────────────────────── 輸出 ─────────────────────────────

SHORT = {NOT_MEASURED: "沒量成", NO_INSTRUMENT: "無儀器", NO_LEXICON: "無詞表", NOT_APPLICABLE: "—", SKIPPED: "跳過"}


def fmt_cell(c: dict) -> str:
    if c["status"] != OK:
        return SHORT.get(c["status"], c["status"])
    if c.get("rate") is None:
        return "分母 0"
    s = f"{c['rate']:.2f}%"
    if c.get("unreliable") or c.get("includes_unreliable_langs"):
        s += "⚠"
    if c.get("partial"):
        s += "（缺 " + "、".join(c["missing_langs"]) + "）"
    return s


def render_md(report: dict) -> str:
    langs = report["meta"]["langs"]
    rows = report["measures"]
    out = []
    out.append("| 量尺 | 性質 | gate | " + " | ".join(langs) + " | 全庫 |")
    out.append("| --- | --- | --- | " + " | ".join("---" for _ in langs) + " | --- |")
    for r in rows:
        cells = [fmt_cell(r["cells"][l]) for l in langs]
        out.append(f"| {r['id']} {r['title']} | {r['prop']} | {r['gate']} | " + " | ".join(cells) + f" | {fmt_cell(r['total'])} |")
    out.append("")
    out.append("格子＝達成率（往下取到 0.01%，有不合格就不會顯示 100%）。⚠＝讀數不可信（原因見下）。"
               "「—」＝這支檢查器不適用這個語言；「無詞表」＝此語言無詞表；「沒量成」＝檢查器崩潰、逾時或輸出解析不出來，不算合格；"
               "「跳過」＝--fast 跳過。全庫欄只加量成的語言，缺的語言寫在括號裡。"
               "下表「處數」是檢查器自己報的命中處數，含 Hub 裡的命中；不合格檔數不含 Hub。")
    out.append("")
    out.append("| 量尺 | 全庫不合格／受檢 | Hub 不合格（—＝工具不掃 Hub 或分不出） | 處數 | 檢查器 | 抽驗真問題率（筆記 02） |")
    out.append("| --- | --- | --- | --- | --- | --- |")
    for r in rows:
        t = r["total"]
        if t["status"] == OK:
            frac = f"{t['failed']:,}／{t['checked']:,}"
            hub = str(t.get("hub_failed", "")) if t.get("hub_failed") is not None else "—"
            hits = f"{t['hits']:,}" if t.get("hits") is not None else "—"
        else:
            frac, hub, hits = SHORT.get(t["status"], t["status"]), "—", "—"
        out.append(f"| {r['id']} | {frac} | {hub} | {hits} | {r.get('instrument') or '無儀器'} | {r.get('sample_precision') or 'null（沒抽驗）'} |")
    out.append("")
    notes = []
    for r in rows:
        bad = {l: c["reason"] for l, c in r["cells"].items() if c["status"] in (NOT_MEASURED, SKIPPED)}
        unrel = {l: c["unreliable"] for l, c in r["cells"].items() if c.get("unreliable")}
        if bad:
            notes.append(f"- **{r['id']} 沒量成／跳過**：" + "；".join(f"{l}：{v}" for l, v in bad.items()))
        if unrel:
            reasons = sorted(set(unrel.values()))
            notes.append(f"- **{r['id']} 讀數不可信**（{'、'.join(sorted(unrel))}）：" + "；".join(reasons))
    if notes:
        out.append("**沒量成、跳過、讀數不可信**")
        out.append("")
        out.extend(notes)
        out.append("")
    if report["meta"].get("skipped_runs"):
        out.append("**--fast 跳過的檢查器**：" + "、".join(report["meta"]["skipped_runs"]))
        out.append("")
    return "\n".join(out)


def git(*args) -> str:
    try:
        return subprocess.run(["git", *args], cwd=str(REPO), capture_output=True, text=True, timeout=60).stdout.strip()
    except Exception:  # noqa: BLE001
        return ""


# ───────────────────────────── verify-translation driver（子程序模式） ─────────────────────────────

def vt_driver(lang: str) -> int:
    """在同一個行程裡對一個語言的全部非 Hub 譯文呼叫 verify-translation.py 的 main(--json)。唯讀。
    照筆記 02 的 vt_driver.py；一份崩潰只記在那一份，不影響其他份。"""
    import importlib.util
    spec = importlib.util.spec_from_file_location("verify_translation", HERE / "verify-translation.py")
    vt = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(vt)
    files = sorted(p for p in (KNOWLEDGE / lang).rglob("*.md") if not p.name.startswith("_"))
    out = []
    t0 = time.time()
    saved_argv = sys.argv
    for p in files:
        rel = p.relative_to(REPO).as_posix()
        tf = translated_from(p)
        if not tf:
            out.append({"path": rel, "error": "沒有 translatedFrom"})
            continue
        sys.argv = ["verify-translation.py", tf, rel, "--json"]
        buf = io.StringIO()
        code = None
        try:
            with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(io.StringIO()):
                code = vt.main()
        except SystemExit as e:
            code = e.code
        except Exception as e:  # noqa: BLE001
            out.append({"path": rel, "error": repr(e)[:200]})
            continue
        txt = buf.getvalue()
        try:
            j = json.loads(txt[txt.find("{"):]) if "{" in txt else None
        except ValueError:
            j = None
        checks = (j or {}).get("checks", [])
        out.append({"path": rel, "exit": code, "parsed": j is not None,
                    "fail": [c["name"] for c in checks if c.get("level") == "FAIL"],
                    "warn": [c["name"] for c in checks if c.get("level") == "WARN"]})
    sys.argv = saved_argv
    print(json.dumps({"lang": lang, "n": len(out), "secs": round(time.time() - t0, 1), "results": out},
                     ensure_ascii=False))
    return 0


# ───────────────────────────── main ─────────────────────────────

def select_measures(props: Optional[List[str]]) -> List[dict]:
    if not props:
        return list(MEASURES)
    want = {p.strip().upper() for p in props}
    unknown = want - set(PROPS)
    if unknown:
        raise SystemExit(f"不認得的性質：{', '.join(sorted(unknown))}（可用：{', '.join(PROPS)}）")
    return [m for m in MEASURES if m["prop"] in want]


def build_report(measures, ctx, results, opts, started, elapsed) -> dict:
    rows = census(measures, ctx, results)
    skipped = sorted({k[0] for k, r in results.items() if r.skipped})
    return {
        "meta": {
            "tool": "scripts/tools/lang-sync/spec-census.py",
            "started_at": started,
            "elapsed_secs": round(elapsed, 1),
            "head": git("rev-parse", "HEAD"),
            "corpus_commit_knowledge_en": git("log", "-1", "--format=%H", "--", "knowledge/en"),
            "knowledge_uncommitted_files": len([l for l in git("status", "--porcelain", "--", "knowledge").splitlines() if l.strip()]),
            "langs": ctx.langs,
            "props": sorted({m["prop"] for m in measures}, key=lambda p: (p == "GATE", int(p[1:]) if p[1:].isdigit() else 0)),
            "fast": bool(opts.fast),
            "jobs": opts.jobs,
            "timeout": opts.timeout,
            "checker_python": opts.checker_python,
            "skipped_runs": skipped,
            "run_secs": {f"{k[0]}:{k[1] or '全庫'}": round(r.secs, 1) for k, r in sorted(results.items(), key=lambda x: (x[0][0], x[0][1] or "")) if not r.skipped},
            "spec": "reports/stock-verify-and-babel-overhaul-2026-12-19.md §1.2",
            "method_notes": [NOTE01, NOTE02],
        },
        "denominators": {l: {"nonhub": len(ctx.nonhub.get(l, ())), "hub": len(ctx.hub.get(l, ()))} for l in ctx.langs},
        "measures": rows,
    }


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description="譯文終點規格 T1–T17 全庫達成率彙總（唯讀）")
    ap.add_argument("--langs", help="逗號分隔，預設全部 12 語")
    ap.add_argument("--props", help="逗號分隔，例如 T1,T3；GATE＝收件閘門重放")
    ap.add_argument("--json", dest="json_out", help="完整結果寫成這個 JSON 檔")
    ap.add_argument("--md", action="store_true", help="印人讀的總表")
    ap.add_argument("--fast", action="store_true", help=f"跳過全庫跑一次超過 {FAST_LIMIT_SECS} 秒的檢查器")
    ap.add_argument("--jobs", type=int, default=4, help="同時跑幾個「檢查器 × 語言」")
    ap.add_argument("--timeout", type=float, default=1800, help="每一次檢查器呼叫的逾時秒數")
    ap.add_argument("--checker-python", default=shutil.which("python3") or sys.executable,
                    help="跑檢查器用的直譯器（預設 PATH 上的 python3）")
    ap.add_argument("--_vt-driver", dest="vt_driver", help=argparse.SUPPRESS)
    opts = ap.parse_args(argv)

    if opts.vt_driver:
        return vt_driver(opts.vt_driver)

    langs = [l.strip() for l in opts.langs.split(",")] if opts.langs else list(LANGS)
    bad = [l for l in langs if l not in LANGS]
    if bad:
        ap.error(f"不認得的語言：{', '.join(bad)}（可用：{', '.join(LANGS)}）")
    measures = select_measures(opts.props.split(",") if opts.props else None)

    started = datetime.now().astimezone().isoformat(timespec="seconds")
    t0 = time.time()
    ctx = Context(REPO, langs)
    with tempfile.TemporaryDirectory(prefix="spec-census-") as tmp:
        ctx.tmpdir = tmp
        results = execute(measures, ctx, opts, log=lambda s: print(s, file=sys.stderr, flush=True))
        report = build_report(measures, ctx, results, opts, started, time.time() - t0)

    if opts.json_out:
        Path(opts.json_out).parent.mkdir(parents=True, exist_ok=True)
        Path(opts.json_out).write_text(json.dumps(report, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"💾 {opts.json_out}", file=sys.stderr)
    if opts.md or not opts.json_out:
        print(render_md(report))
    return 0


if __name__ == "__main__":
    sys.exit(main())
