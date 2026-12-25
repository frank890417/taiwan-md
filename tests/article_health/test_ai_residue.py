from pathlib import Path

import pytest

from lib.article_health.checks import ai_residue
from lib.article_health.loader import load_target
from lib.article_health.types import Severity


def _write_article(tmp_path: Path, body: str) -> Path:
    path = tmp_path / "knowledge" / "Culture" / "sample.md"
    path.parent.mkdir(parents=True)
    path.write_text(
        "---\ntitle: sample\ndescription: sample\n---\n\n" + body,
        encoding="utf-8",
    )
    return path


def test_whole_body_markdown_fence_is_hard_failure(tmp_path):
    target = load_target(
        _write_article(tmp_path, "```markdown\n# 標題\n\n正文內容。\n```")
    )
    violations = list(ai_residue.check(target, {}))
    assert len(violations) == 1
    assert violations[0].severity == Severity.HARD
    assert "整篇正文" in violations[0].message


def test_embedded_markdown_example_remains_allowed(tmp_path):
    target = load_target(
        _write_article(
            tmp_path,
            "# 正文\n\n這是教學範例：\n\n```markdown\n## 範例\n```\n\n正文繼續。",
        )
    )
    assert list(ai_residue.check(target, {})) == []


def test_non_markdown_whole_body_code_sample_remains_allowed(tmp_path):
    target = load_target(_write_article(tmp_path, "```python\nprint('ok')\n```"))
    assert list(ai_residue.check(target, {})) == []


@pytest.mark.parametrize(
    "line",
    [
        "曾赴亞維儂藝術節演出（P0⚠️待確認）。",
        "重寫含完整研究（22 WebSearch + 11 WebFetch）。",
        "⚠️ 連結現為 403（chinatimes anti-bot）",
        "本條 audit 時降階。",
        "升格副作用分析（具體報導連結待補）",
        "⚠️ Stage 0 寫的數字查無來源。",
        "首次執導作品（詳情待確認）。",
        "海外演出資料（藝術節等待進一步確認）。",
    ],
)
def test_internal_work_notes_are_hard_failures(tmp_path, line):
    target = load_target(_write_article(tmp_path, line))
    assert [v.severity for v in ai_residue.check(target, {})][:1] == [Severity.HARD]


@pytest.mark.parametrize(
    "line",
    [
        "標題寫著有一筆進口報關委任待確認。",
        "[中選會](https://db.cec.gov.tw/a?subjectId=P0&x=1)",
        "<!-- TODO 待補圖：（詳情待確認） -->",
        "**Stage 1 取材**才開始搜。",
        "平台的 anti-bot 防禦很嚴。",
    ],
)
def test_reader_facing_prose_is_not_flagged(tmp_path, line):
    target = load_target(_write_article(tmp_path, line))
    assert list(ai_residue.check(target, {})) == []
