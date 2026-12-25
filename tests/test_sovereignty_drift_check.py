"""sovereignty-drift-check：重翻把主權用詞換掉要報出來，正常改動與據點清單不報。"""
import importlib.util
import sys
from pathlib import Path

import pytest

TOOL = Path(__file__).resolve().parents[1] / "scripts/tools/lang-sync/sovereignty-drift-check.py"
sys.path.insert(0, str(TOOL.parent))
spec = importlib.util.spec_from_file_location("sovereignty_drift_check", TOOL)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


@pytest.mark.parametrize("old,new,zh", [
    # 2026-12-04 法文〈金馬獎〉的原案
    ("« Taïwan chinois »", "« Taipei chinois »", "涂們說「中國台灣」"),
    ("unification", "reunification", "主張統一"),
    ("in Taiwan.", "in Taiwan, China.", "在台灣。"),
    ("Đài Loan", "Đài Loan (Trung Quốc)", "台灣"),
    ("Тайвань", "Тайвань, Китай", "台灣"),
])
def test_reports_when_zh_did_not_change(old, new, zh):
    assert mod.compare(old, new, zh, zh)


@pytest.mark.parametrize("old,new,zh_old,zh_new", [
    # 中文自己多寫了一次，譯文跟著多一次
    ("Chinese Taipei", "Chinese Taipei, Chinese Taipei", "中華台北", "中華台北與中華台北"),
    ("Taiwan", "Taiwan, Province of China", "台灣", "Taiwan, Province of China"),
    # 據點清單與團名
    ("Taiwan", "Taiwan, China, India", "台灣、中國、印度", "台灣、中國、印度"),
    ("Taiwán", "Taiwán, China continental e India", "台灣、中國與印度", "台灣、中國與印度"),
    ("TCO", "Taipei Chinese Orchestra", "臺北市立國樂團", "臺北市立國樂團"),
    # 腳註的來源標題不算
    ("a", "a\n[^1]: [Chinese Taipei](https://x.tw) — note", "甲", "甲"),
])
def test_silent_when_explained(old, new, zh_old, zh_new):
    assert mod.compare(old, new, zh_old, zh_new) == []


def test_offset_between_stable_sections():
    old = "## A\nChinese Taipei\n\n## B\nTaiwan"
    new = "## A\nTaiwan\n\n## B\nChinese Taipei"
    notes = mod.compare(old, new, "台灣", "台灣")
    assert len(notes) == 1
    assert "## B" in notes[0] and "0→1" in notes[0]
    assert not mod.compare(old, new, "台灣", "台灣與中華台北")
    assert not mod.compare(old, new.replace("## B", "## C"), "台灣", "台灣")
    assert not mod.compare(old, new.replace("## B", "## A"), "台灣", "台灣")


def test_whole_article_still_wins():
    old = "## A\nTaiwan\n## B\nTaiwan"
    new = old.replace("Taiwan", "Chinese Taipei")
    for s in [new, new.replace("## A", "## C")]:
        notes = mod.compare(old, s, "台灣", "台灣")
        assert len(notes) == 1 and "0→2" in notes[0]


@pytest.mark.parametrize("separator", ["", "\n~~~md\n## example\n~~~", "\n```\n## example\n```"])
def test_no_guessing_within_section_or_code(separator):
    old = f"## A\nChinese Taipei{separator}\nTaiwan"
    new = f"## A\nTaiwan{separator}\nChinese Taipei"
    assert mod.compare(old, new, "台灣", "台灣") == []


def test_no_offset_when_original_changes_or_headings_move():
    old = "## A\nChinese Taipei\n## B\nTaiwan"
    new = "## A\nTaiwan\n## B\nChinese Taipei"
    assert not mod.compare(old, new, "中文", "中文有改")
    assert not mod.compare(old, "## B\nChinese Taipei\n## A\nTaiwan", "原文", "原文")
    assert not mod.compare(old, new + "\n~~~", "原文", "原文")
    assert not mod.compare(old, "## A\nTaiwan\n## B\nTaiwan", "原文", "原文")


def test_offset_even_if_total_decreases():
    old = "Chinese Taipei twice: Chinese Taipei\n## A\nTaiwan"
    new = "Taiwan\n## A\nChinese Taipei"
    notes = mod.compare(old, new, "台灣", "台灣")
    assert len(notes) == 1 and "## A" in notes[0] and "2→1" in notes[0]


def test_duplicate_titles_in_both_versions_are_ambiguous():
    old = "## A\nTaiwan\n## A\nChinese Taipei\n## B\nTaiwan"
    new = "## A\nTaiwan\n## A\nTaiwan\n## B\nChinese Taipei"
    assert mod.compare(old, new, "台灣", "台灣") == []
