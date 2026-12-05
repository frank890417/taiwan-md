"""2026-12-06 self-evolve：推送迴圈的 🔴 要有收件人（MEMORY §神經迴路 vc=4）。

11-03／11-07／11-29 帳本擋路、11-27 MEMORY.md 衝突，四次都是 push-every 每兩分鐘印
「需要人看」，而三重巡檢量存活與生產，做好但沒離開這台機器不讓任何一項亮燈。
"""
import importlib.util
from pathlib import Path

LS = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync"


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, LS / file)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


PE = load("babel_push_every_d", "babel-push-every.py")
BP = load("babel_pulse_d", "babel-pulse.py")

OVERWRITE = ("error: Your local changes to the following files would be overwritten by merge:\n"
             "\tdata/compute/claude-usage-ledger.jsonl\n\tdocs/semiont/MEMORY.md\nAborting\n")
CONFLICT = "Auto-merging docs/semiont/MEMORY.md\nCONFLICT (content): Merge conflict in docs/semiont/MEMORY.md\n"


def test_merge_blockers_reads_both_shapes():
    assert PE.merge_blockers(OVERWRITE) == ["data/compute/claude-usage-ledger.jsonl", "docs/semiont/MEMORY.md"]
    assert PE.merge_blockers(CONFLICT) == ["docs/semiont/MEMORY.md"]
    assert PE.merge_blockers("Already up to date.\n") == []


def test_quiet_delivery_prints_nothing():
    assert BP.delivery_lines({"alert": False, "ahead": 3, "oldest_unpushed_h": 1.0}) == []


def test_alert_names_the_blocking_file_and_diff():
    d = {"alert": True, "ahead": 12, "oldest_unpushed_h": 14.2, "stage": "merge", "blocked_streak": 420,
         "last_push_ok_at": "2026-11-29T01:00:00+08:00",
         "blockers": [{"path": "data/compute/claude-usage-ledger.jsonl", "worktree_dirty": True,
                       "added": 1, "removed": 0, "diff_head": ['+{"at": "2026-11-29T02:10"}'],
                       "origin_last": "abc123 2026-11-29 heartbeat"}]}
    text = "\n".join(BP.delivery_lines(d))
    assert "🔴" in text and "claude-usage-ledger.jsonl" in text and "+1/-0" in text
    assert "2026-11-29T02:10" in text


def test_alert_without_state_points_at_liveness():
    text = "\n".join(BP.delivery_lines({"alert": True, "ahead": 5, "oldest_unpushed_h": 7.0}))
    assert "pgrep -f babel-push-every" in text
