#!/usr/bin/env python3
"""atom-provenance 全庫量測＋抽樣（一次性量測腳本，不是外掛的一部分）。

對 knowledge/ 下所有 zh-TW 文章（同 article-health `--all` 的範圍：knowledge/<分類>/*.md，
不含翻譯目錄與 `_` 開頭的檔），frontmatter 有 researchReport 且檔案存在的，跑外掛的判準
`atom_provenance_lib.analyze()`（外掛 check() 包的就是這支；這裡不經 check()，因為 check()
每篇只回報前 15 條，量測要的是未截斷的總數）。

輸出（寫在本腳本上一層資料夾）：
  atom-provenance-sweep.json   每篇：路徑、報告、原子總數（分類）、AP1 數、AP2 數
  atom-provenance-sweep.md     分布統計、最大的十篇、已知答案檢驗（吳濁流舊版）、限制
  atom-provenance-sample.md    AP1、AP2 各隨機抽 30 條（種子 20261219），判定欄留白

用法：python3 reports/research/2026-12/writing-loop/tools/atom_provenance_sweep.py
"""

from __future__ import annotations

import json
import math
import random
import re
import statistics
import subprocess
import sys
import tempfile
from collections import Counter
from datetime import datetime
from pathlib import Path

REPO = Path(__file__).resolve().parents[5]
OUT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "scripts" / "tools"))

from lib.article_health import atom_provenance_lib as L  # noqa: E402
from lib.article_health.langs import TRANSLATION_LANGS  # noqa: E402
from lib.article_health.loader import load_target  # noqa: E402

SEED = 20261219
_CN_SINGLE_RX = re.compile(r"^[一二三四五六七八九十兩]\s*[^一二三四五六七八九十兩〇零百千萬億兆點\d\s]")
SAMPLE_N = 30
MAX_WINDOWS_SHOWN = 3
KNOWN_COMMIT = "66609dd54a"
KNOWN_PATH = "knowledge/People/吳濁流.md"
# (指示裡的稱呼, 舊版裡實際的字串, 錯在哪)
KNOWN_ERRORS = [
    ("紅色的夢魘", "紅色的夢魘", "副標，來源沒有"),
    ("二十一年", "二十一年", "教職年資，來源沒有"),
    ("1968 年完稿", "1968 年起筆完稿", "來源是 1967 年底完稿、1968 連載"),
]


def all_zh() -> list[Path]:
    root = REPO / "knowledge"
    files = []
    for cat in sorted(root.iterdir()):
        if not cat.is_dir() or cat.name in TRANSLATION_LANGS:
            continue
        for md in sorted(cat.glob("*.md")):
            if not md.name.startswith("_"):
                files.append(md)
    return files


def rel(p) -> str:
    try:
        return str(Path(p).resolve().relative_to(REPO))
    except ValueError:
        return str(p)


def pct(x: float) -> str:
    return f"{x * 100:.1f}%"


def p90(values: list[float]) -> float:
    s = sorted(values)
    return s[max(0, math.ceil(0.9 * len(s)) - 1)]


def fence(text: str) -> str:
    return "~~~~text\n" + text.rstrip("\n") + "\n~~~~"


def known_answer_check() -> dict:
    """吳濁流查核前舊版：有 researchReport 才跑；沒有就照實記「無法檢驗」。"""
    spec = f"{KNOWN_COMMIT}^:{KNOWN_PATH}"
    try:
        text = subprocess.run(
            ["git", "-C", str(REPO), "show", spec], capture_output=True, text=True, check=True
        ).stdout
    except subprocess.CalledProcessError as e:
        return {"spec": spec, "status": "git-show-failed", "detail": e.stderr.strip()}
    with tempfile.TemporaryDirectory() as td:
        f = Path(td) / "knowledge" / "People" / "吳濁流.md"
        f.parent.mkdir(parents=True)
        f.write_text(text, encoding="utf-8")
        t = load_target(f)
        rr = t.frontmatter.get("researchReport")
        lines = text.split("\n")
        present = {label: [i for i, ln in enumerate(lines, 1) if loc in ln] for label, loc, _ in KNOWN_ERRORS}
        if not rr:
            return {"spec": spec, "status": "no-researchReport", "strings_present": present}
        # 有 researchReport 時：報告路徑對 repo 解析（舊版的報告檔若已不存在就照實記）
        rp = REPO / str(rr).strip()
        if not rp.is_file():
            return {"spec": spec, "status": "report-missing", "researchReport": rr, "strings_present": present}
        t.frontmatter["researchReport"] = str(rp)
        a = L.analyze(t)
        out = {"spec": spec, "status": "checked", "researchReport": rr, "errors": []}
        for label, loc, why in KNOWN_ERRORS:
            in_sentence = [r for r in a.results if loc in r.sentence]  # 已知錯誤所在那一句抽到的原子
            out["errors"].append({
                "string": label, "locator": loc, "why": why, "lines": present[label],
                "atoms": [{"raw": r.original, "rule": r.rule, "line": r.line} for r in in_sentence],
            })
        return out


def main() -> int:
    files = all_zh()
    n_total = len(files)
    n_with_field = 0
    missing_reports: list[tuple[str, str]] = []
    rows = []
    ap1_hits, ap2_hits = [], []
    kind_counter = Counter()
    ap1_by_kind, ap2_by_kind = Counter(), Counter()
    # 細分：小數字（< 100）／大數字、單字中文數字＋量詞（五月、八家、三人）各自的判定分布
    seg = {"small": Counter(), "large": Counter(), "cn_single": Counter()}

    for f in files:
        t = load_target(f)
        if t.lang != "zh-TW" or L.is_excluded_path(str(f)):
            continue
        rr = t.frontmatter.get("researchReport")
        if not rr:
            continue
        n_with_field += 1
        a = L.analyze(t)
        if a is None:
            missing_reports.append((rel(f), str(rr)))
            continue
        kinds = Counter(r.atom.kind for r in a.results)
        kind_counter.update(kinds)
        ap1 = [r for r in a.results if r.rule == "AP1"]
        ap2 = [r for r in a.results if r.rule == "AP2"]
        ap1_by_kind.update(r.atom.kind for r in ap1)
        ap2_by_kind.update(r.atom.kind for r in ap2)
        for r in ap2:
            assert r.windows, f"AP2 沒有報告窗口：{rel(f)} L{r.line} {r.atom.raw}"
        file_lines = t.text.split("\n")
        for r in a.results:
            # 判讀的人照 path:line 找原文：每個原子都必須真的在那一行
            assert r.original.split("\n")[0] in file_lines[r.line - 1], f"行號對不上：{rel(f)} L{r.line} {r.original!r}"
            if r.atom.kind == "num":
                seg["small" if float(r.atom.key[2:]) < 100 else "large"][r.rule] += 1
                if _CN_SINGLE_RX.match(r.original):
                    seg["cn_single"][r.rule] += 1
        rows.append({
            "path": rel(f),
            "report": rel(a.report_path),
            "atoms": a.atoms,
            "by_kind": {k: kinds.get(k, 0) for k in ("year", "num", "quote")},
            "ap1": len(ap1),
            "ap2": len(ap2),
        })
        ap1_hits += [(rel(f), a, r) for r in ap1]
        ap2_hits += [(rel(f), a, r) for r in ap2]

    head = subprocess.run(["git", "-C", str(REPO), "rev-parse", "--short", "HEAD"],
                          capture_output=True, text=True).stdout.strip()
    generated = datetime.now().astimezone().strftime("%Y-%m-%d %H:%M %z")
    params = {"window": L.DEFAULT_WINDOW, "min_shared_bigrams": L.DEFAULT_MIN_SHARED,
              "quote_min_cjk": L.DEFAULT_QUOTE_MIN_CJK}
    known = known_answer_check()

    tot_atoms = sum(r["atoms"] for r in rows)
    tot_ap1 = sum(r["ap1"] for r in rows)
    tot_ap2 = sum(r["ap2"] for r in rows)
    rated = [r for r in rows if r["atoms"] > 0]
    for r in rows:
        r["ap1_rate"] = round(r["ap1"] / r["atoms"], 4) if r["atoms"] else None
        r["ap2_rate"] = round(r["ap2"] / r["atoms"], 4) if r["atoms"] else None

    (OUT / "atom-provenance-sweep.json").write_text(json.dumps({
        "generated": generated, "head": head, "params": params,
        "population": {"zh_files": n_total, "with_researchReport": n_with_field,
                       "report_exists": len(rows), "report_missing": len(missing_reports)},
        "totals": {"atoms": tot_atoms, "ap1": tot_ap1, "ap2": tot_ap2,
                   "by_kind": dict(kind_counter), "ap1_by_kind": dict(ap1_by_kind),
                   "ap2_by_kind": dict(ap2_by_kind),
                   "num_segments": {k: dict(v) for k, v in seg.items()}},
        "known_answer_check": known,
        "articles": rows,
    }, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    # ── sweep.md ──
    def dist(key: str) -> tuple[float, float, float]:
        v = [r[key] for r in rated]
        return statistics.median(v), p90(v), max(v)

    def top10(key: str, cnt: str) -> list[str]:
        s = sorted(rated, key=lambda r: (-r[key], -r[cnt], r["path"]))[:10]
        out = ["| # | 文章 | 原子 | " + cnt.upper() + " | 命中率 |", "|---|---|---|---|---|"]
        for i, r in enumerate(s, 1):
            out.append(f"| {i} | {r['path']} | {r['atoms']} | {r[cnt]} | {pct(r[key])} |")
        return out

    m1, q1, x1 = dist("ap1_rate")
    m2, q2, x2 = dist("ap2_rate")
    zero_atoms = [r["path"] for r in rows if r["atoms"] == 0]
    no_hit = sum(1 for r in rated if r["ap1"] == 0 and r["ap2"] == 0)

    md = [
        "# atom-provenance 全庫量測",
        "",
        f"> 產生：{generated}（HEAD `{head}`）。腳本：`reports/research/2026-12/writing-loop/tools/atom_provenance_sweep.py`。",
        "> 外掛：`scripts/tools/lib/article_health/checks/atom_provenance.py`；判準：`scripts/tools/lib/article_health/atom_provenance_lib.py`。",
        f"> 參數：前後窗口 {params['window']} 字、AP2 共同二字組門檻 {params['min_shared_bigrams']}、引語至少 {params['quote_min_cjk']} 個中文字且帶腳註。",
        "> 量法：直接呼叫 `analyze()`（外掛 check() 包的同一支），不經 check()，所以每篇的數字沒有被「最多回報 15 條」截斷。",
        "",
        "## 範圍",
        "",
        f"- zh-TW 文章（同 `article-health --all`：`knowledge/<分類>/*.md`，不含翻譯目錄與 `_` 開頭）：{n_total} 篇",
        f"- frontmatter 有 `researchReport`：{n_with_field} 篇",
        f"- 報告檔存在、實際量到：**{len(rows)} 篇**（報告檔不存在 {len(missing_reports)} 篇，外掛對這些安靜跳過）",
        "",
        "對帳：量測前用 shell 迴圈粗數是 228 個檔有 `researchReport:` 這一行、208 篇報告存在。"
        "差異都查清了：`knowledge/People/林爽文.md` 那一行是空值（loader 讀成空，不算有欄位，228 → 227）；"
        "`knowledge/Culture/Shopping Design.md` 檔名含空白，被 shell 迴圈切成兩段而漏數（208 → 209）。"
        f"本表的 {len(rows)} 篇用 article-health 的 loader 解析 frontmatter，以這裡為準。",
        "",
        "報告檔不存在的：",
        "",
    ]
    md += [f"- {p} → `{rr}`" for p, rr in missing_reports] or ["- （無）"]
    md += [
        "",
        "## 總量",
        "",
        f"- 原子總數：{tot_atoms}（年份 {kind_counter['year']}、數字 {kind_counter['num']}、引語 {kind_counter['quote']}）",
        f"- AP1 孤兒候選：{tot_ap1} 條，佔原子 {pct(tot_ap1 / tot_atoms)}（年份 {ap1_by_kind['year']}、數字 {ap1_by_kind['num']}、引語 {ap1_by_kind['quote']}）",
        f"- AP2 錯綁候選：{tot_ap2} 條，佔原子 {pct(tot_ap2 / tot_atoms)}（年份 {ap2_by_kind['year']}、數字 {ap2_by_kind['num']}；引語不判 AP2）",
        f"- 一條都沒命中的文章：{no_hit} / {len(rated)} 篇；原子數為 0 的文章：{len(zero_atoms)} 篇（不列入下方命中率分布）",
        "",
        "## 每篇命中率分布（命中數 ÷ 該篇原子總數，原子數 > 0 的 " + str(len(rated)) + " 篇）",
        "",
        "| | 中位數 | P90 | 最大 |",
        "|---|---|---|---|",
        f"| AP1 | {pct(m1)} | {pct(q1)} | {pct(x1)} |",
        f"| AP2 | {pct(m2)} | {pct(q2)} | {pct(x2)} |",
        "",
        "P90 用最近秩法（排序後取第 ⌈0.9n⌉ 個）。",
        "",
        "### AP1 命中率最高的十篇",
        "",
        *top10("ap1_rate", "ap1"),
        "",
        "### AP2 命中率最高的十篇",
        "",
        *top10("ap2_rate", "ap2"),
        "",
        "這些數字是「候選」的量，不是錯誤率：60 條抽樣（`atom-provenance-sample.md`）判讀完之前，"
        "不知道其中多少是真問題。",
        "",
        "## 已知答案檢驗：〈吳濁流〉查核前舊版",
        "",
        f"版本：`git show {KNOWN_COMMIT}^:{KNOWN_PATH}`。已知錯誤三處："
        + "、".join(f"「{label}」（{why}）" for label, _, why in KNOWN_ERRORS) + "。",
        "",
    ]
    if known.get("status") == "no-researchReport":
        md += [
            "**無法檢驗。** 這個版本的 frontmatter 沒有 `researchReport` 欄位，外掛對它會安靜跳過，"
            "沒有報告可比。依指示不另找替代報告。",
            "",
            "（三處錯誤在這個版本裡的位置："
            + "、".join(
                f"「{label}」→ 原文「{loc}」L{','.join(map(str, known['strings_present'][label])) or '（找不到）'}"
                for label, loc, _ in KNOWN_ERRORS
            )
            + "。）",
        ]
    elif known.get("status") == "checked":
        md += [f"researchReport：`{known['researchReport']}`", ""]
        for e in known["errors"]:
            tags = "、".join(f"「{x['raw']}」L{x['line']} {x['rule']}" for x in e["atoms"]) or "這句沒有抽到原子"
            md.append(f"- 「{e['string']}」（{e['why']}）：{tags}")
    else:
        md += [f"**無法檢驗**：{known}"]
    md += [
        "",
        "## 限制與沒量的",
        "",
        "- **準確度沒有量。** AP1／AP2 是候選；真問題佔多少要等 60 條抽樣判讀。漏抓率（文章有錯、儀器沒標）也沒有量。",
        "- **報告越像文章，量到越少。** 有些研究報告裡放了投影藍圖、段落草稿或原子查核表，文章的數字會對到報告裡自己的草稿，AP1／AP2 都不會出現。",
        "- **比對是寬鬆的（沿用原型）。** 報告裡的網址、日期、腳註編號裡的數字都算「找得到」；萬／億倍率雙向互通，"
        "「兩萬」也對得到任何一個裸的 2。量到的效果見下方「數字原子細分」。",
        "- **tw-* 資料圖表不量。** 依規格排除 code fence，tw-stat／tw-timeline 這類區塊裡的數字一個都沒抽。",
        "- **引語跟 quote-fidelity 重疊。** 帶腳註的引語 quote-fidelity（QF1，WARN）已經在比；這裡的引語 AP1 是同一件事的 INFO 版，規則略寬（≥ 8 字、腳註在同一句內即可）。"
        "引語比對只去標點與空白，不做異體字摺疊（台／臺、裏／裡算不同字）。",
        "- **中文數字的字詞誤抽。** 單字中文數字＋量詞（五月天的「五月」、八家將的「八家」）仍會被抽成數字原子；"
        "這類原子落在哪一桶，見下方「數字原子細分」的第三列（那一列也含真的「三人」「五月」）。",
        "- **閘門狀態。** pre-commit／ci-deploy／dashboard 三個 profile 已在 config 關掉；release-pr（`--check=atom-provenance` 的預設 profile）會跑，"
        "不帶 `--check` 的 release-pr 全跑也會多出這些 INFO 行。",
        "- **EDITORIAL_REF 指向未進版控的資料夾。** 外掛的 `EDITORIAL_REF` 是 `reports/research/2026-12/writing-loop/PROTOCOL.md`，這個資料夾目前在 git 是 untracked；外掛上線前它得一起 commit，或改指其他文件。",
        "- **跟原型的差異**（完整清單在判準檔檔頭）：原地遮罩保留行號；附錄區段遮到下一個非附錄 h2 為止（原型截到檔尾）；"
        "`.has()` 接受的每條路徑都記位置（原型的中文數字串、民國換算、萬億倍率在 `.near()` 沒有位置，必判錯綁）；"
        "引語原子要有同句腳註；「萬一」「千萬別」這類成語與單字「零」＋量詞不算數字；「N 成」對得到 N×10；"
        "比對窗口以整段數字為中心。這些改動會改變原子數與命中數，本表的數字不能直接跟原型 `draft_atom_check.py` 的輸出比。",
        "- **超出規格的排除（可撤）。** 規格只列「圖片行」；這裡另外遮掉緊跟在圖片行後的圖說行（`_…_`、`*…*`、「圖片來源…」）"
        "與全站模板標籤「30 秒概覽」。理由是圖說多半寫拍攝年份、重製版年份、授權版本，不是研究報告的事實。"
        "要撤掉就刪判準檔的 `_CAPTION_LINE_RX`／`_OVERVIEW_LABEL_RX` 兩段。",
        "",
        "## 數字原子細分（只看 num，不含年份與引語）",
        "",
        "| 類別 | 原子 | ok | AP1 | AP2 |",
        "|---|---|---|---|---|",
    ]
    for key, name in (("small", "數值 < 100"), ("large", "數值 ≥ 100"),
                      ("cn_single", "單字中文數字＋量詞（三人、五月、八家⋯）")):
        c = seg[key]
        n = sum(c.values()) or 1
        md.append(f"| {name} | {sum(c.values())} | {pct(c['ok'] / n)} | {pct(c['AP1'] / n)} | {pct(c['AP2'] / n)} |")
    md += [
        "",
        "第三列是第一列的子集，用正則認單字中文數字，不分辨「五月」是月份還是團名。",
        "",
    ]
    (OUT / "atom-provenance-sweep.md").write_text("\n".join(md), encoding="utf-8")

    # ── sample.md ──
    def sort_key(h):
        p, _a, r = h
        return (p, r.line, r.atom.start)

    ap1_sorted = sorted(ap1_hits, key=sort_key)
    ap2_sorted = sorted(ap2_hits, key=sort_key)
    s1 = random.Random(SEED).sample(ap1_sorted, min(SAMPLE_N, len(ap1_sorted)))
    s2 = random.Random(SEED).sample(ap2_sorted, min(SAMPLE_N, len(ap2_sorted)))

    def atom_desc(r) -> str:
        a = r.atom
        if a.kind == "quote":
            return f"引語 {r.original}"
        label = {"year": "年份", "num": "數字"}[a.kind]
        return f"{label}「{r.original.strip()}」（比對值 {a.key[2:]}）"

    sm = [
        "# atom-provenance 抽樣（給人判讀）",
        "",
        f"> 產生：{generated}（HEAD `{head}`）。母體：`atom-provenance-sweep.md` 的 {len(rows)} 篇；"
        f"AP1 共 {len(ap1_sorted)} 條、AP2 共 {len(ap2_sorted)} 條。",
        f"> 抽法：命中依（路徑、行號、位置）排序後，AP1 與 AP2 各用一個新的 `random.Random({SEED})` 抽 "
        f"{min(SAMPLE_N, len(ap1_sorted))}／{min(SAMPLE_N, len(ap2_sorted))} 條（不放回）；下方依路徑、行號排列。",
        "> 判定欄留白：真問題／假警報／不確定，旁邊可寫理由。儀器作者沒有預判。",
        f"> AP2 列出報告裡共同二字組最多的前 {MAX_WINDOWS_SHOWN} 處，窗口是數值前後各 {L.DEFAULT_WINDOW} 字的原文（判定用的也是這個範圍）。",
        "",
    ]
    for tag, sample in (("AP1", s1), ("AP2", s2)):
        sm += [f"## {tag}（{len(sample)} 條）", ""]
        if tag == "AP1":
            sm += ["規則：數值（或去標點的引語）在研究報告全文找不到。", ""]
        else:
            sm += [f"規則：數值在報告找得到，但每一處前後 {L.DEFAULT_WINDOW} 字跟文章那一句共有的中文二字組都不到 {L.DEFAULT_MIN_SHARED} 個。", ""]
        for i, (p, a, r) in enumerate(sorted(sample, key=sort_key), 1):
            sm += [
                f"### {tag}-{i:02d} · {p}:{r.line}",
                "",
                f"- 原子：{atom_desc(r)}",
                f"- 研究報告：`{rel(a.report_path)}`",
                "- 文章那一句：",
                "",
                fence(r.sentence),
                "",
            ]
            if tag == "AP2":
                sm.append(f"- 這個數值在報告出現 {r.n_positions} 處；文章這句扣掉原子後有 {r.sentence_bigrams} 個二字組。共同二字組最多的前 {min(MAX_WINDOWS_SHOWN, len(r.windows))} 處：")
                sm.append("")
                for shared, s, e in r.windows[:MAX_WINDOWS_SHOWN]:
                    sm += [
                        f"  - 報告第 {a.index.raw.count(chr(10), 0, s) + 1} 行，寫作「{a.index.raw[s:e]}」，共同二字組 {shared} 個：",
                        "",
                        fence(a.index.raw_window(s, e, L.DEFAULT_WINDOW)),
                        "",
                    ]
            sm += ["- 判定：", "- 理由：", ""]
    (OUT / "atom-provenance-sample.md").write_text("\n".join(sm), encoding="utf-8")

    print(json.dumps({"articles": len(rows), "atoms": tot_atoms, "ap1": tot_ap1, "ap2": tot_ap2,
                      "ap1_median": m1, "ap1_p90": q1, "ap2_median": m2, "ap2_p90": q2,
                      "known": known.get("status")}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
