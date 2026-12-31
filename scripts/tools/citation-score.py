#!/usr/bin/env python3
"""
citation-score.py — 一篇文章引用的來源，加權算出「專業引用分」

為什麼存在（2026-12-30）：哲宇要每個來源有信任指數，再依文章實際引用的來源加權，
算出一個分數。設計與兩種用法（A 案併入文章等級／B 案獨立顯示）在
reports/design-professional-citation-score-2026-12-30.md。這支只量、不改任何 knowledge/ 檔案。

資料來源：
  - data/sources/registry.json：等級 → 權重（高／中／低），網域 → 名稱、等級（「平台」＝照發布者歸類）、
    類型、理由、更新日期。讀取與格式檢查在 lib/source_registry.py；SOURCES.md §四 4.1／4.2 的表
    是從這份產生的（scripts/tools/source-registry.py --write-table）
  - SOURCES.md §二、§三 裡的連結：清單機構的網域，用來判斷「指定」

判準（零判斷，可重算）：
  1. 文章：只看腳註定義行 `[^N]: [標題](網址)` 的第一個連結（同 self-citation-check.py），
     而且正文要真的有 `[^N]`；定義了卻沒人引用的腳註不計（防止在文末堆一串腳註）。
     研究稿（--research，或檔案沒有腳註時自動切換）：看 `【來源】網址 — 說明` 行。
  2. 去重：web.archive.org 存檔先還原成原網址；網址正規化（去 http/https、www、m.、結尾斜線、#、utm_ 參數；youtu.be 轉
     youtube.com/watch?v=）後同一網址只算一次。
  3. 分級：網域查名單，最長比對勝出；平台網址看標題開頭有沒有表上的機構名稱，
     有就照那家機構，沒有算低。表上沒有的網域印「未列」（網站顯示「未分級」），權重照低算。本站網址不計。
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
  python3 scripts/tools/citation-score.py --site-out src/data/citation-scores.json
    # 網站建置用（npm run prebuild:citation）：掃全部中文文章，寫每篇的分數、全站分位與
    # 每條腳註的等級，文章頁腳註區照它顯示（B 案；哲宇 2026-12-30 選 A、B 兩個都要）
  python3 scripts/tools/citation-score.py --url https://www.pbs.org/newshour/x [--title 標題]
    # 寫稿時查單一網址：等級、比中名單哪一列、理由（平台網址要給 --title 才看得出發布者）
  python3 scripts/tools/citation-score.py --unlisted [--top 50]
    # 掃全站，依出現次數列出名單上沒有的網域與用到它的文章，給人補判
  python3 scripts/tools/citation-score.py --github --files-from changed.txt
    # CI 用（engineering-checks.yml 的 citation job）：只看清單裡網站顯示分數的中文文章，
    # 未列網域每筆印一條 GitHub ::warning 標在腳註那一行；只報警告、不擋上線

計算核心在 scripts/tools/lib/citation_score.py；普查 B 級（可轉正）的門檻（A 案）也 import 那一份。

exit: 0（量測不是閘門）／2（讀不到名單、名單格式不對、讀不到 SOURCES.md 或輸入檔）
"""
import argparse
import bisect
import json
import os
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib.citation_score import (  # noqa: E402
    FOOTNOTE_RE, PER_UNIT_CAP, PRIOR_EMPTY, REGISTRY, ROOT, SELF_HOSTS, UNLISTED, RegistryError, classify,
    is_listed, load_registry, match_domain, match_publisher, norm_host, score_file, unwrap_archive,
)

# 網站資料的等級代碼；u＝未列（名單上沒有），網站顯示「未分級」，權重仍照低算
GRADE_CODE = {"高": "h", "中": "m", "低": "l", UNLISTED: "u", "本站": "s"}


def site_articles():
    """全部中文文章（knowledge/{分類}/*.md，不含 _ 開頭的分類首頁）。"""
    sys.path.insert(0, str(ROOT / "scripts" / "tools" / "lib"))
    from categories import FOLDER_NAMES  # noqa: E402
    for folder in FOLDER_NAMES:
        d = ROOT / "knowledge" / folder
        if d.is_dir():
            for f in sorted(d.glob("*.md")):
                if not f.name.startswith("_"):
                    yield folder, f


def build_site_data(weights, domains, listed):
    """文章頁要的最小資料：分數、計入筆數、四類筆數（高／中／低／未列）、全站分位、每條腳註的等級。

    分位只拿非 About、有計分來源的文章當母體（About 是站務頁；零腳註的不顯示分數）。
    percentile＝本站分數嚴格低於這篇的文章占比（整數 %）。
    """
    rows = {}
    for folder, f in site_articles():
        res = score_file(f, False, weights, domains, listed, quiet=True)
        if res["mode"] != "footnote" or not res["counted"]:
            continue
        fn = {}
        for r in res["rows"]:
            code = GRADE_CODE.get(r["grade"], "l")
            for ref in [r["ref"], *r["dups"]]:
                fn[ref] = code
        g = res["grades"]
        rows[f"{folder}/{f.stem}".replace("\\", "/")] = {
            "s": res["score"], "n": res["counted"],
            "g": [g["高"], g["中"], g["低"], g[UNLISTED]], "fn": fn, "_about": folder == "About",
        }
    pool = sorted(v["s"] for v in rows.values() if not v["_about"])
    for v in rows.values():
        v["p"] = round(100 * bisect.bisect_left(pool, v["s"]) / len(pool)) if pool else 0
        del v["_about"]
    return {
        "generated": date.today().isoformat(),
        "rule": "SOURCES.md §四；reports/design-professional-citation-score-2026-12-30.md",
        "weights": weights, "pool": len(pool),
        "articles": dict(sorted(rows.items())),
    }


def lookup_url(url, title, weights, domains, listed):
    """單一網址：最後等級（跟算分同一條路徑），加上比中名單的哪一列。"""
    res = classify({"ref": "url", "title": title or "", "url": url}, weights, domains, listed)
    real, archived = unwrap_archive(url)
    host = norm_host(urlparse(real).netloc)
    row = None if host in SELF_HOSTS or host.endswith(".taiwan.md") else match_domain(host, domains)
    pub = match_publisher(title or "", domains) if row and row["grade"] == "平台" else None
    keep = ("domain", "aliases", "grade", "type", "reason", "updated")
    return {
        "url": url, "title": title or "", "host": host, "archived": archived,
        "grade": res["grade"], "weight": res["weight"], "note": res.get("note", ""),
        "row": {k: row[k] for k in keep} if row else None,
        "publisher_row": {k: pub[k] for k in keep} if pub else None,
        "designated": bool(res.get("listed_publisher")),
    }


def print_lookup(r):
    def row_line(d):
        names = "／".join(d["aliases"]) or "—"
        return f"{d['domain']}｜{names}｜{d['grade']}｜{d['type']}｜更新 {d['updated']}"
    print(f"網址：{r['url']}" + ("（web.archive.org 存檔，照原網址分級）" if r["archived"] else ""))
    print(f"網域：{r['host']}")
    print(f"等級：{r['grade']}（權重 {r['weight']:.1f}）")
    if r["grade"] == "本站":
        print("比中：本站網址，不分級、不計分")
    elif r["row"] is None:
        print(f"比中：名單上沒有這個網域，記「未列」（網站顯示「未分級」），權重照低算")
        print(f"      補判照 SOURCES.md §四 4.1 三個問題，補進 {REGISTRY.relative_to(ROOT)}")
    else:
        print(f"比中：{row_line(r['row'])}")
        print(f"理由：{r['row']['reason']}")
        if r["row"]["grade"] == "平台":
            if r["publisher_row"]:
                print(f"發布者：標題開頭比中 {row_line(r['publisher_row'])}")
                print(f"發布者理由：{r['publisher_row']['reason']}")
            elif r["title"]:
                print("發布者：標題開頭沒有名單上的機構名稱，算低")
            else:
                print("發布者：沒給 --title，看不出發布者，算低（加 --title 腳註標題再查一次）")
    print(f"指定來源（發布者口徑）：{'是' if r['designated'] else '否'}")


def collect_unlisted(weights, domains, listed):
    """全站未列網域：網域 → 出現次數（去重後的腳註筆數）與用到它的文章。"""
    hosts = {}
    for folder, f in site_articles():
        res = score_file(f, False, weights, domains, listed, quiet=True)
        for r in res["rows"]:
            if not r.get("unlisted"):
                continue
            h = hosts.setdefault(r["host"], {"host": r["host"], "count": 0, "articles": {}})
            h["count"] += 1
            key = f"{folder}/{f.stem}"
            h["articles"][key] = h["articles"].get(key, 0) + 1
    out = []
    for h in hosts.values():
        arts = sorted(h["articles"].items(), key=lambda kv: (-kv[1], kv[0]))
        out.append({"host": h["host"], "count": h["count"], "article_count": len(arts),
                    "articles": [{"article": a, "count": n} for a, n in arts]})
    return sorted(out, key=lambda h: (-h["count"], -h["article_count"], h["host"]))


def print_unlisted(hosts, top):
    total = sum(h["count"] for h in hosts)
    print(f"未列網域 {len(hosts)} 個，共 {total} 筆腳註（去重後）。依出現次數排；補判照 SOURCES.md §四 4.1 三個問題，"
          f"補進 {REGISTRY.relative_to(ROOT)}。")
    print()
    print("| 次數 | 篇數 | 網域 | 用到的文章（括號內是該篇筆數） |")
    print("| --- | --- | --- | --- |")
    shown = hosts if top is None else hosts[:top]
    for h in shown:
        arts = h["articles"]
        names = "、".join(f"{a['article']}（{a['count']}）" if a["count"] > 1 else a["article"] for a in arts[:5])
        if len(arts) > 5:
            names += f" 等 {len(arts)} 篇"
        print(f"| {h['count']} | {h['article_count']} | {h['host']} | {names} |")
    if top is not None and len(hosts) > top:
        print()
        print(f"（只列前 {top} 個；全部用 --top 0 或 --json）")


def site_key(path):
    """knowledge/{分類}/{檔名}.md → `分類/檔名`（網站顯示分數的中文文章）；譯文、分類首頁、別的檔回 None。"""
    sys.path.insert(0, str(ROOT / "scripts" / "tools" / "lib"))
    from categories import FOLDER_NAMES  # noqa: E402
    try:
        rel = Path(path).resolve().relative_to(ROOT)
    except ValueError:
        return None
    parts = rel.parts
    if (len(parts) != 3 or parts[0] != "knowledge" or parts[1] not in FOLDER_NAMES
            or parts[2].startswith("_") or not parts[2].endswith(".md")):
        return None
    return f"{parts[1]}/{Path(parts[2]).stem}"


def _gh(value, prop=False):
    """GitHub workflow 指令的跳脫（訊息跳 % \\r \\n；屬性另外跳 : 與 ,）。"""
    s = str(value).replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
    return s.replace(":", "%3A").replace(",", "%2C") if prop else s


def footnote_lines(text):
    """腳註 label → 定義行的行號（從 1 起算），讓 warning 標在那一條腳註上。"""
    out = {}
    for i, ln in enumerate(text.splitlines(), 1):
        m = FOOTNOTE_RE.match(ln)
        if m:
            out.setdefault(m.group(1), i)
    return out


GH_WARN_CAP = 10  # GitHub 一個步驟最多顯示 10 則 warning 註記，多的直接不見


def github_report(files, weights, domains, listed):
    """CI 用：只看網站顯示分數的中文文章；未列網域每篇每個網域一條 GitHub `::warning`，
    標在第一條用到它的腳註那一行。超過 GH_WARN_CAP 則的改印一般文字，不讓它被 GitHub 吃掉。

    只報警告、不擋上線（exit 0）：補判是寫稿流程的事（REWRITE-PIPELINE-SINGLE Step 3.6），
    這一步只負責讓上線時看得見。回傳 (文章篇數, 未列網域則數, 報告行)。
    """
    lines, n_art, n_warn, summary = [], 0, 0, []
    for f in files:
        p = Path(f)
        key = site_key(p) if p.is_file() else None
        if key is None:
            continue
        rel = p.resolve().relative_to(ROOT).as_posix()
        text = p.read_text(encoding="utf-8")
        res = score_file(p, False, weights, domains, listed, text=text, quiet=True)
        n_art += 1
        g = res["grades"]
        lines.append(f"{rel}：專業引用分 {res['score']}，計入 {res['counted']} 筆"
                     f"（高 {g['高']}／中 {g['中']}／低 {g['低']}／未列 {g[UNLISTED]}）")
        by_host = {}
        for r in res["rows"]:
            if r.get("unlisted"):
                by_host.setdefault(r["host"], []).append(r)
        summary.append(f"| {rel} | {res['score']} | {res['counted']} | {'、'.join(by_host) or '—'} |")
        at = footnote_lines(text)
        for host, rs in by_host.items():
            n_warn += 1
            refs = "、".join(f"[^{x}]" for r in rs for x in [r["ref"], *r["dups"]])
            msg = (f"腳註 {refs} 的網域 {host} 不在來源名單上，網站顯示「未分級」、權重照低算。"
                   f"照 SOURCES.md §四 4.1 補判進 {REGISTRY.relative_to(ROOT)}，或在研究稿記下原因。"
                   f"查單一網址：python3 scripts/tools/citation-score.py --url {rs[0]['url']}")
            line = min((at[r["ref"]] for r in rs if r["ref"] in at), default=None)
            if n_warn <= GH_WARN_CAP:
                loc = f"file={_gh(rel, True)}" + (f",line={line}" if line else "")
                lines.append(f"::warning {loc},title={_gh('來源未分級：' + host, True)}::{_gh(msg)}")
            else:
                lines.append(f"⚠️ {rel}" + (f":{line}" if line else "") + f"　{msg}")
    if n_art == 0:
        lines.append("這次沒有改到網站顯示分數的中文文章，不查分。")
    else:
        more = (f"；前 {GH_WARN_CAP} 則標在檔案上，其餘印在上方" if n_warn > GH_WARN_CAP else "")
        lines.append(f"查了 {n_art} 篇，未列網域 {n_warn} 則（只報警告，不擋上線{more}）。")
    step = os.environ.get("GITHUB_STEP_SUMMARY")
    if step and n_art:
        with open(step, "a", encoding="utf-8") as fh:
            fh.write("### 專業引用分（這次改到的文章）\n\n| 文章 | 分數 | 計入筆數 | 未列網域 |\n"
                     "| --- | --- | --- | --- |\n" + "\n".join(summary) + "\n\n"
                     "未列網域只報警告、不擋上線；補判照 SOURCES.md §四 4.1。\n")
    return n_art, n_warn, lines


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
          f"（高 {g['高']}／中 {g['中']}／低 {g['低']}／未列 {g[UNLISTED]}），同單位上限擋下 {res['capped']} 筆，計入 {res['counted']} 筆")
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
    ap.add_argument("files", nargs="*")
    ap.add_argument("--research", action="store_true", help="讀研究稿【來源】行，不讀腳註")
    ap.add_argument("--summary", action="store_true", help="每篇一行")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--site-out", help="掃全部中文文章，寫網站建置用的 JSON 到這個路徑")
    ap.add_argument("--url", help="查單一網址的等級、比中名單哪一列、理由")
    ap.add_argument("--title", help="搭配 --url：腳註標題（平台網址照標題開頭的發布者分級）")
    ap.add_argument("--unlisted", action="store_true", help="掃全站，依出現次數列出名單上沒有的網域")
    ap.add_argument("--top", type=int, default=50, help="搭配 --unlisted：只列前 N 個網域（0＝全部，預設 50）")
    ap.add_argument("--github", action="store_true",
                    help="CI 用：只看網站顯示分數的中文文章，未列網域印成 GitHub ::warning（不擋上線）")
    ap.add_argument("--files-from", help="搭配 --github：從這個檔讀路徑（一行一個；讀不存在的檔就略過）")
    a = ap.parse_args()
    if a.files_from and not a.github:
        ap.error("--files-from 要搭配 --github")
    if a.title and not a.url:
        ap.error("--title 要搭配 --url")
    try:
        weights, domains, listed = load_registry()
    except RegistryError as e:
        print(f"❌ {e}", file=sys.stderr)
        sys.exit(2)
    if a.url:
        r = lookup_url(a.url, a.title, weights, domains, listed)
        if a.json:
            print(json.dumps(r, ensure_ascii=False, indent=2))
        else:
            print_lookup(r)
        return
    if a.unlisted:
        hosts = collect_unlisted(weights, domains, listed)
        if a.json:
            print(json.dumps(hosts, ensure_ascii=False, indent=2))
        else:
            print_unlisted(hosts, a.top or None)
        return
    if a.github:
        files = list(a.files)
        if a.files_from:
            src = Path(a.files_from)
            if src.is_file():
                files += [ln.strip() for ln in src.read_text(encoding="utf-8").splitlines() if ln.strip()]
        _n, _w, lines = github_report(files, weights, domains, listed)
        print("\n".join(lines))
        return
    if a.site_out:
        data = build_site_data(weights, domains, listed)
        out = Path(a.site_out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"✅ 專業引用分：{len(data['articles'])} 篇（分位母體 {data['pool']} 篇）→ {out}")
        return
    if not a.files:
        ap.error("要給文章路徑，或用 --site-out／--url／--unlisted")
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
