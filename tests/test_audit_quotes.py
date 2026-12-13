"""audit-quotes.py：引語歸屬、四態判定、正規化、省略號。全部離線（假的 fetcher），不連網。"""
import importlib.util
import sys
from argparse import Namespace
from pathlib import Path

_TOOLS = Path(__file__).resolve().parents[1] / "scripts" / "tools"
sys.path.insert(0, str(_TOOLS))
spec = importlib.util.spec_from_file_location("audit_quotes", _TOOLS / "audit-quotes.py")
aq = importlib.util.module_from_spec(spec)
sys.modules["audit_quotes"] = aq  # dataclass 需要在 sys.modules 找得到模組
spec.loader.exec_module(aq)

FILLER = "這是一段用來把來源正文撐過最短長度門檻的中文內容，" * 12

PAGES = {
    "https://a.example/1": FILLER + "他說：我們要把台灣的故事講給世界聽，一句一句慢慢講。",
    "https://b.example/2": FILLER + "市府表示，明年起全面推動騎樓整平計畫，預計三年完成。",
    "https://c.example/3": "<html><body>Please enable JavaScript</body></html>",
    "https://d.example/4": FILLER + "完全無關的另一篇報導內容。",
}


def fake_fetcher(url):
    if url not in PAGES:
        return aq.Source(url, False, "HTTP 404")
    return aq.Source(url, True, "HTTP 200", aq.norm(aq.html_to_text(PAGES[url])))


def _audit(tmp_path, body, **kw):
    f = tmp_path / "a.md"
    f.write_text("---\ntitle: '測試'\n---\n" + body, encoding="utf-8")
    args = Namespace(min_chars=10, pairs=kw.get("pairs", False), workers=2)
    rep = aq.audit_file(f, args, fetcher=fake_fetcher, cache_dir=tmp_path / "cache")
    return rep


DEFS = (
    "\n\n[^1]: [甲](https://a.example/1) — 說明\n\n[^2]: [乙](https://b.example/2) — 說明\n\n"
    "[^3]: [丙](https://c.example/3) — 說明\n\n[^4]: [丁](https://d.example/4) — 說明\n"
)


def _status(rep):
    return [(a["status"], a["marks"], a["found_in"]) for a in rep["quotes"]]


def test_hit_ignores_punctuation_and_width(tmp_path):
    rep = _audit(tmp_path, "他在記者會上說：「我們要把台灣的故事，講給世界聽！一句一句慢慢講」。[^1]" + DEFS)
    assert _status(rep) == [("HIT", ["1"], ["1"])]


def test_ellipsis_marks_omission_and_pieces_must_keep_order(tmp_path):
    ok = _audit(tmp_path, "他說：「我們要把台灣的故事⋯⋯一句一句慢慢講」。[^1]" + DEFS)
    assert _status(ok)[0][0] == "HIT"
    swapped = _audit(tmp_path, "他說：「一句一句慢慢講……我們要把台灣的故事」。[^1]" + DEFS)
    assert _status(swapped)[0][0] == "MISS"


def test_quote_under_wrong_footnote_is_elsewhere(tmp_path):
    rep = _audit(tmp_path, "市府宣布「明年起全面推動騎樓整平計畫」。[^4]" + DEFS)
    assert _status(rep) == [("ELSEWHERE", ["4"], ["2"])]


def test_comparable_source_without_quote_is_miss(tmp_path):
    rep = _audit(tmp_path, "市府宣布「後年起全面推動騎樓整平計畫」。[^2]" + DEFS)
    assert _status(rep)[0][0] == "MISS"


def test_js_shell_or_dead_link_is_unreachable(tmp_path):
    rep = _audit(tmp_path, "他說「這段話只在打不開的頁面上」。[^3]" + DEFS)
    assert rep["quotes"][0]["status"] == "UNREACHABLE"


def test_quote_belongs_to_next_footnote_mark(tmp_path):
    body = "前句「我們要把台灣的故事講給世界聽」[^1]，後句「明年起全面推動騎樓整平計畫」。[^2]" + DEFS
    assert _status(_audit(tmp_path, body)) == [("HIT", ["1"], ["1"]), ("HIT", ["2"], ["2"])]


def test_short_terms_and_uncited_quotes_are_not_atoms(tmp_path):
    rep = _audit(tmp_path, "信徒求「緣粉」。[^1]\n\n他說「這一句沒有掛任何腳註所以不比對」。" + DEFS)
    assert rep["quotes"] == []
    assert rep["uncited_quotes"] == 1


def test_footnote_definitions_and_code_fences_are_not_scanned(tmp_path):
    body = "```\n「這是程式碼區塊裡的引號字串內容」[^1]\n```\n" + DEFS.replace("說明", "「定義行裡的引號不算正文引語」")
    assert _audit(tmp_path, body)["quotes"] == []


def test_pairs_lists_footnotes_cited_twice(tmp_path):
    body = "第一句講甲。[^1]\n\n第二句也講甲。[^1]\n\n第三句講乙。[^2]" + DEFS
    pairs = _audit(tmp_path, body, pairs=True)["pairs"]
    assert [p["mark"] for p in pairs] == ["1"]
    assert [ln for ln, _ in pairs[0]["uses"]] == [4, 6]


def test_pairs_keep_closing_quotes_with_their_sentence(tmp_path):
    body = "他寫道：「大家最驚心的是：『有人在提倡了！』」[^1]\n\n後來又說了別的事情。[^1]" + DEFS
    uses = _audit(tmp_path, body, pairs=True)["pairs"][0]["uses"]
    assert uses[0][1].endswith("『有人在提倡了！』」")


def test_render_never_prints_a_pass_mark(tmp_path):
    rep = _audit(tmp_path, "他說「我們要把台灣的故事講給世界聽」。[^1]" + DEFS)
    text = aq.render(rep)
    assert "✅" not in text and "PASS" not in text


def test_unreachable_own_source_is_not_reported_as_elsewhere(tmp_path):
    """自己的來源打不開時，在別條來源找到不能算掛錯腳註。"""
    rep = _audit(tmp_path, "市府宣布「明年起全面推動騎樓整平計畫」。[^3]" + DEFS)
    a = rep["quotes"][0]
    assert a["status"] == "UNREACHABLE"
    assert a["found_in"] == ["2"] and "另在 [^2]" in a["note"]


def test_transient_failures_are_not_cached(tmp_path):
    calls = []

    def flaky(url):
        calls.append(url)
        return aq.Source(url, False, "HTTP 429")

    for _ in range(2):
        aq.cached_fetch("https://a.example/1", tmp_path / "c", flaky)
    assert len(calls) == 2


def test_group_with_one_unreadable_footnote_is_not_miss(tmp_path):
    """[^2][^3]：[^3] 打不開，引語可能就在 [^3]，不能說「沒有」。"""
    rep = _audit(tmp_path, "他說「這段話只在打不開的頁面上而已」。[^2][^3]" + DEFS)
    a = rep["quotes"][0]
    assert a["status"] == "UNREACHABLE" and a["note"].startswith("[^3]")


def test_group_with_footnote_without_url_is_not_miss(tmp_path):
    body = "他說「這段話出自一本沒有網址的紙本書」。[^2][^9]" + DEFS + "\n[^9]: 某作者（1990）。《紙本書》。台北：某出版社。\n"
    a = _audit(tmp_path, body)["quotes"][0]
    assert a["status"] == "UNREACHABLE" and "[^9] 腳註沒有網址" in a["note"]


def test_group_with_unreadable_footnote_is_not_elsewhere(tmp_path):
    a = _audit(tmp_path, "市府宣布「明年起全面推動騎樓整平計畫」。[^4][^3]" + DEFS)["quotes"][0]
    assert a["status"] == "UNREACHABLE" and a["found_in"] == ["2"]


def test_links_inside_quote_are_compared_as_display_text(tmp_path):
    body = "他說：「我們要把[台灣](/about/台灣/)的故事講給[[世界|世界]]聽<br>，一句一句慢慢講」。[^1]" + DEFS
    a = _audit(tmp_path, body)["quotes"][0]
    assert a["text"] == "我們要把台灣的故事講給世界聽，一句一句慢慢講"
    assert a["status"] == "HIT"


def test_tai_variants_match(tmp_path):
    a = _audit(tmp_path, "他說：「我們要把臺灣的故事講給世界聽」。[^1]" + DEFS)["quotes"][0]
    assert a["status"] == "HIT"


def test_corrupt_cache_file_is_refetched(tmp_path):
    cache = tmp_path / "c"
    aq.cached_fetch("https://a.example/1", cache, fake_fetcher)
    (next(cache.glob("*.json"))).write_text("{broken", encoding="utf-8")
    assert aq.cached_fetch("https://a.example/1", cache, fake_fetcher).ok


def test_declared_utf8_with_one_bad_byte_stays_utf8():
    body = '<meta charset="utf-8">'.encode() + "台灣的故事".encode("utf-8") + b"\xff"
    assert "台灣的故事" in aq._decode(body, None)


def test_wikimedia_gets_identifiable_user_agent():
    assert aq._headers_for("https://zh.wikipedia.org/zh-tw/台灣")["User-Agent"].startswith("TaiwanMdAuditQuotes/")
    assert aq._headers_for("https://www.cna.com.tw/news/1")["User-Agent"].startswith("Mozilla/")


def test_cache_is_reused(tmp_path):
    calls = []

    def counting(url):
        calls.append(url)
        return fake_fetcher(url)

    for _ in range(2):
        aq.cached_fetch("https://a.example/1", tmp_path / "c", counting)
    assert calls == ["https://a.example/1"]
