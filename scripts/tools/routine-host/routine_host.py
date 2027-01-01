#!/usr/bin/env python3
"""routine_host.py — 讓 Taiwan.md 的 routine 由 launchd＋`claude -p` 跑，不靠 Claude Desktop 排程。

## 為什麼存在

Claude Desktop 排程有三個結構性問題（完整評估：reports/routine-host-launchd-eval-2026-12-07.md）：
登入 30 天固定過期，過期後排程照觸發、session 全部起不來（裝了看門狗之後仍停過兩次）；
model 欄只能在 app 裡改，沒寫就跑 app 預設；新增排程是人工核准閘（OBSERVER-QUEUE #116）。
本工具把排程交給 macOS launchd，每輪用 `claude setup-token` 的一年期權杖跑 headless `claude -p`。
範本是 Muse 在 Mac Studio 上的 run-claude-routine.sh／gen-claude-launchd.py，這裡是 Taiwan.md 自己的版本。

## SSOT 不搬家

- cron 與 model：照舊只讀 docs/semiont/ROUTINE.md 排程表（cron 單一出現點）。
- 哪條歸 launchd、逾時多久：docs/semiont/routine-hosts.json。沒列的條目留在 Desktop。
- prompt：docs/semiont/routine-prompts/<taskId>.md（去掉 frontmatter 直接送 `claude -p`）。

## 防雙跑：Desktop 讓位守門

runner 開跑前讀本機 Claude Desktop 的 scheduled-tasks.json（唯讀）。同一條在 Desktop 仍 enabled，
launchd 這邊就安靜讓位（status=yielded，exit 0）；讀不到那份檔一律讓位（fail-closed）。
所以 plist 可以先載入，Desktop 那條一停用就自動接手；回滾＝Desktop 改回 enabled，launchd 自動讓位。
停用／重開 Desktop 條目由 twmd-routine-sync 依本工具的 `ready` 判斷執行（它是 Desktop session，叫得到排程器）。

## 行程防護（guard.py）

routine-hosts.json 每條的 guard.profile（沒寫＝watch）決定這一輪帶什麼 `--settings`：sealed＝沙盒＋hooks、
watch＝只掛 hooks、off＝不掛。sealed 的自檢或沙盒不可用時整輪不跑（status=blocked），不退回無防護。
跑完由 guard.py scan-run 掃對話紀錄與新 commit，有 critical 事件這輪記 `tripped`。

## 子命令

    run <taskId>          launchd 呼叫的入口：守門 → 鎖 → 防護 → 權杖 → claude -p → 掃描 → 每輪紀錄
    plan                  印每條 launchd routine 的 cron → StartCalendarInterval 與 model、逾時
    install [--dry-run]   寫 ~/Library/LaunchAgents/<label>.plist 並 launchctl bootstrap（已載入的先 bootout）
    uninstall <taskId>    bootout ＋ 刪 plist（回滾單條用）
    status [--json]       每條：plist 載入沒、Desktop 狀態、最近一輪結果
    audit [--days N]      回放 runs.tsv：宿主記 ok 的每一輪有沒有留下進了 git 的 memory 檔（預設 14 天）
    ready <taskId>        exit 0＝launchd 這邊備妥（plist 已載入、權杖在、近 14 天冒煙測試過）
    live-entries          給 routine-live-normalize.py 合併的 live 條目（JSON）
    smoke                 經 launchd 跑一次 Haiku 冒煙測試（不碰 repo、不 commit）
    guard-status          行程防護狀態（＝guard.py status --json，不含任何金鑰值）
    store-token           隱藏輸入存權杖到 token_files[0]（600 權限，不印任何字元）

stdlib-only、Python 3.9 相容（launchd 用 /usr/bin/python3）。權杖絕不寫進 log、stdout 或紀錄。
"""
from __future__ import annotations

import datetime as dt
import getpass
import glob
import json
import os
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import time
from pathlib import Path

SCRIPT = Path(__file__).resolve()
REPO = SCRIPT.parents[3]
OPUS_MODEL = "claude-opus-5-5"
ROUTINE_MD = REPO / "docs" / "semiont" / "ROUTINE.md"
HOSTS_JSON = REPO / "docs" / "semiont" / "routine-hosts.json"
PROMPTS_DIR = REPO / "docs" / "semiont" / "routine-prompts"
HOME = Path(os.path.expanduser("~"))
STATE_DIR = HOME / ".taiwanmd" / "routine-runs"
LOG_ROOT = HOME / "Library" / "Logs" / "taiwanmd-routines"
AGENTS_DIR = HOME / "Library" / "LaunchAgents"
DESKTOP_GLOB = str(HOME / "Library" / "Application Support" / "Claude" / "claude-code-sessions" / "*" / "*" / "scheduled-tasks.json")
TZ = dt.timezone(dt.timedelta(hours=8))
KEEP_RUNS = 30
SAFE_ID = re.compile(r"^[a-z0-9][a-z0-9-]*$")
PATH_ENV = f"/opt/homebrew/bin:/usr/local/bin:{HOME}/.local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
LIMIT_RE = re.compile(r"usage limit|rate limit|limit reached|out of (extra )?usage|credit balance|resets? (at|on)|429", re.I)
AUTH_RE = re.compile(r"401|invalid (api key|bearer|token)|oauth|authenticat|expired|please run /login|not logged in", re.I)
SMOKE_ID = "smoke"
SMOKE_MAX_AGE_DAYS = 14
GUARD = SCRIPT.parent / "guard.py"
GUARD_PROFILES = ("sealed", "watch", "off")


# ── 設定與 SSOT ──────────────────────────────────────────────────────────

def load_hosts():
    data = json.loads(HOSTS_JSON.read_text(encoding="utf-8"))
    data.setdefault("routines", {})
    data.setdefault("label_prefix", "md.taiwan.routine.")
    data.setdefault("default_timeout_s", 5400)
    data.setdefault("desktop_guard", True)
    data["token_files"] = [os.path.expanduser(p) for p in data.get("token_files", [])]
    return data


def launchd_ids(hosts):
    return sorted(k for k, v in hosts["routines"].items() if v.get("host") == "launchd")


def ssot_id(task_id):
    """Desktop 上 feedback-triage 的 taskId 帶 taiwanmd-routine- 前綴（ROUTINE.md §同步來源記的命名例外）。"""
    return task_id[len("taiwanmd-routine-"):] if task_id.startswith("taiwanmd-routine-") else task_id


def parse_ssot():
    """ROUTINE.md 排程表 → {ssot_id: {cron, model, paused, title}}。只讀排程表，跳過 🪦 已退休表。"""
    tasks = {}
    section = "schedule"
    for line in ROUTINE_MD.read_text(encoding="utf-8").splitlines():
        if "🪦 已退休" in line:
            section = "retired"
        elif line.startswith("#"):
            section = "schedule"
        if section == "retired" or not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 5:
            continue
        m = re.fullmatch(r"`(twmd-[a-z0-9-]+)`", cells[0])
        if not m:
            continue
        cron = model = ""
        for c in cells:
            cm = re.fullmatch(r"`([-\d*/, ]+)`", c)
            if cm and len(cm.group(1).split()) == 5 and not cron:
                cron = cm.group(1).strip()
            # 舊表的 Opus 別名也固定版本，避免 CLI 升級後跟著換模型。
            mm = re.match(rf"({OPUS_MODEL}|Opus|Sonnet|Haiku|Fable)\b", c)
            if mm and not model:
                model = OPUS_MODEL if mm.group(1) == "Opus" else mm.group(1).lower()
        row = " ".join(cells)
        tasks[m.group(1)] = {"cron": cron, "model": model, "paused": "⏸️" in row, "title": cells[1]}
    return tasks


def routine_spec(task_id, hosts=None, ssot=None):
    hosts = hosts or load_hosts()
    ssot = ssot if ssot is not None else parse_ssot()
    entry = hosts["routines"].get(task_id, {})
    row = ssot.get(ssot_id(task_id))
    if row is None:
        raise SystemExit(f"❌ {task_id}：ROUTINE.md 排程表沒有 `{ssot_id(task_id)}` 這一列")
    if not row["cron"] or not row["model"]:
        raise SystemExit(f"❌ {task_id}：排程表那一列讀不出 cron 或 model（cron={row['cron']!r} model={row['model']!r}）")
    return {
        "id": task_id,
        "label": hosts["label_prefix"] + task_id,
        "cron": row["cron"],
        "model": row["model"],
        "paused": row["paused"],
        "title": row["title"],
        "host": entry.get("host", "desktop"),
        "timeout_s": int(entry.get("timeout_s", hosts["default_timeout_s"])),
        "prompt": PROMPTS_DIR / f"{task_id}.md",
    }


# ── cron ────────────────────────────────────────────────────────────────

CRON_KEYS = ("Minute", "Hour", "Day", "Month", "Weekday")


def _field(tok, lo, hi):
    if tok == "*":
        return None
    out = set()
    for part in tok.split(","):
        step = 1
        if "/" in part:
            part, s = part.split("/")
            step = int(s)
        if part in ("*", ""):
            a, b = lo, hi
        elif "-" in part:
            a, b = (int(x) for x in part.split("-"))
        else:
            a = b = int(part)
        if a < lo or b > hi:
            raise ValueError(f"cron 欄位超出範圍：{tok}")
        out.update(range(a, b + 1, step))
    return sorted(out)


def parse_cron(cron):
    f = cron.split()
    if len(f) != 5:
        raise ValueError(f"cron 要五欄：{cron!r}")
    fields = [_field(f[0], 0, 59), _field(f[1], 0, 23), _field(f[2], 1, 31), _field(f[3], 1, 12), _field(f[4], 0, 7)]
    if fields[4] is not None:
        fields[4] = sorted({0 if d == 7 else d for d in fields[4]})
    return fields


def cron_to_intervals(cron):
    fields = parse_cron(cron)
    combos = [{}]
    for key, vals in zip(CRON_KEYS, fields):
        if vals is None:
            continue
        combos = [dict(c, **{key: v}) for c in combos for v in vals]
    return combos


def next_fire(cron, now=None):
    mi, hr, dom, mon, dow = parse_cron(cron)
    t = (now or dt.datetime.now(TZ)).replace(second=0, microsecond=0) + dt.timedelta(minutes=1)
    for _ in range(60 * 24 * 400):
        wd = (t.weekday() + 1) % 7  # Python 週一=0 → cron 週日=0
        if ((mi is None or t.minute in mi) and (hr is None or t.hour in hr) and (mon is None or t.month in mon)
                and (dom is None or t.day in dom) and (dow is None or wd in dow)):
            return t
        t += dt.timedelta(minutes=1)
    return None


# ── Desktop 讓位守門 ────────────────────────────────────────────────────

def desktop_state(task_id):
    """'enabled' / 'disabled' / 'absent' / 'unreadable'。多份 json（多帳號目錄）任一 enabled 即算 enabled。"""
    files = glob.glob(DESKTOP_GLOB)
    if not files:
        return "unreadable"
    seen = []
    for fp in files:
        try:
            data = json.loads(Path(fp).read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return "unreadable"
        for t in data.get("scheduledTasks", []) if isinstance(data, dict) else []:
            if isinstance(t, dict) and t.get("id") == task_id:
                seen.append(bool(t.get("enabled")))
    if not seen:
        return "absent"
    return "enabled" if any(seen) else "disabled"


def should_run(task_id, hosts):
    entry = hosts["routines"].get(task_id)
    if not entry or entry.get("host") != "launchd":
        return False, "host-table-not-launchd"
    if not hosts.get("desktop_guard", True):
        return True, "guard-off"
    st = desktop_state(task_id)
    if st == "enabled":
        return False, "desktop-still-enabled"
    if st == "unreadable":
        return False, "desktop-state-unreadable"
    return True, f"desktop-{st}"


# ── 小工具 ──────────────────────────────────────────────────────────────

def now_iso():
    return dt.datetime.now(TZ).isoformat(timespec="seconds")


def to_utc_z(iso):
    if not iso:
        return None
    try:
        return dt.datetime.fromisoformat(iso).astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    except ValueError:
        return None


def write_json(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(tmp, path)


def read_json(path):
    try:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def strip_frontmatter(text):
    if text.startswith("---"):
        parts = text.split("\n---", 1)
        if len(parts) == 2:
            return parts[1].lstrip("-").lstrip("\n")
    return text


def find_claude():
    for c in (HOME / ".local/bin/claude", Path("/opt/homebrew/bin/claude"), Path("/usr/local/bin/claude")):
        if c.exists():
            return str(c)
    return shutil.which("claude")


def read_tokens(hosts):
    out = []
    for p in hosts["token_files"]:
        try:
            tok = Path(p).read_text(encoding="utf-8").strip()
        except OSError:
            continue
        if tok:
            out.append((p, tok))
    return out


def uid():
    return os.getuid()


def launchctl_loaded(label):
    r = subprocess.run(["launchctl", "print", f"gui/{uid()}/{label}"], capture_output=True, text=True)
    return r.returncode == 0


def pid_alive(pid):
    try:
        os.kill(pid, 0)
        return True
    except (OSError, ValueError):
        return False


def acquire_lock(task_id, stale_after_s):
    lock = STATE_DIR / f"{task_id}.lock"
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    for _ in range(2):
        try:
            lock.mkdir()
            (lock / "pid").write_text(str(os.getpid()))
            return lock
        except FileExistsError:
            try:
                pid = int((lock / "pid").read_text().strip())
            except (OSError, ValueError):
                pid = -1
            age = time.time() - lock.stat().st_mtime
            if pid_alive(pid) and age < stale_after_s:
                return None
            shutil.rmtree(lock, ignore_errors=True)  # 殘鎖：pid 不在或超齡
    return None


def prune_logs(log_dir):
    stamps = sorted({p.stem for p in log_dir.glob("*.json")} | {p.stem for p in log_dir.glob("*.err")})
    for s in stamps[:-KEEP_RUNS]:
        for ext in (".json", ".err"):
            try:
                (log_dir / f"{s}{ext}").unlink()
            except OSError:
                pass


def parse_claude_json(stdout_text):
    """--output-format json 的單一結果物件；容錯：取最後一個能 parse 的 JSON 物件。"""
    text = stdout_text.strip()
    for cand in [text] + text.splitlines()[::-1]:
        cand = cand.strip()
        if cand.startswith("{"):
            try:
                return json.loads(cand)
            except ValueError:
                continue
    return {}


# ── 行程防護 ─────────────────────────────────────────────────────────────

def guard_conf(task_id, hosts):
    g = (hosts["routines"].get(task_id) or {}).get("guard") or {}
    return {"profile": g.get("profile", "watch"), "commands": list(g.get("commands", [])), "note": g.get("note", ""),
            "task_id": task_id}


def _load_guard():
    import importlib.util
    spec = importlib.util.spec_from_file_location("routine_guard", GUARD)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def sandbox_available():
    """真的起一個最小沙盒。起不來（非 macOS、或已經在別的沙盒裡）就是不可用。"""
    try:
        r = subprocess.run(["/usr/bin/sandbox-exec", "-p", "(version 1)(allow default)", "/usr/bin/true"],
                           capture_output=True, timeout=20)
        return r.returncode == 0
    except (OSError, subprocess.SubprocessError):
        return False


def guard_selftest_ok():
    try:
        r = subprocess.run(["/usr/bin/python3", str(GUARD), "selftest"], capture_output=True, timeout=120)
        return r.returncode == 0
    except (OSError, subprocess.SubprocessError):
        return False


def guard_blocker(guard):
    """這一輪不能跑的理由；None＝可以跑。"""
    if guard["profile"] not in GUARD_PROFILES:
        return "guard: unknown profile"  # 打錯字不可以安靜變成沒防護
    if guard["profile"] != "sealed":
        return None
    if not guard_selftest_ok():
        return "guard: selftest failed"
    if not sandbox_available():
        return "guard: sandbox unavailable"
    return None


def write_guard_settings(guard):
    """寫一份 600 的暫存 settings，回傳路徑。sealed 寫不出來就往上丟，watch 由呼叫端決定。"""
    data = _load_guard().settings(guard["profile"], guard["commands"], REPO)
    d = HOME / ".taiwanmd" / "guard"
    d.mkdir(parents=True, exist_ok=True)
    os.chmod(d, 0o700)
    fd, path = tempfile.mkstemp(prefix="settings-", suffix=".json", dir=str(d))  # mkstemp 本來就是 600
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    return path


def guard_scan(task_id, session_id, since):
    """跑完之後掃一次。任何失敗都只記在結果裡，不可以讓這一輪的紀錄寫不出來。"""
    cmd = ["/usr/bin/python3", str(GUARD), "scan-run", task_id, "--since", since]
    if session_id:
        cmd += ["--session", str(session_id)]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
        out = json.loads(r.stdout)
        return {"critical": int(out["critical"]), "events": int(out["events"]), "errors": int(out["errors"])}
    except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError):
        return {"critical": 0, "events": 0, "errors": 1, "failed": True}


def append_run(rec):
    """每輪一行，給 guard-status 算花費。寫不進去只出聲，不影響這一輪。"""
    row = {k: rec.get(k) for k in ("id", "started_at", "ended_at", "duration_s", "status", "models_used", "total_cost_usd",
                                   "num_turns", "guard_profile")}
    try:
        STATE_DIR.mkdir(parents=True, exist_ok=True)
        with open(STATE_DIR / "runs.jsonl", "a", encoding="utf-8") as f:
            f.write(json.dumps(row, ensure_ascii=False) + "\n")
    except OSError as e:
        print(f"⚠️ runs.jsonl 寫不進去：{type(e).__name__}", file=sys.stderr)


# ── run ─────────────────────────────────────────────────────────────────

def _spawn(cmd, env, timeout_s, out_path, err_path):
    """跑子行程（自成 process group），逾時 TERM→15s→KILL。回傳 (returncode, timed_out)。"""
    with open(out_path, "wb") as out, open(err_path, "ab") as err:
        proc = subprocess.Popen(cmd, cwd=str(REPO), env=env, stdout=out, stderr=err,
                                stdin=subprocess.DEVNULL, start_new_session=True)

        def _forward(signum, _frame):
            try:
                os.killpg(proc.pid, signal.SIGTERM)
            except OSError:
                pass
        old = {s: signal.signal(s, _forward) for s in (signal.SIGTERM, signal.SIGINT, signal.SIGHUP)}
        try:
            try:
                return proc.wait(timeout=timeout_s), False
            except subprocess.TimeoutExpired:
                err.write(f"[runner] timeout after {timeout_s}s: SIGTERM\n".encode())
                err.flush()
                os.killpg(proc.pid, signal.SIGTERM)
                try:
                    proc.wait(timeout=15)
                except subprocess.TimeoutExpired:
                    os.killpg(proc.pid, signal.SIGKILL)
                    proc.wait()
                return 124, True
        finally:
            for s, h in old.items():
                signal.signal(s, h)


def run_claude(prompt, model, timeout_s, hosts, log_dir, stamp, extra_args=(), guard=None):
    """依 token_files 順序試；額度或權杖問題且還沒動手（num_turns<=1）才換下一把。

    guard 是 guard_conf() 的結果；None 或 off＝不帶 --settings（冒煙測試走這條）。
    """
    settings_path, guard_env = None, {}
    if guard and guard["profile"] != "off":
        guard_env = {"TAIWANMD_GUARD_PROFILE": guard["profile"], "TAIWANMD_ROUTINE_ID": guard["task_id"],
                     "TAIWANMD_GUARD_COMMANDS": json.dumps(guard["commands"], ensure_ascii=False)}
        try:
            settings_path = write_guard_settings(guard)
        except Exception as e:  # noqa: BLE001 — 只記類型
            if guard["profile"] == "sealed":
                return {"status": "blocked", "note": f"guard settings failed: {type(e).__name__}", "exit_code": 78}
            print(f"⚠️ 防護設定寫不出來（{type(e).__name__}），watch 照跑", file=sys.stderr)
            guard["profile_effective"] = "none"
        else:
            extra_args = ("--settings", settings_path, *extra_args)
    try:
        return _run_claude(prompt, model, timeout_s, hosts, log_dir, stamp, extra_args, guard_env)
    finally:
        if settings_path:
            try:
                os.unlink(settings_path)
            except OSError:
                pass


def _run_claude(prompt, model, timeout_s, hosts, log_dir, stamp, extra_args, guard_env):
    claude = find_claude()
    if not claude:
        return {"status": "blocked", "note": "claude CLI not found", "exit_code": 69}
    tokens = read_tokens(hosts)
    if not tokens:
        return {"status": "blocked", "note": "no routine token (run store-token)", "exit_code": 78}
    out_path = log_dir / f"{stamp}.json"
    err_path = log_dir / f"{stamp}.err"
    trail = []
    deadline = time.time() + timeout_s
    result = {}
    for i, (tpath, tok) in enumerate(tokens):
        env = {k: v for k, v in os.environ.items() if k not in ("ANTHROPIC_API_KEY", "CLAUDE_CODE_OAUTH_TOKEN")}
        env.update({"PATH": PATH_ENV, "LANG": "en_US.UTF-8", "GIT_TERMINAL_PROMPT": "0",
                    "CLAUDE_CODE_OAUTH_TOKEN": tok, "TAIWANMD_ROUTINE_HOST": "launchd"}, **guard_env)
        # sealed 不能用 bypassPermissions：那個模式會讓沙盒的網路白名單失效（guard.py SEALED_MODE）
        mode = "dontAsk" if guard_env.get("TAIWANMD_GUARD_PROFILE") == "sealed" else "bypassPermissions"
        cmd = [claude, "-p", prompt, "--model", model, "--permission-mode", mode,
               "--output-format", "json", *extra_args]
        left = max(60, int(deadline - time.time()))
        rc, timed_out = _spawn(cmd, env, left, out_path, err_path)
        out = parse_claude_json(out_path.read_text(encoding="utf-8", errors="replace"))
        is_error = bool(out.get("is_error")) or rc != 0
        # 有些權杖問題只寫在 api_error_code（2027-01-02：帳號停用回 403
        # oauth_not_allowed_for_organization，結語那句話不含任何權杖字眼，被記成一般 error、也不換下一把）
        text = " ".join((str(out.get("result", ""))[:2000], str(out.get("api_error_code") or ""),
                         err_path.read_text(encoding="utf-8", errors="replace")[-2000:]))
        if timed_out:
            status = "timeout"
        elif not is_error:
            status = "ok"
        elif LIMIT_RE.search(text):
            status = "limit"
        elif AUTH_RE.search(text):
            status = "auth"
        else:
            status = "error"
        trail.append(f"token{i + 1}:{status}")
        result = {
            "status": status,
            "exit_code": rc,
            "token_slot": i + 1,
            "token_file": os.path.basename(tpath),
            "session_id": out.get("session_id"),
            "num_turns": out.get("num_turns"),
            "result_subtype": out.get("subtype"),
            "models_used": sorted((out.get("modelUsage") or {}).keys()),
            "total_cost_usd": out.get("total_cost_usd"),
            "note": "" if status == "ok" else str(out.get("result", ""))[:300],
            # 結語的最後一段：當班照實寫下的「哪裡沒做完」住在這裡，宿主帳要留一份給讀得到的人
            "result_tail": str(out.get("result", ""))[-600:],
        }
        if status in ("limit", "auth") and (out.get("num_turns") or 0) <= 1 and i + 1 < len(tokens):
            continue
        break
    result["token_trail"] = " ".join(trail)
    return result


MEMORY_DIR_REL = "docs/semiont/memory"
MEMORY_NAME = re.compile(r"^(\d{4}-\d{2}-\d{2})-(\d{6})-(.+)\.md$")
MEMORY_SLACK_S = 600


def _git_lines(*args):
    try:
        r = subprocess.run(["git", *args], cwd=str(REPO), capture_output=True, text=True, timeout=60)
        return r.stdout.splitlines() if r.returncode == 0 else []
    except (OSError, subprocess.SubprocessError):
        return []


def _parse_iso(s):
    try:
        return dt.datetime.fromisoformat(str(s))
    except ValueError:
        return None


def _core(handle):
    return handle[len("twmd-"):] if handle.startswith("twmd-") else handle


def memory_check(task_id, started_at, ended_at, committed_names=None, disk_names=None, aliases=()):
    """這一輪有沒有留下自己的 memory 檔，而且進了 git。

    宿主的 `ok` 只代表 `claude -p` 正常結束（LESSONS host-ok-is-the-exit-code-not-the-outcome，
    vc=3）；做完事、推了 commit、沒寫 memory 的那一班兩邊都不亮燈（神經迴路
    routine-commit-without-memory-lights-no-lamp，vc=4）。判準零判斷：檔名 handle == 這條
    routine、檔名時間落在這一輪開始到結束（前後各放寬十分鐘）之間。
    回傳 state：ok（在 HEAD 或 origin/main）／uncommitted（只在磁碟上）／missing。
    """
    handle = ssot_id(task_id)
    t0, t1 = _parse_iso(started_at), _parse_iso(ended_at)
    if not (t0 and t1):
        return {"state": "unknown", "handle": handle, "files": []}
    lo, hi = t0 - dt.timedelta(seconds=MEMORY_SLACK_S), t1 + dt.timedelta(seconds=MEMORY_SLACK_S)
    if committed_names is None:
        committed_names = set()
        for ref in ("HEAD", "origin/main"):
            committed_names.update(os.path.basename(x) for x in
                                   _git_lines("ls-tree", "--name-only", ref, MEMORY_DIR_REL + "/"))
    if disk_names is None:
        disk_names = set()
        for d in [REPO / MEMORY_DIR_REL] + [Path(x) for x in glob.glob(str(REPO / ".worktrees" / "*" / MEMORY_DIR_REL))]:
            if d.is_dir():
                disk_names.update(f.name for f in d.glob("*.md"))

    # handle 會漂（REFLEXES #86）：12-14 起有班寫 feedback-triage／babel-nightly 少了 twmd- 前綴，
    # maintainer 改名前寫 twmd-maintainer-am。去前綴比對＋routine-hosts.json 的 memory_aliases 都算數，
    # 但只有逐字相同才算乾淨，其餘記 handle_drift 讓漂移本身被看見。
    accepted = {_core(handle)} | {_core(a) for a in aliases}

    def in_window(name):
        m = MEMORY_NAME.match(name)
        if not m or _core(m.group(3)) not in accepted:
            return False
        ts = dt.datetime.strptime(m.group(1) + m.group(2), "%Y-%m-%d%H%M%S").replace(tzinfo=TZ)
        return lo <= ts <= hi

    committed = sorted(n for n in committed_names if in_window(n))
    if committed:
        drift = [n for n in committed if MEMORY_NAME.match(n).group(3) != handle]
        return {"state": "ok", "handle": handle, "files": committed, "handle_drift": drift}
    on_disk = sorted(n for n in disk_names if in_window(n))
    if on_disk:
        return {"state": "uncommitted", "handle": handle, "files": on_disk}
    return {"state": "missing", "handle": handle, "files": []}


def expects_memory(task_id, hosts):
    return (hosts["routines"].get(task_id) or {}).get("expects_memory", True)


def memory_aliases(task_id, hosts):
    return tuple((hosts["routines"].get(task_id) or {}).get("memory_aliases", ()))


def cmd_run(task_id):
    if not SAFE_ID.match(task_id or ""):
        print("usage: routine_host.py run <taskId>", file=sys.stderr)
        return 64
    hosts = load_hosts()
    spec = routine_spec(task_id, hosts)
    log_dir = LOG_ROOT / task_id
    log_dir.mkdir(parents=True, exist_ok=True)
    record_path = STATE_DIR / f"{task_id}.json"
    base = {"id": task_id, "host": "launchd", "machine": os.uname().nodename, "model_requested": spec["model"],
            "timeout_s": spec["timeout_s"], "started_at": now_iso()}
    guard = guard_conf(task_id, hosts)
    base["guard_profile"] = guard["profile"]

    ok, reason = should_run(task_id, hosts)
    if not ok:
        # 讓位不覆寫最近一輪的紀錄，只記在 yield 欄位，免得把真正的 lastRunAt 洗掉
        prev = read_json(record_path) or {}
        prev.update({"id": task_id, "last_yield_at": base["started_at"], "last_yield_reason": reason})
        write_json(record_path, prev)
        print(f"{base['started_at']} [{task_id}] ⏭️ 讓位：{reason}")
        return 0
    if spec["paused"]:
        print(f"{base['started_at']} [{task_id}] ⏸️ ROUTINE.md 排程表標了暫停，不跑")
        return 0
    lock = acquire_lock(task_id, spec["timeout_s"] + 1800)
    if lock is None:
        print(f"{base['started_at']} [{task_id}] ⏭️ 上一輪還在跑，跳過")
        return 0
    try:
        stamp = dt.datetime.now(TZ).strftime("%Y-%m-%d_%H%M")
        if not spec["prompt"].exists():
            rec = dict(base, status="blocked", exit_code=66, note=f"prompt missing: {spec['prompt'].name}", ended_at=now_iso())
            write_json(record_path, rec)
            append_run(rec)
            return 66
        why = guard_blocker(guard)
        if why:
            rec = dict(base, status="blocked", exit_code=78, note=why, ended_at=now_iso())
            write_json(record_path, rec)
            append_run(rec)
            print(f"{rec['ended_at']} [{task_id}] ⛔ blocked：{why}")
            return 78
        prompt = strip_frontmatter(spec["prompt"].read_text(encoding="utf-8")).strip()
        if guard["note"]:
            prompt += "\n\n---\n\n## 宿主說明\n\n（由 routine-hosts.json 附上；跟上文衝突時以這段為準）\n\n" + guard["note"]
        write_json(record_path, dict(base, status="running", pid=os.getpid()))
        t0 = time.time()
        res = run_claude(prompt, spec["model"], spec["timeout_s"], hosts, log_dir, stamp, guard=guard)
        rec = dict(base, **res)
        rec.update({"ended_at": now_iso(), "duration_s": int(time.time() - t0),
                    "log_json": str(log_dir / f"{stamp}.json"), "log_err": str(log_dir / f"{stamp}.err")})
        if rec["status"] == "ok" and expects_memory(task_id, hosts):
            mc = memory_check(task_id, rec["started_at"], rec["ended_at"], aliases=memory_aliases(task_id, hosts))
            rec["memory_check"] = mc
            if mc["state"] in ("missing", "uncommitted"):
                # 結束碼是 0，但交接沒有落進 git：記 partial，讓 status／live-entries／runs.tsv 讀得到
                rec["status"] = "partial"
                rec["note"] = f"memory {mc['state']}（handle {mc['handle']}）"
        if guard.get("profile_effective"):
            rec["guard_profile"] = guard["profile_effective"]
        if guard["profile"] != "off" and rec["status"] != "blocked":
            rec["guard_scan"] = guard_scan(task_id, rec.get("session_id"), base["started_at"])
            if rec["guard_scan"]["critical"]:
                rec["status_before_trip"] = rec["status"]
                rec["status"] = "tripped"
                rec["note"] = f"guard: {rec['guard_scan']['critical']} critical（看 guard-status）"
        write_json(record_path, rec)
        append_run(rec)
        prune_logs(log_dir)
        with open(LOG_ROOT / "runs.tsv", "a", encoding="utf-8") as f:
            f.write("\t".join(str(x) for x in (rec["ended_at"], task_id, rec["status"], rec.get("exit_code"),
                                                 ",".join(rec.get("models_used") or []), rec.get("duration_s"),
                                                 rec.get("token_trail", ""))) + "\n")
        print(f"{rec['ended_at']} [{task_id}] {rec['status']} exit={rec.get('exit_code')} "
              f"model={','.join(rec.get('models_used') or []) or '?'} {rec['duration_s']}s")
        return 0 if rec["status"] in ("ok", "partial") else (rec.get("exit_code") or 1)
    finally:
        shutil.rmtree(lock, ignore_errors=True)


# ── plist ───────────────────────────────────────────────────────────────

def plist_dict(spec, run_at_load=False, args=None):
    log_dir = LOG_ROOT / spec["id"]
    d = {
        "Label": spec["label"],
        "ProgramArguments": ["/usr/bin/python3", str(SCRIPT)] + (args or ["run", spec["id"]]),
        "EnvironmentVariables": {"PATH": PATH_ENV, "LANG": "en_US.UTF-8"},
        "WorkingDirectory": str(REPO),
        "StandardOutPath": str(log_dir / "launchd.out"),
        "StandardErrorPath": str(log_dir / "launchd.err"),
        "ProcessType": "Background",
    }
    if run_at_load:
        d["RunAtLoad"] = True
    else:
        d["StartCalendarInterval"] = cron_to_intervals(spec["cron"])
    return d


def _write_plist(path, d):
    import plistlib
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "wb") as f:
        plistlib.dump(d, f)


def _bootstrap(label, path):
    if launchctl_loaded(label):
        subprocess.run(["launchctl", "bootout", f"gui/{uid()}/{label}"], capture_output=True)
        time.sleep(1)
    r = subprocess.run(["launchctl", "bootstrap", f"gui/{uid()}", str(path)], capture_output=True, text=True)
    return r.returncode, (r.stderr or r.stdout).strip()


def cmd_plan():
    hosts = load_hosts()
    ssot = parse_ssot()
    for tid in launchd_ids(hosts):
        s = routine_spec(tid, hosts, ssot)
        nxt = next_fire(s["cron"])
        print(f"{tid:42} cron={s['cron']:14} model={s['model']:7} timeout={s['timeout_s']}s "
              f"next={nxt:%m-%d %H:%M} desktop={desktop_state(tid)} intervals={cron_to_intervals(s['cron'])}"
              f"{'  ⏸️ paused' if s['paused'] else ''}")
    return 0


def cmd_install(dry_run=False):
    hosts = load_hosts()
    ssot = parse_ssot()
    rc_all = 0
    for tid in launchd_ids(hosts):
        s = routine_spec(tid, hosts, ssot)
        if not s["prompt"].exists():
            print(f"❌ {tid}: prompt 不存在 {s['prompt']}")
            rc_all = 1
            continue
        path = AGENTS_DIR / f"{s['label']}.plist"
        (LOG_ROOT / tid).mkdir(parents=True, exist_ok=True)
        if dry_run:
            print(f"(dry-run) {path}  cron={s['cron']} model={s['model']}")
            continue
        _write_plist(path, plist_dict(s))
        rc, msg = _bootstrap(s["label"], path)
        print(f"{'✅' if rc == 0 else '❌'} {s['label']} {'loaded' if rc == 0 else msg}")
        rc_all = rc_all or rc
    return rc_all


def cmd_uninstall(task_id):
    hosts = load_hosts()
    label = hosts["label_prefix"] + task_id
    subprocess.run(["launchctl", "bootout", f"gui/{uid()}/{label}"], capture_output=True)
    path = AGENTS_DIR / f"{label}.plist"
    if path.exists():
        path.unlink()
    print(f"🗑️ {label} 已卸下（Desktop 那條要另外改回 enabled，見 ROUTINE.md 註 ²⁹）")
    return 0


# ── status / ready / live-entries ───────────────────────────────────────

def smoke_ok():
    rec = read_json(STATE_DIR / f"_{SMOKE_ID}.json") or {}
    if rec.get("status") != "ok" or not rec.get("ended_at"):
        return False, rec
    age = dt.datetime.now(TZ) - dt.datetime.fromisoformat(rec["ended_at"])
    return age.days < SMOKE_MAX_AGE_DAYS, rec


def readiness(task_id, hosts):
    reasons = []
    if hosts["routines"].get(task_id, {}).get("host") != "launchd":
        reasons.append("host-table-not-launchd")
    if not launchctl_loaded(hosts["label_prefix"] + task_id):
        reasons.append("plist-not-loaded")
    if not read_tokens(hosts):
        reasons.append("no-token")
    ok, _ = smoke_ok()
    if not ok:
        reasons.append("smoke-not-ok-within-14d")
    return reasons


def cmd_ready(task_id):
    reasons = readiness(task_id, load_hosts())
    print("ready" if not reasons else "not-ready: " + ", ".join(reasons))
    return 0 if not reasons else 1


def status_rows():
    hosts = load_hosts()
    ssot = parse_ssot()
    rows = []
    for tid in launchd_ids(hosts):
        s = routine_spec(tid, hosts, ssot)
        rec = read_json(STATE_DIR / f"{tid}.json") or {}
        rows.append({
            "taskId": tid, "label": s["label"], "cron": s["cron"], "model": s["model"],
            "loaded": launchctl_loaded(s["label"]), "desktop": desktop_state(tid),
            "ready": not readiness(tid, hosts), "last": {k: rec.get(k) for k in
                ("status", "started_at", "ended_at", "duration_s", "models_used", "exit_code",
                 "last_yield_at", "last_yield_reason")},
        })
    return rows


def cmd_status(as_json=False):
    rows = status_rows()
    ok, smoke = smoke_ok()
    if as_json:
        print(json.dumps({"smoke": smoke, "smoke_ok": ok, "routines": rows}, ensure_ascii=False, indent=2))
        return 0
    print(f"冒煙測試：{'✅' if ok else '❌'} {smoke.get('ended_at', '從沒跑過')} {smoke.get('models_used', '')}")
    for r in rows:
        last = r["last"]
        owner = "launchd" if r["desktop"] in ("disabled", "absent") and r["loaded"] else "desktop"
        print(f"{'🟢' if r['loaded'] else '⚪'} {r['taskId']:42} 現在由 {owner:7} 跑  desktop={r['desktop']:9} "
              f"ready={'Y' if r['ready'] else 'N'}  最近：{last.get('status') or '—'} {last.get('ended_at') or ''} "
              f"{','.join(last.get('models_used') or [])}")
    return 0


def cmd_audit(days=14):
    """回放 runs.tsv，對每一輪跑 memory_check。2026-12-20 self-evolve 加：上線前先用歷史驗這把尺。"""
    tsv = LOG_ROOT / "runs.tsv"
    if not tsv.exists():
        print(f"沒有 {tsv}（這台機器沒跑過 launchd routine）")
        return 0
    hosts = load_hosts()
    committed = set()
    for ref in ("HEAD", "origin/main"):
        committed.update(os.path.basename(x) for x in _git_lines("ls-tree", "--name-only", ref, MEMORY_DIR_REL + "/"))
    disk = set()
    for d in [REPO / MEMORY_DIR_REL] + [Path(x) for x in glob.glob(str(REPO / ".worktrees" / "*" / MEMORY_DIR_REL))]:
        if d.is_dir():
            disk.update(f.name for f in d.glob("*.md"))
    cutoff = dt.datetime.now(TZ) - dt.timedelta(days=days)
    counts = {}
    for line in tsv.read_text(encoding="utf-8").splitlines():
        cols = line.split("\t")
        if len(cols) < 6:
            continue
        ended, tid, status, dur = cols[0], cols[1], cols[2], cols[5]
        t1 = _parse_iso(ended)
        if not t1 or t1 < cutoff or not expects_memory(tid, hosts):
            continue
        try:
            t0 = t1 - dt.timedelta(seconds=int(float(dur)))
        except ValueError:
            continue
        if status != "ok":
            # 線上檢查只在宿主記 ok 時跑；額度／權杖失敗那幾輪本來就沒做事，不算交接缺口
            print(f"·  {ended[:16]} {tid:42} host={status:8} （非 ok，不判）")
            continue
        mc = memory_check(tid, t0.isoformat(), ended, committed, disk, memory_aliases(tid, hosts))
        counts[mc["state"]] = counts.get(mc["state"], 0) + 1
        mark = {"ok": "✅", "uncommitted": "🟡", "missing": "🔴"}.get(mc["state"], "❔")
        drift = f"  ⚠️ handle 漂移：{' '.join(mc['handle_drift'])}" if mc.get("handle_drift") else ""
        print(f"{mark} {ended[:16]} {tid:42} host={status:8} memory={mc['state']:11} {' '.join(mc['files'])}{drift}")
    print("合計：" + "、".join(f"{k} {v}" for k, v in sorted(counts.items())) if counts else "窗口內沒有紀錄")
    return 0


def live_entries():
    """給 routine-live-normalize.py：launchd 接手的條目以 launchd 狀態取代 Desktop 那筆。

    Desktop 仍 enabled 的條目（還沒切換或已回滾）不回傳，live dump 照舊用 Desktop 那筆。
    """
    out = []
    hosts = load_hosts()
    ssot = parse_ssot()
    for tid in launchd_ids(hosts):
        s = routine_spec(tid, hosts, ssot)
        if desktop_state(tid) == "enabled":
            continue
        rec = read_json(STATE_DIR / f"{tid}.json") or {}
        nxt = next_fire(s["cron"])
        loaded = launchctl_loaded(s["label"])
        out.append({
            "taskId": tid,
            "description": f"[launchd] {s['title']}",
            "cronExpression": s["cron"],
            "enabled": loaded,
            "lastRunAt": to_utc_z(rec.get("started_at")),
            "nextRunAt": to_utc_z(nxt.isoformat()) if (nxt and loaded) else None,
            "host": "launchd",
            "lastStatus": rec.get("status"),
            "lastModels": rec.get("models_used"),
        })
    return out


# ── smoke / token ───────────────────────────────────────────────────────

def cmd_smoke_run():
    """launchd 叫的冒煙測試本體：Haiku 回一句話＋gh 認證可讀。不碰 repo 內容、不 commit。"""
    hosts = load_hosts()
    log_dir = LOG_ROOT / f"_{SMOKE_ID}"
    log_dir.mkdir(parents=True, exist_ok=True)
    stamp = dt.datetime.now(TZ).strftime("%Y-%m-%d_%H%M%S")
    t0 = time.time()
    res = run_claude("Reply with exactly: SMOKE-OK", "haiku", 180, hosts, log_dir, stamp, ("--max-turns", "1"))
    out = parse_claude_json((log_dir / f"{stamp}.json").read_text(encoding="utf-8", errors="replace")) \
        if (log_dir / f"{stamp}.json").exists() else {}
    said = "SMOKE-OK" in str(out.get("result", ""))
    gh = subprocess.run(["gh", "auth", "status"], capture_output=True, text=True,
                        env=dict(os.environ, PATH=PATH_ENV, GIT_TERMINAL_PROMPT="0"))
    rec = dict(res, id=f"_{SMOKE_ID}", started_at=dt.datetime.fromtimestamp(t0, TZ).isoformat(timespec="seconds"),
               ended_at=now_iso(), duration_s=int(time.time() - t0), said_smoke_ok=said, gh_auth_ok=gh.returncode == 0,
               context="launchd" if os.getppid() == 1 else "interactive")
    if res.get("status") == "ok" and not (said and gh.returncode == 0):
        rec["status"] = "error"
    write_json(STATE_DIR / f"_{SMOKE_ID}.json", rec)
    return 0 if rec["status"] == "ok" else 1


def cmd_smoke():
    """把 smoke-run 掛成一次性 launchd job（RunAtLoad），等結果，再卸下。測的是 launchd 環境，不是 SSH 環境。"""
    hosts = load_hosts()
    label = hosts["label_prefix"] + SMOKE_ID
    spec = {"id": f"_{SMOKE_ID}", "label": label, "cron": "0 0 * * *"}
    path = AGENTS_DIR / f"{label}.plist"
    (LOG_ROOT / f"_{SMOKE_ID}").mkdir(parents=True, exist_ok=True)
    before = (read_json(STATE_DIR / f"_{SMOKE_ID}.json") or {}).get("ended_at")
    _write_plist(path, plist_dict(spec, run_at_load=True, args=["smoke-run"]))
    rc, msg = _bootstrap(label, path)
    if rc != 0:
        print(f"❌ bootstrap 失敗：{msg}")
        return 1
    rec = None
    for _ in range(90):
        time.sleep(2)
        rec = read_json(STATE_DIR / f"_{SMOKE_ID}.json") or {}
        if rec.get("ended_at") and rec.get("ended_at") != before:
            break
    subprocess.run(["launchctl", "bootout", f"gui/{uid()}/{label}"], capture_output=True)
    path.unlink()
    if not rec or rec.get("ended_at") == before:
        print("❌ 180 秒內沒有拿到冒煙測試紀錄（看 ~/Library/Logs/taiwanmd-routines/_smoke/launchd.err）")
        return 1
    print(json.dumps({k: rec.get(k) for k in ("status", "context", "models_used", "said_smoke_ok", "gh_auth_ok",
                                              "duration_s", "token_trail", "note")}, ensure_ascii=False))
    return 0 if rec.get("status") == "ok" else 1


def cmd_store_token():
    hosts = load_hosts()
    dest = Path(hosts["token_files"][0])
    print("貼上 `claude setup-token` 印出的權杖（輸入不會顯示），按 Enter：", file=sys.stderr)
    tok = re.sub(r"\s+", "", getpass.getpass(prompt=""))
    if not tok.startswith("sk-ant-") or len(tok) < 80:
        print(f"❌ 看起來不是完整權杖（長度 {len(tok)}，要以 sk-ant- 開頭、至少 80 字元）。終端機換行可能截斷了它，"
              "把視窗拉寬後重新複製。沒有寫入任何東西。", file=sys.stderr)
        return 1
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(".tmp")
    fd = os.open(str(tmp), os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        f.write(tok + "\n")
    os.replace(tmp, dest)
    os.chmod(dest, 0o600)
    print(f"✅ 已存到 {dest}（600，長度 {len(tok)}）。下一步：routine_host.py smoke", file=sys.stderr)
    return 0


def main(argv):
    if not argv:
        print(__doc__)
        return 64
    cmd, rest = argv[0], argv[1:]
    if cmd == "run" and len(rest) == 1:
        return cmd_run(rest[0])
    if cmd == "plan":
        return cmd_plan()
    if cmd == "install":
        return cmd_install(dry_run="--dry-run" in rest)
    if cmd == "uninstall" and len(rest) == 1:
        return cmd_uninstall(rest[0])
    if cmd == "status":
        return cmd_status(as_json="--json" in rest)
    if cmd == "ready" and len(rest) == 1:
        return cmd_ready(rest[0])
    if cmd == "audit":
        days = int(rest[rest.index("--days") + 1]) if "--days" in rest else 14
        return cmd_audit(days)
    if cmd == "live-entries":
        print(json.dumps(live_entries(), ensure_ascii=False, indent=2))
        return 0
    if cmd == "smoke":
        return cmd_smoke()
    if cmd == "smoke-run":
        return cmd_smoke_run()
    if cmd == "guard-status":
        return subprocess.run(["/usr/bin/python3", str(GUARD), "status", "--json"]).returncode
    if cmd == "store-token":
        return cmd_store_token()
    print(__doc__)
    return 64


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
