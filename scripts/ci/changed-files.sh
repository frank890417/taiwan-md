#!/usr/bin/env bash
# 列出這次 CI 事件改到的檔，一行一個（中文路徑不轉義、改名拆成刪＋增兩行）。
#
# 給 engineering-checks.yml 的 scope 與 citation 兩個 job 用，checkout 要 fetch-depth: 2。
#   pull_request：GitHub 檢出的是合併 commit，第一個 parent 就是目標分支，
#                 HEAD^1..HEAD 正好是這個 PR 的改動。
#   push：        EVENT_BEFORE..HEAD；起點不明時回非零，讓 scope 執行完整工程檢查。
# 只比樹、不讀檔案內容（--no-renames），所以 filter: blob:none 的檢出也跑得動。
# 列不出來時 exit 非 0，呼叫端要當成「不知道改了什麼」處理，不可當成「沒改東西」。
set -euo pipefail

base="HEAD^1"
if [ "${GITHUB_EVENT_NAME:-}" = push ]; then
  before="${EVENT_BEFORE:-}"
  if [ -z "${before//0/}" ]; then
    echo 'changed-files: push 沒有可比較的起點' >&2
    exit 1
  fi
  if git cat-file -e "${before}^{commit}" 2>/dev/null \
    || { git fetch --quiet --depth=1 --filter=blob:none origin "$before" 2>/dev/null \
      && git cat-file -e "${before}^{commit}" 2>/dev/null; }; then
    base="$before"
  else
    echo "changed-files: 抓不到 push 前的 commit ${before}" >&2
    exit 1
  fi
fi

git -c core.quotepath=off diff --name-only --no-renames "$base" HEAD
