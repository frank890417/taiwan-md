"""sc_urls.py — Search Console 網址正規化，歸到「哪一篇文章／哪一頁」。

為什麼要有這份（2026-12-13）：SC 的 page 維度回的是 Google 看到的原始網址。同一篇
文章在 SC 裡會散成很多列：
  - 中文正本 /people/周杰倫/ 與十二語譯本 /en/people/jay-chou/ …
  - 分享鈕送出的英文別名 /people/jay-chou/（config/article-aliases.json）
  - 改名留下的舊網址（config/redirects-generated.json、redirects-manual.txt、
    astro.config.mjs 的單行 redirect）
  - 沒有尾斜線的版本 /food/會客菜 與 /food/會客菜/（2026-12-04～10 有 32 組）
  - 搜尋結果下方的跳轉連結 /politics/議員制度/#某節（同一個結果多算的曝光）
以前每支工具各自拆（article-census 只認中文正本、fetch-search-console 的 404 偵測拿
九月的 sitemap 比），同一篇的數字散在好幾處沒人加總。這裡是唯一的歸戶規則，
fetch-sc-pages.py（日帳）、sc-query.py --article、fetch-search-console.py 共用。

歸戶結果三種（一列都不丟）：
  article     文章：key = 中文正本相對 knowledge/ 的路徑，例 'People/周杰倫.md'
              （沒有中文來源的孤兒譯文，key 是譯文自己的路徑 'en/People/x.md'）
  page        非文章頁：key = 'page:' + 去掉語言前綴的路徑，例 'page:/terminology/吃瓜/'
              （/en/dashboard/ 與 /dashboard/ 歸同一個 key，語言另記）
  unresolved  長得像文章網址（/分類/slug/）但 knowledge/ 找不到、redirect 也接不回：
              key = 'unresolved:' + 原路徑。這就是 SC 裡真正的疑似 404。

不 import google、不連網；純讀 repo 檔案，tests/test_sc_urls.py 直接測。
"""

from __future__ import annotations

import json
import re
import sys
import unicodedata
import urllib.parse
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
SITE_HOSTS = {"taiwan.md", "www.taiwan.md"}
SITE_ORIGIN = "https://taiwan.md"
ZH = "zh-TW"

# 有副檔名的才不補尾斜線（文章 slug 沒有點，2026-12-13 全庫掃過）
_FILE_EXT = {
    "xml", "json", "txt", "md", "html", "htm", "rss", "css", "js", "mjs", "png",
    "jpg", "jpeg", "webp", "gif", "svg", "ico", "pdf", "csv", "zip", "woff2",
    "avif", "mp3", "mp4", "webmanifest",
}
_PCT = re.compile(r"%[0-9A-Fa-f]{2}")


def _translation_langs() -> list[str]:
    sys.path.insert(0, str(REPO / "scripts" / "tools" / "lang-sync"))
    import langs  # noqa: E402  languages.mjs 的單一橋，少於十語會自己叫

    return list(langs.ALL_TRANSLATION_LANGS)


def _category_folders() -> dict[str, str]:
    sys.path.insert(0, str(REPO / "scripts" / "tools" / "lib"))
    from categories import CATEGORY_FOLDERS  # noqa: E402

    return dict(CATEGORY_FOLDERS)


# ── 網址正規化 ───────────────────────────────────────────────────────────────


@dataclass(frozen=True)
class NormUrl:
    raw: str
    path: str  # 解碼、NFC、開頭斜線、頁面型路徑補尾斜線
    anchor: str  # 解碼後的 #片段（不含 #），沒有就是 ''
    host: str
    slash_added: bool  # 原網址沒有尾斜線、這裡補上的
    double_encoded: bool  # 解了兩次才乾淨（%25E5…）
    had_query: bool


def _decode(s: str) -> tuple[str, bool]:
    once = urllib.parse.unquote(s)
    if _PCT.search(once):
        twice = urllib.parse.unquote(once)
        if twice != once:
            return twice, True
    return once, False


def normalize_url(raw: str) -> NormUrl:
    """任何 SC page 網址（或站內路徑）→ NormUrl。不判斷它是哪一篇。"""
    s = (raw or "").strip()
    if s.startswith("//"):
        s = "https:" + s
    parts = urllib.parse.urlsplit(s)
    host = (parts.netloc or "").lower()
    path, dbl = _decode(parts.path or "/")
    anchor, _ = _decode(parts.fragment or "")
    path = unicodedata.normalize("NFC", path)
    anchor = unicodedata.normalize("NFC", anchor)
    path = re.sub(r"/{2,}", "/", path)
    if not path.startswith("/"):
        path = "/" + path
    if path.endswith("/index.html"):
        path = path[: -len("index.html")]
    slash_added = False
    last = path.rsplit("/", 1)[-1]
    ext = last.rsplit(".", 1)[-1].lower() if "." in last else ""
    if not path.endswith("/") and ext not in _FILE_EXT:
        path += "/"
        slash_added = True
    return NormUrl(
        raw=raw,
        path=path,
        anchor=anchor,
        host=host,
        slash_added=slash_added,
        double_encoded=dbl,
        had_query=bool(parts.query),
    )


def encode_path(path: str) -> str:
    """站內路徑 → SC 回報的編碼形式（UTF-8 百分比編碼、大寫 hex、空白 %20）。"""
    return urllib.parse.quote(path, safe="/-_.~!$&'()*+,;=:@")


# ── 歸戶 ─────────────────────────────────────────────────────────────────────


@dataclass(frozen=True)
class Resolved:
    key: str
    kind: str  # article | page | unresolved
    lang: str  # zh-TW / en / ja …
    via: str  # direct | alias | redirect | redirect+alias | page | unresolved
    path: str  # 實際歸戶用的路徑（redirect 之後）


def _frontmatter_title(fp: Path) -> str | None:
    """frontmatter 的 title。逐行讀到第二個 ---（description 很長的譯文 frontmatter 會超過 4KB）。"""
    v = None
    try:
        with fp.open(encoding="utf-8") as f:
            if f.readline().strip() != "---":
                return None
            for _ in range(400):
                line = f.readline()
                if not line or line.strip() == "---":
                    break
                if line.startswith("title:"):
                    v = line[len("title:"):].strip()
                    break
    except OSError:
        return None
    if not v:
        return None
    if len(v) >= 2 and v[0] == v[-1] and v[0] in "'\"":
        v = v[1:-1]
    return v.replace("''", "'").strip() or None


def _fold(s: str) -> str:
    return re.sub(r"[\s\-_]+", " ", unicodedata.normalize("NFKC", s).casefold()).strip()


def _norm_path(p: str) -> str:
    return normalize_url(p).path


class Resolver:
    """讀 repo 的文章清單、譯文對照、別名、redirect，回答「這個網址是哪一篇」。"""

    def __init__(self, repo: Path = REPO, *, langs=None, categories=None):
        self.repo = Path(repo)
        self.langs = list(langs) if langs is not None else _translation_langs()
        self.lang_set = set(self.langs)
        self.cat_to_folder = dict(categories) if categories is not None else _category_folders()
        self.folder_to_cat = {f: c for c, f in self.cat_to_folder.items()}
        k = self.repo / "knowledge"

        # 中文正本：knowledge/{Folder}/{stem}.md（底線開頭的不是文章）
        self.zh_articles: set[str] = set()
        for folder in self.cat_to_folder.values():
            d = k / folder
            if d.is_dir():
                for fp in d.glob("*.md"):
                    if not fp.name.startswith("_"):
                        self.zh_articles.add(unicodedata.normalize("NFC", f"{folder}/{fp.name}"))

        # 譯文 → 中文正本
        self.tr_to_zh: dict[str, str] = {}
        tf = k / "_translations.json"
        if tf.is_file():
            for tr, zh in json.loads(tf.read_text(encoding="utf-8")).items():
                self.tr_to_zh[unicodedata.normalize("NFC", tr)] = unicodedata.normalize("NFC", zh)
        self.zh_to_tr: dict[str, dict[str, str]] = {}
        for tr, zh in self.tr_to_zh.items():
            lang = tr.split("/", 1)[0]
            self.zh_to_tr.setdefault(zh, {})[lang] = tr

        # 英文別名：'people/jay-chou' → 'People/周杰倫'
        self.aliases: dict[str, str] = {}
        af = self.repo / "config" / "article-aliases.json"
        if af.is_file():
            for a, t in json.loads(af.read_text(encoding="utf-8")).items():
                self.aliases[unicodedata.normalize("NFC", a)] = unicodedata.normalize("NFC", t)
        self.zh_to_alias: dict[str, str] = {}
        for a, t in self.aliases.items():
            self.zh_to_alias.setdefault(f"{t}.md", a)

        self.redirects = self._load_redirects()
        self._titles: dict[str, list[str]] | None = None

    # redirect 來源：產生的 JSON、手寫 _redirects（不含萬用字元）、astro.config 的單行寫法
    def _load_redirects(self) -> dict[str, str]:
        out: dict[str, str] = {}
        gen = self.repo / "config" / "redirects-generated.json"
        if gen.is_file():
            for a, b in json.loads(gen.read_text(encoding="utf-8")).items():
                out[_norm_path(a)] = _norm_path(b)
        man = self.repo / "config" / "redirects-manual.txt"
        if man.is_file():
            for line in man.read_text(encoding="utf-8").splitlines():
                line = line.strip()
                if not line or line.startswith("#"):
                    continue
                bits = line.split()
                if len(bits) >= 2 and "*" not in bits[0] and bits[1].startswith("/"):
                    out.setdefault(_norm_path(bits[0]), _norm_path(bits[1]))
        astro = self.repo / "astro.config.mjs"
        if astro.is_file():
            for m in re.finditer(
                r"^\s*'(/[^']+)':\s*'(/[^']+)',?\s*(?://.*)?$",
                astro.read_text(encoding="utf-8"),
                re.M,
            ):
                out.setdefault(_norm_path(m.group(1)), _norm_path(m.group(2)))
        out = {a: b for a, b in out.items() if a != b}
        return out

    def split_lang(self, path: str) -> tuple[str, list[str]]:
        segs = [s for s in path.strip("/").split("/") if s]
        if segs and segs[0] in self.lang_set:
            return segs[0], segs[1:]
        return ZH, segs

    def _article(self, path: str) -> tuple[str, str] | None:
        """路徑 → (文章 key, 'direct'|'alias')；不是文章就 None。不跟 redirect。"""
        lang, segs = self.split_lang(path)
        if len(segs) != 2:
            return None
        folder = self.cat_to_folder.get(segs[0].lower())
        if not folder:
            return None
        slug = segs[1]
        if lang == ZH:
            zh = f"{folder}/{slug}.md"
            if zh in self.zh_articles:
                return zh, "direct"
            target = self.aliases.get(f"{segs[0].lower()}/{slug}")
            if target and f"{target}.md" in self.zh_articles:
                return f"{target}.md", "alias"
            return None
        tr = f"{lang}/{folder}/{slug}.md"
        zh = self.tr_to_zh.get(tr)
        if zh:
            return zh, "direct"
        if (self.repo / "knowledge" / tr).is_file():
            return tr, "direct"  # 孤兒譯文：沒有中文來源，就用譯文自己當 key
        return None

    def resolve_path(self, path: str) -> Resolved:
        path = _norm_path(path)
        lang, segs = self.split_lang(path)
        hit = self._article(path)
        if hit:
            return Resolved(hit[0], "article", lang, hit[1], path)
        # 跟 redirect（最多五跳，防循環）
        cur, hops, seen = path, 0, {path}
        while cur in self.redirects and hops < 5:
            cur = self.redirects[cur]
            hops += 1
            if cur in seen:
                break
            seen.add(cur)
            hit = self._article(cur)
            if hit:
                via = "redirect" if hit[1] == "direct" else "redirect+alias"
                return Resolved(hit[0], "article", lang, via, cur)
        if hops:
            # redirect 到非文章頁（例：分類頁、首頁）
            lang2, segs2 = self.split_lang(cur)
            return Resolved("page:/" + "/".join(segs2) + ("/" if segs2 else ""), "page", lang, "redirect", cur)
        if len(segs) == 2 and segs[0].lower() in self.cat_to_folder:
            return Resolved(f"unresolved:{path}", "unresolved", lang, "unresolved", path)
        rest = "/" + "/".join(segs) + ("/" if segs else "")
        return Resolved(f"page:{rest}", "page", lang, "page", path)

    def resolve_url(self, raw: str) -> tuple[NormUrl, Resolved]:
        n = normalize_url(raw)
        return n, self.resolve_path(n.path)

    # ── 反查：一篇文章有哪些網址 ──────────────────────────────────────────────

    def zh_path(self, key: str) -> str | None:
        if key not in self.zh_articles:
            return None
        folder, stem = key[:-3].split("/", 1)
        return f"/{self.folder_to_cat[folder]}/{stem}/"

    def urls_for(self, key: str) -> list[tuple[str, str, str]]:
        """文章 key → [(lang, 站內路徑, via)]：中文正本、別名、每個譯本。page: key 回它自己（各語）。"""
        if key.startswith("page:"):
            p = key[len("page:"):]
            out = [(ZH, p, "page")]
            out += [(lg, f"/{lg}{p}", "page") for lg in self.langs]
            return out
        if key.startswith("unresolved:"):
            return [(self.split_lang(key[len("unresolved:"):])[0], key[len("unresolved:"):], "unresolved")]
        out: list[tuple[str, str, str]] = []
        zp = self.zh_path(key)
        if zp:
            out.append((ZH, zp, "direct"))
            alias = self.zh_to_alias.get(key)
            if alias:
                out.append((ZH, f"/{alias}/", "alias"))
            for lg in self.langs:
                tr = self.zh_to_tr.get(key, {}).get(lg)
                if tr:
                    _, folder, fname = tr.split("/", 2)
                    out.append((lg, f"/{lg}/{self.folder_to_cat.get(folder, folder.lower())}/{fname[:-3]}/", "direct"))
        elif key.count("/") == 2:  # 孤兒譯文
            lg, folder, fname = key.split("/", 2)
            out.append((lg, f"/{lg}/{self.folder_to_cat.get(folder, folder.lower())}/{fname[:-3]}/", "direct"))
        # 舊網址（redirect 指到這篇的）
        known = {p for _, p, _ in out}
        for src in self.redirects:
            if src in known:
                continue
            r = self.resolve_path(src)
            if r.kind == "article" and r.key == key:
                out.append((r.lang, src, r.via))
        return out

    def title(self, key: str) -> str:
        if key in self.zh_articles:
            return _frontmatter_title(self.repo / "knowledge" / key) or key[:-3].split("/", 1)[1]
        if key.startswith(("page:", "unresolved:")):
            return key.split(":", 1)[1]
        return _frontmatter_title(self.repo / "knowledge" / key) or key

    def _title_index(self) -> dict[str, list[str]]:
        """key → 可比對的名字（中文檔名、中文標題、英文檔名、英文標題）。"""
        if self._titles is None:
            idx: dict[str, list[str]] = {}
            k = self.repo / "knowledge"
            for key in self.zh_articles:
                names = [key[:-3].split("/", 1)[1]]
                t = _frontmatter_title(k / key)
                if t:
                    names.append(t)
                en = self.zh_to_tr.get(key, {}).get("en")
                if en:
                    names.append(en.rsplit("/", 1)[1][:-3])
                    et = _frontmatter_title(k / en)
                    if et:
                        names.append(et)
                idx[key] = names
            self._titles = idx
        return self._titles

    def find(self, text: str) -> list[str]:
        """文章路徑／網址／knowledge 路徑／標題 → 候選 key 清單（唯一命中時長度 1）。"""
        q = unicodedata.normalize("NFC", (text or "").strip())
        if not q:
            return []
        # 1. 網址或站內路徑
        if q.startswith(("http://", "https://", "/")):
            r = self.resolve_url(q)[1] if q.startswith("http") else self.resolve_path(q)
            return [r.key]
        # 2. knowledge 路徑（People/周杰倫.md、People/周杰倫、en/People/jay-chou.md）
        kp = q if q.endswith(".md") else f"{q}.md"
        if kp in self.zh_articles:
            return [kp]
        if kp in self.tr_to_zh:
            return [self.tr_to_zh[kp]]
        if "/" in q and (self.repo / "knowledge" / kp).is_file():
            return [kp]
        # 3. 標題：完全相同優先，其次包含（大小寫、連字號與空白視為相同：jay chou = jay-chou）
        cf = _fold(q)
        idx = self._title_index()
        exact = sorted(k for k, names in idx.items() if any(_fold(n) == cf for n in names))
        if exact:
            return exact
        return sorted(k for k, names in idx.items() if any(cf in _fold(n) for n in names))


@lru_cache(maxsize=1)
def default_resolver() -> Resolver:
    return Resolver()


# ── 匯總：一批 SC 列 → 依 key 合併、保留拆分 ─────────────────────────────────


def variant_label(n: NormUrl, r: Resolved) -> str:
    """拆分明細的標籤：語言＋走哪條路進來。例 'zh-TW'、'en'、'zh-TW/alias'、'#'。"""
    if n.anchor:
        return "#"
    tag = r.lang
    if r.via not in ("direct", "page"):
        tag += "/" + r.via
    if n.slash_added:
        tag += "/noslash"
    if n.double_encoded:
        tag += "/double-encoded"
    return tag


def rollup_rows(rows, resolver: Resolver | None = None):
    """[(url, clicks, impressions, position), …] → {key: bucket}。

    bucket = {"kind","clicks","impressions","posw","aclicks","aimpressions","aposw",
              "variants": {label: [clicks, impressions, posw]}, "urls": {url: label}}
    正文（非錨點）與錨點分開記：錨點是同一個搜尋結果下方的跳轉連結，曝光跟正文同框
    （2026-12-04～10 議員制度：94 個帶錨點的查詢，94 個同時有正文列），加進正文會重複算；
    點擊不會重複（使用者只點一條），所以文章點擊＝clicks＋aclicks。
    posw ＝ 排名×曝光，除以曝光才是平均排名，跨天跨網址可以再加總。
    """
    res = resolver or default_resolver()
    out: dict[str, dict] = {}
    for url, c, i, p in rows:
        n, r = res.resolve_url(url)
        b = out.get(r.key)
        if b is None:
            b = out[r.key] = {
                "kind": r.kind, "clicks": 0, "impressions": 0, "posw": 0.0,
                "aclicks": 0, "aimpressions": 0, "aposw": 0.0,
                "variants": {}, "urls": {},
            }
        label = variant_label(n, r)
        if n.anchor:
            b["aclicks"] += c
            b["aimpressions"] += i
            b["aposw"] += p * i
        else:
            b["clicks"] += c
            b["impressions"] += i
            b["posw"] += p * i
        v = b["variants"].setdefault(label, [0, 0, 0.0])
        v[0] += c
        v[1] += i
        v[2] += p * i
        b["urls"][url] = label
    return out
