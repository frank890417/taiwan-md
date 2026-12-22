#!/usr/bin/env bash
# triage-as-bot.sh — 用 GitHub App 身份跑 triage.mjs，權杖只活在這個行程裡。
#
# 為什麼存在：讀者回報這條 routine 跑在沙盒裡（routine-hosts.json 的 guard.profile=sealed），
# 沙盒讀不到 App 私鑰與 Supabase 金鑰。宿主只放行「單獨執行這支腳本」在沙盒外跑，
# 所以這裡要自己把關：只收 triage.mjs 認得的參數，換不到權杖就停，
# 不讓 gh 安靜退回宿主機登入的維護者身份（HG11）。
#
# 用法：
#   bash scripts/feedback/triage-as-bot.sh                         dry-run
#   bash scripts/feedback/triage-as-bot.sh --commit [--exclude ID]
#   bash scripts/feedback/triage-as-bot.sh --show ID | --show-all | --intake-stats | --intake-health
#   bash scripts/feedback/triage-as-bot.sh --whoami                印 App 身份與權限，不印權杖
set -euo pipefail

# 會讓 node 先載入別的程式、或把私鑰路徑換掉的變數，一律不繼承
unset NODE_OPTIONS NODE_PATH TAIWANMD_APP_KEY TAIWANMD_APP_CLIENT_ID TAIWANMD_APP_INSTALL_ID GH_TOKEN GITHUB_TOKEN GH_HOST GH_REPO

die() {
  echo "triage-as-bot: $*" >&2
  exit "${2:-64}"
}

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

if [[ ${1:-} == --whoami ]]; then
  [[ $# -eq 1 ]] || die "--whoami 不能跟其他參數一起用"
  exec bash scripts/tools/gh-app-token.sh --whoami
fi

commit=0 seed=0
args=("$@")
i=0
while [[ $i -lt ${#args[@]} ]]; do
  a="${args[$i]}"
  v="${args[$((i + 1))]:-}"
  case "$a" in
    --commit) commit=1 ;;
    --dry-run | --show-all | --intake-stats | --intake-health) ;;
    --limit)
      [[ $v =~ ^[0-9]{1,5}$ ]] || die "--limit 要接數字"
      i=$((i + 1))
      ;;
    --exclude | --show)
      [[ $v =~ ^[A-Za-z0-9][A-Za-z0-9,_-]*$ ]] || die "$a 要接回報 id"
      i=$((i + 1))
      ;;
    --seed)
      # 這支腳本在沙盒外跑：--seed 不限路徑的話，等於能把任何檔案（含金鑰檔）餵進來
      [[ $v == scripts/feedback/seed-feedback.json ]] || die "--seed 只收 scripts/feedback/seed-feedback.json"
      seed=1
      i=$((i + 1))
      ;;
    *) die "不認得的參數（第 $((i + 1)) 個），只收 triage.mjs 的參數" ;;
  esac
  i=$((i + 1))
done
[[ $commit -eq 1 && $seed -eq 1 ]] && die "--seed 是離線測試用，不能配 --commit"

token="$(bash scripts/tools/gh-app-token.sh)" || die "換不到 GitHub App 權杖，停手" 1
[[ $token == ghs_* ]] || die "換到的不是 App 權杖，停手" 1

export GH_TOKEN="$token"
exec node scripts/feedback/triage.mjs "$@"
