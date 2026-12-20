"""routine_host.memory_check：宿主 ok 之後，這一輪有沒有留下進了 git 的 memory 檔。

正控制用真實歷史形狀：12-17 embeddings 有 commit 沒 memory → missing；12-18 那份寫了沒進 git → uncommitted；
handle 漂移（少 twmd- 前綴、改名前的 maintainer-am）要算 ok 但標出漂移。
"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("routine_host", ROOT / "scripts/tools/routine-host/routine_host.py")
rh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rh)

S, E = "2026-12-17T05:00:02+08:00", "2026-12-17T06:16:00+08:00"


def mc(committed=(), disk=(), task="twmd-embeddings-nightly", aliases=()):
    return rh.memory_check(task, S, E, set(committed), set(disk), aliases)


def test_missing_when_nothing_in_window():
    # 前一天的同名檔不算
    assert mc(committed={"2026-12-16-062444-twmd-embeddings-nightly.md"})["state"] == "missing"


def test_ok_when_committed_in_window():
    r = mc(committed={"2026-12-17-061600-twmd-embeddings-nightly.md"})
    assert r["state"] == "ok" and not r["handle_drift"]


def test_uncommitted_when_only_on_disk():
    assert mc(disk={"2026-12-17-061600-twmd-embeddings-nightly.md"})["state"] == "uncommitted"


def test_other_routine_does_not_count():
    assert mc(committed={"2026-12-17-061000-twmd-data-refresh-am.md"})["state"] == "missing"


def test_prefix_drift_counts_but_is_reported():
    r = mc(committed={"2026-12-17-070345-feedback-triage.md"}, task="taiwanmd-routine-twmd-feedback-triage")
    # 窗口外（07:03 > 06:16+10 分）→ 不算
    assert r["state"] == "missing"
    r = rh.memory_check("taiwanmd-routine-twmd-feedback-triage", "2026-12-14T07:00:00+08:00",
                        "2026-12-14T07:09:00+08:00", {"2026-12-14-070345-feedback-triage.md"}, set())
    assert r["state"] == "ok" and r["handle_drift"] == ["2026-12-14-070345-feedback-triage.md"]


def test_alias_from_hosts_json():
    r = rh.memory_check("twmd-maintainer-daily", "2026-12-13T08:30:00+08:00", "2026-12-13T09:26:00+08:00",
                        {"2026-12-13-083121-twmd-maintainer-am.md"}, set(), ("twmd-maintainer-am",))
    assert r["state"] == "ok"
    r = rh.memory_check("twmd-maintainer-daily", "2026-12-13T08:30:00+08:00", "2026-12-13T09:26:00+08:00",
                        {"2026-12-13-083121-twmd-maintainer-am.md"}, set(), ())
    assert r["state"] == "missing"


def test_hosts_json_declares_maintainer_alias():
    hosts = rh.load_hosts()
    assert "twmd-maintainer-am" in rh.memory_aliases("twmd-maintainer-daily", hosts)
    assert rh.expects_memory("twmd-embeddings-nightly", hosts) is True
