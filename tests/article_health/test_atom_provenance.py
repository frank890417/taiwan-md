"""atom-provenance plugin：年份／數字／引語對回 researchReport（AP1 孤兒候選、AP2 錯綁候選，皆 INFO）。"""

from __future__ import annotations

import itertools
from pathlib import Path

from lib.article_health import atom_provenance_lib as lib
from lib.article_health import registry, run_checks
from lib.article_health.checks import atom_provenance as plugin
from lib.article_health.config import load_config
from lib.article_health.loader import load_target
from lib.article_health.types import Severity

REPO = Path(__file__).resolve().parents[2]
_FM = "title: '測試'\ndescription: 'd'\ncategory: 'People'\n"
_SEQ = itertools.count()  # 每份報告一個檔名：索引快取鍵含 mtime/size，同名覆寫可能撞快取


def _target(tmp_path: Path, body: str, report: str | None = None, rr: str | None = None, rel: str = "article.md"):
    if report is not None:
        rp = tmp_path / f"report-{next(_SEQ)}.md"
        rp.write_text(report, encoding="utf-8")
        rr = str(rp)
    fm = _FM + (f"researchReport: '{rr}'\n" if rr else "")
    f = tmp_path / rel
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(f"---\n{fm}---\n{body}", encoding="utf-8")
    return load_target(f)


def _vs(t, cfg: dict | None = None):
    return list(plugin.check(t, cfg or {}))


def _kinds(t):
    a = lib.analyze(t)
    assert a is not None
    return [(r.atom.kind, r.atom.key, r.rule) for r in a.results]


# ── 跳過條件 ────────────────────────────────────────────────────────────────


def test_no_research_report_is_silent(tmp_path):
    t = _target(tmp_path, "他在公學校教了二十一年書，1968 年完成小說。\n")
    assert t.lang == "zh-TW"
    assert _vs(t) == []
    assert lib.analyze(t) is None


def test_missing_report_file_is_silent(tmp_path):
    t = _target(tmp_path, "他在公學校教了二十一年書。\n", rr=str(tmp_path / "nope.md"))
    assert _vs(t) == []


def test_translation_is_skipped(tmp_path):
    body = "He taught for 21 years. 他教了二十一年書。\n"
    t = _target(tmp_path, body, report="無關的報告內容。", rel="knowledge/en/People/x.md")
    assert t.lang == "en"
    assert _vs(t) == []


# ── AP1：找不到 ─────────────────────────────────────────────────────────────


def test_number_in_report_is_not_flagged(tmp_path):
    body = "1987 年政府宣布解除戒嚴，結束長達三十八年的戒嚴時期。\n"
    report = "1987 年 7 月 15 日政府宣布解除戒嚴，戒嚴時期長達 38 年。"
    t = _target(tmp_path, body, report)
    assert [k for k, _, _ in _kinds(t)] == ["year", "num"]
    assert _vs(t) == []


def test_number_missing_from_report_is_ap1(tmp_path):
    body = "開頭一段沒有數字的文字。\n\n他在公學校教了二十一年書，學生遍布新埔。\n"
    report = "吳濁流 1920 年自國語學校師範部畢業，任公學校教師，1940 年辭職。"
    t = _target(tmp_path, body, report)
    vs = _vs(t)
    assert len(vs) == 1
    v = vs[0]
    assert v.severity is Severity.INFO
    assert v.check == "atom-provenance"
    assert "AP1" in v.message and "二十一年" in v.message
    assert "本篇 1 個原子" in v.message  # 第一條帶總數
    assert "二十一年" in t.text.splitlines()[v.line - 1]
    assert v.snippet.startswith("他在公學校教了二十一年書")


def test_chinese_and_arabic_numerals_interchange(tmp_path):
    body = "這座工廠運作了三十年，見證了整個產業的興衰起落。\n"
    t = _target(tmp_path, body, "這座工廠運作 30 年，見證產業興衰。")
    assert ("num", "n:30", "ok") in _kinds(t)
    assert _vs(t) == []

    body2 = "這座工廠運作了 30 年，見證了整個產業的興衰起落。\n"
    t2 = _target(tmp_path, body2, "這座工廠運作三十年，見證產業興衰。")
    assert _vs(t2) == []


def test_minguo_year_matches_western_year(tmp_path):
    body = "民國 68 年 12 月 10 日，美麗島雜誌社在高雄舉辦人權日遊行。\n"
    report = "1979 年 12 月 10 日，美麗島雜誌社於高雄舉行世界人權日遊行。"
    t = _target(tmp_path, body, report)
    assert ("year", "y:1979", "ok") in _kinds(t)
    assert _vs(t) == []

    body2 = "1979 年，美麗島雜誌社在高雄舉辦人權日遊行。\n"
    t2 = _target(tmp_path, body2, "民國六十八年，美麗島雜誌社於高雄舉行人權日遊行。")
    assert _vs(t2) == []


# ── 正文範圍 ────────────────────────────────────────────────────────────────


def test_footnotes_appendix_images_code_not_counted(tmp_path):
    body = (
        "> **30 秒概覽：** 這是一段沒有任何數值的概覽文字。[^1]\n\n"
        "正文這一段也沒有數值，只是描述一位作家的生平。[^1]\n\n"
        "![1935 年的新埔街景](/article-images/x.webp)\n"
        "_1935 年攝，CC BY-SA 4.0，Wikimedia Commons。_\n\n"
        "```tw-stat\n21 年 | 公學校教職年資\n```\n\n"
        "<!-- 草稿：1999 年\n另一行 2001 年 -->\n\n"
        "全文見 https://example.com/2024/05/news-12345 這個網址。\n\n"
        "**延伸閱讀**：\n\n- [〈某篇〉](/people/x) 1968 年出版的小說\n\n"
        "## 參考資料\n\n"
        "[^1]: [某書，1968 年出版，共 300 頁](https://example.com/book)\n"
    )
    t = _target(tmp_path, body, "報告裡一個數字都沒有。")
    a = lib.analyze(t)
    assert a is not None and a.atoms == 0
    assert _vs(t) == []


def test_regular_h2_after_appendix_is_scanned_again(tmp_path):
    body = "## 參考資料\n\n- 1968 年的一本書\n\n## 後記\n\n他在 1950 年回到新埔老家定居。\n"
    t = _target(tmp_path, body, "報告裡一個數字都沒有。")
    assert [key for _, key, _ in _kinds(t)] == ["y:1950"]


def test_scare_quote_is_not_a_quote_atom(tmp_path):
    quote = "「愛拚才會贏是這座島嶼的共同信念」"
    t = _target(tmp_path, f"當時社會流行一句{quote}這樣的說法。\n", "報告裡沒有這句。")
    assert _kinds(t) == []
    assert _vs(t) == []

    t2 = _target(tmp_path, f"他在演講裡說{quote}。[^1]\n", "報告裡沒有這句。")
    vs = _vs(t2)
    assert len(vs) == 1 and "AP1" in vs[0].message and "引語" in vs[0].message

    short = "他說「這不是重點」。[^1]\n"  # 不到 8 字：不算引語原子
    assert _kinds(_target(tmp_path, short, "報告。")) == []


def test_footnote_anywhere_in_same_sentence_counts(tmp_path):
    """腳註在同一句內就算：前一個引語的腳註落在後一個引語的「。」」之後也算。"""
    body = "他先說「甲乙丙丁戊己庚辛壬癸」，又說「子丑寅卯辰巳午未申酉。」[^1]下一句沒有引語。\n"
    t = _target(tmp_path, body, "報告裡沒有。")
    assert [k for k, _, _ in _kinds(t)] == ["quote", "quote"]
    a = lib.analyze(t)
    assert all(r.sentence.endswith("。」[^1]") for r in a.results)  # 顯示的句子含收引號與腳註


def test_sentence_display_drops_previous_sentence_tail(tmp_path):
    body = "他說「這家店是全台第一家小籠包專賣店。」[^2]1996 年它在東京開了第一家海外分店。\n"
    t = _target(tmp_path, body, "報告裡沒有。")
    r = [r for r in lib.analyze(t).results if r.atom.kind == "year"][0]
    assert r.sentence == "1996 年它在東京開了第一家海外分店。"


def test_quote_with_ellipsis_matches_by_segment(tmp_path):
    body = "他說「我們要的是公平的機會……而不是別人的施捨」。[^1]\n"
    report = "他在記者會上說：「我們要的是公平的機會，我們不需要同情，而不是別人的施捨。」"
    t = _target(tmp_path, body, report)
    assert [(k, r) for k, _, r in _kinds(t)] == [("quote", "ok")]


def test_idioms_are_not_numbers():
    t = lib.nfkc_same_len("萬一出事，千萬別慌，先檢查零件。")
    assert lib.extract_numeric(t) == []


# ── AP2：找得到，上下文不合 ──────────────────────────────────────────────────


def test_same_value_different_context_is_ap2(tmp_path):
    body = "1968 年他完成了這部長篇小說的最後一章。\n"
    report = (
        "1968 年他搬到台北，開始在報社擔任記者，每天騎腳踏車穿過大稻埕去上班。"
        + "天氣晴朗" * 30
        + "他在 1967 年底完成長篇小說的最後一章，次年連載。"
    )
    t = _target(tmp_path, body, report)
    vs = _vs(t)
    assert len(vs) == 1
    assert "AP2" in vs[0].message and "1968" in vs[0].message
    assert vs[0].severity is Severity.INFO
    a = lib.analyze(t)
    hit = [r for r in a.results if r.rule == "AP2"][0]
    assert hit.n_positions == 1 and hit.windows  # AP2 一定有報告窗口可看

    # 同一個數值，報告那一處的上下文跟文章句子合 → 不報
    report_ok = "1968 年他完成了長篇小說的最後一章，次年在雜誌連載。"
    assert _vs(_target(tmp_path, body, report_ok)) == []


def test_scaled_value_has_a_window(tmp_path):
    """原型的洞：萬倍率找到的數值 .has() 算有、.near() 卻沒位置 → 必判錯綁。現在要有位置。"""
    body = "那張合輯不到一個月賣了二十五萬張，創下唱片行的紀錄。\n"
    report = "那張合輯不到一個月賣出 250,000 張，唱片行紀錄。"
    t = _target(tmp_path, body, report)
    assert ("num", "n:250000", "ok") in _kinds(t)


# ── 回報上限、行號 ───────────────────────────────────────────────────────────


def test_max_reported_caps_and_first_message_has_total(tmp_path):
    body = "".join(f"第{n}段寫到 {y} 年發生的事情。\n\n" for n, y in zip("一二三四五", (1901, 1902, 1903, 1904, 1905)))
    t = _target(tmp_path, body, "報告裡沒有這些年份。")
    vs = _vs(t, {"max_reported": 2})
    assert len(vs) == 2
    assert "AP1 孤兒候選 5 條" in vs[0].message and "只列前 2 條" in vs[0].message
    assert "本篇" not in vs[1].message
    assert len(_vs(t)) == 5  # 預設上限 15


def test_line_number_survives_fenced_code(tmp_path):
    body = "開頭。\n\n```\n第一行\n第二行\n第三行\n```\n\n他在 1950 年回到新埔老家定居。\n"
    t = _target(tmp_path, body, "報告裡沒有。")
    vs = _vs(t)
    assert len(vs) == 1
    assert "1950" in t.text.splitlines()[vs[0].line - 1]


def test_disabled_option(tmp_path):
    t = _target(tmp_path, "他在 1950 年回到新埔。\n", "報告裡沒有。")
    assert _vs(t, {"enabled": False}) == []


# ── runner + 真的 config ─────────────────────────────────────────────────────


def test_runner_release_pr_runs_gated_profiles_do_not(tmp_path):
    """release-pr 會跑（INFO）；pre-commit／ci-deploy／dashboard 顯性關掉，結果裡不出現。"""
    registry.reset_registry()
    config = load_config(REPO / "scripts/tools/article-health.config.toml")
    t = _target(tmp_path, "他在 1950 年回到新埔老家定居。\n", "報告裡沒有。")
    rep = run_checks(t, config, profile_name="release-pr", check_name="atom-provenance")
    assert [r.check for r in rep.results] == ["atom-provenance"]
    assert rep.results[0].info_count == 1 and rep.hard_count == 0 and rep.warn_count == 0
    for prof in ("pre-commit", "ci-deploy", "dashboard"):
        # check_name 是在 profile 選完之後才過濾，所以空結果＝profile 層就沒選它
        assert run_checks(t, config, profile_name=prof, check_name="atom-provenance").results == []
    registry.reset_registry()


def test_tai_variant_in_quote_is_not_flagged(tmp_path):
    """來源寫「臺北」、文章寫「台北」是異體字，不算引語走樣（抽樣判讀時抓到的假警報）。"""
    report = "他說：「以前三十幾年在巴黎、紐約，甚至是臺北，就算窗子很大，我一樣把它封起來。」\n"
    body = "他自己解釋：「以前三十幾年在巴黎、紐約，甚至是台北，就算窗子很大，我一樣把它封起來。」[^1]\n\n[^1]: [來源](https://example.com/a) — 訪談。\n"
    t = _target(tmp_path, body, report=report)
    assert [k[2] for k in _kinds(t) if k[0] == "quote"] == ["ok"]
