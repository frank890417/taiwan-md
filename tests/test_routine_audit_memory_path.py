"""routine-audit：從 memory 檔名認 routine，以及 routine×日 commit 對 memory 的缺口格。"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("routine_audit", ROOT / "scripts/tools/routine-audit.py")
ra = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ra)


def test_handle_from_memory_path():
    assert ra.memory_handle_from_paths(["docs/semiont/memory/2026-12-19-061000-twmd-data-refresh-am.md"]) == "twmd-data-refresh-am"
    # 少前綴、改名前的維護班都併回正名（REFLEXES #86）
    assert ra.memory_handle_from_paths(["docs/semiont/memory/2026-12-14-070345-feedback-triage.md"]) == "twmd-feedback-triage"
    assert ra.memory_handle_from_paths(["docs/semiont/memory/2026-12-13-083121-twmd-maintainer-am.md"]) == "twmd-maintainer-daily"


def test_manual_codenames_and_other_paths_ignored():
    assert ra.memory_handle_from_paths(["docs/semiont/memory/2026-12-19-111514-deploy-speed.md"]) is None
    assert ra.memory_handle_from_paths(["docs/semiont/MEMORY.md", "knowledge/People/林爽文.md"]) is None


def test_plain_language_title_still_counted_as_manual():
    # 標題沒有 routine 名 → classify_commit 判手動；collect_commits 才用路徑改判
    assert ra.classify_commit("🧬 [semiont] data: 每日資料刷新，文章 1,453 篇")["category"] == "semiont"


def test_commit_vs_memory_flags_gap():
    commits = [
        {"category": "routine", "routine": "twmd-embeddings-nightly", "date": "2026-12-17 06:10:00 +0800"},
        {"category": "routine", "routine": "twmd-embeddings-nightly", "date": "2026-12-18 06:15:00 +0800"},
        {"category": "routine", "routine": "babel-dispatcher", "date": "2026-12-18 01:00:00 +0800"},
    ]
    mem = [{"name": "2026-12-18-061600-twmd-embeddings-nightly.md"}]
    rows = {(r["routine"], r["day"]): r for r in ra.commit_vs_memory(commits, mem)}
    assert rows[("twmd-embeddings-nightly", "2026-12-17")]["flag"] == "no-memory"
    assert rows[("twmd-embeddings-nightly", "2026-12-18")]["flag"] == ""
    assert not any(r == "babel-dispatcher" for r, _ in rows)


def test_commit_side_uses_same_canonical_name():
    # 標題 pattern 把維護班歸 twmd-maintainer-am，memory 檔名正名成 maintainer-daily → 不該報缺口
    commits = [{"category": "routine", "routine": "twmd-maintainer-am", "date": "2026-12-19 09:15:00 +0800"}]
    mem = [{"name": "2026-12-19-090437-twmd-maintainer-daily.md"}]
    assert [r["flag"] for r in ra.commit_vs_memory(commits, mem)] == [""]
