"""lessons-distill.py 的 structural 計數：三種寫法都要認，正文 prose 提到不算 metadata 寫法。

正控制來源：2026-12-27 distill 前的 LESSONS-INBOX 有 11 條 structural，
全寫在 vc 括號或 `structural: true`，舊 regex 只認 severity 欄、印 0。
"""
import importlib.util
from pathlib import Path

_TOOL = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lessons-distill.py"
spec = importlib.util.spec_from_file_location("lessons_distill", _TOOL)
ld = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ld)

hit = lambda line: bool(ld.STRUCTURAL_RE.search(line))


def test_severity_field():
    assert hit("- **severity**: structural")


def test_vc_parenthetical():
    assert hit("- **verification_count**: 1（structural）")
    assert hit("- **verification_count**: 1（同班兩例，structural）")


def test_structural_true_field():
    assert hit("- **structural**: true")
    assert hit("  - **structural**：true")


def test_negatives():
    assert not hit("- **verification_count**: 2")
    assert not hit("- **structural**: false")
    assert not hit("這條教訓有 structural 的味道，但不是 metadata 行")
