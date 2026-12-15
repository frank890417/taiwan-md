"""Tests for active_html plugin（文章裡會在讀者瀏覽器執行的 HTML）。"""

from pathlib import Path

from lib.article_health.checks import active_html
from lib.article_health.loader import load_target
from lib.article_health.types import Severity

_FM = "title: '測試'\ndescription: 'd'\ncategory: 'History'\n"


def _violations(tmp_path: Path, body: str):
    f = tmp_path / "test.md"
    f.write_text(f"---\n{_FM}---\n{body}", encoding="utf-8")
    return list(active_html.check(load_target(f), {}))


def test_script_event_attr_and_js_url_are_hard(tmp_path):
    body = (
        "正文。\n\n<script>alert(1)</script>\n\n"
        '<img src="x.webp" onerror="alert(2)" alt="x">\n\n'
        "[點我](javascript:alert(3))\n"
    )
    vs = _violations(tmp_path, body)
    assert len(vs) == 3
    assert all(v.severity is Severity.HARD for v in vs)


def test_event_attr_on_multiline_tag(tmp_path):
    body = '<img\n  src="x.webp"\n  onload="steal()"\n  alt="x">\n'
    assert len(_violations(tmp_path, body)) == 1


def test_iframe_allowlist_and_multiline_src(tmp_path):
    ok = (
        "<iframe\n    src=\"https://www.youtube.com/embed/abc\"\n"
        '    title="t" loading="lazy"></iframe>\n\n'
        '<iframe src="https://open.spotify.com/embed/track/x"></iframe>\n'
    )
    assert _violations(tmp_path, ok) == []
    bad = '<iframe src="https://evil.example/"></iframe>\n\n<iframe src="http://www.youtube.com/embed/abc"></iframe>\n'
    vs = _violations(tmp_path, bad)
    assert len(vs) == 2
    assert "evil.example" in vs[0].message


def test_fenced_code_examples_are_ignored(tmp_path):
    body = "範例：\n\n```html\n<script>alert(1)</script>\n<iframe src=\"https://evil.example/\"></iframe>\n```\n\n正文。\n"
    assert _violations(tmp_path, body) == []
