#!/usr/bin/env bash
# 在部署工作流取得串行鎖之後，建之前查一次 main。已開工的版本可以部署完，
# 晚進來的重跑或延遲事件不能蓋掉更新的版本。main 只多了 App 改動時仍可部署。
set -euo pipefail

deploy=false
if [[ "${GITHUB_REF:-}" == refs/heads/main ]]; then
  git fetch --quiet --filter=blob:none origin refs/heads/main
  if git merge-base --is-ancestor HEAD FETCH_HEAD; then
    newer_site_commit=$(git log --full-history -1 --format=%H HEAD..FETCH_HEAD -- . ':(exclude)apps/**')
    if [[ -z "$newer_site_commit" ]]; then deploy=true; fi
  fi
fi

if [[ "$deploy" == true ]]; then
  echo '[deploy-revision] main 沒有更新的網站版本，繼續建置'
else
  echo '[deploy-revision] 這次不是 main 上最新的網站版本，跳過建置與部署'
fi
echo "deploy=$deploy" >> "$GITHUB_OUTPUT"
