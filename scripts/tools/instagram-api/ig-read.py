#!/usr/bin/env python3
"""ig-read.py — Instagram 官方 API 唯讀試做（Instagram 登入版，graph.instagram.com）

只讀：只發 GET，沒有發文、建媒體容器、回覆、隱藏、刪除留言的呼叫。
不寫 spore-db：harvest 只印出 add-metrics 指令（spore-log 目前沒有 instagram 孢子，印的是對照表）。
權杖只住 macOS 鑰匙圈（service=taiwanmd-instagram-readonly, account=taiwandotmd），
不進 git、不印在畫面、不放在指令參數裡。鑰匙圈與 HTTP 共用 threads-api/threads-read.py 的實作。

用法：
  python3 scripts/tools/instagram-api/ig-read.py setup        # 隱藏輸入後台產生的長期權杖 → 存鑰匙圈
  python3 scripts/tools/instagram-api/ig-read.py whoami       # 帳號類型、粉絲數、貼文數、權杖剩幾天
  python3 scripts/tools/instagram-api/ig-read.py refresh      # 長期權杖換新（權杖要存在滿 24 小時）
  python3 scripts/tools/instagram-api/ig-read.py harvest --recent 12 --show-comments
  python3 scripts/tools/instagram-api/ig-read.py harvest --shortcode XXXXX --json

離線測試：IG_READ_FIXTURE=fixture.json（格式同 threads-read.py 的 fixture）。
建 App 與授權步驟：scripts/tools/instagram-api/README.md
"""

import argparse
import getpass
import importlib.util
import json
import os
import re
import sys
from datetime import datetime, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
_spec = importlib.util.spec_from_file_location("threads_read", HERE.parent / "threads-api" / "threads-read.py")
tr = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(tr)
tr.API_BASE = os.environ.get("IG_API_BASE", "https://graph.instagram.com").rstrip("/")
tr.API_VERSION = os.environ.get("IG_API_VERSION", "v27.0")  # 2026-12 官方文件範例版本
tr.KEYCHAIN_SERVICE = os.environ.get("IG_KEYCHAIN_SERVICE", "taiwanmd-instagram-readonly")
tr.KEYCHAIN_LABEL = "Taiwan.md Instagram 唯讀權杖"
tr.FIXTURE = os.environ.get("IG_READ_FIXTURE")
tr.README_HINT = "建 App 與存權杖的步驟：scripts/tools/instagram-api/README.md"

OUR_USERNAME = "taiwandotmd"
# impressions 對 2024-07-02 之後的貼文已停用；album 內的單張圖沒有 insights，只有整則有
MEDIA_METRICS = ("views", "reach", "likes", "comments", "shares", "saved", "total_interactions")
MEDIA_FIELDS = "id,caption,media_type,media_product_type,permalink,shortcode,timestamp,like_count,comments_count"


def ig_hint(err):
    if err.code == 190:
        return "（權杖失效或過期：跑 refresh；過期太久就回後台重產權杖再 setup）"
    if err.code in (10, 200, 100):
        return "（可能是權限沒開或指標不支援這種貼文：檢查 instagram_business_manage_insights／manage_comments）"
    return ""


# ────────────────── setup / whoami / refresh ──────────────────

def cmd_setup(args):
    if tr.FIXTURE:
        raise SystemExit("fixture 模式不做 setup")
    if not sys.stdin.isatty():
        raise SystemExit("❌ setup 要在自己的終端機互動執行（輸入權杖時才不會顯示在畫面上）")
    print(f"{tr.KEYCHAIN_LABEL}設定（輸入時畫面不會顯示字元，存到 service={tr.KEYCHAIN_SERVICE}）")
    tok = getpass.getpass("貼上 App 後台「產生權杖」給的長期權杖：").strip()
    try:
        me = tr.api_get("/me", {"fields": "user_id,username,account_type"}, tok)
    except tr.ApiError as e:
        raise SystemExit(f"❌ 這個權杖讀不到 /me：{e} {ig_hint(e)}")
    now = datetime.now(tr.TPE)
    tr.keychain_write(tok, f"stored={now:%Y-%m-%d %H:%M}; expires={now + timedelta(days=60):%Y-%m-%d}")
    print(f"✓ 已存進鑰匙圈：@{me.get('username')}（{me.get('account_type')}，{tr.keychain_comment()}）")
    if me.get("username") != OUR_USERNAME:
        print(f"⚠️ 這個權杖是 @{me.get('username')}，不是 @{OUR_USERNAME}。")
    return 0


def cmd_whoami(args):
    tok = tr.get_token()
    try:
        me = tr.api_get("/me", {"fields": "user_id,username,name,account_type,media_count,followers_count,follows_count"}, tok)
    except tr.ApiError as e:
        print(f"❌ {e} {ig_hint(e)}", file=sys.stderr)
        return 1
    print(f"@{me.get('username')} user_id={me.get('user_id')} 類型={me.get('account_type')} "
          f"貼文 {me.get('media_count')}、粉絲 {me.get('followers_count')}、追蹤 {me.get('follows_count')}")
    c = tr.keychain_comment() if not tr.FIXTURE else ""
    if c:
        print(f"鑰匙圈紀錄：{c}")
        m = re.search(r"expires=(\d{4}-\d{2}-\d{2})", c)
        if m:
            left = (datetime.strptime(m.group(1), "%Y-%m-%d").date() - datetime.now(tr.TPE).date()).days
            print(f"權杖還剩約 {left} 天（後台產生時的到期日是估的，以 refresh 回傳為準）")
    return 0


def cmd_refresh(args):
    tok = tr.get_token()
    if tr.FIXTURE:
        raise SystemExit("fixture 模式不做 refresh")
    try:
        resp = tr.api_get("/refresh_access_token", {"grant_type": "ig_refresh_token", "access_token": tok},
                          token=None, versioned=False)
    except tr.ApiError as e:
        print(f"❌ 換新失敗：{tr._scrub(str(e), tok)}", file=sys.stderr)
        print("   IG 長期權杖要存在滿 24 小時、還沒過期才能換新；過期了就回後台重產。", file=sys.stderr)
        return 1
    new_tok = resp.get("access_token")
    if not new_tok:
        print("❌ 換新回應裡沒有權杖", file=sys.stderr)
        return 1
    tr.keychain_write(new_tok, tr._expiry_comment(resp.get("expires_in")))
    print(f"✓ 權杖已換新並存回鑰匙圈（{tr.keychain_comment()}）")
    return 0


# ────────────────── harvest ──────────────────

def ig_spores():
    data = json.loads(tr.LOG_PATH.read_text(encoding="utf-8"))
    out = {}
    for s in data["spores"]:
        if s.get("platform") == "instagram" and s.get("url"):
            m = re.search(r"/(?:p|reel)/([A-Za-z0-9_\-]+)", s["url"])
            if m:
                out[m.group(1)] = s
    return out


def list_media(token, recent, shortcodes):
    found = []
    for rows in tr.api_pages("/me/media", {"fields": MEDIA_FIELDS, "limit": 50}, token):
        for r in rows:
            if shortcodes and r.get("shortcode") not in shortcodes:
                continue
            found.append(r)
        if shortcodes and {r.get("shortcode") for r in found} >= set(shortcodes):
            break
        if not shortcodes and len(found) >= recent:
            break
    return found if shortcodes else found[:recent]


def read_media_insights(media_id, token):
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
        return parse(tr.api_get(f"/{media_id}/insights", {"metric": ",".join(MEDIA_METRICS)}, token)), []
    except tr.ApiError as e:
        if e.code == 190:
            raise
        out, errs = {}, []
        for m in MEDIA_METRICS:
            try:
                out.update(parse(tr.api_get(f"/{media_id}/insights", {"metric": m}, token)))
            except tr.ApiError as e2:
                if e2.code == 190:
                    raise
                out[m] = None
                errs.append(f"{m}: {e2}")
        return out, errs


def read_comments(media_id, token):
    """IG 留言只有兩層：留言＋留言底下的回覆。"""
    fields = "id,text,username,timestamp,like_count,hidden,replies{id,text,username,timestamp,like_count,hidden}"
    rows = []
    for page in tr.api_pages(f"/{media_id}/comments", {"fields": fields, "limit": 50}, token):
        for c in page:
            c["_depth"] = 1
            rows.append(c)
            for r in (c.get("replies") or {}).get("data", []):
                r["_depth"] = 2
                rows.append(r)
    return rows


def cmd_harvest(args):
    tok = tr.get_token()
    now = datetime.now(tr.TPE)
    at = args.at or now.strftime("%Y-%m-%d %H:%M")
    batch = args.batch or f"ig-api-poc-{now:%Y-%m-%d}"
    try:
        media = list_media(tok, args.recent, args.shortcode)
    except tr.ApiError as e:
        print(f"❌ 讀 /me/media 失敗：{e} {ig_hint(e)}", file=sys.stderr)
        return 1
    spores = ig_spores()
    results = []
    for m in media:
        rec = {"media_id": m["id"], "shortcode": m.get("shortcode"), "permalink": m.get("permalink"),
               "timestamp": m.get("timestamp"), "media_type": m.get("media_type"),
               "product_type": m.get("media_product_type"),
               "caption_head": re.sub(r"\s+", " ", m.get("caption") or "")[:40],
               "like_count": m.get("like_count"), "comments_count": m.get("comments_count")}
        try:
            ins, errs = read_media_insights(m["id"], tok)
            comments = read_comments(m["id"], tok)
        except tr.ApiError as e:
            rec["error"] = f"{e} {ig_hint(e)}".strip()
            results.append(rec)
            continue
        rec["insights"], rec["insight_errors"] = ins, errs
        rec["comments_read"] = {"total": len(comments), "top_level": sum(1 for c in comments if c["_depth"] == 1),
                                "replies": sum(1 for c in comments if c["_depth"] == 2),
                                "ours": sum(1 for c in comments if c.get("username") == OUR_USERNAME),
                                "hidden": sum(1 for c in comments if c.get("hidden"))}
        if args.show_comments or args.json:
            rec["comments"] = [{"depth": c["_depth"], "username": c.get("username"), "timestamp": c.get("timestamp"),
                                "text": c.get("text") or "", "hidden": c.get("hidden")} for c in comments]
        rec["metrics"] = {"views": ins.get("views"), "likes": ins.get("likes", m.get("like_count")),
                          "reposts": None, "comments": ins.get("comments", m.get("comments_count")),
                          "shares": ins.get("shares")}
        sp = spores.get(m.get("shortcode"))
        if sp:
            d_plus = (now.date() - datetime.strptime(sp["date"], "%Y-%m-%d").date()).days
            parts = ["python3 scripts/tools/spore-db.py add-metrics", f"--spore {sp['id']}", f"--d-plus {d_plus}",
                     f"--batch {batch}", f"--at '{at}'"]
            parts += [f"--{k} {v}" for k, v in rec["metrics"].items() if v is not None]
            parts.append("--source instagram_api")
            rec["spore"], rec["add_metrics"] = sp["id"], " ".join(parts)
        results.append(rec)

    payload = {"at": at, "batch": batch, "source": "instagram_api", "results": results}
    if args.out:
        Path(args.out).write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return 0 if all("error" not in r for r in results) else 1

    print(f"# Instagram API 唯讀收成 {at}（不寫入 spore-db）\n")
    for r in results:
        print(f"## {(r['timestamp'] or '')[:10]} {r['media_type']}/{r['product_type']} {r['shortcode']}  {r['caption_head']}")
        if "error" in r:
            print(f"   ❌ {r['error']}\n")
            continue
        ins, cr = r["insights"], r["comments_read"]
        print("   成效：" + "  ".join(f"{k}={ins.get(k) if ins.get(k) is not None else '—'}" for k in MEDIA_METRICS))
        print(f"   貼文欄位：like_count={r['like_count']}  comments_count={r['comments_count']}")
        print(f"   留言：讀到 {cr['total']} 則（留言 {cr['top_level']}、回覆 {cr['replies']}），我方 {cr['ours']}，隱藏 {cr['hidden']}")
        for err in r["insight_errors"]:
            print(f"   ⚠️ 指標讀不到 {err}")
        if args.show_comments:
            for c in r["comments"]:
                ind = "  " * (c["depth"] - 1)
                txt = re.sub(r"\s+", " ", c["text"])[:80]
                print(f"     {ind}└ @{c['username']} {(c['timestamp'] or '')[:16]} {txt}")
        print(f"   {r.get('add_metrics') or '（spore-log 沒有對應的 instagram 孢子，不產生 add-metrics 指令）'}\n")
    return 0 if all("error" not in r for r in results) else 1


def main():
    p = argparse.ArgumentParser(description="Instagram 官方 API 唯讀試做（只 GET、不寫 spore-db）")
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("setup", help="隱藏輸入長期權杖，存進鑰匙圈")
    sub.add_parser("whoami", help="帳號類型、數字、權杖剩幾天")
    sub.add_parser("refresh", help="長期權杖換新")
    h = sub.add_parser("harvest", help="抓貼文成效與留言")
    h.add_argument("--recent", type=int, default=12, help="最近 K 則（預設 12）")
    h.add_argument("--shortcode", action="append", help="指定貼文 shortcode，可重複")
    h.add_argument("--batch", default=None)
    h.add_argument("--at", default=None)
    h.add_argument("--show-comments", action="store_true")
    h.add_argument("--json", action="store_true")
    h.add_argument("--out", default=None, help="另存 JSON 檔（不要存進 repo）")
    args = p.parse_args()
    return {"setup": cmd_setup, "whoami": cmd_whoami, "refresh": cmd_refresh, "harvest": cmd_harvest}[args.cmd](args)


if __name__ == "__main__":
    sys.exit(main())
