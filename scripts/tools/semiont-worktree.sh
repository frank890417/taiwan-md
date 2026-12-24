#!/usr/bin/env bash
# semiont-worktree.sh — 多 session 平行時的 worktree 管理
#
# 設計：2026-04-20 δ reports/worktree-multi-session-plan-2026-04-20.md
# 觸發：REFLEXES #9 v2 — 多 session 平行 / REWRITE-PIPELINE Stage 2 / bulk agent Write
#
# Usage:
#   scripts/tools/semiont-worktree.sh new <letter> [--from <ref>]   # 開新 worktree（symlink node_modules）
#                                                                    # --from 預設 origin/main（2026-12-06 起）；要帶本地 main 的未推 commit 才明寫 --from main
#   scripts/tools/semiont-worktree.sh list            # 目前 worktree 清單
#   scripts/tools/semiont-worktree.sh ship            # 在 worktree 內跑：push + 自毀
#   scripts/tools/semiont-worktree.sh prune           # 清 > 24h 無動靜的 worktree

set -euo pipefail

CMD="${1:-help}"
ROOT="$(git rev-parse --show-toplevel)"
WORKTREES_DIR="${ROOT}/.worktrees"

case "$CMD" in
  new)
    LETTER="${2:?Usage: semiont-worktree new <session-letter> [--from <ref>]}"
    shift 2 || true
    # 預設 origin/main（2026-12-06 self-evolve，REFLEXES #67 子規則「工作樹本身可以是過期快照」）：
    # 主工作樹上有 babel 產線持續 commit、push-every 數到門檻才推，本地 main 經常領先 origin
    # 十幾個別人的 commit。舊預設 main 只印一行警告，ship 時 rebase 照樣把它們一起推上去，
    # 同一批 commit 在兩邊變兩個 hash（11-29 七篇卡 3.7 小時就是這樣來的）。12-05 maintainer、
    # 12-06 distill 兩班把它寫成交接，指名本席位。隔離的本意是只帶自己的東西出去。
    FROM_REF="origin/main"
    while [ "$#" -gt 0 ]; do
      case "$1" in
        --from)
          FROM_REF="${2:?Usage: --from <ref>}"
          shift 2
          ;;
        *)
          echo "❌ 未知參數: $1"
          exit 1
          ;;
      esac
    done

    DATE="$(date +%Y%m%d)"
    PATH_NEW="${WORKTREES_DIR}/${DATE}-${LETTER}"

    if [ -e "${PATH_NEW}" ]; then
      echo "❌ worktree 已存在: ${PATH_NEW}"
      exit 1
    fi

    mkdir -p "${WORKTREES_DIR}"

    # --from origin/main 時先 fetch，確保 ref 是最新；離線時退回本地 main 並明說
    if [ "${FROM_REF}" = "origin/main" ]; then
      if ! git fetch -q origin main; then
        echo "⚠️  fetch origin 失敗（離線？），改從本地 main 開；ship 前記得看它會帶哪些 commit 上去"
        FROM_REF="main"
      fi
    fi

    # detached HEAD，避免 main branch already checked out 衝突
    # ship 時用 `git push origin HEAD:main` 推回
    git worktree add --detach "${PATH_NEW}" "${FROM_REF}"

    # 核心優化：symlink 共享大型/敏感檔案
    [ -d "${ROOT}/node_modules" ] && ln -sf "${ROOT}/node_modules" "${PATH_NEW}/node_modules"
    [ -f "${ROOT}/.env" ] && ln -sf "${ROOT}/.env" "${PATH_NEW}/.env"
    # credentials 目錄也要共享（REFLEXES #2 鐵律：credentials 只能一個地方）
    [ -d "${ROOT}/.credentials" ] && ln -sf "${ROOT}/.credentials" "${PATH_NEW}/.credentials"
    # git hooks：core.hooksPath 是相對路徑 `.husky/_`，而 `.husky/_` 是 husky 在 npm install 時生成、
    # 自帶 .gitignore('*') 的目錄，新 worktree 裡沒有它 → git 找不到任何 hook，pre-commit／pre-push
    # 全部靜默不跑，worktree 的 commit 與 ship 等於繞過所有閘門（2026-09-27 渦流第十七輪用 GIT_TRACE 實測）。
    # 複製一份包裝腳本：它照 git 呼叫的路徑找 `.husky/<hook>`，跑的是本 worktree 自己那份 hook；
    # 內含的 .gitignore 讓它不會被 `git add -A` 帶進 commit（symlink 會被當成未追蹤檔，不用）。
    [ -d "${ROOT}/.husky/_" ] && cp -R "${ROOT}/.husky/_" "${PATH_NEW}/.husky/_"

    BASE_SHA="$(git -C "${PATH_NEW}" rev-parse --short HEAD)"
    echo "base: ${FROM_REF} @ ${BASE_SHA}"

    # 本地 main 領先 origin/main 時警告（不阻擋）：ship 會把未推的 commit 一起帶上去
    if [ "${FROM_REF}" = "main" ]; then
      AHEAD_COUNT="$(git rev-list --count origin/main..main 2>/dev/null || echo 0)"
      if [ "${AHEAD_COUNT}" -gt 0 ]; then
        echo "⚠️  本地 main 領先 origin ${AHEAD_COUNT} 個 commit，ship 會一起推上去；若不想，用 --from origin/main 重開"
      fi
    fi

    echo "🌳 Worktree ready: ${PATH_NEW}"
    echo "   cd ${PATH_NEW}"
    echo ""
    echo "提醒："
    echo "  1. 本 worktree checkout 在 main（共享 branch），直接 commit 直推"
    echo "  2. ship 時用：bash scripts/tools/semiont-worktree.sh ship"
    echo "  3. ARTICLE-INBOX 等 shared file 跨 worktree 會有 rebase 需要（正常協作語意）"
    echo "  4. 本 worktree 預設從 origin/main 開；要帶本地 main 的未推 commit 才用 --from main"
    ;;

  list)
    git worktree list
    ;;

  ship)
    CURRENT="$(git rev-parse --show-toplevel)"
    if [[ "${CURRENT}" == "${ROOT}" ]] && [[ ! "${CURRENT}" =~ \.worktrees/ ]]; then
      echo "❌ 這看起來是主 repo 不是 worktree: ${CURRENT}"
      echo "   ship 只在 worktree 內執行"
      exit 1
    fi
    # 假設使用者已 commit（detached HEAD 也 OK）
    # 先 fetch + rebase 到 origin/main tip，再推 HEAD:main
    git fetch origin main
    git rebase origin/main
    # 推之前把要推的 commit 全列出來：worktree 若是從本地 main 開的，這裡會看到別人的 commit
    SHIP_COUNT="$(git rev-list --count origin/main..HEAD)"
    echo "📤 即將推上 origin/main 的 commit：${SHIP_COUNT} 個"
    # 用 -20 不接 head：超過 20 個時 head 先關管線，pipefail 會讓腳本停在推送之前
    git log -20 --format='   %h %an  %s' origin/main..HEAD
    git push origin HEAD:main
    cd "${ROOT}"
    git worktree remove "${CURRENT}" --force
    echo "✅ worktree 已收官 + 自毀: ${CURRENT}"
    ;;

  prune)
    if [ ! -d "${WORKTREES_DIR}" ]; then
      echo "無 .worktrees/ 目錄，無需 prune"
      exit 0
    fi
    # mtime > 1 day 的 worktree 自動清掉
    find "${WORKTREES_DIR}" -maxdepth 1 -mindepth 1 -type d -mtime +1 2>/dev/null | while read -r d; do
      echo "🗑️  removing stale worktree: ${d}"
      git worktree remove "${d}" --force 2>/dev/null || rm -rf "${d}"
    done
    git worktree prune
    echo "✅ prune 完成"
    ;;

  help|*)
    cat <<EOF
semiont-worktree.sh — 多 session 平行 worktree 管理

Usage:
  $0 new <letter> [--from <ref>]   # 開新 worktree（.worktrees/YYYYMMDD-<letter>/）
                    # 自動 symlink node_modules / .env / .credentials，複製 husky 包裝腳本（hooks 才會跑）
                    # --from 預設 origin/main；要帶本地 main 的未推 commit 才明寫 --from main
  $0 list            # 列出現有 worktree
  $0 ship            # 在 worktree 內：pull rebase + push + 自毀
  $0 prune           # 清掉 > 24h 未動的 worktree

觸發條件（REFLEXES #9 v2）：
  - 多 session 平行：ls docs/semiont/memory/\$(date +%Y-%m-%d)*.md ≥ 1
  - REWRITE-PIPELINE Stage 2（長任務 + 產 untracked 新檔）
  - general-purpose agent 做 bulk Write

設計文件：
  reports/worktree-multi-session-plan-2026-04-20.md
EOF
    ;;
esac
