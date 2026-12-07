#!/usr/bin/env python3
"""
outbound-channel-check.py — 對外通道的憑證還活著嗎（零成本、唯讀）

為什麼有這支工具：
  2026-11-29 週報寄信那一步才發現 Resend 的 API key 已經不能用，17 位讀者與
  哲宇都沒收到。那把 key 只有週報會用，而週班之前停了四週，所以它壞了多久
  沒有人知道。五個診斷面、十二項甦醒體檢、三盞黃燈沒有一個朝這個方向，
  因為所有訊號量的都是「我們做了什麼」，沒有一個量「對外那段路還通不通」。
  盲區的長度等於停機的長度（REFLEXES #82：憑證檔存在、格式完好，都是
  「還能寄」的替身）。

  修法是給週頻才用到的憑證一個日頻心跳：每天對服務打一次不花錢、不寄信的
  唯讀端點，壞了就進 dashboard-alerts，由每天都醒來的班先看到。

量什麼：
  cf-relay — GET <週報寄信 Worker>/health（帶 cf-mail-relay.key；不寄信）。2026-12-07 起
             週報走 Cloudflare Email Service，這是現行通道。
  resend   — GET https://api.resend.com/domains（不寄信、不計費）。帳號 2026-11 被停用，
             預設不再量（會永遠報 dead）；--with-resend 才量，只為還原舊路徑時用。

四種讀數分開印（REFLEXES #85：「不知道」不借用「沒事」的符號）：
  ok       2xx，或 401 restricted_api_key（只能寄信的 key 讀不了 /domains，
           但服務認得它，代表還活著）
  dead     服務明確拒絕這把 key（invalid／suspended／其他 4xx）
  no-key   這台機器沒有這把 key（CI、貢獻者的機器）——不是壞，是量不到
  unknown  網路不通、逾時、5xx——這次沒量到，不下結論

Usage:
  python3 scripts/tools/outbound-channel-check.py           # 人讀
  python3 scripts/tools/outbound-channel-check.py --json    # 給 alerts generator
  python3 scripts/tools/outbound-channel-check.py --strict  # dead → exit 1（寄信前預檢用）

Exit code：預設永遠 0（量測工具不擋 prebuild）；--strict 時 dead=1、unknown=2。
key 的值不進 stdout、不進 log。
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

RESEND_KEY_PATH = Path.home() / ".config/taiwan-md/credentials/resend.key"
RESEND_PROBE_URL = "https://api.resend.com/domains"
CF_RELAY_KEY_PATH = Path.home() / ".config/taiwan-md/credentials/cf-mail-relay.key"
CF_RELAY_URL = "https://taiwanmd-weekly-mail.cheyuwu.workers.dev"
USER_AGENT = "taiwan-md-outbound-check/1.0 (+https://taiwan.md)"
TIMEOUT_S = 8

# 服務認得這把 key、只是權限不含這個端點 → 活著
ALIVE_ERROR_NAMES = {"restricted_api_key"}


def classify_resend(http_status, body_name):
    """把一次探測的 HTTP 結果分成 ok / dead / unknown。純函式，測試直接打這裡。"""
    if http_status is None:
        return "unknown"
    if 200 <= http_status < 300:
        return "ok"
    if body_name in ALIVE_ERROR_NAMES:
        return "ok"
    if http_status >= 500 or http_status == 429:
        return "unknown"
    return "dead"


def load_resend_key():
    env = os.environ.get("RESEND_API_KEY", "").strip()
    if env:
        return env
    if RESEND_KEY_PATH.exists():
        return RESEND_KEY_PATH.read_text().strip()
    return ""


def probe_resend():
    key = load_resend_key()
    if not key:
        return {
            "channel": "resend",
            "status": "no-key",
            "http": None,
            "detail": "這台機器沒有 Resend key，量不到",
        }
    req = urllib.request.Request(
        RESEND_PROBE_URL,
        headers={
            "Authorization": f"Bearer {key}",
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
        },
    )
    http_status, name, message = None, "", ""
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_S) as resp:
            http_status = resp.status
    except urllib.error.HTTPError as e:
        http_status = e.code
        try:
            payload = json.loads(e.read().decode("utf-8", "replace"))
            name = str(payload.get("name", ""))
            message = str(payload.get("message", ""))
        except Exception:
            pass
    except Exception as e:  # DNS、逾時、連線被拒
        return {
            "channel": "resend",
            "status": "unknown",
            "http": None,
            "detail": f"連不上（{type(e).__name__}），這次沒量到",
        }
    status = classify_resend(http_status, name)
    if status == "ok":
        detail = "服務認得這把 key" + ("（只能寄信的 key）" if name else "")
    elif status == "dead":
        detail = f"服務拒絕這把 key：{message or name or 'HTTP ' + str(http_status)}"
    else:
        detail = f"服務端暫時性錯誤 HTTP {http_status}，這次沒量到"
    return {
        "channel": "resend",
        "status": status,
        "http": http_status,
        "errorName": name,
        "detail": detail,
    }


def probe_cf_relay():
    key = os.environ.get("CF_MAIL_RELAY_KEY", "").strip()
    if not key and CF_RELAY_KEY_PATH.exists():
        key = CF_RELAY_KEY_PATH.read_text().strip()
    if not key:
        return {
            "channel": "cf-relay",
            "status": "no-key",
            "http": None,
            "detail": "這台機器沒有週報寄信中繼的密鑰，量不到",
        }
    base = os.environ.get("CF_MAIL_RELAY_URL", CF_RELAY_URL).rstrip("/")
    req = urllib.request.Request(
        f"{base}/health",
        headers={"Authorization": f"Bearer {key}", "User-Agent": USER_AGENT, "Accept": "application/json"},
    )
    http_status = None
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_S) as resp:
            http_status = resp.status
    except urllib.error.HTTPError as e:
        http_status = e.code
    except Exception as e:
        return {
            "channel": "cf-relay",
            "status": "unknown",
            "http": None,
            "detail": f"連不上（{type(e).__name__}），這次沒量到",
        }
    status = classify_resend(http_status, "")  # 同一套分法：2xx ok、5xx／429 unknown、其餘 dead
    detail = {
        "ok": "中繼 Worker 在線、密鑰有效",
        "dead": f"中繼 Worker 拒絕這把密鑰或已被移除：HTTP {http_status}",
        "unknown": f"服務端暫時性錯誤 HTTP {http_status}，這次沒量到",
    }[status]
    return {"channel": "cf-relay", "status": status, "http": http_status, "detail": detail}


ICON = {"ok": "✅", "dead": "❌", "no-key": "➖", "unknown": "❔"}


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--with-resend", action="store_true", help="一併量舊的 Resend 通道（帳號已停用，預設不量）")
    args = ap.parse_args()

    results = [probe_cf_relay()]
    if args.with_resend:
        results.append(probe_resend())

    if args.json:
        print(json.dumps({"channels": results}, ensure_ascii=False))
    else:
        for r in results:
            http = f" HTTP {r['http']}" if r.get("http") else ""
            print(f"  {ICON[r['status']]} {r['channel']:8s} {r['status']:8s}{http} — {r['detail']}")
            if r["status"] == "dead":
                print(
                    "     → 這把 key 要哲宇到服務後台處理；在那之前寄信那一步會失敗，"
                    "先把這件事寫進交接，不要等寄信時才發現"
                )

    if args.strict:
        if any(r["status"] == "dead" for r in results):
            return 1
        if any(r["status"] == "unknown" for r in results):
            return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
