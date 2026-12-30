#!/usr/bin/env python3
"""
citation-score.py — 一篇文章引用的來源，加權算出「專業引用分」

為什麼存在（2026-12-30）：哲宇要每個來源有信任指數，再依文章實際引用的來源加權，
算出一個分數。設計與兩種用法（A 案併入文章等級／B 案獨立顯示）在
reports/design-professional-citation-score-2026-12-30.md。這支只量、不改任何檔案。

資料來源（一份 SSOT，人讀機讀共用）：根目錄 SOURCES.md
  - §四 4.1 表：等級 → 權重（高／中／低）
  - §四 4.2 表：網域 → 名稱、等級（「平台」＝照發布者歸類）
  - §二、§三 裡的連結：清單機構的網域，用來判斷「指定」

判準（零判斷，可重算）：
  1. 文章：只看腳註定義行 `[^N]: [標題](網址)` 的第一個連結（同 self-citation-check.py），
     而且正文要真的有 `[^N]`；定義了卻沒人引用的腳註不計（防止在文末堆一串腳註）。
     研究稿（--research，或檔案沒有腳註時自動切換）：看 `【來源】網址 — 說明` 行。
  2. 去重：web.archive.org 存檔先還原成原網址；網址正規化（去 http/https、www、m.、結尾斜線、#、utm_ 參數；youtu.be 轉
     youtube.com/watch?v=）後同一網址只算一次。
  3. 分級：網域查 4.2 表，最長比對勝出；平台網址看標題開頭有沒有表上的機構名稱，
     有就照那家機構，沒有算低。表上沒有的網域印「未列」，權重照低算。本站網址不計。
  4. 防灌量：除了第 1 條，同一來源單位（表上同一列；未列的以網域為單位）最多計 5 筆。
  5. 專業引用分 = 100 × Σ權重 ÷（計入筆數 + 3）。分母多加 3 筆零分，
     來源少的文章拿不到高分；腳註再多，分數也不會超過平均權重 × 100。
  6. 指定來源占比（去重後、不設上限）兩種口徑都印：網域口徑看網址，發布者口徑另把
     平台上清單機構的自製內容算進來。

用法：
  python3 scripts/tools/citation-score.py knowledge/Art/魔法阿媽.md
  python3 scripts/tools/citation-score.py reports/research/2026-12/魔法阿媽-優先來源試跑.md --research
  python3 scripts/tools/citation-score.py knowledge/Art/*.md --summary   # 每篇一行
  加 --json 輸出機器可讀結果

exit: 0（量測不是閘門）／2（讀不到 SOURCES.md 或輸入檔）
"""
import argparse
import json
import re
import sys
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlparse

ROOT = Path(__file__).resolve().parents[2]
SOURCES = ROOT / "SOURCES.md"

PER_UNIT_CAP = 5
PRIOR_EMPTY = 3
SELF_HOSTS = {"taiwan.md"}

FOOTNOTE_RE = re.compile(r"^\[\^([^\]]+)\]:\s*(.*)$")
LINK_RE = re.compile(r"\[([^\]]*)\]\((https?://[^)\s]+)\)")
BARE_URL_RE = re.compile(r"https?://[^\s)｜>\]]+")
RESEARCH_RE = re.compile(r"【來源】\s*(https?://[^\s｜]+)\s*(?:[—–-]+\s*)?(.*)$")


def norm_host(host: str) -> str:
    host = host.lower().split(":")[0]
    for pre in ("www.", "m."):
        if host.startswith(pre):
            host = host[len(pre):]
    return host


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


def section(text: str, head_prefix: str) -> str:
    m = re.search(r"^## " + re.escape(head_prefix) + r".*?$(.*?)(?=^## |\Z)", text, re.M | re.S)
    return m.group(1) if m else ""


def table_rows(block: str):
    for line in block.splitlines():
        line = line.strip()
        if not line.startswith("|") or re.match(r"^\|[\s\-|:]+\|$", line):
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        yield cells


def load_registry():
    if not SOURCES.exists():
        print(f"❌ 讀不到 {SOURCES}", file=sys.stderr)
        sys.exit(2)
    text = SOURCES.read_text(encoding="utf-8")
    sec4 = section(text, "四")
    weights = {}
    m41 = re.search(r"### 4\.1.*?(?=^### )", sec4, re.M | re.S)
    for cells in table_rows(m41.group(0) if m41 else ""):
        if len(cells) >= 2 and cells[0] in ("高", "中", "低"):
            try:
                weights[cells[0]] = float(cells[1])
            except ValueError:
                pass
    domains = []
    m42 = re.search(r"### 4\.2.*", sec4, re.S)
    for cells in table_rows(m42.group(0) if m42 else ""):
        if len(cells) < 4 or cells[0] in ("網域",):
            continue
        dom, names, grade = cells[0].lower(), cells[1], cells[2]
        if grade not in ("高", "中", "低", "平台"):
            continue
        aliases = [] if names in ("—", "-", "") else [n.strip() for n in names.split("／") if n.strip()]
        domains.append({"domain": dom, "name": aliases[0] if aliases else dom,
                        "aliases": aliases, "grade": grade, "type": cells[3]})
    listed = set()
    for head in ("二", "三"):
        for _t, url in LINK_RE.findall(section(text, head)):
            h = norm_host(urlparse(url).netloc)
            if h:
                listed.add(h)
    if not weights or not domains:
        print("❌ SOURCES.md §四 讀不到權重表或網域表", file=sys.stderr)
        sys.exit(2)
    return weights, domains, listed


def match_domain(host: str, domains):
    best = None
    for d in domains:
        dom = d["domain"]
        hit = (host.endswith(dom) and dom.startswith(".")) or host == dom or host.endswith("." + dom)
        if hit and (best is None or len(dom.lstrip(".")) > len(best["domain"].lstrip("."))):
            best = d
    return best


def match_publisher(title: str, domains):
    t = title.strip().lstrip("《〈[").strip()
    best = None
    for d in domains:
        if d["grade"] == "平台":
            continue
        for a in d["aliases"]:
            if t.startswith(a) and (best is None or len(a) > best[1]):
                best = (d, len(a))
    return best[0] if best else None


def is_listed(host: str, listed) -> bool:
    return any(host == h or host.endswith("." + h) for h in listed)


def extract(path: Path, research: bool):
    lines = path.read_text(encoding="utf-8").splitlines()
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
        lst = is_listed(host, listed)
        out.update(grade="低", unit=host, unit_name=host, listed_domain=lst,
                   listed_publisher=lst, note="未列，權重照低算，請補進 SOURCES.md §四 4.2")
        out["unlisted"] = True
    out["weight"] = weights.get(out["grade"], 0.0)
    return out


def score_file(path: Path, research: bool, weights, domains, listed):
    items, no_url, mode = extract(path, research)
    if not items:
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
    grades = {g: sum(1 for r in scored if r["grade"] == g) for g in ("高", "中", "低")}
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


def print_detail(res):
    print(f"# {res['file']}（{'腳註' if res['mode'] == 'footnote' else '研究稿【來源】行'}）")
    print()
    print("| # | 等級 | 權重 | 來源單位 | 指定（網域／發布者） | 計入 | 網址 |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    for r in res["rows"]:
        ref = r["ref"] + (("＝" + "、".join(r["dups"])) if r["dups"] else "")
        lst = f"{'指定' if r['listed_domain'] else '補充'}／{'指定' if r['listed_publisher'] else '補充'}"
        cnt = "是" if r["counted"] else ("否（本站）" if r["grade"] == "本站" else f"否（同單位超過 {PER_UNIT_CAP} 筆）")
        note = f"（{r['note']}）" if r.get("note") else ""
        print(f"| {ref} | {r['grade']} | {r['weight']:.1f} | {r['unit_name']}{note} | {lst} | {cnt} | {r['url']} |")
    print()
    g = res["grades"]
    unit = "腳註" if res["mode"] == "footnote" else "【來源】行"
    print(f"{unit} {res['footnotes']} 條，去重後 {res['unique']} 筆，計分 {res['scored']} 筆"
          f"（高 {g['高']}／中 {g['中']}／低 {g['低']}），同單位上限擋下 {res['capped']} 筆，計入 {res['counted']} 筆")
    if res["uncited"]:
        print(f"正文沒有引用、未計：{'、'.join(res['uncited'])}")
    if res["no_url"]:
        print(f"沒有網址、未計：{'、'.join(res['no_url'])}")
    if res["unlisted"]:
        print(f"未列網域（照低算，請補表）：{'、'.join(res['unlisted'])}")
    print(f"加權平均 {res['weighted_avg']}（計入來源權重的平均 × 100）")
    print(f"專業引用分 {res['score']}（＝100 × Σ權重 ÷（計入筆數 + {PRIOR_EMPTY}））")
    print(f"指定來源占比（網域口徑）：指定 {res['listed_domain']}／採用 {res['scored']}（去重後）＝ {res['listed_domain_pct']}%")
    print(f"指定來源占比（發布者口徑）：指定 {res['listed_publisher']}／採用 {res['scored']}（去重後）＝ {res['listed_publisher_pct']}%")


def main():
    ap = argparse.ArgumentParser(description="專業引用分：依 SOURCES.md 信任等級加權文章的腳註來源")
    ap.add_argument("files", nargs="+")
    ap.add_argument("--research", action="store_true", help="讀研究稿【來源】行，不讀腳註")
    ap.add_argument("--summary", action="store_true", help="每篇一行")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    weights, domains, listed = load_registry()
    results = []
    for f in a.files:
        p = Path(f)
        if not p.is_file():
            print(f"❌ 讀不到 {f}", file=sys.stderr)
            sys.exit(2)
        results.append(score_file(p, a.research, weights, domains, listed))
    if a.json:
        print(json.dumps(results if len(results) > 1 else results[0], ensure_ascii=False, indent=2))
        return
    for res in results:
        if a.summary:
            g = res["grades"]
            print(f"{res['score']:5.1f}  計入 {res['counted']:3d}  高{g['高']:3d} 中{g['中']:3d} 低{g['低']:3d}"
                  f"  未列 {len(res['unlisted']):2d}  指定 {res['listed_domain_pct']:5.1f}%  {res['file']}")
        else:
            print_detail(res)
            print()


if __name__ == "__main__":
    main()
