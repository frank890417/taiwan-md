#!/usr/bin/env python3
"""
self-citation-check.py — 腳註指回本站時，被指的那篇審過沒

為什麼存在（2026-12-13 self-evolve-weekly，週報 W50 roadmap P0-3）：
投稿者拿站上 `lastHumanReview: false` 的文章當腳註，舊錯會帶著出處回到收件櫃，
而朝外的查證閘門看到「有出處」就放行。12-12 一批二十篇裡三組各自撞到（〈TAIDE〉抄
〈台灣人工智慧實驗室〉的誤植、〈大里杙老街〉抄〈林爽文〉的年份錯、捷運三篇拿
〈台灣聲景〉當腳註），12-13 #2260〈韓流〉又兩條。蒸餾班同日把規則寫進
MAINTAINER Step 3.4 與 REFLEXES #16，但規則只在有人記得時才生效，也沒有數字：
「每週幾件投稿這樣做」三班交接都寫了「量不到」。本工具就是那把尺。

判準（零判斷）：
  - 只看腳註定義行 `[^N]: [標題](網址)` 的**第一個**連結：那是這條腳註宣稱的出處。
    描述裡順帶提到的站內連結（「查證鏈見〈…〉」）是譜系指標，不算出處。
  - 網址是 taiwan.md 站內文章（絕對網址或 `/分類/slug` 相對路徑；`/api/`、`/about` 等非文章頁不算）。
  - 解析到 `knowledge/` 的檔案後讀 frontmatter `lastHumanReview`；譯文沒有這個欄位就跟著
    `translatedFrom` 讀中文母稿。
  - 解析不到檔案印「❓ 解析不到」，不併進「已審」也不併進「未審」（REFLEXES #85：不知道要有自己的符號）。

用法：
  python3 scripts/tools/self-citation-check.py knowledge/Politics/韓流.md ...   # 看這幾篇
  python3 scripts/tools/self-citation-check.py --pr 2260                      # 只看 PR 新增的腳註行
  python3 scripts/tools/self-citation-check.py --open-prs                     # 全部開著的投稿 PR
  python3 scripts/tools/self-citation-check.py --since 7                      # 近 7 天新進的中文母稿（週量化）
  加 --json 輸出機器可讀結果

exit: 0（永遠；這是量測不是閘門）/ 2（讀不到輸入，結果不可信）
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[2]
KNOWLEDGE = ROOT / "knowledge"

FOOTNOTE_RE = re.compile(r"^\+?\s*\[\^[^\]]+\]:\s*\[[^\]]*\]\(([^)\s]+)")
NON_ARTICLE_FIRST_SEGMENTS = {
    "api", "about", "semiont", "dashboard", "changelog", "map", "companies",
    "resources", "embed", "data", "terminology", "search", "graph", "soundscape", "gallery",
    "latest", "contribute", "spores", "elections", "taiwan-shape", "assets", "images",
}


def lang_dirs():
    return {p.name for p in KNOWLEDGE.iterdir() if p.is_dir() and re.fullmatch(r"[a-z]{2}", p.name)}


def category_dirs(base):
    return {p.name.lower(): p.name for p in base.iterdir() if p.is_dir() and p.name[:1].isupper()}


def resolve(url, langs):
    """回傳 (是否站內文章, knowledge 路徑或 None)。"""
    if url.startswith("/") and not url.startswith("//"):
        path = url
    else:
        u = urlparse(url)
        host = (u.netloc or "").lower()
        if host not in ("taiwan.md", "www.taiwan.md"):
            return False, None
        path = u.path
    path = unquote(path.split("#")[0].split("?")[0]).strip("/")
    if not path:
        return False, None
    segs = path.split("/")
    lang = None
    if segs[0] in langs:
        lang, segs = segs[0], segs[1:]
    if len(segs) != 2 or segs[0].lower() in NON_ARTICLE_FIRST_SEGMENTS:
        return False, None
    base = KNOWLEDGE / lang if lang else KNOWLEDGE
    cats = category_dirs(base) if base.is_dir() else {}
    cat = cats.get(segs[0].lower())
    if not cat:
        return True, None
    f = base / cat / f"{segs[1]}.md"
    return True, (f if f.is_file() else None)


def frontmatter(path):
    try:
        text = path.read_text(encoding="utf-8")
    except OSError:
        return {}
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    fm = {}
    for line in text[3:end].splitlines():
        m = re.match(r"^(\w+):\s*(.*)$", line)
        if m:
            fm[m.group(1)] = m.group(2).strip().strip("'\"")
    return fm


def review_state(path):
    fm = frontmatter(path)
    val = fm.get("lastHumanReview")
    if val is None and fm.get("translatedFrom"):
        src = KNOWLEDGE / fm["translatedFrom"]
        if src.is_file():
            val = frontmatter(src).get("lastHumanReview")
    if val is None:
        return "unknown"
    return "reviewed" if val.lower() not in ("false", "", "null", "no") else "unreviewed"


def scan_lines(lines, langs):
    hits = []
    for line in lines:
        m = FOOTNOTE_RE.match(line)
        if not m:
            continue
        is_article, target = resolve(m.group(1), langs)
        if not is_article:
            continue
        state = review_state(target) if target else "unresolved"
        hits.append({
            "url": m.group(1),
            "target": str(target.relative_to(ROOT)) if target else None,
            "state": state,
        })
    return hits


def run(cmd):
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=True).stdout


def unquote_git_path(p):
    """git／gh 對非 ASCII 路徑輸出 `"b/knowledge/\\351\\237..."`；中文檔名不解碼就一筆都對不上。"""
    p = p.strip()
    if len(p) >= 2 and p[0] == '"' and p[-1] == '"':
        raw = p[1:-1].encode("latin-1", "backslashreplace").decode("unicode_escape")
        p = raw.encode("latin-1").decode("utf-8", "replace")
    return p


def pr_added_lines(num):
    diff = run(["gh", "pr", "diff", str(num)])
    out, cur = {}, None
    for line in diff.splitlines():
        if line.startswith("+++ "):
            p = unquote_git_path(line[4:])
            cur = p[2:] if p.startswith("b/") else None
            continue
        if cur and cur.startswith("knowledge/") and line.startswith("+") and not line.startswith("+++"):
            out.setdefault(cur, []).append(line[1:])
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("files", nargs="*")
    ap.add_argument("--pr", type=int, action="append", default=[])
    ap.add_argument("--open-prs", action="store_true")
    ap.add_argument("--since", type=int, help="近 N 天新增的中文母稿（git 首次出現）")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    langs = lang_dirs()

    units = []  # (label, author, {file: lines})
    try:
        for f in a.files:
            p = (ROOT / f) if not Path(f).is_absolute() else Path(f)
            units.append((f, None, {f: p.read_text(encoding="utf-8").splitlines()}))
        prs = list(a.pr)
        if a.open_prs:
            data = json.loads(run(["gh", "pr", "list", "--state", "open", "--limit", "100",
                                   "--json", "number,author,files"]))
            prs += [d["number"] for d in data
                    if any(x["path"].startswith("knowledge/") for x in d.get("files", []))]
        for n in prs:
            meta = json.loads(run(["gh", "pr", "view", str(n), "--json", "author"]))
            units.append((f"PR #{n}", meta["author"]["login"], pr_added_lines(n)))
        if a.since:
            log = run(["git", "-c", "core.quotepath=off", "log", f"--since={a.since} days ago", "--diff-filter=A",
                       "--name-only", "--format=@@%an", "--", "knowledge/"])
            author, seen = None, set()
            for line in log.splitlines():
                if line.startswith("@@"):
                    author = line[2:]
                    continue
                parts = line.split("/")
                if (len(parts) == 3 and line.endswith(".md") and parts[1][:1].isupper()
                        and line not in seen and (ROOT / line).is_file()):
                    seen.add(line)
                    units.append((line, author, {line: (ROOT / line).read_text(encoding="utf-8").splitlines()}))
    except (OSError, subprocess.CalledProcessError) as e:
        print(f"⛔ 讀不到輸入：{e}", file=sys.stderr)
        return 2

    results, totals = [], {"units": 0, "units_citing_unreviewed": 0, "unreviewed": 0,
                           "reviewed": 0, "unknown": 0, "unresolved": 0}
    for label, author, files in units:
        hits = []
        for fname, lines in files.items():
            for h in scan_lines(lines, langs):
                h["file"] = fname
                hits.append(h)
        totals["units"] += 1
        for h in hits:
            totals[h["state"]] += 1
        if any(h["state"] == "unreviewed" for h in hits):
            totals["units_citing_unreviewed"] += 1
        results.append({"unit": label, "author": author, "hits": hits})

    if a.json:
        print(json.dumps({"totals": totals, "results": results}, ensure_ascii=False, indent=2))
        return 0

    icon = {"unreviewed": "⚠️ 未審", "reviewed": "✅ 已審", "unknown": "❓ 無欄位", "unresolved": "❓ 解析不到"}
    for r in results:
        if not r["hits"]:
            continue
        who = f"（{r['author']}）" if r["author"] else ""
        print(f"\n{r['unit']}{who}")
        for h in r["hits"]:
            tgt = h["target"] or h["url"]
            print(f"  {icon[h['state']]}  {tgt}")
    print(f"\n量了 {totals['units']} 件；腳註指回本站：未審 {totals['unreviewed']} 條、已審 {totals['reviewed']} 條、"
          f"無欄位 {totals['unknown']} 條、解析不到 {totals['unresolved']} 條；"
          f"含未審出處的件數 {totals['units_citing_unreviewed']}")
    if totals["unreviewed"]:
        print("→ 處置照 MAINTAINER Step 3.4「腳註指回本站時要先問那篇審過沒」：換成那篇背後的外部原始出處，站內文章留在延伸閱讀")
    return 0


if __name__ == "__main__":
    sys.exit(main())
