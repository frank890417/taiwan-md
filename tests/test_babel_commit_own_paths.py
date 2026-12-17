"""批次 commit 只帶本批自己的路徑，不收走別的寫手 stage 在共用索引上的檔。

2026-12-17 維護班在主工作樹打撈 41 篇孤兒譯文，stage 好、pre-commit 還在跑，dispatcher
拿到鎖後 `git commit -m`（不帶路徑）把那 41 篇連同自己 6 篇一起收成「ko 批次 6 篇」（`242ad5d40f`）。
LESSONS pathless-commit-sweeps-the-shared-index。
"""
import importlib.util
import subprocess
import sys
from pathlib import Path

LANG_SYNC_DIR = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync"
sys.path.insert(0, str(LANG_SYNC_DIR))
SPEC = importlib.util.spec_from_file_location("babel_dispatch_own", LANG_SYNC_DIR / "babel-dispatch.py")
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
sys.modules["babel_dispatch_own"] = MODULE
SPEC.loader.exec_module(MODULE)


def _git(repo, *args):
    return subprocess.run(["git", *args], cwd=repo, capture_output=True, text=True, check=True).stdout


def _repo(tmp_path):
    _git(tmp_path, "init", "-q")
    _git(tmp_path, "config", "user.email", "t@example.com")
    _git(tmp_path, "config", "user.name", "t")
    (tmp_path / "knowledge" / "ko" / "People").mkdir(parents=True)
    (tmp_path / "knowledge" / "en" / "History").mkdir(parents=True)
    (tmp_path / "README").write_text("x")
    _git(tmp_path, "add", "README")
    _git(tmp_path, "commit", "-qm", "init")
    return tmp_path


def test_foreign_staged_file_is_not_in_own_paths(tmp_path, monkeypatch):
    repo = _repo(tmp_path)
    monkeypatch.setattr(MODULE, "REPO", repo)
    mine = "knowledge/ko/People/a.md"
    foreign = "knowledge/en/History/salvaged.md"
    (repo / mine).write_text("mine")
    (repo / foreign).write_text("someone else's")
    _git(repo, "add", mine, foreign)
    own = MODULE._own_staged([mine])
    assert own == [mine]                       # 正控制：自己的在
    assert foreign not in own                  # 別人 stage 的不在


def test_path_without_knowledge_prefix_still_matches(tmp_path, monkeypatch):
    repo = _repo(tmp_path)
    monkeypatch.setattr(MODULE, "REPO", repo)
    (repo / "knowledge/ko/People/a.md").write_text("mine")
    _git(repo, "add", "knowledge/ko/People/a.md")
    assert MODULE._own_staged(["ko/People/a.md"]) == ["knowledge/ko/People/a.md"]


def test_nothing_of_mine_staged_returns_empty(tmp_path, monkeypatch):
    repo = _repo(tmp_path)
    monkeypatch.setattr(MODULE, "REPO", repo)
    (repo / "knowledge/en/History/salvaged.md").write_text("x")
    _git(repo, "add", "knowledge/en/History/salvaged.md")
    assert MODULE._own_staged(["knowledge/ko/People/a.md"]) == []
