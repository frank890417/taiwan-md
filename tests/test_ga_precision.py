"""
test_ga_precision.py — GA 量測精確化（2026-12-13）

嵌入中心 /embed/ 一個網址服務上千篇文章，GA 收到的標題從同一個改成一篇一個
（Layout.astro gaTitleQueryKeys）。這裡驗證儀表板那一側跟得上：
  - fetch-ga4.py 排行用 pagePath，標題另查，查詢後綴拿掉再挑（不讓 /embed/ 碎掉）

全部用假資料，不連線、不碰 ~/.config/taiwan-md/cache。
"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _load(name, rel):
    spec = importlib.util.spec_from_file_location(name, ROOT / rel)
    mod = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(mod)
    return mod


GA = _load("fetch_ga4_precision", "scripts/tools/fetch-ga4.py")


# ── 標題後綴：Layout.astro 的格式「<標題> · key=value | Taiwan.md」 ──────────
def test_page_own_title_strips_query_suffix_before_brand():
    assert (
        GA.page_own_title("嵌入中心：把台灣放進你的網站 · p=people/草東沒有派對 | Taiwan.md")
        == "嵌入中心：把台灣放進你的網站 | Taiwan.md"
    )


def test_page_own_title_strips_every_key_and_titles_without_brand():
    assert (
        GA.page_own_title("台灣市值前 50 大企業排名 · industry=24 · county=新竹市 | Taiwan.md")
        == "台灣市值前 50 大企業排名 | Taiwan.md"
    )
    assert GA.page_own_title("歷史 - Taiwan.md · route=nightMarkets") == "歷史 - Taiwan.md"


def test_page_own_title_leaves_ordinary_titles_alone():
    for t in (
        "開源台灣知識庫 | Taiwan.md",
        "三毛：把逃離寫成自由的人 | Taiwan.md",
        "Taiwan · Food | Taiwan.md",  # 「 · 」後面不是 key= 就不是後綴
        "",
    ):
        assert GA.page_own_title(t) == t


def test_pick_page_titles_sums_suffixed_variants_into_the_page_title():
    rows = [
        ("/embed/", "嵌入中心：把台灣放進你的網站 · p=a | Taiwan.md", 1),
        ("/embed/", "嵌入中心：把台灣放進你的網站 · p=b | Taiwan.md", 1),
        ("/embed/", "嵌入中心：把台灣放進你的網站 · term=video | Taiwan.md", 2),
        # 瀏覽器翻譯過的版本單一列較多，但合併後仍輸給本來的標題
        ("/embed/", "嵌入中心：把台湾放进你的网站 | Taiwan.md", 3),
        ("/people/x/", "某人 | Taiwan.md", 5),
    ]
    assert GA.pick_page_titles(rows) == {
        "/embed/": "嵌入中心：把台灣放進你的網站 | Taiwan.md",
        "/people/x/": "某人 | Taiwan.md",
    }
