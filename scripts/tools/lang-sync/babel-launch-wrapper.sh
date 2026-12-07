#!/bin/bash
# launchd com.taiwanmd.babel.nightly（keepalive）的入口。
#
# 歷史：09-14 那班用 `launchctl submit` 掛了 keepalive，指令寫在 /tmp；09-18 改寫
# 三件事（起跑先對 origin 去重、地端 worker 由 fleet 核發、--order forward）；
# 09-19 搬進 repo（/tmp 重開機即消失，keepalive 會空轉）並再改兩件事：
#   1. 不再寫死 --langs 清單——dispatcher 預設就從 langs.py ENABLED_TRANSLATION_LANGS
#      取「有缺口的語言」，寫死清單只會讓新語言在無人察覺下整批漏掉（routine
#      prompt 明文警告過，本 wrapper 自己就是活體標本：12 語硬編）
#   2. 弱適配切軌——每次起跑用 babel-weak-lanes.py 從近兩日實績算 backend×語言
#      的弱格，餵 --worker-skip-langs，讓 worker 把輪次讓給擅長的語言
# 09-30 加 --idle-sleep 600：佇列清空後 keepalive 每十秒重生一次（09-27 起兩天半
# 11,263 次，每次 git fetch 一次）。改成零派工的 run 睡十分鐘再退出，新 stale 最慢
# 十分鐘內被接住。要回到立即重生，刪掉那一行即可，不必重掛 launchd（bash 每次重生
# 都重新讀本檔）。
#
# 重掛方式（改完本檔後）：
#   launchctl remove com.taiwanmd.babel.nightly
#   launchctl submit -l com.taiwanmd.babel.nightly -o /tmp/babel-launchd.out -e /tmp/babel-launchd.err \
#     -- /bin/bash /Users/musebase/Projects/taiwan-md/scripts/tools/lang-sync/babel-launch-wrapper.sh
# 注意 remove 會殺掉正在跑的 dispatcher：先打撈工作樹裡驗過但沒 commit 的譯文
# （status.py 看到檔案就算 fresh，沒 commit 的完稿不會再排進佇列，09-18 教訓）。
set -u
cd /Users/musebase/Projects/taiwan-md || exit 1

# launchd 的環境沒有 shell profile，`python3` 會解析到 Apple CommandLineTools 的 3.9，
# 而 status.py 用了 `str | None`（3.10+）——09-19 第一次從 repo 路徑重掛就 crash-loop，
# 每次重生都先花一兩分鐘算去重清單再死。09-07 神經迴路那條「語法掃描 ≠ runtime 相容」
# 的 headless 教訓在這台機器的第二個 instance。直譯器明寫，不靠 PATH。
PY=/Users/musebase/.venvs/taiwanmd/bin/python
[ -x "$PY" ] || PY="$(command -v python3.12 || command -v python3.11 || command -v python3.10 || command -v python3)"
"$PY" -c 'import sys; assert sys.version_info >= (3, 10)' 2>/dev/null || { echo "wrapper: 找不到 Python ≥3.10（PY=$PY），停手不空轉" >&2; sleep 600; exit 1; }
# node（prettier）也不在 launchd 的 PATH 上：~/.local/bin 是 .zprofile 加的，repo 的
# node_modules/.bin 有 prettier。兩個都掛上，dispatcher 的 npx 才找得到東西。
export PATH="$(dirname "$PY"):$HOME/.local/bin:/Users/musebase/Projects/taiwan-md/node_modules/.bin:$PATH"
git fetch -q origin main 2>/dev/null || echo "wrapper: git fetch 失敗，沿用舊的 origin/main ref" >&2
# 10-04 加：起跑前把 origin 合進工作樹。fetch 只更新 ref，status.py 讀的是工作樹；
# 不合併的話，別處推上去的中文修正永遠不會變成這裡的 stale（閒置輪詢量的是舊樹）。
# 合併走 push-every 的 merge_origin()（共用鎖、衝突 abort 不硬來），失敗就沿用現狀。
"$PY" scripts/tools/lang-sync/babel-push-every.py --sync >&2 || echo "wrapper: 起跑前合併 origin 失敗，沿用現有工作樹" >&2
"$PY" scripts/tools/lang-sync/babel-origin-exclude.py >&2 || echo "wrapper: 去重清單產生失敗，沿用上一份 .taiwanmd/babel-exclude.tsv" >&2

# 2026-10-10 加 --profile babel（OBSERVER-QUEUE #78 選項 B）：只拿 `--format babel` 時 fleet 不套入池白名單，
# 營運機核發的是 8.1B 的 gemma4:e4b-nvfp4（名單外），09-21 起兩天 87% 的譯文出自名單外模型。
# profile 模式沒有合格模型就回 0 個 worker（fail-closed），每台最多 1 個，同日在這台拉了 gemma4:26b。
FLEET_WORKERS="$(~/Projects/muse-bot/fleet/fleetctl workers --service llm --profile babel --format babel 2>/dev/null)"
[ -z "$FLEET_WORKERS" ] && echo "wrapper: fleet 未核發任何地端 worker，本輪只有雲端 worker" >&2
# 2026-10-10 哲宇拍板（OBSERVER-QUEUE #78／#91）：laguna-s-2.1 全語停用。它不在入池白名單上，
# 09-21 起名人頂替（越南文把台北寫成河內）、「台湣」、整篇主詞譯錯大多出自它，而這些錯每一道閘門都綠。
# 要加回雲端 worker 前，先過 SQUEEZE §入池門檻。
CLOUD_WORKERS="--worker nemo=openrouter:nvidia/nemotron-3-ultra-550b-a55b:free"

# shellcheck disable=SC2086
SKIP_LANES="$("$PY" scripts/tools/lang-sync/babel-weak-lanes.py --explain $FLEET_WORKERS $CLOUD_WORKERS )"
[ -n "$SKIP_LANES" ] && echo "wrapper: 弱適配切軌 → $SKIP_LANES" >&2

# 本機加掛的 dispatcher 參數（2026-09-26 哲宇「翻譯率 100% 模式，大幅度利用
# OpenRouter／Haiku／Sonnet」）。典型內容是付費 Tier 6 worker 與它的額度：
#   --worker-tier6 haiku1=anthropic:claude-haiku-5-5
#   --tier6-nightly-cap 120
# 2026-12-07 起 Tier 6 改直連 Anthropic（backends/anthropic.py；key 放
# ~/.config/taiwan-md/credentials/.env 的 ANTHROPIC_API_KEY=）：花的是 Ultra 方案每月
# US$200 的 Console API 額度（當期沒用完就過期），不再花 OpenRouter 儲值。額度用完
# dispatcher 會判 credit-out、本 run 停派 Tier 6。舊寫法 openrouter:anthropic/claude-haiku-4.5 仍可用（花儲值）。
# 放在 repo 外（~/.config/taiwan-md/）而不寫進本檔：付費 lane 花的是觀察者儲值的
# 錢，是當下的決定，不是夜班常駐配置——寫進本檔等於每次 keepalive 重生都自動
# 花錢，決定一變就得改 repo；放本機檔案，刪掉就回到純免費產線。
# 格式：每行一段參數，# 開頭為註解。
EXTRA_FILE="$HOME/.config/taiwan-md/babel-extra-workers"
EXTRA_ARGS=""
if [ -f "$EXTRA_FILE" ]; then
  EXTRA_ARGS="$(grep -vE '^[[:space:]]*(#|$)' "$EXTRA_FILE" | tr '\n' ' ')"
  [ -n "$EXTRA_ARGS" ] && echo "wrapper: 加掛本機參數（$EXTRA_FILE）→ $EXTRA_ARGS" >&2
fi

# shellcheck disable=SC2086
exec "$PY" scripts/tools/lang-sync/babel-dispatch.py \
  $FLEET_WORKERS \
  $CLOUD_WORKERS \
  $SKIP_LANES \
  $EXTRA_ARGS \
  --exclude-file .taiwanmd/babel-exclude.tsv \
  --idle-sleep 600 \
  --order forward --rounds 200 --commit-every 10
