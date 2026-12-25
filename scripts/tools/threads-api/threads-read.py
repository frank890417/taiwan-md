#!/usr/bin/env python3
"""threads-read.py — Threads 官方 API 唯讀（孢子收成用）

只讀：整支腳本只發 GET，沒有任何發文、回覆、隱藏、刪除的呼叫。
harvest 預設只「印出」spore-db add-metrics 指令；加 --write --batch <敘事檔名> 才寫進 spore-metrics.json。
權杖住 macOS 鑰匙圈（service=taiwanmd-threads-readonly, account=taiwandotmd）；營運機與 Linux 放檔案
~/.config/taiwan-md/credentials/taiwanmd-threads-readonly.token（權限 600），有檔案就先用檔案。
不進 git、不印在畫面上、不放在指令參數裡。

用法：
  python3 scripts/tools/threads-api/threads-read.py setup           # 隱藏輸入短期權杖＋App 密鑰 → 換長期 → 存鑰匙圈
  python3 scripts/tools/threads-api/threads-read.py setup --long-lived   # 已經有長期權杖，直接存
  python3 scripts/tools/threads-api/threads-read.py whoami          # 確認權杖是誰、還剩幾天
  python3 scripts/tools/threads-api/threads-read.py refresh         # 長期權杖換新（60 天內要換一次）
  python3 scripts/tools/threads-api/threads-read.py harvest --spore 177
  python3 scripts/tools/threads-api/threads-read.py harvest --recent 6 --show-replies
  python3 scripts/tools/threads-api/threads-read.py harvest --within-days 30 --write --batch batch-2026-12-23-3-spores
  python3 scripts/tools/threads-api/threads-read.py replies --since 2026-12-15   # 全帳號新留言（含舊貼文、巢狀）
  python3 scripts/tools/threads-api/threads-read.py harvest --spore 177 --json --out /tmp/x.json

離線測試：THREADS_READ_FIXTURE=fixture.json 時不碰網路也不碰鑰匙圈，
fixture 是 {"/me/threads": {...}, "/<id>/insights": {...}, "/<id>/conversation": {...}}，
翻頁用 "<path>?after=<cursor>" 當 key。

建 App 與授權步驟：scripts/tools/threads-api/README.md
調查報告：reports/spore-distribution-research-2026-12-04.md §七 步驟 1
"""

import argparse
import getpass
import http.client
import json
import os
import re
import shlex
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
LOG_PATH = REPO / "docs/factory/spore-log.json"

TPE = timezone(timedelta(hours=8))
API_BASE = os.environ.get("THREADS_API_BASE", "https://graph.threads.com").rstrip("/")
API_VERSION = "v1.0"
KEYCHAIN_SERVICE = os.environ.get("THREADS_KEYCHAIN_SERVICE", "taiwanmd-threads-readonly")  # 環境變數只給測試用
KEYCHAIN_LABEL = "Taiwan.md Threads 唯讀權杖"  # threads-post.py 會換成發文權杖的 service 與 label
KEYCHAIN_ACCOUNT = "taiwandotmd"
CREDS_DIR = Path(os.environ.get("TWMD_CREDS_DIR", Path.home() / ".config/taiwan-md/credentials"))
OUR_USERNAME = "taiwandotmd"
INSIGHT_METRICS = ("views", "likes", "replies", "reposts", "quotes", "shares")
FIXTURE = os.environ.get("THREADS_READ_FIXTURE")

README_HINT = "建 App 與存權杖的步驟：scripts/tools/threads-api/README.md"


class ApiError(Exception):
    def __init__(self, message, code=None, subcode=None):
        super().__init__(message)
        self.code = code
        self.subcode = subcode


# ────────────────── 權杖檔（營運機、Linux）與鑰匙圈 ──────────────────

def token_file():
    """第一行是權杖，第二行（可有可無）是「# stored=…; expires=…」。threads-post.py 會換 service 名稱。"""
    return CREDS_DIR / f"{KEYCHAIN_SERVICE}.token"


def token_file_lines():
    f = token_file()
    if not f.is_file():
        return []
    if f.stat().st_mode & 0o077:
        raise SystemExit(f"❌ {f} 別的帳號也讀得到，先跑 chmod 600 再試。")
    return f.read_text(encoding="utf-8").split("\n")


def keychain_read():
    lines = token_file_lines()
    if lines:
        return lines[0].strip() or None
    if sys.platform != "darwin":
        return None
    r = subprocess.run(
        ["security", "find-generic-password", "-s", KEYCHAIN_SERVICE,
         "-a", KEYCHAIN_ACCOUNT, "-w"],
        capture_output=True, text=True)
    if r.returncode != 0:
        return None
    return r.stdout.strip() or None


def keychain_comment():
    lines = token_file_lines()
    if lines:
        return lines[1].lstrip("# ").strip() if len(lines) > 1 else ""
    if sys.platform != "darwin":
        return ""
    r = subprocess.run(
        ["security", "find-generic-password", "-s", KEYCHAIN_SERVICE,
         "-a", KEYCHAIN_ACCOUNT],
        capture_output=True, text=True)
    m = re.search(r'"icmt"<blob>="([^"]*)"', r.stdout or "")
    return m.group(1) if m else ""


def keychain_write(token, comment):
    """經 stdin 交給 `security -i`，權杖不會出現在任何行程的指令參數裡。"""
    if not re.fullmatch(r"[A-Za-z0-9_\-.|]+", token):
        raise SystemExit("❌ 權杖含非預期字元，不存。請重新複製一次（不要帶空白或引號）。")
    safe_comment = re.sub(r'[^0-9A-Za-z=;:\- ]', "", comment)
    f = token_file()
    if f.is_file() or sys.platform != "darwin":  # 先寫暫存檔再換上去，中途斷掉不會弄丟舊權杖
        f.parent.mkdir(parents=True, exist_ok=True)
        tmp = f.with_suffix(".tmp")
        fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
        with os.fdopen(fd, "w", encoding="utf-8") as h:
            h.write(f"{token}\n# {safe_comment}\n")
        os.replace(tmp, f)
        return
    line = (f'add-generic-password -U -s "{KEYCHAIN_SERVICE}" -a "{KEYCHAIN_ACCOUNT}" '
            f'-l "{KEYCHAIN_LABEL}" -j "{safe_comment}" -w "{token}"\n')
    r = subprocess.run(["security", "-i"], input=line, capture_output=True, text=True)
    if r.returncode != 0 or keychain_read() != token:
        raise SystemExit("❌ 寫入鑰匙圈失敗（鑰匙圈可能鎖著）。" + README_HINT)


def get_token():
    if FIXTURE:
        return "FIXTURE"
    tok = keychain_read()
    if not tok:
        raise SystemExit(
            f"❌ 找不到「{KEYCHAIN_LABEL}」：{token_file()} 和鑰匙圈（service={KEYCHAIN_SERVICE}）都沒有。\n"
            f"   先跑 setup，或照 README 用 security 指令存。{README_HINT}")
    return tok


# ────────────────── HTTP（只有 GET） ──────────────────

def _scrub(text, token):
    if token and token != "FIXTURE":
        text = text.replace(token, "‹token›")
    return re.sub(r"(access_token|client_secret)=[^&\s\"]+", r"\1=‹hidden›", text)


def api_get(path, params=None, token=None, versioned=True):
    params = dict(params or {})
    if FIXTURE:
        data = json.loads(Path(FIXTURE).read_text(encoding="utf-8"))
        key = path + (f"?after={params['after']}" if params.get("after") else "")
        if key not in data:
            raise ApiError(f"fixture 沒有 {key}")
        resp = data[key]
        if isinstance(resp, dict) and "error" in resp:
            err = resp["error"]
            raise ApiError(err.get("message", "error"), err.get("code"), err.get("error_subcode"))
        return resp
    if token:
        params["access_token"] = token
    prefix = f"/{API_VERSION}" if versioned else ""
    url = f"{API_BASE}{prefix}{path}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, method="GET", headers={"User-Agent": "taiwanmd-threads-read/0.1"})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        try:
            err = json.loads(body).get("error", {})
            raise ApiError(_scrub(err.get("message", body[:200]), token),
                           err.get("code"), err.get("error_subcode")) from None
        except ValueError:
            raise ApiError(_scrub(f"HTTP {e.code}: {body[:200]}", token)) from None
    except urllib.error.URLError as e:
        raise ApiError(_scrub(f"連線失敗：{e.reason}", token)) from None
    except (OSError, http.client.HTTPException) as e:
        # 讀到一半逾時或斷線丟的是 TimeoutError／IncompleteRead，不會包成 URLError；
        # 不接住的話，一則貼文逾時會讓整個 replies 掃描中斷（2026-12-25 收成班實例）
        raise ApiError(_scrub(f"連線中斷：{type(e).__name__} {e}", token)) from None


def api_pages(path, params, token, max_pages=30):
    """跟著 paging.cursors.after 翻頁，逐頁 yield data。回空頁或游標不再前進就停。"""
    after = None
    fixture_keys = set(json.loads(Path(FIXTURE).read_text(encoding="utf-8"))) if FIXTURE else None
    for _ in range(max_pages):
        p = dict(params)
        if after:
            if fixture_keys is not None and f"{path}?after={after}" not in fixture_keys:
                return
            p["after"] = after
        resp = api_get(path, p, token)
        rows = resp.get("data", [])
        if rows:
            yield rows
        nxt = ((resp.get("paging") or {}).get("cursors") or {}).get("after")
        if not rows or not nxt or nxt == after:
            return
        after = nxt


def token_hint(err):
    if err.code == 190:
        return "（權杖失效或過期：跑 refresh；過期太久就重跑 setup）"
    if err.code in (10, 200):
        return "（權限不夠：檢查 App 有沒有 threads_read_replies／threads_manage_insights，授權時有沒有勾）"
    return ""


# ────────────────── setup / whoami / refresh ──────────────────

def _expiry_comment(expires_in):
    now = datetime.now(TPE)
    exp = now + timedelta(seconds=int(expires_in or 0))
    return f"stored={now:%Y-%m-%d %H:%M}; expires={exp:%Y-%m-%d}"


def cmd_setup(args):
    if FIXTURE:
        raise SystemExit("fixture 模式不做 setup")
    if not sys.stdin.isatty():
        raise SystemExit("❌ setup 要在自己的終端機互動執行（輸入權杖時才不會顯示在畫面上）")
    print(f"{KEYCHAIN_LABEL}設定（輸入時畫面不會顯示字元，存到 service={KEYCHAIN_SERVICE}）")
    if args.long_lived:
        long_tok = getpass.getpass("貼上長期權杖：").strip()
        try:
            me = api_get("/me", {"fields": "id,username"}, long_tok)
        except ApiError as e:
            raise SystemExit(f"❌ 這個權杖讀不到 /me：{e} {token_hint(e)}")
        keychain_write(long_tok, f"stored={datetime.now(TPE):%Y-%m-%d %H:%M}; expires=unknown")
    else:
        short_tok = getpass.getpass("貼上 Graph API Explorer 產生的短期權杖：").strip()
        secret = getpass.getpass("貼上 App 的 Threads App 密鑰（App secret）：").strip()
        try:
            resp = api_get("/access_token", {"grant_type": "th_exchange_token",
                                             "client_secret": secret,
                                             "access_token": short_tok},
                           token=None, versioned=False)
        except ApiError as e:
            raise SystemExit(f"❌ 換長期權杖失敗：{_scrub(str(e), short_tok).replace(secret, '‹secret›')}")
        long_tok = resp.get("access_token")
        if not long_tok:
            raise SystemExit("❌ 換長期權杖的回應裡沒有權杖")
        try:
            me = api_get("/me", {"fields": "id,username"}, long_tok)
        except ApiError as e:
            raise SystemExit(f"❌ 換到的長期權杖讀不到 /me：{e} {token_hint(e)}")
        keychain_write(long_tok, _expiry_comment(resp.get("expires_in")))
        del secret, short_tok
    print(f"✓ 權杖已存好：@{me.get('username')}（{keychain_comment()}）")
    if me.get("username") != OUR_USERNAME:
        print(f"⚠️ 這個權杖是 @{me.get('username')}，不是 @{OUR_USERNAME}。確認一下是不是用對帳號授權。")
    return 0


def cmd_whoami(args):
    tok = get_token()
    try:
        me = api_get("/me", {"fields": "id,username,name"}, tok)
    except ApiError as e:
        print(f"❌ {e} {token_hint(e)}", file=sys.stderr)
        return 1
    print(f"@{me.get('username')} id={me.get('id')} name={me.get('name')}")
    c = keychain_comment() if not FIXTURE else ""
    if c:
        print(f"權杖紀錄：{c}")
        m = re.search(r"expires=(\d{4}-\d{2}-\d{2})", c)
        if m:
            left = (datetime.strptime(m.group(1), "%Y-%m-%d").date() - datetime.now(TPE).date()).days
            print(f"權杖還剩約 {left} 天" + ("（建議跑 refresh）" if left < 20 else ""))
    return 0


def cmd_refresh(args):
    tok = get_token()
    if FIXTURE:
        raise SystemExit("fixture 模式不做 refresh")
    try:
        resp = api_get("/refresh_access_token",
                       {"grant_type": "th_refresh_token", "access_token": tok},
                       token=None, versioned=False)
    except ApiError as e:
        msg = _scrub(str(e), tok)
        print(f"❌ 換新失敗：{msg}", file=sys.stderr)
        print("   權杖過期了就重跑 setup。（Meta 文件寫要存在滿 24 小時才能換，2026-12-04 實測未滿也成功）", file=sys.stderr)
        return 1
    new_tok = resp.get("access_token")
    if not new_tok:
        print("❌ 換新回應裡沒有權杖", file=sys.stderr)
        return 1
    keychain_write(new_tok, _expiry_comment(resp.get("expires_in")))
    print(f"✓ 權杖已換新並存回（{keychain_comment()}）")
    return 0


# ────────────────── harvest ──────────────────

def load_threads_spores():
    data = json.loads(LOG_PATH.read_text(encoding="utf-8"))
    out = []
    for s in data["spores"]:
        if s.get("platform") != "threads" or not s.get("url"):
            continue
        m = re.search(r"/post/([A-Za-z0-9_\-]+)", s["url"])
        if m:
            out.append({**s, "shortcode": m.group(1)})
    return out


def pick_spores(args):
    spores = load_threads_spores()
    by_id = {s["id"]: s for s in spores}
    picked = []
    for sid in args.spore or []:
        if sid not in by_id:
            raise SystemExit(f"❌ spore #{sid} 不是有網址的 Threads 孢子（spore-log.json）")
        picked.append(by_id[sid])
    if args.recent:
        for s in sorted(spores, key=lambda s: s["id"])[-args.recent:]:
            if s not in picked:
                picked.append(s)
    if args.within_days is not None:
        floor = (datetime.now(TPE).date() - timedelta(days=args.within_days)).isoformat()
        picked.extend(s for s in spores if s["date"] >= floor and s not in picked)
        if not picked:
            return []  # 這段期間沒有發 Threads，不是錯誤
    if not picked:
        raise SystemExit("❌ 給 --spore N、--recent K 或 --within-days D")
    return sorted(picked, key=lambda s: s["id"])


def map_media_ids(spores, token):
    """翻 /me/threads，用 shortcode 對回 media id。翻到比最舊孢子再早兩天就停。"""
    want = {s["shortcode"] for s in spores}
    oldest = min(datetime.strptime(s["date"], "%Y-%m-%d") for s in spores) - timedelta(days=2)
    found = {}
    for rows in api_pages("/me/threads", {"fields": "id,shortcode,permalink,timestamp",
                                          "limit": 100}, token):
        for r in rows:
            code = r.get("shortcode")
            if not code:  # 沒給 shortcode 時從 permalink 的 /post/<code> 取
                m = re.search(r"/post/([A-Za-z0-9_\-]+)", r.get("permalink") or "")
                code = m.group(1) if m else None
            if code in want:
                found[code] = r
        if want <= set(found):
            break
        ts = [r.get("timestamp", "") for r in rows if r.get("timestamp")]
        if ts and datetime.strptime(min(ts)[:10], "%Y-%m-%d") < oldest:
            break
    return found


def read_insights(media_id, token):
    """一次要全部指標；某個指標不支援時退回逐一要。"""
    def parse(resp):
        out = {}
        for d in resp.get("data", []):
            v = None
            if d.get("values"):
                v = d["values"][0].get("value")
            elif isinstance(d.get("total_value"), dict):
                v = d["total_value"].get("value")
            out[d.get("name")] = v
        return out
    try:
        return parse(api_get(f"/{media_id}/insights",
                             {"metric": ",".join(INSIGHT_METRICS)}, token)), []
    except ApiError as e:
        if e.code == 190:
            raise
        out, errs = {}, []
        for m in INSIGHT_METRICS:
            try:
                out.update(parse(api_get(f"/{media_id}/insights", {"metric": m}, token)))
            except ApiError as e2:
                if e2.code == 190:
                    raise
                out[m] = None
                errs.append(f"{m}: {e2}")
        return out, errs


def read_conversation(media_id, token):
    fields = "id,text,timestamp,username,permalink,has_replies,is_reply,replied_to,root_post,hide_status"
    rows = []
    for page in api_pages(f"/{media_id}/conversation",
                          {"fields": fields, "reverse": "false"}, token):
        rows.extend(page)
    parent = {r["id"]: (r.get("replied_to") or {}).get("id") for r in rows}

    def depth(rid):
        d, cur, seen = 0, rid, set()
        while cur and cur != media_id and cur not in seen:
            seen.add(cur)
            d += 1
            cur = parent.get(cur)
        return d if cur == media_id else None  # None = 上層不在清單裡

    for r in rows:
        r["_depth"] = depth(r["id"])
    # 排成樹狀：每則回覆接在它回的那則底下，同層照時間；上層不明的放最後
    kids = {}
    for r in rows:
        kids.setdefault(parent.get(r["id"]), []).append(r)
    for v in kids.values():
        v.sort(key=lambda r: r.get("timestamp") or "")
    ordered, seen = [], set()

    def walk(pid):
        for r in kids.get(pid, []):
            if r["id"] not in seen:
                seen.add(r["id"])
                ordered.append(r)
                walk(r["id"])
    walk(media_id)
    ordered.extend(r for r in rows if r["id"] not in seen)
    return ordered


def summarize_conversation(rows):
    depths = [r["_depth"] for r in rows]
    return {
        "total": len(rows),
        "top_level": sum(1 for d in depths if d == 1),
        "nested": sum(1 for d in depths if d and d >= 2),
        "max_depth": max([d for d in depths if d] or [0]),
        "orphan": sum(1 for d in depths if d is None),
        "ours": sum(1 for r in rows if r.get("username") == OUR_USERNAME),
        "hidden": sum(1 for r in rows
                      if r.get("hide_status") in ("HIDDEN", "COVERED", "BLOCKED", "RESTRICTED")),
    }


def add_metrics_cmd(spore_id, d_plus, batch, at, metrics):
    parts = ["python3 scripts/tools/spore-db.py add-metrics",
             f"--spore {spore_id}", f"--d-plus {d_plus}", f"--batch {batch}", f"--at '{at}'"]
    for k in ("views", "likes", "reposts", "comments", "shares"):
        if metrics.get(k) is not None:
            parts.append(f"--{k} {metrics[k]}")
    if len(parts) == 5:
        return None  # 一個數字都沒有，不給指令
    parts.append("--source threads_api")
    return " ".join(parts)


def write_metrics(rec, batch, at):
    """用 spore-db.py add-metrics 寫入（數字的唯一入口）。回傳錯誤訊息，成功回 None。"""
    cmd = add_metrics_cmd(rec["spore"], rec["d_plus"], batch, at, rec["metrics"])
    if not cmd:
        return "沒有讀到任何數字，不寫"
    argv = shlex.split(cmd)
    r = subprocess.run([sys.executable, str(REPO / argv[1]), *argv[2:]],
                       capture_output=True, text=True)
    return None if r.returncode == 0 else (r.stderr or r.stdout).strip()


def cmd_harvest(args):
    if args.write and FIXTURE:
        raise SystemExit("❌ fixture 模式不寫 spore-db")
    if args.write and not args.batch:
        raise SystemExit("❌ --write 要給 --batch（用這班敘事檔名，例如 batch-2026-12-23-4-spores）")
    tok = get_token()
    spores = pick_spores(args)
    if not spores:
        print(f"最近 {args.within_days} 天沒有 Threads 孢子，沒有東西要收。")
        return 0
    now = datetime.now(TPE)
    at = args.at or now.strftime("%Y-%m-%d %H:%M")
    batch = args.batch or f"threads-api-poc-{now:%Y-%m-%d}"
    try:
        media = map_media_ids(spores, tok)
    except ApiError as e:
        print(f"❌ 讀 /me/threads 失敗：{e} {token_hint(e)}", file=sys.stderr)
        return 1

    results = []
    for s in spores:
        rec = {"spore": s["id"], "date": s["date"], "slug": s["slug"], "url": s["url"],
               "d_plus": (now.date() - datetime.strptime(s["date"], "%Y-%m-%d").date()).days}
        m = media.get(s["shortcode"])
        if not m:
            rec["error"] = "在 /me/threads 找不到這則（shortcode 對不上或太舊）"
            results.append(rec)
            continue
        rec["media_id"] = m["id"]
        try:
            ins, ins_errs = read_insights(m["id"], tok)
            rows = read_conversation(m["id"], tok)
        except ApiError as e:
            rec["error"] = f"{e} {token_hint(e)}".strip()
            results.append(rec)
            continue
        rec["insights"] = ins
        if ins_errs:
            rec["insight_errors"] = ins_errs
        rec["conversation"] = summarize_conversation(rows)
        # 對帳（2026-12-04，6 則）：Threads 畫面上的「轉發」＝API 的 reposts＋quotes，
        # 畫面的「回覆」＝insights replies（含巢狀），觀看與分享一致。讚差 −1 到 +21 則（最多約 5%）。
        reposts = ins.get("reposts")
        if reposts is not None and ins.get("quotes") is not None:
            reposts += ins["quotes"]
        rec["metrics"] = {"views": ins.get("views"), "likes": ins.get("likes"),
                          "reposts": reposts, "comments": ins.get("replies"),
                          "shares": ins.get("shares")}
        rec["add_metrics"] = add_metrics_cmd(s["id"], rec["d_plus"], batch, at, rec["metrics"])
        if args.write:
            err = write_metrics(rec, batch, at)
            if err:
                rec["error"] = f"讀到了但沒寫進 spore-db：{err}"
            else:
                rec["written"] = True
        if args.show_replies or args.json:
            rec["replies"] = [{"depth": r["_depth"], "username": r.get("username"),
                               "timestamp": r.get("timestamp"), "permalink": r.get("permalink"),
                               "hide_status": r.get("hide_status"),
                               "text": (r.get("text") or "")} for r in rows]
        results.append(rec)

    payload = {"at": at, "batch": batch, "source": "threads_api", "results": results}
    if args.out:
        Path(args.out).write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
                                  encoding="utf-8")
    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return 0 if all("error" not in r for r in results) else 1

    print(f"# Threads API 唯讀收成 {at}（batch={batch}，{'寫入 spore-db' if args.write else '不寫入 spore-db'}）\n")
    for r in results:
        print(f"## #{r['spore']} {r['date']} D+{r['d_plus']} {r['slug']}")
        if "error" in r:
            print(f"   ❌ {r['error']}\n")
            continue
        ins, cv = r["insights"], r["conversation"]
        print("   成效：" + "  ".join(f"{k}={ins.get(k) if ins.get(k) is not None else '—'}"
                                for k in INSIGHT_METRICS))
        print(f"   回覆串：共 {cv['total']} 則，第一層 {cv['top_level']}、巢狀 {cv['nested']}"
              f"（最深 {cv['max_depth']} 層），我方 {cv['ours']}，隱藏 {cv['hidden']}"
              + (f"，上層不明 {cv['orphan']}" if cv["orphan"] else ""))
        for err in r.get("insight_errors", []):
            print(f"   ⚠️ 指標讀不到 {err}")
        if args.show_replies:
            for rp in r["replies"]:
                ind = "  " * ((rp["depth"] or 1) - 1)
                txt = re.sub(r"\s+", " ", rp["text"])[:80]
                print(f"     {ind}└ @{rp['username']} {(rp['timestamp'] or '')[:16]} {txt}")
        if r.get("written"):
            print("   ✓ 已寫進 spore-metrics.json\n")
            continue
        print(f"   {r['add_metrics'] or '（沒有讀到任何數字，不產生 add-metrics 指令）'}\n")
    return 0 if all("error" not in r for r in results) else 1


# ────────────────── replies：全帳號新留言 ──────────────────

def cmd_replies(args):
    """掃帳號所有貼文的回覆串，列出 --since 之後讀者留的話（含巢狀）。

    取代「登入後看動態頁回覆分頁」。看不到的：別人在自己貼文提到我們（要 threads_manage_mentions）。
    """
    try:
        since = datetime.strptime(args.since, "%Y-%m-%d %H:%M" if " " in args.since else "%Y-%m-%d")
    except ValueError:
        raise SystemExit("❌ --since 格式是 YYYY-MM-DD 或 'YYYY-MM-DD HH:MM'（台北時間）") from None
    since = since.replace(tzinfo=TPE)
    tok = get_token()
    try:
        posts = [p for page in api_pages("/me/threads", {"fields": "id,permalink,timestamp,text",
                                                          "limit": 100}, tok) for p in page]
    except ApiError as e:
        print(f"❌ 讀 /me/threads 失敗：{e} {token_hint(e)}", file=sys.stderr)
        return 1

    def scan(post):
        try:
            return post, read_conversation(post["id"], tok), None
        except ApiError as e:
            return post, [], f"{e} {token_hint(e)}".strip()

    found, errs = [], []
    with ThreadPoolExecutor(max_workers=8) as ex:
        for post, rows, err in ex.map(scan, posts):
            if err:
                errs.append({"permalink": post.get("permalink"), "error": err})
            for r in rows:
                if r.get("username") == OUR_USERNAME or not r.get("timestamp"):
                    continue
                at = datetime.strptime(r["timestamp"], "%Y-%m-%dT%H:%M:%S%z").astimezone(TPE)
                if at >= since:
                    found.append({"at": at.strftime("%Y-%m-%d %H:%M"), "username": r.get("username"),
                                  "text": r.get("text") or "", "permalink": r.get("permalink"),
                                  "depth": r["_depth"], "hide_status": r.get("hide_status"),
                                  "post": post.get("permalink")})
    found.sort(key=lambda r: r["at"])
    if args.json:
        print(json.dumps({"since": args.since, "posts_scanned": len(posts), "failed": errs,
                          "replies": found}, ensure_ascii=False, indent=2))
        return 1 if errs else 0
    print(f"# {args.since} 之後的讀者留言：{len(found)} 則（掃了 {len(posts)} 則貼文，失敗 {len(errs)} 則）\n")
    for r in found:
        print(f"## {r['at']} @{r['username']}（第 {r['depth'] or '?'} 層）{r['permalink']}")
        print(f"   在 {r['post']}")
        print("   " + r["text"].replace("\n", "\n   ") + "\n")
    for e in errs:
        print(f"⚠️ 沒讀到 {e['permalink']}：{e['error']}")
    return 1 if errs else 0


def main():
    p = argparse.ArgumentParser(description="Threads 官方 API 唯讀（只 GET；harvest --write 才寫 spore-db）")
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("setup", help="隱藏輸入權杖，換長期後存進鑰匙圈")
    s.add_argument("--long-lived", action="store_true", help="手上已經是長期權杖，直接存")
    sub.add_parser("whoami", help="確認權杖帳號與剩餘天數")
    sub.add_parser("refresh", help="長期權杖換新（60 天內要換一次）")
    h = sub.add_parser("harvest", help="抓孢子的成效與回覆串，印出 add-metrics 指令")
    h.add_argument("--spore", type=int, action="append", help="spore id，可重複")
    h.add_argument("--recent", type=int, default=0, help="最近 K 則 Threads 孢子")
    h.add_argument("--within-days", type=int, default=None, help="最近 D 天發的 Threads 孢子全收")
    h.add_argument("--write", action="store_true", help="直接寫進 spore-metrics.json（要給 --batch）")
    h.add_argument("--batch", default=None, help="預設 threads-api-poc-YYYY-MM-DD")
    h.add_argument("--at", default=None, help="預設現在（TPE）")
    h.add_argument("--show-replies", action="store_true", help="列出每則回覆（含巢狀縮排）")
    h.add_argument("--json", action="store_true", help="整包 JSON 印到 stdout")
    h.add_argument("--out", default=None, help="另存 JSON 檔（不要存進 repo）")
    rp = sub.add_parser("replies", help="掃全帳號貼文，列出某個時間之後的讀者留言（含巢狀）")
    rp.add_argument("--since", required=True, help="YYYY-MM-DD 或 'YYYY-MM-DD HH:MM'（台北時間）")
    rp.add_argument("--json", action="store_true")
    args = p.parse_args()
    return {"setup": cmd_setup, "whoami": cmd_whoami, "refresh": cmd_refresh,
            "harvest": cmd_harvest, "replies": cmd_replies}[args.cmd](args)


if __name__ == "__main__":
    sys.exit(main())
