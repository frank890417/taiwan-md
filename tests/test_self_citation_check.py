"""
test_self_citation_check.py — scripts/tools/self-citation-check.py

正控制（REFLEXES #99：0 命中先過正控制）：第一版對 PR #2260 回 0，原因是 gh／git
把中文路徑印成八進位跳脫的 `"b/knowledge/\\351..."`，整份 diff 一行都對不上。
這裡鎖住三件事：跳脫路徑能解回中文、腳註第一個連結指回站內文章會被解析並讀到
審查狀態（含譯文跟著 translatedFrom 讀母稿）、非文章頁與描述裡的站內連結不算出處。
"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _load():
    spec = importlib.util.spec_from_file_location("scc", ROOT / "scripts/tools/self-citation-check.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _repo(tmp_path, mod):
    k = tmp_path / "knowledge"
    (k / "History").mkdir(parents=True)
    (k / "en" / "People").mkdir(parents=True)
    (k / "People").mkdir()
    (k / "History" / "迪士尼.md").write_text("---\ntitle: x\nlastHumanReview: false\n---\n", encoding="utf-8")
    (k / "People" / "韓國瑜.md").write_text("---\ntitle: x\nlastHumanReview: true\n---\n", encoding="utf-8")
    (k / "en" / "People" / "han-kuo-yu.md").write_text(
        "---\ntitle: x\ntranslatedFrom: 'People/韓國瑜.md'\n---\n", encoding="utf-8")
    mod.ROOT, mod.KNOWLEDGE = tmp_path, k
    return mod.lang_dirs()


def test_quoted_git_path_decodes():
    mod = _load()
    assert mod.unquote_git_path('"b/knowledge/Politics/\\351\\237\\223\\346\\265\\201.md"') == "b/knowledge/Politics/韓流.md"
    assert mod.unquote_git_path("b/knowledge/Politics/x.md") == "b/knowledge/Politics/x.md"


def test_footnote_first_link_resolves_and_reads_review(tmp_path):
    mod = _load()
    langs = _repo(tmp_path, mod)
    lines = [
        "+[^7]: [迪士尼與台灣](https://taiwan.md/history/%E8%BF%AA%E5%A3%AB%E5%B0%BC/) — 說明",
        "[^13]: [Han Kuo-yu](https://taiwan.md/en/people/han-kuo-yu/) — 譯文沒有欄位，跟著母稿讀",
        "[^2]: [相對路徑](/history/迪士尼) — 相對網址也算",
    ]
    states = [h["state"] for h in mod.scan_lines(lines, langs)]
    assert states == ["unreviewed", "reviewed", "unreviewed"]


def test_non_article_and_description_links_are_not_sources(tmp_path):
    mod = _load()
    langs = _repo(tmp_path, mod)
    lines = [
        "[^1]: [bench](https://taiwan.md/api/bench-results.json)",
        "[^4]: [內政部](https://www.ris.gov.tw/x) — 查證鏈見〈[迪士尼](/history/迪士尼)〉",
        "[^5]: [外站](https://example.com/history/迪士尼)",
    ]
    assert mod.scan_lines(lines, langs) == []


def test_unresolvable_article_gets_its_own_symbol(tmp_path):
    mod = _load()
    langs = _repo(tmp_path, mod)
    hits = mod.scan_lines(["[^9]: [不存在](https://taiwan.md/history/不存在的文章/)"], langs)
    assert [h["state"] for h in hits] == ["unresolved"]
