"""Tests for format_structure 的圖片佔位檢查（issue #2958）。"""

from pathlib import Path

from lib.article_health.checks import format_structure
from lib.article_health.loader import load_target


def _hits(tmp_path: Path, body: str):
    f = tmp_path / "test.md"
    f.write_text(f"---\ntitle: '測試'\n---\n{body}", encoding="utf-8")
    return [v for v in format_structure.check(load_target(f), {}) if "佔位" in v.message]


def test_bare_placeholder_is_flagged(tmp_path):
    body = "段落。\n\n[圖片：鹽水蜂炮主炮城。已內嵌於 Markdown 檔案]\n\n_圖：主炮城。_\n"
    assert len(_hits(tmp_path, body)) == 1


def test_attribution_link_is_not_flagged(tmp_path):
    body = "[圖片：新店水管橋](https://commons.wikimedia.org/wiki/File:x.JPG)，作者 Ianbu\n"
    assert _hits(tmp_path, body) == []
