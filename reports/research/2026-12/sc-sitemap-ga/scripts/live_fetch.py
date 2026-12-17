import json, sys, re, random, collections, time, urllib.request, concurrent.futures as cf
sys.path.insert(0, "/private/tmp/claude-501/s/451292465464/scratchpad/a")
from classify import classify
from urllib.parse import unquote
sm = [json.loads(l) for l in open("/private/tmp/claude-501/s/187856153695/scratchpad/analysis/raw/sitemap-urls.jsonl")]
full, rest = [], []
for r in sm:
    l, t = classify(r["path"])
    if l != "zh-TW" and (t.startswith("other:") or t in ("category-hub", "elections", "terminology-hub", "home")): full.append((r, l, t))
    else: rest.append((r, l, t))
random.seed(1217)
samp = random.sample(rest, 200)
targets = [("full",) + x for x in full] + [("rand",) + x for x in samp]
print("targets", len(targets), "full", len(full))
HAN = re.compile(r"[一-鿿]")
def strip(html):
    m = re.search(r"<main[\s\S]*?</main>", html) or re.search(r"<body[\s\S]*</body>", html)
    s = m.group(0) if m else html
    s = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    return re.sub(r"\s+", " ", s)
class NoRedir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedir)
def fetch(t):
    kind, r, l, ty = t
    url = r["loc"]
    rec = {"kind": kind, "loc": url, "lang": l, "type": ty}
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "taiwanmd-site-audit/1.0 (+https://taiwan.md)"})
        try:
            resp = opener.open(req, timeout=30); status = resp.status; body = resp.read().decode("utf-8", "replace"); loc = None
        except urllib.error.HTTPError as e:
            status = e.code; body = e.read().decode("utf-8", "replace") if e.code < 500 else ""; loc = e.headers.get("Location")
        rec["status"] = status; rec["location"] = loc
        m = re.search(r'<meta[^>]+name=["\']robots["\'][^>]*content=["\']([^"\']+)', body, re.I)
        rec["robots"] = m.group(1) if m else None
        m = re.search(r'<link[^>]+rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', body, re.I)
        rec["canonical"] = m.group(1) if m else None
        m = re.search(r'<html[^>]+lang=["\']([^"\']+)', body, re.I)
        rec["html_lang"] = m.group(1) if m else None
        rec["hreflang_n"] = len(re.findall(r'rel=["\']alternate["\'][^>]+hreflang', body, re.I))
        m = re.search(r"<title>([^<]*)</title>", body); rec["title"] = (m.group(1) if m else "")[:120]
        txt = strip(body); n = len(txt)
        rec["text_len"] = n
        rec["han_ratio"] = round(len(HAN.findall(txt)) / max(n, 1), 3)
        rec["refresh"] = bool(re.search(r'http-equiv=["\']refresh', body, re.I))
    except Exception as e:
        rec["error"] = str(e)[:200]
    return rec
out = []
with cf.ThreadPoolExecutor(8) as ex:
    for i, rec in enumerate(ex.map(fetch, targets)):
        out.append(rec)
        if i % 100 == 0: print(i, rec.get("status"), rec["loc"][-50:], flush=True)
json.dump({"fetched_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "sitemap_snapshot": "2026-12-17T11:04+0800", "rows": out},
          open("/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga/reports/research/2026-12/sc-sitemap-ga/live-fetch-sample.json", "w"), ensure_ascii=False, indent=0)
print("done", len(out))
