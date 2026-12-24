#!/usr/bin/env python3
"""fact-source-pack.py：替一篇文章備好查核用的「來源包」（唯讀，不改文章）。

查核最花時間的是取證：一條一條開腳註、等網頁、找那一句在哪。
這支工具把取證先做完，判斷力只需要讀：

  <輸出資料夾>/
    INDEX.md          每條腳註的網址、抓取結果、字數、存成哪個檔
    fn-<編號>.txt      每條腳註來源的正文（保留標點）
    wiki-zh.txt       文章主體在中文維基百科的條目正文（獨立來源，不是腳註）
    wikidata.json     主體在維基資料的生卒日期等結構化欄位（查得到的話）
    ledger.md         fact-ledger.py 的對帳結果，只當標註看

注意：來源包只省取證的時間。來源裡找得到字面，不代表來源支持那句話；
維基百科也會錯，它在這裡的用途是「第二個說法」，兩邊不一樣時要回頭找第三個。

用法：
  python3 scripts/tools/fact-source-pack.py knowledge/People/黃信介.md --out <資料夾>
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
UA = "Mozilla/5.0 (compatible; fact-source-pack/0.1)"


def _load(name: str, filename: str):
    spec = importlib.util.spec_from_file_location(name, HERE / filename)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def _get_json(url: str, timeout: float = 20.0):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", "replace"))


def wiki_extract(title: str):
    """回傳 (條目標題, 正文, 維基資料編號)；查無回傳 (None, '', None)。"""
    q = urllib.parse.urlencode({
        "action": "query", "format": "json", "redirects": 1, "variant": "zh-tw",
        "prop": "extracts|pageprops", "explaintext": 1, "titles": title,
    })
    try:
        d = _get_json("https://zh.wikipedia.org/w/api.php?" + q)
    except Exception as e:  # 網路問題照實回報，不當成查無
        return None, f"（抓取失敗：{e}）", None
    for pid, page in d.get("query", {}).get("pages", {}).items():
        if pid == "-1" or "missing" in page:
            continue
        return page.get("title"), page.get("extract", ""), page.get("pageprops", {}).get("wikibase_item")
    return None, "", None


WD_PROPS = {
    "P569": "出生日期", "P570": "逝世日期", "P19": "出生地", "P20": "逝世地",
    "P571": "成立日期", "P576": "解散日期", "P39": "職位", "P69": "就讀",
    "P166": "獲獎", "P102": "政黨", "P225": "學名", "P141": "保育狀況",
}


def wikidata_claims(qid: str) -> dict:
    try:
        d = _get_json(f"https://www.wikidata.org/wiki/Special:EntityData/{qid}.json")
    except Exception as e:
        return {"error": str(e)}
    ent = d.get("entities", {}).get(qid, {})
    out: dict = {"qid": qid, "label": ent.get("labels", {}).get("zh-tw", ent.get("labels", {}).get("zh", {})).get("value")}
    ids: set = set()
    raw: dict = {}
    for p, name in WD_PROPS.items():
        vals = []
        for c in ent.get("claims", {}).get(p, []):
            v = c.get("mainsnak", {}).get("datavalue", {}).get("value")
            if isinstance(v, dict) and "time" in v:
                vals.append(v["time"].lstrip("+")[:10])
            elif isinstance(v, dict) and "id" in v:
                vals.append(v["id"])
                ids.add(v["id"])
            elif isinstance(v, str):
                vals.append(v)
        if vals:
            raw[name] = vals
    labels: dict = {}
    ids_l = sorted(ids)
    for i in range(0, len(ids_l), 40):
        q = urllib.parse.urlencode({"action": "wbgetentities", "format": "json", "props": "labels",
                                    "languages": "zh-tw|zh|en", "ids": "|".join(ids_l[i:i + 40])})
        try:
            dd = _get_json("https://www.wikidata.org/w/api.php?" + q)
        except Exception:
            continue
        for k, e in dd.get("entities", {}).items():
            ls = e.get("labels", {})
            for lang in ("zh-tw", "zh", "en"):
                if lang in ls:
                    labels[k] = ls[lang]["value"]
                    break
    out["欄位"] = {name: [labels.get(v, v) for v in vals] for name, vals in raw.items()}
    return out


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("article", type=Path)
    ap.add_argument("--out", type=Path, required=True, help="來源包要放的資料夾（建議放 repo 外）")
    ap.add_argument("--cache-dir", type=Path, default=None)
    ap.add_argument("--wiki-title", default=None, help="維基條目名；預設用檔名")
    args = ap.parse_args(argv)

    fl = _load("fact_ledger", "fact-ledger.py")
    text = args.article.read_text(encoding="utf-8")
    out = args.out
    out.mkdir(parents=True, exist_ok=True)
    cache = args.cache_dir or (out / ".cache")
    cache.mkdir(parents=True, exist_ok=True)

    # 腳註定義：[^n]: …網址…
    defs = {}
    for m in re.finditer(r"^\[\^([^\]]+)\]:\s*(.+)$", text, re.M):
        u = re.search(r"https?://[^\s)>\]]+", m.group(2))
        defs[m.group(1)] = (m.group(2).strip(), u.group(0).rstrip(".,;，。") if u else None)

    rows = []
    for fid, (label, url) in defs.items():
        if not url:
            rows.append((fid, "", "沒有網址", 0, "", label))
            continue
        try:
            src = fl.fetch_light(url)
            body = src.text or ""
            status = ("讀到" if src.ok else "讀不到") + (f"：{src.reason}" if src.reason else "")
        except Exception as e:
            body, status = "", f"錯誤：{e}"
        safe = re.sub(r"[^0-9A-Za-z_-]", "_", fid)
        fn = f"fn-{safe}.txt"
        (out / fn).write_text(f"# 腳註 [^{fid}]\n# {url}\n# 腳註說明：{label}\n\n{body}\n", encoding="utf-8")
        rows.append((fid, url, str(status), len(body), fn, label))

    title = args.wiki_title or args.article.stem
    wt, wbody, qid = wiki_extract(title)
    (out / "wiki-zh.txt").write_text(
        f"# 中文維基百科：{wt or '查無「' + title + '」這個條目'}\n# 這是獨立來源，不是文章的腳註；維基也會錯。\n\n{wbody}\n",
        encoding="utf-8")
    wd = wikidata_claims(qid) if qid else {"note": "沒有對應的維基資料項目"}
    (out / "wikidata.json").write_text(json.dumps(wd, ensure_ascii=False, indent=2), encoding="utf-8")

    try:
        rep = fl.audit_text(text, str(args.article), cache_dir=cache)
        (out / "ledger.md").write_text(fl.render_md(rep), encoding="utf-8")
        ledger_note = "ledger.md"
    except Exception as e:  # 對帳只是標註，失敗不擋來源包
        ledger_note = f"（對帳沒跑成：{e}）"

    lines = [f"# 來源包：{args.article}", "",
             "來源包只省取證的時間。字面找得到不代表來源支持那句話。", "",
             "| 腳註 | 抓取結果 | 字數 | 檔案 | 網址 |", "| --- | --- | --- | --- | --- |"]
    for fid, url, status, n, fn, _ in rows:
        flag = "（太短，可能沒抓到正文）" if url and n < 300 else ""
        lines.append(f"| [^{fid}] | {status}{flag} | {n} | {fn} | {url} |")
    lines += ["", f"- 維基百科條目：{wt or '查無'}（{len(wbody)} 字）→ wiki-zh.txt",
              f"- 維基資料：{qid or '無'} → wikidata.json", f"- 對帳標註：{ledger_note}", ""]
    (out / "INDEX.md").write_text("\n".join(lines), encoding="utf-8")
    print("\n".join(lines))
    return 0


if __name__ == "__main__":
    sys.exit(main())
