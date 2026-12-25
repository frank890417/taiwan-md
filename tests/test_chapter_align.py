"""章節數不等時的對齊、章節鎖、成對檢查、模型欄位（issue #2160，OBSERVER-QUEUE #136／#113）。

fixtures/golden-horse-fr 是當時的真檔：zh-old（be13f045）、zh-new（bddc2c98a0）、fr-old
（dfa988cf3 之前那一版，9 個 `## ` 對中文 10 個）。直接存檔不用 git show，CI 的淺層 clone 也跑得到。
"""
import argparse
import importlib.util
import sys
from collections import Counter
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
LANG_SYNC = REPO / "scripts" / "tools" / "lang-sync"
FIX = Path(__file__).parent / "fixtures" / "golden-horse-fr"
sys.path.insert(0, str(LANG_SYNC))

import chapter_align as ca  # noqa: E402
import chapter_locks as locks  # noqa: E402
from model_tag import model_tag  # noqa: E402


def _load(name: str):
    key = name.replace("-", "_")
    spec = importlib.util.spec_from_file_location(key, LANG_SYNC / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    sys.modules.setdefault(key, mod)
    spec.loader.exec_module(mod)
    return mod


patch = _load("patch-translate")
pairs = _load("sovereignty-pair-check")
ZH_OLD, ZH_NEW, FR_OLD = ((FIX / f"{n}.md").read_text(encoding="utf-8") for n in ("zh-old", "zh-new", "fr-old"))
SPEECH = "## 台上的兩段話，和隔年空出來的座位"


def _plan(old=ZH_OLD, new=ZH_NEW, tr=FR_OLD):
    return ca.plan(*map(locks.body_lines, (old, new, tr)))


# ── 〈金馬獎〉法文 9 對 10 ──

def test_golden_horse_keeps_unchanged_chapters_and_the_correct_term():
    p = _plan()
    assert Counter(i.action for i in p.items) == {"keep": 7, "translate": 3, "heading": 1}
    assert [i.index for i in p.items if i.action == "translate"] == [0, 4, 7]   # 中文真的改過的三章
    speech = p.items[5]
    assert p.zh_new[5].heading == SPEECH and speech.action == "heading"
    assert speech.prose.count("Taïwan chinois") == 2 and "Taipei chinois" not in speech.prose
    assert len(p.defs_keep) == 92 and p.defs_send == [str(n) for n in range(93, 101)]
    assert p.ratio < 0.25


def test_golden_horse_kept_text_is_verbatim_from_the_old_translation():
    old = [l for l in locks.body_lines(FR_OLD) if l.strip()]
    for i in _plan().items:
        if i.action != "translate":
            kept = [l for l in i.prose.split("\n") if l.strip()]
            at = old.index(kept[0])
            while old[at:at + len(kept)] != kept:
                at = old.index(kept[0], at + 1)


class StubBackend:
    """不翻譯，只回形狀正確的輸出。sent 收下每一次送出去的中文。"""
    name = "stub"
    CAPABILITIES = argparse.Namespace(provider_kind="ollama", model="stub:1b")

    def __init__(self):
        self.sent = []


def _run_aligned(monkeypatch, tmp_path, heading=("## Deux discours", [])):
    backend, got = StubBackend(), {}
    lock_file = tmp_path / "locks.tsv"
    lock_file.write_text("", encoding="utf-8")
    monkeypatch.setattr(locks, "LOCK_FILE", lock_file)
    monkeypatch.setattr(patch.st, "build_backend", lambda spec: backend)

    def chapter(text, *_a, **_k):
        backend.sent.append(text)
        return "## NOUVEAU\n\ntexte" if text.startswith("## ") else "texte", []

    def footnotes(text, *_a, **_k):
        backend.sent.append(text)
        return "\n\n".join(l.split("]:")[0] + "]: [x](https://e.org) — y" for l in text.split("\n") if l), []

    monkeypatch.setattr(patch, "translate_regular_chapter", chapter)
    monkeypatch.setattr(patch, "translate_footnote_chapter", footnotes)
    monkeypatch.setattr(patch, "translate_heading", lambda *a: heading)
    monkeypatch.setattr(patch.st, "translate_frontmatter", lambda *a: "title: 'T'\ntranslatedBy: 'ollama:stub:1b'")
    monkeypatch.setattr(patch.st, "validate_frontmatter_block", lambda *a: [])
    monkeypatch.setattr(patch, "provenance_lines", lambda *a: ["translatedAt: 'now'"])

    def capture(_args, fm, body, _path, zh_h2, *_rest):
        got.update(fm=fm, body=body, zh_h2=zh_h2)
        return 0

    monkeypatch.setattr(patch, "write_and_verify", capture)
    tr_fm, _, tr_body = patch.parse_frontmatter_and_body(FR_OLD)
    old_body = patch.parse_frontmatter_and_body(ZH_OLD)[2]
    args = argparse.Namespace(zh_path="Art/金馬獎.md", lang="fr", backend="ollama:stub:1b", dry_run=False, out=None)
    rc = patch.aligned_patch(args, ZH_NEW, ZH_OLD, old_body, tr_fm, tr_body, Path("x.md"))
    return rc, backend, got


def test_aligned_patch_assembles_ten_chapters_in_zh_order(monkeypatch, tmp_path):
    rc, backend, got = _run_aligned(monkeypatch, tmp_path)
    body = "\n".join(got["body"])
    assert rc == 0
    assert sum(l.startswith("## ") for l in got["body"]) == got["zh_h2"] == 10
    assert body.count("Taïwan chinois") >= 2 and "## Deux discours" in body
    assert body.index("## Deux discours") < body.index("Taïwan chinois") < body.index("Lou Ye et Fan Bingbing")
    assert sum(bool(ca.FN_DEF_LINE.match(l)) for l in got["body"]) == 100
    assert not any("涂們" in s for s in backend.sent), "中文沒改的那一章不該再送模型"


def test_patch_records_patch_model_but_never_invents_the_original(monkeypatch, tmp_path):
    _, _, got = _run_aligned(monkeypatch, tmp_path)
    assert "patchedBy: 'ollama:stub:1b'" in got["fm"]
    assert "translatedBy" not in got["fm"]      # 舊法文沒記是誰翻的，不能寫成補丁的模型
    assert patch.model_lines({"translatedBy": "a:b", "patchedBy": "c:d"}, None) == \
        ["translatedBy: 'a:b'", "patchedBy: 'c:d'"]


def test_failed_heading_falls_back_without_writing(monkeypatch, tmp_path):
    rc, _, got = _run_aligned(monkeypatch, tmp_path, heading=("", ["bad"]))
    assert rc == 2 and not got


def test_backend_heading_answer_is_validated(tmp_path):
    class Answers(StubBackend):
        def translate(self, _system, _user, **_kw):
            return '{"heading": "## Deux discours", "summary": "..."}'
    assert patch.translate_heading("## 台上", "corps", "fr", Answers(), {}, tmp_path) == ("## Deux discours", [])


# ── 對齊的其他形狀 ──

def _doc(chapters):
    return "\n".join(["開頭一段[^1]。", ""] + [l for h, b in chapters for l in (f"## {h}", "", b, "")])


ZH = [(f"第{n}章", f"內文{n}" * 30 + f"[^{n}]。") for n in range(2, 7)]
EN = [(f"Chapter {n}", f"prose number {n} " * 20 + f"[^{n}].") for n in range(2, 7)]


def _lines(chs, intro="Opening paragraph here[^1]."):
    return _doc(chs).replace("開頭一段[^1]。", intro).split("\n")


def _actions(zh_old, zh_new, tr):
    p = ca.plan(_lines(zh_old, "開頭一段[^1]。"), _lines(zh_new, "開頭一段[^1]。"), _lines(tr))
    return p, [i.action for i in p.items]


def test_whole_chapter_missing_only_sends_that_chapter():
    p, actions = _actions(ZH, ZH, EN[:2] + EN[3:])
    assert actions == ["keep", "keep", "keep", "translate", "keep", "keep"]
    assert p.items[3].why == "舊譯整章不見"


def test_zh_inserting_and_moving_chapters_keeps_the_rest():
    new = [ZH[4], ("新章", "全新內容" * 30 + "[^9]。"), *ZH[:4]]
    p, actions = _actions(ZH, new, EN)
    assert actions == ["keep", "keep", "translate", "keep", "keep", "keep", "keep"]
    assert p.items[1].prose.startswith("## Chapter 6")


def test_chapter_with_dropped_footnote_is_not_kept():
    broken = [(h, b.replace("[^4]", "")) for h, b in EN]
    _, actions = _actions(ZH, [*ZH, ("新", "新" * 80 + "[^9]")], broken)
    assert actions[3] == "translate"


def test_anchorless_chapters_next_to_a_gap_are_not_guessed():
    zh = [ZH[0], ("甲", "沒有線索的一章" * 12), ("乙", "也沒有線索的一章" * 12), ZH[3]]
    en = [EN[0], ("A or B", "no anchors in this chapter " * 9), EN[3]]
    _, actions = _actions(zh, zh, en)
    assert actions == ["keep", "keep", "translate", "translate", "keep"]


def test_promoted_h3_is_demoted_back():
    zh = [ZH[0], ("合", "甲" * 60 + "[^7]。\n\n### 小節\n\n" + "乙" * 60 + "[^8]。"), ZH[3]]
    en = [EN[0], ("Both", "first half " * 12 + "[^7]."), ("Sub", "second half " * 12 + "[^8]."), EN[3]]
    p, actions = _actions(zh, zh, en)
    assert actions == ["keep"] * 4 and "\n### Sub" in p.items[2].prose


def test_multiline_footnote_definitions_are_refused():
    doc = _lines(ZH) + ["[^1]: a", "    continued"]
    assert ca.plan(doc, doc, doc) is None


# ── 章節鎖 ──

def _row(heading=SPEECH[3:], tr_sha=None):
    p = _plan(ZH_OLD, ZH_OLD, FR_OLD)
    i = next(k for k, c in enumerate(p.zh_new) if locks.title(c) == heading)
    return "\t".join(["fr", "Art/金馬獎.md", heading, locks.digest(p.zh_new[i].prose),
                      tr_sha or locks.digest(p.items[i].prose), "issue #2159"]) + "\n", p.items[i].prose


HORSE = "那匹馬，還是楊英風的馬"


@pytest.fixture
def lock_file(tmp_path, monkeypatch):
    f = tmp_path / "locks.tsv"
    monkeypatch.setattr(locks, "LOCK_FILE", f)
    return f


def _whole_retranslation():
    """整篇重翻的產出：每章都換了字，章數對齊新中文。"""
    out = []
    for c in ca.split(locks.body_lines(ZH_NEW)):
        out += [("## Neuf " + str(len(out)) if l.startswith("## ") else l) for l in c.lines]
    return "---\ntitle: 'T'\n---\n" + "\n".join(out) + "\n"


def test_lock_survives_a_whole_article_retranslation(lock_file):
    row, prose = _row(HORSE)
    lock_file.write_text("# 註解\n" + row, encoding="utf-8")
    new = _whole_retranslation()
    text, kept, problem = locks.apply("Art/金馬獎.md", "fr", ZH_NEW, FR_OLD, new)
    assert (kept, problem) == (1, None)
    assert prose in text and prose not in new
    a, b = (ca.split(locks.body_lines(t)) for t in (text, new))
    assert len(a) == len(b) and sum(x.prose != y.prose for x, y in zip(a, b)) == 1
    assert text.startswith("---\ntitle: 'T'\n---\n")


def test_lock_follows_a_later_human_edit(lock_file):
    row, prose = _row(HORSE)
    lock_file.write_text(row, encoding="utf-8")
    edited = FR_OLD.replace(prose, prose + "\n\nAjout humain.")
    text, kept, _ = locks.apply("Art/金馬獎.md", "fr", ZH_NEW, edited, _whole_retranslation())
    assert kept == 1 and "Ajout humain." in text


def test_lock_is_released_with_a_warning_when_zh_changed(lock_file):
    row, _ = _row(HORSE)
    lock_file.write_text(row, encoding="utf-8")
    warned = []
    changed = ZH_NEW.replace("## " + HORSE, "## " + HORSE + "（改）")
    new = _whole_retranslation()
    assert locks.apply("Art/金馬獎.md", "fr", changed, FR_OLD, new, warned.append) == (new, 0, None)
    assert "中文這一章改過了" in warned[0]


def test_unplaceable_lock_rejects_the_output(lock_file):
    row, _ = _row(HORSE)
    lock_file.write_text(row, encoding="utf-8")
    _, _, problem = locks.apply("Art/金馬獎.md", "fr", ZH_NEW, FR_OLD, "---\ntitle: 'T'\n---\n\nrien\n")
    assert problem and "找不到位置" in problem


def test_unlisted_files_are_untouched_and_bad_rows_are_loud(lock_file):
    lock_file.write_text("fr\tArt/別篇.md\n", encoding="utf-8")
    warned = []
    assert locks.apply("Art/金馬獎.md", "fr", ZH_NEW, FR_OLD, "x", warned.append) == ("x", 0, None)
    assert "格式不對" in warned[0]


def test_repo_lock_file_parses():
    warned = []
    locks.rows(warned.append)
    assert warned == []


# ── 成對檢查 ──

def _pair(zh, tr, lang="fr"):
    wrap = "---\ntitle: 'x'\n---\n\n## {}\n\n{}\n"
    return pairs.compare(wrap.format("甲", zh), wrap.format("A", tr), lang)


@pytest.mark.parametrize("zh, tr, lang, label", [
    ("他說自己來到「中國台灣」。", "Il est venu au « Taipei chinois ».", "fr", "中國台灣→中華台北"),
    ("以中華台北名義參賽。", "sous le nom de Taïwan chinois", "fr", "中華台北→台灣屬中國"),
    ("他主張和平統一。", "la réunification pacifique", "fr", "統一→再統一"),
    ("國共兩黨", "中台の両党", "ja", "國共→中台"),
    ("基北區免試入學", "Китайский Тайбэй", "ru", "原文沒有中華台北"),
])
def test_pairs_reported_from_real_mistakes(zh, tr, lang, label):
    assert any(n.startswith(label) for n in _pair(zh, tr, lang))


@pytest.mark.parametrize("zh, tr, lang", [
    ("他說自己來到「中國台灣」。", "Il est venu au « Taïwan chinois ».", "fr"),
    ("把中華台北寫成中國台灣", "écrire Taipei chinois comme Taïwan chinois", "fr"),
    ("兩德統一之後", "après la réunification allemande", "fr"),
    ("中華隊在奧運", "Chinese Taipei at the Olympics", "en"),
])
def test_pairs_quiet_on_legitimate_uses(zh, tr, lang):
    assert _pair(zh, tr, lang) == []


# ── 模型欄位 ──

def test_model_tag_uses_the_full_model_id():
    from backends import OpenRouterBackend
    free = OpenRouterBackend(model="nvidia/nemotron-3-ultra-550b-a55b:free")
    assert model_tag(free) == "openrouter:nvidia/nemotron-3-ultra-550b-a55b:free"
    assert model_tag(StubBackend()) == "ollama:stub:1b"
    assert model_tag(None) is None and model_tag(object()) is None


def test_whole_article_engine_writes_translated_by(monkeypatch, tmp_path):
    tr = _load("translate")
    body = "\n\nThis is a perfectly ordinary English paragraph about Taiwan. " * 30
    monkeypatch.setattr(tr, "armor_pre", lambda *a, **k: ("s", "u", {}))
    monkeypatch.setattr(tr, "armor_post", lambda out, *a: (out, None))
    monkeypatch.setattr(tr, "REPO", tmp_path)
    monkeypatch.setattr(tr, "KNOWLEDGE", tmp_path)
    (tmp_path / "z.md").write_text("---\ntitle: 'x'\n---\n內文\n", encoding="utf-8")

    class Backend(StubBackend):
        def is_available(self):
            return True

        def in_cooldown(self):
            return False

        def translate(self, *_a, **_k):
            return "---\ntitle: 'T'\n---\n" + body

    ok, err, _ = tr.translate_one({"zh_path": "z.md", "en_path": "out.md"}, "en", tr.TranslationCascade([Backend()]))
    assert ok, err
    fm, _, lines = patch.parse_frontmatter_and_body((tmp_path / "out.md").read_text(encoding="utf-8"))
    assert fm == {"title": "T", "translatedBy": "ollama:stub:1b"} and "ordinary" in "\n".join(lines)


# ── 接進派工器 ──

def test_dispatcher_puts_locked_chapter_back(lock_file, monkeypatch, tmp_path):
    dispatch = _load("babel-dispatch")
    row, prose = _row(HORSE)
    lock_file.write_text(row, encoding="utf-8")
    (tmp_path / "Art").mkdir()
    (tmp_path / "Art" / "金馬獎.md").write_text(ZH_NEW, encoding="utf-8")
    monkeypatch.setattr(dispatch, "KNOWLEDGE", tmp_path)
    target, logs = tmp_path / "fr.md", []
    target.write_text(_whole_retranslation(), encoding="utf-8")
    args = ("Art/金馬獎.md", "fr", target, FR_OLD.encode())
    assert dispatch.keep_locked_chapters(*args, logs.append) is None
    assert prose in target.read_text(encoding="utf-8") and "🔒 1 個" in logs[0]
    target.write_text("---\ntitle: 'T'\n---\n\nrien\n", encoding="utf-8")
    assert dispatch.keep_locked_chapters(*args, logs.append).startswith("locked-chapter")


def test_dispatcher_pair_report_never_raises_or_returns_a_verdict(tmp_path):
    dispatch = _load("babel-dispatch")
    logs = []
    assert dispatch.report_sovereignty_pairs(tmp_path / "missing.md", logs.append) is None
    assert "不擋" in logs[0]
