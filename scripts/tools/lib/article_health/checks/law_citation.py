"""law-citation — 文章引用的「某某法第 N 條（第 N 項／款）」對全國法規資料庫（只報告，不擋 commit）。

判準與 CLI 共用 `lib/law_citation.py`，這裡只負責把判定翻成 article-health 的 Violation：

  確定錯（條號不存在／項款超出且該條沒修正過）  → WARN，逐筆
  需要人看（已廢止、舊名、（刪除）、可能是舊版）   → INFO，逐筆
  無法判定（不在資料庫、外國法、一對多簡稱⋯）     → INFO，彙整成一條（附前三例）
  本法／同法、左邊沒有法名                        → 不出聲（漏斗計數在 CLI）

沒有法規資料時（本機沒跑過 `law-citation-check.py --fetch`）：本篇有像法條引用的寫法
就回一條 WARN「沒有資料，沒有檢查」，不回綠燈（REFLEXES #85）。plugin 絕不下載。

全站掃描的 ci-deploy／dashboard 兩個 profile 在 config 裡顯性關掉：CI 沒有法規快取，
開著只會每篇多一條「沒量到」。pre-commit（觸檔）與 release-pr（單檔、不帶 profile）開著。
要不要升成閘門是待決題（品質閘門屬哲宇決定，BECOME 鐵律 10），見
reports/law-citation-check-2026-12-12.md。

誕生：2026-12-12，參考有人用 Lean 掃全國法規資料庫找出的法規引用錯誤（只借方法，
未用其程式或資料），加上同日審 PR 碰到〈國葬法〉第 11 條只引半句。
"""

from __future__ import annotations

import re
from collections import Counter
from typing import Any, Iterator

from ..types import FileTarget, Severity, Violation

try:  # 從 scripts/tools 起跑（article-health.py、pytest conftest 都把它放進 sys.path）
    from lib import law_citation as lc
except ImportError:  # pragma: no cover — 套件式 import 路徑
    from ... import law_citation as lc  # type: ignore

CHECK_NAME = "law-citation"
DIMENSION = "citation"
DEFAULT_SEVERITY = Severity.WARN
EDITORIAL_REF = "scripts/tools/law-citation-check.py（判準 lib/law_citation.py）"
APPLIES_TO = ["zh-TW"]

# 先用便宜的正則看有沒有「第…條」或「§數字」，沒有就不必讀索引
_QUICK = re.compile(r"第\s*[0-9０-９〇○零一二三四五六七八九十百千兩]{1,8}\s*(?:[-－]\s*\d+\s*)?條|§\s*\d")


def check(target: FileTarget, config: dict[str, Any]) -> Iterator[Violation]:
    config = config or {}
    if not config.get("enabled", True):
        return
    text = target.body_without_protected()
    if not _QUICK.search(text):
        return
    idx = lc.load_index(config.get("index_path"))
    if idx is None:
        n = lc.count_candidates(text)
        if n:
            yield Violation(
                check=CHECK_NAME,
                severity=Severity.WARN,
                message=(
                    f"沒有法規資料，沒有檢查：本篇有 {n} 處像法條引用的寫法都沒量（不是通過）。"
                    "先跑 python3 scripts/tools/law-citation-check.py --fetch"
                ),
                editorial_ref=EDITORIAL_REF,
            )
        return

    undetermined = []
    for f in lc.scan_text(text, idx):
        b = f.bucket
        # 行號要數原文的換行：遮罩把跨行的程式碼區塊連換行一起蓋掉，位置不變、換行數會少
        line = lc.line_of(target.body, f.citation.pos)
        label = lc.BUCKET_LABEL[b]
        if b in lc.DEFINITE:
            yield Violation(
                check=CHECK_NAME,
                severity=Severity.WARN,
                message=f"{label}：{f.message}",
                line=line,
                snippet=f.citation.raw,
                fix_suggestion=f.law.url if f.law else None,
                editorial_ref=EDITORIAL_REF,
            )
        elif b in lc.NEEDS_LOOK:
            yield Violation(
                check=CHECK_NAME,
                severity=Severity.INFO,
                message=f"{label}：{f.message}",
                line=line,
                snippet=f.citation.raw,
                fix_suggestion=f.law.url if f.law else None,
                editorial_ref=EDITORIAL_REF,
            )
        elif b in lc.UNDETERMINED:
            undetermined.append((line, f))
    if undetermined:
        kinds = Counter(lc.BUCKET_LABEL[f.bucket].replace("無法判定：", "") for _, f in undetermined)
        ex = "、".join(f"L{ln}「{f.citation.name}」{f.citation.raw}" for ln, f in undetermined[:3])
        yield Violation(
            check=CHECK_NAME,
            severity=Severity.INFO,
            message=(
                f"{len(undetermined)} 處法條引用無法判定（"
                + "、".join(f"{k} {v}" for k, v in kinds.most_common())
                + f"）：{ex}"
                + ("…" if len(undetermined) > 3 else "")
                + "；逐筆看 python3 scripts/tools/law-citation-check.py <檔> --show=undetermined"
            ),
            line=undetermined[0][0],
            editorial_ref=EDITORIAL_REF,
        )
