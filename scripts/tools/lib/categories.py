"""categories.py — Python 工具讀分類表的唯一入口。

分類「URL slug ↔ knowledge/ 資料夾」的單一真相是 src/config/categories.mjs；
Python 讀不了 ES module，所以讀它產生的 src/config/categories.json
（scripts/core/generate-categories-json.mjs 產生，兩份是否一致由
tests/shared-foundations.test.mjs 每次 PR 檢查）。

2026-12-02 之前十幾支 Python 各寫一份，已經分岔：兩支寫成 "Economics" 而且少三類、
多支少 Politics（2026-05-27 才新增的分類）。從這裡 import，就不會再各自漂。

用法（在 scripts/ 底下任何一支）：

    sys.path.insert(0, str(REPO / "scripts" / "tools" / "lib"))
    from categories import CATEGORY_FOLDERS, FOLDER_TO_CATEGORY

某處刻意不要 about 或 politics，就從這裡過濾，並在呼叫處寫明為什麼。
"""

from __future__ import annotations

import json
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
_JSON = REPO / "src" / "config" / "categories.json"

_data = json.loads(_JSON.read_text(encoding="utf-8"))

# 鍵的順序即站上慣用順序（about 在最前、politics 在最後）
CATEGORY_FOLDERS: dict[str, str] = dict(_data["categoryFolders"])
CONTENT_CATEGORY_FOLDERS: dict[str, str] = dict(_data["contentCategoryFolders"])
FOLDER_TO_CATEGORY: dict[str, str] = {f: s for s, f in CATEGORY_FOLDERS.items()}

CATEGORY_SLUGS: tuple[str, ...] = tuple(CATEGORY_FOLDERS)
FOLDER_NAMES: tuple[str, ...] = tuple(CATEGORY_FOLDERS.values())
CONTENT_CATEGORY_SLUGS: tuple[str, ...] = tuple(CONTENT_CATEGORY_FOLDERS)

# 自驗（REFLEXES #65）：json 壞掉或被截短時當場叫，不靜默回一張少類的表
if len(CATEGORY_FOLDERS) < 14 or "about" not in CATEGORY_FOLDERS:
    raise RuntimeError(
        f"categories.py selftest FAIL: {_JSON} 只讀到 {len(CATEGORY_FOLDERS)} 類；"
        "跑 node scripts/core/generate-categories-json.mjs 重產"
    )
