"""tests/test_routine_stall_check.py — routine-stall-check.py 的單元 + 整合測試。

情境對應 reports/fortnight-deep-review-2026-09-05.md §2.4 的兩把尺：
尺一（commit 齡）、尺二（週排程 fire-vs-memory 對賬）。每個 tmp 測試都建一個
真的 git repo（`--allow-empty` commit + `GIT_AUTHOR_DATE` 控制時間），而不是
mock `subprocess`，因為 `git log --since/--until` 的行為本身就是待測邏輯的一部分。
"""

from __future__ import annotations

import importlib.util
import json
import os
import subprocess
import sys
from pathlib import Path

import pytest

REPO_ROOT_REAL = Path(__file__).resolve().parents[1]
MODULE_PATH = REPO_ROOT_REAL / "scripts" / "tools" / "routine-stall-check.py"
SPEC = importlib.util.spec_from_file_location("routine_stall_check", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


# ---------------------------------------------------------------------------
# fixtures / helpers
# ---------------------------------------------------------------------------


def _run(cmd, cwd, env=None):
    return subprocess.run(
        cmd, cwd=cwd, capture_output=True, text=True, env=env, check=True
    )


def init_git_repo(path: Path) -> None:
    _run(["git", "init", "-q"], cwd=path)
    _run(["git", "config", "user.email", "test@example.com"], cwd=path)
    _run(["git", "config", "user.name", "Test"], cwd=path)


def commit_at(path: Path, subject: str, iso_dt: str) -> None:
    """建一個空 commit，author/committer date 都釘在 iso_dt（如 `2026-08-23T09:19:00+08:00`）。"""
    env = os.environ.copy()
    env["GIT_AUTHOR_DATE"] = iso_dt
    env["GIT_COMMITTER_DATE"] = iso_dt
    _run(["git", "commit", "-q", "--allow-empty", "-m", subject], cwd=path, env=env)


ROUTINE_MD_HEADER = """---
title: 'ROUTINE (test fixture)'
---

# 測試用 ROUTINE

## 核心 routine 排程表

| TaskId | Title | Cron (local +0800) | Skill | Model | Cadence |
| --- | --- | --- | --- | --- | --- |
"""

ROUTINE_MD_FOOTER = """
**⏸️ PAUSED**：暫停中的一律標 ⏸️。

**🪦 已退休**：

| TaskId | 原 slot | 退休日 | 為什麼退 |
| --- | --- | --- | --- |
| `twmd-ghost-weekly` | 每週一 | 2020-01-01 | 這條在退休表，尺二絕對不該檢查它 |
"""


def routine_row(task_id: str, cron: str, paused: bool = False) -> str:
    mark = " ⏸️" if paused else ""
    return f"| `{task_id}` | Title{mark} | `{cron}` | `/twmd-x` | Opus | Cadence{mark} |"


def write_routine_md(path: Path, rows: list[str]) -> None:
    text = ROUTINE_MD_HEADER + "\n".join(rows) + "\n" + ROUTINE_MD_FOOTER
    (path / "docs" / "semiont").mkdir(parents=True, exist_ok=True)
    (path / "docs" / "semiont" / "ROUTINE.md").write_text(text, encoding="utf-8")


def write_memory_files(path: Path, names: list[str]) -> None:
    mem_dir = path / "docs" / "semiont" / "memory"
    mem_dir.mkdir(parents=True, exist_ok=True)
    for name in names:
        (mem_dir / name).write_text("# fixture\n", encoding="utf-8")


def write_live_state(path: Path, tasks: dict[str, bool]) -> None:
    data = {
        "fetched_at": "2026-09-05T06:15:35+08:00",
        "tasks": [{"taskId": k, "enabled": v} for k, v in tasks.items()],
    }
    (path / "docs" / "semiont" / "routine-live-state.json").write_text(
        json.dumps(data, ensure_ascii=False), encoding="utf-8"
    )


@pytest.fixture
def repo(tmp_path, monkeypatch):
    init_git_repo(tmp_path)
    monkeypatch.setattr(MODULE, "REPO_ROOT", tmp_path)
    return tmp_path


# ---------------------------------------------------------------------------
# 綠燈
# ---------------------------------------------------------------------------


def test_green_when_recent_routine_commit_and_all_weekly_covered(repo):
    now = MODULE.parse_now("2026-09-05T16:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: twmd-terminology-trends @ 2026-09-05", "2026-09-05T10:53:00+08:00")

    write_routine_md(
        repo,
        [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")],
    )
    # 上一次應 fire：上週日 21:00（2026-08-30，因為 09-05 是週六）
    write_memory_files(repo, ["2026-08-30-211907-twmd-routine-audit-weekly.md"])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    result = MODULE.build_result(now, since_days=14)

    assert result["severity"] == "ok"
    assert result["rule1_flywheel_commit_age"]["status"] == "ok"
    checked = result["rule2_weekly_schedule_miss"]["checked"]
    assert len(checked) == 1
    assert checked[0]["status"] == "ok"
    assert checked[0]["covered_by"] == "2026-08-30-211907-twmd-routine-audit-weekly.md"


# ---------------------------------------------------------------------------
# 尺一 CRITICAL
# ---------------------------------------------------------------------------


def test_rule1_critical_when_last_routine_commit_older_than_30h(repo):
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    # 最後一筆 [routine] commit 是 08-23 09:19 — 距 08-26 12:00 有 74.7 小時
    commit_at(repo, "🧬 [routine] memory: twmd-maintainer-am @ 2026-08-23 09:17", "2026-08-23T09:19:00+08:00")
    # 期間的非 routine commit 不該被當成尺一的痕跡
    commit_at(repo, "🧬 [semiont] memory: 手動 session 收官", "2026-08-25T10:00:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=30)

    r1 = result["rule1_flywheel_commit_age"]
    assert r1["status"] == "critical"
    assert r1["age_hours"] == pytest.approx(74.7, abs=0.2)
    assert result["severity"] == "critical"


def test_rule1_semiont_memory_commit_is_not_a_routine_trace(repo):
    """反例守門：`[semiont] memory:` 不算 routine 痕跡，只有字面 `[routine]` 算。"""
    now = MODULE.parse_now("2026-08-24T00:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: twmd-maintainer-am @ 2026-08-23 09:17", "2026-08-23T09:19:00+08:00")
    commit_at(repo, "🧬 [semiont] memory: 一個叫 popup-3 的分頁", "2026-08-23T20:00:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=14)

    # 最近一筆「真的」帶 [routine] 的 commit 仍是 08-23 09:19，不是 08-23 20:00 那筆
    assert result["rule1_flywheel_commit_age"]["last_commit"]["at"].startswith("2026-08-23 09:19")


def test_rule1_no_routine_commit_in_window_is_critical(repo):
    now = MODULE.parse_now("2026-09-05T00:00:00+08:00")
    commit_at(repo, "🧬 [semiont] evolve: 沒有 routine 標記", "2026-09-01T00:00:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=7)

    assert result["rule1_flywheel_commit_age"]["status"] == "critical"
    assert result["rule1_flywheel_commit_age"]["last_commit"] is None


# ---------------------------------------------------------------------------
# 尺一：同一個讀數的兩種根因（2026-09-13 maintainer-am）
#
# 尺一超標時，「整台排程器死了」跟「排程器在跑但產出推不上 origin」在這支尺上
# 是同一個數字。用「同窗口內最近一筆任何 commit」分開，remediation 才不會指錯。
# 誕生：issue #1711 報 71.4h 停滯並說「全飛輪停轉，先查 Claude app 活著沒」，
# 而飛輪每一班都照跑，卡住的是 200+ 個未推送 commit（OBSERVER-QUEUE #56）。
# ---------------------------------------------------------------------------


def test_rule1_diagnoses_output_not_landing_when_repo_itself_is_alive(repo):
    """routine 落後但 main 有人在推 → 不該說「全飛輪停轉」。"""
    now = MODULE.parse_now("2026-09-13T08:55:00+08:00")
    commit_at(repo, "🧬 [routine] memory: twmd-maintainer-am @ 2026-09-10", "2026-09-10T09:19:00+08:00")
    # 另一台機器仍在推 main：非 routine，但證明 repo 沒死
    commit_at(repo, "🧬 [semiont] memory: 另一台機器的收官", "2026-09-13T01:06:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=14)
    r1 = result["rule1_flywheel_commit_age"]

    assert r1["status"] == "critical"
    assert r1["diagnosis"] == "routine-output-not-landing"
    assert r1["last_any_age_hours"] == pytest.approx(7.8, abs=0.2)
    # 收尾建議必須並列兩個候選，且明說本尺看不到未推送的 commit
    report = MODULE.human_report(result)
    assert "整個飛輪停轉" in report and "不是唯一解釋" in report
    assert "push 被擋住" in report
    assert "只看得到 main" in report


def test_rule1_diagnoses_flywheel_silent_when_nothing_is_pushed_at_all(repo):
    """main 上連任何 commit 都停了 → 維持原本「整台可能死了」的判讀。"""
    now = MODULE.parse_now("2026-09-13T08:55:00+08:00")
    commit_at(repo, "🧬 [routine] memory: 很久以前那一班", "2026-09-01T09:00:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=14)
    r1 = result["rule1_flywheel_commit_age"]

    assert r1["status"] == "critical"
    assert r1["diagnosis"] == "flywheel-silent"
    # 最近一筆任何 commit 就是那筆 routine 自己，同樣超過門檻
    assert r1["last_any_age_hours"] > MODULE.RULE1_THRESHOLD_HOURS
    assert "全飛輪可能停轉" in MODULE.human_report(result)


def test_rule1_diagnosis_is_ok_while_routine_is_landing(repo):
    """綠燈時 diagnosis 不該謊報任何一種病。"""
    now = MODULE.parse_now("2026-09-13T08:55:00+08:00")
    commit_at(repo, "🧬 [routine] memory: 剛剛那一班", "2026-09-13T08:00:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    r1 = MODULE.build_result(now, since_days=14)["rule1_flywheel_commit_age"]

    assert r1["status"] == "ok"
    assert r1["diagnosis"] == "ok"


def test_rule1_empty_window_still_reports_a_diagnosis(repo):
    """窗口內一筆 commit 都沒有時，diagnosis 欄位不能缺席（工作流讀得到）。"""
    now = MODULE.parse_now("2026-09-13T08:55:00+08:00")
    commit_at(repo, "🧬 [routine] memory: 窗口外", "2026-08-01T09:00:00+08:00")

    write_routine_md(repo, [])
    write_memory_files(repo, [])

    r1 = MODULE.build_result(now, since_days=3)["rule1_flywheel_commit_age"]

    assert r1["last_commit"] is None
    assert r1["last_any_commit"] is None
    assert r1["diagnosis"] == "flywheel-silent"


# ---------------------------------------------------------------------------
# 尺二：週排程 miss
# ---------------------------------------------------------------------------


def test_rule2_weekly_miss_flagged_when_no_covering_memory_file(repo):
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(
        repo,
        [
            routine_row("twmd-routine-audit-weekly", "0 21 * * 0"),  # 應 fire 08-23 21:00
            routine_row("twmd-supporters-weekly", "0 1 * * 1"),      # 應 fire 08-24 01:00
        ],
    )
    write_memory_files(repo, [])  # 兩條都沒有對應的 memory 檔
    write_live_state(
        repo, {"twmd-routine-audit-weekly": True, "twmd-supporters-weekly": True}
    )

    result = MODULE.build_result(now, since_days=30)

    checked = {c["task_id"]: c for c in result["rule2_weekly_schedule_miss"]["checked"]}
    assert checked["twmd-routine-audit-weekly"]["status"] == "warn"
    assert checked["twmd-supporters-weekly"]["status"] == "warn"
    assert result["severity"] in ("warn", "critical")


def test_rule2_warn_report_names_both_causes_not_just_missed_run(repo):
    """尺二的 WARN 不准替根因下結論。

    它量的是「main 上有沒有這趟的 memory 檔」，而這個讀數有兩種根因：真的沒 fire，
    或 fire 了也寫了 memory 但那筆 commit 還沒推上 main。2026-09-14 實測撞到後者——
    twmd-news-lens-weekly 與 twmd-weekly-report-sun 被報成「錯過一趟」，兩份 memory
    檔其實躺在救援分支上。文案寫死成「錯過一趟」就是 REFLEXES #38 混維度。
    """
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, [])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    result = MODULE.build_result(now, since_days=30)
    assert result["severity"] == "warn"

    report = MODULE.human_report(result)
    # 逐條那行只說量到什麼，不說根因是什麼
    assert "main 上沒有這趟的 memory 檔" in report
    assert "錯過一趟" not in report
    # 收尾必須並列兩個候選，並給出分開它們的方法
    assert "兩種根因" in report
    assert "真的沒 fire" in report
    assert "還沒推上 main" in report


def _rule2_warn_setup(repo):
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")
    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])  # 應 fire 08-23
    write_memory_files(repo, [])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})
    return now


def test_rule2_warn_found_on_rescue_branch_names_cause_b_but_stays_warn(repo, monkeypatch):
    """WARN 自己去分 (a)/(b)：救援分支上找得到那趟 memory 檔 → 標 (b) 附分支名，
    severity 仍是 warn（產出沒到 main，部署看不到）。2026-09-17 heartbeat：四天的
    WARN 每則都附「分開的方法」卻沒人照做，同日兩輪心跳給出相反答案。"""
    now = _rule2_warn_setup(repo)
    monkeypatch.setattr(MODULE, "list_rescue_branches", lambda: ["20260912-unpushed-routine-queue"])
    monkeypatch.setattr(
        MODULE,
        "rescue_branch_memory_files",
        lambda b: ["2026-08-23-211909-twmd-routine-audit-weekly.md"],
    )

    result = MODULE.build_result(now, since_days=30)
    r2 = result["rule2_weekly_schedule_miss"]
    c = r2["checked"][0]
    assert c["status"] == "warn-on-rescue-branch"
    assert c["rescue_branch"] == "20260912-unpushed-routine-queue"
    assert c["covered_by"] == "2026-08-23-211909-twmd-routine-audit-weekly.md"
    assert r2["rescue_probe"] == "probed"
    assert result["severity"] == "warn"

    report = MODULE.human_report(result)
    assert "救援分支 `20260912-unpushed-routine-queue` 上有" in report
    assert "根因 (b)" in report
    assert "要解的是合併，不是排程器" in report
    assert "兩種根因" not in report  # 已經分開了，不再列兩個候選


def test_rule2_rescue_probe_unavailable_keeps_both_causes(repo, monkeypatch):
    """ls-remote 失敗（離線／無權限）→ rescue_probe=unavailable，status 留 warn，
    輸出照舊並列兩種根因——探不到不等於沒有（REFLEXES #85）。"""
    now = _rule2_warn_setup(repo)
    monkeypatch.setattr(MODULE, "list_rescue_branches", lambda: None)

    result = MODULE.build_result(now, since_days=30)
    r2 = result["rule2_weekly_schedule_miss"]
    assert r2["rescue_probe"] == "unavailable"
    assert r2["checked"][0]["status"] == "warn"
    report = MODULE.human_report(result)
    assert "ls-remote 失敗" in report
    assert "兩種根因" in report


def test_rule2_rescue_branch_without_the_file_stays_plain_warn(repo, monkeypatch):
    """分支存在但上面也沒那趟的檔 → 仍是 plain warn（(a) 仍是候選）。"""
    now = _rule2_warn_setup(repo)
    monkeypatch.setattr(MODULE, "list_rescue_branches", lambda: ["20260912-unpushed-routine-queue"])
    monkeypatch.setattr(MODULE, "rescue_branch_memory_files", lambda b: ["2026-08-10-000000-twmd-babel-nightly.md"])

    result = MODULE.build_result(now, since_days=30)
    r2 = result["rule2_weekly_schedule_miss"]
    assert r2["rescue_probe"] == "probed"
    assert r2["checked"][0]["status"] == "warn"
    assert "兩種根因" in MODULE.human_report(result)


def test_rule2_no_warn_skips_network_probe(repo, monkeypatch):
    """沒有 WARN 就不碰 ls-remote——綠燈班不該多花一次網路往返。"""
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")
    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, ["2026-08-23-211909-twmd-routine-audit-weekly.md"])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    def boom():
        raise AssertionError("ls-remote 不該被呼叫")

    monkeypatch.setattr(MODULE, "list_rescue_branches", boom)
    result = MODULE.build_result(now, since_days=30)
    assert result["rule2_weekly_schedule_miss"]["rescue_probe"] == "not-needed"
    assert result["severity"] == "ok"


def test_rule2_covered_run_is_ok_not_warn(repo):
    now = MODULE.parse_now("2026-08-25T12:00:00+08:00")  # due 08-23 21:00 之後 39h，已過 grace
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-25T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, ["2026-08-23-211907-twmd-routine-audit-weekly.md"])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    result = MODULE.build_result(now, since_days=14)

    checked = result["rule2_weekly_schedule_miss"]["checked"]
    assert checked[0]["status"] == "ok"


def test_rule2_memory_without_twmd_prefix_still_covers(repo):
    # 2026-12-27 實例：探測器準時跑完，memory 檔名寫成 news-lens-weekly
    now = MODULE.parse_now("2026-08-25T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-25T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-news-lens-weekly", "0 21 * * 0")])
    write_memory_files(repo, ["2026-08-23-211907-news-lens-weekly.md"])
    write_live_state(repo, {"twmd-news-lens-weekly": True})

    result = MODULE.build_result(now, since_days=14)

    assert result["rule2_weekly_schedule_miss"]["checked"][0]["status"] == "ok"


def test_rule2_within_grace_window_is_not_a_miss(repo):
    """due 之後不到 30 小時，還不能判定為 miss（空場 vs 死掉分不出來）。"""
    now = MODULE.parse_now("2026-08-24T10:00:00+08:00")  # due 08-23 21:00，只過了 13h
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-24T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, [])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    result = MODULE.build_result(now, since_days=14)

    checked = result["rule2_weekly_schedule_miss"]["checked"]
    assert checked[0]["status"] == "grace"
    assert result["severity"] == "ok"


def test_rule2_paused_row_in_routine_md_is_excluded(repo):
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-founder-lens-weekly", "0 22 * * 6", paused=True)])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=14)

    assert result["rule2_weekly_schedule_miss"]["checked"] == []
    assert result["rule2_weekly_schedule_miss"]["skipped"] == []


def test_rule2_retired_table_rows_never_enter_candidates(repo):
    """`🪦 已退休` 表格裡的 `twmd-ghost-weekly` 不該出現在候選名單。"""
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, [])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    result = MODULE.build_result(now, since_days=14)

    task_ids = {c["task_id"] for c in result["rule2_weekly_schedule_miss"]["checked"]}
    assert "twmd-ghost-weekly" not in task_ids
    assert task_ids == {"twmd-routine-audit-weekly"}


def test_rule2_daily_cron_is_not_a_weekly_candidate(repo):
    """尺二只管 day-of-week 排程；`* * *` dow 的日排程不進候選名單。"""
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-maintainer-daily", "30 8 * * *")])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=14)

    assert result["rule2_weekly_schedule_miss"]["checked"] == []


def test_rule2_monthly_dom_cron_is_not_a_weekly_candidate(repo):
    """月排程（日號欄非 `*`、星期欄是 `*`）也不在尺二範圍內（terminology-trends-monthly 同型）。"""
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-terminology-trends-monthly", "30 10 5 * *")])
    write_memory_files(repo, [])

    result = MODULE.build_result(now, since_days=14)

    assert result["rule2_weekly_schedule_miss"]["checked"] == []


# ---------------------------------------------------------------------------
# disabled 跳過（live-state 優先，讀不到才退回 ROUTINE.md ⏸️）
# ---------------------------------------------------------------------------


def test_rule2_live_state_disabled_skips_even_if_routine_md_not_paused(repo):
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    # ROUTINE.md 沒標 ⏸️，但 live-state 說 disabled — live-state 優先
    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, [])
    write_live_state(repo, {"twmd-routine-audit-weekly": False})

    result = MODULE.build_result(now, since_days=14)

    r2 = result["rule2_weekly_schedule_miss"]
    assert r2["checked"] == []
    assert r2["skipped"] == [{"task_id": "twmd-routine-audit-weekly", "reason": "live-state disabled"}]
    assert result["severity"] == "ok"


def test_rule2_falls_back_to_routine_md_when_live_state_unreadable(repo):
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-routine-audit-weekly", "0 21 * * 0")])
    write_memory_files(repo, [])
    # 故意不寫 routine-live-state.json

    result = MODULE.build_result(now, since_days=14)

    r2 = result["rule2_weekly_schedule_miss"]
    assert r2["live_state_fallback"] is True
    assert r2["skipped"] == []
    assert len(r2["checked"]) == 1  # ROUTINE.md 沒標 ⏸️，退回照樣檢查


# ---------------------------------------------------------------------------
# TASKID_ALIASES 別名解析（單元層級，不跑整條流程）
# ---------------------------------------------------------------------------


def test_memory_covers_resolves_taskid_aliases(monkeypatch):
    monkeypatch.setattr(
        MODULE, "TASKID_ALIASES", {"twmd-maintainer-am": "twmd-maintainer-daily"}
    )
    due = MODULE.date(2026, 8, 23)
    now_date = MODULE.date(2026, 8, 24)
    memory_files = ["2026-08-23-091700-twmd-maintainer-am.md"]

    # 檔名寫的是別名 twmd-maintainer-am，查的是 canonical taskId twmd-maintainer-daily
    covered = MODULE.memory_covers("twmd-maintainer-daily", due, now_date, memory_files)
    assert covered == "2026-08-23-091700-twmd-maintainer-am.md"


def test_memory_covers_future_file_does_not_count_in_backtest():
    """回溯測試時，`now` 之後才出現的檔不該倒過來覆蓋更早的 miss。"""
    due = MODULE.date(2026, 8, 23)
    now_date = MODULE.date(2026, 8, 26)  # 模擬的「現在」在 08-26
    memory_files = ["2026-08-30-211907-twmd-routine-audit-weekly.md"]  # 未來才寫的檔

    covered = MODULE.memory_covers("twmd-routine-audit-weekly", due, now_date, memory_files)
    assert covered is None


# ---------------------------------------------------------------------------
# --now 回溯（完整重現 dogfood 兩個歷史情境）
# ---------------------------------------------------------------------------


def test_now_backtest_reproduces_fortnight_gap_critical_and_two_warns(repo):
    """完整重現 reports/fortnight-deep-review-2026-09-05.md §1.2 的四天空窗。"""
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: twmd-maintainer-am @ 2026-08-23 09:17", "2026-08-23T09:19:00+08:00")

    write_routine_md(
        repo,
        [
            routine_row("twmd-news-lens-weekly", "0 1 * * 0"),
            routine_row("twmd-routine-audit-weekly", "0 21 * * 0"),
            routine_row("twmd-supporters-weekly", "0 1 * * 1"),
        ],
    )
    write_memory_files(
        repo,
        [
            "2026-08-23-011013-twmd-news-lens-weekly.md",  # news-lens 有補上
            # routine-audit-weekly、supporters-weekly 都沒有 —— 這是空窗裡真的漏掉的兩條
        ],
    )
    write_live_state(
        repo,
        {
            "twmd-news-lens-weekly": True,
            "twmd-routine-audit-weekly": True,
            "twmd-supporters-weekly": True,
        },
    )

    result = MODULE.build_result(now, since_days=30)

    assert result["severity"] == "critical"  # 尺一先亮
    checked = {c["task_id"]: c["status"] for c in result["rule2_weekly_schedule_miss"]["checked"]}
    assert checked == {
        "twmd-news-lens-weekly": "ok",
        "twmd-routine-audit-weekly": "warn",
        "twmd-supporters-weekly": "warn",
    }


# ---------------------------------------------------------------------------
# fail-loud：讀不到必要輸入不算綠燈
# ---------------------------------------------------------------------------


def test_fail_loud_when_routine_md_missing(tmp_path, monkeypatch):
    init_git_repo(tmp_path)
    monkeypatch.setattr(MODULE, "REPO_ROOT", tmp_path)
    commit_at(tmp_path, "🧬 [routine] memory: x", "2026-09-05T00:00:00+08:00")
    # 故意不建 docs/semiont/ROUTINE.md

    now = MODULE.parse_now("2026-09-05T12:00:00+08:00")
    with pytest.raises(SystemExit) as exc:
        MODULE.build_result(now, since_days=14)
    assert exc.value.code == 3


def test_fail_loud_when_memory_dir_missing(tmp_path, monkeypatch):
    init_git_repo(tmp_path)
    monkeypatch.setattr(MODULE, "REPO_ROOT", tmp_path)
    commit_at(tmp_path, "🧬 [routine] memory: x", "2026-09-05T00:00:00+08:00")
    write_routine_md(tmp_path, [])
    # 故意不建 docs/semiont/memory/

    now = MODULE.parse_now("2026-09-05T12:00:00+08:00")
    with pytest.raises(SystemExit) as exc:
        MODULE.build_result(now, since_days=14)
    assert exc.value.code == 3


def test_fail_loud_on_unparseable_now():
    with pytest.raises(SystemExit) as exc:
        MODULE.parse_now("not-a-date")
    assert exc.value.code == 3


# ---------------------------------------------------------------------------
# CLI smoke test（跑真正的 repo，只驗證 wiring 不崩、輸出可解析）
# ---------------------------------------------------------------------------


def test_cli_json_smoke_against_real_repo():
    r = subprocess.run(
        [sys.executable, str(MODULE_PATH), "--json"],
        cwd=REPO_ROOT_REAL,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    assert r.returncode in (0, 1, 2), r.stderr
    payload = json.loads(r.stdout)
    assert payload["severity"] in ("ok", "warn", "critical")
    assert "rule1_flywheel_commit_age" in payload
    assert "rule2_weekly_schedule_miss" in payload


# ───────── 排程器從沒聽過這條 ≠ 排程器有它但它停了（2026-10-11） ─────────


def test_rule2_routine_absent_from_live_state_is_unregistered_not_warn(repo):
    """live-state 裡**缺席**要有自己的狀態，不能跟「有、而且開著」同一條路。

    誕生 2026-10-11 twmd-maintainer-daily：`twmd-review-stock` 10-10 誕生，
    ROUTINE.md 排程表有它、三層檔案都在，而建排程那一步被核准閘門擋下留給
    哲宇，所以它在 live-state 裡不存在。原本的 skip 只問 `is False`，於是
    None 跟 True 走同一條路、讀數一模一樣，而兩者處置相反：一個要人去 app
    裡建排程，一個要去那台機器查。更糟的是它**永遠不會自己歸零**，
    routine-stall-alert 的自動關閉只在 exit 0 跑，一條註冊缺口因此會把告警
    單永久釘開（REFLEXES #38 混維度 / #85「不知道」借用了「沒事」的符號）。
    """
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(
        repo,
        [
            routine_row("twmd-routine-audit-weekly", "0 21 * * 0"),
            routine_row("twmd-review-stock", "0 22 * * 3"),
        ],
    )
    write_memory_files(repo, [])
    # routine-audit 排程器有它；review-stock 排程器從沒聽過
    write_live_state(repo, {"twmd-routine-audit-weekly": True})

    result = MODULE.build_result(now, since_days=30)
    checked = {c["task_id"]: c for c in result["rule2_weekly_schedule_miss"]["checked"]}

    assert checked["twmd-routine-audit-weekly"]["status"] == "warn"
    assert checked["twmd-routine-audit-weekly"]["registered"] is True
    assert checked["twmd-review-stock"]["status"] == "unregistered"
    assert checked["twmd-review-stock"]["registered"] is False


def test_rule2_unregistered_still_counts_as_warn(repo):
    """severity 不降——那條 routine 真的沒在跑，靜默等於把缺口藏起來。"""
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-review-stock", "0 22 * * 3")])
    write_memory_files(repo, [])
    write_live_state(repo, {})  # 可讀、但沒有這條

    result = MODULE.build_result(now, since_days=30)

    assert result["severity"] == "warn"
    report = MODULE.human_report(result)
    assert "排程器從沒聽過這條" in report
    assert "去 app 裡把排程建起來" in report
    # 2026-10-12 maintainer 補的負面斷言：上面兩條只問「這兩句在不在」，而出錯的那次
    # 它們**都在**——判讀句同時印了相反的處置，兩句並存，沒有任何斷言反對。
    # 一個人讀完會以為要去合併分岔（而本機根本沒有分岔）。
    assert "要解的是合併" not in report
    assert "救援分支上找到了" not in report


def test_rule2_unregistered_only_verdict_prescribes_registering_not_merging(repo):
    """唯一的 WARN 是沒註冊的排程時，判讀句要叫人去建排程，不是去合併分岔。

    誕生 2026-10-12 twmd-maintainer-daily：`unregistered` 2026-10-11 誕生時只進了
    severity 與明細行，判讀句的條件仍寫 `all(status != "warn")`——而 `unregistered`
    也滿足它，於是唯一的 WARN 是一條沒註冊的排程時，整段落進救援分支那一格，印出
    「要解的是合併，不是排程器」，跟兩行前自己印的處置相反。更直接的證據是救援分支
    探測**根本沒跑過**（`probe_rescue_branches` 只收 `warn`），所以那句話宣稱的
    「每一條都在救援分支上找到了 memory 檔」沒有任何一次量測支撐它。
    當天 18:18 的 live alert 已經印出這句，只差 20 小時去重窗沒到而沒貼進 #1788。
    三個桶互斥（查機器／合併／建排程），所以判讀句不能只問「還有沒有 warn」。
    """
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-review-stock", "0 22 * * 3")])
    write_memory_files(repo, [])
    write_live_state(repo, {})

    result = MODULE.build_result(now, since_days=30)
    r2 = result["rule2_weekly_schedule_miss"]
    report = MODULE.human_report(result)

    # 探測沒跑過，所以任何「在救援分支上找到」的說法都無據
    assert r2["rescue_probe"] == "not-needed"
    assert "從來沒有人把它建起來" in report
    assert "去 app 裡把排程註冊好" in report
    assert "要解的是合併" not in report
    # 也不該退回「兩種根因」那段——那段講的是查機器 vs 合併，兩者都不是這裡的處置
    assert "兩種根因" not in report
    assert result["severity"] == "warn"


def test_rule2_rescue_branch_plus_unregistered_keeps_both_prescriptions(repo, monkeypatch):
    """混在一起時，救援分支那句要留，而 🆕 那幾條要被明確排除在該解釋之外。

    救援分支的解釋（要合併）對有 fire 紀錄的那幾條成立，對沒註冊的那條不成立。
    兩種處置同時在場時，判讀句不能讓讀者把 🆕 那條也讀成「合併就會好」。
    """
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")
    write_routine_md(
        repo,
        [
            routine_row("twmd-routine-audit-weekly", "0 21 * * 0"),
            routine_row("twmd-review-stock", "0 22 * * 3"),
        ],
    )
    write_memory_files(repo, [])
    write_live_state(repo, {"twmd-routine-audit-weekly": True})
    monkeypatch.setattr(MODULE, "list_rescue_branches", lambda: ["20260912-unpushed-routine-queue"])
    monkeypatch.setattr(
        MODULE,
        "rescue_branch_memory_files",
        lambda b: ["2026-08-23-211909-twmd-routine-audit-weekly.md"],
    )

    result = MODULE.build_result(now, since_days=30)
    statuses = {
        c["task_id"]: c["status"] for c in result["rule2_weekly_schedule_miss"]["checked"]
    }
    report = MODULE.human_report(result)

    assert statuses["twmd-routine-audit-weekly"] == "warn-on-rescue-branch"
    assert statuses["twmd-review-stock"] == "unregistered"
    assert "要解的是合併" in report
    # 🆕 那條必須被講明不在這個解釋裡，否則讀者會對它做錯的處置
    assert "不在這個解釋裡" in report
    assert result["severity"] == "warn"


def test_rule2_unregistered_not_claimed_when_live_state_unreadable(repo):
    """live-state 讀不到時不准宣稱「排程器沒聽過」——那是 None 不是缺席。

    退回 ROUTINE.md ⏸️ 的情況下，我們對註冊狀態一無所知，所以照舊報 warn。
    """
    now = MODULE.parse_now("2026-08-26T12:00:00+08:00")
    commit_at(repo, "🧬 [routine] memory: keep-rule1-quiet", "2026-08-26T00:00:00+08:00")

    write_routine_md(repo, [routine_row("twmd-review-stock", "0 22 * * 3")])
    write_memory_files(repo, [])
    # 故意不寫 routine-live-state.json

    result = MODULE.build_result(now, since_days=30)
    checked = {c["task_id"]: c for c in result["rule2_weekly_schedule_miss"]["checked"]}

    assert checked["twmd-review-stock"]["status"] == "warn"
    assert checked["twmd-review-stock"]["registered"] is True
