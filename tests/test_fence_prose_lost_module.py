"""fence-prose 規則 5：tw-* 模組掉了名稱，資料列以原始碼印給讀者（2026-12-12）。"""

import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]


def _run(tmp_path, body):
    art = tmp_path / "sample.md"
    art.write_text("---\ntitle: 測試\n---\n\n" + body, encoding="utf-8")
    return subprocess.run(
        [sys.executable, str(REPO / "scripts/tools/article-health.py"), str(art), "--check=fence-prose"],
        capture_output=True,
        text=True,
        cwd=REPO,
    ).stdout


def test_unlabelled_data_rows_warn(tmp_path):
    out = _run(tmp_path, "```\n1871 | 八瑤灣事件 | 船民遭害\n1874 | 日軍登陸 | 琅嶠\n```\n")
    assert "warn=1" in out


def test_labelled_module_and_hand_drawn_diagram_stay_quiet(tmp_path):
    out = _run(
        tmp_path,
        "```tw-timeline\n1871 | 甲\n1874 | 乙\n```\n\n```\n┌──┐\n│甲 │ 乙 │\n│丙 │ 丁 │\n```\n",
    )
    assert "warn=0" in out
