"""Python 端分類表（scripts/tools/lib/categories.py）的契約。

JS 端的 categories.json ↔ categories.mjs 一致性在 tests/shared-foundations.test.mjs；
這裡守 Python 讀到的表：14 類、對得上 knowledge/ 資料夾、反查表正確，
以及沒有任何一支 Python 工具又自己寫回一份分類表（2026-12-02 收斂前有十幾份，
其中兩支寫成 "Economics" 而且少三類）。
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "scripts" / "tools" / "lib"))

import categories  # noqa: E402


def test_fourteen_categories_match_knowledge_folders():
    assert len(categories.CATEGORY_FOLDERS) == 14
    for slug, folder in categories.CATEGORY_FOLDERS.items():
        assert (REPO / "knowledge" / folder).is_dir(), f"knowledge/{folder} 不存在"
        assert slug == folder.lower()
        assert categories.FOLDER_TO_CATEGORY[folder] == slug
    assert "about" not in categories.CONTENT_CATEGORY_FOLDERS
    assert len(categories.CONTENT_CATEGORY_FOLDERS) == 13


def test_no_python_tool_rewrites_its_own_category_table():
    """偵測「一行裡同時出現三個以上 "Folder": "slug" 配對」或整排資料夾名的寫死表。"""
    pair = re.compile(
        r'"(History|Geography|Culture|Food|Art|Music|Technology|Nature|People|'
        r'Society|Economy|Economics|Lifestyle|Politics|About)"\s*:\s*"[a-z]+"'
    )
    offenders = []
    for path in (REPO / "scripts").rglob("*.py"):
        rel = path.relative_to(REPO).as_posix()
        if "/deprecated/" in rel:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        if len(pair.findall(text)) >= 6:
            offenders.append(rel)
    assert not offenders, (
        "這些 Python 檔又寫了一份分類表，改成 "
        "`from categories import FOLDER_TO_CATEGORY`（scripts/tools/lib/categories.py）："
        + ", ".join(offenders)
    )


def test_viz_health_loads_under_top_level_article_health_root():
    """generate-dashboard-immune.py 以頂層 `article_health` 載入 registry；
    import 失敗的 check 會被靜默剔除。2026-12-02 viz_health 改讀共用分類表時
    一度只寫了相對 import，在這條路上掉出 registry（39 → 38）。"""
    import subprocess

    code = (
        "import sys; sys.path.insert(0, 'scripts/tools/lib'); "
        "from article_health.registry import discover_checks; "
        "print('viz-health' in discover_checks())"
    )
    out = subprocess.run(
        [sys.executable, "-c", code], cwd=REPO, capture_output=True, text=True
    )
    assert out.stdout.strip() == "True", out.stderr[-500:]
