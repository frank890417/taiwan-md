"""sovereignty-drift-check：重翻把主權用詞換掉要報出來，正常改動與據點清單不報。"""
import importlib.util
import sys
from pathlib import Path

import pytest

TOOL = Path(__file__).resolve().parents[1] / "scripts/tools/lang-sync/sovereignty-drift-check.py"
sys.path.insert(0, str(TOOL.parent))
spec = importlib.util.spec_from_file_location("sovereignty_drift_check", TOOL)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


@pytest.mark.parametrize("old,new,zh", [
    # 2026-12-04 法文〈金馬獎〉的原案
    ("« Taïwan chinois »", "« Taipei chinois »", "涂們說「中國台灣」"),
    ("unification", "reunification", "主張統一"),
    ("in Taiwan.", "in Taiwan, China.", "在台灣。"),
    ("Đài Loan", "Đài Loan (Trung Quốc)", "台灣"),
    ("Тайвань", "Тайвань, Китай", "台灣"),
])
def test_reports_when_zh_did_not_change(old, new, zh):
    assert mod.compare(old, new, zh, zh)


@pytest.mark.parametrize("old,new,zh_old,zh_new", [
    # 中文自己多寫了一次，譯文跟著多一次
    ("Chinese Taipei", "Chinese Taipei, Chinese Taipei", "中華台北", "中華台北與中華台北"),
    ("Taiwan", "Taiwan, Province of China", "台灣", "Taiwan, Province of China"),
    # 據點清單與團名
    ("Taiwan", "Taiwan, China, India", "台灣、中國、印度", "台灣、中國、印度"),
    ("Taiwán", "Taiwán, China continental e India", "台灣、中國與印度", "台灣、中國與印度"),
    ("TCO", "Taipei Chinese Orchestra", "臺北市立國樂團", "臺北市立國樂團"),
    # 腳註的來源標題不算
    ("a", "a\n[^1]: [Chinese Taipei](https://x.tw) — note", "甲", "甲"),
])
def test_silent_when_explained(old, new, zh_old, zh_new):
    assert mod.compare(old, new, zh_old, zh_new) == []
