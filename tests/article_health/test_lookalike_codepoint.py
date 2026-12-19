"""lookalike-codepoint：正控制（相容字、康熙部首會報、可修）＋負控制（一般漢字、FA0E 這類統一字不報）。"""
from pathlib import Path

from lib.article_health import registry
from lib.article_health.checks import lookalike_codepoint as lc
from lib.article_health.loader import load_target


def _target(tmp_path: Path, body: str, fm: str = "title: '測試'\n"):
    f = tmp_path / "t.md"
    f.write_text(f"---\n{fm}---\n{body}", encoding="utf-8")
    return load_target(f)


def test_registered():
    assert registry.get_check("lookalike-codepoint") is not None


def test_compat_ideograph_and_kangxi_reported(tmp_path):
    # U+F9F4 是「林」的相容字；U+2F64 是康熙部首「⽤」
    t = _target(tmp_path, "林爽文事件\n免簽可使⽤\n")
    v = list(lc.check(t, {}))
    assert [x.fix_suggestion for x in v] == ["林", "用"]
    assert all(x.line for x in v)


def test_frontmatter_scanned(tmp_path):
    t = _target(tmp_path, "正文\n", fm="title: '林爽文'\n")
    assert len(list(lc.check(t, {}))) == 1


def test_plain_text_and_unified_compat_block_not_reported(tmp_path):
    # U+FA0E 﨎 在相容區但本身是統一表意字，NFC 不改寫
    t = _target(tmp_path, "林爽文事件，一般漢字與﨎\n")
    assert list(lc.check(t, {})) == []


def test_fix_restores_unified(tmp_path):
    t = _target(tmp_path, "林爽文⽤\n")
    assert lc.fix(t, {}) is True
    assert "林爽文用" in t.path.read_text(encoding="utf-8")
    assert list(lc.check(load_target(t.path), {})) == []


def test_cap(tmp_path):
    t = _target(tmp_path, "⽤" * 30 + "\n")
    v = list(lc.check(t, {"max_reported": 5}))
    assert len(v) == 5 and "共 30 個" in v[-1].message
