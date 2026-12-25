"""用語庫長說明：保留詞清單、嚴格檢查、帶原因重試（不連模型）。"""
import importlib.util
import json
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts/tools/terminology-translate.py"
spec = importlib.util.spec_from_file_location("terminology_translate_gates", SCRIPT)
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)

SRC = "台灣說「捷運」，中國說「地鐵」，1996 年通車。"
TERM = {"id": "x", "category": "", "taiwan": "捷運", "china": "地鐵", "english": "metro",
        "text": {"notes": "來源：caris-events/invade (CC0)", "origin": SRC}}
GOOD = "Taiwan says 「捷運」 (metro) and China says 「地鐵」 (subway); it opened in 1996."


@pytest.mark.parametrize("lang", list(tool.LANG_NAMES))
def test_example_passes_its_own_gate(lang):
    assert tool.gate_strict(lang, tool.EXAMPLE_SRC, tool.EXAMPLE[lang], ["捷運", "地鐵"]) is None


@pytest.mark.parametrize("out,why", [
    (GOOD.replace("「地鐵」 (subway)", "subway"), "lost-term:地鐵"),
    (GOOD.replace("1996", "the nineties"), "lost-number:1996"),
    (GOOD + " A cross-strait difference.", "strait:"),
    (GOOD + " Used on the mainland.", r"banned:\bthe mainland\b"),
    (GOOD + " Also 「捷運站」.", "invented-term:捷運站"),
    ("", "empty"),
    (GOOD, None),
])
def test_strict_gate(out, why):
    assert tool.gate_strict("en", SRC, out, ["捷運"]) == why


def test_too_short_is_rejected():
    src = "這一句很長，說明台灣與中國怎麼稱呼同一件事，" * 4
    assert tool.gate_strict("en", src, "They differ.", []).startswith("too-short")


def test_native_digits_and_separators_count_as_the_same_number():
    assert "1996" in tool.digits("१९९६") and "158000" in tool.digits("158,000") and "1996" in tool.digits("١٩٩٦")


def test_import_credit_is_not_translated():
    assert tool.source_fields(TERM) == {"origin": SRC}


def test_retry_resends_only_failed_field_with_reason(monkeypatch):
    prompts, replies = [], [json.dumps({"origin": "Taiwan and China differ, 1996."}), json.dumps({"origin": GOOD})]
    monkeypatch.setattr(tool, "chat", lambda p, **kw: prompts.append(p) or replies[len(prompts) - 1])
    good, bad, calls = tool.translate_text(TERM, "en", url="", model="", retries=2)
    assert (good, bad, calls) == ({"origin": GOOD}, {}, 2)
    assert "捷運 is missing" in prompts[1] and "previous: Taiwan and China differ" in prompts[1]


def test_still_failing_after_retries_is_reported_not_kept(monkeypatch):
    monkeypatch.setattr(tool, "chat", lambda p, **kw: "not json")
    assert tool.translate_text(TERM, "en", url="", model="", retries=1) == ({}, {"origin": "empty"}, 2)


def test_tidy_restores_arrows_and_drops_markdown():
    raw = json.loads(r'{"a": "A $\\rightarrow$ B $\rightarrow$ *Endeavour*"}')["a"]
    assert tool.tidy(raw) == "A → B → Endeavour"


@pytest.mark.parametrize("tok,src,want", [
    ("捷運", "台灣說「捷運」", True), ("帥氣", "台灣說帥、帥氣、瀟灑。", True),
    ("替代", "某個東西的替代品", False), ("畢業典禮", "台灣大學畢業典禮的「撥穗禮」", False),
    ("無直接對應", "無直接對應的中國大陸用語", False),
])
def test_only_discussed_terms_must_stay(tok, src, want):
    assert tool.discussed(tok, src) is want


def test_english_hints_do_not_leak_into_other_languages():
    src = "《兩岸常用詞典》標「地鐵」，誠信標註。"
    term = {**TERM, "text": {"origin": src}}
    for lang in set(tool.LANG_NAMES) - {"en"}:
        assert tool.DICT_TITLE[lang] in tool.text_prompt(term, lang)
    assert tool.gate_strict("ja", src, "「地鐵」、note on the evidence の説明です", []).startswith("hint-leak")


@pytest.mark.parametrize("lang,src,out,why", [
    ("en", "2026-12 有貼文這樣說。", "A post said so in 2026-11, not 2026-12.", "changed-date:2026-11"),
    ("en", "2026-12-13 的新聞稿。", "A press release of 2026-12.", None),
    ("ko", "《老殘遊記》有用例。", "《老殘遊語》에 사용 사례가 있다.", "invented-term:老殘遊語"),
    ("ko", "誤判翻案案例。", "誤판翻案 사례.", "half-converted:誤판翻"),
    ("ja", "屬於中國網路用語。", "中国で屬於ネット用語である。", "left-chinese:屬於"),
    ("fr", "台灣說「身體很誠實」。", "À Taïwan : «身體卻很誠實» 「身體很誠實」.", "invented-term:身體卻很誠實"),
    ("ja", "「沒有」是常用字。", "「沒有」は常用語である。", None),
    ("ja", "for 與 while 都能用。", "while が使える。", "lost-latin:for"),
    ("fr", "OOP 的說法，見 issue。", "Terme de la POO, voir le ticket.", None),
    ("en", "這是台灣早年的音譯。", "This is a transliteration of", "unfinished:teration of"),
])
def test_errors_found_by_reading_the_trial(lang, src, out, why):
    got = tool.gate_strict(lang, src, out, [])
    assert got == why if why is None or not why.startswith("unfinished") else got.startswith("unfinished")


def test_term_from_the_entry_title_must_not_be_added_to_a_field_without_it():
    assert tool.gate_strict("en", "變得很糟糕。", "It becomes 「不理想」.", ["不理想"]) == "invented-term:不理想"


@pytest.mark.parametrize("src,want", [
    ("「陸也作『衛生間』」", ["衛生間"]),                      # 巢狀引號只留裡面的詞
    ("不能寫成「台灣不用」", []),                              # 半句話照意思翻
    ("說「捷運」不說「地鐵」", ["捷運", "地鐵"]),
])
def test_quoted_terms(src, want):
    assert tool.quoted_terms(src) == want


def test_book_title_may_contain_a_banned_word():
    src = "這本《大陸用語檢索手冊》在 1997 年就收了「座標」。"
    ok = "この《大陸用語檢索手冊》（中国用語検索ハンドブック）は1997年に「座標」（座標）を収めた。"
    assert tool.gate_strict("ja", src, ok, []) is None
    assert tool.gate_strict("ja", src, ok + "大陸の語である。", []) == "banned:大陸"


def test_space_left_by_yaml_folding_is_ignored_but_real_spaces_are_kept():
    ok = "Its feel was 「清淡、不複雜」 (light, uncomplicated) in the beginning."
    assert tool.gate_strict("en", "語感原本是「清淡、 不複雜」。", ok, []) is None
    real = "A comment said 「工位 對岸用語」 (workstation, China usage) back then."
    assert tool.gate_strict("en", "推文說「工位 對岸用語」。", real, []) is None


def test_german_closing_quote_ends_a_sentence():
    src = "台灣說「捷運」，意思是城市裡的軌道運輸。"
    out = "Taiwan sagt 「捷運」 (MRT) und meint damit den „Schienenverkehr in der Stadt“"
    assert not (tool.gate_strict("de", src, out, []) or "").startswith("unfinished")


def test_import_writes_only_what_passes(tmp_path):
    bad = GOOD.replace("1996", "the nineties")
    batch = tmp_path / "in.json"
    batch.write_text(json.dumps({"x": {"en": {"origin": GOOD}, "fr": {"origin": bad}}, "nope": {"en": {"origin": GOOD}}}))
    (tmp_path / "en.json").write_text(json.dumps({"x": {"gloss": "metro", "glossHash": "h"}}))
    stats = tool.import_texts(str(batch), [TERM], str(tmp_path), "claude")
    assert stats["ok"] == 1 and [f[:2] for f in stats["fail"]] == [("fr", "x"), ("en", "nope")]
    saved = json.loads((tmp_path / "en.json").read_text())["x"]
    assert (saved["gloss"], saved["glossHash"], saved["origin"], saved["model"]) == ("metro", "h", GOOD, "claude")
    assert not (tmp_path / "fr.json").exists()


def test_import_dry_run_writes_nothing(tmp_path):
    batch = tmp_path / "in.json"
    batch.write_text(json.dumps({"x": {"en": {"origin": GOOD}}}))
    assert tool.import_texts(str(batch), [TERM], str(tmp_path / "out"), "claude", dry_run=True)["ok"] == 1
    assert not (tmp_path / "out").exists()
