#!/usr/bin/env python3
"""sc-query.py — Search Console 查詢 CLI（ANALYSIS-PIPELINE Stage 1 原料）

用法:
  # 一篇文章（路徑／網址／knowledge 路徑／中英文標題都行）：曝光、點擊、排名、趨勢、網址拆分、查詢
  sc-query.py --article 周杰倫
  sc-query.py --article /en/culture/pixnet/ --days 60
  sc-query.py --article People/周杰倫.md --source api      # 不靠本地日帳，直接問 SC
  sc-query.py --article 'jay chou' --json

  # Computex 頁的查詢詞（page contains filter）
  sc-query.py --dims query --filter 'page~Computex' --start 2026-05-22 --end 2026-06-05

  # 全站 top pages 近 14 天
  sc-query.py --dims page --start 14d --end today --limit 30

filter: dimension~value (contains) / dimension=value (equals) / dimension!value (notContains)
  dimensions: query / page / device / country / searchAppearance / date
日期: YYYY-MM-DD / today / NNd（→ N 天前）。
輸出: 表格（key... clicks impr ctr% pos）；--json / --save。

--article 的資料來源（--source auto 依序挑第一個有資料的）：
  ledger  本地日帳 ~/.config/taiwan-md/cache/sc-pages/daily/（fetch-sc-pages.py 每天落一份）
  rollup  git 裡的月彙總 data/search-console/pages-YYYY-MM.json（逐日數字有，網址拆分是月合計、沒有查詢）
  api     即時問 SC（16 個月內），用正規表達式一次撈這篇的所有網址
歸戶規則：scripts/tools/lib/sc_urls.py（十三語、英文別名、舊網址、沒尾斜線、#錨點合成一篇）。

來源: 2026-06-05 ANALYSIS-PIPELINE 造橋；2026-12-13 加 --article（逐頁、紀錄）。
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys
from collections import defaultdict
from datetime import date, timedelta

TOOLS = pathlib.Path(__file__).resolve().parent
REPO = TOOLS.parents[1]
sys.path.insert(0, str(TOOLS))
sys.path.insert(0, str(TOOLS / "lib"))

LEDGER_DIR = pathlib.Path.home() / ".config" / "taiwan-md" / "cache" / "sc-pages" / "daily"
ROLLUP_DIR = REPO / "data" / "search-console"
SPARK = "▁▂▃▄▅▆▇█"


def norm_date(d):
    if d == "today":
        return date.today().isoformat()
    m = re.match(r"^(\d+)d(aysAgo)?$", d)
    if m:
        return (date.today() - timedelta(days=int(m.group(1)))).isoformat()
    return d


def parse_filter(s):
    for op, name in (("~", "contains"), ("!", "notContains"), ("=", "equals")):
        if op in s:
            dim, _, expr = s.partition(op)
            return {"dimension": dim.strip(), "operator": name, "expression": expr.strip()}
    raise ValueError(f"bad filter (need ~/!/=): {s}")


# ── --article：資料收集 ──────────────────────────────────────────────────────


def _window(end: str, days: int) -> list[str]:
    e = date.fromisoformat(end)
    return [(e - timedelta(days=k)).isoformat() for k in range(days)][::-1]


class Acc:
    """一篇文章在一段窗口內的累計：逐日、網址拆分、裝置、查詢。"""

    def __init__(self, dates, detail_from=0):
        self.dates = list(dates)
        self.idx = {d: i for i, d in enumerate(self.dates)}
        # 逐日數字整段都收（要比前一段）；網址拆分、裝置、查詢只收當期窗口
        self.detail_from = detail_from
        n = len(self.dates)
        self.c, self.i, self.pw = [0] * n, [0] * n, [0.0] * n
        self.ac, self.ai = [0] * n, [0] * n
        self.covered = [False] * n
        self.variants = {}  # path or label → [label, clicks, imp, posw, n_urls]
        self.device = defaultdict(int)
        self.device_clicks = 0
        self.url_device = defaultdict(lambda: defaultdict(int))
        self.queries = defaultdict(lambda: [0, 0, 0.0])
        self.query_imp = 0
        self.split_is_monthly = False

    def in_detail(self, d):
        return self.idx[d] >= self.detail_from

    def add_page(self, d, n, r, c, i, p):
        from sc_urls import variant_label
        k = self.idx[d]
        self.covered[k] = True
        if n.anchor:
            self.ac[k] += c
            self.ai[k] += i
        else:
            self.c[k] += c
            self.i[k] += i
            self.pw[k] += p * i
        if k < self.detail_from:
            return
        if n.anchor:
            v = self.variants.setdefault("#", ["#", 0, 0, 0.0, set()])
        else:
            label = variant_label(n, r)
            v = self.variants.setdefault(n.path + "|" + label, [label, 0, 0, 0.0, set()])
        v[1] += c
        v[2] += i
        v[3] += p * i
        v[4].add(n.path + ("#" + n.anchor if n.anchor else ""))

    def totals(self, sl=None):
        rng = range(len(self.dates)) if sl is None else sl
        c = sum(self.c[k] for k in rng)
        ac = sum(self.ac[k] for k in rng)
        i = sum(self.i[k] for k in rng)
        pw = sum(self.pw[k] for k in rng)
        return {"clicks": c + ac, "bodyClicks": c, "anchorClicks": ac, "impressions": i,
                "anchorImpressions": sum(self.ai[k] for k in rng),
                "ctr": round((c + ac) / i * 100, 2) if i else 0.0,
                "position": round(pw / i, 1) if i else None,
                "days": sum(1 for k in rng if self.covered[k])}


def collect_ledger(acc: Acc, key: str, resolver, ledger_dir=LEDGER_DIR) -> int:
    import gzip
    cache = {}

    def res(url):
        if url not in cache:
            cache[url] = resolver.resolve_url(url)
        return cache[url]

    got = 0
    for d in acc.dates:
        f = pathlib.Path(ledger_dir) / f"{d}.json.gz"
        if not f.is_file():
            continue
        with gzip.open(f, "rt", encoding="utf-8") as fh:
            rec = json.load(fh)
        got += 1
        acc.covered[acc.idx[d]] = True
        for url, c, i, p in rec.get("pages", []):
            n, r = res(url)
            if r.key == key:
                acc.add_page(d, n, r, c, i, p)
        if not acc.in_detail(d):
            continue
        for url, dev, c, i, _p in rec.get("pageDevice", []):
            n, r = res(url)
            if r.key == key and not n.anchor:
                acc.device[dev] += i
                acc.device_clicks += c
                acc.url_device[n.path][dev] += i
                acc.url_device[n.path]["_clicks"] += c
        for url, q, c, i, p in rec.get("pageQuery", []):
            n, r = res(url)
            if r.key == key and not n.anchor:
                e = acc.queries[q]
                e[0] += c
                e[1] += i
                e[2] += p * i
                acc.query_imp += i
    return got


def collect_rollup(acc: Acc, key: str, rollup_dir=ROLLUP_DIR) -> int:
    months = sorted({d[:7] for d in acc.dates})
    got = 0
    acc.split_is_monthly = True
    for m in months:
        f = pathlib.Path(rollup_dir) / f"pages-{m}.json"
        if not f.is_file():
            continue
        roll = json.loads(f.read_text(encoding="utf-8"))
        page = roll.get("pages", {}).get(key)
        for j, d in enumerate(roll.get("dates", [])):
            if d not in acc.idx:
                continue
            k = acc.idx[d]
            acc.covered[k] = True
            got += 1
            if not page:
                continue
            acc.c[k] += page["c"][j]
            acc.i[k] += page["i"][j]
            acc.pw[k] += page["p"][j] * page["i"][j]
            if "ac" in page:
                acc.ac[k] += page["ac"][j]
                acc.ai[k] += page["ai"][j]
        if page:
            for label, (c, i, p) in page.get("split", {}).items():
                v = acc.variants.setdefault(label, [label, 0, 0, 0.0, set()])
                v[1] += c
                v[2] += i
                v[3] += p * i
                v[4].add(f"{m} 月合計")
    return got


def article_regex(resolver, key: str, anchors: bool = True) -> str:
    """這篇所有已知網址的 SC page 正規表達式（RE2），含沒尾斜線；anchors=True 再含 #錨點。"""
    from sc_urls import encode_path
    pieces = sorted({re.escape(encode_path(p).rstrip("/")) for _l, p, _v in resolver.urls_for(key)})
    tail = r"/?(#.*)?$" if anchors else r"/?$"
    return r"^https?://(www\.)?taiwan\.md(" + "|".join(pieces) + ")" + tail


def collect_api(acc: Acc, key: str, resolver, query_limit=200) -> int:
    from lib.sense_client import sc_query
    flt = [{"dimension": "page", "operator": "includingRegex", "expression": article_regex(resolver, key)}]
    start, end = acc.dates[0], acc.dates[-1]
    rows = sc_query(["date", "page"], start, end, dim_filters=flt, row_limit=0, data_state="final")
    for k in range(len(acc.dates)):
        acc.covered[k] = True  # API 在窗口內沒列＝那天真的 0
    for r in rows:
        d, url = r["keys"]
        if d not in acc.idx:
            continue
        n, rr = resolver.resolve_url(url)
        acc.add_page(d, n, rr, int(r["clicks"]), int(r["impressions"]), float(r["position"]))
    collect_api_queries(acc, resolver, key, query_limit)
    dstart = acc.dates[acc.detail_from]
    for r in sc_query(["page", "device"], dstart, end, dim_filters=flt, row_limit=0, data_state="final"):
        n, _ = resolver.resolve_url(r["keys"][0])
        if n.anchor:
            continue
        acc.device[r["keys"][1]] += int(r["impressions"])
        acc.device_clicks += int(r["clicks"])
        acc.url_device[n.path][r["keys"][1]] += int(r["impressions"])
        acc.url_device[n.path]["_clicks"] += int(r["clicks"])
    return len(acc.dates)


def collect_api_queries(acc: Acc, resolver, key, query_limit=200):
    """當期窗口的查詢：只看正文網址（不含 #錨點）的 page×query 列，按查詢加總。

    跟日帳同一個口徑。不用 [query]＋page 過濾：那樣錨點列也算進去，議員制度 14 天的
    查詢曝光加起來是正文曝光的 2.8 倍。
    """
    from lib.sense_client import sc_query
    flt = [{"dimension": "page", "operator": "includingRegex",
            "expression": article_regex(resolver, key, anchors=False)}]
    rows = sc_query(["page", "query"], acc.dates[acc.detail_from], acc.dates[-1], dim_filters=flt,
                    row_limit=0, data_state="final")
    for r in rows:
        e = acc.queries[r["keys"][1]]
        e[0] += int(r["clicks"])
        e[1] += int(r["impressions"])
        e[2] += float(r["position"]) * int(r["impressions"])
        acc.query_imp += int(r["impressions"])


def ledger_last_date(ledger_dir=LEDGER_DIR):
    p = pathlib.Path(ledger_dir)
    ds = sorted(f.name[:10] for f in p.glob("????-??-??.json.gz")) if p.is_dir() else []
    return ds[-1] if ds else None


def rollup_last_date(rollup_dir=ROLLUP_DIR):
    p = pathlib.Path(rollup_dir)
    for f in sorted(p.glob("pages-????-??.json"), reverse=True) if p.is_dir() else []:
        ds = json.loads(f.read_text(encoding="utf-8")).get("dates") or []
        if ds:
            return ds[-1]
    return None


def flags_for(acc: Acc):
    """跟 fetch-sc-pages.py 月彙總同一條規則（is_flagged），只是窗口換成這次查的天數。"""
    import importlib.util
    spec = importlib.util.spec_from_file_location("fetch_sc_pages", TOOLS / "fetch-sc-pages.py")
    fp = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(fp)
    # 網址本身的點擊／曝光（當期、正文列；有尾斜線與沒尾斜線的歸同一個 path）
    page_tot = defaultdict(lambda: [0, 0])
    for vkey, v in acc.variants.items():
        if vkey == "#":
            continue
        t = page_tot[vkey.split("|", 1)[0]]
        t[0] += v[1]
        t[1] += v[2]
    out = []
    for path, dv in acc.url_device.items():
        imp = sum(v for k, v in dv.items() if not k.startswith("_"))
        clicks, page_imp = page_tot.get(path, (0, 0))
        if fp.is_flagged(page_imp, clicks, imp, dv.get("DESKTOP", 0)):
            out.append({"path": path, "impressions": page_imp, "clicks": clicks,
                        "deviceSampleImpressions": imp,
                        "desktopShare": round(dv["DESKTOP"] / imp, 3), "rule": "desktopNoClick"})
    return sorted(out, key=lambda f: -f["impressions"])


def build_report(key, resolver, days=30, end=None, source="auto", query_limit=20,
                 ledger_dir=LEDGER_DIR, rollup_dir=ROLLUP_DIR, compare=True):
    """--article 的資料本體（文字與 --json 都從這裡出）。"""
    if source == "auto":
        if ledger_last_date(ledger_dir):
            source = "ledger"
        elif rollup_last_date(rollup_dir):
            source = "rollup"
        else:
            source = "api"
    if end is None:
        end = {"ledger": lambda: ledger_last_date(ledger_dir),
               "rollup": lambda: rollup_last_date(rollup_dir),
               "api": lambda: None}[source]()
        if end is None:
            from lib.sense_client import sc_last_final_date
            end = sc_last_final_date()
    span = days * 2 if compare else days
    acc = Acc(_window(end, span), detail_from=span - days)
    collect = {"ledger": lambda: collect_ledger(acc, key, resolver, ledger_dir),
               "rollup": lambda: collect_rollup(acc, key, rollup_dir),
               "api": lambda: collect_api(acc, key, resolver, max(query_limit, 50))}[source]
    collect()
    if source == "rollup" and query_limit:
        # 月彙總沒有查詢；有網路就即時補，沒有就只列數字
        try:
            collect_api_queries(acc, resolver, key, max(query_limit, 50))
        except (Exception, SystemExit) as e:  # noqa: BLE001  沒憑證時 sense_client.fail() 會 sys.exit
            print(f"⚠️  查詢明細抓不到（{type(e).__name__}），只列數字", file=sys.stderr)

    cur = range(span - days, span)
    prev = range(0, span - days) if compare else None
    cur_t = acc.totals(cur)
    prev_t = acc.totals(prev) if compare else None
    variants = sorted(acc.variants.values(), key=lambda v: (-v[2], -v[1], v[0]))
    dev_total = sum(acc.device.values())
    queries = sorted(acc.queries.items(), key=lambda kv: (-kv[1][0], -kv[1][1], kv[0]))
    return {
        "key": key,
        "title": resolver.title(key),
        "source": source,
        "window": {"start": acc.dates[span - days], "end": acc.dates[-1], "days": days,
                   "daysWithData": cur_t["days"]},
        "urls": [{"lang": lg, "path": p, "via": v} for lg, p, v in resolver.urls_for(key)],
        "totals": cur_t,
        "previous": prev_t,
        "daily": [{"date": acc.dates[k], "clicks": acc.c[k] + acc.ac[k], "impressions": acc.i[k],
                   "position": round(acc.pw[k] / acc.i[k], 1) if acc.i[k] else None,
                   "covered": acc.covered[k]} for k in cur],
        "split": [{"label": v[0], "clicks": v[1], "impressions": v[2],
                   "position": round(v[3] / v[2], 1) if v[2] else None,
                   "urls": sorted(v[4])} for v in variants],
        "splitIsMonthly": acc.split_is_monthly,
        "devices": {k: v for k, v in sorted(acc.device.items(), key=lambda kv: -kv[1])},
        "deviceSampleImpressions": dev_total,
        "flags": flags_for(acc),
        "queries": [{"query": q, "clicks": c, "impressions": i,
                     "ctr": round(c / i * 100, 1) if i else 0.0,
                     "position": round(pw / i, 1) if i else None}
                    for q, (c, i, pw) in queries[:query_limit]],
        # 看得到查詢的曝光／正文曝光（同一口徑：正文網址的 page×query 列）
        "queryCoveragePct": round(acc.query_imp / cur_t["impressions"] * 100, 1) if cur_t["impressions"] else None,
    }


# ── --article：輸出 ──────────────────────────────────────────────────────────


def _pct(a, b):
    if not b:
        return "—"
    return f"{(a - b) / b * 100:+.0f}%"


def _cell(text, width):
    """依終端機顯示寬度截斷＋補空白（中日韓字佔兩格），表格才對得齊。"""
    import unicodedata
    out, w = [], 0
    for ch in str(text):
        cw = 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1
        if w + cw > width:
            break
        out.append(ch)
        w += cw
    return "".join(out) + " " * (width - w)


def sparkline(vals):
    vals = [v or 0 for v in vals]
    if not vals or max(vals) == 0:
        return SPARK[0] * len(vals)
    lo, hi = min(vals), max(vals)
    if hi == lo:
        return SPARK[3] * len(vals)
    return "".join(SPARK[min(7, int((v - lo) / (hi - lo) * 7 + 0.5))] for v in vals)


def render(rep) -> str:
    w, t, p = rep["window"], rep["totals"], rep["previous"]
    out = []
    out.append(f"📄 {rep['title']}｜{rep['key']}")
    langs = sorted({u["lang"] for u in rep["urls"] if u["via"] == "direct"})
    extra = [u for u in rep["urls"] if u["via"] not in ("direct", "page")]
    head = next((u["path"] for u in rep["urls"]), "")
    out.append(f"   網址：{head}　共 {len(langs)} 語"
               + (f"，另有別名／舊網址 {len(extra)} 條" if extra else ""))
    src = {"ledger": "本地日帳（每日結算快照）", "rollup": "git 月彙總", "api": "SC API 即時"}[rep["source"]]
    out.append(f"   窗口：{w['start']} → {w['end']}（{w['days']} 天，有資料 {w['daysWithData']} 天；來源：{src}）")
    out.append("")
    pos = t["position"] if t["position"] is not None else "—"
    out.append(f"   點擊 {t['clicks']:,}（正文 {t['bodyClicks']:,}＋錨點 {t['anchorClicks']:,}）｜"
               f"曝光 {t['impressions']:,}｜CTR {t['ctr']}%｜平均排名 {pos}")
    if t["anchorImpressions"]:
        out.append(f"   另有 #錨點曝光 {t['anchorImpressions']:,}（搜尋結果下的跳轉連結，跟正文同框，不加進曝光）")
    if p and p["days"]:
        ppos = p["position"] if p["position"] is not None else "—"
        out.append(f"   前 {w['days']} 天：點擊 {p['clicks']:,}｜曝光 {p['impressions']:,}｜排名 {ppos}"
                   f"（有資料 {p['days']} 天）→ 點擊 {_pct(t['clicks'], p['clicks'])}、"
                   f"曝光 {_pct(t['impressions'], p['impressions'])}")
    out.append("")
    daily = rep["daily"]
    imps = [d["impressions"] for d in daily]
    out.append(f"   逐日曝光 {sparkline(imps)}  （{min(imps):,}–{max(imps):,}）")
    out.append("   日期          點擊      曝光   排名")
    for d in daily:
        if not d["covered"]:
            out.append(f"   {d['date']}     （沒有資料）")
            continue
        dp = f"{d['position']:.1f}" if d["position"] is not None else "—"
        out.append(f"   {d['date']}  {d['clicks']:>5,}  {d['impressions']:>8,}  {dp:>5}")
    out.append("")
    monthly = "（窗口所在月份的月合計）" if rep["splitIsMonthly"] else f"（當期 {w['days']} 天）"
    out.append(f"   網址拆分{monthly}")
    out.append("   標籤                  點擊      曝光   排名  網址")
    for s in rep["split"]:
        sp = f"{s['position']:.1f}" if s["position"] is not None else "—"
        urls = s["urls"]
        u = urls[0] if len(urls) == 1 else f"{len(urls)} 條"
        out.append(f"   {s['label']:<18}  {s['clicks']:>6,}  {s['impressions']:>8,}  {sp:>5}  {u}")
    if rep["devices"]:
        tot = rep["deviceSampleImpressions"] or 1
        dv = "｜".join(f"{k} {v / tot * 100:.0f}%" for k, v in rep["devices"].items())
        out.append("")
        out.append(f"   裝置：{dv}（只算看得到查詢的那部分，{rep['deviceSampleImpressions']:,} 曝光）")
    for f in rep["flags"]:
        out.append(f"   ⚠️ 可疑：{f['path']} {f['clicks']} 點擊／{f['impressions']:,} 曝光、"
                   f"桌機 {f['desktopShare'] * 100:.1f}%（{f['rule']}；符合規則不等於證實是機器，數字未剔除）")
    if rep["queries"]:
        cov = rep["queryCoveragePct"]
        out.append("")
        out.append(f"   帶進來的查詢（看得到查詢的曝光佔 {cov}%；其餘被 SC 匿名化）")
        out.append("   查詢                              點擊      曝光    CTR   排名")
        for q in rep["queries"]:
            qp = f"{q['position']:.1f}" if q["position"] is not None else "—"
            out.append(f"   {_cell(q['query'], 32)}  {q['clicks']:>5,}  {q['impressions']:>8,}  "
                       f"{q['ctr']:>4}%  {qp:>5}")
    return "\n".join(out)


def run_article(a) -> int:
    from sc_urls import Resolver
    resolver = Resolver()
    keys = resolver.find(a.article)
    if not keys:
        print(f"❌ 找不到「{a.article}」：試試中文標題、/分類/slug/ 網址或 knowledge 路徑", file=sys.stderr)
        return 1
    if len(keys) > 1:
        print(f"❓「{a.article}」對到 {len(keys)} 篇，請說清楚是哪一篇：", file=sys.stderr)
        for k in keys[:25]:
            print(f"   {k}　{resolver.title(k)}", file=sys.stderr)
        if len(keys) > 25:
            print(f"   …還有 {len(keys) - 25} 篇", file=sys.stderr)
        return 2
    rep = build_report(keys[0], resolver, days=a.days, end=a.end and norm_date(a.end),
                       source=a.source, query_limit=a.queries, compare=not a.no_compare,
                       ledger_dir=pathlib.Path(a.ledger_dir), rollup_dir=pathlib.Path(a.rollup_dir))
    if a.save:
        pathlib.Path(a.save).parent.mkdir(parents=True, exist_ok=True)
        pathlib.Path(a.save).write_text(json.dumps(rep, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"💾 {a.save}", file=sys.stderr)
    print(json.dumps(rep, ensure_ascii=False, indent=2) if a.json else render(rep))
    return 0


def main():
    ap = argparse.ArgumentParser(description="Search Console query CLI")
    ap.add_argument("--article", default=None,
                    help="一篇文章：標題／網址／站內路徑／knowledge 路徑（見檔頭）")
    ap.add_argument("--days", type=int, default=30, help="--article 的窗口天數（預設 30，另比前一段同長度）")
    ap.add_argument("--source", choices=("auto", "ledger", "rollup", "api"), default="auto")
    ap.add_argument("--queries", type=int, default=20, help="--article 列幾個查詢")
    ap.add_argument("--no-compare", action="store_true", help="--article 不比前一段")
    ap.add_argument("--ledger-dir", default=str(LEDGER_DIR), help=argparse.SUPPRESS)
    ap.add_argument("--rollup-dir", default=str(ROLLUP_DIR), help=argparse.SUPPRESS)
    ap.add_argument("--dims", default="query", help="comma-separated: query/page/device/country/date/searchAppearance")
    ap.add_argument("--filter", action="append", default=[], help="dim~contains / dim=equals / dim!notContains (repeatable)")
    ap.add_argument("--start", default="28d")
    ap.add_argument("--end", default=None, help="結束日（--article 預設＝資料最後一個結算日；一般查詢預設 today）")
    ap.add_argument("--limit", type=int, default=100, help="列數（超過 25,000 自動翻頁）")
    ap.add_argument("--fresh", action="store_true", help="含還沒結算的最近一兩天（dataState=all）")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--save", default=None)
    a = ap.parse_args()

    from lib.sense_client import reexec_in_venv
    reexec_in_venv()

    if a.article:
        return run_article(a)

    from lib.sense_client import sc_query
    dims = [d.strip() for d in a.dims.split(",") if d.strip()]
    flt = [parse_filter(f) for f in a.filter] if a.filter else None
    end = norm_date(a.end or "today")
    rows = sc_query(dims, norm_date(a.start), end, dim_filters=flt, row_limit=a.limit,
                    data_state="all" if a.fresh else None)

    payload = {"meta": {"dims": dims, "start": norm_date(a.start), "end": end,
                        "filter": a.filter}, "rowCount": len(rows), "rows": rows}
    if a.save:
        pathlib.Path(a.save).parent.mkdir(parents=True, exist_ok=True)
        json.dump(payload, open(a.save, "w"), ensure_ascii=False, indent=2)
        print(f"💾 {a.save} ({len(rows)} rows)", file=sys.stderr)
    if a.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return 0

    print("  ".join(dims + ["clicks", "impr", "ctr%", "pos"]))
    for r in rows:
        keys = r.get("keys", [])
        print("  ".join(keys + [str(r["clicks"]), str(r["impressions"]),
                                f"{r['ctr']*100:.1f}", f"{r['position']:.1f}"]))
    print(f"\n({len(rows)} rows)", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
