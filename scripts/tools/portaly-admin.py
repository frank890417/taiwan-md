#!/usr/bin/env python3
"""
portaly-admin.py — 從 Portaly 後台讀贊助流水（通知信的上游真相）

為什麼存在:
    贊助紀錄原本只靠 Portaly 通知信。信會漏：到 2026-12-20 用信算出來的累積比後台少
    十筆（8、9 月整段與幾次定額續扣）。後台 `getOrders` 才是完整流水，信改當備援。

兩個子指令:
    normalize RAW.json [...]   把後台 getOrders 原始回應轉成去個資的摘要（stdout）
    capture                    接上「專用、已登入 Portaly」的 Chrome（CDP），
                               讀後台 getOrders 全部分頁，輸出去個資摘要

    摘要格式（fetch-portaly-supporters.py --from-admin 吃這個）:
        {"fetched_at", "total", "dashboard_total"?, "orders": [
            {"id","at","name","recurring","amount","status","message","source":"portaly-admin"}]}

隱私鐵律（結構性，不是自律）:
    - normalize_order() 只從原始回應挑 7 個欄位，email／付款方式／卡號／發票／金流紀錄
      一律不讀出來。原始回應只在記憶體裡，capture 不把它寫進任何檔案。
    - 原始回應若由別的工具存下（例：~/.muse/private/...），那份檔不得進版控。

capture 的前提（要哲宇決定並登入一次）:
    一個專用的 Chrome 設定檔，開著固定的遠端除錯埠，在裡面登入過 portaly.cc/admin。
    設定寫在 ~/.taiwanmd/portaly-admin.json（不在 repo）:
        {"cdp": "http://127.0.0.1:9333", "admin_url": "https://portaly.cc/admin/account"}
    或用 --cdp / 環境變數 PORTALY_CDP 指定。

capture 的離開碼（排程照這個分流，見 SUPPORTERS-PIPELINE Stage 1b）:
    0  讀到了，摘要在 stdout（或 --out）
    3  需要登入：等不到後台的 getOrders 回應，或回應全是空的
    4  沒設定專用瀏覽器，或連不上它（瀏覽器沒開）
    5  讀到了但資料不完整（分頁沒走完、回應格式變了）
    3／4／5 都會更新 ~/.taiwanmd/portaly-admin-state.json；狀態從好變壞時用
    ~/.config/taiwan-md/credentials/telegram.env 推一則通知（與 auth-watchdog 同一條），
    --no-notify 關掉。

v1.0 | 2026-12-31
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

TPE = timezone(timedelta(hours=8))
HOME = Path.home()
CONFIG_PATH = HOME / ".taiwanmd" / "portaly-admin.json"
STATE_PATH = HOME / ".taiwanmd" / "portaly-admin-state.json"
TELEGRAM_ENV = HOME / ".config" / "taiwan-md" / "credentials" / "telegram.env"

# 後台顯示為「已入帳」的狀態：liquid＝可提領，paid＝已付款未結算。其餘（退款等）不算進累積。
RECEIVED_STATUSES = {"liquid", "paid"}
ORDERS_MARK = "/getOrders"

EXIT_OK, EXIT_LOGIN, EXIT_NO_BROWSER, EXIT_INCOMPLETE = 0, 3, 4, 5


# ────────────────────────────────────────────────────────────────────────
# normalize（去個資：只挑 7 個欄位）
# ────────────────────────────────────────────────────────────────────────


def _truthy(v: Any) -> bool:
    if isinstance(v, bool):
        return v
    return str(v).strip().lower() in {"true", "1", "yes"}


def normalize_order(raw: dict[str, Any]) -> dict[str, Any]:
    created = raw.get("createdAt")
    at = (
        datetime.fromtimestamp(created / 1000, TPE).isoformat()
        if isinstance(created, (int, float))
        else str(created or "")
    )
    anonymous = _truthy(raw.get("anonymous"))
    name = (raw.get("name") or "").strip()
    return {
        "id": str(raw["id"]),
        "at": at,
        "name": "匿名" if anonymous or not name else name,
        "recurring": bool(raw.get("isRecurringDonation")),
        "amount": int(raw.get("amount") or 0),
        "status": str(raw.get("status") or ""),
        "message": (raw.get("message") or "").strip(),
        "source": "portaly-admin",
    }


def build_summary(pages: list[dict[str, Any]], dashboard_total: int | None = None) -> dict[str, Any]:
    seen: dict[str, dict[str, Any]] = {}
    for page in pages:
        for raw in page.get("data") or []:
            o = normalize_order(raw)
            seen[o["id"]] = o
    orders = sorted(seen.values(), key=lambda o: o["at"])
    doc: dict[str, Any] = {
        "fetched_at": datetime.now(TPE).isoformat(),
        "total": sum(o["amount"] for o in orders if o["status"] in RECEIVED_STATUSES),
        "orders": orders,
    }
    if dashboard_total is not None:
        doc["dashboard_total"] = dashboard_total
    return doc


# ────────────────────────────────────────────────────────────────────────
# capture（CDP）
# ────────────────────────────────────────────────────────────────────────


class CaptureError(Exception):
    def __init__(self, code: int, msg: str):
        super().__init__(msg)
        self.code = code


def load_config(cli_cdp: str | None) -> dict[str, str]:
    cfg: dict[str, str] = {}
    if CONFIG_PATH.exists():
        try:
            cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as e:
            raise CaptureError(EXIT_NO_BROWSER, f"{CONFIG_PATH} 讀不懂：{e}")
    cdp = cli_cdp or os.environ.get("PORTALY_CDP") or cfg.get("cdp")
    if not cdp:
        raise CaptureError(
            EXIT_NO_BROWSER,
            f"沒設定專用瀏覽器（{CONFIG_PATH} 沒有 cdp，也沒給 --cdp／PORTALY_CDP）",
        )
    return {"cdp": cdp.rstrip("/"), "admin_url": cfg.get("admin_url") or "https://portaly.cc/admin/account"}


class Cdp:
    def __init__(self, ws_url: str, timeout: float):
        import websocket  # websocket-client

        self.ws = websocket.create_connection(ws_url, timeout=timeout, suppress_origin=True)
        self.n = 0
        self.events: list[dict[str, Any]] = []

    def call(self, method: str, params: dict | None = None, session: str | None = None) -> dict:
        self.n += 1
        msg: dict[str, Any] = {"id": self.n, "method": method, "params": params or {}}
        if session:
            msg["sessionId"] = session
        self.ws.send(json.dumps(msg))
        while True:
            m = json.loads(self.ws.recv())
            if m.get("id") == self.n:
                if "error" in m:
                    raise CaptureError(EXIT_INCOMPLETE, f"CDP {method} 失敗：{m['error']}")
                return m.get("result") or {}
            self.events.append(m)

    def drain(self, seconds: float) -> None:
        import websocket

        end = time.time() + seconds
        self.ws.settimeout(0.5)
        while time.time() < end:
            try:
                self.events.append(json.loads(self.ws.recv()))
            except websocket.WebSocketTimeoutException:
                pass
        self.ws.settimeout(30)


def _browser_ws(cdp: str) -> str:
    try:
        with urllib.request.urlopen(f"{cdp}/json/version", timeout=5) as r:
            return json.loads(r.read())["webSocketDebuggerUrl"]
    except Exception as e:  # noqa: BLE001 — 連不上就是瀏覽器沒開
        raise CaptureError(EXIT_NO_BROWSER, f"連不上專用瀏覽器 {cdp}（沒開或埠不對）：{e}")


def capture(cfg: dict[str, str], wait: float) -> dict[str, Any]:
    c = Cdp(_browser_ws(cfg["cdp"]), timeout=30)
    target = c.call("Target.createTarget", {"url": "about:blank"})["targetId"]
    sid = c.call("Target.attachToTarget", {"targetId": target, "flatten": True})["sessionId"]
    try:
        c.call("Network.enable", {}, sid)
        c.call("Page.navigate", {"url": cfg["admin_url"]}, sid)
        # 頁面自己會打好幾次 getOrders：最早那次常在登入狀態就緒前、回空陣列，後面的才有資料。
        # 所以讀頁面自己收到的回應，取最後一份有資料的；只有它還有下一頁時才自己照 cursor 補打。
        reqs: dict[str, dict[str, Any]] = {}
        bodies: list[tuple[dict[str, Any], dict[str, Any]]] = []
        handled: set[str] = set()
        end = time.time() + wait
        while time.time() < end:
            c.drain(1.0)
            for ev in c.events:
                m, prm = ev.get("method"), ev.get("params") or {}
                rid = prm.get("requestId")
                if m == "Network.requestWillBeSent":
                    r = prm["request"]
                    if ORDERS_MARK in r.get("url", "") and r.get("method") != "OPTIONS":
                        reqs[rid] = r
                elif m == "Network.loadingFinished" and rid in reqs and rid not in handled:
                    handled.add(rid)
                    try:
                        body = c.call("Network.getResponseBody", {"requestId": rid}, sid)
                        j = json.loads(body.get("body") or "null")
                    except (CaptureError, json.JSONDecodeError):
                        continue
                    if isinstance(j, dict) and isinstance(j.get("data"), list):
                        bodies.append((reqs[rid], j))
            c.events.clear()
            if any(j["data"] for _, j in bodies):
                c.drain(3.0)  # 讓同一輪後面的請求也收完，再取最後一份
                break
        if not bodies:
            href = c.call("Runtime.evaluate", {"expression": "location.href", "returnByValue": True}, sid)
            where = (href.get("result") or {}).get("value", "?")
            raise CaptureError(EXIT_LOGIN, f"等 {wait:.0f} 秒沒看到後台讀贊助流水的回應，頁面停在 {where}（多半是登入過期）")
        full = [(r, j) for r, j in bodies if j["data"]]
        if not full:
            raise CaptureError(EXIT_LOGIN, "後台回了贊助流水但全是空的（登入身分不對，或還沒登入完）")
        req, first = full[-1]
        pages = [first]
        if first.get("hasNextPage"):
            headers = {k: v for k, v in (req.get("headers") or {}).items() if k.lower() == "authorization"}
            js = """
            async (base, headers, cursor) => {
              const pages = [];
              for (let i = 0; i < 100; i++) {
                const u = new URL(base); u.searchParams.set('cursor', cursor);
                const r = await fetch(u.toString(), {headers});
                if (!r.ok) return {error: 'HTTP ' + r.status, pages};
                const j = await r.json(); pages.push(j);
                if (!j.hasNextPage || !j.cursor || j.cursor === cursor) return {pages, done: !j.hasNextPage};
                cursor = j.cursor;
              }
              return {pages, done: false};
            }"""
            expr = f"({js})({json.dumps(req['url'])}, {json.dumps(headers)}, {json.dumps(first.get('cursor'))})"
            res = c.call("Runtime.evaluate", {"expression": expr, "awaitPromise": True, "returnByValue": True}, sid)
            val = (res.get("result") or {}).get("value") or {}
            if val.get("error") in ("HTTP 401", "HTTP 403"):
                raise CaptureError(EXIT_LOGIN, f"後台回 {val['error']}，登入過期")
            if val.get("error") or not val.get("done"):
                raise CaptureError(EXIT_INCOMPLETE, f"分頁沒走完（{val.get('error') or '超過 100 頁'}）")
            more = val.get("pages") or []
            if not all(isinstance(p, dict) and isinstance(p.get("data"), list) for p in more):
                raise CaptureError(EXIT_INCOMPLETE, "回應格式跟預期不同（沒有 data 陣列）")
            pages += more
        return build_summary(pages)
    finally:
        try:
            c.call("Target.closeTarget", {"targetId": target})
        except Exception:  # noqa: BLE001
            pass


# ────────────────────────────────────────────────────────────────────────
# 狀態與通知
# ────────────────────────────────────────────────────────────────────────


def record_state(ok: bool, code: int, msg: str, notify: bool) -> None:
    prev: dict[str, Any] = {}
    if STATE_PATH.exists():
        try:
            prev = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            prev = {}
    now = datetime.now(TPE).isoformat()
    state = {
        "ok": ok,
        "exit_code": code,
        "message": msg,
        "checked_at": now,
        "last_ok_at": now if ok else prev.get("last_ok_at"),
        "failing_since": None if ok else (prev.get("failing_since") or now),
    }
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    became_bad = (not ok) and (prev.get("ok", True) or prev.get("exit_code") != code)
    if became_bad and notify:
        _telegram(f"Portaly 後台讀不到（{msg}）。這週贊助改讀通知信；要恢復，請在專用 Chrome 重新登入 portaly.cc/admin。")


def _telegram(text: str) -> None:
    if not TELEGRAM_ENV.exists():
        print("（沒有 telegram 設定，通知只留在狀態檔與 memory）", file=sys.stderr)
        return
    env: dict[str, str] = {}
    for line in TELEGRAM_ENV.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            k, v = line.split("=", 1)
            env[k.strip().removeprefix("export ").strip()] = v.strip().strip("'\"")
    tok, chat = env.get("TELEGRAM_BOT_TOKEN"), env.get("TELEGRAM_CHAT_ID")
    if not (tok and chat):
        return
    data = urllib.parse.urlencode({"chat_id": chat, "text": "🧬 " + text}).encode()
    try:
        urllib.request.urlopen(f"https://api.telegram.org/bot{tok}/sendMessage", data=data, timeout=10)
        print("已推播登入過期通知", file=sys.stderr)
    except Exception as e:  # noqa: BLE001
        print(f"推播失敗：{type(e).__name__}", file=sys.stderr)


# ────────────────────────────────────────────────────────────────────────
# CLI
# ────────────────────────────────────────────────────────────────────────


def _emit(doc: dict[str, Any], out: str | None) -> None:
    text = json.dumps(doc, ensure_ascii=False, indent=1) + "\n"
    if out:
        Path(out).write_text(text, encoding="utf-8")
        print(f"💾 {len(doc['orders'])} 筆 → {out}", file=sys.stderr)
    else:
        sys.stdout.write(text)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("normalize", help="把 getOrders 原始回應轉成去個資摘要")
    n.add_argument("raw", nargs="+")
    n.add_argument("--dashboard-total", type=int, help="後台畫面上的累積總額，寫進摘要供對帳")
    n.add_argument("--out")
    c = sub.add_parser("capture", help="接專用 Chrome 讀後台")
    c.add_argument("--cdp")
    c.add_argument("--wait", type=float, default=45)
    c.add_argument("--out")
    c.add_argument("--no-notify", action="store_true")
    args = ap.parse_args()

    if args.cmd == "normalize":
        pages = [json.loads(Path(p).read_text(encoding="utf-8")) for p in args.raw]
        if any(p.get("hasNextPage") for p in pages[-1:]):
            print("⚠️ 最後一頁還有 hasNextPage，資料不完整", file=sys.stderr)
            return EXIT_INCOMPLETE
        _emit(build_summary(pages, args.dashboard_total), args.out)
        return EXIT_OK

    try:
        doc = capture(load_config(args.cdp), args.wait)
    except CaptureError as e:
        print(f"⛔ {e}", file=sys.stderr)
        record_state(False, e.code, str(e), notify=not args.no_notify)
        return e.code
    except ImportError:
        msg = "缺 websocket-client（用 /opt/homebrew/bin/python3 跑）"
        print(f"⛔ {msg}", file=sys.stderr)
        record_state(False, EXIT_NO_BROWSER, msg, notify=not args.no_notify)
        return EXIT_NO_BROWSER
    record_state(True, EXIT_OK, f"{len(doc['orders'])} 筆", notify=False)
    _emit(doc, args.out)
    return EXIT_OK


if __name__ == "__main__":
    sys.exit(main())
