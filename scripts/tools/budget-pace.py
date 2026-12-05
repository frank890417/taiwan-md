#!/usr/bin/env python3
"""
budget-pace.py — Claude 帳號週額度的節律量測（心跳該跑重活還是輕活）

2026-10-07 心跳的病例：帳號週額度在 10-04 凌晨（重置後第 3.2 天）用完，兩台
機器的所有排程一起停了 87 小時——營運機十四條 routine、本機每 6 小時一次的
心跳、週末反思鏈六條（news-lens／週報／distill／self-evolve／routine-audit／
supporters）整批落空，直到週三 20:00 重置。飛輪自己不知道有「一週」這個節律，
前三天全速跑，後四天全黑。

本工具只做算術（MANIFESTO §14：能機械化的交給儀器）。額度讀數要由 session 從
Claude Code 的 `mcp__ccd_session_mgmt__get_usage` 取得（Bash 讀不到），把
「Weekly · all models」那格的 percentUsed 與 resetsAt 傳進來：

  python3 scripts/tools/budget-pace.py --used 37 --resets-at 2026-10-14T12:00:00Z
  python3 scripts/tools/budget-pace.py --used 37 --resets-at ... --log 2026-10-07-204029-semiont-heartbeat --phase start

判讀（印一行 verdict，exit code 同步）：
  🟢 normal  (exit 0) 照目前速度，到重置時用不完
  🟡 lean    (exit 1) 照目前速度會在重置前用完——可選的重活（子代扇出、整批巡邏、
                      委派層翻譯）縮小，讓位給必要的入口班（讀者回報、孢子 D+0、PR）
  🔴 reserve (exit 2) 已用到保留線（預設 85%）——只做必要的事，剩下的留給入口班

前 12 小時樣本太少，不做線性外推，只看絕對值（> 15% 即 lean）。

斜率拆分（2026-12-06 self-evolve，MEMORY §神經迴路「額度見底時間拿前一段斜率往後推，
而斜率由那幾個小時誰在場決定」vc=3）：判讀行底下多印一行，把本週 ledger 讀數之間的
每一段，按「這段時間有沒有人在場」切成兩桶。在場的訊號跟 observer-presence.py 同一
把尺：memory 檔名 handle 不是 routine handle（哲宇手動 session、開票夜支線這類），
或 ledger 那一筆的 session handle 不是 routine。一段區間的起點往前兩小時內、或區間
裡面有在場訊號，整段算「有人在場」。只拿沒人在場的段落算出來的斜率，回答的是「如果
接下來沒人回來，見底在哪裡」——11-27〜11-29 三班的見底推估都沒兌現，因為它們用的是
混了在場段落的總斜率。這一行只是讀數，不改 verdict 也不改任何門檻。

--log 把讀數 append 進 data/compute/claude-usage-ledger.jsonl（一行一筆），同一個
session 的 start／end 兩筆相減就是這班花掉幾 %。量測先於優化：有了每班的成本，
才談得上該把額度分給誰。
"""
import argparse
import datetime as dt
import importlib.util
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
LEDGER = REPO / "data/compute/claude-usage-ledger.jsonl"
WEEK = dt.timedelta(days=7)
MIN_ELAPSED_H = 12        # 少於此不外推
EARLY_LEAN_PCT = 15       # 前 12 小時的絕對門檻
RESERVE_PCT = 85          # 保留線
PRESENCE_LEAD_H = 2       # 手動 session 只知道起點；起點往後兩小時都算在場
MEMORY_DIR = REPO / "docs/semiont/memory"
TPE = dt.timezone(dt.timedelta(hours=8))
SESSION_RE = re.compile(r"^(20\d\d)-(\d\d)-(\d\d)-(\d{2})(\d{2})(\d{2})-(.+?)(?:\.md)?$")


def parse_iso(s):
    s = s.strip().replace("Z", "+00:00")
    t = dt.datetime.fromisoformat(s)
    return t if t.tzinfo else t.replace(tzinfo=dt.timezone.utc)


def assess(used, resets_at, now, reserve=RESERVE_PCT):
    week_start = resets_at - WEEK
    elapsed_h = max((now - week_start).total_seconds() / 3600, 0.0)
    left_h = max((resets_at - now).total_seconds() / 3600, 0.0)
    elapsed_pct = min(elapsed_h / (WEEK.total_seconds() / 3600) * 100, 100.0)
    out = {
        "used_pct": used, "elapsed_pct": round(elapsed_pct, 1),
        "hours_left": round(left_h, 1), "projected_at_reset_pct": None,
        "exhaust_in_h": None,
    }
    if used >= reserve:
        out["verdict"] = "reserve"
        out["reason"] = f"已用 {used}% ≥ 保留線 {reserve}%"
        return out
    if elapsed_h < MIN_ELAPSED_H:
        out["verdict"] = "lean" if used > EARLY_LEAN_PCT else "normal"
        out["reason"] = (f"重置後僅 {elapsed_h:.1f} 小時，不外推；已用 {used}%"
                         + (f" > {EARLY_LEAN_PCT}%" if used > EARLY_LEAN_PCT else f" ≤ {EARLY_LEAN_PCT}%"))
        return out
    rate = used / elapsed_h  # % per hour
    projected = used + rate * left_h
    out["projected_at_reset_pct"] = round(projected, 1)
    if rate > 0:
        out["exhaust_in_h"] = round((100 - used) / rate, 1)
    if projected > 100:
        out["verdict"] = "lean"
        out["reason"] = (f"照目前每小時 {rate:.2f}% 的速度，約 {out['exhaust_in_h']} 小時後用完，"
                         f"比重置早 {left_h - out['exhaust_in_h']:.0f} 小時")
    else:
        out["verdict"] = "normal"
        out["reason"] = f"照目前速度，重置時預估用到 {projected:.0f}%"
    return out


def _routine_classifier():
    """借 observer-presence.py 的 routine handle 判定（ROUTINE.md 機械解析），不另寫一份。
    讀不到就退回最保守的判定：只有 twmd- 前綴與 semiont-heartbeat 算 routine。"""
    try:
        spec = importlib.util.spec_from_file_location(
            "observer_presence", REPO / "scripts/tools/observer-presence.py")
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        handles = mod.load_routine_handles()
        return lambda h: mod.is_routine_handle(h, handles)
    except BaseException:  # observer-presence 讀不到 ROUTINE.md 時會 sys.exit
        return lambda h: h.startswith("twmd-") or h == "semiont-heartbeat"


def session_start(name):
    """'2026-12-06-023827-semiont-heartbeat' → (台北時間起點, handle)；格式不合回 (None, None)。"""
    m = SESSION_RE.match(name)
    if not m:
        return None, None
    y, mo, d, hh, mm, ss, handle = m.groups()
    return dt.datetime(int(y), int(mo), int(d), int(hh), int(mm), int(ss), tzinfo=TPE), handle


def presence_marks(week_start, now, is_routine, memory_dir=MEMORY_DIR, ledger_rows=()):
    """本週內有人在場的時間點：非 routine 的 memory 檔起點＋非 routine session 的 ledger 讀數。"""
    marks = []
    if memory_dir.exists():
        for p in memory_dir.glob("20*.md"):
            t, h = session_start(p.name)
            if t and not is_routine(h) and week_start - dt.timedelta(hours=PRESENCE_LEAD_H) <= t <= now:
                marks.append(t)
    for r in ledger_rows:
        _, h = session_start(r.get("session", ""))
        if h and not is_routine(h):
            marks.append(parse_iso(r["at"]))
    return sorted(marks)


def split_slope(points, marks, now, used, resets_at):
    """points：本週 (時間, 已用%) 讀數。回傳全部斜率與「沒人在場段落」的斜率。"""
    week_start = resets_at - WEEK
    pts = sorted([(week_start, 0.0)] + [p for p in points if week_start <= p[0] <= now] + [(now, used)])
    lead = dt.timedelta(hours=PRESENCE_LEAD_H)
    q_d = q_h = p_d = p_h = 0.0
    for (t0, u0), (t1, u1) in zip(pts, pts[1:]):
        hours = (t1 - t0).total_seconds() / 3600
        if hours <= 0:
            continue
        delta = max(u1 - u0, 0.0)
        present = any(t0 - lead <= m <= t1 for m in marks)
        if present:
            p_d += delta; p_h += hours
        else:
            q_d += delta; q_h += hours
    total_h = q_h + p_h
    out = {
        "all_rate": round(used / total_h, 3) if total_h else None,
        "quiet_rate": round(q_d / q_h, 3) if q_h else None,
        "quiet_hours": round(q_h, 1), "present_hours": round(p_h, 1),
        "present_used_pct": round(p_d, 1), "quiet_used_pct": round(q_d, 1),
        "quiet_exhaust_in_h": None,
    }
    if out["quiet_rate"]:
        out["quiet_exhaust_in_h"] = round((100 - used) / out["quiet_rate"], 1)
    return out


def ledger_points(resets_at, ledger=LEDGER):
    """同一個重置週期（resets_at 差一小時內）的 ledger 讀數。"""
    rows, pts = [], []
    if not ledger.exists():
        return rows, pts
    for line in ledger.read_text(encoding="utf-8").splitlines():
        try:
            r = json.loads(line)
            if abs((parse_iso(r["resets_at"]) - resets_at).total_seconds()) > 3600:
                continue
            pts.append((parse_iso(r["at"]), float(r["weekly_used_pct"])))
            rows.append(r)
        except (ValueError, KeyError, TypeError):
            continue
    return rows, pts


def split_line(sp, hours_left):
    if sp["quiet_rate"] is None or sp["all_rate"] is None:
        return "↳ 斜率拆分：本週還沒有沒人在場的段落，無法拆"
    s = (f"↳ 斜率拆分：全部 {sp['all_rate']:.2f}%/時；沒人在場的 {sp['quiet_hours']} 小時 "
         f"{sp['quiet_rate']:.2f}%/時，有人在場的 {sp['present_hours']} 小時花掉 {sp['present_used_pct']}%")
    if sp["quiet_exhaust_in_h"] is not None:
        if sp["quiet_exhaust_in_h"] >= hours_left:
            s += "；只照 routine 的速度，重置前用不完"
        else:
            s += f"；只照 routine 的速度約 {sp['quiet_exhaust_in_h']} 小時後見底"
    return s + "（引用見底時間前先看這行，不改 verdict）"


ICON = {"normal": "🟢", "lean": "🟡", "reserve": "🔴"}
EXIT = {"normal": 0, "lean": 1, "reserve": 2}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("--used", type=float, required=True, help="Weekly · all models 的 percentUsed")
    ap.add_argument("--resets-at", required=True, help="同一格的 resetsAt（ISO 時間）")
    ap.add_argument("--reserve", type=float, default=RESERVE_PCT)
    ap.add_argument("--now", help="測試用：覆寫現在時間（ISO）")
    ap.add_argument("--log", metavar="SESSION_ID", help="append 一筆到 ledger")
    ap.add_argument("--phase", choices=["start", "end", "mid"], default="mid")
    ap.add_argument("--host", default=None, help="哪台機器（預設取 hostname）")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args(argv)

    now = parse_iso(a.now) if a.now else dt.datetime.now(dt.timezone.utc)
    resets_at = parse_iso(a.resets_at)
    r = assess(a.used, resets_at, now, a.reserve)
    try:
        rows, pts = ledger_points(resets_at)
        is_routine = _routine_classifier()
        marks = presence_marks(resets_at - WEEK, now, is_routine, ledger_rows=rows)
        r["split"] = split_slope(pts, marks, now, a.used, resets_at)
    except Exception as e:  # 拆分只是附加讀數，壞了不擋判讀
        r["split"] = {"error": f"{type(e).__name__}: {e}"}

    if a.log:
        import socket
        LEDGER.parent.mkdir(parents=True, exist_ok=True)
        row = {
            "at": now.astimezone(dt.timezone(dt.timedelta(hours=8))).isoformat(timespec="seconds"),
            "session": a.log, "phase": a.phase,
            "host": a.host or socket.gethostname().split(".")[0],
            "weekly_used_pct": a.used, "resets_at": a.resets_at,
            "verdict": r["verdict"],
        }
        with LEDGER.open("a", encoding="utf-8") as f:
            f.write(json.dumps(row, ensure_ascii=False) + "\n")

    if a.json:
        print(json.dumps(r, ensure_ascii=False))
    else:
        print(f"{ICON[r['verdict']]} {r['verdict']} — 週額度已用 {r['used_pct']}%，"
              f"本週已過 {r['elapsed_pct']}%，距重置 {r['hours_left']} 小時；{r['reason']}")
        sp = r.get("split") or {}
        print(f"↳ 斜率拆分壞了：{sp['error']}" if "error" in sp else split_line(sp, r["hours_left"]))
    return EXIT[r["verdict"]]


if __name__ == "__main__":
    sys.exit(main())
