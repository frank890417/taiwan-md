"""fact-ledger.py：原子抽取、寫法等價、腳註歸屬、六態判定、算術旗標。全部離線（假的 fetcher），不連網。

正控制＝確定該叫的會叫；負控制＝寫法不同但數值相同，不該叫。
"""
import importlib.util
import json
import sys
from pathlib import Path

_TOOLS = Path(__file__).resolve().parents[1] / "scripts" / "tools"
sys.path.insert(0, str(_TOOLS))
spec = importlib.util.spec_from_file_location("fact_ledger", _TOOLS / "fact-ledger.py")
fl = importlib.util.module_from_spec(spec)
sys.modules["fact_ledger"] = fl  # dataclass 需要在 sys.modules 找得到模組
spec.loader.exec_module(fl)

FILLER = "這是一段用來把來源正文撐過最短長度門檻的中文內容，與本案無關。" * 12

PAGES = {
    "https://a.example/1": FILLER + "許某於民國88年5月發表聲明，宣布退出民進黨。" + FILLER,
    "https://b.example/2": FILLER + "全縣人口為29,018人，較前一年增加；投票率為百分之六十四，另有六成四的人支持。" + FILLER,
    "https://c.example/3": FILLER + "這座水庫每年供應3,000,000噸用水，是當地主要水源。" + FILLER,
    "https://d.example/4": FILLER + "另一篇報導：該團體在1987年成立於台北。" + FILLER,
    "https://e.example/5": "1987年。" + FILLER * 3 + "完全不同的話題：海港城市的漁業團體去年成立合作社。",
    "https://f.example/6": FILLER + "他說：我們要把台灣的故事，講給世界聽！一句一句慢慢講。" + FILLER,
    "https://g.example/7": FILLER + "這次選舉他拿下221,839票，對手約13萬票。舊體詩寫到1940年代。" + FILLER,
    "https://h.example/8": FILLER + "會場湧入12000人參加活動。" + FILLER,
    "https://p.example/9.pdf": "",
}
DEFS = "\n\n".join(f"[^{k}]: [來源{k}]({u}) — 說明" for k, u in zip("123456789", PAGES))


def fake_fetcher(url):
    if url.endswith(".pdf"):
        return fl.Source(url, False, "PDF（不解析）")
    if url not in PAGES:
        return fl.Source(url, False, "HTTP 404")
    return fl.Source(url, True, "HTTP 200", fl.light(fl.aq.html_to_text(PAGES[url])))


def _run(tmp_path, body, defs=DEFS, title="測試文章", network=True):
    text = f"---\ntitle: '{title}'\ndescription: '測試'\nlastVerified: 2026-12-14\n---\n\n{body}\n\n## 參考資料\n\n{defs}\n"
    return fl.audit_text(text, "t.md", fetcher=fake_fetcher, cache_dir=tmp_path / "cache", workers=2, network=network)


def _atom(rep, raw_sub, type_=None):
    for a in rep["atoms"]:
        if raw_sub in a["raw"] and (type_ is None or a["type"] == type_):
            return a
    raise AssertionError(f"找不到原子 {raw_sub!r}：{[(a['type'], a['raw']) for a in rep['atoms']]}")


# ── 中文數字與原子抽取 ─────────────────────────────────────────────────────


def test_chinese_numerals_convert():
    assert fl.cn2num("兩千三百萬") == 23_000_000
    assert fl.cn2num("三百萬") == 3_000_000
    assert fl.cn2num("二十一") == 21
    assert fl.cn2num("一九九九") == 1999
    assert fl.cn2num("十萬") == 100_000
    assert "兩萬九千零一十八" in fl.cn_forms(29018)


def test_minguo_year_and_full_date_extracted(tmp_path):
    rep = _run(tmp_path, "民國88年他退黨，1977 年 11 月 19 日投票。", network=False)
    y = _atom(rep, "民國88年", "year")
    assert y["value"] == 1999 and y["extra"]["minguo"] == 88
    d = _atom(rep, "11 月 19 日", "date")
    assert d["value"] == [1977, 11, 19]
    # 完整日期併成一個 date，不另出 year
    assert not any(a["type"] == "year" and "1977" in a["raw"] for a in rep["atoms"])


def test_idioms_serials_urls_and_reference_section_not_extracted(tmp_path):
    body = (
        "他一生只寫過一本書，兩度出國，第 213 號投開票所，萬年國會。[^1]\n\n"
        "<!-- 這裡有 1999 年的註解 -->\n\n```\n2000 人\n```\n\n"
        "見 [連結](https://x.example/2024/05/123人) 與圖 1200x630 尺寸。\n\n"
        "## 延伸閱讀\n\n- 1988 年的另一篇文章 300 人\n"
    )
    rep = _run(tmp_path, body, network=False)
    raws = [a["raw"] for a in rep["atoms"]]
    assert raws == [], raws


def test_footnote_after_period_belongs_to_previous_sentence(tmp_path):
    rep = _run(tmp_path, "他在 1999 年退出民進黨。[^1]2008 年重新入黨，人數 300 人。[^2]", network=False)
    assert _atom(rep, "1999", "year")["marks"] == ["1"]
    assert _atom(rep, "1999", "year")["attribution"] == "sentence"
    assert _atom(rep, "2008", "year")["marks"] == ["2"]


def test_paragraph_attribution_and_none(tmp_path):
    rep = _run(tmp_path, "他 1999 年退黨。後來 2008 年重新入黨。[^1]\n\n另一段 1987 年，沒有腳註。", network=False)
    a = _atom(rep, "1999", "year")
    assert a["marks"] == ["1"] and a["attribution"] == "paragraph"
    b = _atom(rep, "1987", "year")
    assert b["attribution"] == "none" and b["status"] == "NO_FOOTNOTE"


def test_superlative_not_triggered_by_literary_history(tmp_path):
    rep = _run(tmp_path, "這種傳承在文學史上比單篇作品更難得。他是唯一考上的人。", network=False)
    sup = [a for a in rep["atoms"] if a["type"] == "superlative"]
    assert [a["value"] for a in sup] == ["唯一"]


# ── 正控制：該叫的會叫 ─────────────────────────────────────────────────────


def test_wrong_number_is_miss(tmp_path):
    rep = _run(tmp_path, "全縣人口有 2萬9118 人。[^2]")
    a = _atom(rep, "2萬9118", "number")
    assert a["status"] == "MISS" and not a["auto_matched"]


def test_elsewhere_records_which_footnote(tmp_path):
    rep = _run(tmp_path, "該團體 1987 年成立於台北。[^1]")
    a = _atom(rep, "1987", "year")
    assert a["status"] == "ELSEWHERE" and a["found_in"] == ["4", "5"]


def test_hit_but_not_near_goes_to_residual(tmp_path):
    rep = _run(tmp_path, "該團體 1987 年成立於台北。[^5]")
    a = _atom(rep, "1987", "year")
    assert a["status"] == "HIT" and a["near"] is False and not a["auto_matched"]
    assert any(r["raw"] == a["raw"] for r in rep["residual"])


def test_no_footnote_but_in_sources(tmp_path):
    rep = _run(tmp_path, "前文。[^2]\n\n另一段沒有腳註，該團體 1987 年成立。")
    a = _atom(rep, "1987", "year")
    assert a["status"] == "NO_FOOTNOTE_BUT_IN_SOURCES" and a["found_in"] == ["4", "5"]


def test_quote_miss(tmp_path):
    rep = _run(tmp_path, "他說：「我們要把台灣的故事唱給整個世界聽」。[^6]")
    assert _atom(rep, "我們要把", "quote")["status"] == "MISS"


def test_unreadable_footnote_in_group_is_unreachable_not_miss(tmp_path):
    rep = _run(tmp_path, "該團體 1987 年成立於台北。[^1][^9]")
    a = _atom(rep, "1987", "year")
    assert a["status"] == "UNREACHABLE"
    assert "PDF" in a["note"] and "4" in a["found_in"]


def test_arithmetic_flag(tmp_path):
    rep = _run(tmp_path, "他 1920 年畢業後任教，1940 年辭職，教職二十一年。[^2]")
    f = rep["arithmetic_flags"]
    assert len(f) == 1 and f[0]["duration_value"] == 21 and f[0]["diffs"] == [20]
    assert "頭尾" in f[0]["note"]


def test_intra_conflict_same_title_different_years(tmp_path):
    rep = _run(tmp_path, "《無花果》1968 年完稿。[^1]\n\n《無花果》1967 年底完稿，1970 年出版。[^1]", network=False)
    c = [x for x in rep["intra_conflicts"] if x["entity"] == "無花果"]
    assert c and set(c[0]["years"]) == {"1967", "1968", "1970"}


# ── 負控制：寫法不同但數值相同，不該叫 ─────────────────────────────────────


def test_minguo_in_source_matches_western_year(tmp_path):
    rep = _run(tmp_path, "許某 1999 年宣布退出民進黨。[^1]")
    a = _atom(rep, "1999", "year")
    assert a["status"] == "HIT" and a["matched"].startswith("民國88") and a["near"] and a["auto_matched"]


def test_wan_notation_matches_thousands_separator(tmp_path):
    rep = _run(tmp_path, "全縣人口有 2萬9018 人。[^2]")
    a = _atom(rep, "2萬9018", "number")
    assert a["value"] == 29018 and a["status"] == "HIT" and a["auto_matched"]


def test_chinese_million_matches_arabic(tmp_path):
    rep = _run(tmp_path, "這座水庫每年供應三百萬噸用水。[^3]")
    a = _atom(rep, "三百萬", "number")
    assert a["value"] == 3_000_000 and a["status"] == "HIT" and a["auto_matched"]


def test_percent_written_differently(tmp_path):
    rep = _run(tmp_path, "投票率為 64%，支持者占六成四。[^2]")
    assert _atom(rep, "64%", "number")["status"] == "HIT"
    assert _atom(rep, "六成四", "number")["value"] == 64
    assert _atom(rep, "六成四", "number")["status"] == "HIT"


def test_quote_hit_ignores_punctuation(tmp_path):
    rep = _run(tmp_path, "他說：「我們要把台灣的故事講給世界聽，一句一句慢慢講」。[^6]")
    a = _atom(rep, "我們要把", "quote")
    assert a["status"] == "HIT" and a["auto_matched"]


def test_rounded_article_number_matches_exact_source_number(tmp_path):
    rep = _run(tmp_path, "他拿下 22 萬票當選。[^7]")
    a = _atom(rep, "22 萬票", "number")
    assert a["status"] == "HIT" and a["approx"]


def test_digit_boundary_and_year_like_numbers_do_not_false_hit(tmp_path):
    # 2000 不能從 12000 裡找到；「兩千首」不能用來源裡的年份 1940 當近似
    rep = _run(tmp_path, "他 2000 年來過。[^8]\n\n舊體詩兩千首。[^7]")
    assert _atom(rep, "2000", "year")["status"] == "MISS"
    assert _atom(rep, "兩千首", "number")["status"] == "MISS"


def test_chinese_numeral_variants_respect_boundaries(tmp_path):
    # 「十萬元」不能從「五十萬元」裡找到；1922 的民國寫法「十一年」不能從「教職達二十一年」裡找到
    pages = {"https://z.example/1": FILLER + "他捐出五十萬元成立基金，從事教職達二十一年。" + FILLER}
    defs = "[^1]: [z](https://z.example/1)"
    orig = PAGES.copy()
    PAGES.update(pages)
    try:
        rep = _run(tmp_path, "他捐出十萬元成立基金。[^1]1922 年他從事教職。[^1]", defs=defs)
    finally:
        PAGES.clear()
        PAGES.update(orig)
    assert _atom(rep, "十萬元", "number")["status"] == "MISS"
    assert _atom(rep, "1922", "year")["status"] == "MISS"


def test_year_range_numbers_and_bare_minguo_are_not_exact(tmp_path):
    # 「兩千首」不能用來源的年份 2000 對上；沒有「民國」兩字的「30年」對上時只能標近似
    pages = {"https://y.example/1": FILLER + "他在2000年出版詩集，共收兩千多首；30年後才再版。" + FILLER}
    defs = "[^1]: [y](https://y.example/1)"
    orig = PAGES.copy()
    PAGES.update(pages)
    try:
        rep = _run(tmp_path, "他寫了兩千首詩。[^1]他寫了兩千多首詩。[^1]1941 年再版。[^1]", defs=defs)
    finally:
        PAGES.clear()
        PAGES.update(orig)
    assert _atom(rep, "兩千首", "number")["status"] == "MISS"
    assert _atom(rep, "兩千多首", "number")["status"] == "HIT"
    y = _atom(rep, "1941", "year")
    assert y["status"] == "HIT" and y["approx"] and y["matched"] == "30年"


def test_arithmetic_negative_control(tmp_path):
    rep = _run(tmp_path, "他 1920 年畢業後任教，1940 年辭職，教職二十年。[^2]")
    assert rep["arithmetic_flags"] == []


# ── 報告形狀 ───────────────────────────────────────────────────────────────


def test_residual_and_auto_matched_add_up(tmp_path):
    rep = _run(tmp_path, "全縣人口有 2萬9018 人。[^2]該團體 1987 年成立於台北。[^5]他說：「我們要把台灣的故事唱給整個世界聽」。[^6]")
    s = rep["summary"]
    assert s["auto_matched"] + s["residual"] == s["atoms"] == len(rep["atoms"])
    assert s["auto_match_rate"] == round(s["auto_matched"] / s["atoms"], 3)


def test_no_network_marks_not_checked(tmp_path):
    rep = _run(tmp_path, "他 1999 年退黨。[^1]", network=False)
    assert _atom(rep, "1999", "year")["status"] == "NOT_CHECKED"
    assert rep["urls_fetched_now"] == 0


def test_outputs_never_say_passed(tmp_path):
    rep = _run(tmp_path, "全縣人口有 2萬9018 人。[^2]他說：「我們要把台灣的故事唱給整個世界聽」。[^6]")
    out = fl.render_md(rep) + json.dumps(rep, ensure_ascii=False)
    assert "通過" not in out and "PASS" not in out


def test_text_flag_needs_exactly_one_path(tmp_path):
    f = tmp_path / "a.md"
    f.write_text("---\ntitle: 'x'\n---\n內容。\n", encoding="utf-8")
    assert fl.main([str(f), str(f), "--text", str(f), "--no-network"]) == 2


def test_selftest_runs_clean(capsys):
    assert fl.selftest() == 0
    assert "通過" not in capsys.readouterr().out
