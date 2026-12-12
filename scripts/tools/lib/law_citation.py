"""law_citation — 法條引用檢查的核心：抽取、解析、判定。

CLI（scripts/tools/law-citation-check.py）與 article-health plugin
（lib/article_health/checks/law_citation.py）共用這一份判準，判準不寫兩份。

資料源：法務部全國法規資料庫開放資料（政府資料開放授權條款）
  法律：https://law.moj.gov.tw/api/Ch/Law/JSON
  命令：https://law.moj.gov.tw/api/Ch/Order/JSON
下載與解析都是本模組自己寫的。原始 zip 與精簡索引放本機快取（預設主工作樹的
`.cache/law-db/`，已 gitignore；可用環境變數 TAIWANMD_LAW_DB 指到別處），
整個法規庫不進 git。沒有索引時一律回 None，呼叫端要印「沒有資料，沒有檢查」，
不准印成通過（REFLEXES #85）。

一處引用只落一個桶（REFLEXES #38，不混維度）：

  確定錯（WARN）——只有現行條文＋沿革兩份證據都說「不可能」才進來
    article-nonexistent       條號不在現行條文、沿革也從沒出現過，且大於歷來每一版的條數
                              （沒全文修正過＝現行最大條號就是上限；全文修正過＝要每一版條數都查得到）
    paragraph-nonexistent     項次超出現行條文，而該條自制定後沒被修正過（沿革沒提過、也沒全文修正）
    subparagraph-nonexistent  款次超出，條件同上

  對照現行不符、可能是引舊版或歷史敘述（INFO，需要人看）
    abolished                 法規已廢止（附廢止註記日期）；是否寫成現行由人判
    renamed                   用的是舊名（沿革「原名稱」）
    article-deleted           現行條文是「（刪除）」
    article-not-in-current    條號不在現行條文，但沿革顯示它可能存在於舊版
    paragraph-beyond-current  項次超出現行條文，該條修正過或有全文修正、或引文標了版本年份
    subparagraph-beyond-current

  無法判定（INFO，彙整）
    unresolved-name           法規名不在資料庫（外國法、草案、國際公約、日治律令、打錯字都在這）
    unresolved-foreign        名稱前緊鄰外國／他法域標記（日本、美國、中國、香港⋯）
    unresolved-ambiguous      簡稱一對多（如「性平法」）
    unresolved-boundary       裸法名左邊緊鄰「市／縣／鄉／鎮／省／自治」（可能是地方法規），
                              或緊鄰「國」而不是我國／本國／民國（帝國憲法、各國刑法）
    unresolved-structure      該條條文是定寬硬換行或表格，項款計數不可信

  漏斗（不是判定，只計數；把排除出判定的那一格留在觀察裡，REFLEXES #103）
    anaphora                  本法／同法／該法、泛稱「條例」「施行細則」第 N 條（沒有法規名）
    no-anchor                 「第 N 條」左邊沒有法規名（大多是「第一條鐵路」這種量詞）

判準的限制：資料庫只有每部法規的「現行版」（已廢止者是廢止時的最後一版），
沒有逐條的歷史版本，所以凡可能是引舊版的不准判成錯。
"""

from __future__ import annotations

import datetime as _dt
import io
import json
import os
import re
import urllib.request
import zipfile
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

INDEX_VERSION = 4
SOURCES = {
    "law": "https://law.moj.gov.tw/api/Ch/Law/JSON",
    "order": "https://law.moj.gov.tw/api/Ch/Order/JSON",
}
_UA = "taiwan-md-law-citation-check/1 (+https://github.com/frank890417/taiwan-md)"

# ── 桶 ──────────────────────────────────────────────────────────────────────
OK = "ok"
ART_NONEXISTENT = "article-nonexistent"
PARA_NONEXISTENT = "paragraph-nonexistent"
KUAN_NONEXISTENT = "subparagraph-nonexistent"
ABOLISHED = "abolished"
RENAMED = "renamed"
ART_DELETED = "article-deleted"
ART_NOT_CURRENT = "article-not-in-current"
PARA_BEYOND = "paragraph-beyond-current"
KUAN_BEYOND = "subparagraph-beyond-current"
UNRES_NAME = "unresolved-name"
UNRES_FOREIGN = "unresolved-foreign"
UNRES_AMBIG = "unresolved-ambiguous"
UNRES_BOUNDARY = "unresolved-boundary"
UNRES_STRUCTURE = "unresolved-structure"
ANAPHORA = "anaphora"
NO_ANCHOR = "no-anchor"

DEFINITE = (ART_NONEXISTENT, PARA_NONEXISTENT, KUAN_NONEXISTENT)
NEEDS_LOOK = (ABOLISHED, RENAMED, ART_DELETED, ART_NOT_CURRENT, PARA_BEYOND, KUAN_BEYOND)
UNDETERMINED = (UNRES_NAME, UNRES_FOREIGN, UNRES_AMBIG, UNRES_BOUNDARY, UNRES_STRUCTURE)
FUNNEL_ONLY = (ANAPHORA, NO_ANCHOR)
ALL_BUCKETS = (OK,) + DEFINITE + NEEDS_LOOK + UNDETERMINED + FUNNEL_ONLY

BUCKET_LABEL = {
    OK: "通過",
    ART_NONEXISTENT: "確定錯：條號不存在",
    PARA_NONEXISTENT: "確定錯：項次不存在",
    KUAN_NONEXISTENT: "確定錯：款次不存在",
    ABOLISHED: "法規已廢止（是否寫成現行要人看）",
    RENAMED: "用的是舊名",
    ART_DELETED: "現行條文為（刪除）",
    ART_NOT_CURRENT: "條號不在現行條文（可能是舊版）",
    PARA_BEYOND: "項次超出現行條文（可能是舊版）",
    KUAN_BEYOND: "款次超出現行條文（可能是舊版）",
    UNRES_NAME: "無法判定：法規名不在資料庫",
    UNRES_FOREIGN: "無法判定：外國或他法域",
    UNRES_AMBIG: "無法判定：簡稱一對多",
    UNRES_BOUNDARY: "無法判定：法名左邊界不明",
    UNRES_STRUCTURE: "無法判定：條文結構不可計數",
    ANAPHORA: "漏斗：本法／同法（沒有法名）",
    NO_ANCHOR: "漏斗：第 N 條左邊沒有法名",
}

# ── 數字 ────────────────────────────────────────────────────────────────────
_CN_DIGIT = {"〇": 0, "○": 0, "零": 0, "一": 1, "二": 2, "兩": 2, "三": 3, "四": 4,
             "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
_CN_UNIT = {"十": 10, "百": 100, "千": 1000}
NUM = r"(?:[0-9]+|[〇○零一二三四五六七八九十百千兩]+)"
_FW_DIGITS = str.maketrans("０１２３４５６７８９－", "0123456789-")


def cn2int(s: str) -> int | None:
    """「三十」→30、「一百零一」→101、「一○○」→100、「84」→84。認不得回 None。"""
    s = s.strip()
    if not s:
        return None
    if s.isdigit():
        return int(s)
    if all(ch in _CN_DIGIT for ch in s):  # 一○○ 這種逐位寫法
        n = 0
        for ch in s:
            n = n * 10 + _CN_DIGIT[ch]
        return n
    total, cur = 0, 0
    for ch in s:
        if ch in _CN_DIGIT:
            cur = _CN_DIGIT[ch]
        elif ch in _CN_UNIT:
            unit = _CN_UNIT[ch]
            total += (cur or 1) * unit
            cur = 0
        else:
            return None
    return total + cur


def article_key(base: int, sub: int | None) -> str:
    return f"{base}-{sub}" if sub else str(base)


def _artno_to_key(artno: str) -> str | None:
    """資料庫的條號「第 84-1 條」「12」→「84-1」「12」。"""
    m = re.fullmatch(r"\s*(?:第\s*)?(\d+)(?:\s*-\s*(\d+))?\s*(?:條)?\s*", artno or "")
    if not m:
        return None
    return article_key(int(m.group(1)), int(m.group(2)) if m.group(2) else None)


# ── 條文結構計數 ──────────────────────────────────────────────────────────────
_KUAN_LINE = re.compile(r"^[\s　]*[一二三四五六七八九十百]+(?:、|[\s　]+\S)")
_MU_LINE = re.compile(r"^[\s　]*[（(][一二三四五六七八九十百]+[）)]")
_LINE_END_OK = "。：；？！」』）)…"
_TABLE_CHARS = set("┌┐└┘├┤┬┴┼│─━┃")


def parse_structure(content: str) -> list[int] | None:
    """把條文切成「每項有幾款」的清單；切不準（定寬硬換行、表格）回 None。

    規則（2026-12-12 對全庫 222,188 條校準）：一行一項；以空白開頭的行是硬換行的續行，
    併回上一行；「一、」「一　」開頭的行是款、「（一）」是目，都屬於前一項。併完續行後，
    只要有任何一行不以句讀結尾、且下一行不是款目開頭，就代表還有沒縮排的硬換行，整條
    標成不可計數。表格字元出現也一樣。
    """
    if any(ch in _TABLE_CHARS for ch in content):
        return None
    lines: list[str] = []
    for raw in content.replace("\r\n", "\n").split("\n"):
        if not raw.strip():
            continue
        if lines and raw[:1] in (" ", "　", "\t") and not _KUAN_LINE.match(raw) and not _MU_LINE.match(raw):
            lines[-1] += raw.strip()
        else:
            lines.append(raw.rstrip())
    for i, s in enumerate(lines[:-1]):
        nxt = lines[i + 1]
        if s and s[-1] not in _LINE_END_OK and not _KUAN_LINE.match(nxt) and not _MU_LINE.match(nxt):
            return None
    paras: list[int] = []
    for s in lines:
        if _MU_LINE.match(s):
            if not paras:
                return None
            continue
        if _KUAN_LINE.match(s):
            if not paras:
                # 條文直接以款開頭（臨時條款等），當成一項之下的款
                paras.append(0)
            paras[-1] += 1
            continue
        paras.append(0)
    return paras or [0]


# ── 沿革 ────────────────────────────────────────────────────────────────────
_HIST_ART = re.compile(r"第([0-9、～~\-－,，及至]+)條")


def _expand_hist_list(s: str) -> set[str]:
    out: set[str] = set()
    for part in re.split(r"[、,，及]", s):
        part = part.replace("－", "-").replace("~", "～").replace("至", "～")
        if not part:
            continue
        if "～" in part:
            a, _, b = part.partition("～")
            ma = re.fullmatch(r"(\d+)(?:-(\d+))?", a)
            mb = re.fullmatch(r"(\d+)(?:-(\d+))?", b)
            if not (ma and mb):
                continue
            ab, asub = int(ma.group(1)), ma.group(2)
            bb, bsub = int(mb.group(1)), mb.group(2)
            if asub or bsub:
                # 45-1～45-3、32-1～32-3；跨 base 的少見寫法兩端各記
                if ab == bb and asub and bsub:
                    for k in range(int(asub), int(bsub) + 1):
                        out.add(article_key(ab, k))
                else:
                    out.add(article_key(ab, int(asub) if asub else None))
                    out.add(article_key(bb, int(bsub) if bsub else None))
                    for k in range(ab + 1, bb):
                        out.add(str(k))
            elif bb - ab <= 2000:
                for k in range(ab, bb + 1):
                    out.add(str(k))
            continue
        m = re.fullmatch(r"(\d+)(?:-(\d+))?", part)
        if m:
            out.add(article_key(int(m.group(1)), int(m.group(2)) if m.group(2) else None))
    return out


def parse_history(hist: str) -> dict[str, Any]:
    """從沿革抽：歷次「全文 N 條」、有沒有全文修正、提過的條號、改名紀錄。

    沿革是定寬硬換行（數字會被斷在兩行），所以先拿掉所有空白再比對。
    提過的條號（mentioned）包含施行日期說明裡的條號，只會讓判定更寬鬆（多一條「可能修正過」）。
    """
    h = re.sub(r"\s+", "", hist or "")
    full_counts = [int(n) for n in re.findall(r"全文(\d+)條", h)]
    full_rev = bool(re.search(r"修正(?:公布|發布)?(?:名稱及)?全文|全文修正|修訂全文", h))
    mentioned: set[str] = set()
    for m in _HIST_ART.finditer(h):
        mentioned |= _expand_hist_list(m.group(1))
    # 資料庫本身偶有「新名稱；」這種標點打錯（文化藝術獎助及促進條例），冒號分號都收
    renames = re.findall(r"原名稱[：:]([^；;）)]+)[；;]新名稱[：:；;]([^）)]+)[）)]", h)
    # 第一筆沿革（制定）有沒有寫「全文 N 條」：沒寫的話，全文修正之前那一版有幾條是未知數
    m2 = re.search(r"(?<!\d)2\.(?=中華民國|民國)", h)
    first = h[: m2.start()] if m2 else h
    return {
        "full_counts": full_counts,
        "full_rev": full_rev,
        "first_count": bool(re.search(r"全文\d+條", first)),
        "mentioned": sorted(mentioned),
        "empty": not h,
        "renames": renames,
    }


# ── 快取位置 ──────────────────────────────────────────────────────────────────
def _main_repo_root() -> Path:
    """主工作樹的根。worktree 的 .git 是一個檔案，指回主 repo 的 .git/worktrees/<名>。"""
    here = Path(__file__).resolve()
    root = here.parents[3]
    git = root / ".git"
    if git.is_file():
        try:
            line = git.read_text(encoding="utf-8").strip()
            if line.startswith("gitdir:"):
                gd = Path(line.split(":", 1)[1].strip())
                if not gd.is_absolute():
                    gd = (root / gd).resolve()
                # <main>/.git/worktrees/<name> → <main>
                if gd.parent.name == "worktrees":
                    return gd.parent.parent.parent
        except OSError:
            pass
    return root


def default_cache_dir() -> Path:
    env = os.environ.get("TAIWANMD_LAW_DB")
    if env:
        return Path(env).expanduser()
    return _main_repo_root() / ".cache" / "law-db"


def index_path(cache_dir: Path | None = None) -> Path:
    return (cache_dir or default_cache_dir()) / "index.json"


# ── 下載與建索引 ──────────────────────────────────────────────────────────────
def fetch(cache_dir: Path | None = None, timeout: float = 600.0, log=print) -> dict[str, Path]:
    """下載法律與命令兩個 zip 到快取的 raw/。不經過 article-health plugin（plugin 絕不下載）。"""
    cache_dir = cache_dir or default_cache_dir()
    raw = cache_dir / "raw"
    raw.mkdir(parents=True, exist_ok=True)
    out: dict[str, Path] = {}
    for kind, url in SOURCES.items():
        dest = raw / f"{kind}.zip"
        tmp = dest.with_suffix(".zip.part")
        log(f"⬇️  {kind}: {url}")
        req = urllib.request.Request(url, headers={"User-Agent": _UA})
        with urllib.request.urlopen(req, timeout=timeout) as resp, open(tmp, "wb") as fh:
            while True:
                chunk = resp.read(1 << 20)
                if not chunk:
                    break
                fh.write(chunk)
        if not zipfile.is_zipfile(tmp):
            tmp.unlink(missing_ok=True)
            raise RuntimeError(f"{url} 回的不是 zip")
        tmp.replace(dest)
        log(f"   {dest}（{dest.stat().st_size:,} bytes）")
        out[kind] = dest
    return out


def _read_zip_json(path: Path) -> dict[str, Any]:
    with zipfile.ZipFile(path) as zf:
        names = [n for n in zf.namelist() if n.lower().endswith(".json")]
        if not names:
            raise RuntimeError(f"{path} 裡沒有 json")
        with zf.open(names[0]) as fh:
            return json.load(io.TextIOWrapper(fh, encoding="utf-8-sig"))


def build_index(zip_paths: dict[str, Path], log=print) -> dict[str, Any]:
    laws: list[dict[str, Any]] = []
    source_update: dict[str, str] = {}
    stats = {"articles": 0, "unparsed": 0}
    for kind in ("law", "order"):
        if kind not in zip_paths:
            continue
        data = _read_zip_json(zip_paths[kind])
        source_update[kind] = str(data.get("UpdateDate", ""))
        for law in data.get("Laws", []):
            arts: dict[str, Any] = {}
            max_base = 0
            for a in law.get("LawArticles", []):
                if a.get("ArticleType") != "A":
                    continue
                key = _artno_to_key(a.get("ArticleNo", ""))
                if key is None:
                    continue
                stats["articles"] += 1
                content = a.get("ArticleContent", "") or ""
                base = int(key.split("-")[0])
                max_base = max(max_base, base)
                if re.fullmatch(r"[\s　]*[（(]\s*刪除\s*[）)][\s　。]*", content):
                    arts[key] = "D"
                    continue
                st = parse_structure(content)
                if st is None:
                    stats["unparsed"] += 1
                arts[key] = st
            m = re.search(r"pcode=([A-Za-z0-9]+)", law.get("LawURL", "") or "")
            laws.append({
                "n": law.get("LawName", ""),
                "lv": law.get("LawLevel", ""),
                "ab": (law.get("LawAbandonNote") or "").strip() == "廢",
                "d": law.get("LawModifiedDate", ""),
                "pc": m.group(1) if m else "",
                "max": max_base,
                "hist": parse_history(law.get("LawHistories", "")),
                "a": arts,
            })
        log(f"   {kind}: {len(data.get('Laws', [])):,} 部，資料庫更新 {source_update[kind]}")
        del data
    return {
        "version": INDEX_VERSION,
        "built_at": _dt.datetime.now(_dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": SOURCES,
        "source_update": source_update,
        "stats": stats,
        "laws": laws,
    }


def write_index(index: dict[str, Any], cache_dir: Path | None = None) -> Path:
    p = index_path(cache_dir)
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(".json.part")
    tmp.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(p)
    return p


# ── 別名 ────────────────────────────────────────────────────────────────────
_ALIAS_FILE = Path(__file__).with_name("law_citation_aliases.json")


def load_aliases(path: Path | None = None) -> dict[str, Any]:
    p = path or _ALIAS_FILE
    try:
        data = json.loads(p.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return data.get("aliases", {})


def nkey(name: str) -> str:
    """比對用的鍵：臺→台、去空白。顯示時仍用原名。"""
    return re.sub(r"[\s　]+", "", name).replace("臺", "台")


_DISAMBIG_SUFFIX = re.compile(r"（(?:舊|新)[^）]*）$")


@dataclass
class Law:
    name: str
    level: str
    abolished: bool
    date: str
    pcode: str
    max_base: int
    hist: dict[str, Any]
    articles: dict[str, Any]

    @property
    def url(self) -> str:
        return f"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode={self.pcode}" if self.pcode else ""

    @property
    def date_label(self) -> str:
        d = self.date or ""
        return f"{d[:4]}-{d[4:6]}-{d[6:8]}" if len(d) == 8 and d.isdigit() else d


@dataclass
class Resolution:
    status: str  # current / abolished / renamed / ambiguous / anaphora / unknown
    law: Law | None = None
    note: str = ""
    candidates: list[str] = field(default_factory=list)


_ANAPHORA = {nkey(x) for x in (
    "本法", "同法", "該法", "此法", "前開法", "上開法", "母法", "原法", "新法", "舊法",
    "本條例", "同條例", "該條例", "本通則", "本細則", "同細則", "該細則",
    "本辦法", "同辦法", "該辦法", "本規則", "同規則", "本標準", "本準則", "本綱要",
    "本規程", "本憲法", "本條款", "本公約", "該公約", "同公約", "本約",
    "同一條例", "同一法", "同一辦法", "同一細則",
)}


class Index:
    """精簡索引的查詢介面。可直接從 dict 建（pytest 用手寫小索引，不打外網）。"""

    def __init__(self, data: dict[str, Any], aliases: dict[str, Any] | None = None):
        self.data = data
        self.source_update = data.get("source_update", {})
        _su = str(self.source_update.get("law", "") or "").split(" ")[0]
        _m = re.fullmatch(r"(\d{4})[/-](\d{1,2})[/-](\d{1,2})", _su)
        self.data_date = f"{_m.group(1)}-{int(_m.group(2)):02d}-{int(_m.group(3)):02d}" if _m else (_su or "?")
        self.built_at = data.get("built_at", "")
        self.laws: list[Law] = [
            Law(
                name=l["n"], level=l.get("lv", ""), abolished=bool(l.get("ab")),
                date=l.get("d", ""), pcode=l.get("pc", ""), max_base=int(l.get("max", 0)),
                hist=l.get("hist", {}) or {}, articles=l.get("a", {}) or {},
            )
            for l in data.get("laws", [])
        ]
        self.by_name: dict[str, list[Law]] = {}
        for law in self.laws:
            for nm in {law.name, _DISAMBIG_SUFFIX.sub("", law.name)}:
                self.by_name.setdefault(nkey(nm), []).append(law)
        self.old_names: dict[str, list[tuple[str, Law]]] = {}
        for law in self.laws:
            for old, _new in law.hist.get("renames", []) or []:
                k = nkey(old)
                if k in self.by_name:
                    continue  # 舊名後來又被別的法規拿去當現行名稱：以現行為準
                self.old_names.setdefault(k, []).append((old, law))
        self.aliases: dict[str, Any] = {nkey(k): v for k, v in (aliases if aliases is not None else load_aliases()).items()}
        self.names: set[str] = set(self.by_name) | set(self.old_names) | set(self.aliases) | _ANAPHORA
        self.max_name_len = max((len(n) for n in self.names), default=2)
        self._mentioned_cache: dict[int, set[str]] = {}

    # 解析法規名
    def resolve(self, name: str, _depth: int = 0) -> Resolution:
        k = nkey(name)
        if k in _ANAPHORA:
            return Resolution("anaphora")
        recs = self.by_name.get(k)
        if recs:
            current = [r for r in recs if not r.abolished]
            if current:
                return Resolution("current", current[0])
            return Resolution("abolished", sorted(recs, key=lambda r: r.date)[-1])
        if k in self.aliases and _depth < 3:
            target = self.aliases[k]
            if isinstance(target, list):
                return Resolution("ambiguous", None, candidates=list(target))
            res = self.resolve(target, _depth + 1)
            if res.status in ("current", "abolished", "renamed"):
                res.note = (res.note + f"；「{name}」是「{target}」的簡稱").lstrip("；")
            return res
        for suf in ("施行細則", "施行法"):
            # 「勞基法施行細則」：簡稱＋施行細則，組回全名再查
            if k.endswith(suf) and len(k) > len(suf) and _depth < 3:
                t = self.aliases.get(k[: -len(suf)])
                if isinstance(t, str):
                    res = self.resolve(t + suf, _depth + 1)
                    if res.status in ("current", "abolished", "renamed"):
                        res.note = (res.note + f"；「{name}」是「{t}{suf}」的簡稱").lstrip("；")
                        return res
        olds = self.old_names.get(k)
        if olds:
            targets = {law.name for _, law in olds}
            if len(targets) > 1:
                return Resolution("ambiguous", None, candidates=sorted(targets))
            old, law = olds[0]
            return Resolution("renamed", law, note=f"「{old}」已改名為「{law.name}」")
        return Resolution("unknown")

    def mentioned(self, law: Law) -> set[str]:
        key = id(law)
        if key not in self._mentioned_cache:
            self._mentioned_cache[key] = set(law.hist.get("mentioned", []) or [])
        return self._mentioned_cache[key]

    def alias_problems(self) -> list[str]:
        """別名表裡指不到資料庫的目標（selftest 用，fail loud）。"""
        bad = []
        for k, v in self.aliases.items():
            targets = v if isinstance(v, list) else [v]
            for t in targets:
                r = self.resolve(t)
                if r.status not in ("current", "abolished", "renamed"):
                    bad.append(f"{k} → {t}")
        return bad


_INDEX_MEMO: dict[str, Index | None] = {}


def load_index(path: str | Path | None = None) -> Index | None:
    """讀索引；不存在或壞掉回 None（呼叫端必須說「沒有資料，沒有檢查」）。同一行程內記住結果。"""
    p = Path(path) if path else index_path()
    key = str(p)
    if key in _INDEX_MEMO:
        return _INDEX_MEMO[key]
    idx: Index | None = None
    try:
        data = json.loads(p.read_text(encoding="utf-8"))
        if data.get("version") == INDEX_VERSION and data.get("laws"):
            idx = Index(data)
    except (OSError, ValueError):
        idx = None
    _INDEX_MEMO[key] = idx
    return idx


def clear_memo() -> None:
    _INDEX_MEMO.clear()


# ── 抽取 ────────────────────────────────────────────────────────────────────
_ITEM = rf"{NUM}(?:\s*[-－]\s*{NUM})?"
_SEP = r"(?:、|，|,|及|與|和|或|至|到|～|~)(?:\s*第)?"
_ART = re.compile(
    rf"第\s*(?P<list>{_ITEM}(?:\s*{_SEP}\s*{_ITEM})*)\s*條"
    rf"(?:\s*之\s*(?P<zhi>{NUM}))?"
    rf"(?:\s*第\s*(?P<para>{NUM})\s*項)?"
    rf"(?:\s*第\s*(?P<kuan>{NUM})\s*款)?"
)
# 「§83-1~83-12」「地制法 §83」：§ 寫法（連字號一樣是「之」）
_ART_SECT = re.compile(rf"§\s*(?P<list>{_ITEM}(?:\s*(?:~|～|、|，|,|至)\s*§?\s*{_ITEM})*)")
# 接續：「第 173 條第 1 項與第 3 項、第 174 條第 1 項」中間的「與第 3 項」「前段」先跳過，
# 下一個「第 N 條」才接得上同一部法（2026-12-12 校準時量到長串準用清單在這裡斷掉）。
_CHAIN = re.compile(
    rf"(?:\s*(?:前段|後段|但書|本文))?"
    rf"(?:\s*(?:、|，|及|與|和|或|至|到|～|~)\s*第\s*{NUM}\s*(?:項|款|目)(?:\s*(?:前段|後段|但書|本文))?)*"
    rf"\s*(?:、|，|及|與|和|或|暨|以及|至|到|～|~)\s*(?:同法|該法|同條例)?\s*(?=第\s*{NUM}\s*(?:[-－]\s*{NUM}\s*)?條)"
)
_LAWISH_SUFFIX = re.compile(r"(?:法|條例|通則|規則|細則|辦法|綱要|標準|準則|規程|條款|公約|協定|章程|憲章|律令|律|令|條文)$")
_BRACKETS = {"》": "《", "〉": "〈", "」": "「", "』": "『"}
# 泛稱：單獨出現時指的是前文提過的某部法規，沒有法規名（落 anaphora，只計數）
_GENERIC = re.compile(r"(?:條例|法|法律|專法|特別法|母法|子法|施行細則|細則|施行法|組織法|辦法|規則|規定|條文|法條|憲章|公約)")
_GENERIC_TAIL = re.compile(r"(?:條例|法律|專法|特別法|施行細則|細則|施行法|組織法|辦法|規則|規定|條文|法條)$")
_GENERIC_LEFT = set("依為是靠加它由按照據以從於在與及和或對的之即將把讓使當者年月日再前後該此本同其各")
_VERSION_HINT = re.compile(r"\d{4}|民國|年|舊|修正前|原|版")

# 外國／他法域標記：名稱左邊緊鄰這些詞，就不拿台灣的法規資料庫去判。
_FOREIGN_WORDS = (
    r"(?:日本|美國|美利堅|中國|中共|中華人民共和國|大陸|對岸|港區|香港|澳門|德國|法國|英國|韓國|南韓|北韓|"
    r"歐盟|歐洲|俄羅斯|俄國|蘇聯|新加坡|菲律賓|越南|泰國|印尼|馬來西亞|加拿大|澳洲|紐西蘭|荷蘭|瑞典|挪威|"
    r"丹麥|芬蘭|義大利|西班牙|葡萄牙|瑞士|奧地利|比利時|以色列|印度|巴西|墨西哥|智利|阿根廷|聯合國|國際|"
    r"滿洲國|大清|清朝|清國|日治|總督府|聯邦|州|英屬|葡屬|殖民地)"
)
_FOREIGN = re.compile(_FOREIGN_WORDS + r"(?:的|之|版|現行|當時)?[\s　]*$")
# 字典比不到、整串成了候選名時（「日本民法」），外國標記在名字開頭
_FOREIGN_HEAD = re.compile(r"^" + _FOREIGN_WORDS)



_LOCAL_LEFT = re.compile(r"(?:市|縣|鄉|鎮|省|自治)[\s　]*$")
# 「帝國憲法」「各國刑法」：左邊緊鄰「國」又不是我國／本國／民國 → 不是中華民國的法
_OTHER_STATE_LEFT = re.compile(r"國[\s　]*$")
_OUR_STATE_LEFT = re.compile(r"(?:我國|本國|民國)[\s　]*$")


@dataclass
class Citation:
    pos: int  # 「第」的位置（在傳入文字的座標）
    end: int
    raw: str
    name: str = ""  # 文中寫的法規名（未正規化）
    name_kind: str = ""  # bracket / bare / candidate / anaphora / none
    name_pos: int = -1
    base: int | None = None
    sub: int | None = None
    para: int | None = None
    kuan: int | None = None
    in_range: bool = False
    dash: bool = False  # 之N 是用「84-1」寫的（文中也可能是區間「59-61」）
    version_note: str = ""
    left_ctx: str = ""


@dataclass
class Finding:
    citation: Citation
    bucket: str
    message: str
    law: Law | None = None

    @property
    def is_definite(self) -> bool:
        return self.bucket in DEFINITE


def _normalize(text: str) -> str:
    """等長正規化：全形數字→半形、臺→台。位置不變，回報行號可以直接對原文。"""
    return text.translate(_FW_DIGITS).replace("臺", "台")


def _parse_item(item: str) -> tuple[int | None, int | None]:
    m = re.fullmatch(rf"\s*({NUM})(?:\s*[-－]\s*({NUM}))?\s*", item)
    if not m:
        return None, None
    base = cn2int(m.group(1))
    sub = cn2int(m.group(2)) if m.group(2) else None
    return base, sub


def _item_has_dash(item: str) -> bool:
    return bool(re.search(r"[-－]", item))


def _skip_left_space(t: str, j: int) -> int:
    while j > 0 and t[j - 1] in " \t　":
        j -= 1
    return j


def _find_name(norm: str, p: int, index: Index | None) -> tuple[str, str, int, str]:
    """從「第」往左找法規名。回 (name, kind, name_pos, version_note)。"""
    j = _skip_left_space(norm, p)
    version_note = ""
    if j > 0 and norm[j - 1] in "）)":
        opener = "（" if norm[j - 1] == "）" else "("
        k = norm.rfind(opener, max(0, j - 18), j - 1)
        if k >= 0 and "\n" not in norm[k:j]:
            inner = norm[k + 1:j - 1]
            if _VERSION_HINT.search(inner):
                version_note = inner
            j = _skip_left_space(norm, k)
    if j > 0 and norm[j - 1] in _BRACKETS:
        opener = _BRACKETS[norm[j - 1]]
        k = norm.rfind(opener, max(0, j - 50), j - 1)
        if k >= 0 and "\n" not in norm[k:j]:
            inner = norm[k + 1:j - 1].strip()
            # 引號裡是一整句（引的是條文內容，不是法名）→ 不當法名
            if not inner or re.search(r"[。，；：！？、]", inner):
                return "", "none", -1, version_note
            # 「」『』常是一般引語：只有像法規名或解析得到才收
            if opener in "「『" and not _LAWISH_SUFFIX.search(inner) and not (index and index.resolve(inner).status != "unknown"):
                return "", "none", -1, version_note
            if _GENERIC.fullmatch(inner):
                return inner, "anaphora", k, version_note
            return inner, "bracket", k, version_note
        return "", "none", -1, version_note
    if index is not None:
        for length in range(min(index.max_name_len, j), 1, -1):
            cand = norm[j - length:j]
            if cand in index.names:
                kind = "anaphora" if cand in _ANAPHORA else "bare"
                return cand, kind, j - length, version_note
    # 字典沒中：看左邊是不是像法規名的尾巴
    k = j
    while k > 0 and "一" <= norm[k - 1] <= "鿿" and j - k < 24:
        k -= 1
    run = norm[k:j]
    if run and index is not None and _LAWISH_SUFFIX.search(run):
        # 字典比不到的組合（簡稱＋施行細則等）：從最長的尾巴往短試 resolve
        for s in range(0, len(run) - 1):
            sub = run[s:]
            st = index.resolve(sub).status
            if st not in ("unknown",):
                return sub, ("anaphora" if st == "anaphora" else "bare"), k + s, version_note
    gm = _GENERIC_TAIL.search(run) if run else None
    if gm and (gm.start() == 0 or run[gm.start() - 1] in _GENERIC_LEFT or run[gm.start() - 1].isdigit()):
        # 「依條例第 N 條」「它是條例」「施行細則第 N 條」：泛稱，沒有法規名
        return run[gm.start():], "anaphora", k + gm.start(), version_note
    if run and _LAWISH_SUFFIX.search(run):
        # 去掉句首功能詞，留下候選名給人看
        cand = re.sub(r"^(?:依據|根據|依照|按照|違反|觸犯|適用|援引|引用|修正|依|按|照|即|如|及|與|和|或|的|在|而|但|由|於|對|將|把|以|從)+", "", run)
        if nkey(cand) in _ANAPHORA or nkey(run) in _ANAPHORA or re.search(r"(?:本|同|該|此)(?:法|條例|細則|辦法|規則)$", run):
            return run[-3:], "anaphora", j - 3, version_note
        return cand or run, "candidate", j - len(cand or run), version_note
    return "", "none", -1, version_note


def extract(text: str, index: Index | None) -> list[Citation]:
    """抽出所有「第 N 條」並附上左邊找到的法規名（找不到就標 none）。

    同一個法規名後面用頓號、及、至⋯⋯接下去的「第 M 條」沿用同一個法規名。
    """
    norm = _normalize(text)
    out: list[Citation] = []
    inherited: tuple[str, str, int, str] | None = None
    inherit_until = -1
    matches = sorted(
        [(m.start(), m, False) for m in _ART.finditer(norm)]
        + [(m.start(), m, True) for m in _ART_SECT.finditer(norm)],
        key=lambda x: x[0],
    )
    for p, m, is_sect in matches:
        if inherited is not None and p == inherit_until:
            name, kind, npos, vnote = inherited
            chained = True
        else:
            name, kind, npos, vnote = _find_name(norm, p, index)
            chained = False
        sep_re = r"(?:~|～|、|，|,|至)\s*§?" if is_sect else _SEP
        items = re.split(rf"\s*{sep_re}\s*", m.group("list"))
        seps = re.findall(sep_re, m.group("list"))
        is_range_list = any(re.match(r"(?:至|到|～|~)", s) for s in seps)
        gd = m.groupdict()
        zhi = cn2int(gd["zhi"]) if gd.get("zhi") else None
        para = cn2int(gd["para"]) if gd.get("para") else None
        kuan = cn2int(gd["kuan"]) if gd.get("kuan") else None
        left_ctx = norm[max(0, (npos if npos >= 0 else p) - 8):(npos if npos >= 0 else p)]
        for i, item in enumerate(items):
            base, sub = _parse_item(item)
            if base is None:
                continue
            dash = _item_has_dash(item)
            last = i == len(items) - 1
            if last and zhi is not None and sub is None:
                sub = zhi
            out.append(Citation(
                pos=p, end=m.end(), raw=text[p:m.end()], name=name, name_kind=kind,
                name_pos=npos, base=base, sub=sub,
                para=para if (last and len(items) == 1) else None,
                kuan=kuan if (last and len(items) == 1) else None,
                in_range=is_range_list or (chained and inherited_range_flag(norm, inherit_until)),
                dash=dash, version_note=vnote, left_ctx=left_ctx,
            ))
        # 下一個「第」若緊接在連接詞後面，沿用這個法規名
        cm = _CHAIN.match(norm, m.end())
        if cm and kind in ("bracket", "bare", "candidate"):
            inherited = (name, kind, npos, vnote)
            inherit_until = cm.end()
        else:
            inherited = None
            inherit_until = -1
    return out


def inherited_range_flag(norm: str, pos: int) -> bool:
    """接續的「第 M 條」前面的連接詞是不是區間（至／到／～）。"""
    seg = norm[max(0, pos - 4):pos]
    return bool(re.search(r"(?:至|到|～|~)\s*$", seg))


def count_candidates(text: str) -> int:
    """沒有索引時估「像法條引用」的處數：左邊有書名號或法規名尾巴的「第 N 條」。"""
    n = 0
    for c in extract(text, None):
        if c.name_kind in ("bracket", "candidate", "anaphora"):
            n += 1
    return n


# ── 判定 ────────────────────────────────────────────────────────────────────
def _definite_article_missing(index: Index, law: Law, key: str, base: int, sub: int | None) -> bool:
    h = law.hist or {}
    if h.get("empty", True):
        return False
    if key in index.mentioned(law):
        return False
    if sub is None:
        if base <= law.max_base:
            return False
        if not h.get("full_rev", False):
            # 沒全文修正過：部分修正只會在後面增訂或標（刪除），不會重編號，歷來每一版都不超過現行最大條號
            return True
        # 全文修正過：要知道每一版的條數。第一版（制定）沒寫條數就證不出來（2026-12-12 原住民族教育法第 47 條）
        if not h.get("first_count", False):
            return False
        return base > max([law.max_base] + list(h.get("full_counts", []) or []))
    # 之N：沿革沒提過、而且從沒全文修正過（全文修正前的版本可能有過）
    return not h.get("full_rev", False) and base <= law.max_base


def _article_untouched(index: Index, law: Law, key: str) -> bool:
    """該條自制定後沒被動過：沿革沒提過它、也沒有全文修正。"""
    h = law.hist or {}
    return (not h.get("empty", True)) and (not h.get("full_rev", False)) and key not in index.mentioned(law)


def judge(c: Citation, index: Index) -> Finding:
    art_label = f"第 {c.base} 條" + (f"之 {c.sub}" if c.sub else "")
    if c.name_kind == "anaphora":
        return Finding(c, ANAPHORA, f"「{c.name}{art_label}」沒有法規名")
    if c.name_kind == "none" or not c.name:
        return Finding(c, NO_ANCHOR, f"「{art_label}」左邊沒有法規名")
    if _FOREIGN.search(c.left_ctx) or (c.name_kind == "candidate" and _FOREIGN_HEAD.match(c.name)):
        return Finding(c, UNRES_FOREIGN, f"「{c.name}」前面是外國或他法域標記（…{c.left_ctx}），不拿台灣法規資料庫判")
    if (c.name_kind == "bare" and c.name_pos > 0 and _OTHER_STATE_LEFT.search(c.left_ctx)
            and not _OUR_STATE_LEFT.search(c.left_ctx)):
        return Finding(c, UNRES_BOUNDARY, f"「{c.name}」左邊是「{c.left_ctx[-4:]}」，可能是別國的法")
    if c.name_kind == "bare" and c.name_pos > 0 and _LOCAL_LEFT.search(c.left_ctx):
        # 2026-12-12 首跑：泛用的「左邊黏著漢字就存疑」15 筆全是台灣法規的正當引用
        # （打開／可透過／1992 年／補強⋯），外國法另有 _FOREIGN 接住。只留地方自治法規這一型：
        # 「臺北市⋯自治條例」的尾巴可能剛好是一部中央法規的名字。
        return Finding(c, UNRES_BOUNDARY, f"「{c.name}」左邊是「{c.left_ctx[-4:]}」，可能是地方自治法規")
    res = index.resolve(c.name)
    if res.status == "anaphora":
        return Finding(c, ANAPHORA, f"「{c.name}{art_label}」沒有法規名")
    if res.status == "ambiguous":
        return Finding(c, UNRES_AMBIG, f"「{c.name}」可能指 {'、'.join(res.candidates)}")
    if res.status == "unknown":
        return Finding(c, UNRES_NAME, f"「{c.name}」不在全國法規資料庫（外國法、草案、公約、日治律令或打錯字）")
    law = res.law
    assert law is not None
    key = article_key(c.base or 0, c.sub)
    data_note = f"（對照 {index.data_date} 的現行條文）"
    if res.status == "abolished":
        tail = "" if key in law.articles else f"；廢止前最後一版也沒有{art_label}"
        return Finding(c, ABOLISHED, f"〈{law.name}〉已廢止（{law.date_label}）{tail}", law)
    if res.status == "renamed":
        return Finding(c, RENAMED, res.note, law)
    # 現行法規
    struct = law.articles.get(key, "__missing__")
    if struct == "__missing__" and c.dash and c.sub and c.base and c.sub > c.base:
        # 「第 59-61 條」：資料庫的連字號是「之」，文章裡常是區間。之 61 不存在、59 到 61 都在 → 當區間讀
        if str(c.base) in law.articles and str(c.sub) in law.articles:
            return Finding(c, OK, f"通過（讀成第 {c.base} 至 {c.sub} 條）", law)
        return Finding(c, ART_NOT_CURRENT, f"〈{law.name}〉「第 {c.base}-{c.sub} 條」讀成之{c.sub}或區間都對不上現行條文{data_note}", law)
    if struct == "__missing__":
        if not c.version_note and _definite_article_missing(index, law, key, c.base or 0, c.sub):
            return Finding(c, ART_NONEXISTENT, f"〈{law.name}〉沒有{art_label}：現行最大到第 {law.max_base} 條，沿革也沒出現過{data_note}", law)
        return Finding(c, ART_NOT_CURRENT, f"〈{law.name}〉現行條文沒有{art_label}，沿革顯示可能是舊版條號{data_note}", law)
    if struct == "D":
        return Finding(c, ART_DELETED, f"〈{law.name}〉{art_label}現行條文是「（刪除）」{data_note}", law)
    if c.para is None and c.kuan is None:
        return Finding(c, OK, "通過", law)
    if struct is None:
        return Finding(c, UNRES_STRUCTURE, f"〈{law.name}〉{art_label}是定寬硬換行或表格，項款數不可信", law)
    paras: list[int] = list(struct)
    untouched = _article_untouched(index, law, key) and not c.version_note
    if c.para is not None and c.para > len(paras):
        b = PARA_NONEXISTENT if untouched else PARA_BEYOND
        why = "該條自制定後沒修正過" if untouched else "該條修正過或曾全文修正，可能是舊版"
        return Finding(c, b, f"〈{law.name}〉{art_label}只有 {len(paras)} 項，沒有第 {c.para} 項（{why}）{data_note}", law)
    if c.kuan is not None:
        if c.para is not None:
            n_kuan = paras[c.para - 1] if 0 < c.para <= len(paras) else 0
            where = f"第 {c.para} 項"
        else:
            n_kuan = max(paras) if paras else 0
            where = "各項"
        if c.kuan > n_kuan:
            b = KUAN_NONEXISTENT if untouched else KUAN_BEYOND
            why = "該條自制定後沒修正過" if untouched else "該條修正過或曾全文修正，可能是舊版"
            return Finding(c, b, f"〈{law.name}〉{art_label}{where}最多 {n_kuan} 款，沒有第 {c.kuan} 款（{why}）{data_note}", law)
    return Finding(c, OK, "通過", law)


def scan_text(text: str, index: Index) -> list[Finding]:
    return [judge(c, index) for c in extract(text, index)]


def line_of(text: str, pos: int) -> int:
    return text.count("\n", 0, pos) + 1
