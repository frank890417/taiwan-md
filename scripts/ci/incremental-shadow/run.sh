#!/usr/bin/env bash
# 增量建置的影子對賬。不部署、不動正式站，只回答一件事：
# 「如果這次只產輸入有變的頁，合出來的站跟全站建置一不一樣？」
#
# 用法：run.sh <狀態目錄> [上一次的狀態目錄]
#   狀態目錄會寫入 inputs/（輸入快照）、ledger.json（頁面輸入帳）、dist.tsv（每個產物的雜湊）、sha。
#   有給上一次的狀態：先照它的帳只產有變的頁，再全站建一次，逐檔對照。
#   沒給：只全站建一次、存狀態，當下一次的基準。
# 結果寫到 $GITHUB_STEP_SUMMARY（沒有就印在終端機）。對不上時結束碼 1。
# 設計與量測：reports/incremental-build-2026-12-19.md
set -euo pipefail
OUT=$1; PREV=${2:-}
HERE=$(cd "$(dirname "$0")" && pwd)
SUM=${GITHUB_STEP_SUMMARY:-/dev/stdout}
mkdir -p "$OUT"
now() { date +%s; }
say() { echo "$*" | tee -a "$SUM"; }

git rev-parse HEAD > "$OUT/sha"
t=$(now); node scripts/tools/verify-build-deps.mjs inputs "$OUT/inputs" > /dev/null; T_IN=$(( $(now)-t ))

say "## 增量建置影子對賬"
say ""
say "- 這次：\`$(cut -c1-10 "$OUT/sha")\`"

STATUS=0
if [ -n "$PREV" ] && [ -f "$PREV/ledger.json" ] && [ -f "$PREV/dist.tsv" ]; then
  say "- 基準：\`$(cut -c1-10 "$PREV/sha")\`"
  t=$(now)
  node scripts/tools/verify-build-deps.mjs plan --a-inputs "$PREV/inputs" --b-inputs "$OUT/inputs" \
    --ledger-a "$PREV/ledger.json" --out "$OUT/plan.json"
  T_PLAN=$(( $(now)-t ))
  node -e "
    const p = require('$OUT/plan.json');
    console.log('- 判定：' + (p.full ? '**要全站重建**（' + p.fullReasons.join('；').slice(0, 300) + '）' : '**可以增量**，要重產 ' + p.pages.length + ' ／ ' + p.ledgerPages.length + ' 頁'));
    console.log('- 輸入變了 ' + p.changedInputs.length + ' 個檔');
  " | tee -a "$SUM"
  # 判定是全站時，增量那一輪照樣跑：用來看「如果硬做增量會錯在哪」，這正是對賬要抓的
  t=$(now)
  TWMD_ONLY_PAGES="$OUT/plan.json" TWMD_DEPS_OUT="$OUT/inc-ledger.json" \
    node scripts/core/build-sharded.mjs --keep > "$OUT/inc-build.log" 2>&1 || { tail -40 "$OUT/inc-build.log"; exit 2; }
  T_INC=$(( $(now)-t ))
  mkdir -p "$OUT/all"; for f in .shards/s*/pages.json.all; do cp "$f" "$OUT/all/$(basename "$(dirname "$f")").json"; done
  node "$HERE/hashdir.mjs" dist "$OUT/inc.tsv" > /dev/null
  # 增量產物先移開留著，紅燈時比內容用（全站建置本來就會先刪掉 dist 再寫）
  rm -rf "$OUT/inc-dist"; mv dist "$OUT/inc-dist"
fi

t=$(now)
TWMD_DEPS_OUT="$OUT/ledger.json" node scripts/core/build-sharded.mjs > "$OUT/build.log" 2>&1 || { tail -40 "$OUT/build.log"; exit 2; }
T_FULL=$(( $(now)-t ))
t=$(now); node "$HERE/hashdir.mjs" dist "$OUT/dist.tsv" > /dev/null; T_HASH=$(( $(now)-t ))

# 量測用（不影響判定）：曾經沿用舊檔的三個版面，各語言全站 HTML 留進 state，下一輪紅燈才有舊版可比。
# 分片成員一起記：紅燈跟「哪些語言同片」有關（reports/incremental-shadow-arfr-2027-01-01.md）
rm -rf "$OUT/keep"; mkdir -p "$OUT/keep"
for f in dist/*/fork-graph/index.html dist/*/income/labor-pension-calculator/index.html dist/*/income/salary-percentile/index.html; do
  [ -f "$f" ] || continue
  rel="${f#dist/}"; mkdir -p "$OUT/keep/$(dirname "$rel")"; cp "$f" "$OUT/keep/$rel"
done
grep -E '第 [0-9]+ 份：' "$OUT/build.log" > "$OUT/keep/shards.txt" || true

if [ -f "$OUT/inc.tsv" ]; then
  say "- 時間：增量建置 ${T_INC} 秒；全站建置 ${T_FULL} 秒（輸入快照 ${T_IN}、算要產哪些頁 ${T_PLAN}、輸出雜湊 ${T_HASH}）"
  say ""
  say '```'
  python3 "$HERE/ledgermerge.py" "$PREV/ledger.json" "$OUT/inc-ledger.json" "$OUT/all/*.json" "$OUT/merged-ledger.json" "$OUT/ledger.json" | tee -a "$SUM"
  python3 "$HERE/inccheck.py" "$PREV/dist.tsv" "$OUT/inc.tsv" "$OUT/dist.tsv" "$OUT/merged-ledger.json.gone.json" | tee "$OUT/inccheck.txt" | tee -a "$SUM" || STATUS=1
  say '```'
  if [ "$STATUS" = 1 ]; then
    python3 "$HERE/diffshow.py" "$OUT/inccheck.txt" "$OUT/inc-dist" dist "$PREV/keep" || true
    echo "分片成員（基準）:"; cat "$PREV/keep/shards.txt" 2>/dev/null || echo "（基準沒有記）"
    echo "分片成員（這次）:"; cat "$OUT/keep/shards.txt"
  fi
  FULLPLAN=$(node -e "console.log(require('$OUT/plan.json').full ? 1 : 0)")
  if [ "$STATUS" = 1 ] && [ "$FULLPLAN" = 1 ]; then
    say "判定本來就是全站重建，增量那一輪對不上是預期的，不算失敗。"
    STATUS=0
  elif [ "$STATUS" = 1 ]; then
    say "⛔ 判定可以增量，但合出來的站跟全站建置不一樣。"
  else
    say "✅ 合出來的站跟全站建置逐檔相同。"
  fi
  rm -rf "$OUT/inc.tsv" "$OUT/inc-ledger.json" "$OUT/merged-ledger.json" "$OUT/all" "$OUT/inc-dist" "$OUT/inccheck.txt"
else
  say "- 沒有基準，這次只建一份當下一次的基準（全站建置 ${T_FULL} 秒）"
fi
exit $STATUS
