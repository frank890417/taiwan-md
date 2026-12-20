"""lookalike_codepoint — 畫面上同一個字、底下是另一個碼位。

Canonical: REFLEXES #16「延伸（碼位層）」＋ LESSONS
`lookalike-codepoints-break-text-matching`（vc=3，2026-12-20 self-evolve 儀器化）。

相容表意字（U+F900–FAFF、U+2F800–2FA1F 裡會被 NFC 正規化掉的那些）、康熙部首
（U+2F00–2FDF）與部首補充（U+2E80–2EFF），讀起來跟一般漢字一模一樣，搜尋、比對、
替換腳本卻全部落空。三例：04-10 用語庫 86 個 YAML 檔名帶 U+F9xx；06-13 一個 U+F906
讓 git 看不見磁碟上的改動；12-13〈林爽文〉混了 46 個相容字，巡邏替換腳本兩次對不上
畫面上一模一樣的句子（`6d4e5104a0`）。

判準零判斷：碼位落在上述區段，且（部首兩區）或（相容區裡 NFC 會改寫的字）。
相容區有十二個字（U+FA0E 等）本身就是統一表意字、NFC 不改寫，不報。
修法是 NFKC／NFC 對回統一表意字，可逆且不改字形，所以附 fix()。

不跳過 protected regions：碼位錯在網址或程式碼裡一樣會讓比對落空。
"""

from __future__ import annotations

import re
import unicodedata
from typing import Any, Iterator

from ..types import FileTarget, Severity, Violation

CHECK_NAME = "lookalike-codepoint"
DIMENSION = "encoding"
DEFAULT_SEVERITY = Severity.WARN
EDITORIAL_REF = "REFLEXES #16 延伸（碼位層）"
APPLIES_TO = ["*"]

_CANDIDATE = re.compile("[⺀-⻿⼀-⿟豈-﫿\U0002F800-\U0002FA1F]")
DEFAULT_MAX = 20


def is_lookalike(ch: str) -> bool:
    o = ord(ch)
    if 0x2E80 <= o <= 0x2FDF:  # 部首補充＋康熙部首
        return True
    if 0xF900 <= o <= 0xFAFF or 0x2F800 <= o <= 0x2FA1F:
        return unicodedata.normalize("NFC", ch) != ch
    return False


def canonical(ch: str) -> str:
    """對回統一表意字；部首補充區有些字沒有 NFKC 對應，原樣回傳（只報不修）。"""
    nfc = unicodedata.normalize("NFC", ch)
    if nfc != ch:
        return nfc
    return unicodedata.normalize("NFKC", ch)


def _line_col(text: str, pos: int) -> tuple[int, int]:
    line = text.count("\n", 0, pos) + 1
    return line, pos - (text.rfind("\n", 0, pos) + 1) + 1


def _scan(text: str) -> Iterator[re.Match]:
    for m in _CANDIDATE.finditer(text):
        if is_lookalike(m.group(0)):
            yield m


def check(target: FileTarget, config: dict[str, Any]) -> Iterator[Violation]:
    limit = (config or {}).get("max_reported", DEFAULT_MAX)
    # frontmatter 也掃：title／description 裡的錯碼位一樣會讓搜尋落空
    text = target.text
    seen = 0
    total = 0
    first: list[tuple[int, str]] = []
    for m in _scan(text):
        total += 1
        if seen < limit:
            first.append((m.start(), m.group(0)))
            seen += 1
    for pos, ch in first:
        line, col = _line_col(text, pos)
        ls = text.rfind("\n", 0, pos) + 1
        le = text.find("\n", pos)
        snippet = text[ls : le if le != -1 else len(text)].strip()[:80]
        fixed = canonical(ch)
        hint = f"→ {fixed}（U+{ord(fixed):04X}）" if fixed != ch else "（無 NFKC 對應，需人工換字）"
        more = f"；本檔共 {total} 個，只列前 {limit}" if total > limit and pos == first[-1][0] else ""
        yield Violation(
            check=CHECK_NAME,
            severity=DEFAULT_SEVERITY,
            message=f"相容／部首碼位 U+{ord(ch):04X}「{ch}」{hint}{more}",
            line=line,
            col=col,
            snippet=snippet,
            fix_suggestion=fixed if fixed != ch else None,
            editorial_ref=EDITORIAL_REF,
        )


def fix_text(text: str) -> str:
    return _CANDIDATE.sub(lambda m: canonical(m.group(0)) if is_lookalike(m.group(0)) else m.group(0), text)


def fix(target: FileTarget, config: dict[str, Any]) -> bool:
    raw = target.path.read_text(encoding="utf-8")
    new = fix_text(raw)
    if new == raw:
        return False
    if (config or {}).get("dry_run"):
        return True
    target.path.write_text(new, encoding="utf-8")
    return True
