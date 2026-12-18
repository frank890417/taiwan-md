"""多核心掃描的契約：行程數怎麼決定，以及多行程的報告跟單行程一模一樣。"""

import os
from pathlib import Path

import pytest

from lib.article_health import load_config, load_target, run_checks
from lib.article_health import parallel

_REPO_ROOT = Path(__file__).resolve().parents[2]


def test_few_files_stay_single_process(monkeypatch):
    monkeypatch.delenv("ARTICLE_HEALTH_JOBS", raising=False)
    assert parallel.resolve_jobs(None, 3) == 1
    assert parallel.resolve_jobs(None, parallel.MIN_FILES_FOR_PARALLEL - 1) == 1


def test_auto_jobs_capped(monkeypatch):
    monkeypatch.delenv("ARTICLE_HEALTH_JOBS", raising=False)
    monkeypatch.setattr(os, "cpu_count", lambda: 64)
    assert parallel.resolve_jobs(None, 5000) == parallel.MAX_AUTO_JOBS
    monkeypatch.setattr(os, "cpu_count", lambda: None)
    assert parallel.resolve_jobs(None, 5000) == 1


def test_explicit_and_env_jobs(monkeypatch):
    monkeypatch.setenv("ARTICLE_HEALTH_JOBS", "3")
    assert parallel.resolve_jobs(None, 5000) == 3
    assert parallel.resolve_jobs(2, 5000) == 2  # 旗標贏過環境變數
    assert parallel.resolve_jobs(8, 2) == 2  # 不開比檔案還多的行程
    assert parallel.resolve_jobs(0, 5000) == 1
    monkeypatch.setenv("ARTICLE_HEALTH_JOBS", "abc")
    monkeypatch.setattr(os, "cpu_count", lambda: 4)
    assert parallel.resolve_jobs(None, 5000) == 4  # 壞值退回自動


@pytest.mark.parametrize("profile", ["ci-deploy", "dashboard"])
def test_parallel_reports_match_sequential(monkeypatch, profile):
    monkeypatch.chdir(_REPO_ROOT)
    files = sorted(Path("knowledge/Music").glob("*.md"))[:24]
    files = [f for f in files if not f.name.startswith("_")]
    if len(files) < 4:
        pytest.skip("knowledge/Music 沒有足夠的文章可比對")

    config = load_config(None)
    sequential = [
        run_checks(load_target(f), config, profile_name=profile).as_dict() for f in files
    ]
    got = [r.as_dict() for r in parallel.run_parallel(files, None, profile, None, 3)]
    assert got == sequential
