#!/usr/bin/env python3
"""threads-post.py — Threads 官方 API 發文試做（主貼＋圖／輪播＋主題＋自回覆）

三段，越往後越公開：
  plan             只檢查：字數（表情符號照 Meta 算法按位元組計）、連結數、圖片網址、內容雜湊。不發任何請求到 Threads。
  containers       建媒體容器並等處理完成，不發佈。外人看不到，用來驗權限與圖片網址抓不抓得到。
  publish          真的發佈。必須帶 plan 印出的 --confirm 雜湊，內容改一個字雜湊就變，防止發錯版本。
                   發佈前查本機紀錄與帳號最近貼文，同內容發過就拒絕（防重複發文）。

發文權杖跟唯讀權杖分開放：service=taiwanmd-threads-publish（唯讀是 taiwanmd-threads-readonly），
收成班只拿得到唯讀那支。權杖不進 git、不印在畫面、不放在指令參數裡。

用法：
  python3 scripts/tools/threads-api/threads-post.py setup                # 存發文權杖（隱藏輸入）
  python3 scripts/tools/threads-api/threads-post.py whoami
  python3 scripts/tools/threads-api/threads-post.py plan --text-file main.txt --image URL ... --reply-text-file reply.txt
  python3 scripts/tools/threads-api/threads-post.py containers （同上參數，可加 --reply-to <媒體 id> 測回覆權限）
  python3 scripts/tools/threads-api/threads-post.py publish （同上參數）--confirm <雜湊> [--slug S --spore-id N]

建 App 與權杖：scripts/tools/threads-api/README.md
"""

import argparse
import hashlib
import http.client
import importlib.util
import json
import os
import re
import struct
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
_spec = importlib.util.spec_from_file_location("threads_read", HERE / "threads-read.py")
tr = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(tr)
tr.KEYCHAIN_SERVICE = os.environ.get("THREADS_PUBLISH_KEYCHAIN_SERVICE", "taiwanmd-threads-publish")
tr.KEYCHAIN_LABEL = "Taiwan.md Threads 發文權杖"

PUBLISH_LOG = Path.home() / ".taiwanmd" / "threads-published.jsonl"
MAX_CHARS = 500
MAX_LINKS = 5
MAX_IMAGE_BYTES = 8 * 1024 * 1024
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"


# ────────────────── 檢查 ──────────────────

def _is_emoji(c):
    o = ord(c)
    return unicodedata.category(c) == "So" or 0x1F000 <= o <= 0x1FAFF or o in (0xFE0F, 0x200D)


def meta_len(text):
    """Meta 的算法：一般字元算 1，表情符號算 UTF-8 位元組數。"""
    return sum(len(c.encode("utf-8")) if _is_emoji(c) else 1 for c in text)


def links_in(text):
    return sorted(set(re.findall(r"https?://[^\s）)」』]+", text)))


def _image_dims(head):
    if head[:8] == b"\x89PNG\r\n\x1a\n" and len(head) >= 24:
        return "png", struct.unpack(">II", head[16:24])
    if head[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(head):
            if head[i] != 0xFF:
                i += 1
                continue
            marker = head[i + 1]
            if marker in (0xC0, 0xC1, 0xC2):
                h, w = struct.unpack(">HH", head[i + 5:i + 9])
                return "jpeg", (w, h)
            seg = struct.unpack(">H", head[i + 2:i + 4])[0]
            i += 2 + seg
        return "jpeg", None
    return None, None


def check_image(url):
    """抓圖片網址（不帶任何登入），看 Threads 抓不抓得到、格式與大小合不合規定。"""
    out = {"url": url, "problems": []}
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            data = r.read()
            out["status"] = r.status
            out["content_type"] = r.headers.get("Content-Type", "")
    except urllib.error.HTTPError as e:
        out["problems"].append(f"HTTP {e.code}")
        return out
    except urllib.error.URLError as e:
        out["problems"].append(f"連不上：{e.reason}")
        return out
    out["bytes"] = len(data)
    fmt, dims = _image_dims(data[:262144])
    out["format"], out["dims"] = fmt, dims
    if fmt not in ("png", "jpeg"):
        out["problems"].append(f"不是 PNG／JPEG（{out['content_type']}）")
    if len(data) > MAX_IMAGE_BYTES:
        out["problems"].append(f"{len(data)/1048576:.1f} MB 超過 8 MB")
    if dims:
        w, h = dims
        if w < 320:
            out["problems"].append(f"寬 {w} 小於 320")
        if max(w / h, h / w) > 10:
            out["problems"].append("長寬比超過 10:1")
    return out


def content_hash(text, images, reply_text, topic):
    blob = json.dumps({"text": text, "images": images, "reply": reply_text or "",
                       "topic": topic or ""}, ensure_ascii=False, sort_keys=True)
    return hashlib.sha256(blob.encode("utf-8")).hexdigest()[:12]


def read_text(path_or_none, inline=None):
    if inline is not None:
        return inline
    if not path_or_none:
        return None
    return Path(path_or_none).read_text(encoding="utf-8").rstrip("\n")


def build_plan(args):
    text = read_text(args.text_file, args.text)
    if not text:
        raise SystemExit("❌ 要給 --text-file 或 --text")
    reply = read_text(args.reply_text_file, args.reply_text)
    images = args.image or []
    if len(images) > 20:
        raise SystemExit("❌ 輪播最多 20 張")
    problems = []
    n = meta_len(text)
    if n > MAX_CHARS:
        problems.append(f"主貼 {n} 字（Meta 算法）超過 {MAX_CHARS}")
    if len(links_in(text)) > MAX_LINKS:
        problems.append(f"主貼連結 {len(links_in(text))} 個超過 {MAX_LINKS}")
    if reply is not None:
        if meta_len(reply) > MAX_CHARS:
            problems.append(f"自回覆 {meta_len(reply)} 字超過 {MAX_CHARS}")
        if len(links_in(reply)) > MAX_LINKS:
            problems.append("自回覆連結超過 5 個")
    if args.topic and (len(args.topic) > 50 or re.search(r"[.&]", args.topic)):
        problems.append("主題標籤要 1–50 字、不能有句點或 &")
    if args.alt and len(args.alt) not in (0, len(images)):
        problems.append(f"--alt 要跟圖片一樣多（{len(images)} 張）")
    return {
        "text": text, "reply": reply, "images": images, "topic": args.topic,
        "alt": args.alt or [], "ai_label": args.ai_label,
        "media_type": "TEXT" if not images else ("IMAGE" if len(images) == 1 else "CAROUSEL"),
        "chars": n, "links": links_in(text), "reply_links": links_in(reply or ""),
        "paragraphs": len([p for p in text.split("\n\n") if p.strip()]),
        "hash": content_hash(text, images, reply, args.topic), "problems": problems,
    }


def print_plan(plan, image_checks=None):
    print(f"# 發文計畫  雜湊 {plan['hash']}")
    print(f"類型：{plan['media_type']}（{len(plan['images'])} 張圖）  主題：{plan['topic'] or '（無）'}"
          f"  AI 標示：{'開' if plan['ai_label'] else '關'}")
    print(f"主貼：{plan['chars']} / {MAX_CHARS} 字（Meta 算法），{plan['paragraphs']} 段，連結 {len(plan['links'])} 個")
    for u in plan["links"]:
        print(f"  連結 {u}")
    if plan["reply"] is not None:
        print(f"自回覆：{meta_len(plan['reply'])} 字，連結 {len(plan['reply_links'])} 個")
    for c in image_checks or []:
        dims = "×".join(map(str, c["dims"])) if c.get("dims") else "?"
        size = f"{c['bytes']/1048576:.1f} MB" if c.get("bytes") else "?"
        flag = "✓" if not c["problems"] else "❌ " + "、".join(c["problems"])
        print(f"  圖 {c.get('format') or '?'} {dims} {size} {flag}  {c['url']}")
    for p in plan["problems"]:
        print(f"❌ {p}")
    print("\n── 主貼全文 ──\n" + plan["text"])
    if plan["reply"] is not None:
        print("── 自回覆全文 ──\n" + plan["reply"])


# ────────────────── POST（只有這支腳本會用） ──────────────────

def api_post(path, data, token):
    body = dict(data)
    body["access_token"] = token
    url = f"{tr.API_BASE}/{tr.API_VERSION}{path}"
    req = urllib.request.Request(url, data=urllib.parse.urlencode(body).encode("utf-8"),
                                 method="POST", headers={"User-Agent": "taiwanmd-threads-post/0.1"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        try:
            err = json.loads(raw).get("error", {})
            msg = err.get("error_user_msg") or err.get("message") or raw[:200]
            raise tr.ApiError(tr._scrub(msg, token), err.get("code"), err.get("error_subcode")) from None
        except ValueError:
            kind = Unconfirmed if e.code >= 500 else tr.ApiError
            raise kind(tr._scrub(f"HTTP {e.code}: {raw[:200]}", token)) from None
    except (urllib.error.URLError, TimeoutError, OSError, http.client.HTTPException) as e:
        # 請求可能已經送到、只是回應沒回來，所以跟平台明確拒絕分開
        raise Unconfirmed(tr._scrub(f"連線失敗：{getattr(e, 'reason', e)}", token)) from None


class Unconfirmed(tr.ApiError):
    """不知道平台有沒有收到。"""


def publish_container(cid, token, tries=3, pause=5):
    """發佈容器。逾時或 5xx 就用同一個 creation_id 再送：已經發出去時，Meta 會回既有貼文的 id，不會多發一則
    （developers.facebook.com/documentation/threads/troubleshooting，2026-12-23 讀）。"""
    for i in range(1, tries + 1):
        try:
            pid = api_post("/me/threads_publish", {"creation_id": cid}, token).get("id")
            if pid:
                return pid
            last = Unconfirmed("平台有回應，但沒有給貼文 id")
        except Unconfirmed as e:
            last = e
        except tr.ApiError as e:
            if e.code not in (1, 2):  # 1、2 是 Meta 的暫時性錯誤，其他是明確拒絕
                raise
            last = Unconfirmed(str(e), e.code, e.subcode)
        if i < tries:
            print(f"  … 沒有確認到結果，用同一個容器再送（{i}/{tries - 1}）：{last}", file=sys.stderr)
            time.sleep(pause)
    raise last


def wait_container(cid, token, label, timeout=300):
    t0 = time.time()
    while True:
        st = tr.api_get(f"/{cid}", {"fields": "id,status,error_message"}, token)
        status = st.get("status")
        if status in ("FINISHED", "PUBLISHED"):
            print(f"  ✓ {label} 容器 {cid} {status}（{time.time()-t0:.0f} 秒）")
            return status
        if status in ("ERROR", "EXPIRED"):
            raise tr.ApiError(f"{label} 容器 {status}：{st.get('error_message') or '（沒有說明）'}")
        if time.time() - t0 > timeout:
            raise tr.ApiError(f"{label} 容器等了 {timeout} 秒還是 {status}")
        time.sleep(4)


def create_main_container(plan, token):
    common = {}
    if plan["topic"]:
        common["topic_tag"] = plan["topic"]
    if plan["ai_label"]:
        common["is_made_with_ai"] = "true"
    if plan["media_type"] == "TEXT":
        r = api_post("/me/threads", {"media_type": "TEXT", "text": plan["text"], **common}, token)
        wait_container(r["id"], token, "主貼")
        return r["id"]
    if plan["media_type"] == "IMAGE":
        d = {"media_type": "IMAGE", "image_url": plan["images"][0], "text": plan["text"], **common}
        if plan["alt"]:
            d["alt_text"] = plan["alt"][0]
        r = api_post("/me/threads", d, token)
        wait_container(r["id"], token, "主貼（單圖）")
        return r["id"]
    children = []
    for i, url in enumerate(plan["images"]):
        d = {"media_type": "IMAGE", "image_url": url, "is_carousel_item": "true"}
        if plan["alt"]:
            d["alt_text"] = plan["alt"][i]
        r = api_post("/me/threads", d, token)
        children.append(r["id"])
        print(f"  建第 {i+1} 張圖容器 {r['id']}")
    for i, cid in enumerate(children):
        wait_container(cid, token, f"第 {i+1} 張圖")
    r = api_post("/me/threads", {"media_type": "CAROUSEL", "children": ",".join(children),
                                 "text": plan["text"], **common}, token)
    wait_container(r["id"], token, "輪播主貼")
    return r["id"]


def create_reply_container(text, reply_to, token):
    r = api_post("/me/threads", {"media_type": "TEXT", "text": text, "reply_to_id": reply_to}, token)
    wait_container(r["id"], token, "自回覆")
    return r["id"]


# ────────────────── 防重複 ──────────────────

def _norm(t):
    return re.sub(r"\s+", "", t or "")


def local_records(content_hash_):
    if not PUBLISH_LOG.exists():
        return []
    out = []
    for line in PUBLISH_LOG.read_text(encoding="utf-8").splitlines():
        try:
            rec = json.loads(line)
        except ValueError:
            continue
        if rec.get("hash") == content_hash_:
            out.append(rec)
    return out


def pending_container(content_hash_):
    """上次送出發佈、但沒確認到結果的容器。容器 24 小時失效，超過 23 小時就不再接續。"""
    pending = None
    for rec in local_records(content_hash_):
        pending = rec if rec.get("kind") == "attempt" else None
    if not pending:
        return None
    at = datetime.strptime(pending["at"], "%Y-%m-%d %H:%M").replace(tzinfo=tr.TPE)
    return pending["creation_id"] if datetime.now(tr.TPE) - at < timedelta(hours=23) else None


def already_published(plan, token):
    for rec in reversed(local_records(plan["hash"])):
        if rec.get("post_id"):
            return f"本機紀錄 {PUBLISH_LOG} 已有同雜湊：{rec.get('permalink') or rec['post_id']}"
    resp = tr.api_get("/me/threads", {"fields": "id,text,permalink,timestamp", "limit": 25}, token)
    for p in resp.get("data", []):
        if _norm(p.get("text")) == _norm(plan["text"]):
            return f"帳號最近 25 則已有同內容：{p.get('permalink')}"
    return None


def _now():
    return datetime.now(tr.TPE).strftime("%Y-%m-%d %H:%M")


def log_published(rec):
    PUBLISH_LOG.parent.mkdir(parents=True, exist_ok=True)
    with PUBLISH_LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")


# ────────────────── 發佈後檢查 ──────────────────

def logged_out_check(permalink):
    """不帶任何登入去開貼文網址，看外人看不看得到、og:description 有沒有內文。"""
    try:
        req = urllib.request.Request(permalink, headers={"User-Agent": UA, "Accept-Language": "zh-TW"})
        with urllib.request.urlopen(req, timeout=30) as r:
            html = r.read().decode("utf-8", "replace")
            status = r.status
    except urllib.error.HTTPError as e:
        return {"status": e.code, "og_description": None}
    m = re.search(r'<meta[^>]+property="og:description"[^>]+content="([^"]*)"', html) or \
        re.search(r'<meta[^>]+content="([^"]*)"[^>]+property="og:description"', html)
    return {"status": status, "og_description": m.group(1) if m else None}


def verify_post(post_id, plan_text, token):
    p = tr.api_get(f"/{post_id}", {"fields": "id,permalink,shortcode,text,media_type,timestamp"}, token)
    p["text_matches"] = _norm(p.get("text")) == _norm(plan_text)
    p["paragraphs"] = len([x for x in (p.get("text") or "").split("\n\n") if x.strip()])
    return p


# ────────────────── 指令 ──────────────────

def _token_or_exit():
    return tr.get_token()


def cmd_plan(args):
    plan = build_plan(args)
    checks = [check_image(u) for u in plan["images"]]
    print_plan(plan, checks)
    bad = plan["problems"] or any(c["problems"] for c in checks)
    print(f"\n{'❌ 有問題，先修再發' if bad else '✓ 檢查通過'}。發佈時帶 --confirm {plan['hash']}")
    return 1 if bad else 0


def cmd_containers(args):
    plan = build_plan(args)
    if plan["problems"]:
        print_plan(plan)
        return 1
    token = _token_or_exit()
    print(f"# 只建容器、不發佈（雜湊 {plan['hash']}）")
    try:
        cid = create_main_container(plan, token)
        print(f"主貼容器 {cid} 可發佈。沒有呼叫 threads_publish，外人看不到；容器放著約 24 小時後自動失效。")
        if args.reply_to and plan["reply"] is not None:
            rid = create_reply_container(plan["reply"], args.reply_to, token)
            print(f"自回覆容器 {rid}（回覆對象 {args.reply_to}）可發佈，同樣沒有發佈。")
    except tr.ApiError as e:
        print(f"❌ {e} {tr.token_hint(e)}", file=sys.stderr)
        return 1
    return 0


def cmd_publish(args):
    plan = build_plan(args)
    if plan["problems"]:
        print_plan(plan)
        return 1
    if args.confirm != plan["hash"]:
        print(f"❌ --confirm 跟內容雜湊對不上（內容雜湊 {plan['hash']}）。先跑 plan 看過全文再發。", file=sys.stderr)
        return 1
    checks = [check_image(u) for u in plan["images"]]
    if any(c["problems"] for c in checks):
        print_plan(plan, checks)
        return 1
    token = _token_or_exit()
    dup = already_published(plan, token)
    if dup:
        print(f"❌ 不發：{dup}", file=sys.stderr)
        return 1

    print(f"# 發佈 雜湊 {plan['hash']}")
    base = {"hash": plan["hash"], "spore_id": args.spore_id, "slug": args.slug,
            "media_type": plan["media_type"], "images": len(plan["images"])}
    cid = pending_container(plan["hash"])
    sent = bool(cid)
    try:
        if cid:
            print(f"  接續上次沒確認到結果的容器 {cid}")
        else:
            cid = create_main_container(plan, token)
            time.sleep(5)
            log_published({**base, "at": _now(), "kind": "attempt", "creation_id": cid})
            sent = True
        post_id = publish_container(cid, token)
    except Unconfirmed as e:
        if not sent:
            print(f"❌ 主貼沒有發出去，還在準備圖文就斷線了：{e}", file=sys.stderr)
            return 1
        print(f"❌ 不確定主貼有沒有發出去：{e}", file=sys.stderr)
        print(f"   容器 {cid} 已記在 {PUBLISH_LOG}。先看帳號；沒看到就重跑同一個指令，會接著用同一個容器，不會多發。",
              file=sys.stderr)
        return 1
    except tr.ApiError as e:
        if sent:
            log_published({**base, "at": _now(), "kind": "rejected", "creation_id": cid})
        print(f"❌ 主貼沒有發出去：{e} {tr.token_hint(e)}", file=sys.stderr)
        return 1
    rec = {**base, "at": _now(), "post_id": post_id}
    log_published(rec)  # 先記再讀回：讀回失敗也不會忘記這則已經發了
    print(f"✓ 主貼已發佈（id {post_id}）")
    main = {}
    try:
        main = verify_post(post_id, plan["text"], token)
        log_published({**rec, "kind": "verified", "permalink": main.get("permalink")})
        print(f"  {main.get('permalink')}")
        print(f"  內文一致：{'是' if main['text_matches'] else '否 ⚠️'}，段落 {main['paragraphs']}／{plan['paragraphs']}")
    except (tr.ApiError, OSError) as e:
        print(f"  ⚠️ 已經發出去了，但讀不回來核對：{e}。不要重發，到帳號上看。", file=sys.stderr)

    failed_reply = False
    if plan["reply"] is not None:
        try:
            rcid = create_reply_container(plan["reply"], post_id, token)
            time.sleep(3)
            reply_id = publish_container(rcid, token)
            log_published({**rec, "kind": "reply", "reply_id": reply_id})
            print(f"✓ 自回覆已發佈（id {reply_id}）")
            try:
                reply = verify_post(reply_id, plan["reply"], token)
                print(f"  {reply.get('permalink')}（內文一致：{'是' if reply['text_matches'] else '否 ⚠️'}）")
            except (tr.ApiError, OSError) as e:
                print(f"  ⚠️ 自回覆發出去了，但讀不回來核對：{e}", file=sys.stderr)
        except tr.ApiError as e:
            failed_reply = True
            print(f"❌ 主貼已發佈，但自回覆沒有確認成功：{e} {tr.token_hint(e)}", file=sys.stderr)
            print("   不要重發主貼。先看主貼底下有沒有回覆，沒有才手動補。", file=sys.stderr)

    if not main.get("permalink"):
        return 1
    lo = logged_out_check(main.get("permalink"))
    seen = lo["og_description"] and _norm(plan["text"].split("\n")[0])[:8] in _norm(lo["og_description"])
    print(f"  登出狀態開貼文：HTTP {lo['status']}，og:description {'有內文 ✓' if seen else '沒看到內文 ⚠️（用瀏覽器登出再確認）'}")
    if args.slug and args.spore_id:
        print("\n記進 spore-log（確認成品沒問題再跑）：")
        print(f"python3 scripts/tools/spore-db.py add-spore --id {args.spore_id} "
              f"--date {datetime.now(tr.TPE):%Y-%m-%d} --platform threads --slug {args.slug} "
              f"--url {main.get('permalink')}")
    return 1 if failed_reply else 0


def add_post_args(p):
    p.add_argument("--text-file", help="主貼全文檔（UTF-8）")
    p.add_argument("--text", help="主貼全文（短文用）")
    p.add_argument("--image", action="append", help="圖片公開網址，可重複；1 張＝單圖，2–20 張＝輪播")
    p.add_argument("--alt", action="append", help="圖片替代文字，跟 --image 一樣多")
    p.add_argument("--topic", default="台灣", help="主題標籤，預設「台灣」；給空字串就不放")
    p.add_argument("--reply-text-file", help="自回覆全文檔")
    p.add_argument("--reply-text", help="自回覆全文")
    p.add_argument("--ai-label", action="store_true", help="打開 Threads 的 AI 生成內容標示")


def main():
    ap = argparse.ArgumentParser(description="Threads 官方 API 發文試做")
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("setup", help="存發文權杖（隱藏輸入）")
    s.add_argument("--long-lived", action="store_true")
    sub.add_parser("whoami")
    sub.add_parser("refresh")
    p = sub.add_parser("plan", help="只檢查，不碰 Threads")
    add_post_args(p)
    c = sub.add_parser("containers", help="建容器不發佈")
    add_post_args(c)
    c.add_argument("--reply-to", help="測自回覆權限用：拿一則既有貼文的媒體 id 建回覆容器（不發佈）")
    b = sub.add_parser("publish", help="真的發佈")
    add_post_args(b)
    b.add_argument("--confirm", required=True, help="plan 印出的內容雜湊")
    b.add_argument("--slug", help="孢子對應文章 slug（印 add-spore 指令用）")
    b.add_argument("--spore-id", type=int, help="孢子編號（印 add-spore 指令用）")
    args = ap.parse_args()
    return {"setup": tr.cmd_setup, "whoami": tr.cmd_whoami, "refresh": tr.cmd_refresh,
            "plan": cmd_plan, "containers": cmd_containers, "publish": cmd_publish}[args.cmd](args)


if __name__ == "__main__":
    sys.exit(main())
