"""Tests for claim_echo plugin（跨段落複述）。"""

from pathlib import Path

from lib.article_health.checks import claim_echo
from lib.article_health.loader import load_target
from lib.article_health.types import Severity

_FM = "title: '測試'\ndescription: 'd'\ncategory: 'People'\n"

_ECHO = "二〇二六年六月二日清晨，他在檀香山姊姊的住處驟然離世，享壽六十一歲。"
_FILLER = "這一段寫的是完全不同的事情，關於他少年時期在夏威夷學吉他的經過。"
_ENDING = "結尾段落另外講一件跟前面都無關的收束事情，讓最後一段不是複述。"


def _violations(tmp_path: Path, body: str, config: dict | None = None):
    f = tmp_path / "test.md"
    f.write_text(f"---\n{_FM}---\n{body}", encoding="utf-8")
    return list(claim_echo.check(load_target(f), config or {}))


def test_flags_sentence_repeated_in_another_paragraph(tmp_path):
    body = f"{_ECHO}\n\n{_FILLER}\n\n{_ECHO}\n\n{_ENDING}\n"
    vs = _violations(tmp_path, body)
    assert len(vs) == 1
    assert vs[0].severity is Severity.WARN
    assert vs[0].check == "claim-echo"
    assert "1 對" in vs[0].message
    assert vs[0].line == 6  # frontmatter 佔 1-5 行，第一次出現在正文第一行


def test_same_paragraph_repeat_is_not_flagged(tmp_path):
    body = f"{_ECHO}{_ECHO}\n\n{_FILLER}\n\n{_ENDING}\n"
    assert _violations(tmp_path, body) == []


def test_echo_into_last_paragraph_is_exempt(tmp_path):
    """EDITORIAL §核心矛盾 anchor：結尾回扣開場是典範。"""
    body = f"{_ECHO}\n\n{_FILLER}\n\n{_ECHO}\n"
    assert _violations(tmp_path, body) == []


def test_ending_that_copies_a_mid_body_sentence_still_counts(tmp_path):
    fillers = "\n\n".join(f"第{n}段另外寫一件不同的事情，內容跟其他段落完全沒有重疊的地方喔。" for n in "一二三四")
    body = f"{fillers}\n\n{_ECHO}\n\n{_FILLER}\n\n{_ECHO}\n"
    assert len(_violations(tmp_path, body)) == 1


def test_parallel_sentences_with_different_numbers_are_not_echo(tmp_path):
    a = "那一年的節目拿下第 56 屆金鐘獎綜藝節目獎，製作團隊在台上喊出團名。"
    b = "那一年的節目拿下第 59 屆金鐘獎綜藝節目獎，製作團隊在台上喊出團名。"
    body = f"{a}\n\n{_FILLER}\n\n{b}\n\n{_ENDING}\n"
    assert _violations(tmp_path, body) == []


def test_number_subset_still_counts_as_echo(tmp_path):
    a = "新加坡香格里拉飯店那一次兩岸領導人的歷史性握手持續了 1 分 20 秒。"
    b = "新加坡香格里拉飯店那一次兩岸領導人 80 秒的歷史性握手持續了 1 分 20 秒。"
    body = f"{a}\n\n{_FILLER}\n\n{b}\n\n{_ENDING}\n"
    assert len(_violations(tmp_path, body)) == 1


def test_footnotes_captions_quotes_and_references_are_skipped(tmp_path):
    credit = "*圖片來源：交通部觀光署西拉雅國家風景區管理處〈烏山頭水庫風景區〉，官方圖片熱網址。*"
    body = (
        f"> {_ECHO}\n\n{credit}\n\n{_FILLER}\n\n{credit}\n\n{_ENDING}\n\n"
        f"## 參考資料\n\n[^1]: [來源](https://example.com) — {_ECHO}\n\n"
        f"[^2]: [來源](https://example.org) — {_ECHO}\n"
    )
    assert _violations(tmp_path, body) == []


def test_mostly_quoted_callback_is_exempt(tmp_path):
    q = "他說：「上屆東京奧運沒有觀眾，只有我們兩個自己唱，這次全場都跟著高歌。」"
    body = f"{q}\n\n{_FILLER}\n\n{q}\n\n{_ENDING}\n"
    assert _violations(tmp_path, body) == []


def test_prose_with_two_interpuncts_is_still_scanned(tmp_path):
    s = "賽德克族頭目莫那·魯道與泰雅族作家瓦歷斯·諾幹的名字，在這一段被放在一起討論過。"
    body = f"{s}\n\n{_FILLER}\n\n{s}\n\n{_ENDING}\n"
    assert len(_violations(tmp_path, body)) == 1


def test_nav_lines_are_skipped(tmp_path):
    nav = "延伸：台灣民主化運動的起點 → 台灣民主轉型的完整歷程 → 大規模罷免投票"
    body = f"{nav}\n\n{_FILLER}\n\n{nav}\n\n{_ENDING}\n"
    assert _violations(tmp_path, body) == []


def test_threshold_option(tmp_path):
    body = f"{_ECHO}\n\n{_FILLER}\n\n{_ECHO}\n\n{_ENDING}\n"
    assert _violations(tmp_path, body, {"threshold": 1.01}) == []
