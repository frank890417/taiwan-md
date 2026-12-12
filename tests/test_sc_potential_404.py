"""
test_sc_potential_404.py — fetch-search-console.py 的疑似 404 改用歸戶（2026-12-13）

舊版拿 cwd 下的 dist/sitemap-0.xml 比對；主 repo 的 dist 停在 9/5，12-04～10 報了
2,128 條「404」，其中包括 /people/張峻/（77 點擊）這種好好在的頁面；語言只認五語。
現在：文章形狀、但 knowledge/＋譯文對照＋別名＋redirect 都接不回的才算。
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))

from test_sc_urls import repo, res  # noqa: E402,F401  pytest fixtures
from test_sense_fetch_limits import SC  # noqa: E402


def _p(url, imp, clicks=0):
    return {"keys": [url], "clicks": clicks, "impressions": imp, "ctr": 0, "position": 5.0}


def test_only_unresolvable_article_urls_count(res):
    pages = [
        _p("https://taiwan.md/people/%E5%91%A8%E6%9D%B0%E5%80%AB/", 100, 5),  # 正本
        _p("https://taiwan.md/en/people/jay-chou/", 50),  # 譯本
        _p("https://taiwan.md/people/jay-chou/", 7),  # 別名
        _p("https://taiwan.md/en/people/jay-chou-old/", 9),  # redirect
        _p("https://taiwan.md/dashboard/", 30),  # 非文章頁不判斷
        _p("https://taiwan.md/en/people/gone/", 40),
        _p("https://taiwan.md/ja/culture/gone/", 3),
        _p("https://taiwan.md/people/%E4%B8%8D%E5%AD%98%E5%9C%A8/", 12),
    ]
    out = SC.potential_404_from_pages(pages, res)
    assert out["total"] == 3 and out["impressions"] == 55
    assert [x["url"] for x in out["top_50"]] == [
        "https://taiwan.md/en/people/gone/",
        "https://taiwan.md/people/%E4%B8%8D%E5%AD%98%E5%9C%A8/",
        "https://taiwan.md/ja/culture/gone/",
    ]
    assert out["by_lang"] == {"en": 1, "zh-TW": 1, "ja": 1}


def test_resolver_failure_reports_error_not_fake_list(monkeypatch):
    import sc_urls

    def boom():
        raise FileNotFoundError("knowledge/_translations.json")

    monkeypatch.setattr(sc_urls, "default_resolver", boom)
    out = SC.potential_404_from_pages([_p("https://taiwan.md/en/people/x/", 1)])
    assert out["total"] == 0 and "error" in out
