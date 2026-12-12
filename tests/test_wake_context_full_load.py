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


def test_read_cost_line_counts_pages_and_names_the_biggest_section():
    """讀取成本行（2026-12-13 self-evolve）：一段大過單頁上限時頁數要 ≥2，且點名那一段。"""
    big = "\n".join("神經迴路的一行教訓" * 20 for _ in range(200))  # 約 36K token
    text = f"════════ 🧬 wake:neural ════\n{big}\n════════ 🧬 wake:handoff ════\n短\n"
    line = wc.read_cost_line(text, budget=25_000)
    assert "至少 2 頁" in line
    assert "neural" in line.split("最大段：")[1]
    small = wc.read_cost_line("════════ 🧬 wake:handoff ════\n短\n", budget=25_000)
    assert "至少 1 頁" in small
