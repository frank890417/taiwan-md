#!/usr/bin/env bash
# refresh-git-sync.sh — refresh-data.sh Step 1（Git sync）的三條路徑
#
# 為什麼獨立成檔（2026-12-19 immune，甦醒審核 D8 第 1 條）：
#   原本預設路徑是「工作樹髒就 git stash push --include-untracked，pull，再 stash pop」。
#   stash 堆疊與工作樹是所有 session 共用的，會把別人寫到一半的檔案收走。
#   10-03／10-08／10-09／10-10 四班手拼 runner 跳過這一步，10-10 收成 --no-sync，
#   11-22 加了「偵測到 babel 寫手就自動走 --no-sync」。但偵測只認 pgrep 那一組
#   pattern，別的 Claude session 或哲宇自己在主樹的未 commit 改動（10-08 到 10-22
#   一直掛著的〈沈伯洋〉兩檔）它看不見，那時預設仍會 stash 它們。
#   所以預設翻過來：會動 stash 的路徑必須明講 --sync 才走。
#
# 三條路徑（印出來的第一行一定標明走哪條）：
#   預設（沒給旗標）：從不 stash。
#       已同步              → 不動工作樹
#       落後、工作樹乾淨    → git pull --ff-only；本機有未推的 commit 就改 pull --rebase（不涉及 stash）
#       落後、工作樹有改動  → git merge --ff-only origin/main（git 自己拒絕會覆蓋
#                             本地改動的情況）；不行就 exit 2，提示改用 --sync 或手動處理
#   --no-sync：不落後才放行，落後直接 exit 2（工作樹留給平行寫手，連 ff 都不做）
#   --sync：舊行為，stash＋pull --rebase＋pop。只有確定工作樹的改動全是自己的才用。
#
# 用法：source 之後呼叫 refresh_git_sync <default|no-sync|sync>，失敗回傳 2。

# 顏色變數由呼叫端提供；單獨 source 測試時給空值
: "${RED:=}" "${YEL:=}" "${DIM:=}" "${GRN:=}" "${RST:=}"

_rgs_behind() {
  git rev-list --count HEAD..origin/main 2>/dev/null || echo "?"
}

refresh_git_sync() {
  local mode="${1:-default}"
  local writers behind dirty

  git fetch -q origin main 2>/dev/null
  behind="$(_rgs_behind)"

  writers="$(pgrep -f "lang-sync|babel-handoff|i18n-translate|fleet-endpoint|remote-ollama" 2>/dev/null | tr '\n' ' ' || true)"
  [ -n "${writers// /}" ] && echo -e "${DIM}   偵測到平行寫手（pid ${writers}）${RST}"

  case "$mode" in
    sync)
      echo -e "${YEL}   Git sync 路徑：--sync（明講）stash＋pull --rebase＋pop；會暫存整個工作樹，含別人的改動${RST}"
      _rgs_legacy_stash_pull || return 2
      ;;
    no-sync)
      echo -e "${DIM}   Git sync 路徑：--no-sync（不 stash、不 pull，工作樹留給平行寫手）${RST}"
      if [ "$behind" != "0" ]; then
        echo -e "${RED}❌ --no-sync 但本機落後 origin/main ${behind} 個 commit — 拒絕在舊底座上刷新${RST}"
        return 2
      fi
      echo ""
      ;;
    *)
      echo -e "${DIM}   Git sync 路徑：預設（不 stash）${RST}"
      if [ "$behind" = "?" ]; then
        echo -e "${RED}❌ 讀不到 origin/main（fetch 失敗？）— 無法判斷是否落後${RST}"
        return 2
      fi
      if [ "$behind" = "0" ]; then
        echo -e "${DIM}   本機不落後 origin/main，不動工作樹${RST}"
      else
        dirty="$(git status --porcelain)"
        if [ -z "$dirty" ]; then
          echo -e "${DIM}   落後 ${behind} 個 commit、工作樹乾淨 → git pull --ff-only${RST}"
          git pull --ff-only origin main 2>&1 | tail -3
          if [ "$(_rgs_behind)" != "0" ]; then
            # 本機有還沒推的 commit 時 ff 不成立。工作樹乾淨，rebase 不會碰到任何人
            # 寫到一半的檔，跟舊行為相同；排程主機上別條 routine 剛 commit 還沒 push 時會走到這裡。
            echo -e "${DIM}   fast-forward 不成立（本機有未推的 commit）、工作樹乾淨 → git pull --rebase${RST}"
            git pull --rebase origin main 2>&1 | tail -3
          fi
          # 管線會吃掉 git 的結束碼，用落後數再驗一次
          if [ "$(_rgs_behind)" != "0" ]; then
            echo -e "${RED}❌ pull 後仍落後 origin/main — 人類介入${RST}"
            return 2
          fi
        else
          echo -e "${DIM}   落後 ${behind} 個 commit、工作樹有改動 → git merge --ff-only（不 stash）${RST}"
          if ! git merge --ff-only origin/main >/dev/null 2>&1; then
            echo -e "${RED}❌ 落後 ${behind} 個 commit，工作樹有未 commit 的改動，而且 fast-forward 不乾淨（改動的檔案被上游動到，或本機分岔）${RST}"
            echo -e "${YEL}   預設不 stash（會收走別人寫到一半的檔案）。選一個：${RST}"
            echo -e "${YEL}     · 先處理或 commit 自己的改動，再重跑${RST}"
            echo -e "${YEL}     · 確定工作樹改動全是自己的：bash scripts/tools/refresh-data.sh --sync${RST}"
            return 2
          fi
        fi
      fi
      echo -e "${DIM}   ✓ HEAD now $(git rev-parse --short HEAD)${RST}"
      echo ""
      ;;
  esac
  return 0
}

# --sync 專用：原本的 stash＋pull＋pop 流程，行為不變
_rgs_legacy_stash_pull() {
  local DIRTY=0 STASH_LABEL="" PULL_OK=1
  if [ -n "$(git status --porcelain)" ]; then
    DIRTY=1
    STASH_LABEL="refresh-data-auto-$(date +%s)"
    if git stash push -m "$STASH_LABEL" --include-untracked >/dev/null 2>&1; then
      echo -e "${DIM}   stashed local changes ($STASH_LABEL)${RST}"
    else
      echo -e "${RED}❌ stash failed — aborting pipeline${RST}"
      return 2
    fi
  fi

  if ! git pull --rebase origin main 2>&1 | tail -5; then
    PULL_OK=0
  fi

  if [ "$DIRTY" = "1" ]; then
    if git stash pop >/dev/null 2>&1; then
      echo -e "${DIM}   restored stashed changes${RST}"
    else
      echo -e "${YEL}⚠️ stash pop conflict — local changes still in 'git stash list' (label: $STASH_LABEL)${RST}"
      echo -e "${YEL}   manual fix: git stash pop / git stash drop${RST}"
    fi
  fi

  if [ "$PULL_OK" = "0" ]; then
    echo -e "${RED}❌ git pull failed — aborting pipeline${RST}"
    echo -e "${YEL}   人類介入：檢查 merge conflict / detached HEAD / network${RST}"
    return 2
  fi
  echo -e "${DIM}   ✓ HEAD now $(git rev-parse --short HEAD)${RST}"
  echo ""
  return 0
}
