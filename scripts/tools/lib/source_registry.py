"""
source_registry — 引用來源分級名單的讀取、格式檢查與網域比對。

名單檔是 data/sources/registry.json（2026-12-31 起；之前是 SOURCES.md §四 4.1／4.2 兩張
Markdown 表，評分程式直接解析表格）。SOURCES.md §四 留判準說明，4.1、4.2 兩張表改由
scripts/tools/source-registry.py --write-table 從名單檔產生，tests/test_source_registry.py
確認兩邊一致。

評分（lib/citation_score.py）只 import 這一份，不自己讀名單。
"""
from __future__ import annotations

import json
import re
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[3]
REGISTRY = ROOT / "data" / "sources" / "registry.json"
SOURCES = ROOT / "SOURCES.md"

WEIGHT_GRADES = ("高", "中", "低")
LISTED_GRADES = WEIGHT_GRADES + ("平台",)  # 「平台」＝照腳註標題開頭的發布者歸類
DOMAIN_FIELDS = ("domain", "names", "grade", "type", "reason", "updated")
WEIGHT_FIELDS = ("grade", "weight", "criterion", "examples")

DOMAIN_RE = re.compile(r"^\.?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
LINK_RE = re.compile(r"\[([^\]]*)\]\((https?://[^)\s]+)\)")


class RegistryError(RuntimeError):
    """名單檔讀不到、不是合法 JSON，或格式檢查沒過。"""


def norm_host(host: str) -> str:
    host = host.lower().split(":")[0]
    for pre in ("www.", "m."):
        if host.startswith(pre):
            host = host[len(pre):]
    return host


def validate(data) -> list[str]:
    """回傳全部格式錯誤（空清單＝通過）。一次列完，不在第一個錯就停。"""
    errs = []
    if not isinstance(data, dict):
        return ["最外層要是物件，含 weights 與 domains"]
    weights = data.get("weights")
    if not isinstance(weights, list) or not weights:
        errs.append("weights 要是非空陣列")
        weights = []
    seen_w = set()
    for i, w in enumerate(weights):
        where = f"weights[{i}]"
        if not isinstance(w, dict):
            errs.append(f"{where} 要是物件")
            continue
        for k in WEIGHT_FIELDS:
            if k not in w:
                errs.append(f"{where} 缺 {k}")
        g = w.get("grade")
        if g not in WEIGHT_GRADES:
            errs.append(f"{where} 等級 {g!r} 不是 高／中／低")
        elif g in seen_w:
            errs.append(f"{where} 等級 {g} 重複")
        seen_w.add(g)
        wt = w.get("weight")
        if isinstance(wt, bool) or not isinstance(wt, (int, float)) or not 0 <= wt <= 1:
            errs.append(f"{where} 權重 {wt!r} 要是 0 到 1 的數字")
        for k in ("criterion", "examples"):
            if k in w and (not isinstance(w[k], str) or not w[k].strip()):
                errs.append(f"{where} {k} 不能是空的")
    for g in WEIGHT_GRADES:
        if weights and g not in seen_w:
            errs.append(f"weights 少了等級 {g}")
    domains = data.get("domains")
    if not isinstance(domains, list) or not domains:
        errs.append("domains 要是非空陣列")
        domains = []
    seen = {}
    for i, d in enumerate(domains):
        where = f"domains[{i}]"
        if not isinstance(d, dict):
            errs.append(f"{where} 要是物件")
            continue
        dom = d.get("domain")
        if isinstance(dom, str):
            where = f"domains[{i}]（{dom}）"
        for k in DOMAIN_FIELDS:
            if k not in d:
                errs.append(f"{where} 缺 {k}")
        extra = set(d) - set(DOMAIN_FIELDS)
        if extra:
            errs.append(f"{where} 有不認得的欄位：{'、'.join(sorted(extra))}")
        if "domain" in d:
            if not isinstance(dom, str) or not DOMAIN_RE.match(dom):
                errs.append(f"{where} 網域 {dom!r} 格式不對（小寫、不含 http:// 與路徑；結尾規則以 . 開頭）")
            elif dom in seen:
                errs.append(f"{where} 網域重複（第一次出現在 domains[{seen[dom]}]）")
            else:
                seen[dom] = i
        g = d.get("grade")
        if "grade" in d and g not in LISTED_GRADES:
            errs.append(f"{where} 等級 {g!r} 只能是 高／中／低／平台")
        names = d.get("names")
        if "names" in d:
            if not isinstance(names, list) or not all(isinstance(n, str) and n.strip() for n in names):
                errs.append(f"{where} names 要是字串陣列，不能有空字串")
            elif g != "平台" and not names:
                errs.append(f"{where} 不是平台，names 至少要有一個名稱")
            elif any("／" in n or "|" in n for n in names):
                errs.append(f"{where} 名稱裡不能有「／」或「|」（別名請分開成陣列元素）")
        for k in ("type", "reason"):
            if k in d and (not isinstance(d[k], str) or not d[k].strip()):
                errs.append(f"{where} {k} 不能是空的")
            elif k in d and "|" in d[k]:
                errs.append(f"{where} {k} 不能有「|」（會弄壞 SOURCES.md 的表）")
        up = d.get("updated")
        if "updated" in d and (not isinstance(up, str) or not DATE_RE.match(up)):
            errs.append(f"{where} updated {up!r} 要寫成 YYYY-MM-DD")
    return errs


def load(path: Path | str = REGISTRY) -> dict:
    """讀名單檔並檢查格式；不過就丟 RegistryError，訊息列出全部錯誤。"""
    path = Path(path)
    if not path.exists():
        raise RegistryError(f"讀不到 {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        raise RegistryError(f"{path} 不是合法的 JSON：{e}") from e
    errs = validate(data)
    if errs:
        raise RegistryError(f"{path} 格式檢查沒過（{len(errs)} 處）：\n  " + "\n  ".join(errs))
    return data


def weights(data: dict) -> dict:
    """等級 → 權重。"""
    return {w["grade"]: float(w["weight"]) for w in data["weights"]}


def domains(data: dict) -> list[dict]:
    """評分用的網域列，順序照名單檔（同長度比對時先出現的勝出）。"""
    out = []
    for d in data["domains"]:
        names = list(d["names"])
        out.append({"domain": d["domain"], "name": names[0] if names else d["domain"],
                    "aliases": names, "grade": d["grade"], "type": d["type"],
                    "reason": d["reason"], "updated": d["updated"]})
    return out


def _section(text: str, head_prefix: str) -> str:
    m = re.search(r"^## " + re.escape(head_prefix) + r".*?$(.*?)(?=^## |\Z)", text, re.M | re.S)
    return m.group(1) if m else ""


def designated_hosts(sources: Path | str = SOURCES) -> set:
    """SOURCES.md §二、§三 指定來源清單裡的網域（判斷「指定／補充」用）。"""
    sources = Path(sources)
    if not sources.exists():
        raise RegistryError(f"讀不到 {sources}")
    text = sources.read_text(encoding="utf-8")
    listed = set()
    for head in ("二", "三"):
        for _t, url in LINK_RE.findall(_section(text, head)):
            h = norm_host(urlparse(url).netloc)
            if h:
                listed.add(h)
    return listed


def match_domain(host: str, domains):
    """最長比對：booksfromtaiwan.moc.gov.tw 先比 moc.gov.tw，再比 .gov.tw。"""
    best = None
    for d in domains:
        dom = d["domain"]
        hit = (host.endswith(dom) and dom.startswith(".")) or host == dom or host.endswith("." + dom)
        if hit and (best is None or len(dom.lstrip(".")) > len(best["domain"].lstrip("."))):
            best = d
    return best


def match_publisher(title: str, domains):
    """平台網址：腳註標題開頭的機構名稱（最長的別名勝出）。"""
    t = title.strip().lstrip("《〈[").strip()
    best = None
    for d in domains:
        if d["grade"] == "平台":
            continue
        for a in d["aliases"]:
            if t.startswith(a) and (best is None or len(a) > best[1]):
                best = (d, len(a))
    return best[0] if best else None


# ── SOURCES.md §四 兩張表：由名單檔產生，測試確認一致 ──────────────────────

TABLE_MARK = "<!-- source-registry:{which}:{edge} -->"


def _md_table(header, rows):
    lines = ["| " + " | ".join(header) + " |", "| " + " | ".join("---" for _ in header) + " |"]
    lines += ["| " + " | ".join(r) + " |" for r in rows]
    return "\n".join(lines)


def render_weights_table(data: dict) -> str:
    return _md_table(("等級", "權重", "判準", "例"),
                     [(w["grade"], f"{float(w['weight']):.1f}", w["criterion"], w["examples"])
                      for w in data["weights"]])


def render_domains_table(data: dict) -> str:
    return _md_table(("網域", "名稱（別名用／分隔）", "等級", "類型", "理由", "更新"),
                     [(d["domain"], "／".join(d["names"]) or "—", d["grade"], d["type"], d["reason"], d["updated"])
                      for d in data["domains"]])


def _block(text: str, which: str):
    start, end = TABLE_MARK.format(which=which, edge="start"), TABLE_MARK.format(which=which, edge="end")
    i, j = text.find(start), text.find(end)
    if i < 0 or j < i:
        raise RegistryError(f"SOURCES.md 找不到 {start} … {end}")
    return i + len(start), j


def write_tables(data: dict, sources: Path | str = SOURCES) -> bool:
    """把兩張表寫回 SOURCES.md 的標記之間；回傳有沒有改動。"""
    sources = Path(sources)
    text = old = sources.read_text(encoding="utf-8")
    for which, render in (("weights", render_weights_table), ("domains", render_domains_table)):
        a, b = _block(text, which)
        text = text[:a] + "\n\n" + render(data) + "\n\n" + text[b:]
    if text != old:
        sources.write_text(text, encoding="utf-8")
    return text != old


def _rows_in(block: str):
    for line in block.splitlines():
        line = line.strip()
        if not line.startswith("|") or re.match(r"^\|[\s\-|:]+\|$", line):
            continue
        yield tuple(c.strip() for c in line.strip("|").split("|"))


def table_diff(data: dict, sources: Path | str = SOURCES) -> list[str]:
    """SOURCES.md 兩張表跟名單檔比，逐格（不比對齊空白，prettier 會重排）；空清單＝一致。"""
    text = Path(sources).read_text(encoding="utf-8")
    out = []
    for which, render in (("weights", render_weights_table), ("domains", render_domains_table)):
        a, b = _block(text, which)
        want = list(_rows_in(render(data)))
        have = list(_rows_in(text[a:b]))
        if want == have:
            continue
        for k in range(max(len(want), len(have))):
            w = want[k] if k < len(want) else None
            h = have[k] if k < len(have) else None
            if w != h:
                out.append(f"{which} 第 {k} 列：SOURCES.md {h!r}，名單檔 {w!r}")
    return out
