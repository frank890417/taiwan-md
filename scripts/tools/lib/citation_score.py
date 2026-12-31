"""
citation_score — 專業引用分的計算核心。

尺在兩處：等級、權重、網域名單在 data/sources/registry.json（讀取、格式檢查、最長比對在
lib/source_registry.py，這裡只 import）；「指定來源」清單在 SOURCES.md §二、§三。

CLI 是 scripts/tools/citation-score.py；普查（article_health/census.py 的 B 級門檻）與
網站建置（citation-score.py --site-out → src/data/citation-scores.json）都 import 這一份，
三個出口讀同一把尺。判準全文見 citation-score.py 檔頭與
reports/design-professional-citation-score-2026-12-30.md。
"""
from __future__ import annotations

import re
import sys
from functools import lru_cache
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlparse

from . import source_registry as sr
from .source_registry import (  # noqa: F401  舊呼叫端從這裡拿
    REGISTRY, ROOT, SOURCES, RegistryError, match_domain, match_publisher, norm_host,
)

PER_UNIT_CAP = 5
PRIOR_EMPTY = 3
SELF_HOSTS = {"taiwan.md"}
UNLISTED = "未列"          # 4.2 表上沒有的網域：等級另記，不混進「低」
UNLISTED_WEIGHT_AS = "低"  # 未列的權重照這一級算
GRADES = ("高", "中", "低", UNLISTED)

FOOTNOTE_RE = re.compile(r"^\[\^([^\]]+)\]:\s*(.*)$")
LINK_RE = re.compile(r"\[([^\]]*)\]\((https?://[^)\s]+)\)")
BARE_URL_RE = re.compile(r"https?://[^\s)｜>\]]+")
RESEARCH_RE = re.compile(r"【來源】\s*(https?://[^\s｜]+)\s*(?:[—–-]+\s*)?(.*)$")


def norm_url(url: str) -> str:
    u = urlparse(url.strip().rstrip(".,，。、"))
    host = norm_host(u.netloc)
    path = u.path.rstrip("/")
    query = [(k, v) for k, v in parse_qsl(u.query, keep_blank_values=True)
             if not k.lower().startswith("utm_")]
    if host == "youtu.be":
        host, query, path = "youtube.com", [("v", path.strip("/"))], "/watch"
    if host == "youtube.com" and path == "/watch":
        query = [(k, v) for k, v in query if k == "v"]
    q = urlencode(query)
    return host + path + (("?" + q) if q else "")


def load_registry():
    """（權重, 網域列, 指定來源網域）。名單檔或 SOURCES.md 讀不到、格式不對就丟 RegistryError。"""
    data = sr.load()
    return sr.weights(data), sr.domains(data), sr.designated_hosts()


def is_listed(host: str, listed) -> bool:
    return any(host == h or host.endswith("." + h) for h in listed)


def extract(path, research: bool, text: str | None = None):
    if text is None:
        text = Path(path).read_text(encoding="utf-8")
    lines = text.splitlines()
    items, no_url = [], []
    if not research:
        for ln in lines:
            m = FOOTNOTE_RE.match(ln)
            if not m:
                continue
            lm = LINK_RE.search(m.group(2))
            if lm:
                items.append({"ref": m.group(1), "title": lm.group(1), "url": lm.group(2)})
            else:
                bu = BARE_URL_RE.search(m.group(2))
                if bu:
                    items.append({"ref": m.group(1), "title": m.group(2)[:40], "url": bu.group(0)})
                else:
                    no_url.append(m.group(1))
        if items or no_url:
            body = "\n".join(ln for ln in lines if not FOOTNOTE_RE.match(ln))
            for it in items:
                it["cited"] = f"[^{it['ref']}]" in body
            return items, no_url, "footnote"
    n = 0
    for ln in lines:
        m = RESEARCH_RE.search(ln)
        if m:
            n += 1
            items.append({"ref": str(n), "title": m.group(2).strip(), "url": m.group(1)})
    return items, no_url, "research"


ARCHIVE_RE = re.compile(r"^https?://(?:www\.)?web\.archive\.org/web/[^/]+/(https?://.+)$")


def unwrap_archive(url: str):
    m = ARCHIVE_RE.match(url.strip())
    return (m.group(1), True) if m else (url, False)


def classify(item, weights, domains, listed):
    real, archived = unwrap_archive(item["url"])
    host = norm_host(urlparse(real).netloc)
    out = dict(item, host=host)
    if archived:
        out = classify(dict(item, url=real), weights, domains, listed)
        out["url"] = item["url"]
        out["note"] = ("存檔，照原網址；" + out.get("note", "")).rstrip("；")
        return out
    if host in SELF_HOSTS or host.endswith(".taiwan.md"):
        out.update(grade="本站", weight=0.0, unit="taiwan.md", unit_name="本站",
                   listed_domain=False, listed_publisher=False, note="本站，不計分")
        return out
    d = match_domain(host, domains)
    note = ""
    if d and d["grade"] == "平台":
        pub = match_publisher(item["title"], domains)
        if pub:
            out.update(grade=pub["grade"], unit=pub["domain"], unit_name=pub["name"],
                       listed_domain=False,
                       listed_publisher=is_listed(pub["domain"].lstrip("."), listed),
                       note=f"{host} 上的機構內容，照發布者")
        else:
            out.update(grade="低", unit=host, unit_name=host, listed_domain=False,
                       listed_publisher=False, note=f"{host} 上傳，發布者不在表上")
    elif d:
        lst = is_listed(host, listed)
        unit = host if d["domain"].startswith(".") else d["domain"]
        name = host if d["domain"].startswith(".") else d["name"]
        out.update(grade=d["grade"], unit=unit, unit_name=name,
                   listed_domain=lst, listed_publisher=lst, note=note)
    else:
        # 表上沒有的網域是「還沒分級」，跟「分過、判定為低」是兩件事：等級另記「未列」，
        # 網站顯示「未分級」；權重照低算（算法不變，見 SOURCES.md §四 4.2）。
        lst = is_listed(host, listed)
        out.update(grade=UNLISTED, unit=host, unit_name=host, listed_domain=lst,
                   listed_publisher=lst, note="未列，權重照低算，請補進 data/sources/registry.json")
        out["unlisted"] = True
    out["weight"] = weights.get(UNLISTED_WEIGHT_AS if out["grade"] == UNLISTED else out["grade"], 0.0)
    return out


def score_file(path, research: bool, weights, domains, listed, text: str | None = None, quiet: bool = False):
    items, no_url, mode = extract(path, research, text)
    if not items and not quiet:
        print(f"⚠️ {path}：沒有腳註，也沒有【來源】行，分數記 0", file=sys.stderr)
    uncited = [it["ref"] for it in items if it.get("cited") is False]
    items = [it for it in items if it.get("cited", True)]
    seen, rows = {}, []
    for it in items:
        key = norm_url(unwrap_archive(it["url"])[0])
        if key in seen:
            seen[key]["dups"].append(it["ref"])
            continue
        c = classify(it, weights, domains, listed)
        c["key"], c["dups"] = key, []
        seen[key] = c
        rows.append(c)
    scored = [r for r in rows if r["grade"] != "本站"]
    per_unit = {}
    for r in sorted(scored, key=lambda r: -r["weight"]):
        per_unit.setdefault(r["unit"], 0)
        per_unit[r["unit"]] += 1
        r["counted"] = per_unit[r["unit"]] <= PER_UNIT_CAP
    for r in rows:
        r.setdefault("counted", False)
    counted = [r for r in scored if r["counted"]]
    total_w = sum(r["weight"] for r in counted)
    score = round(100 * total_w / (len(counted) + PRIOR_EMPTY), 1) if counted else 0.0
    avg = round(100 * total_w / len(counted), 1) if counted else 0.0
    n = len(scored)
    ld = sum(1 for r in scored if r["listed_domain"])
    lp = sum(1 for r in scored if r["listed_publisher"])
    grades = {g: sum(1 for r in scored if r["grade"] == g) for g in GRADES}
    return {
        "file": str(path), "mode": mode, "footnotes": len(items),
        "unique": len(rows), "scored": n, "counted": len(counted),
        "capped": n - len(counted), "no_url": no_url, "uncited": uncited,
        "unlisted": sorted({r["host"] for r in scored if r.get("unlisted")}),
        "grades": grades, "weighted_avg": avg, "score": score,
        "listed_domain": ld, "listed_publisher": lp,
        "listed_domain_pct": round(100 * ld / n, 1) if n else 0.0,
        "listed_publisher_pct": round(100 * lp / n, 1) if n else 0.0,
        "rows": rows,
    }


@lru_cache(maxsize=1)
def registry():
    """load_registry 的快取版（普查一次跑上千篇，名單只讀一次）。"""
    return load_registry()


def score_text(text: str, research: bool = False) -> dict:
    """直接對文字算分（普查用：已經讀好的 body）。"""
    weights, domains, listed = registry()
    return score_file("<text>", research, weights, domains, listed, text=text, quiet=True)
