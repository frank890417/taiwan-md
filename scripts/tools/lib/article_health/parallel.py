"""多核心掃描：把逐檔健檢分給幾個行程同時跑，結果照輸入順序收回。

為什麼：`article-health --all` 每篇各自獨立（load_target → run_checks），卻只用
一顆核心。部署的 build job 裡它是 prebuild 關鍵路徑上最長的一段（2026-12-18
量測：儀表板那條鏈 92 秒裡它佔 68 秒，其餘 prebuild 54 秒就做完），validate job
同一趟掃描再跑一次 88 秒。CI runner 有 4 顆核心。

保證：每個檔的報告跟單行程逐檔跑的一模一樣，順序也一樣（`executor.map` 依輸入
順序回傳）。各行程自己載 config 與 plugin，不共用可變狀態。

行程數：`--jobs N` > 環境變數 `ARTICLE_HEALTH_JOBS` > 自動。自動＝檔案數不到
`MIN_FILES_FOR_PARALLEL` 就單行程（pre-commit 掃幾個檔，開行程的固定成本比掃描
本身還貴），否則取核心數、上限 `MAX_AUTO_JOBS`。設 1 就是原本的單行程路徑。
"""

from __future__ import annotations

import os
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

MIN_FILES_FOR_PARALLEL = 64
MAX_AUTO_JOBS = 8

# 每個 worker 行程各自一份（initializer 填），不跨行程共用。
_worker_state: dict = {}


def resolve_jobs(requested: int | None, n_files: int) -> int:
    """決定要開幾個行程。回傳 1 表示走單行程路徑。"""
    if requested is None:
        env = os.environ.get("ARTICLE_HEALTH_JOBS", "").strip()
        if env:
            try:
                requested = int(env)
            except ValueError:
                print(
                    f"⚠️  ARTICLE_HEALTH_JOBS={env!r} 不是整數，改用自動行程數",
                    file=sys.stderr,
                )
    if requested is not None:
        return max(1, min(requested, max(1, n_files)))
    if n_files < MIN_FILES_FOR_PARALLEL:
        return 1
    return max(1, min(os.cpu_count() or 1, MAX_AUTO_JOBS))


def _init_worker(config_path, profile_name, check_name) -> None:
    from . import load_config

    _worker_state["config"] = load_config(config_path)
    _worker_state["profile_name"] = profile_name
    _worker_state["check_name"] = check_name


def _check_one(path_str: str):
    from . import load_target, run_checks

    return run_checks(
        load_target(Path(path_str)),
        _worker_state["config"],
        profile_name=_worker_state["profile_name"],
        check_name=_worker_state["check_name"],
    )


def run_parallel(files, config_path, profile_name, check_name, jobs: int) -> list:
    """多行程掃 `files`（都必須存在），回傳跟輸入同順序的 HealthReport 清單。"""
    paths = [str(f) for f in files]
    # 一次交一小批給 worker，省行程間來回；批太大會讓最後幾批分配不均。
    chunksize = max(1, min(32, len(paths) // (jobs * 8) or 1))
    with ProcessPoolExecutor(
        max_workers=jobs,
        initializer=_init_worker,
        initargs=(config_path, profile_name, check_name),
    ) as pool:
        return list(pool.map(_check_one, paths, chunksize=chunksize))
