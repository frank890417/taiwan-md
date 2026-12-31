import os
import subprocess
from pathlib import Path

import pytest
import yaml


ROOT = Path(__file__).resolve().parents[1]


def git(repo, *args):
    return subprocess.check_output(["git", *args], cwd=repo, text=True).strip()


def commit(repo, name):
    file = repo / name
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(name)
    git(repo, "add", name)
    git(repo, "commit", "-qm", name)
    return git(repo, "rev-parse", "HEAD")


@pytest.fixture
def history(tmp_path):
    origin = tmp_path / "origin"
    origin.mkdir()
    git(origin, "init", "-qb", "main")
    git(origin, "config", "user.name", "CI contract test")
    git(origin, "config", "user.email", "ci@example.invalid")
    base = commit(origin, "README.md")
    commit(origin, "src/component.ts")
    commit(origin, "knowledge/People/example.md")
    runner = tmp_path / "runner"
    git(tmp_path, "clone", "-q", "--depth=2", origin.as_uri(), str(runner))
    return origin, runner, base


def run_ci(repo, script, **env):
    return subprocess.run(
        ["bash", str(ROOT / "scripts/ci" / script)], cwd=repo,
        env={**os.environ, **env}, text=True, capture_output=True,
    )


def workflow(name):
    return yaml.load((ROOT / ".github/workflows" / name).read_text(), Loader=yaml.BaseLoader)


def test_push_fetches_and_uses_the_full_range(history):
    _, runner, base = history
    assert subprocess.run(["git", "cat-file", "-e", base], cwd=runner).returncode != 0
    result = run_ci(runner, "changed-files.sh", GITHUB_EVENT_NAME="push", EVENT_BEFORE=base)
    assert result.returncode == 0, result.stderr
    assert result.stdout.splitlines() == ["knowledge/People/example.md", "src/component.ts"]


@pytest.mark.parametrize("before", ["0" * 40, "a" * 40, ""])
def test_unknown_push_range_never_reports_only_the_last_commit(history, before):
    _, runner, _ = history
    result = run_ci(runner, "changed-files.sh", GITHUB_EVENT_NAME="push", EVENT_BEFORE=before)
    assert result.returncode != 0, result.stdout
    assert not result.stdout


def test_pull_request_uses_the_first_parent(history):
    _, runner, _ = history
    result = run_ci(runner, "changed-files.sh", GITHUB_EVENT_NAME="pull_request", EVENT_BEFORE="")
    assert result.returncode == 0, result.stderr
    assert result.stdout.splitlines() == ["knowledge/People/example.md"]


@pytest.mark.parametrize("event, expected", [("push", "true"), ("pull_request", "false")])
def test_engineering_scope_runs_code_checks_if_push_range_is_unknown(history, tmp_path, event, expected):
    _, runner, _ = history
    script = runner / "scripts/ci/changed-files.sh"
    script.parent.mkdir(parents=True)
    script.write_text((ROOT / "scripts/ci/changed-files.sh").read_text())
    output = tmp_path / "scope-output"
    scope = workflow("engineering-checks.yml")["jobs"]["scope"]["steps"][-1]["run"]
    result = subprocess.run(
        ["bash", "-e", "-c", scope], cwd=runner, text=True, capture_output=True,
        env={**os.environ, "GITHUB_EVENT_NAME": event, "EVENT_BEFORE": "a" * 40,
             "GITHUB_OUTPUT": str(output)},
    )
    assert result.returncode == 0, result.stderr
    assert output.read_text() == f"code={expected}\n"


def test_older_deployment_cannot_get_past_preflight(history, tmp_path):
    origin, runner, _ = history
    args = {"GITHUB_REF": "refs/heads/main", "GITHUB_OUTPUT": str(tmp_path / "outputs")}
    commit(origin, "apps/example/README.md")
    result = run_ci(runner, "deploy-revision.sh", **args)
    assert result.returncode == 0, result.stderr
    assert Path(args["GITHUB_OUTPUT"]).read_text() == "deploy=true\n"

    commit(origin, "src/newer.ts")
    result = run_ci(runner, "deploy-revision.sh", **args)
    assert result.returncode == 0, result.stderr
    assert Path(args["GITHUB_OUTPUT"]).read_text().splitlines()[-1] == "deploy=false"
    git(runner, "checkout", "-q", "--detach", "FETCH_HEAD")
    result = run_ci(runner, "deploy-revision.sh", **args)
    assert result.returncode == 0, result.stderr
    assert Path(args["GITHUB_OUTPUT"]).read_text().splitlines()[-1] == "deploy=true"


def test_deployment_fails_closed_if_main_cannot_be_read(history, tmp_path):
    _, runner, _ = history
    git(runner, "remote", "set-url", "origin", (tmp_path / "absent").as_uri())
    output = tmp_path / "outputs"
    result = run_ci(runner, "deploy-revision.sh", GITHUB_REF="refs/heads/main", GITHUB_OUTPUT=str(output))
    assert result.returncode != 0
    assert not output.exists()


def test_deployment_preflight_controls_build_and_validation():
    deploy = workflow("deploy.yml")
    assert deploy["concurrency"]["cancel-in-progress"] == "false"
    jobs = deploy["jobs"]
    assert jobs["revision"]["steps"][-1]["run"] == "bash scripts/ci/deploy-revision.sh"
    for name in ["build", "validate"]:
        assert jobs[name]["needs"] == "revision"
        assert "needs.revision.outputs.deploy == 'true'" in jobs[name]["if"]


def test_engineering_contracts_include_article_sidebar_tests():
    steps = workflow("engineering-checks.yml")["jobs"]["contracts"]["steps"]
    commands = "\n".join(step.get("run", "") for step in steps)
    for test in ["tests/citation-score.test.mjs", "tests/cite-grade.test.mjs"]:
        assert test in commands


def test_terminology_approvals_trigger_engineering_on_pr_and_push():
    triggers = workflow("engineering-checks.yml")["on"]
    for event in ["pull_request", "push"]:
        assert "data/terminology-article-review.json" in triggers[event]["paths"]
