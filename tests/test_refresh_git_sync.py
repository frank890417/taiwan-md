"""refresh-data.sh Step 1 的三條 git 同步路徑（2026-12-19 immune，甦醒審核 D8 第 1 條）。

預設不能 stash：stash 堆疊與工作樹是多個 session 共用的，會收走別人寫到一半的檔案。
測試用暫時的 bare origin + clone，直接呼叫 scripts/tools/lib/refresh-git-sync.sh。
"""
import subprocess
from pathlib import Path

import pytest

LIB = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lib" / "refresh-git-sync.sh"
ENV = {"GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t", "GIT_COMMITTER_NAME": "t",
       "GIT_COMMITTER_EMAIL": "t@t", "HOME": "/nonexistent", "PATH": "/usr/bin:/bin:/usr/local/bin:/opt/homebrew/bin"}


def git(cwd, *args):
    return subprocess.run(["git", *args], cwd=cwd, env=ENV, capture_output=True, text=True, check=True).stdout


def sync(cwd, mode):
    cmd = f'source "{LIB}"; refresh_git_sync {mode}'
    return subprocess.run(["bash", "-c", cmd], cwd=cwd, env=ENV, capture_output=True, text=True)


@pytest.fixture
def repos(tmp_path):
    origin = tmp_path / "origin.git"
    git(tmp_path, "init", "-q", "--bare", "-b", "main", str(origin))
    work = tmp_path / "work"
    git(tmp_path, "clone", "-q", str(origin), str(work))
    (work / "a.txt").write_text("a\n")
    (work / "b.txt").write_text("b\n")
    git(work, "add", "a.txt", "b.txt")
    git(work, "commit", "-qm", "init")
    git(work, "push", "-q", "origin", "HEAD:main")
    other = tmp_path / "other"
    git(tmp_path, "clone", "-q", str(origin), str(other))

    def push_upstream(name, text):
        (other / name).write_text(text)
        git(other, "add", name)
        git(other, "commit", "-qm", f"upstream {name}")
        git(other, "push", "-q", "origin", "HEAD:main")

    return work, push_upstream


def stash_count(work):
    return len(git(work, "stash", "list").strip().splitlines())


def test_default_in_sync_leaves_worktree_alone(repos):
    work, _ = repos
    (work / "mine.txt").write_text("别人寫到一半\n")  # untracked
    r = sync(work, "default")
    assert r.returncode == 0, r.stdout + r.stderr
    assert "Git sync 路徑：預設（不 stash）" in r.stdout
    assert (work / "mine.txt").exists() and stash_count(work) == 0


def test_default_behind_and_clean_fast_forwards(repos):
    work, push = repos
    push("a.txt", "a2\n")
    r = sync(work, "default")
    assert r.returncode == 0, r.stdout + r.stderr
    assert "git pull --ff-only" in r.stdout
    assert (work / "a.txt").read_text() == "a2\n"


def test_default_behind_dirty_without_overlap_never_stashes(repos):
    work, push = repos
    push("a.txt", "a2\n")
    (work / "b.txt").write_text("別人進行中的改動\n")
    (work / "untracked.txt").write_text("x\n")
    r = sync(work, "default")
    assert r.returncode == 0, r.stdout + r.stderr
    assert "merge --ff-only" in r.stdout
    assert (work / "a.txt").read_text() == "a2\n"
    assert (work / "b.txt").read_text() == "別人進行中的改動\n"
    assert (work / "untracked.txt").exists()
    assert stash_count(work) == 0


def test_default_behind_dirty_with_overlap_refuses_and_touches_nothing(repos):
    work, push = repos
    push("a.txt", "a2\n")
    (work / "a.txt").write_text("我自己改的 a\n")
    r = sync(work, "default")
    assert r.returncode == 2
    assert "--sync" in r.stdout  # 提示怎麼明講
    assert (work / "a.txt").read_text() == "我自己改的 a\n"
    assert stash_count(work) == 0


def test_no_sync_refuses_when_behind_even_if_clean(repos):
    work, push = repos
    push("a.txt", "a2\n")
    r = sync(work, "no-sync")
    assert r.returncode == 2 and "--no-sync" in r.stdout
    assert (work / "a.txt").read_text() == "a\n"


def test_no_sync_passes_when_in_sync_and_keeps_dirty_files(repos):
    work, _ = repos
    (work / "b.txt").write_text("keep\n")
    r = sync(work, "no-sync")
    assert r.returncode == 0
    assert "Git sync 路徑：--no-sync" in r.stdout
    assert (work / "b.txt").read_text() == "keep\n" and stash_count(work) == 0


def test_explicit_sync_still_does_stash_pull_pop(repos):
    work, push = repos
    push("a.txt", "a2\n")
    (work / "b.txt").write_text("本地改動\n")
    r = sync(work, "sync")
    assert r.returncode == 0, r.stdout + r.stderr
    assert "Git sync 路徑：--sync" in r.stdout and "stashed local changes" in r.stdout
    assert (work / "a.txt").read_text() == "a2\n"
    assert (work / "b.txt").read_text() == "本地改動\n"
    assert stash_count(work) == 0  # pop 乾淨


def test_script_flag_parsing_and_lib_are_wired():
    script = (LIB.parents[1] / "refresh-data.sh").read_text()
    assert "--sync)" in script and "--no-sync)" in script
    assert "refresh_git_sync \"$SYNC_MODE\"" in script
    assert "git stash push" not in script  # stash 只准住在 lib 的 --sync 分支


def test_default_clean_with_unpushed_local_commit_rebases(repos):
    """排程主機上別條 routine 剛 commit 還沒 push：ff 不成立，工作樹乾淨時改 rebase，不能卡住整班。"""
    work, push = repos
    (work / "local.txt").write_text("本機還沒推的 commit\n")
    git(work, "add", "local.txt")
    git(work, "commit", "-qm", "local only")
    push("a.txt", "a2\n")
    r = sync(work, "default")
    assert r.returncode == 0, r.stdout + r.stderr
    assert "git pull --rebase" in r.stdout
    assert (work / "a.txt").read_text() == "a2\n" and (work / "local.txt").exists()
    assert stash_count(work) == 0
