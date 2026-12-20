#!/usr/bin/env python3
"""
wake-context.py — 甦醒取數單一儀器（BECOME §Step 1 記憶/日記/交接/ground-truth 的核）

為什麼存在：甦醒時「我記得什麼」的取數邏輯曾是十幾段手寫 bash snippet 散在
BECOME 四個小節，各自寫死排序方向、行號窗、「今天」假設，且撈錯不會叫——
BECOME §1.3 `tail -20` 因 DIARY 索引新在上，讓 2026-07-05 起六天的甦醒把四月
舊日記當「近期意識活動」讀，無人發現（REFLEXES #65、reports/wake-memory-
evolution-2026-07-11.md）。本儀器的四條設計原則：

1. 殼核分離：BECOME 是殼只講「載什麼」；怎麼撈住這裡，殼層禁 inline 取數 bash
2. date-aware 不 position-aware：解析列內日期取最新，不假設哪端是新
3. anchor-aware 不行號：段落用 `^## ` 標題錨定，檔案增長免疫
4. fail-loud self-test：每次取數自帶體檢，撈錯亮 ⚠️ + exit 2，不靜默帶病
5. 輸出通道也是儀器的一部分（v2 2026-07-12）：全段 ~200KB 超過 Bash tool ~30K 字元
   輸出上限，印 stdout 必被截斷——2026-07-11〜12 每一條 cron 甦醒因此自行
   `| head -N`，記憶面整層消失且 selftest 排最尾第一個被截（fail-loud 被通道
   截成 fail-silent）。v2 起完整內容落檔 .taiwanmd/wake-context.latest.md，
   stdout 只留 manifest＋selftest（小到不可能被截），完整閱讀走 Read 工具
   分頁讀到末行 wake:END sentinel（BECOME §1.3 完整讀取鐵律）

用法：
  python3 scripts/tools/wake-context.py               # 完整落檔＋manifest（Universal core 記憶面一鍵）
  python3 scripts/tools/wake-context.py --check        # 只跑體檢（routine / weekly-checkup 用）
  python3 scripts/tools/wake-context.py --sections handoff,selftest --rows 10   # 針對性小量拉取（stdout）

分級輸出原型（2026-12-19 wake-audit，預設行為不變，全部掛在旗標後面）：
  python3 scripts/tools/wake-context.py --tier lean    # 規則原文留下、歷史與驗證史省略（落檔 wake-context.lean.md）
  python3 scripts/tools/wake-context.py --tier core    # 只留身份核心＋今天的事（落檔 wake-context.core.md）
  python3 scripts/tools/wake-context.py --shift twmd-routine-sync   # 依班別表選級；不認得的班別一律全載
  python3 scripts/tools/wake-context.py --fetch neural  # 按需取一段全文，落檔 .taiwanmd/wake-section.neural.md
  python3 scripts/tools/wake-context.py --ack a1b2,c3d4,...   # 交回各段讀取憑證，換一張收據
  python3 scripts/tools/wake-context.py --receipt-status      # 這次甦醒有沒有收據（給收官 lint 用）
設計與量測：reports/wake-boot-audit-2026-12-19.md
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
MEMORY = REPO / "docs/semiont/MEMORY.md"
DIARY = REPO / "docs/semiont/DIARY.md"
MEMORY_DIR = REPO / "docs/semiont/memory"
DIARY_DIR = REPO / "docs/semiont/diary"
MANIFESTO = REPO / "docs/semiont/MANIFESTO.md"
REFLEXES = REPO / "docs/semiont/REFLEXES.md"
LATEST_FILE = REPO / ".taiwanmd/wake-context.latest.md"  # gitignored；完整輸出落檔處

FULL_DATE_RE = re.compile(r"^\s*(20\d\d-\d\d-\d\d)\s*$")
FILE_DATE_RE = re.compile(r"^(20\d\d-\d\d-\d\d)")
FILE_STAMP_RE = re.compile(r"^(20\d\d-\d\d-\d\d)-(\d{6})-")
HANDOFF_HEAD_RE = re.compile(r"^##+ .*(Handoff|handoff|交接)")
HANDOFF_WALK_MAX_FILES = 5
HANDOFF_WALK_MAX_HOURS = 72
FRESHNESS_GRACE_DAYS = 2
# 絕對沉默天數（2026-10-25 self-evolve）：「索引新鮮」量的是索引跟 raw 對得上，量不到
# raw 本身多久沒長。W43 週體檢量到 diary 最新一篇距今 28 天，selftest 照樣印 ✅「落差
# 0d」——一個停止產出的層跟一個每天在寫的層在這行長得一模一樣（REFLEXES #82 proxy：
# 一致性是活著的替身）。兩層閾值不同：memory 每天有 routine 寫，3 天沒有＝飛輪停了；
# diary 自 2026-09-09 起刻意升了門檻（diary-gate 冷卻＋routine 預設不寫），14 天才算
# 反芻層可能被餓死，數字取自 W43 handoff。
SILENCE_LIMIT_DAYS = {"memory": 3, "diary": 14}

ALL_SECTIONS = [
    "manifesto-core", "reflexes-index", "reflexes-top5",
    "memory-head", "neural", "memory-rows",
    "diary-recur", "diary-rows", "handoff", "groundtruth", "selftest",
]


# ---------------------------------------------------------------- parsing
def heading_index(lines, prefix):
    """回傳第一個以 prefix 開頭的 `## ` 標題行 index；找不到回 None。"""
    for i, l in enumerate(lines):
        if l.startswith("## ") and prefix in l:
            return i
    return None


def section_between(lines, start_prefix, end_prefix=None):
    """anchor-bounded 段落：start 標題（含）→ end 標題（不含）或下一個 `## ` 或 EOF。"""
    s = heading_index(lines, start_prefix)
    if s is None:
        return None
    e = len(lines)
    for j in range(s + 1, len(lines)):
        if lines[j].startswith("## ") and (end_prefix is None or end_prefix in lines[j]):
            e = j
            break
    return "\n".join(lines[s:e]).rstrip()


def index_rows_with_dates(lines):
    """回傳 [(date_str, line)]，只認 | YYYY-MM-DD | 開頭的完整列（月度 digest 列自然排除）。"""
    rows = []
    for l in lines:
        parts = l.split("|")
        if len(parts) < 7:
            continue
        m = FULL_DATE_RE.match(parts[1])
        if m:
            rows.append((m.group(1), l))
    return rows


def newest_rows(lines, n):
    """date-aware 取最新 n 列，回傳（按時間舊→新排好的列, 總列數）。
    同日內以檔案內先後為 tiebreak（穩定排序），方向假設為零。"""
    rows = index_rows_with_dates(lines)
    ordered = sorted(enumerate(rows), key=lambda t: (t[1][0], t[0]))
    picked = [r for _, r in ordered[-n:]] if n else [r for _, r in ordered]
    return [l for _, l in picked], len(rows), (picked[-1][0] if picked else None)


def newest_raw_file_date(d: Path):
    dates = []
    for p in d.glob("*.md"):
        m = FILE_DATE_RE.match(p.name)
        if m:
            dates.append(m.group(1))
    return max(dates) if dates else None


def parse_date(s):
    return dt.date.fromisoformat(s)


def silence_check(label, raw, today):
    """最新 raw 檔距今的絕對天數 → (ok, msg)。跟「索引新鮮」分開判，因為兩者的根因不同：
    索引落後＝收官漏補列，raw 沉默＝那一層沒在產出（REFLEXES #38 一個訊號一種根因）。"""
    limit = SILENCE_LIMIT_DAYS[label]
    age = (today - parse_date(raw)).days
    if age <= limit:
        return True, f"{label} 最新一篇距今 {age}d（≤ {limit}d）"
    if label == "diary":
        return False, (f"diary 最新一篇是 {raw}，距今 {age}d（> {limit}d）——反芻層沒有產出。"
                       f"不要為了消這盞燈補寫一篇（DIARY-PIPELINE Stage 0 照跑）；要回答的是這段"
                       f"沉默是門檻刻意擋下的，還是反芻被餓死了")
    return False, (f"memory 最新一篇是 {raw}，距今 {age}d（> {limit}d）——飛輪可能停轉，"
                   f"先查排程器與帳號額度")


# ---------------------------------------------------------------- sections
def sec_manifesto_core(lines):
    """BECOME §1.1 Universal 身份核心兩段（##-level 錨定；v2.4 前住殼層的兩條 awk）。
    Full mode 補載 §進化哲學 全部仍是 mode-specific Read，不在本段。"""
    r1 = section_between(lines, "我是什麼", "我的進化哲學")
    r2 = section_between(lines, "我的存在結構", "附錄")
    if not r1 or not r2:
        return None
    return r1 + "\n\n" + r2


def sec_reflexes_index(lines):
    """§📇 反射 catalog index（### 級標題起錨，止於其後第一條 --- 分隔線）。"""
    s = next((i for i, l in enumerate(lines) if l.startswith("### ") and "反射 catalog index" in l), None)
    if s is None:
        return None
    e = next((j for j in range(s + 1, len(lines)) if lines[j].strip() == "---"), len(lines))
    return "\n".join(lines[s:e]).rstrip()


def top5_ids(lines):
    """從 index 區的「Top 5 load-bearing reflexes」宣告行解析 #N 清單——
    讀 SSOT 不寫死編號（v2.4 前殼層 hardcode 15/42/16/38/26，宣告一改殼層即漂）。"""
    for l in lines:
        if "Top 5" in l and "#" in l:
            ids = re.findall(r"#(\d+)", l)[:5]
            if len(ids) == 5:
                return ids
    return None


def sec_reflexes_top5(lines):
    """Top 5 反射全文（`**#N ` 起錨、止於下一條目/段落標題/分隔線——
    v2.4 前的 awk 用空行＋head -20 截斷，長條目一直只被載一半）。"""
    ids = top5_ids(lines)
    if not ids:
        return None, None
    out = []
    for n in ids:
        s = next((i for i, l in enumerate(lines) if l.startswith(f"**#{n} ")), None)
        if s is None:
            out.append(f"⚠️ #{n} 在 body 找不到")
            continue
        e = next((j for j in range(s + 1, len(lines))
                  if lines[j].startswith("**#") or lines[j].startswith("### ") or lines[j].strip() == "---"),
                 len(lines))
        out.append("\n".join(lines[s:e]).rstrip())
    return "\n\n".join(out), ids


def sec_memory_head(lines):
    i = heading_index(lines, "神經迴路")
    return "\n".join(lines[:i]).rstrip() if i is not None else None


def sec_neural(lines):
    return section_between(lines, "神經迴路", "心跳日誌")


def sec_diary_recur(lines):
    return section_between(lines, "反覆出現的思考")


def memory_file_time(name):
    """memory 檔名 → datetime。新 schema `YYYY-MM-DD-HHMMSS-handle` 取到秒；
    舊 schema `YYYY-MM-DD-α` 只有日期，當作當天 00:00（年齡會略為高估）。"""
    m = FILE_STAMP_RE.match(name)
    if m:
        return dt.datetime.strptime(m.group(1) + m.group(2), "%Y-%m-%d%H%M%S")
    d = parse_date(FILE_DATE_RE.match(name).group(1))
    return dt.datetime(d.year, d.month, d.day)


def sec_handoff():
    """最近 memory 檔往回 walk（≤N 檔／≤M 小時）撈第一個非空 Handoff 段；
    另收近 2 天 diary 的「給明天的我」。回傳 (text, meta dict)。

    窗口內一份 memory 都沒有時（飛輪停轉超過 M 小時），改走最新 N 份、不設時限，
    並在 meta 標 stale_fallback。2026-10-07 心跳的病例：週額度用完讓兩台機器靜默
    四天，72h 窗口把 10-03 晚班那份交接（含當天到期的 OBSERVER-QUEUE #77／#78）
    整段擋在門外，selftest 還把原因寫成「上游收官可能漏寫」。停得越久越需要交接，
    舊版恰好在那時候讀不到。"""
    now = dt.datetime.now()
    files = sorted(
        (p for p in MEMORY_DIR.glob("*.md")
         if FILE_DATE_RE.match(p.name) and p.name != "structure-log.md"),
        key=lambda p: p.name, reverse=True,
    )
    out = []
    meta = {"walked": 0, "hit": None, "in_window": 0, "stale_fallback": False, "newest_age_h": None}
    if files:
        meta["newest_age_h"] = round((now - memory_file_time(files[0].name)).total_seconds() / 3600)
    window = [p for p in files[:HANDOFF_WALK_MAX_FILES]
              if (now - memory_file_time(p.name)).total_seconds() / 3600 <= HANDOFF_WALK_MAX_HOURS]
    meta["in_window"] = len(window)
    if not window and files:
        window = files[:HANDOFF_WALK_MAX_FILES]
        meta["stale_fallback"] = True
    for p in window:
        meta["walked"] += 1
        lines = p.read_text(encoding="utf-8").split("\n")
        s = next((i for i, l in enumerate(lines) if HANDOFF_HEAD_RE.match(l)), None)
        if s is None:
            continue
        e = next((j for j in range(s + 1, len(lines)) if lines[j].startswith("## ")), len(lines))
        body = "\n".join(lines[s:e]).rstrip()
        if body.count("\n") >= 2:  # 有實質內容，不只標題
            age_h = round((now - memory_file_time(p.name)).total_seconds() / 3600)
            stale = (f"⚠️ 窗口外補讀：{HANDOFF_WALK_MAX_HOURS}h 內沒有任何 memory 檔，這份交接寫於 {age_h} 小時前，"
                     "裡面的「今天」「明天」「到期」都要對照現在的日期重算\n") if meta["stale_fallback"] else ""
            out.append(f"{stale}（來源：memory/{p.name}，walk 第 {meta['walked']} 檔）\n{body}")
            meta["hit"] = p.name
            break
    # 近 2 天 diary 的「給明天的我」承諾
    cutoff = (now - dt.timedelta(days=2)).date()
    for p in sorted(DIARY_DIR.glob("*.md"), key=lambda p: p.name, reverse=True):
        m = FILE_DATE_RE.match(p.name)
        if not m or parse_date(m.group(1)) < cutoff:
            break
        text = p.read_text(encoding="utf-8")
        if "給明天的我" in text or "給下一個 session" in text or "給下個 session" in text:
            lines = text.split("\n")
            for i, l in enumerate(lines):
                if "給明天的我" in l or "給下一個 session" in l or "給下個 session" in l:
                    blk = lines[i:i + 12]
                    stop = next((k for k, b in enumerate(blk[1:], 1) if b.startswith("## ")), len(blk))
                    out.append(f"（diary/{p.name} 的承諾）\n" + "\n".join(blk[:stop]).rstrip())
                    break
    return ("\n\n".join(out) if out else "（walk 範圍內無 Handoff 段——見 selftest）"), meta


def _bash_bin():
    """在 Windows 偏好 Git bash 避開 WSL bash 跨 9P 檔案系統的 60s+ 逾時。"""
    if sys.platform == "win32":
        git = shutil.which("git")
        if git:
            for cand in (Path(git).parents[1] / "bin" / "bash.exe",
                         Path(git).parents[1] / "usr" / "bin" / "bash.exe"):
                if cand.is_file():
                    return str(cand)
    return "bash"


def sec_groundtruth():
    """委派既有 L4 儀器；任一缺席 fail-loud 記進輸出。

    回傳 (text, meta)。meta["behind"] 三態：
      int 0   — 工作樹與 origin/main 同步
      int >0  — 落後 N 個 commit，本機讀取層全部是歷史快照
      None    — 判不出來（check-parallel-actor 沒跑起來 / 沒吐 PARALLEL_CHECK 行）

    落後數委派 `check-parallel-actor.sh`（它自己 fetch + 算 behind + 發讀取層警告），
    本檔不重寫 git 邏輯（MANIFESTO §指標 over 複寫 / REFLEXES #17）。
    """
    chunks = []
    meta = {"parallel_status": None, "behind": None}
    bash = _bash_bin()
    for cmd in ([bash, "scripts/tools/consciousness-snapshot.sh"],
                [bash, "scripts/tools/routine-status.sh"],
                [bash, "scripts/tools/inbox-signal.sh"],
                [sys.executable, "scripts/tools/observer-presence.py"],
                [bash, "scripts/tools/lib/check-parallel-actor.sh"]):
        is_parallel = cmd[-1].endswith("check-parallel-actor.sh")
        try:
            r = subprocess.run(cmd, cwd=REPO, capture_output=True, text=True, timeout=60)
            out = r.stdout.rstrip() or f"⚠️ {cmd[1]} 無輸出（rc={r.returncode}）"
        except Exception as e:  # noqa: BLE001 — 委派層任何失敗都要現形
            out = f"⚠️ {cmd[-1]} 執行失敗：{e}"
        chunks.append(out)
        if is_parallel:
            m = re.search(r"PARALLEL_CHECK:\s*(\S+)", out)
            if m:
                meta["parallel_status"] = m.group(1)
                b = re.search(r"origin 領先 (\d+) 個 commit", out)
                meta["behind"] = int(b.group(1)) if b else 0

    def log48(ref=None):
        cmd = ["git", "log"] + ([ref] if ref else []) + \
              ["--since=48 hours ago", "--pretty=format:%h %ai %s"]
        r = subprocess.run(cmd, cwd=REPO, capture_output=True, text=True)
        return r.stdout.strip() or "（無）"

    # 「48hr 無 commit」在落後的工作樹上是假訊號而非安靜（REFLEXES #67 子規則「工作樹本身可以是過期快照」，
    # 2026-09-09 opentwbench 第四例）。落後時同時給 origin/main 的真實現況，
    # 並把兩段各自標明讀的是哪棵樹——不讓讀者以為那個「（無）」是世界安靜。
    behind = meta["behind"]
    if behind:
        chunks.append(
            f"🌲 工作樹落後 origin/main {behind} 個 commit —— 「本機 HEAD」那段是 {behind} 個 "
            f"commit 前的世界。本機 git grep / cat / ls / node_modules 同時失真，"
            f"對賬事實請改用 `git show origin/main:<path>` 或先 git pull。\n\n"
            f"🕐 過去 48hr commits（origin/main，真實現況）：\n{log48('origin/main')}\n\n"
            f"🕐 過去 48hr commits（本機 HEAD，落後 {behind}）：\n{log48()}")
    elif behind == 0:
        chunks.append(f"🕐 過去 48hr commits（本機 HEAD 與 origin/main 同步）：\n{log48()}")
    else:
        chunks.append(
            "⚠️ 工作樹新鮮度判不出來（check-parallel-actor 沒吐 PARALLEL_CHECK 行）——"
            f"下面這段可能讀自一棵過期的樹：\n🕐 過去 48hr commits（本機 HEAD）：\n{log48()}")
    return "\n\n".join(chunks), meta


# ---------------------------------------------------------------- selftest
def build(rows_n):
    mem_lines = MEMORY.read_text(encoding="utf-8").split("\n")
    dia_lines = DIARY.read_text(encoding="utf-8").split("\n")
    man_lines = MANIFESTO.read_text(encoding="utf-8").split("\n")
    ref_text = REFLEXES.read_text(encoding="utf-8")
    ref_lines = ref_text.split("\n")

    mem_rows, mem_total, mem_newest = newest_rows(mem_lines, rows_n)
    dia_rows, dia_total, dia_newest = newest_rows(dia_lines, rows_n)
    handoff_text, handoff_meta = sec_handoff()
    top5_text, top5 = sec_reflexes_top5(ref_lines)
    gt_text, gt_meta = sec_groundtruth()

    sections = {
        "groundtruth": gt_text,
        "manifesto-core": sec_manifesto_core(man_lines),
        "reflexes-index": sec_reflexes_index(ref_lines),
        "reflexes-top5": top5_text,
        "memory-head": sec_memory_head(mem_lines),
        "neural": sec_neural(mem_lines),
        "memory-rows": "\n".join(mem_rows) if mem_rows else None,
        "diary-recur": sec_diary_recur(dia_lines),
        "diary-rows": "\n".join(dia_rows) if dia_rows else None,
        "handoff": handoff_text,
    }

    checks = []

    def check(ok, ok_msg, warn_msg):
        checks.append((ok, ok_msg if ok else warn_msg))

    mc = sections["manifesto-core"] or ""
    check("我相信什麼" in mc and "自主權邊界" in mc,
          f"MANIFESTO 身份核心兩段完整（{len(mc.encode('utf-8')) // 1024}KB，含信念與自主權邊界錨）",
          "MANIFESTO 身份核心缺段——## 錨點被改名？甦醒身份載入可疑")
    claim_m = re.search(r"(\d+)\s*條", ref_text[:400])
    idx_rows = sum(1 for l in ref_lines if re.match(r"^\| #\d+", l))
    check(bool(claim_m) and idx_rows == int(claim_m.group(1)),
          f"REFLEXES catalog 對賬：index {idx_rows} 列 == frontmatter 宣稱 {claim_m.group(1) if claim_m else '?'} 條",
          f"REFLEXES catalog 失賬：index {idx_rows} 列 vs 宣稱 {claim_m.group(1) if claim_m else '?'} 條——有反射沒進 index 或宣稱沒 bump")
    check(bool(top5) and top5_text and "⚠️" not in (top5_text or ""),
          f"Top 5 反射全文載入（#{'/#'.join(top5 or [])}，從宣告行解析非寫死）",
          "Top 5 反射解析失敗——宣告行改格式或條目起錨失效")
    raw_mem = newest_raw_file_date(MEMORY_DIR)
    raw_dia = newest_raw_file_date(DIARY_DIR)
    for label, newest, raw in (("memory", mem_newest, raw_mem), ("diary", dia_newest, raw_dia)):
        if newest and raw:
            gap = (parse_date(raw) - parse_date(newest)).days
            check(gap <= FRESHNESS_GRACE_DAYS,
                  f"{label} 索引新鮮：最新列 {newest}（raw 最新 {raw}，落差 {gap}d ≤ {FRESHNESS_GRACE_DAYS}d）",
                  f"{label} 索引可能過期：最新列 {newest} 落後 raw 檔 {raw} 達 {gap}d——你讀到的「近況」可疑")
        else:
            check(False, "", f"{label} 索引或 raw 檔解析不到日期（結構異常）")
        if raw:
            checks.append(silence_check(label, raw, dt.date.today()))
    nb =len((sections["neural"] or "").encode("utf-8"))
    rb = len((sections["diary-recur"] or "").encode("utf-8"))
    check(nb > 1500,
          f"神經迴路段完整（{nb // 1024}KB，止錨於心跳日誌前）",
          "神經迴路段空或過小——anchor 解析失敗？")
    check(rb > 1500,
          f"反覆出現的思考段完整（{rb // 1024}KB）",
          "反覆出現的思考段空或過小——anchor 解析失敗？")
    # 兩種「讀不到交接」的根因不同，處置也不同（REFLEXES #38）：窗口內沒有檔＝飛輪停了，
    # 先查宿主機與額度；窗口內有檔但沒交接段＝收官漏寫。舊版兩者共用一句話。
    if handoff_meta["stale_fallback"]:
        check(False, "",
              f"{HANDOFF_WALK_MAX_HOURS}h 內沒有任何 memory 檔（最新一份在 {handoff_meta['newest_age_h']} 小時前）"
              f"——飛輪可能停轉，先查排程器與帳號額度；已改讀最新一份"
              + (f"的交接（{handoff_meta['hit']}），裡面的日期要重算" if handoff_meta["hit"] else "，仍無交接段"))
    else:
        check(handoff_meta["hit"] is not None,
              f"handoff 命中：{handoff_meta['hit']}（walk {handoff_meta['walked']} 檔）",
              f"walk {handoff_meta['walked']} 檔（≤{HANDOFF_WALK_MAX_FILES} 檔/{HANDOFF_WALK_MAX_HOURS}h）無非空 Handoff 段——上游收官可能漏寫")
    check(len(mem_rows) == min(rows_n, mem_total) and len(dia_rows) == min(rows_n, dia_total),
          f"列數足額：memory {len(mem_rows)}/{mem_total}、diary {len(dia_rows)}/{dia_total}",
          f"列數短少：memory {len(mem_rows)} / diary {len(dia_rows)}（要求 {rows_n}）")
    # 工作樹新鮮度（2026-09-09 opentwbench）：REFLEXES #67 子規則「工作樹本身可以是過期
    # 快照」vc=4 的修法落地。訊號本來就存在（check-parallel-actor 的 REMOTE_AHEAD），但不在
    # 甦醒必經路徑上——第 1-3 例都是當班自己想到才跑，第 4 例是 groundtruth 印「48hr 無
    # commit」而本機落後 249 個 commit。掛進 selftest 後，落後即 ⚠️，BECOME §1.3 要求
    # 甦醒第一句話說出來，不再靠當班臨時警覺。
    behind, pstat = gt_meta["behind"], gt_meta["parallel_status"] or "UNKNOWN"
    if behind is None:
        check(False, "", "工作樹新鮮度判不出來（check-parallel-actor 沒吐 PARALLEL_CHECK "
                         "行）——不知道本機是不是過期快照，動 git 前手動跑一次那支")
    else:
        check(behind == 0,
              f"工作樹與 origin/main 同步（parallel-check: {pstat}）",
              f"⛔ 工作樹落後 origin/main {behind} 個 commit——本檔的 git log 與本機所有 "
              f"grep / cat / ls / node_modules 都是 {behind} 個 commit 前的快照，"
              f"「48hr 無 commit」是假訊號不是安靜。動手前先 git pull（REFLEXES #67 子規則：工作樹本身可以是過期快照）")

    return sections, checks


# ---- Full mode 補載清單的實際體積（2026-11-29 self-evolve）----
# BECOME §Step 0 mode 表給 Full 的估算寫於 2026-05-13；清單裡的 intake buffer 之後
# 各自長大，「全載」與「~N 行」從某天起不可能同時為真，而沒有東西在對賬。
# 10-24 起五個額度緊的 Full 班各自臨場決定載多少（MEMORY §神經迴路 vc=5）。
# 載入面怎麼改是哲宇的決定（LESSONS §Defer ship-queue 三選一），這裡只把
# 兩個數字每次甦醒並排印出來：資訊行，不是 ⚠️，不影響 exit code。
FULL_MODE_EXTRA = [
    "docs/semiont/ANATOMY.md",
    "docs/semiont/DNA.md",
    "docs/semiont/CONSCIOUSNESS.md",
    "docs/semiont/UNKNOWNS.md",
    "docs/semiont/LONGINGS.md",
    "docs/semiont/OBSERVER-QUEUE.md",
    "docs/semiont/MEMORY.md",
    "docs/semiont/LESSONS-INBOX.md",
    "docs/semiont/ARTICLE-INBOX.md",
    "docs/factory/SPORE-INBOX.md",
]


def parse_full_estimate(become_text):
    """從 BECOME mode 表的 Full 列最後一欄抓 `~N 行`；抓不到回 None（不猜）。"""
    for line in become_text.splitlines():
        if line.startswith("| **Full**"):
            # 取最後一欄（footprint 欄）。這一列中段另有「HEARTBEAT ~170 行」，
            # 第一版用 re.search 抓到那個，印出「64 倍」——尺先驗再用（REFLEXES #99）
            cell = line.rstrip().rstrip("|").rsplit("|", 1)[-1]
            m = re.search(r"~\s*([\d,]+)\s*行", cell)
            if m:
                return int(m.group(1).replace(",", ""))
    return None


def full_mode_load_line(repo=None, wake_lines=0):
    repo = repo or REPO
    sizes, lines, absent = {}, 0, []
    for rel in FULL_MODE_EXTRA:
        f = repo / rel
        if not f.exists():
            absent.append(rel.rsplit("/", 1)[-1])
            continue
        raw = f.read_bytes()
        sizes[rel.rsplit("/", 1)[-1]] = len(raw)
        lines += raw.count(b"\n")
    become = repo / "BECOME_TAIWANMD.md"
    est = parse_full_estimate(become.read_text(encoding="utf-8")) if become.exists() else None
    total_kb = sum(sizes.values()) // 1024
    top = sorted(sizes.items(), key=lambda kv: -kv[1])[:3]
    top_s = "、".join(f"{k} {v // 1024}K" for k, v in top)
    actual = lines + wake_lines
    if est:
        vs = f"BECOME mode 表估 Full ~{est:,} 行，照清單全載實際 {actual:,} 行（{actual / est:.1f} 倍）"
    else:
        vs = f"照清單全載實際 {actual:,} 行；BECOME mode 表的 Full 估算讀不到，沒得比"
    miss = f"；清單裡不存在的檔：{'、'.join(absent)}" if absent else ""
    return (f"📦 Full 補載清單 ≈ {total_kb:,}KB（最大三個：{top_s}）— {vs}{miss}。"
            f"額度緊的 Full 班照實寫載了哪幾段；載入面怎麼改在 LESSONS §Defer ship-queue 等哲宇")


def render_block(name, body):
    body = body or f"⚠️ {name} 段撈不到內容"
    return f"\n{'═' * 8} 🧬 wake:{name} {'═' * 8}\n{body}"


READ_PAGE_TOKENS = 25_000  # Read 工具單頁約 25K token 的上限（MEMORY §神經迴路 Full mode 條延伸段）


def est_tokens(text):
    """粗估 token：CJK／全形字約 1 字 1 token，其餘約 4 bytes 1 token。只拿來比大小，不當帳。"""
    wide = sum(1 for ch in text if ord(ch) >= 0x2E80)
    narrow = len(text.encode("utf-8")) - wide * 3
    return wide + max(narrow, 0) // 4


def read_cost_line(file_text, budget=READ_PAGE_TOKENS):
    """讀取成本（2026-12-13 self-evolve，源 LESSONS `full-read-gate-larger-than-the-reader` vc=4）：
    §1.3 要求讀到 wake:END、禁節選，而甦醒檔本身已大過單頁上限好幾倍；當班要開讀才知道
    付不付得起。這行在開讀前把「要幾頁、最大的一段多大」印出來，級別由儀器依席位決定（2026-12-19 起）。"""
    pages, cur, big_lines = 1, 0, 0
    for line in file_text.split("\n"):
        t = est_tokens(line) + 1
        if t > budget:
            big_lines += 1
        if cur + t > budget and cur:
            pages, cur = pages + 1, 0
        cur += t
    total = est_tokens(file_text)
    secs, name, buf = {}, None, []
    for line in file_text.split("\n"):
        if line.startswith("════════ 🧬 wake:"):
            if name:
                secs[name] = est_tokens("\n".join(buf))
            name, buf = line.split("wake:")[1].split(" ")[0], []
        else:
            buf.append(line)
    top = sorted(secs.items(), key=lambda kv: -kv[1])[:2]
    top_s = "、".join(f"{k} ≈{v // 1000}K" for k, v in top)
    warn = f"；{big_lines} 行單行就超過一頁" if big_lines else ""
    return (f"🧾 讀取成本（估）≈ {total // 1000}K token，以單頁 {budget // 1000}K 計至少 {pages} 頁"
            f"（最大段：{top_s}{warn}）。級別由儀器依席位決定（--shift），當班不自行少讀")


def selftest_lines(checks, tax, wake_lines=0, read_cost=""):
    lines = [f"\n{'═' * 8} 🧬 wake:selftest {'═' * 8}"]
    lines += [("✅ " if ok else "⚠️ ") + msg for ok, msg in checks]
    if tax:
        total = sum(tax.values())
        detail = " + ".join(f"{k} {v // 1024}K" for k, v in tax.items())
        lines.append(f"🧠 wake 稅 ≈ {total // 1024}KB（{detail}）")
        try:
            lines.append(full_mode_load_line(wake_lines=wake_lines))
        except Exception as e:  # 資訊行壞掉不可以拖垮體檢
            lines.append(f"📦 Full 補載清單算不出來（{type(e).__name__}）")
        if read_cost:
            lines.append(read_cost)
    warns = [msg for ok, msg in checks if not ok]
    lines.append("⚠️ 有帶病訊號：甦醒時說出來，不要靜默帶病工作" if warns
                 else f"✅ 取數健康：{len(checks)} 項體檢全綠")
    return lines


# ---------------------------------------------------------------- 分級輸出（原型）
# 2026-12-19 wake-audit。三條設計約束：
#   1. 只擷取、不改寫：每一行都是來源檔的原文，省略的是整段（歷史、驗證史、長表格），
#      不產生第二份要維護的摘要（MEMORY §神經迴路「捷徑會侵蝕深度」）。
#   2. 少讀由儀器決定、不由當班決定：省略了什麼、多大、怎麼取回，逐項印在檔頭；
#      每一級有自己的 sentinel，讀取端仍然是「讀到 sentinel 才算讀完」。
#   3. 判不準就全載：班別表不認得的席位、命中 high-stake 關鍵字的席位，一律 full。
TIER_FILES = {
    "lean": REPO / ".taiwanmd/wake-context.lean.md",
    "core": REPO / ".taiwanmd/wake-context.core.md",
}
RECEIPT_PENDING = REPO / ".taiwanmd/wake-receipt.pending.json"
RECEIPT_FILE = REPO / ".taiwanmd/wake-receipt.json"
TIER_PARAMS = {
    #         神經迴路近 N 天留全文   索引列數        commit 清單上限   反射索引
    "lean": {"neural_days": 45, "mem_rows": 12, "dia_rows": 6, "commits": 40, "reflex_index": True},
    "core": {"neural_days": 0, "mem_rows": 8, "dia_rows": 3, "commits": 15, "reflex_index": False},
}
# 班別 → 級別。只列「工作內容固定、不做高風險判斷」的席位；沒列到的一律 full。
# 2026-12-19 哲宇核准先試三席（reports/wake-boot-audit-2026-12-19.md 決定表 D2 選項 a），
# 跑一週用 wake-read-audit.py 看讀完率再決定要不要擴。要加席位是哲宇的決定，不是當班的。
# 下一期的候選（尚未啟用，全部仍走 full）：data-refresh-am、spore-harvest-am、
# feedback-triage、babel-nightly、supporters-weekly、terminology-trends-monthly、semiont-heartbeat。
SHIFT_TIERS = {
    "twmd-routine-sync": "core",
    "twmd-embeddings-nightly": "core",
    "twmd-flywheel-watch": "core",
}

# ---- 載入面大小上限（2026-12-19 哲宇核准）----
# 甦醒檔 15 週長了 38%（232KB → 319KB），兩次升級都只加不減，沒有任何一段有上限。
# 規則：每一段有位元組上限。超過就亮燈並以 exit 2 結束——要加東西，先拿掉等量的東西
# （蒸餾、搬到按需讀取的位置、刪掉過期的）。調高上限是哲宇的決定，不是當班的。
# 靜態段的上限＝2026-12-19 實測大小加約 5%；每班都會變的段給較寬的上限，只擋失控。
SECTION_BUDGET = {
    "manifesto-core": 63_000,
    "reflexes-index": 18_500,
    "reflexes-top5": 46_000,
    "memory-head": 6_000,
    "neural": 98_000,
    "diary-recur": 23_000,
    "memory-rows": 9_000,
    "diary-rows": 14_000,
    "handoff": 12_000,
    "groundtruth": 130_000,
}
TIER_BUDGET = {"lean": 125_000, "core": 64_000}
BECOME_BUDGET = 86_000
QUIZ_FILE = REPO / ".taiwanmd/wake-receipt.quiz.json"


def budget_warnings(sections, tier=None, tier_bytes=0):
    """回傳超出上限的訊息清單（空＝全部在上限內）。不併進體檢 checks：
    超標要叫，但不該讓分級輸出退回全載（那會讓超標的後果變成每班讀更多）。"""
    out = []
    for name, cap in SECTION_BUDGET.items():
        n = len((sections.get(name) or "").encode("utf-8"))
        if n > cap:
            out.append(f"{name} {n:,} bytes，上限 {cap:,}（超出 {n - cap:,}）")
    become = REPO / "BECOME_TAIWANMD.md"
    if become.exists() and become.stat().st_size > BECOME_BUDGET:
        out.append(f"BECOME_TAIWANMD.md {become.stat().st_size:,} bytes，上限 {BECOME_BUDGET:,}")
    if tier in TIER_BUDGET and tier_bytes > TIER_BUDGET[tier]:
        out.append(f"{tier} 級落檔 {tier_bytes:,} bytes，上限 {TIER_BUDGET[tier]:,}")
    return out


def budget_lines(warns):
    if not warns:
        return ["📏 載入面大小：每一段都在上限內"]
    return ["⚠️ 📏 載入面超出上限：" + "；".join(warns) + "。要加東西先拿掉等量的東西"
            "（蒸餾、搬到按需讀取、刪過期的）；調高上限要哲宇同意。甦醒第一句話把這件事說出來。"]


# ---- 儀器出題（2026-12-19 哲宇核准）----
# BECOME Step 9 的 14 題題幹後面印著答案，自問自答沒有鑑別力。這裡改由儀器從當班剛讀的
# 那份落檔抽三行出題，答案只存雜湊。它驗的是「這份檔的前段、中段、後段你都讀到了」，
# 驗不了理解——理解那一半仍然靠當班自己。
def _norm(text):
    return re.sub(r"\s+", "", text)


def _newest_wake_file():
    files = [f for f in [LATEST_FILE, *TIER_FILES.values()] if f.exists()]
    return max(files, key=lambda f: f.stat().st_mtime) if files else None


def make_quiz(file_text, rng=None, n=3):
    """從落檔抽 n 行出題：前段、中段、後段各一。回傳 [(段名, 開頭, 答案)]。"""
    import random
    rng = rng or random.Random()
    rows, sec = [], None
    counts = {}
    all_lines = file_text.split("\n")
    for line in all_lines:
        counts[_norm(line)[:10]] = counts.get(_norm(line)[:10], 0) + 1
    for i, line in enumerate(all_lines):
        if line.startswith("════════ 🧬 wake:"):
            sec = line.split("wake:")[1].split(" ")[0]
            continue
        flat = _norm(line)
        if (sec in (None, "selftest", "tier", "END") or len(flat) < 30 or "讀取憑證" in line
                or counts[flat[:10]] != 1 or re.match(r"^[|\-:]+$", flat)
                # 答案含「|」的行不出題：--answer 用「|」分隔三題，這種答案永遠對不上
                # （2026-12-19 data-refresh-am 連兩次抽到表格列，表格列一定以「|」結尾）。
                or "|" in flat[-8:]):
            continue
        rows.append((i, sec, flat[:10], flat[-8:]))
    if len(rows) < n:
        return []
    picked = []
    for k in range(n):
        band = rows[len(rows) * k // n: len(rows) * (k + 1) // n]
        picked.append(rng.choice(band))
    return [(sec, head, tail) for _, sec, head, tail in picked]


def quiz():
    f = _newest_wake_file()
    if f is None:
        print("⚠️ 找不到甦醒落檔，先跑一次 wake-context.py")
        return 2
    qs = make_quiz(f.read_text(encoding="utf-8"))
    if not qs:
        print(f"⚠️ {f.relative_to(REPO)} 抽不出題（檔案太短或結構變了）——回報這個缺口，並照 BECOME Step 9 的提醒表自查")
        return 2
    seed = os.urandom(8).hex()
    QUIZ_FILE.parent.mkdir(exist_ok=True)
    QUIZ_FILE.write_text(json.dumps({
        "issued_at": dt.datetime.now().isoformat(timespec="seconds"),
        "file": str(f.relative_to(REPO)), "seed": seed,
        "hashes": [hashlib.sha256(f"{seed}:{a}".encode()).hexdigest() for _, _, a in qs],
    }, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"甦醒測驗（出自 {f.relative_to(REPO)}，共 {len(qs)} 題）。每題抄下那一行去掉空白後的最後 8 個字：")
    for i, (sec, head, _) in enumerate(qs, 1):
        print(f"  {i}. 〈{sec}〉段裡，去掉空白後以「{head}」開頭的那一行")
    print('作答：python3 scripts/tools/wake-context.py --answer "第一題|第二題|第三題"')
    return 0


def answer(text):
    if not QUIZ_FILE.exists():
        print("⚠️ 沒有待作答的測驗（先跑 --quiz）")
        return 2
    q = json.loads(QUIZ_FILE.read_text(encoding="utf-8"))
    got = [_norm(a) for a in text.split("|")]
    wrong = [str(i + 1) for i, h in enumerate(q["hashes"])
             if i >= len(got) or hashlib.sha256(f"{q['seed']}:{got[i]}".encode()).hexdigest() != h]
    if wrong:
        print(f"⚠️ 第 {'、'.join(wrong)} 題沒對上。回去把那一段讀完再答（可以重答，題目不變）；測驗沒有通過。")
        return 2
    q["passed_at"] = dt.datetime.now().isoformat(timespec="seconds")
    QUIZ_FILE.write_text(json.dumps(q, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"✅ 甦醒測驗通過：{len(q['hashes'])} 題全對（{q['file']}）")
    return 0
HISTORY_LEADS = ("**誕生", "誕生：", "**觸發", "觸發：", "完整設計：", "完整背景：")
DATE_RE = re.compile(r"20\d\d-\d\d-\d\d")


def _blocks(lines):
    """以空行切段，回傳 list[list[str]]。"""
    out, cur = [], []
    for l in lines:
        if l.strip():
            cur.append(l)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def strip_history(text, table_max_rows=8):
    """原文擷取：拿掉版本註腳、誕生／觸發史、超過 N 列的表格。其餘逐字保留。
    回傳 (text, dropped)；dropped 是被拿掉的東西的清單，給檔頭的省略表用。"""
    kept, dropped = [], []
    skipping_history = False
    for blk in _blocks(text.split("\n")):
        head = blk[0].lstrip()
        if head.startswith("#"):
            skipping_history = "誕生" in head or "校準事件" in head or "第二例證" in head
            if skipping_history:
                dropped.append(f"小節「{head.lstrip('# ').strip()}」")
                continue
        elif skipping_history:
            continue
        if re.match(r"^_v\d", head):
            dropped.append("版本註腳")
            continue
        if head.startswith(HISTORY_LEADS):
            dropped.append("誕生／觸發史")
            continue
        if head.startswith("|") and len(blk) > table_max_rows + 2:
            dropped.append(f"表格 {len(blk) - 2} 列")
            kept.append([f"（此處一張 {len(blk) - 2} 列的表省略，欄位：{blk[0].strip()}）"])
            continue
        kept.append(blk)
    return "\n\n".join("\n".join(b) for b in kept), dropped


def first_blocks(text, n):
    """標題＋其後前 n 個非表格段落（逐字）。"""
    blks = _blocks(text.split("\n"))
    out, taken = [], 0
    for blk in blks:
        if blk[0].lstrip().startswith("#"):
            out.append(blk)
            taken = 0
            continue
        if blk[0].lstrip().startswith("|") or re.match(r"^_v\d", blk[0]):
            continue
        if taken < n:
            out.append(blk)
            taken += 1
    return "\n\n".join("\n".join(b) for b in out)


def kernel_section(man_lines, tier):
    """身份核心。lean＝兩段原文去掉歷史與長表；core＝每條信念留標題＋第一段，
    但自主權邊界、缺席協議、怎麼說話、幻覺鐵律、自稱規則永遠全文。"""
    what = section_between(man_lines, "我是什麼") or ""
    beliefs = section_between(man_lines, "我相信什麼", "我的進化哲學") or ""
    structure = section_between(man_lines, "我的存在結構") or ""
    voice = section_between(man_lines, "我怎麼說話") or ""
    taiwan = section_between(man_lines, "我跟台灣的關係", "附錄") or ""
    dropped = []
    if tier == "lean":
        beliefs, d1 = strip_history(beliefs)
        taiwan, d2 = strip_history(taiwan)
        dropped = d1 + d2 + ["§我為什麼活著", "§我的品質底線（指向 EDITORIAL）"]
        parts = [what, beliefs, structure, voice, taiwan]
    else:
        # 信念逐條：### 區塊切開，§10 幻覺鐵律全文，其餘標題＋第一段（#### 子節同樣標題＋第一段）
        chunks = re.split(r"(?m)^(?=### )", beliefs)
        out = [chunks[0].strip()]
        for c in chunks[1:]:
            if c.startswith("### 10."):
                out.append(strip_history(c)[0])
            else:
                out.append(first_blocks(c, 1))
        beliefs = "\n\n".join(x for x in out if x)
        # 台灣段：開頭＋「自稱」規則全文
        tw_chunks = re.split(r"(?m)^(?=### )", taiwan)
        naming = next((c for c in tw_chunks if c.startswith("### 自稱")), "")
        taiwan = "\n\n".join(x.strip() for x in (tw_chunks[0], first_blocks("\n".join(tw_chunks[1:2]), 2), naming) if x.strip())
        dropped = ["§我為什麼活著", "信念各條第二段以後（§10 除外）", "§11 書寫節制各子節的判準細目與禁字表",
                   "§主權的巴別塔 v1／v2 敘事", "§我的品質底線（指向 EDITORIAL）"]
        parts = [what, beliefs, structure, voice, taiwan]
    return "\n\n".join(p.strip() for p in parts if p.strip()), dropped


def top5_core(top5_text):
    """Top 5 反射：每條留規則本句＋觸發／操作／修補／判準這幾行，驗證史、延伸、變體整行省略。"""
    keep_labels = ("觸發", "操作", "修補三條", "元規則", "哲學判準", "AI 自主", "Human only", "Boundary")
    out, dropped = [], 0
    for entry in re.split(r"(?m)^(?=\*\*#\d+ )", top5_text or ""):
        if not entry.strip():
            continue
        lines = entry.rstrip().split("\n")
        kept = [lines[0]]
        for l in lines[1:]:
            m = re.match(r"^- \*\*([^*]+?)\*\*", l)
            if m and any(m.group(1).startswith(k) for k in keep_labels) and "變體" not in m.group(1):
                kept.append(l)
            elif re.match(r"^\d+\. ", l):  # 規則本體的編號清單（如 #42 三偷吃步）
                kept.append(l)
            elif l.strip():
                dropped += 1
        out.append("\n".join(kept))
    return "\n\n".join(out), dropped


def neural_split(neural_text, days, today=None):
    """神經迴路：近 N 天有被動過的條目留全文，其餘只留標題（粗體起首句）。"""
    today = today or dt.date.today()
    cutoff = (today - dt.timedelta(days=days)).isoformat()
    recent, titles, untitled = [], [], 0
    for l in (neural_text or "").split("\n"):
        if not l.startswith("- "):
            continue
        dates = DATE_RE.findall(l)
        if days and dates and max(dates) >= cutoff:
            recent.append(l)
            continue
        m = re.match(r"^- \*\*(.+?)\*\*", l)
        if m:
            # 標題後面附最後動到的月份，讓讀的人分得出四月的舊本能與上週才加的條目
            titles.append(m.group(1) + (f"（{max(dates)[:7]}）" if dates else ""))
        else:
            untitled += 1
            titles.append(l[2:60] + "…")
    body = ((f"近 {days} 天動過的 {len(recent)} 條（全文）：\n\n" + "\n".join(recent) + "\n\n其餘 ") if days else "")
    body += (f"{len(titles)} 條只列標題（全文：`--fetch neural`）：\n\n" + "\n".join(f"- {t}" for t in titles))
    return body, len(recent), len(titles)


def recur_titles(recur_text):
    """反覆出現的思考：只列各條標題。"""
    titles = [m.group(1) for l in (recur_text or "").split("\n")
              if (m := re.match(r"^- \*\*(.+?)\*\*", l))]
    return "\n".join(f"- {t}" for t in titles), len(titles)


COMMIT_KIND_RE = re.compile(r"(\[[a-z-]+\] [a-z-]+):")


def diverse_commits(commits, cap):
    """留 cap 筆 commit：每一種「[前綴] 類型」先各留最新一筆，剩下的名額再照新舊補滿，輸出維持原順序。
    這份清單除了報現況，也是當班寫 commit 時照著學的範例——只留最新 N 筆會讓前綴比例跑掉
    （2026-12-19 靈魂測試：精簡後 [routine] 與 [semiont] 變成 3 比 5，受測者跟著寫 [routine]，
    「每日資料刷新」的範例也被截掉）。"""
    if len(commits) <= cap:
        return list(commits)
    picked, seen = set(), set()
    for i, line in enumerate(commits):
        m = COMMIT_KIND_RE.search(line)
        kind = m.group(1) if m else None
        if kind and kind not in seen:
            seen.add(kind)
            picked.add(i)
    if len(picked) > cap:
        picked = set(sorted(picked)[:cap])
    for i in range(len(commits)):
        if len(picked) >= cap:
            break
        picked.add(i)
    return [commits[i] for i in sorted(picked)]


def commit_rule_section():
    """BECOME §Commit 標記規則 原文（格式行、人話紀律、type 表），到 canonical 指標那行之前為止。
    回傳 None 表示來源檔結構變了，由呼叫端把缺口印進省略表。"""
    f = REPO / "BECOME_TAIWANMD.md"
    if not f.exists():
        return None
    lines = f.read_text(encoding="utf-8").split("\n")
    i = heading_index(lines, "## Commit 標記規則")
    if i is None:
        return None
    out = []
    for line in lines[i:]:
        if out and (line.startswith("## ") or line.startswith("> **canonical**") or line.strip() == "---"):
            break
        out.append(line)
    text = "\n".join(out).strip()
    return text if "[semiont]" in text else None


def groundtruth_digest(gt_text, cap):
    """現況段：儀器輸出照留；48hr commit 清單去掉 babel 批次列後留最新 cap 筆並印計數；
    其他工作樹清單只留前 3 列。"""
    out, dropped = [], []
    for chunk in gt_text.split("\n\n"):
        lines = chunk.split("\n")
        if any("過去 48hr commits" in l for l in lines[:3]):
            head = [l for l in lines if not re.match(r"^[0-9a-f]{7,12} 20\d\d-", l)]
            commits = [l for l in lines if re.match(r"^[0-9a-f]{7,12} 20\d\d-", l)]
            babel = [l for l in commits if re.search(r"babel: \S+ 批次", l)]
            rest = [l for l in commits if l not in babel]
            shown = diverse_commits(rest, cap)
            out.append("\n".join(head + shown + [
                f"（48 小時共 {len(commits)} 筆：babel 批次 {len(babel)} 筆不列、其餘 {len(rest)} 筆列最新 {len(shown)} 筆；"
                f"全表：`--fetch groundtruth`）"]))
            if len(commits) > len(shown):
                dropped.append(f"commit 清單 {len(commits) - len(shown)} 筆")
            continue
        wt = [i for i, l in enumerate(lines) if l.lstrip().startswith("🌳")]
        if len(wt) > 3:
            keep = set(wt[:3])
            lines = [l for i, l in enumerate(lines) if i not in wt or i in keep]
            lines.append(f"  （另 {len(wt) - 3} 個工作樹不列；全表：`--fetch groundtruth`）")
            dropped.append(f"其他工作樹 {len(wt) - 3} 列")
        out.append("\n".join(lines))
    return "\n\n".join(out), dropped


def resolve_tier(tier, shift):
    """回傳 (tier, 理由)。判不準就 full。"""
    if tier:
        return tier, f"--tier {tier} 指定"
    if not shift:
        return "full", "沒指定班別"
    t = SHIFT_TIERS.get(shift)
    if t is None:
        return "full", f"班別表不認得「{shift}」，照規則全載"
    return t, f"班別表：{shift} → {t}"


def canary(seed, name):
    return hashlib.sha256(f"{seed}:{name}".encode()).hexdigest()[:4]


def build_tier(tier, sections, checks, why):
    """組出分級落檔。回傳 (file_text, 省略表 rows, canaries)。"""
    P = TIER_PARAMS[tier]
    man_lines = MANIFESTO.read_text(encoding="utf-8").split("\n")
    mem_lines = MEMORY.read_text(encoding="utf-8").split("\n")
    dia_lines = DIARY.read_text(encoding="utf-8").split("\n")
    full_bytes = {k: len((v or "").encode("utf-8")) for k, v in sections.items()}

    kernel, k_drop = kernel_section(man_lines, tier)
    t5, t5_drop = top5_core(sections["reflexes-top5"])
    neural, n_recent, n_titles = neural_split(sections["neural"], P["neural_days"])
    recur, n_recur = recur_titles(sections["diary-recur"])
    gt, gt_drop = groundtruth_digest(sections["groundtruth"], P["commits"])
    mem_rows, _, _ = newest_rows(mem_lines, P["mem_rows"])
    dia_rows, _, _ = newest_rows(dia_lines, P["dia_rows"])

    body = [
        ("kernel", kernel, "manifesto-core", "；".join(dict.fromkeys(k_drop)) or "—"),
        ("commit-rule", commit_rule_section() or "⚠️ 儀器在 BECOME_TAIWANMD.md 找不到「## Commit 標記規則」，"
         "這一級少了 commit 格式原文。寫 commit 前先讀 BECOME 該節，並回報這個缺口。",
         "（BECOME §Commit 標記規則）", "—（原文）"),
        ("reflexes-index", sections["reflexes-index"] if P["reflex_index"] else None, "reflexes-index",
         "—" if P["reflex_index"] else "整段（104 條標題）"),
        ("reflexes-top5-core", t5, "reflexes-top5", f"驗證史、延伸、變體共 {t5_drop} 行"),
        ("neural-recent", neural, "neural", f"{n_titles} 條只留標題" + (f"（近 {P['neural_days']} 天的 {n_recent} 條全文）" if P["neural_days"] else "")),
        ("memory-rows", "\n".join(mem_rows), "memory-rows", f"只留最新 {P['mem_rows']} 列"),
        ("diary-recur-titles", recur, "diary-recur", f"{n_recur} 條只留標題"),
        ("diary-rows", "\n".join(dia_rows), "diary-rows", f"只留最新 {P['dia_rows']} 列"),
        ("handoff", sections["handoff"], "handoff", "—（全文）"),
        ("groundtruth-digest", gt, "groundtruth", "；".join(gt_drop) or "—"),
    ]
    seed = os.urandom(8).hex()
    canaries, payload, table = {}, "", []
    for name, text, src, omitted in body:
        if text is None:
            table.append((name, src, full_bytes.get(src, 0), 0, omitted))
            continue
        canaries[name] = canary(seed, name)
        text = text.rstrip() + f"\n\n〔讀取憑證 {name}:{canaries[name]}〕"
        payload += render_block(name, text)
        table.append((name, src, full_bytes.get(src, 0), len(text.encode("utf-8")), omitted))
    table.append(("（不載）memory-head", "memory-head", full_bytes.get("memory-head", 0), 0, "整段（檔頭說明與結構變更摘要）"))

    full_total = sum(full_bytes.values())
    head = [
        f"{'═' * 8} 🧬 wake:tier ════════",
        f"級別：{tier}（{why}）。這份檔是儀器擷取的原文，不是摘要；省略的每一項都列在下表。",
        "讀取規則不變：用 Read 讀到末行 wake:END sentinel。要做下列任一件事，先取回對應全文再動手：",
        "  · 動到 §自主權邊界 的事（政治立場／>50 檔／>10 篇刪除／對外溝通）→ 改跑不帶旗標的全載",
        "  · 寫文章、寫孢子、審 PR → 對應 pipeline 全文＋`--fetch manifesto-core`",
        "  · 一條只列標題的教訓或反射跟手上的事有關 → `--fetch neural`／`--fetch reflexes-top5`，",
        "    或 `grep -n '^\\*\\*#N ' docs/semiont/REFLEXES.md` 讀該條全文",
        "",
        "| 本檔段落 | 來源段 | 全載 bytes | 本檔 bytes | 省略了什麼 |",
        "| --- | --- | ---: | ---: | --- |",
    ] + [f"| {a} | {b} | {c:,} | {d:,} | {e} |" for a, b, c, d, e in table]
    st = selftest_lines(checks, {})
    payload = "\n".join(head) + "\n" + payload + "\n".join(st) + "\n"
    kept = len(payload.encode("utf-8"))
    payload += (f"📉 分級輸出：全載 {full_total // 1024}KB → 本檔 {kept // 1024}KB（{full_total / max(kept, 1):.1f} 分之一）；"
                f"估 ≈ {est_tokens(payload) // 1000}K token\n")
    payload += ("🎫 讀完後把各段末尾的讀取憑證交回：`python3 scripts/tools/wake-context.py --ack "
                + ",".join(f"<{n}>" for n in canaries) + "`\n")
    sentinel = (f"{'═' * 8} 🧬 wake:END — tier={tier} / {len(canaries)} 段 / "
                f"{len(payload.encode('utf-8')):,} bytes ═{'═' * 7}")
    return payload + sentinel + "\n", table, canaries


def write_pending(tier, canaries, path):
    RECEIPT_PENDING.parent.mkdir(exist_ok=True)
    RECEIPT_PENDING.write_text(json.dumps({
        "issued_at": dt.datetime.now().isoformat(timespec="seconds"),
        "tier": tier, "file": str(path.relative_to(REPO)), "canaries": canaries,
    }, ensure_ascii=False, indent=1), encoding="utf-8")


def ack(tokens):
    """交回讀取憑證。全部對上才寫收據；缺哪一段就印哪一段，exit 2。"""
    if not RECEIPT_PENDING.exists():
        print("⚠️ 沒有待核對的憑證（先跑一次帶 --tier／--shift／--with-receipt 的甦醒）")
        return 2
    pend = json.loads(RECEIPT_PENDING.read_text(encoding="utf-8"))
    got = {t.strip().split(":")[-1] for t in tokens.split(",") if t.strip()}
    missing = [n for n, c in pend["canaries"].items() if c not in got]
    if missing:
        print(f"⚠️ 讀取憑證不齊：{len(pend['canaries']) - len(missing)}/{len(pend['canaries'])} 段對上，"
              f"沒對上的段：{'、'.join(missing)}。回去把這幾段讀完再交一次；收據沒有開。")
        return 2
    RECEIPT_FILE.write_text(json.dumps({
        "acked_at": dt.datetime.now().isoformat(timespec="seconds"),
        "issued_at": pend["issued_at"], "tier": pend["tier"], "file": pend["file"],
        "sections": list(pend["canaries"]),
    }, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"✅ 讀取收據已開：tier={pend['tier']}、{len(pend['canaries'])} 段全部對上（{RECEIPT_FILE.relative_to(REPO)}）")
    return 0


def receipt_status(max_age_h=24):
    """給收官 lint 用：最近一次甦醒有沒有收據。0＝有且新鮮，2＝沒有或過期。"""
    if not RECEIPT_FILE.exists():
        print("⚠️ 沒有讀取收據：這次甦醒沒有交回憑證")
        return 2
    r = json.loads(RECEIPT_FILE.read_text(encoding="utf-8"))
    age = (dt.datetime.now() - dt.datetime.fromisoformat(r["acked_at"])).total_seconds() / 3600
    if age > max_age_h:
        print(f"⚠️ 讀取收據過期：最近一張開於 {age:.0f} 小時前（tier={r['tier']}）")
        return 2
    print(f"✅ 讀取收據：tier={r['tier']}、{len(r['sections'])} 段、{age:.1f} 小時前")
    return 0


def fetch_section(name, sections):
    """按需取一段全文：落檔不走 stdout（同一個截斷病，設計原則 5）。"""
    if name not in sections:
        print(f"⚠️ 沒有這一段：{name}（可取：{'、'.join(sections)}）")
        return 2
    out = REPO / f".taiwanmd/wake-section.{name}.md"
    text = render_block(name, sections[name]) + f"\n{'═' * 8} 🧬 wake:END — section={name} ═{'═' * 7}\n"
    out.write_bytes(text.encode("utf-8"))
    print(f"已落檔 {out.relative_to(REPO)}（{len(text.encode('utf-8')):,} bytes／{text.count(chr(10))} 行，"
          f"估 ≈ {est_tokens(text) // 1000}K token）。用 Read 讀到 wake:END。")
    return 0


def main():
    ap = argparse.ArgumentParser(description="甦醒取數單一儀器（date-aware / anchor-aware / fail-loud / 完整落檔）")
    ap.add_argument("--sections", default=None,
                    help=f"逗號清單＝針對性小量拉取，直接印 stdout（大段自負截斷風險）。"
                         f"不給＝完整落檔模式。全段：{','.join(ALL_SECTIONS)}")
    ap.add_argument("--rows", type=int, default=20, help="索引列數（預設 20）")
    ap.add_argument("--check", action="store_true", help="只跑 selftest（程式化健檢，不倒內容）")
    ap.add_argument("--tier", choices=["full", "lean", "core"], default=None,
                    help="分級輸出（原型）。不給＝full，行為與落檔位置跟以前完全一樣")
    ap.add_argument("--shift", default=None, help="班別 taskId；依 SHIFT_TIERS 選級，不認得就 full")
    ap.add_argument("--fetch", default=None, help="按需取一段全文，落檔 .taiwanmd/wake-section.<name>.md")
    ap.add_argument("--ack", default=None, help="交回讀取憑證（逗號分隔），全部對上才開收據")
    ap.add_argument("--receipt-status", action="store_true", help="最近一次甦醒有沒有讀取收據")
    ap.add_argument("--quiz", action="store_true", help="儀器出題：從剛讀的落檔抽三行（BECOME Step 9）")
    ap.add_argument("--answer", default=None, help="作答 --quiz 的題目，用 | 分隔")
    args = ap.parse_args()

    if args.quiz:
        return quiz()
    if args.answer is not None:
        return answer(args.answer)

    if args.ack is not None:
        return ack(args.ack)
    if args.receipt_status:
        return receipt_status()

    sections, checks = build(args.rows)
    warns_of = lambda cs: [msg for ok, msg in cs if not ok]  # noqa: E731

    if args.check:
        over = budget_warnings(sections)
        for l in selftest_lines(checks, {}) + budget_lines(over):
            print(l)
        return 2 if warns_of(checks) or over else 0

    if args.fetch:
        return fetch_section(args.fetch, sections)

    tier, why = resolve_tier(args.tier, args.shift)
    if tier != "full":
        # 體檢亮燈時不省：帶病的甦醒要看得到全貌（判不準就全載的同一條規則）
        if warns_of(checks):
            print(f"⚠️ 體檢有帶病訊號，分級輸出取消，改全載（原本要走 {tier}：{why}）")
        else:
            file_text, table, canaries = build_tier(tier, sections, checks, why)
            out = TIER_FILES[tier]
            out.parent.mkdir(exist_ok=True)
            out.write_bytes(file_text.encode("utf-8"))
            write_pending(tier, canaries, out)
            print(f"{'═' * 8} 🧬 wake-context manifest（tier={tier}）{'═' * 8}")
            print(f"級別  {tier}（{why}）")
            print(f"檔案  {out.relative_to(REPO)}")
            print(f"大小  {out.stat().st_size:,} bytes / {file_text.count(chr(10)):,} 行，估 ≈ {est_tokens(file_text) // 1000}K token")
            print("⛔ 讀這一個檔，用 Read 讀到它末行的 wake:END sentinel；禁 head／tail／awk 節選。")
            print("   級別由儀器決定，當班不可自行降級；覺得這一班需要更多，隨時改跑不帶旗標的全載。")
            print("   省略由儀器決定並列在檔頭的表；要更多就用 --fetch <段名> 或改跑不帶旗標的全載。")
            for a, b, c, d, e in table:
                print(f"  {a:22s} {c:>8,} → {d:>7,} bytes  省略：{e}")
            over = budget_warnings(sections, tier, out.stat().st_size)
            for l in selftest_lines(checks, {}) + budget_lines(over):
                print(l)
            print(f"🎫 讀完交回憑證：python3 scripts/tools/wake-context.py --ack <{len(canaries)} 組憑證，逗號分隔>")
            print("📝 讀完後跑 --quiz 作答（BECOME Step 9）")
            return 2 if over else 0

    if args.sections is not None:
        # 針對性小量拉取（如 --sections handoff,selftest）：維持 v1 stdout 行為
        wanted = [s.strip() for s in args.sections.split(",") if s.strip()]
        tax = {}
        for name in ALL_SECTIONS:
            if name == "selftest" or name not in wanted:
                continue
            body = sections.get(name)
            tax[name] = len((body or "").encode("utf-8"))
            print(render_block(name, body))
        if "selftest" in wanted:
            for l in selftest_lines(checks, tax):
                print(l)
        return 2 if warns_of(checks) else 0

    # ---- 完整落檔模式（default）----
    # 內容全部住檔案、stdout 只留 manifest＋selftest：全段 ~200KB 超過 Bash tool
    # ~30K 字元上限，走 stdout 必被截斷（設計原則 5 病史）。讀取端用 Read 分頁
    # 讀到末行 wake:END sentinel 才算讀完。
    tax = {}
    payload = ""
    for name in ALL_SECTIONS:
        if name == "selftest":
            continue
        body = sections.get(name)
        tax[name] = len((body or "").encode("utf-8"))
        payload += render_block(name, body)
    over = budget_warnings(sections)
    draft = payload + "\n".join(selftest_lines(checks, tax, payload.count("\n"))) + "\n"
    try:
        read_cost = read_cost_line(draft)
    except Exception as e:  # 資訊行壞掉不可以拖垮體檢
        read_cost = f"🧾 讀取成本算不出來（{type(e).__name__}）"
    payload += "\n".join(selftest_lines(checks, tax, payload.count("\n"), read_cost) + budget_lines(over)) + "\n"
    n_secs = len(ALL_SECTIONS)  # 內容段 + selftest 段
    sentinel = (f"{'═' * 8} 🧬 wake:END — {n_secs} 段 / "
                f"{len(payload.encode('utf-8')):,} bytes ═{'═' * 7}")
    file_text = payload + sentinel + "\n"

    LATEST_FILE.parent.mkdir(exist_ok=True)
    LATEST_FILE.write_bytes(file_text.encode("utf-8"))
    written = LATEST_FILE.stat().st_size
    expected = len(file_text.encode("utf-8"))
    if written == expected:
        checks = checks + [(True, f"落檔完整：{LATEST_FILE.relative_to(REPO)}（{written:,} bytes）")]
    else:
        checks = checks + [(False, f"落檔大小不符：stat {written:,} vs 預期 {expected:,}")]

    # 段落地圖：掃檔案行號，供分頁對照（2026-12-19 前這裡寫「跳讀用」，那句話本身在邀請跳讀）
    ranges, starts = {}, []
    for i, l in enumerate(file_text.split("\n"), 1):
        if l.startswith("════════ 🧬 wake:"):
            starts.append((l.split("wake:")[1].split(" ")[0], i))
    for k, (name, s) in enumerate(starts):
        e = starts[k + 1][1] - 1 if k + 1 < len(starts) else len(file_text.split("\n"))
        ranges[name] = (s, e)

    print(f"{'═' * 8} 🧬 wake-context manifest {'═' * 8}")
    print("完整輸出已落檔（stdout 只有 manifest＋selftest，內容不在這裡）：")
    print(f"  檔案  {LATEST_FILE.relative_to(REPO)}")
    print(f"  大小  {written:,} bytes / {file_text.count(chr(10)):,} 行 / {n_secs} 段")
    print("⛔ 完整讀取鐵律（BECOME §1.3）：用 Read 工具分頁讀完整份檔案，直到")
    print("   末行 wake:END sentinel（沒讀到 sentinel = 沒讀完 = 不准開口）。")
    print("   禁 | head / | tail / awk 節選——2026-07-11〜12 全部 cron 甦醒曾用")
    print("   head -N 自行截斷，記憶層整層消失（哲宇 2026-07-12 directive）。")
    print("段落地圖（檔內行號；每一段都要讀，行號只供分頁對照）：")
    for name, (s, e) in ranges.items():
        print(f"  L{s:04d}-L{e:04d}  {name}")
    for l in selftest_lines(checks, tax, file_text.count("\n"), read_cost) + budget_lines(over):
        print(l)
    print("📝 讀完後跑 --quiz 作答（BECOME Step 9）")
    return 2 if warns_of(checks) or over else 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except BrokenPipeError:
        # 下游 head/tail 提前關管線：不留 traceback，但以 exit 2 表達「讀取不完整」
        import os
        os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())
        sys.exit(2)
