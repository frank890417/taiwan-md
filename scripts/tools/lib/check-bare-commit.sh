#!/usr/bin/env bash
# check-bare-commit.sh — pre-commit 用：平行寫手在跑時，擋下「沒帶路徑也沒拿鎖」的混合 commit
#
# 為什麼（2026-12-19 immune，甦醒審核 D8 第 2 條；REFLEXES #68、BECOME 鐵律 5）：
#   `git add <檔>` 後直接 `git commit` 會把 index 裡「所有」staged 檔一起收走，包含別的
#   session 剛 stage 的。兩個月內至少三起（10-11 babel `aed128637` 收走 feedback-triage 9 檔、
#   11-04 routine-sync 兩檔被 `668245f4c` 收走、11-18 feedback-triage 13 檔被 `eab0241c4`
#   收走）。三起當班甦醒時都已印 `PARALLEL_CHECK: ACTOR_BUSY`，規則也讀過，手還是打了
#   不帶路徑的 commit。
#
# hook 看不到使用者打的指令，但 git 會告訴它「這次是不是路徑 commit」：
#   `git commit -- <路徑>`／`-o`   → GIT_INDEX_FILE = .git/next-index-<pid>.lock（只含指名的檔）
#   `git commit`／`-a`／`--amend`  → GIT_INDEX_FILE = .git/index 或 index.lock（整個 index）
# 所以能分出「帶路徑」與「不帶路徑」。判準（三個條件同時成立才擋）：
#   1. 不是路徑 commit，也不是 merge commit
#   2. 有平行寫手在跑（跟 check-parallel-actor.sh 同一組 pgrep pattern，排除自己的祖先程序，
#      免得 `git commit -m "...babel-handoff..."` 的指令列自己被當成寫手）
#   3. 沒有人持有共用 git 鎖 /tmp/taiwan-md-git.lock（持有者可能就是這次 commit 的人，
#      dispatcher 與 babel-pulse 都在鎖底下 commit；拿了鎖就是這條規則允許的另一條路）
#   4. staged 檔同時含「babel 的領地」（knowledge/<語言碼>/、reports/babel/、翻譯狀態檔）
#      與其他檔。混合就是污染的形狀：不是 babel 在 commit 自己的批次，就是有人把別的工作
#      帶進譯文批次。
#
# 擋不住的（照實寫）：
#   · staged 檔只有非 babel 領地時，hook 無從知道哪些是別的 session 的，只能警告
#   · 兩個非 babel 的 session 共用 index：沒有寫手 process 可偵測，也沒有領地可比
#   · 反方向（別人的 commit 收走我已 staged 的檔）發生在對方的 commit，本機 hook 管不到；
#     防線是自己一律用 `git commit -- <路徑>`，babel dispatcher 也已改成路徑 commit
#
# 逃生口：TWMD_BARE_COMMIT_OK=1 git commit …（明講，會印一行；不是 --no-verify）
# 測試用覆寫：TWMD_WRITER_PATTERN、TWMD_GIT_LOCK、TWMD_GIT_DIR_FOR_MERGE_CHECK

set -u
PATTERN="${TWMD_WRITER_PATTERN:-lang-sync|babel-handoff|i18n-translate|fleet-endpoint|remote-ollama}"
LOCK="${TWMD_GIT_LOCK:-/tmp/taiwan-md-git.lock}"
GITDIR="$(git rev-parse --git-dir 2>/dev/null || echo .git)"

# 1a. merge commit：訊息與範圍由 git 決定，不管
[ -f "$GITDIR/MERGE_HEAD" ] && exit 0

# 1b. 路徑 commit：index 是 git 為這次建的暫存 index，只含指名的檔
case "$(basename "${GIT_INDEX_FILE:-index}")" in
  next-index-*) exit 0 ;;
esac

# 逃生口
if [ "${TWMD_BARE_COMMIT_OK:-}" = "1" ]; then
  echo "🧬 pre-commit: TWMD_BARE_COMMIT_OK=1 — 略過「不帶路徑的 commit」檢查（請確認 index 只有自己的檔）"
  exit 0
fi

# 2. 平行寫手（排除自己的祖先程序）
ancestors=" $$ "
p=$$
while [ -n "$p" ] && [ "$p" != "0" ] && [ "$p" != "1" ]; do
  p="$(ps -o ppid= -p "$p" 2>/dev/null | tr -d ' ')"
  [ -n "$p" ] && ancestors="$ancestors$p "
done
writers=""
for pid in $(pgrep -f "$PATTERN" 2>/dev/null); do
  case "$ancestors" in *" $pid "*) continue ;; esac
  writers="$writers$pid "
done
[ -z "${writers// /}" ] && exit 0

# 3. 有人持有共用鎖：拿鎖是允許的另一條路
[ -d "$LOCK" ] && exit 0

# 4. staged 檔：babel 領地 vs 其他
staged="$(git -c core.quotepath=false diff --cached --name-only --diff-filter=ACMRD 2>/dev/null)"
[ -z "$staged" ] && exit 0
babel_n=0
other_n=0
while IFS= read -r f; do
  [ -z "$f" ] && continue
  case "$f" in
    knowledge/_translation-status.json|knowledge/_translations.json|reports/babel/*) babel_n=$((babel_n+1)) ;;
    knowledge/[a-z][a-z]/*|knowledge/[a-z][a-z][a-z]/*|knowledge/[a-z][a-z]-[A-Za-z]*/*) babel_n=$((babel_n+1)) ;;
    *) other_n=$((other_n+1)) ;;
  esac
done <<EOF_STAGED
$staged
EOF_STAGED

if [ "$babel_n" -gt 0 ] && [ "$other_n" -gt 0 ]; then
  echo ""
  echo "❌ 不帶路徑的 commit 擋下：平行寫手在跑（pid ${writers% }），而且 staged 同時有"
  echo "   譯文批次的檔（${babel_n} 個）與其他檔（${other_n} 個），也沒有人持有 ${LOCK}"
  echo "   這是別的 session 的工作被收進你的 commit（或相反）的形狀（REFLEXES #68）。"
  echo ""
  echo "   做法（擇一）："
  echo "     git commit -m \"…\" -- <你自己的檔>     只 commit 指名的檔，不管 index 裡還有誰的"
  echo "     mkdir $LOCK && git commit … ; rmdir $LOCK   拿 dispatcher 的同一把鎖"
  echo "   確定 index 裡全是自己的檔：TWMD_BARE_COMMIT_OK=1 git commit …"
  exit 1
fi

echo "🧬 pre-commit: ⚠️ 平行寫手在跑（pid ${writers% }），這次 commit 沒帶路徑。"
echo "   hook 無法判斷 index 裡有沒有別的 session 的檔；建議 commit 後 bash scripts/tools/lib/verify-commit-scope.sh --head <預期檔數>"
echo "   或改用 git commit -- <路徑>"
exit 0
