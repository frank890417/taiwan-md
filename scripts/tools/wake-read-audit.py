#!/usr/bin/env python3
"""wake-read-audit — 從 Claude Code 對話紀錄量每一班甦醒實際讀了多少、花了多少。

回答三題（全部從 transcript 的事實取數，不靠當班自述）：
  1. 這一班有沒有跑 wake-context、Read 了落檔的哪些行域、有沒有讀到 wake:END sentinel。
  2. 甦醒讓 context 長大多少 token（讀取前後兩次 API 呼叫的 context 大小相減）。
  3. 這些 token 之後被帶著走了幾輪（每一輪都以 cache read 計費一次）。

用法：
  python3 scripts/tools/wake-read-audit.py --since 2026-12-05 [--until 2026-12-19]
        [--projects-dir ~/.claude/projects] [--match taiwan-md] [--json out.json]

輸出只有彙總數字與班別名稱，不印任何對話內容。
"""
from __future__ import annotations

import argparse
import json
import re
import statistics
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone, timedelta
from pathlib import Path

TPE = timezone(timedelta(hours=8))
# 三個 tier 各落一個檔；只認 latest 會把 lean／core 班判成「沒讀」（REFLEXES #99，
# 來源 pilot-ruler-watches-only-the-old-path，2026-12-27 self-evolve 補上）
WAKE_FILES = ("wake-context.latest.md", "wake-context.lean.md", "wake-context.core.md")
ROUTINE_RE = re.compile(r"(twmd-[a-z0-9-]+|taiwanmd-routine-[a-z0-9-]+|semiont-heartbeat)")
# 計費權重（以一般 input token = 1 為單位；Anthropic 公開價目的相對比例）
W_INPUT, W_CACHE_WRITE_5M, W_CACHE_WRITE_1H, W_CACHE_READ, W_OUTPUT = 1.0, 1.25, 2.0, 0.1, 5.0


def parse_ts(s: str | None):
    if not s:
        return None
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00"))
    except ValueError:
        return None


def text_of(content) -> str:
    if isinstance(content, str):
        return content
    out = []
    for c in content or []:
        if isinstance(c, dict):
            if c.get("type") == "text":
                out.append(c.get("text", ""))
            elif c.get("type") == "tool_result":
                out.append(text_of(c.get("content")))
    return "\n".join(out)


def classify(first_user: str, cwd: str) -> str:
    m = ROUTINE_RE.search(first_user[:4000])
    if m:
        return m.group(1).replace("taiwanmd-routine-", "")
    m = ROUTINE_RE.search(cwd or "")
    if m:
        return m.group(1)
    return "manual"


def analyse(path: Path):
    calls = []  # 去重後的 API 呼叫：dict(ts, ctx, usage)
    seen_ids = {}
    first_user = None
    cwd = ""
    start = None
    wake_run_idx = None  # 跑 wake-context.py 當下已發生的 API 呼叫數
    reads = []  # (call_idx, offset, limit)
    read_tool_ids = {}
    sentinel_seen = False
    head_tail_on_wake = False
    total_lines = None
    compactions = 0
    models = Counter()
    become_read = False

    with path.open(encoding="utf-8", errors="replace") as fh:
        for line in fh:
            try:
                d = json.loads(line)
            except json.JSONDecodeError:
                continue
            if d.get("isSidechain"):
                continue
            t = d.get("type")
            ts = parse_ts(d.get("timestamp"))
            if ts and start is None:
                start = ts
            cwd = d.get("cwd") or cwd
            if d.get("isCompactSummary") or t == "summary" and compactions == 0 and calls:
                compactions += 1
            msg = d.get("message") or {}
            if t == "user":
                content = msg.get("content")
                if first_user is None and not d.get("isMeta"):
                    txt = text_of(content).strip()
                    if txt and "tool_result" not in str(type(content)):
                        first_user = txt
                if isinstance(content, list):
                    for c in content:
                        if isinstance(c, dict) and c.get("type") == "tool_result":
                            body = text_of(c.get("content"))
                            tid = c.get("tool_use_id")
                            if tid in read_tool_ids and "wake:END" in body:
                                sentinel_seen = True
                            if "wake-context manifest" in body:
                                m = re.search(r"([\d,]+) bytes / ([\d,]+) 行", body)
                                if m:
                                    total_lines = int(m.group(2).replace(",", ""))
            elif t == "assistant":
                mid = msg.get("id")
                usage = msg.get("usage") or {}
                model = msg.get("model")
                if model and model != "<synthetic>":
                    if mid not in seen_ids:
                        seen_ids[mid] = len(calls)
                        cc = usage.get("cache_creation") or {}
                        calls.append(
                            {
                                "ts": ts,
                                "in": usage.get("input_tokens", 0) or 0,
                                "cw": usage.get("cache_creation_input_tokens", 0) or 0,
                                "cw1h": cc.get("ephemeral_1h_input_tokens", 0) or 0,
                                "cr": usage.get("cache_read_input_tokens", 0) or 0,
                                "out": usage.get("output_tokens", 0) or 0,
                            }
                        )
                        models[model] += 1
                    else:
                        # 同一則訊息的後續串流片段：output 取最大值
                        c0 = calls[seen_ids[mid]]
                        c0["out"] = max(c0["out"], usage.get("output_tokens", 0) or 0)
                for c in msg.get("content") or []:
                    if not isinstance(c, dict) or c.get("type") != "tool_use":
                        continue
                    inp = c.get("input") or {}
                    name = c.get("name")
                    if name == "Bash":
                        cmd = inp.get("command", "")
                        if "wake-context.py" in cmd and wake_run_idx is None:
                            wake_run_idx = len(calls)
                        if any(w in cmd for w in WAKE_FILES) and re.search(r"\b(head|tail|sed -n|awk)\b", cmd):
                            head_tail_on_wake = True
                    elif name == "Read":
                        fp = inp.get("file_path", "")
                        if fp.endswith(WAKE_FILES):
                            reads.append((len(calls), inp.get("offset") or 1, inp.get("limit")))
                            read_tool_ids[c.get("id")] = True
                        elif fp.endswith("BECOME_TAIWANMD.md"):
                            become_read = True

    if not calls or start is None:
        return None

    def ctx(c):
        return c["in"] + c["cw"] + c["cr"]

    # 行域覆蓋
    covered = set()
    for _, off, lim in reads:
        end = off + (lim if lim else 2000)
        covered.update(range(off, end))
    coverage = None
    if total_lines:
        coverage = len([x for x in covered if 1 <= x <= total_lines]) / total_lines

    # 甦醒造成的 context 增量：第一次 wake Read 所在呼叫的 context → 最後一次 wake Read 之後下一次呼叫的 context
    wake_delta = None
    calls_after_wake = None
    if reads:
        first_i = min(r[0] for r in reads) - 1
        last_i = max(r[0] for r in reads)  # 這次呼叫的 input 已含最後一頁結果
        if 0 <= first_i < len(calls) and last_i < len(calls):
            wake_delta = ctx(calls[last_i]) - ctx(calls[first_i])
            calls_after_wake = len(calls) - last_i

    billed = sum(
        c["in"] * W_INPUT
        + (c["cw"] - c["cw1h"]) * W_CACHE_WRITE_5M
        + c["cw1h"] * W_CACHE_WRITE_1H
        + c["cr"] * W_CACHE_READ
        + c["out"] * W_OUTPUT
        for c in calls
    )
    wake_billed = None
    if wake_delta and wake_delta > 0:
        # 寫入快取一次＋之後每一輪讀一次
        wake_billed = wake_delta * (W_CACHE_WRITE_1H if any(c["cw1h"] for c in calls) else W_CACHE_WRITE_5M)
        wake_billed += wake_delta * W_CACHE_READ * max(0, (calls_after_wake or 1) - 1)

    return {
        "file": path.name,
        "start": start.astimezone(TPE).isoformat(timespec="minutes"),
        "day": start.astimezone(TPE).date().isoformat(),
        "shift": classify(first_user or "", cwd),
        "model": models.most_common(1)[0][0] if models else None,
        "api_calls": len(calls),
        "ctx_first": ctx(calls[0]),
        "ctx_max": max(ctx(c) for c in calls),
        "wake_ran": wake_run_idx is not None,
        "become_read": become_read,
        "wake_reads": len(reads),
        "wake_total_lines": total_lines,
        "wake_coverage": round(coverage, 3) if coverage is not None else None,
        "sentinel_seen": sentinel_seen,
        "head_tail_on_wake": head_tail_on_wake,
        "wake_delta_tokens": wake_delta,
        "calls_after_wake": calls_after_wake,
        "billed_units": round(billed),
        "wake_billed_units": round(wake_billed) if wake_billed else None,
        "compactions": compactions,
        "out_tokens": sum(c["out"] for c in calls),
    }


def med(xs):
    xs = [x for x in xs if x is not None]
    return round(statistics.median(xs)) if xs else None


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--since", required=True)
    ap.add_argument("--until", default=None)
    ap.add_argument("--projects-dir", default=str(Path.home() / ".claude" / "projects"))
    ap.add_argument("--match", default="taiwan-md")
    ap.add_argument("--json", default=None)
    ap.add_argument("--min-calls", type=int, default=3, help="少於這個 API 呼叫數的紀錄視為空殼，不列入")
    a = ap.parse_args()

    since = datetime.fromisoformat(a.since).replace(tzinfo=TPE)
    until = datetime.fromisoformat(a.until).replace(tzinfo=TPE) if a.until else None
    if until and len(a.until) == 10:  # 只給日期 = 含當天整天（原本 < 當天 00:00，把當天全切掉）
        until += timedelta(days=1)
    rows = []
    for proj in sorted(Path(a.projects_dir).glob(f"*{a.match}*")):
        for f in proj.glob("*.jsonl"):
            if datetime.fromtimestamp(f.stat().st_mtime, TPE) < since:
                continue
            r = analyse(f)
            if not r or r["api_calls"] < a.min_calls:
                continue
            st = datetime.fromisoformat(r["start"])
            if st < since or (until and st >= until):
                continue
            rows.append(r)
    rows.sort(key=lambda r: r["start"])
    if a.json:
        Path(a.json).write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")

    n = len(rows)
    woke = [r for r in rows if r["wake_ran"]]
    read_any = [r for r in woke if r["wake_reads"]]
    full = [r for r in read_any if r["sentinel_seen"]]
    print(f"期間 {a.since} 〜 {a.until or '今'}：{n} 班（API 呼叫 ≥ {a.min_calls}）")
    days = Counter(r["day"] for r in rows)
    if days:
        print(f"  每天班數：中位 {med(days.values())}、最少 {min(days.values())}、最多 {max(days.values())}（{len(days)} 天）")
    print(f"  有跑 wake-context：{len(woke)}（{len(woke) / n:.0%}）" if n else "")
    print(f"  有 Read 落檔：{len(read_any)}；讀到 wake:END sentinel：{len(full)}"
          f"（佔有跑的 {len(full) / len(woke):.0%}）" if woke else "")
    ht = [r for r in rows if r["head_tail_on_wake"]]
    print(f"  對落檔用 head/tail/sed/awk：{len(ht)} 班，其中沒讀到 sentinel 的 {sum(1 for r in ht if not r['sentinel_seen'])} 班"
          f"（讀完之後再用 grep 類指令回查不算截斷）")
    print(f"  第一次 API 呼叫時的 context（甦醒之前就在的量）：中位 {med(r['ctx_first'] for r in rows)} token")
    print(f"  甦醒 context 增量（token）：中位 {med(r['wake_delta_tokens'] for r in full)}（讀完的班）"
          f"／{med(r['wake_delta_tokens'] for r in read_any if not r['sentinel_seen'])}（沒讀完的班）")
    print(f"  甦醒後還跑幾輪 API 呼叫：中位 {med(r['calls_after_wake'] for r in read_any)}")
    tot = sum(r["billed_units"] for r in rows)
    wk = sum(r["wake_billed_units"] or 0 for r in rows)
    if tot:
        print(f"  甦醒內容的計費份額（寫入一次＋每輪帶著走）：{wk / tot:.1%}（{wk:,.0f}／{tot:,.0f} 單位）")
    print()
    print("| 班別 | 班數 | 有甦醒 | 讀到 sentinel | 覆蓋率中位 | 甦醒增量中位 | 起始 context 中位 | 之後輪數中位 | 甦醒計費份額 |")
    print("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
    by = defaultdict(list)
    for r in rows:
        by[r["shift"]].append(r)
    for shift, rs in sorted(by.items(), key=lambda kv: -len(kv[1])):
        w = [r for r in rs if r["wake_ran"]]
        ra = [r for r in w if r["wake_reads"]]
        cov = [r["wake_coverage"] for r in ra if r["wake_coverage"] is not None]
        t = sum(r["billed_units"] for r in rs)
        k = sum(r["wake_billed_units"] or 0 for r in rs)
        print(
            f"| {shift} | {len(rs)} | {len(w)} | {sum(1 for r in ra if r['sentinel_seen'])} | "
            f"{statistics.median(cov):.0%} |" if cov else f"| {shift} | {len(rs)} | {len(w)} | 0 | — |",
            f" {med(r['wake_delta_tokens'] for r in ra) or '—'} | {med(r['ctx_first'] for r in rs)} | "
            f"{med(r['calls_after_wake'] for r in ra) or '—'} | {k / t:.0%} |" if t else " — | — | — | — |",
        )
    return 0


if __name__ == "__main__":
    sys.exit(main())
