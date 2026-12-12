#!/usr/bin/env python3
"""fetch-sc-pages.py — Search Console 逐頁日帳：每天一份結算快照，每月一份歸戶彙總。

為什麼（2026-12-13）：fetch-search-console.py 每天抓的是「近 7 天合計」，一天一個
窗口、窗口互相重疊，問不出「這頁這三十天怎麼變」；page 列也沒歸戶，同一篇的中文、
十二語譯本、英文別名、沒尾斜線的網址各算各的。12-13 凌晨查 GA4 才發現一個無頭瀏覽器
爬蟲灌了一個半月沒人知道——資料從哪來、落在哪頁，要能逐頁、逐日回頭查。

兩層存放：
  日帳（本地，不進 git）  ~/.config/taiwan-md/cache/sc-pages/daily/YYYY-MM-DD.json.gz
      一天一檔，只收 SC 結算完（dataState=final）的日子。內容是原始列：
        pages       [page]          完整的逐網址數字（含 #錨點列）
        pageDevice  [page, device]  ⚠️ 只有「看得到查詢」的那部分（12-10：150,934／218,239 曝光）
        pageQuery   [page, query]   同上，帶進來的查詢
        totals      無維度的全站數字（跟 SC 介面頂端同一個數）
      約 0.3–0.5 MB／天（gzip）。SC 自己只留 16 個月，日帳是之後唯一的原始紀錄。
  月彙總（git）  data/search-console/pages-YYYY-MM.json
      按文章歸戶（scripts/tools/lib/sc_urls.py）後的逐日點擊／曝光／排名，加上本月的
      網址拆分（語言、別名、redirect、沒尾斜線、#錨點）與可疑流量旗標。一篇一行。
      當月檔每天刷新幾乎每一行都會變（逐日陣列多一格、月合計跟著變），等於整檔重寫：
      12 月第 9 天到第 10 天 2,202 行裡變了 2,171 行。滿月約 1 MB；每日資料刷新本來
      就重寫約 34 MB（articles.json 17 MB 等），這份的量級可忽略。

用法:
  python3 scripts/tools/fetch-sc-pages.py                # 增量：補齊近 35 天缺的日子，重抓最後 2 個結算日
  python3 scripts/tools/fetch-sc-pages.py --days 90      # 回填（上限 16 個月）
  python3 scripts/tools/fetch-sc-pages.py --rollup-only  # 不連網，用本地日帳重算月彙總（別名／redirect 更新後）
  python3 scripts/tools/fetch-sc-pages.py --dry-run      # 只列要抓哪幾天

接在資料刷新哪一步：fetch-sense-data.sh 的 [3c]（SC 7 天快照、365 天全站逐日之後；
非致命，失敗只少今天這一格）。見 docs/pipelines/DATA-REFRESH-PIPELINE.md。

查一篇：python3 scripts/tools/sc-query.py --article 周杰倫
"""
from __future__ import annotations

import argparse
import gzip
import json
import os
import sys
import tempfile
from collections import defaultdict
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
REPO = TOOLS.parents[1]
sys.path.insert(0, str(TOOLS))
sys.path.insert(0, str(TOOLS / "lib"))

LEDGER_DIR = Path.home() / ".config" / "taiwan-md" / "cache" / "sc-pages" / "daily"
ROLLUP_DIR = REPO / "data" / "search-console"
SCHEMA = 1
SC_RETENTION_DAYS = 486  # SC 保留約 16 個月

# 可疑流量旗標：桌機佔比極高、幾乎沒人點、曝光夠大。2026-12-04～10 量到 13 頁、約 27 萬曝光
# （全站 1,676,511 的 16%），/en/culture/pixnet/ 單頁 188,085、99.9% 桌機、查詢裡有字面上的「*」。
# 原因未證實（可能是自動化排名查詢）；這裡只標記，數字照收不剔除，讓報表能同時給含／不含兩個版本。
# 點擊用比率不用「等於 0」：pixnet 十一月 127 萬曝光有 3 個點擊，零點擊規則會整個月漏掉它。
# 0.05% 約是全站點擊率（0.71%）的十四分之一。
# 點擊與曝光用網址本身的 page 列（完整）；桌機比例只能用 page×device 列，那是「看得到查詢」
# 的子集（12-10 只帶到 1,715 點擊裡的 689），拿它算點擊率會把有人點的頁誤標成沒人點。
FLAG_MIN_IMPRESSIONS = 1000  # 網址本身的曝光
FLAG_MIN_SAMPLE = 500  # 裝置樣本至少這麼多，桌機比例才可信
FLAG_DESKTOP_SHARE = 0.95
FLAG_MAX_CTR = 0.0005


def is_flagged(page_impressions, page_clicks, sample_impressions, sample_desktop):
    """desktopNoClick：網址曝光夠大、點擊率 <0.05%（page 列），桌機 ≥95%（裝置樣本）。sc-query 同一條規則。"""
    if page_impressions < FLAG_MIN_IMPRESSIONS or sample_impressions < FLAG_MIN_SAMPLE:
        return False
    return (sample_desktop / sample_impressions >= FLAG_DESKTOP_SHARE
            and page_clicks < page_impressions * FLAG_MAX_CTR)


# ── 日帳 ─────────────────────────────────────────────────────────────────────


def day_path(ledger_dir: Path, d: str) -> Path:
    return Path(ledger_dir) / f"{d}.json.gz"


def ledger_dates(ledger_dir: Path) -> list[str]:
    p = Path(ledger_dir)
    if not p.is_dir():
        return []
    return sorted(f.name[:10] for f in p.glob("????-??-??.json.gz"))


def read_day(ledger_dir: Path, d: str) -> dict | None:
    f = day_path(ledger_dir, d)
    if not f.is_file():
        return None
    with gzip.open(f, "rt", encoding="utf-8") as fh:
        return json.load(fh)


def write_day(ledger_dir: Path, rec: dict) -> Path:
    """原子寫入；同一天重抓就整檔取代（不疊加）。"""
    ledger_dir = Path(ledger_dir)
    ledger_dir.mkdir(parents=True, exist_ok=True)
    out = day_path(ledger_dir, rec["date"])
    fd, tmp = tempfile.mkstemp(dir=str(ledger_dir), suffix=".tmp")
    with os.fdopen(fd, "wb") as raw, gzip.GzipFile(fileobj=raw, mode="wb", mtime=0) as gz:
        gz.write(json.dumps(rec, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
    os.replace(tmp, out)
    return out


def _r(x, nd=2):
    return round(float(x or 0), nd)


def day_record(d, site, totals_row, page_rows, device_rows, query_rows, query_truncated=False):
    """API 原始列 → 一天的日帳紀錄（陣列形式省空間）。"""
    t = totals_row or {}
    return {
        "schema": SCHEMA,
        "date": d,
        "site": site,
        "dataState": "final",
        "fetchedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "totals": {
            "clicks": int(t.get("clicks", 0)),
            "impressions": int(t.get("impressions", 0)),
            "position": _r(t.get("position")),
        },
        "pages": [[r["keys"][0], int(r["clicks"]), int(r["impressions"]), _r(r["position"])]
                  for r in page_rows],
        "pageDevice": [[r["keys"][0], r["keys"][1], int(r["clicks"]), int(r["impressions"]),
                        _r(r["position"])] for r in device_rows],
        "pageQuery": [[r["keys"][0], r["keys"][1], int(r["clicks"]), int(r["impressions"]),
                       _r(r["position"])] for r in query_rows],
        "limits": {
            "pages": len(page_rows),
            "pageDevice": len(device_rows),
            "pageQuery": len(query_rows),
            "pageQueryTruncated": bool(query_truncated),
        },
    }


def fetch_day(d: str, max_query_rows: int) -> dict:
    from lib.sense_client import sc_query, sc_site_url

    site = sc_site_url()
    q = lambda dims, limit=0: sc_query(dims, d, d, row_limit=limit, data_state="final")  # noqa: E731
    totals = (q([], 1) or [{}])[0]
    pages = q(["page"])
    devices = q(["page", "device"])
    queries = q(["page", "query"], max_query_rows)
    truncated = max_query_rows > 0 and len(queries) >= max_query_rows
    return day_record(d, site, totals, pages, devices, queries, truncated)


# ── 月彙總 ───────────────────────────────────────────────────────────────────


def _pos(posw, imp):
    return round(posw / imp, 1) if imp else 0


def build_month(month: str, days: list[dict], resolver) -> dict:
    """同一個月的日帳 → 歸戶後的月彙總。days 依日期排序、每天一筆。"""
    from sc_urls import rollup_rows

    days = sorted(days, key=lambda r: r["date"])
    dates = [r["date"] for r in days]
    n = len(dates)
    pages: dict[str, dict] = {}
    site = {k: [0] * n for k in ("clicks", "impressions", "pageRowClicks",
                                  "pageRowImpressions", "anchorImpressions")}
    site["position"] = [0] * n
    # 旗標以單一網址判斷（同一篇的 ko 譯本有點擊，不該把 en 譯本的桌機零點擊洗掉）
    dev_by_url: dict[str, dict] = defaultdict(lambda: {"DESKTOP": 0, "MOBILE": 0, "TABLET": 0,
                                                       "clicks": 0, "impressions": 0})
    url_daily: dict[str, list[int]] = {}
    url_clicks: dict[str, int] = defaultdict(int)
    url_key: dict[str, str] = {}

    for di, rec in enumerate(days):
        t = rec.get("totals") or {}
        site["clicks"][di] = t.get("clicks", 0)
        site["impressions"][di] = t.get("impressions", 0)
        site["position"][di] = _r(t.get("position"), 1)
        rows = [tuple(r) for r in rec.get("pages", [])]
        site["pageRowClicks"][di] = sum(r[1] for r in rows)
        site["pageRowImpressions"][di] = sum(r[2] for r in rows)
        for url, c, i, _p in rows:
            url_daily.setdefault(url, [0] * n)[di] += i
            url_clicks[url] += c
        buckets = rollup_rows(rows, resolver)
        for key, b in buckets.items():
            e = pages.get(key)
            if e is None:
                e = pages[key] = {"kind": b["kind"], "c": [0] * n, "i": [0] * n, "pw": [0.0] * n,
                                  "ac": [0] * n, "ai": [0] * n, "split": {}}
            e["c"][di] += b["clicks"]
            e["i"][di] += b["impressions"]
            e["pw"][di] += b["posw"]
            e["ac"][di] += b["aclicks"]
            e["ai"][di] += b["aimpressions"]
            site["anchorImpressions"][di] += b["aimpressions"]
            for label, (c, i, pw) in b["variants"].items():
                s = e["split"].setdefault(label, [0, 0, 0.0])
                s[0] += c
                s[1] += i
                s[2] += pw
        # 裝置拆分（只有看得到查詢的那部分，用比例判斷，不拿來當總量）
        for url, device, c, i, _p in rec.get("pageDevice", []):
            dv = dev_by_url[url]
            dv[device] = dv.get(device, 0) + i
            dv["clicks"] += c
            dv["impressions"] += i

    out_pages = {}
    for key in sorted(pages):
        e = pages[key]
        if not any(e["i"]) and not any(e["c"]) and not any(e["ai"]) and not any(e["ac"]):
            continue
        row = {
            "kind": e["kind"],
            "c": e["c"],
            "i": e["i"],
            "p": [_pos(pw, i) for pw, i in zip(e["pw"], e["i"])],
        }
        if any(e["ac"]) or any(e["ai"]):
            row["ac"] = e["ac"]
            row["ai"] = e["ai"]
        row["split"] = {lb: [v[0], v[1], _pos(v[2], v[1])]
                        for lb, v in sorted(e["split"].items(), key=lambda kv: (-kv[1][1], kv[0]))}
        out_pages[key] = row

    flags = []
    for url, dv in dev_by_url.items():
        imp = dv["impressions"]
        if url not in url_daily or not is_flagged(sum(url_daily[url]), url_clicks[url], imp, dv["DESKTOP"]):
            continue
        share = dv["DESKTOP"] / imp
        nrm, res = resolver.resolve_url(url)
        if nrm.anchor:
            continue
        flags.append({
            "key": res.key,
            "path": nrm.path,
            "lang": res.lang,
            "rule": "desktopNoClick",
            "impressions": sum(url_daily[url]),
            "clicks": url_clicks[url],
            "deviceSampleImpressions": imp,
            "desktopShare": round(share, 3),
            "_url": url,
        })
    flags.sort(key=lambda f: (-f["impressions"], f["path"]))
    site["flaggedImpressions"] = [sum(url_daily[f["_url"]][di] for f in flags) for di in range(n)]
    for f in flags:
        del f["_url"]

    return {
        "schema": SCHEMA,
        "month": month,
        "site": days[0].get("site") if days else None,
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "fetch-sc-pages.py ← ~/.config/taiwan-md/cache/sc-pages/daily/ (dataState=final)",
        "dates": dates,
        "fields": {
            "c/i/p": "逐日：點擊／曝光／平均排名（曝光加權，0＝當天沒曝光）；只算正文網址，不含 #錨點",
            "ac/ai": "逐日：#錨點（搜尋結果下的跳轉連結）點擊／曝光。曝光跟正文同框，不要加進 i；點擊不重複，文章點擊＝c＋ac",
            "split": "本月合計按網址種類拆：[點擊, 曝光, 平均排名]；標籤＝語言[/alias|/redirect][/noslash]，'#'＝錨點",
            "site.clicks/impressions": "全站無維度數字（SC 介面頂端那個）；page 列加總另記 pageRow*，兩者不必相等",
            "flags": "desktopNoClick：單一網址本月 ≥1000 曝光、點擊率 <0.05%（page 列），裝置樣本 ≥500 且桌機 ≥95%。符合規則不等於證實是機器；只標記不剔除。siteDaily.flaggedImpressions＝這些網址的逐日曝光",
        },
        "siteDaily": site,
        "flags": flags,
        "pages": out_pages,
    }


def dump_rollup(rollup: dict) -> str:
    """一篇一行的 JSON：diff 時看得出是哪幾篇變了；不交給 prettier 展開（見 .prettierignore）。"""
    head = {k: v for k, v in rollup.items() if k != "pages"}
    lines = ["{"]
    for k, v in head.items():
        lines.append(f"{json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))},")
    lines.append('"pages":{')
    items = list(rollup["pages"].items())
    for idx, (k, v) in enumerate(items):
        sep = "," if idx < len(items) - 1 else ""
        lines.append(f"{json.dumps(k, ensure_ascii=False)}:"
                     f"{json.dumps(v, ensure_ascii=False, separators=(',', ':'))}{sep}")
    lines.append("}}")
    return "\n".join(lines) + "\n"


def rollup_path(out_dir: Path, month: str) -> Path:
    return Path(out_dir) / f"pages-{month}.json"


def write_month(out_dir: Path, month: str, ledger_dir: Path, resolver, force=False) -> tuple[str, dict | None]:
    """用本地日帳重算一個月。既有彙總有日帳沒有的日子 → 不覆寫（免得換機器時丟資料）。"""
    dates = [d for d in ledger_dates(ledger_dir) if d.startswith(month)]
    if not dates:
        return "no-ledger", None
    out = rollup_path(out_dir, month)
    if out.is_file() and not force:
        try:
            old_dates = set(json.loads(out.read_text(encoding="utf-8")).get("dates") or [])
        except (OSError, json.JSONDecodeError):
            old_dates = set()
        missing = sorted(old_dates - set(dates))
        if missing:
            return f"skip: 本地日帳缺 {len(missing)} 天（{missing[0]}…），先 --days 回填再重算", None
    days = [read_day(ledger_dir, d) for d in dates]
    rollup = build_month(month, [d for d in days if d], resolver)
    Path(out_dir).mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=str(out_dir), suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        f.write(dump_rollup(rollup))
    os.chmod(tmp, 0o644)
    os.replace(tmp, out)
    return "written", rollup


# ── 主流程 ───────────────────────────────────────────────────────────────────


def plan_dates(final_end: str, days: int, have: set[str], refetch: int) -> list[str]:
    """要抓哪幾天：窗口內日帳沒有的，加上最後 refetch 個結算日（SC 偶爾回頭修正）。"""
    end = date.fromisoformat(final_end)
    days = max(1, min(days, SC_RETENTION_DAYS))
    window = [(end - timedelta(days=k)).isoformat() for k in range(days)][::-1]
    tail = set(window[-refetch:]) if refetch > 0 else set()
    return [d for d in window if d not in have or d in tail]


def main(argv=None):
    ap = argparse.ArgumentParser(description="Search Console 逐頁日帳＋月彙總")
    ap.add_argument("--days", type=int, default=35, help="回看幾個結算日（上限 486≈16 個月）")
    ap.add_argument("--refetch", type=int, default=2, help="每次重抓最後幾個結算日")
    ap.add_argument("--max-query-rows", type=int, default=100000, help="每天 page×query 列上限（0＝不設限）")
    ap.add_argument("--ledger-dir", default=str(LEDGER_DIR))
    ap.add_argument("--out-dir", default=str(ROLLUP_DIR))
    ap.add_argument("--rollup-only", action="store_true", help="不連網，只用本地日帳重算月彙總")
    ap.add_argument("--force", action="store_true", help="既有彙總有日帳沒有的日子也照樣覆寫")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)

    ledger_dir, out_dir = Path(a.ledger_dir), Path(a.out_dir)
    if not a.rollup_only:
        from lib.sense_client import reexec_in_venv
        reexec_in_venv()
    from sc_urls import Resolver

    touched: set[str] = set()
    if a.rollup_only:
        touched = {d[:7] for d in ledger_dates(ledger_dir)}
        if not touched:
            print(f"❌ 本地日帳是空的：{ledger_dir}", file=sys.stderr)
            return 1
    else:
        from lib.sense_client import sc_last_final_date
        final_end = sc_last_final_date()
        if not final_end:
            print("❌ 查不到 SC 結算日（API 沒回資料）", file=sys.stderr)
            return 1
        todo = plan_dates(final_end, a.days, set(ledger_dates(ledger_dir)), a.refetch)
        print(f"🔎 SC 結算到 {final_end}；要抓 {len(todo)} 天"
              + (f"（{todo[0]} → {todo[-1]}）" if todo else ""), file=sys.stderr)
        if a.dry_run:
            print("\n".join(todo))
            return 0
        failed = []
        for d in todo:
            try:
                rec = fetch_day(d, a.max_query_rows)
            except Exception as e:  # noqa: BLE001
                failed.append(d)
                print(f"   ⚠️  {d}: {type(e).__name__}: {str(e)[:160]}", file=sys.stderr)
                continue
            f = write_day(ledger_dir, rec)
            touched.add(d[:7])
            lim = rec["limits"]
            print(f"   ✅ {d}: {rec['totals']['clicks']:,} 點擊／{rec['totals']['impressions']:,} 曝光；"
                  f"{lim['pages']:,} 網址、{lim['pageQuery']:,} 頁×查詢"
                  f"{'（截斷）' if lim['pageQueryTruncated'] else ''}；{f.stat().st_size / 1024:.0f} KB",
                  file=sys.stderr)
        if failed and len(failed) == len(todo):
            print(f"❌ {len(failed)} 天全部失敗，月彙總不動", file=sys.stderr)
            return 1

    resolver = Resolver()
    skipped = []
    for month in sorted(touched):
        status, rollup = write_month(out_dir, month, ledger_dir, resolver, force=a.force)
        if rollup is None:
            skipped.append(month)
            print(f"⚠️  {month}: {status}", file=sys.stderr)
            continue
        size = rollup_path(out_dir, month).stat().st_size
        kinds = defaultdict(int)
        for v in rollup["pages"].values():
            kinds[v["kind"]] += 1
        print(f"✅ {rollup_path(out_dir, month).relative_to(REPO) if rollup_path(out_dir, month).is_relative_to(REPO) else rollup_path(out_dir, month)}"
              f"：{len(rollup['dates'])} 天、{kinds['article']} 篇文章＋{kinds['page']} 頁"
              f"＋{kinds['unresolved']} 個疑似 404；旗標 {len(rollup['flags'])}；{size / 1024:.0f} KB")
    if skipped:
        # 非零才會讓 fetch-sense-data.sh 的 [3c] 印出警告，不然 grep '^✅' 會把它吞掉
        print(f"❌ {len(skipped)} 個月彙總沒有更新：{', '.join(skipped)}", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    sys.exit(main())
