#!/usr/bin/env python3
"""
citation-score.py — 一篇文章引用的來源，加權算出「專業引用分」

為什麼存在（2026-12-30）：哲宇要每個來源有信任指數，再依文章實際引用的來源加權，
算出一個分數。設計與兩種用法（A 案併入文章等級／B 案獨立顯示）在
reports/design-professional-citation-score-2026-12-30.md。這支只量、不改任何 knowledge/ 檔案。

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

計算核心在 scripts/tools/lib/citation_score.py；普查 B 級（可轉正）的門檻（A 案）也 import 那一份。

exit: 0（量測不是閘門）／2（讀不到 SOURCES.md 或輸入檔）
"""
import argparse
import bisect
import json
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib.citation_score import (  # noqa: E402
    PER_UNIT_CAP, PRIOR_EMPTY, ROOT, UNLISTED, RegistryError, load_registry, score_file,
)

# 網站資料的等級代碼；u＝未列（4.2 表上沒有），網站顯示「未分級」，權重仍照低算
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
    a = ap.parse_args()
    try:
        weights, domains, listed = load_registry()
    except RegistryError as e:
        print(f"❌ {e}", file=sys.stderr)
        sys.exit(2)
    if a.site_out:
        data = build_site_data(weights, domains, listed)
        out = Path(a.site_out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"✅ 專業引用分：{len(data['articles'])} 篇（分位母體 {data['pool']} 篇）→ {out}")
        return
    if not a.files:
        ap.error("要給文章路徑，或用 --site-out")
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
