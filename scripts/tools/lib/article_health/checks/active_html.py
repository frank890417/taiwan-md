"""active-html — 正文裡會在讀者瀏覽器執行的 HTML（儲存型 XSS 的入口）。

## 為什麼存在（2026-12-15，威脅模型 reports/security-threat-model-2026-12-15.md 路徑 4）

Astro 的 markdown 流程不 sanitize，站上也沒有 CSP，文章裡寫的 HTML 會原樣輸出。
12-15 實測：一篇含 `<script>`、`<img onerror>`、外站 `<iframe>` 的文章，pre-commit 與
ci-deploy 兩把量尺都 hard=0 放行。讀者的 Supabase 登入 session 跟文章同網域，所以一篇
被合併的投稿就能偷 session、冒名送回報。投稿量一晚三十篇、又先合併再修，這個窗口是真的。

## 為什麼直接 HARD

存量是零：12-15 全庫（中文母稿與十二語譯文）掃過，沒有任何 `<script>`、事件屬性或
`javascript:` 網址；iframe 3,090 個，全部來自 www.youtube.com 與 open.spotify.com。
硬閘不會擋到任何既有文章，只擋新的。

## 判準

圍欄程式碼區塊（```）裡的不算，那是給讀者看的範例，不會被執行。

- `<script`、`<object`、`<embed`、`<form`、`<style`、`<base`、`<meta http-equiv`
- 任何標籤上的 `on*=` 事件屬性
- `javascript:`、`vbscript:` 網址，與 `data:text/html`
- `<iframe>` 的 src 不在白名單（YouTube、Spotify、Vimeo）
"""

from __future__ import annotations

import re
from typing import Any, Iterator

from ..types import FileTarget, Severity, Violation

CHECK_NAME = "active-html"
DIMENSION = "structure"
DEFAULT_SEVERITY = Severity.HARD
EDITORIAL_REF = "reports/security-threat-model-2026-12-15.md §路徑 4"
APPLIES_TO = ["*"]

IFRAME_HOSTS = {
    "www.youtube.com",
    "youtube.com",
    "www.youtube-nocookie.com",
    "open.spotify.com",
    "player.vimeo.com",
}

_FENCE = re.compile(r"^\s*(```|~~~)")
_RULES: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"<\s*(script|object|embed|form|style|base)\b", re.I), "危險標籤"),
    (re.compile(r"<\s*meta\b[^>]*http-equiv", re.I), "meta http-equiv"),
    (re.compile(r"<[a-z][^<>]*?\son[a-z]+\s*=", re.I | re.S), "事件屬性 on*="),
    (re.compile(r"(javascript|vbscript)\s*:", re.I), "script 網址"),
    (re.compile(r"data:\s*text/html", re.I), "data:text/html"),
]
_IFRAME_TAG = re.compile(r"<\s*iframe\b([^>]*)>", re.I | re.S)
_SRC = re.compile(r"\bsrc\s*=\s*[\"']?([^\"'\s>]+)", re.I)


def _iframe_ok(src: str) -> bool:
    s = src.strip()
    host = re.sub(r"^(https?:)?//", "", s).split("/")[0].lower()
    return s.lower().startswith(("https://", "//")) and host in IFRAME_HOSTS


def _blank_fences(body: str) -> str:
    """圍欄程式碼區塊換成同樣行數的空行，行號不變。"""
    out, in_fence = [], False
    for line in body.split("\n"):
        if _FENCE.match(line):
            in_fence = not in_fence
            out.append("")
            continue
        out.append("" if in_fence else line)
    return "\n".join(out)


def check(target: FileTarget, config: dict[str, Any]) -> Iterator[Violation]:
    text = _blank_fences(target.body)
    line_of = lambda pos: text.count("\n", 0, pos) + 1  # noqa: E731
    for rx, label in _RULES:
        for m in rx.finditer(text):
            yield Violation(
                check=CHECK_NAME,
                severity=Severity.HARD,
                message=f"正文有會在讀者瀏覽器執行的 HTML（{label}）：站上不消毒文章 HTML，這會原樣輸出。",
                line=line_of(m.start()),
                snippet=text[m.start() : m.start() + 60].replace("\n", " ").strip()[:80],
                fix_suggestion="刪掉這段 HTML；要嵌影片或音樂用白名單內的 iframe（YouTube、Spotify、Vimeo）",
                editorial_ref=EDITORIAL_REF,
            )
    for m in _IFRAME_TAG.finditer(text):
        sm = _SRC.search(m.group(1))
        src = sm.group(1) if sm else ""
        if not _iframe_ok(src):
            yield Violation(
                check=CHECK_NAME,
                severity=Severity.HARD,
                message=f"iframe 來源不在白名單：{src or '（沒有 src）'}",
                line=line_of(m.start()),
                snippet=text[m.start() : m.start() + 80].replace("\n", " ").strip(),
                fix_suggestion="只接受 https 的 YouTube、Spotify、Vimeo 嵌入；其他來源改成一般連結",
                editorial_ref=EDITORIAL_REF,
            )
