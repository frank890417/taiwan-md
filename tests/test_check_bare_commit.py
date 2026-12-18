"""pre-commit 的「不帶路徑的 commit」檢查（2026-12-19 immune，甦醒審核 D8 第 2 條）。

用一個假寫手程序（sleep 7381）加 TWMD_WRITER_PATTERN 代替真的 babel，
並在暫時的 git repo 裡用真的 `git commit` 驗證 hook 讀得到的 GIT_INDEX_FILE 形狀。
"""
import os
import subprocess
import time
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lib" / "check-bare-commit.sh"
PATTERN = "sleep 7381"


def run(cmd, cwd, env_extra=None, check=True):
    env = {**os.environ, "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t",
           "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t"}
    env.pop("GIT_INDEX_FILE", None)
    env.update(env_extra or {})
    r = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)
    r.out = r.stdout + r.stderr  # git 把 hook 的輸出轉到 stderr
    if check and r.returncode != 0:
        raise AssertionError(f"{cmd} -> {r.returncode}\n{r.stdout}\n{r.stderr}")
    return r


@pytest.fixture
def writer():
    proc = subprocess.Popen(["sleep", "7381"])
    time.sleep(0.2)
    yield proc
    proc.kill()
    proc.wait()


@pytest.fixture
def repo(tmp_path):
    r = tmp_path / "repo"
    r.mkdir()
    run(["git", "init", "-q", "-b", "main"], r)
    (r / "seed.txt").write_text("s\n")
    run(["git", "add", "seed.txt"], r)
    run(["git", "commit", "-qm", "seed"], r)
    hook = r / ".git" / "hooks" / "pre-commit"
    hook.write_text(f'#!/bin/sh\nbash "{SCRIPT}" || exit 1\n')
    hook.chmod(0o755)
    return r


def env(tmp_path, **extra):
    base = {"TWMD_WRITER_PATTERN": PATTERN, "TWMD_GIT_LOCK": str(tmp_path / "no-such.lock")}
    base.update(extra)
    return base


def stage_mixed(repo):
    """別人 stage 的譯文＋我自己的文件"""
    (repo / "knowledge" / "ja").mkdir(parents=True)
    (repo / "knowledge" / "ja" / "other.md").write_text("x\n")
    (repo / "mine.md").write_text("m\n")
    run(["git", "add", "knowledge/ja/other.md", "mine.md"], repo)


def committed_files(repo):
    return run(["git", "show", "--name-only", "--format=", "HEAD"], repo).stdout.split()


def test_bare_commit_with_mixed_staged_and_writer_is_blocked(repo, writer, tmp_path):
    stage_mixed(repo)
    r = run(["git", "commit", "-qm", "bare"], repo, env(tmp_path), check=False)
    assert r.returncode != 0
    assert "不帶路徑的 commit 擋下" in r.out
    assert "git commit" in r.out and "--" in r.out
    assert run(["git", "log", "--oneline"], repo).stdout.count("\n") == 1  # 沒進歷史


def test_pathspec_commit_passes_and_takes_only_named_file(repo, writer, tmp_path):
    stage_mixed(repo)
    run(["git", "commit", "-qm", "mine", "--", "mine.md"], repo, env(tmp_path))
    assert committed_files(repo) == ["mine.md"]
    # 別人 staged 的譯文還在 index 裡，沒被收走
    assert "knowledge/ja/other.md" in run(["git", "diff", "--cached", "--name-only"], repo).stdout


def test_commit_only_flag_also_passes(repo, writer, tmp_path):
    stage_mixed(repo)
    run(["git", "commit", "-qm", "mine", "-o", "mine.md"], repo, env(tmp_path))
    assert committed_files(repo) == ["mine.md"]


def test_commit_dash_a_is_treated_as_bare(repo, writer, tmp_path):
    stage_mixed(repo)
    (repo / "seed.txt").write_text("changed\n")
    r = run(["git", "commit", "-aqm", "all"], repo, env(tmp_path), check=False)
    assert r.returncode != 0 and "不帶路徑的 commit 擋下" in r.out


def test_holding_the_shared_lock_lets_bare_commit_through(repo, writer, tmp_path):
    stage_mixed(repo)
    lock = tmp_path / "git.lock"
    lock.mkdir()
    run(["git", "commit", "-qm", "locked"], repo, env(tmp_path, TWMD_GIT_LOCK=str(lock)))


def test_no_writer_means_normal_commit_is_never_blocked(repo, tmp_path):
    stage_mixed(repo)
    run(["git", "commit", "-qm", "solo"], repo, env(tmp_path))  # 沒啟動假寫手


def test_staged_only_non_babel_files_warns_but_passes(repo, writer, tmp_path):
    (repo / "a.md").write_text("a\n")
    (repo / "b.md").write_text("b\n")
    run(["git", "add", "a.md", "b.md"], repo)
    r = run(["git", "commit", "-qm", "docs"], repo, env(tmp_path))
    assert "沒帶路徑" in r.out


def test_staged_only_babel_files_passes_quietly(repo, writer, tmp_path):
    (repo / "knowledge" / "ko").mkdir(parents=True)
    (repo / "knowledge" / "ko" / "x.md").write_text("x\n")
    run(["git", "add", "knowledge/ko/x.md"], repo)
    r = run(["git", "commit", "-qm", "ko batch"], repo, env(tmp_path))
    assert "擋下" not in r.out


def test_explicit_escape_hatch(repo, writer, tmp_path):
    stage_mixed(repo)
    r = run(["git", "commit", "-qm", "ok"], repo, env(tmp_path, TWMD_BARE_COMMIT_OK="1"))
    assert "TWMD_BARE_COMMIT_OK=1" in r.out


def test_merge_commit_is_exempt(repo, writer, tmp_path):
    run(["git", "checkout", "-qb", "side"], repo)
    (repo / "side.txt").write_text("s\n")
    run(["git", "add", "side.txt"], repo)
    run(["git", "commit", "-qm", "side", "--no-verify"], repo)
    run(["git", "checkout", "-q", "main"], repo)
    (repo / "main.txt").write_text("m\n")
    run(["git", "add", "main.txt"], repo)
    run(["git", "commit", "-qm", "main", "--no-verify"], repo)
    (repo / "knowledge" / "ja").mkdir(parents=True)
    (repo / "knowledge" / "ja" / "x.md").write_text("x\n")
    run(["git", "merge", "--no-commit", "--no-ff", "side"], repo, env(tmp_path))
    run(["git", "add", "knowledge/ja/x.md"], repo)  # merge 中 index 混了譯文與其他檔
    run(["git", "commit", "-qm", "merge"], repo, env(tmp_path))


def test_own_command_line_is_not_mistaken_for_a_writer(repo, tmp_path):
    """git commit -m "…babel-handoff…" 的指令列含 pattern，但它是自己的祖先，不算寫手"""
    stage_mixed(repo)
    r = subprocess.run(
        ["sh", "-c", f'git commit -qm "x # {PATTERN}"'], cwd=repo,
        env={**os.environ, **env(tmp_path), "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t",
             "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t"},
        capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr


def test_husky_pre_commit_is_wired_before_lint_staged():
    hook = (SCRIPT.parents[3] / ".husky" / "pre-commit").read_text()
    assert "check-bare-commit.sh" in hook
    assert hook.index("check-bare-commit.sh") < hook.index("bunx lint-staged")
