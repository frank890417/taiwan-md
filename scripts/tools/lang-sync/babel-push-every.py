#!/usr/bin/env python3
"""babel-push-every.py — 本機未推送的譯文累積到 N 篇就推上 origin。

哲宇 2026-09-26 directive：「commit + push every 50」＋「also fix the diverged main」。

為什麼要有這支：
  dispatcher 只 commit 不 push（SQUEEZE §Z3「不 push 中途」），推送一直是 routine
  順手做的事（maintainer-am 合併 origin 再推、babel-nightly 收官推）。2026-09-25
  23:17 Claude Desktop 登入過期，隔天七條 routine 全部起不來，本機 71 個 babel
  commit 在工作樹裡躺了 25 小時沒上站；同一段時間另一個 session 從 worktree 往
  origin 推了 7 個 commit，main 分岔。產線的壽命是「好幾天」，routine 的壽命是
  「登入還有效的那幾週」——推送綁在短命的那一邊，兩者之間就會長出沒人推的空窗，
  而空窗期間每一份譯文都只存在於一台機器的硬碟上。這支把「推」從 routine 拆出來，
  跟產線同壽命（launchd 常駐），數到 N 篇就推。

做法（--watch 每 --interval 秒一次；--once 只做一次）：
  1. 數 origin/main..HEAD 動到的譯文檔（knowledge/<lang>/…，lang ∈ ALL_TRANSLATION_LANGS），
     去重。不到 --min 篇 → 睡。
  2. git fetch。origin 領先 → 在共用鎖（/tmp/taiwan-md-git.lock，跟 dispatcher 的
     git_lock_commit 同一把）底下 git merge --no-edit origin/main。有衝突 →
     merge --abort、大聲記錄、本輪不推：衝突要人判斷，這支不自動解。
     例外只有已有決定的兩格：衍生狀態檔（fail-memo 取大、status 重算），以及譯文
     add/add（投稿者與 dispatcher 各新增一份，照 OBSERVER-QUEUE #67 B 留 origin）。
  3. git push origin HEAD:main，走 husky pre-push（全站 article-health 等閘門），
     **不加 --no-verify**（MANIFESTO §禁忌一）。被拒 → 記錄，下一輪重來。
  4. 每個動作寫一行進 .taiwanmd/babel-push.log（時間、篇數、結果）。

刻意不做的事：
  - 不 commit：commit 是各產線自己的事（dispatcher 每 10 篇、委派層每批），這支
    只負責把「已經 commit 的」送出去。混在一起，失敗時就分不清是誰的東西沒進去。
  - 不 rebase：dispatcher 在同一棵樹上持續 commit，改寫歷史會讓它下一次 commit
    撞上改過的 HEAD（REFLEXES #35 背景產線跑期間禁 destructive git）。合併留下
    merge commit 是這個取捨的代價，已知且可接受（09-25 maintainer-am 同一做法）。
  - 不在非 main 分支上動作：有人把主工作樹切走了，那是需要人看的狀況。

pre-push 的全站 article-health 掃的是磁碟上的工作樹，會掃到 dispatcher 還在驗的
候選譯文——那種時候推送會被擋，但被擋的原因不在這次要推的 commit 裡。這支不繞過，
記一行「pre-push 擋下」等下一輪（候選檔在幾分鐘內不是被收進 commit 就是被還原）。
連續被擋超過 --alert-after 次才升級成 ⚠️，那才是真的有壞檔進了 commit。

用法：
  python3 scripts/tools/lang-sync/babel-push-every.py --once            # 到 50 才推
  python3 scripts/tools/lang-sync/babel-push-every.py --once --min 1    # 有就推
  python3 scripts/tools/lang-sync/babel-push-every.py --watch           # 常駐
  python3 scripts/tools/lang-sync/babel-push-every.py --status          # 只印未推篇數

常駐（launchd，跟 com.taiwanmd.babel.nightly 同一種掛法，重開機後需要重掛）：
  launchctl submit -l com.taiwanmd.babel.push-every \\
    -o /tmp/babel-push-every.out -e /tmp/babel-push-every.err -- \\
    /Users/musebase/.venvs/taiwanmd/bin/python \\
    /Users/musebase/Projects/taiwan-md/scripts/tools/lang-sync/babel-push-every.py --watch
  移除：launchctl remove com.taiwanmd.babel.push-every
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from langs import ALL_TRANSLATION_LANGS  # noqa: E402
import gitlock  # noqa: E402

GIT_LOCK = Path("/tmp/taiwan-md-git.lock")   # 跟 babel-dispatch.py git_lock_commit 同一把
LOG = REPO / ".taiwanmd" / "babel-push.log"
# 交付狀態（2026-12-06 self-evolve，MEMORY §神經迴路「推送迴圈被一份髒的共用檔擋住時只印
# 需要人看，而無人值守的機器上沒有人在看」vc=4）：每次真的嘗試交付就覆寫一次。
# 讀者是 babel-pulse（15 分鐘一跳、會進 babel-live.json 與 git），讓 🔴 有收件人；
# 擋路的檔與 diff 摘要寫在這裡，下一個人不必去翻兩千行的 log 找哪一份檔擋住。
STATE = REPO / ".taiwanmd" / "babel-push-state.json"

# launchd 不讀 shell profile：python3 會落到 Apple 的 3.9（pre-push 呼叫的工具需要
# 3.10+）、node／gh 不在 PATH 上（pre-push 的 UI 語言閘門要 node；git 的 credential
# helper 是 `gh auth git-credential`，沒有 gh 就推不上去）。跟 babel-launch-wrapper.sh
# 同一個教訓（09-19 從 launchd 重掛第一輪就 crash-loop），這裡把 PATH 明寫。
_HOME = Path.home()
_EXTRA_PATH = [
    str(Path(sys.executable).parent),
    str(_HOME / ".local" / "bin"),
    str(REPO / "node_modules" / ".bin"),
    "/opt/homebrew/bin",
    "/usr/local/bin",
]
os.environ["PATH"] = ":".join(_EXTRA_PATH + [os.environ.get("PATH", "/usr/bin:/bin")])


def log(msg: str) -> None:
    line = f"{datetime.now().strftime('%Y-%m-%d %H:%M:%S')} {msg}"
    print(line, flush=True)
    try:
        LOG.parent.mkdir(parents=True, exist_ok=True)
        with LOG.open("a", encoding="utf-8") as fh:
            fh.write(line + "\n")
    except OSError:
        pass


def git(*args: str, check: bool = False, timeout: int | None = None) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=REPO, capture_output=True, text=True,
                          check=check, timeout=timeout)


def unpushed_translations() -> list[str]:
    """origin/main..HEAD 之間動到的譯文檔（去重）。只算 knowledge/<lang>/，zh 原稿與
    文件不算——directive 的「50」數的是譯文。"""
    r = git("log", "--name-only", "--pretty=format:", "origin/main..HEAD", "--", "knowledge/")
    out = set()
    for line in r.stdout.splitlines():
        parts = line.strip().split("/")
        if len(parts) >= 3 and parts[0] == "knowledge" and parts[1] in ALL_TRANSLATION_LANGS \
                and line.endswith(".md"):
            out.add(line.strip())
    return sorted(out)


def ahead_behind() -> tuple[int, int]:
    r = git("rev-list", "--left-right", "--count", "HEAD...origin/main")
    try:
        a, b = r.stdout.split()
        return int(a), int(b)
    except ValueError:
        return -1, -1


def acquire_lock(max_wait: int = 180) -> bool:
    gitlock.clear_impostor(log)
    for _ in range(max_wait):
        try:
            GIT_LOCK.mkdir()
            return True
        except FileExistsError:
            time.sleep(1)
    return False


def release_lock() -> None:
    try:
        GIT_LOCK.rmdir()
    except OSError:
        pass


LAST_MERGE_OUTPUT = ""


def blocking_orphans(output: str) -> list[str]:
    """合併訊息「would be overwritten by merge」列出的、擋住合併的未 commit 譯文。

    只收 knowledge/<譯文語言>/ 底下的檔；中文母稿、認知層、工具一律不碰。
    """
    files, inside = [], False
    for line in output.splitlines():
        if "would be overwritten by merge" in line:
            inside = True
            continue
        if inside:
            if not line.startswith("\t"):
                inside = False
                continue
            f = line.strip()
            parts = f.split("/")
            if len(parts) >= 4 and parts[0] == "knowledge" and parts[1] in ALL_TRANSLATION_LANGS:
                files.append(f)
    return files


# 各機器各自往後加一行的帳本。當班在最後一個 commit 之後才寫收班那一行，就會留下
# 一行沒 commit 的改動；origin 只要也動過同一個檔，之後每一輪合併都被它擋下。
# 11-27 卡五個半小時、11-28 卡十四小時（12 個譯文 commit 推不出去）都是這一行。
# .gitattributes 的 merge=union 只管兩邊都 commit 了的情形，管不到工作樹髒。
APPEND_ONLY_LEDGERS = {"data/compute/claude-usage-ledger.jsonl"}


CONFLICT_RE = re.compile(r"^CONFLICT \([^)]*\): .*?(?:Merge conflict in|in) (\S+)")


def merge_blockers(output: str) -> list[str]:
    """合併擋路的檔：「would be overwritten」清單＋「CONFLICT ... in X」兩種都收。"""
    files = blocking_files(output)
    for line in output.splitlines():
        m = CONFLICT_RE.match(line.strip())
        if m and m.group(1) not in files:
            files.append(m.group(1))
    return files


def blocker_summary(path: str) -> dict:
    """一份擋路檔的摘要：工作樹相對 HEAD 改了幾行、origin 上最後是誰動它。"""
    num = git("diff", "--numstat", "HEAD", "--", path).stdout.split()
    head = git("diff", "-U0", "HEAD", "--", path).stdout.splitlines()
    hunk = [l for l in head if l[:1] in "+-" and not l.startswith(("+++", "---"))][:6]
    last = git("log", "-1", "--format=%h %ci %s", "origin/main", "--", path).stdout.strip()
    return {
        "path": path,
        "worktree_dirty": bool(num),
        "added": int(num[0]) if num and num[0].isdigit() else 0,
        "removed": int(num[1]) if len(num) > 1 and num[1].isdigit() else 0,
        "diff_head": [l[:160] for l in hunk],
        "origin_last": last[:200],
    }


def write_state(**kw) -> None:
    """覆寫交付狀態檔。寫壞不擋推送（這是給讀者看的，不是控制流）。"""
    try:
        prev = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {}
    except (OSError, ValueError):
        prev = {}
    prev.update(kw)
    prev["updated_at"] = datetime.now().astimezone().isoformat(timespec="seconds")
    try:
        STATE.parent.mkdir(parents=True, exist_ok=True)
        STATE.write_text(json.dumps(prev, ensure_ascii=False, indent=1), encoding="utf-8")
    except OSError:
        pass


def blocking_files(output: str) -> list[str]:
    """合併訊息「would be overwritten by merge」列出的全部檔案，不分種類。"""
    files, inside = [], False
    for line in output.splitlines():
        if "would be overwritten by merge" in line:
            inside = True
            continue
        if inside:
            if not line.startswith("\t"):
                inside = False
                continue
            files.append(line.strip())
    return files


def ledger_only_blockers(output: str) -> list[str]:
    """擋路的檔全部是只增帳本時回傳它們；混了別的檔就回空（那要人看）。"""
    files = blocking_files(output)
    if files and all(f in APPEND_ONLY_LEDGERS for f in files):
        return files
    return []


# 衍生狀態檔：dispatcher 每次失敗就寫難篇記憶，status.py 任何人一跑就重寫狀態快取。
# 兩個檔都不是誰的作品，內容可以從別處重算，所以擋路或衝突時這支自己收：
#   · 工作樹髒、擋住合併 → 跟帳本一樣先補 commit
#   · 兩邊都改過而衝突 → 難篇記憶逐鍵取大（跟 dispatcher 落盤同一條規則），
#     狀態快取留本機版再用 status.py 重算
# 11-29 那次：一個 worktree 收工時把本機還沒推的譯文 commit rebase 上 origin，同一個
# commit 在兩邊變成兩個 hash，之後每個譯文 commit 都跟它在這兩個檔上相撞，七篇卡 3.7 小時。
FAIL_MEMO_REL = "reports/babel/fail-memo.json"
STATUS_REL = "knowledge/_translation-status.json"
DERIVED_STATE = {FAIL_MEMO_REL, STATUS_REL}
COMMITTABLE_BLOCKERS = APPEND_ONLY_LEDGERS | DERIVED_STATE


def committable_blockers(output: str) -> list[str]:
    """擋路的檔全部是帳本或衍生狀態檔時回傳它們；混了別的檔就回空（那要人看）。"""
    files = blocking_files(output)
    if files and all(f in COMMITTABLE_BLOCKERS for f in files):
        return files
    return []


def max_merge_counts(*sides: dict) -> dict:
    """難篇記憶的合併規則：每個鍵取各邊最大的次數。"""
    out: dict = {}
    for side in sides:
        for k, v in side.items():
            if isinstance(v, (int, float)) and v > out.get(k, 0):
                out[k] = v
    return out


def is_translation_add_add(path: str) -> bool:
    """這個衝突是不是「兩邊各自新增同一份譯文」：knowledge/<lang>/…md、沒有共同祖先（無 stage 1）。

    2026-12-05 babel-nightly：投稿者 aminzai 的 de／id／hi 三份譯文 12-04 08:46 在 origin
    合併，本機工作樹那時落後、看不到它們，dispatcher 10:44 起又各翻了一份。add/add 衝突
    讓 push-every 每兩分鐘 abort 一次，35 篇驗過的譯文在本機躺了 17 小時。這一格的處置
    早有決定：OBSERVER-QUEUE #67 B（哲宇 2026-10-10）babel 不覆蓋投稿者譯文，所以取
    origin 那份。只收 add/add；兩邊都改過同一份既有譯文（modify/modify）仍交給人。
    """
    parts = path.split("/")
    if len(parts) < 3 or parts[0] != "knowledge" or parts[1] not in ALL_TRANSLATION_LANGS \
            or not path.endswith(".md"):
        return False
    stages = {line.split()[2] for line in git("ls-files", "-u", "--", path).stdout.splitlines()
              if len(line.split()) >= 3}
    return stages == {"2", "3"}


def resolve_derived_conflicts() -> bool:
    """合併停在衝突時，衝突檔全是衍生狀態檔（或譯文 add/add）就自己解掉並收尾。回傳 True＝合併已完成。"""
    conflicted = [f for f in git("diff", "--name-only", "--diff-filter=U").stdout.splitlines() if f]
    add_add = [f for f in conflicted if f not in DERIVED_STATE and is_translation_add_add(f)]
    if not conflicted or not all(f in DERIVED_STATE or f in add_add for f in conflicted):
        return False
    try:
        if add_add:
            git("checkout", "--theirs", "--", *add_add)
            log(f"🤝 譯文兩邊各新增一份（{', '.join(add_add)}），照 OBSERVER-QUEUE #67 B 留 origin 那份")
        if FAIL_MEMO_REL in conflicted:
            sides = [json.loads(git("show", f":{stage}:{FAIL_MEMO_REL}").stdout) for stage in ("2", "3")]
            (REPO / FAIL_MEMO_REL).write_text(
                json.dumps(max_merge_counts(*sides), ensure_ascii=False, indent=2) + "\n",
                encoding="utf-8")
        if STATUS_REL in conflicted:
            git("checkout", "--ours", "--", STATUS_REL)
            subprocess.run([sys.executable, str(Path(__file__).resolve().parent / "status.py")],
                           cwd=REPO, capture_output=True, timeout=600)
            json.loads((REPO / STATUS_REL).read_text(encoding="utf-8"))
    except (OSError, ValueError, subprocess.SubprocessError) as e:
        log(f"⚠️ 衍生狀態檔的衝突解不掉：{e}")
        return False
    git("add", "--", *conflicted)
    c = git("commit", "--no-edit", timeout=600)
    if c.returncode != 0:
        log("⚠️ 衝突解完但合併收不了尾：" + (c.stdout + c.stderr)[-400:])
        return False
    log(f"🧩 合併只在衍生狀態檔或譯文 add/add 上衝突（{', '.join(conflicted)}），已照規則解掉")
    return True


def dispatcher_alive() -> bool:
    return subprocess.run(["pgrep", "-f", "babel-dispatch.py"], capture_output=True).returncode == 0


def merge_origin() -> bool:
    """origin 領先時在共用鎖底下合併。回傳 True＝可以推（沒有領先或合併成功）。"""
    _, behind = ahead_behind()
    if behind <= 0:
        return True
    if (REPO / ".git" / "MERGE_HEAD").exists() or (REPO / ".git" / "rebase-merge").exists():
        log("⚠️ 工作樹有進行中的 merge/rebase（不是這支開的），不動它，本輪不推")
        return False
    if not acquire_lock():
        log("⚠️ 等不到 git 鎖（180 秒），本輪不合併不推")
        return False
    try:
        r = git("merge", "--no-edit", "origin/main", timeout=300)
        if r.returncode != 0 and not (REPO / ".git" / "MERGE_HEAD").exists():
            ledgers = committable_blockers(r.stdout + r.stderr)
            if ledgers:
                c = git("commit", "--only", *ledgers, "-m",
                        "🧬 [semiont] babel: 補 commit 還沒收的帳本與衍生狀態檔，讓合併 origin 不被它擋住")
                if c.returncode == 0:
                    log(f"🧾 擋住合併的只有帳本或衍生狀態檔（{', '.join(ledgers)}），已補 commit，重試合併")
                    r = git("merge", "--no-edit", "origin/main", timeout=300)
                else:
                    log("⚠️ 帳本補 commit 失敗：" + (c.stdout + c.stderr)[-400:])
        if r.returncode != 0 and (REPO / ".git" / "MERGE_HEAD").exists() and resolve_derived_conflicts():
            log(f"🔀 合併 origin/main（落後 {behind} 個 commit）完成")
            return True
        if r.returncode != 0:
            if (REPO / ".git" / "MERGE_HEAD").exists():
                git("merge", "--abort")
            global LAST_MERGE_OUTPUT
            LAST_MERGE_OUTPUT = r.stdout + r.stderr
            log(f"🔴 合併 origin/main 失敗（落後 {behind}），已 abort，本輪不推——需要人看"
                f"（擋路檔與 diff 摘要寫在 {STATE.relative_to(REPO)}，babel-pulse 會讀）：\n"
                + (r.stdout + r.stderr)[-1500:])
            return False
        log(f"🔀 合併 origin/main（落後 {behind} 個 commit）完成")
        return True
    finally:
        release_lock()


def push() -> tuple[bool, str]:
    r = git("push", "origin", "HEAD:main", timeout=1800)
    tail = (r.stdout + r.stderr).strip().splitlines()[-6:]
    return r.returncode == 0, " | ".join(tail)


def oldest_unpushed_age_hours() -> float:
    """origin/main..HEAD 裡最舊那個 commit 距今幾小時；沒有未推送就回 0。

    用 author time（%at）不用 committer time（%ct）：rebase、cherry-pick 會把 committer
    time 改成當下，年齡門檻跟著歸零。2026-12-06 self-evolve 那班開工時 `git pull --rebase`
    把十個未推的 babel commit 的 %ct 全改成 04:08，三小時門檻因此重新起算。"""
    r = git("log", "origin/main..HEAD", "--format=%at")
    stamps = [int(x) for x in r.stdout.split() if x.isdigit()]
    return (time.time() - min(stamps)) / 3600 if stamps else 0.0


def one_pass(min_files: int, blocked_streak: list, alert_after: int,
             max_age_hours: float = 3.0) -> None:
    branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
    if branch != "main":
        log(f"⚠️ 主工作樹不在 main（在 {branch}），不動作")
        return
    fetch = git("fetch", "-q", "origin", "main", timeout=120)
    if fetch.returncode != 0:
        log(f"⚠️ git fetch 失敗，沿用舊的 origin/main：{fetch.stderr.strip()[:200]}")
    files = unpushed_translations()
    ahead, behind = ahead_behind()
    # 篇數門檻之外再加年齡門檻（2026-10-10 babel-nightly）：缺口歸零後產線一夜只出幾篇，
    # 數到 50 可能要好幾天。10-10 凌晨量到 45 篇、最舊的 commit 已在本機躺 6.5 小時——
    # 正是這支要關掉的「譯文只存在一台機器硬碟上」的空窗，只是換成尾段才長出來。
    age = oldest_unpushed_age_hours() if files else 0.0
    if len(files) < min_files and age < max_age_hours:
        # 不到門檻就只在狀態改變時記錄，免得 log 每兩分鐘一行洗版
        return
    why = f"門檻 {min_files}" if len(files) >= min_files else f"最舊 {age:.1f} 小時 ≥ {max_age_hours:g}"
    log(f"📦 未推送譯文 {len(files)} 篇（{why}；ahead {ahead} / behind {behind}）")
    now = datetime.now().astimezone().isoformat(timespec="seconds")
    if not merge_origin():
        # 舊版合併失敗不計連續被擋，11-03／11-07／11-29 三次帳本擋路各卡九到十四小時，
        # 每兩分鐘一行 🔴 但從沒「升級」，因為計數器只長在推送那一側。
        blocked_streak[0] += 1
        blockers = merge_blockers(LAST_MERGE_OUTPUT)
        write_state(last_attempt_at=now, stage="merge", blocked_streak=blocked_streak[0],
                    alert=blocked_streak[0] >= alert_after, ahead=ahead,
                    unpushed_translations=len(files), oldest_unpushed_h=round(age, 1),
                    blockers=[blocker_summary(f) for f in blockers[:10]],
                    error_tail=LAST_MERGE_OUTPUT[-800:])
        return
    ok, tail = push()
    if ok:
        blocked_streak[0] = 0
        a2, b2 = ahead_behind()
        log(f"✅ 推送完成 {len(files)} 篇（推後 ahead {a2} / behind {b2}）")
        write_state(last_attempt_at=now, last_push_ok_at=now, stage="ok", blocked_streak=0,
                    alert=False, ahead=a2, unpushed_translations=0, oldest_unpushed_h=0.0,
                    blockers=[], error_tail="")
    else:
        blocked_streak[0] += 1
        level = "🔴" if blocked_streak[0] >= alert_after else "⏸️"
        log(f"{level} 推送被擋（連續第 {blocked_streak[0]} 次）：{tail[:600]}")
        write_state(last_attempt_at=now, stage="push", blocked_streak=blocked_streak[0],
                    alert=blocked_streak[0] >= alert_after, ahead=ahead,
                    unpushed_translations=len(files), oldest_unpushed_h=round(age, 1),
                    blockers=[], error_tail=tail[-800:])


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--min", type=int, default=50, help="未推送譯文達到幾篇才推（預設 50）")
    ap.add_argument("--max-age-hours", type=float, default=3.0,
                    help="未推送的最舊 commit 超過幾小時就推，不管篇數（預設 3）")
    ap.add_argument("--interval", type=int, default=120, help="--watch 每幾秒檢查一次")
    ap.add_argument("--alert-after", type=int, default=5, help="連續被擋幾次升級成 🔴")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--once", action="store_true")
    g.add_argument("--watch", action="store_true")
    g.add_argument("--status", action="store_true")
    # 2026-10-04 babel-nightly：合併 origin 原本只發生在「有譯文要推」的時候。產線閒置
    # （本機 stale=0、沒有未推送）時沒有人合併，別的 session 推上去的中文修正永遠進不了
    # 這棵樹，dispatcher 每十分鐘拿舊樹算一次 stale=0 又去睡——10-03 巡邏的十幾篇中文
    # 修正因此在這台機器外面躺了約 15 小時。wrapper 每次起跑前呼叫這個模式，讓閒置輪詢
    # 量的是 origin 上的世界。合併邏輯、共用鎖、衝突 abort 全部沿用 merge_origin()，不推。
    g.add_argument("--sync", action="store_true",
                   help="只 fetch＋合併 origin/main（共用鎖、衝突 abort），不推")
    args = ap.parse_args()

    if args.sync:
        branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
        if branch != "main":
            log(f"⚠️ sync：主工作樹不在 main（在 {branch}），不合併")
            return 0
        git("fetch", "-q", "origin", "main", timeout=120)
        _, behind = ahead_behind()
        if behind > 0:
            log(f"🔄 sync：工作樹落後 origin {behind} 個 commit，起跑前先合併")
            if merge_origin():
                return 0
            # 2026-10-11 babel-nightly：起跑前合併被工作樹裡沒 commit 的譯文擋住時，舊版只印
            # 「沿用現有工作樹」就讓 dispatcher 起跑。產線一跑起來工作樹永遠有未 commit 的譯文，
            # push-every 之後每一輪合併都撞同一批檔、全部 abort——10-10 23:26 那輪就這樣在
            # 落後 104 個 commit 的舊樹上跑了 80 分鐘，譯文一篇都推不出去。
            # wrapper 呼叫 --sync 的那一刻 dispatcher 已經死了，擋路的檔是上一輪的孤兒；
            # origin 又改過同一份譯文，代表它是在舊樹上產的。還原成 HEAD 讓它重新排隊
            # （寧可 stale 也不要 missing：還原後仍是舊譯文，不是空的），再合併一次。
            orphans = blocking_orphans(LAST_MERGE_OUTPUT)
            if not orphans or dispatcher_alive():
                log("🔴 sync：合併被擋，" + ("dispatcher 還活著" if orphans else "擋路的不是譯文孤兒")
                    + "，不動工作樹——需要人看")
                return 1
            git("checkout", "HEAD", "--", *orphans)
            log(f"♻️ sync：{len(orphans)} 篇上一輪留下、origin 也改過的未 commit 譯文還原成 HEAD，"
                f"重新排隊：{', '.join(orphans)}")
            return 0 if merge_origin() else 1
        return 0

    if args.status:
        git("fetch", "-q", "origin", "main", timeout=120)
        files = unpushed_translations()
        a, b = ahead_behind()
        print(f"未推送譯文 {len(files)} 篇；ahead {a} / behind {b}；門檻 {args.min}")
        return 0

    streak = [0]
    if args.once:
        one_pass(args.min, streak, args.alert_after, args.max_age_hours)
        return 0

    log(f"▶️ push-every 常駐啟動（門檻 {args.min} 篇、每 {args.interval} 秒、pid {os.getpid()}）")
    while True:
        try:
            one_pass(args.min, streak, args.alert_after, args.max_age_hours)
        except Exception as e:  # noqa: BLE001 — 常駐迴圈不因單次例外死掉，但要留痕
            # 不在這裡碰鎖：鎖只在 merge_origin() 的 finally 裡釋放，這裡釋放的
            # 可能是 dispatcher 正持有的那把。
            log(f"🔴 單次檢查例外（下一輪繼續）：{type(e).__name__}: {e}")
        time.sleep(args.interval)


if __name__ == "__main__":
    sys.exit(main())
