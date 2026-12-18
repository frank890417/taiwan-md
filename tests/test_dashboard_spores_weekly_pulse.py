"""
test_dashboard_spores_weekly_pulse.py — generate-dashboard-spores.py weeklyPulse（2026-12-19）

舊版取「有資料的最後 8 週」，沒發孢子的週直接消失：儀表板上 W28–W34 之後
直接接 W49，時間軸看起來連續其實跳了 14 週。這裡驗證新版：

1. 起點＝有資料的最後 N 週裡最早那週，終點＝本週；中間每週都在，空週補 0 + noData。
2. 有資料的週，數字跟舊版算法一樣（published／avgViews 用 views_effective）。
3. 跨 ISO W53 → 隔年 W01 不會算錯（2026 年有 W53）。
4. 總長有上限，孢子停很久時從本週往回取。

純函式測試：假 entries + 注入 today，不讀 docs/factory、不寫 public/api。
"""
import importlib.util
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "generate_dashboard_spores_weekly", ROOT / "scripts" / "tools" / "generate-dashboard-spores.py"
)
GEN = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(GEN)


def _spore(day, views=None):
    return {"date": day, "views_effective": views}


def test_gap_weeks_are_filled_through_current_week():
    entries = [
        _spore("2026-07-08", 3580),  # 2026-W28
        _spore("2026-08-20", 100),   # 2026-W34
        _spore("2026-08-21", 300),   # 2026-W34
        _spore("2026-12-02", 500),   # 2026-W49
    ]
    pulse = GEN.compute_weekly_pulse(entries, 8, today=date(2026, 12, 19))  # 週六，W51

    weeks = [w["week"] for w in pulse]
    assert weeks[0] == "2026-W28" and weeks[-1] == "2026-W51"
    assert len(weeks) == 24
    assert weeks == [f"2026-W{n:02d}" for n in range(28, 52)]  # 一週不缺

    by_week = {w["week"]: w for w in pulse}
    assert by_week["2026-W34"] == {"week": "2026-W34", "published": 2, "avgViews": 200}
    assert by_week["2026-W49"] == {"week": "2026-W49", "published": 1, "avgViews": 500}
    for gap in ("2026-W35", "2026-W48", "2026-W50", "2026-W51"):
        assert by_week[gap] == {"week": gap, "published": 0, "avgViews": 0, "noData": True}
    assert "noData" not in by_week["2026-W28"]


def test_start_is_oldest_of_last_n_data_weeks():
    # 10 個有資料的週（每兩週一篇），只留最後 3 個有資料的週起算
    entries = [_spore(f"2026-{m:02d}-{d:02d}") for m, d in
               [(1, 5), (1, 19), (2, 2), (2, 16), (3, 2), (3, 16), (3, 30), (4, 13), (4, 27), (5, 11)]]
    pulse = GEN.compute_weekly_pulse(entries, 3, today=date(2026, 5, 13))
    assert pulse[0]["week"] == "2026-W16"  # 4/13
    assert pulse[-1]["week"] == "2026-W20"  # 5/11，也是本週
    assert [w.get("noData", False) for w in pulse] == [False, True, False, True, False]


def test_iso_week_53_rolls_into_next_year():
    entries = [_spore("2026-12-22"), _spore("2027-01-05")]
    pulse = GEN.compute_weekly_pulse(entries, 8, today=date(2027, 1, 6))
    assert [w["week"] for w in pulse] == ["2026-W52", "2026-W53", "2027-W01"]
    assert pulse[1]["noData"] is True


def test_span_is_capped_from_current_week_backwards():
    entries = [_spore("2025-01-06"), _spore("2025-01-13")]
    pulse = GEN.compute_weekly_pulse(entries, 8, today=date(2026, 12, 19), max_span=26)
    assert len(pulse) == 26
    assert pulse[-1]["week"] == "2026-W51"
    assert all(w.get("noData") for w in pulse)


def test_no_entries_returns_empty_list():
    assert GEN.compute_weekly_pulse([], 8, today=date(2026, 12, 19)) == []
