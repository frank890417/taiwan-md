"""atom-provenance — 文章的年份、數字、引語，在研究報告裡找不找得到、找到的地方上下文合不合。

## 為什麼存在

quote-fidelity 只比帶腳註的引語。正文裡更多的是年份與數字：「教了二十一年書」「1968 年完稿」。
寫手手上有研究報告，卻常從記憶補一個數字，或把報告裡另一件事的年份借過來（年份對、事件錯）。
這支把正文每個年份、帶單位的數字、帶腳註的引語，對回 frontmatter `researchReport` 指的那份報告：

    AP1（孤兒候選）：數值在報告全文任何地方都找不到。
    AP2（錯綁候選）：數值找得到，但報告裡每一處出現的位置，前後 90 字跟文章那一句
                    共有的中文二字組都不到 4 個。

兩條都是 INFO：只列給查核的人縮小範圍，不判真偽，不擋任何閘門。判準與排除範圍的細節
（數值互通、正文範圍、跟原型的差異）寫在 lib/article_health/atom_provenance_lib.py 的檔頭。

## 邊界

- 只跑 frontmatter 有 `researchReport` 且檔案讀得到的 zh-TW 文章；其他文章一聲不吭地跳過
  （不像 quote-fidelity 會提示「沒有 researchReport」——全站八成文章沒有，提示只會刷屏）。
- 每篇最多回報 `max_reported` 條（預設 15），AP1 先、AP2 後，各自依行序；第一條訊息帶總數。
- 報告寫得越完整，AP1 越少；報告裡如果放了文章草稿或投影藍圖，數值會自己對到自己，
  AP1／AP2 都量不到。這是報告的形狀，不是這支能分辨的。

## 上線狀態（2026-12-19）

新檢查，尚未在真人判讀過的樣本上驗證準確度：pre-commit、ci-deploy、dashboard 三個 profile
在 config 顯性關掉（不進閘門、不改 dashboard 數字），只在 `--check=atom-provenance`
（預設 release-pr profile）或不帶 `--check` 的 release-pr 全跑時出現。
全庫量測與抽樣：reports/research/2026-12/writing-loop/atom-provenance-sweep.md。
"""

from __future__ import annotations

from typing import Any, Iterator

from .. import atom_provenance_lib as lib
from ..types import FileTarget, Severity, Violation

CHECK_NAME = "atom-provenance"
DIMENSION = "factcheck"
DEFAULT_SEVERITY = Severity.INFO
EDITORIAL_REF = "reports/research/2026-12/writing-loop/PROTOCOL.md"
APPLIES_TO = ["zh-TW"]

DEFAULT_MAX_REPORTED = 15
_SNIPPET_CHARS = 120
_KIND_LABEL = {"year": "年份", "num": "數字", "quote": "引語"}


def _atom_label(r: lib.AtomResult) -> str:
    a = r.atom
    text = (r.original or a.raw).strip()
    if a.kind == "quote":
        inner = text[1:-1]
        return f"引語「{inner[:30]}{'…' if len(inner) > 30 else ''}」"
    return f"{_KIND_LABEL[a.kind]}「{text}」（= {a.key[2:]}）"


def _message(r: lib.AtomResult, window: int, min_shared: int) -> tuple[str, str]:
    label = _atom_label(r)
    if r.rule == "AP1":
        if r.atom.kind == "quote":
            msg = f"AP1 孤兒候選：{label} 去標點後在研究報告全文找不到（有省略號時逐段找）"
        else:
            msg = (
                f"AP1 孤兒候選：{label} 在研究報告全文找不到"
                "（已互通中文／阿拉伯數字、民國／西元、萬／億倍率）"
            )
        fix = (
            "回研究報告找這個數值的出處：報告沒有就是寫作時從別處帶進來的，"
            "先把來源補進報告（含網址）再引用，或改寫、刪除。"
        )
    else:
        msg = (
            f"AP2 錯綁候選：{label} 在研究報告出現 {r.n_positions} 處，"
            f"但每一處前後 {window} 字跟這句的共同二字組最多 {r.best_shared} 個（門檻 {min_shared}）"
        )
        fix = (
            "報告裡有同一個數值，上下文卻不像同一件事：確認文章這句綁的事件、場次、主詞"
            "跟報告那一處是不是同一個（常見：年份對、事件錯）。"
        )
    return msg, fix


def check(target: FileTarget, config: dict[str, Any]) -> Iterator[Violation]:
    opts = config if isinstance(config, dict) else {}
    # runner 已在 profile 層排除 enabled=false；這裡保留第二道（直接呼叫 check() 時）。
    if opts.get("enabled", True) is False:
        return
    if lib.is_excluded_path(str(target.path)):
        return

    window = int(opts.get("window", lib.DEFAULT_WINDOW))
    min_shared = int(opts.get("min_shared_bigrams", lib.DEFAULT_MIN_SHARED))
    max_reported = int(opts.get("max_reported", DEFAULT_MAX_REPORTED))
    analysis = lib.analyze(
        target,
        window=window,
        min_shared=min_shared,
        quote_min_cjk=int(opts.get("quote_min_cjk", lib.DEFAULT_QUOTE_MIN_CJK)),
    )
    if analysis is None:
        return  # 沒有 researchReport 或讀不到：安靜跳過

    ap1 = [r for r in analysis.results if r.rule == "AP1"]
    ap2 = [r for r in analysis.results if r.rule == "AP2"]
    hits = ap1 + ap2  # AP1（找不到）比 AP2（上下文不合）強，截斷時先保 AP1
    if not hits:
        return

    shown = hits[:max(0, max_reported)]
    more = f"；只列前 {len(shown)} 條" if len(hits) > len(shown) else ""
    header = (
        f"［本篇 {analysis.atoms} 個原子：AP1 孤兒候選 {len(ap1)} 條、"
        f"AP2 錯綁候選 {len(ap2)} 條{more}］"
    )
    for i, r in enumerate(shown):
        msg, fix = _message(r, window, min_shared)
        yield Violation(
            check=CHECK_NAME,
            severity=Severity.INFO,
            message=(header + msg) if i == 0 else msg,
            line=r.line,
            snippet=r.sentence[:_SNIPPET_CHARS],
            fix_suggestion=fix,
            editorial_ref=EDITORIAL_REF,
        )
