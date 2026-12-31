import importlib.util
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "verify_translation",
    ROOT / "scripts/tools/lang-sync/verify-translation.py",
)
VERIFY = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(VERIFY)


def test_detect_lang_repo_relative_paths():
    assert VERIFY.detect_lang("knowledge/ar/People/example.md") == "ar"
    assert VERIFY.detect_lang("ja/People/example.md") == "ja"


def test_detect_lang_absolute_path():
    assert (
        VERIFY.detect_lang("/Users/test/taiwan-md/knowledge/pt/Food/example.md")
        == "pt"
    )


def test_detect_lang_run_quarantine_path():
    assert (
        VERIFY.detect_lang("/private/tmp/babel-run/quarantine/ru--example.md")
        == "ru"
    )


def test_detect_lang_legacy_fallback():
    assert VERIFY.detect_lang("/tmp/unknown/example.md") == "en"


def test_extract_urls_ignores_markdown_backslash_escapes():
    zh = "[檔案頁](https://commons.wikimedia.org/wiki/File:Ruisui,_Hualien_County,_Taiwan.jpg)"
    tr = "[File](https://commons.wikimedia.org/wiki/File:Ruisui,\\_Hualien_County,\\_Taiwan.jpg)"
    assert VERIFY.extract_urls(zh) == VERIFY.extract_urls(tr)
    paren = "[獎](https://zh.wikipedia.org/zh-tw/最佳客語專輯獎_\\(金曲獎\\))"
    plain = "[award](https://zh.wikipedia.org/zh-tw/最佳客語專輯獎_(金曲獎))"
    assert VERIFY.extract_urls(paren) == VERIFY.extract_urls(plain)


def test_extract_urls_still_catches_real_url_changes():
    a = VERIFY.extract_urls("https://example.com/a_b/%E7%B8%BD")
    b = VERIFY.extract_urls("https://example.com/a_b/%E7%B8%BA")
    assert a != b



def _tags_check(tmp_path, ja_tags, zh="People/林啟維.md"):
    """zh 側用庫裡真的 People/林啟維.md（tags: 創業／Portaly／PLG／AI／SaaS／創作者經濟），
    verify-translation 會把 zh 參數解析到 knowledge/ 底下，暫存目錄放不了。"""
    import json
    import subprocess
    import sys

    ja = tmp_path / "ja--example.md"
    ja.write_text(
        f"---\ntitle: 'リン・チーウェイ'\ntags: {ja_tags}\n---\n\n本文。\n",
        encoding="utf-8",
    )
    out = subprocess.run(
        [sys.executable, str(ROOT / "scripts/tools/lang-sync/verify-translation.py"),
         zh, str(ja), "--json"],
        capture_output=True, text=True, cwd=ROOT,
    ).stdout
    checks = json.loads(out)["checks"]
    return next(c for c in checks if c["name"] == "tags not identical to zh")["level"]


def test_ja_tags_latin_brand_names_do_not_count_as_untranslated(tmp_path):
    ja = "['起業', 'Portaly', 'PLG', 'AI', 'SaaS', 'クリエイターエコノミー']"
    assert _tags_check(tmp_path, ja) == "PASS"


def test_ja_tags_verbatim_chinese_copy_still_fails(tmp_path):
    ja = "['創業', 'Portaly', 'PLG', 'AI', 'SaaS', '創作者經濟']"
    assert _tags_check(tmp_path, ja) == "FAIL"


def test_ja_tags_shared_kanji_majority_passes_when_rest_translated(tmp_path):
    # 產線隔離樣本原形：新竹米粉／米粉／新竹日文同字，另兩個譯成日文
    ja = "['新竹米粉', '米粉', '新竹', '台湾食文化', '食品表示']"
    assert _tags_check(tmp_path, ja, zh="Food/新竹米粉.md") == "PASS"


def test_ja_tags_whole_array_untouched_still_fails(tmp_path):
    ja = "['新竹米粉', '米粉', '新竹', '台灣飲食', '食品標示']"
    assert _tags_check(tmp_path, ja, zh="Food/新竹米粉.md") == "FAIL"


def test_extract_urls_ignores_italic_underscore_closer():
    # prettier 把 *斜體* 改寫成 _斜體_；母稿星號收尾、譯文底線收尾，網址要一樣
    zh = "*圖片頁：https://commons.wikimedia.org/wiki/File:Port_of_Kaohsiung_map.svg。*"
    tr = "_그림 페이지: https://commons.wikimedia.org/wiki/File:Port_of_Kaohsiung_map.svg._"
    assert VERIFY.extract_urls(zh) == VERIFY.extract_urls(tr)
    assert VERIFY.extract_urls(tr) == ["https://commons.wikimedia.org/wiki/File:Port_of_Kaohsiung_map.svg"]


def _verify_url_check(tmp_path, monkeypatch, capsys, zh_urls, translated_urls):
    import json
    import sys

    knowledge = tmp_path / "knowledge"
    mother = knowledge / "Food/example.md"
    translation = knowledge / "en/Food/example.md"
    mother.parent.mkdir(parents=True, exist_ok=True)
    translation.parent.mkdir(parents=True, exist_ok=True)

    def links(urls):
        return "\n".join(f"[source]({url})" for url in urls)

    mother.write_text(f"---\ntitle: '測試'\n---\n\n{links(zh_urls)}\n", encoding="utf-8")
    translation.write_text(
        "---\ntitle: 'Example'\ntranslatedFrom: Food/example.md\n"
        "sourceCommitSha: pre-toolkit\nsourceContentHash: sha256:0123456789abcdef\n"
        "translatedAt: 2026-01-01T00:00:00Z\n---\n\n"
        f"{links(translated_urls)}\n",
        encoding="utf-8",
    )
    monkeypatch.setattr(VERIFY, "REPO", tmp_path)
    monkeypatch.setattr(VERIFY, "KN", knowledge)
    monkeypatch.setattr(
        sys, "argv", ["verify-translation.py", "Food/example.md", str(translation), "--json"]
    )
    status = VERIFY.main()
    checks = json.loads(capsys.readouterr().out)["checks"]
    return status, next(check for check in checks if check["name"] == "URL count")


def test_url_count_mismatch_names_missing_and_extra_urls(tmp_path, monkeypatch, capsys):
    long_path = "https://example.com/" + "x" * 120
    missing = ["https://example.com/a"] * 2 + [long_path, "https://example.com/c", "https://example.com/d"]
    status, check = _verify_url_check(
        tmp_path, monkeypatch, capsys, missing, ["https://example.com/replacement"]
    )

    assert status == 1
    assert check["level"] == "FAIL"
    assert check["detail"] == (
        "zh=5 vs en=1; "
        f"missing/altered=https://example.com/a (×2), {long_path[:90]}…, "
        "https://example.com/c, additional distinct URLs: 1; "
        "extra/altered=https://example.com/replacement"
    )


def test_equal_count_still_distinguishes_rewritten_and_preserved_urls(tmp_path, monkeypatch, capsys):
    original = ["https://example.com/a_b"]
    status, check = _verify_url_check(
        tmp_path, monkeypatch, capsys, original, ["https://example.com/a_c"]
    )

    assert status == 1
    assert check["level"] == "FAIL"
    assert check["detail"] == (
        "missing/altered=https://example.com/a_b; extra/altered=https://example.com/a_c"
    )

    status, check = _verify_url_check(
        tmp_path, monkeypatch, capsys, original, [r"https://example.com/a\_b"]
    )
    assert status == 2  # Only the fixture's existing metadata/ratio warnings remain.
    assert check["level"] == "PASS"
    assert check["detail"] == "exact multiset preserved (1)"


# ── sourceCommitSha 對得上中文檔歷史（OBSERVER-QUEUE #65 (a)，2026-10-03）──

import subprocess

import pytest

ZH = "Food/台灣手搖飲文化.md"


def _git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True).stdout.strip()


needs_full_history = pytest.mark.skipif(
    _git("rev-parse", "--is-shallow-repository") != "false",
    reason="淺 clone 沒有歷史可驗",
)


@needs_full_history
def test_source_sha_commit_that_touched_zh_passes():
    born = _git("log", "--diff-filter=A", "--format=%h", "--", f"knowledge/{ZH}").split()[-1]
    level, _ = VERIFY.source_sha_history_check(ZH, born)
    assert level == "PASS"


@needs_full_history
def test_source_sha_unresolvable_fails():
    level, detail = VERIFY.source_sha_history_check(ZH, "0000000")
    assert level == "FAIL"
    assert "recover-source-sha" in detail


@needs_full_history
def test_source_sha_commit_that_never_touched_zh_warns():
    last = _git("log", "-1", "--format=%H", "--", f"knowledge/{ZH}")
    head = _git("rev-parse", "HEAD")
    if head == last:
        pytest.skip("HEAD 剛好改過這篇，換不出沒碰過它的 commit")
    level, _ = VERIFY.source_sha_history_check(ZH, head[:9])
    assert level == "WARN"


@needs_full_history
def test_source_sha_commit_before_zh_existed_fails():
    root = _git("rev-list", "--max-parents=0", "HEAD").split()[0]
    level, _ = VERIFY.source_sha_history_check(ZH, root[:9])
    assert level == "FAIL"


# ── shortTitle：zh 選填、譯文刻意不帶（#615）──

def _load(name):
    import sys

    lang_sync = ROOT / "scripts/tools/lang-sync"
    if str(lang_sync) not in sys.path:
        sys.path.insert(0, str(lang_sync))
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), lang_sync / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


ZH_SHORT = (
    "---\ntitle: '賴清德：從礦工之子到總統'\nshortTitle: '賴清德'\n"
    "description: '一段描述'\ndate: 2026-01-01\ncategory: 'People'\n{extra}---\n\n內文。\n"
)


def _fresh_translation_field_check(tmp_path, monkeypatch, capsys, extra="", drop=""):
    """用真的 structured-translate 產出一篇全新譯文（沒有 git HEAD 版本可比），
    再送進 verify-translation 的 main()，回傳缺欄位那一項。"""
    import json
    import sys

    st = _load("structured-translate")
    zh_text = ZH_SHORT.format(extra=extra)
    kn = tmp_path / "knowledge"
    (kn / "People").mkdir(parents=True)
    (kn / "ja/People").mkdir(parents=True)
    (kn / "People/x.md").write_text(zh_text, encoding="utf-8")

    class Backend:
        name = "stub"

        def translate(self, _system, user, **_kwargs):
            return json.dumps({k: f"ja {k}" for k in json.loads(user)})

    zh_fm, _ = st.parse_zh_frontmatter(zh_text)
    block = st.translate_frontmatter(zh_fm, zh_text, "People/x.md", "ja", Backend(), {})
    if drop:
        block = "\n".join(l for l in block.split("\n") if not l.startswith(drop))
    (kn / "ja/People/x.md").write_text(f"---\n{block}\n---\n\n本文。\n", encoding="utf-8")

    monkeypatch.setattr(VERIFY, "REPO", tmp_path)
    monkeypatch.setattr(VERIFY, "KN", kn)
    monkeypatch.setattr(sys, "argv", ["v", "People/x.md", "knowledge/ja/People/x.md", "--json"])
    capsys.readouterr()
    VERIFY.main()
    checks = json.loads(capsys.readouterr().out)["checks"]
    return next(c for c in checks if c["name"] == "frontmatter 欄位未遺漏")


def test_fresh_translation_without_short_title_passes(tmp_path, monkeypatch, capsys):
    check = _fresh_translation_field_check(tmp_path, monkeypatch, capsys)
    assert check["level"] == "PASS", check


def test_other_dropped_field_still_fails_and_is_named(tmp_path, monkeypatch, capsys):
    check = _fresh_translation_field_check(
        tmp_path, monkeypatch, capsys, extra="imageSource: 'x'\n", drop="imageSource")
    assert check["level"] == "FAIL"
    assert "imageSource" in check["detail"] and "shortTitle" not in check["detail"]


def test_heal_missing_frontmatter_does_not_copy_zh_short_title(tmp_path):
    heal = _load("heal-missing-frontmatter")
    assert heal.ZH_OPTIONAL == VERIFY.ZH_OPTIONAL
    zh, tr = tmp_path / "zh.md", tmp_path / "ja.md"
    zh.write_text(ZH_SHORT.format(extra="imageSource: 'x'\n"), encoding="utf-8")
    tr.write_text(
        "---\ntitle: '頼清徳'\ndescription: 'd'\ndate: 2026-01-01\ncategory: 'People'\n"
        "translatedFrom: 'People/x.md'\n---\n\n本文。\n", encoding="utf-8")
    assert heal.heal(zh, tr, True) == ["imageSource"]
    assert "shortTitle" not in tr.read_text(encoding="utf-8")


def test_patch_rebuild_never_copies_zh_short_title():
    pt = _load("patch-translate")
    zh_fm = {"title": "賴清德：從礦工之子到總統", "shortTitle": "賴清德"}
    zh_path = "People/林啟維.md"

    def rebuild(**own):
        return pt.rebuild_frontmatter_preserve_translation(
            zh_fm, {"title": "頼清徳：物語", **own}, zh_path, "---\ntitle: x\n---\n\n內文\n")

    assert "shortTitle" not in rebuild()
    assert "shortTitle" not in rebuild(shortTitle="賴清德")
    assert "shortTitle: '頼清徳'" in rebuild(shortTitle="頼清徳")
