"""
test_sc_urls.py — SC 網址正規化與歸戶（scripts/tools/lib/sc_urls.py，2026-12-13）

全部用 tmp_path 造一個迷你 repo（兩篇中文、兩篇英譯、一條別名、三種 redirect），
不讀真的 knowledge/、不連網。
"""
import json
import sys
import unicodedata
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools" / "lib"))

import sc_urls  # noqa: E402
from sc_urls import normalize_url, rollup_rows, Resolver  # noqa: E402


def _w(p: Path, text: str):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding="utf-8")


@pytest.fixture()
def repo(tmp_path):
    k = tmp_path / "knowledge"
    _w(k / "People" / "周杰倫.md", "---\ntitle: '周杰倫'\n---\n內文\n")
    _w(k / "People" / "孫燕姿.md", "---\ntitle: '孫燕姿：1票擊敗周杰倫'\n---\n")
    _w(k / "People" / "_草稿.md", "---\ntitle: x\n---\n")
    _w(k / "Culture" / "痞客邦.md", "---\ntitle: '痞客邦'\n---\n")
    long_desc = "x" * 6000  # frontmatter 超過 4KB 也要讀得到 title
    _w(k / "en" / "People" / "jay-chou.md", f"---\ntitle: 'Jay Chou'\ndescription: '{long_desc}'\n---\n")
    _w(k / "en" / "People" / "stefanie-sun.md",
       "---\ntitle: \"Stefanie Sun: Defeating Jay Chou by a Single Vote\"\n---\n")
    _w(k / "en" / "Culture" / "pixnet.md", "---\ntitle: 'PIXNET'\n---\n")
    _w(k / "ja" / "People" / "orphan.md", "---\ntitle: 'Orphan'\n---\n")  # 沒有中文來源
    _w(k / "_translations.json", json.dumps({
        "en/People/jay-chou.md": "People/周杰倫.md",
        "en/People/stefanie-sun.md": "People/孫燕姿.md",
        "en/Culture/pixnet.md": "Culture/痞客邦.md",
    }, ensure_ascii=False))
    _w(tmp_path / "config" / "article-aliases.json",
       json.dumps({"people/jay-chou": "People/周杰倫"}, ensure_ascii=False))
    _w(tmp_path / "config" / "redirects-generated.json",
       json.dumps({"/en/people/jay-chou-old": "/en/people/jay-chou/"}))
    _w(tmp_path / "config" / "redirects-manual.txt",
       "# 註解\n/people/舊名 /people/周杰倫/ 301\n/apple-* /x.png 301\n/old-hub /people/ 301\n")
    _w(tmp_path / "astro.config.mjs", "export default {\n  redirects: {\n    '/people/周董': '/people/周杰倫/',\n  },\n};\n")
    return tmp_path


@pytest.fixture()
def res(repo):
    return Resolver(repo, langs=["en", "ja"], categories={"people": "People", "culture": "Culture"})


# ── 正規化 ───────────────────────────────────────────────────────────────────


@pytest.mark.parametrize("raw,path,anchor,slash_added,dbl", [
    ("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/", "/people/周杰倫/", "", False, False),
    ("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB", "/people/周杰倫/", "", True, False),
    ("https://taiwan.md/politics/%E8%AD%B0%E5%93%A1%E5%88%B6%E5%BA%A6/#sntv-%E6%80%8E",
     "/politics/議員制度/", "sntv-怎", False, False),
    ("https://taiwan.md/people/%25E5%2591%25A8%25E6%259D%25B0%25E5%2580%25AB/", "/people/周杰倫/", "", False, True),
    ("https://taiwan.md/politics/2026%20%E5%8F%B0%E5%8C%97/", "/politics/2026 台北/", "", False, False),
    ("https://www.taiwan.md/en/index.html", "/en/", "", False, False),
    ("https://taiwan.md/sitemap-index.xml", "/sitemap-index.xml", "", False, False),
    ("https://taiwan.md/people/x/?utm_source=t", "/people/x/", "", False, False),
    ("https://taiwan.md//en//people/x", "/en/people/x/", "", True, False),
    ("https://taiwan.md", "/", "", False, False),
])
def test_normalize_table(raw, path, anchor, slash_added, dbl):
    n = normalize_url(raw)
    assert (n.path, n.anchor, n.slash_added, n.double_encoded) == (path, anchor, slash_added, dbl)


def test_normalize_nfd_becomes_nfc():
    nfd = unicodedata.normalize("NFD", "/food/會客菜/")
    assert normalize_url(nfd).path == unicodedata.normalize("NFC", "/food/會客菜/")


def test_encode_path_matches_sc_form():
    assert sc_urls.encode_path("/people/周杰倫/") == "/people/%E5%91%A8%E6%9D%B0%E5%80%AB/"
    assert sc_urls.encode_path("/politics/2026 台北/").startswith("/politics/2026%20")


# ── 歸戶 ─────────────────────────────────────────────────────────────────────


@pytest.mark.parametrize("url,key,kind,lang,via", [
    ("/people/周杰倫/", "People/周杰倫.md", "article", "zh-TW", "direct"),
    ("/People/周杰倫/", "People/周杰倫.md", "article", "zh-TW", "direct"),  # 分類大小寫
    ("/people/jay-chou/", "People/周杰倫.md", "article", "zh-TW", "alias"),
    ("/en/people/jay-chou/", "People/周杰倫.md", "article", "en", "direct"),
    ("/en/people/jay-chou-old", "People/周杰倫.md", "article", "en", "redirect"),
    ("/people/舊名/", "People/周杰倫.md", "article", "zh-TW", "redirect"),
    ("/people/周董/", "People/周杰倫.md", "article", "zh-TW", "redirect"),
    ("/ja/people/orphan/", "ja/People/orphan.md", "article", "ja", "direct"),
    ("/people/_草稿/", "unresolved:/people/_草稿/", "unresolved", "zh-TW", "unresolved"),
    ("/en/people/nobody/", "unresolved:/en/people/nobody/", "unresolved", "en", "unresolved"),
    ("/en/dashboard/", "page:/dashboard/", "page", "en", "page"),
    ("/dashboard/", "page:/dashboard/", "page", "zh-TW", "page"),
    ("/en/", "page:/", "page", "en", "page"),
    ("/people/", "page:/people/", "page", "zh-TW", "page"),
    ("/old-hub/", "page:/people/", "page", "zh-TW", "redirect"),
    ("/terminology/吃瓜/", "page:/terminology/吃瓜/", "page", "zh-TW", "page"),
])
def test_resolve_paths(res, url, key, kind, lang, via):
    r = res.resolve_path(url)
    assert (r.key, r.kind, r.lang, r.via) == (key, kind, lang, via)


def test_wildcard_manual_redirects_are_ignored(res):
    assert not any("*" in k for k in res.redirects)


def test_urls_for_lists_every_known_url(res):
    urls = {(lang, path, via) for lang, path, via in res.urls_for("People/周杰倫.md")}
    assert ("zh-TW", "/people/周杰倫/", "direct") in urls
    assert ("zh-TW", "/people/jay-chou/", "alias") in urls
    assert ("en", "/en/people/jay-chou/", "direct") in urls
    assert ("en", "/en/people/jay-chou-old/", "redirect") in urls
    assert ("zh-TW", "/people/周董/", "redirect") in urls
    assert not any(lang == "ja" for lang, _, _ in urls)  # 沒有 ja 譯本就不列


def test_find_by_title_path_and_url(res):
    assert res.find("周杰倫") == ["People/周杰倫.md"]
    assert res.find("jay chou") == ["People/周杰倫.md"]  # 英文標題，連字號／大小寫不計
    assert res.find("People/周杰倫.md") == ["People/周杰倫.md"]
    assert res.find("People/周杰倫") == ["People/周杰倫.md"]
    assert res.find("en/People/jay-chou.md") == ["People/周杰倫.md"]
    assert res.find("/en/people/jay-chou/") == ["People/周杰倫.md"]
    assert res.find("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB") == ["People/周杰倫.md"]
    assert res.find("pixnet") == ["Culture/痞客邦.md"]


def test_find_ambiguous_returns_all_candidates(res):
    # 「jay」只是部分字串：周杰倫（Jay Chou）與孫燕姿（…Defeating Jay Chou…）都含
    assert res.find("jay") == ["People/周杰倫.md", "People/孫燕姿.md"]
    assert res.find("不存在的文章") == []


def test_title_reads_long_frontmatter(res):
    assert res.title("People/周杰倫.md") == "周杰倫"
    assert "Jay Chou" in res._title_index()["People/周杰倫.md"]


# ── 匯總 ─────────────────────────────────────────────────────────────────────

ROWS = [
    ("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/", 10, 100, 3.0),
    ("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB", 1, 20, 6.0),  # 沒尾斜線
    ("https://taiwan.md/people/jay-chou/", 2, 30, 4.0),  # 別名
    ("https://taiwan.md/en/people/jay-chou/", 5, 50, 8.0),
    ("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/#a", 1, 40, 2.0),  # 錨點
    ("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/#b", 0, 40, 4.0),
    ("https://taiwan.md/en/dashboard/", 3, 9, 1.0),
    ("https://taiwan.md/en/people/nobody/", 0, 7, 9.0),
]


def test_rollup_conserves_totals(res):
    b = rollup_rows(ROWS, res)
    clicks = sum(x["clicks"] + x["aclicks"] for x in b.values())
    imps = sum(x["impressions"] + x["aimpressions"] for x in b.values())
    assert clicks == sum(r[1] for r in ROWS)
    assert imps == sum(r[2] for r in ROWS)
    # 每個 bucket 的拆分合計 = 正文＋錨點
    for x in b.values():
        assert sum(v[0] for v in x["variants"].values()) == x["clicks"] + x["aclicks"]
        assert sum(v[1] for v in x["variants"].values()) == x["impressions"] + x["aimpressions"]


def test_rollup_merges_variants_and_keeps_split(res):
    b = rollup_rows(ROWS, res)
    j = b["People/周杰倫.md"]
    assert (j["clicks"], j["impressions"]) == (18, 200)
    assert (j["aclicks"], j["aimpressions"]) == (1, 80)
    assert set(j["variants"]) == {"zh-TW", "zh-TW/noslash", "zh-TW/alias", "en", "#"}
    assert j["variants"]["#"][:2] == [1, 80]
    # 排名是曝光加權：(3*100 + 6*20 + 4*30 + 8*50) / 200 = 4.7
    assert round(j["posw"] / j["impressions"], 2) == 4.7
    assert len(j["urls"]) == 6
    assert b["page:/dashboard/"]["kind"] == "page"
    assert b["unresolved:/en/people/nobody/"]["impressions"] == 7


def test_variant_label(res):
    n, r = res.resolve_url("https://taiwan.md/people/jay-chou")
    assert sc_urls.variant_label(n, r) == "zh-TW/alias/noslash"
