"""
test_wake_context_full_load.py — wake-context.py 的「Full 補載清單」資訊行

這一行把 BECOME mode 表的估算跟清單實際體積並排。估算要從 Full 列的最後一欄
抓：同一列中段另有「HEARTBEAT ~170 行」，第一版抓到那個數字印出 64 倍
（2026-11-29，落地當下用真實 BECOME 跑才看到）。
"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("wake_context_fl", ROOT / "scripts/tools/wake-context.py")
wc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wc)

ROW = ("| **Full**   | observer 觸發 | §Step 2-7 全部跑 **+ HEARTBEAT super-thin shell 載入**"
       "（v3.0 ~170 行）+ MEMORY 完整 | ~1880 行       |")


def test_estimate_comes_from_the_footprint_cell_not_the_first_match():
    assert wc.parse_full_estimate("| **Micro** | x | y | ~380 行 |\n" + ROW) == 1880


def test_unreadable_estimate_is_none_not_a_guess():
    assert wc.parse_full_estimate("| **Full** | x | y | 很多 |") is None
    assert wc.parse_full_estimate("沒有表") is None


def test_real_become_table_parses():
    est = wc.parse_full_estimate((ROOT / "BECOME_TAIWANMD.md").read_text(encoding="utf-8"))
    assert est and est > 500


def test_line_reports_both_numbers_and_missing_files(tmp_path):
    (tmp_path / "docs/semiont").mkdir(parents=True)
    (tmp_path / "docs/semiont/LESSONS-INBOX.md").write_text("a\n" * 3000, encoding="utf-8")
    (tmp_path / "BECOME_TAIWANMD.md").write_text(ROW + "\n", encoding="utf-8")
    line = wc.full_mode_load_line(repo=tmp_path, wake_lines=1000)
    assert "~1,880 行" in line and "4,000 行" in line and "2.1 倍" in line
    assert "ANATOMY.md" in line  # 清單裡不存在的檔要點名，不靜默略過
