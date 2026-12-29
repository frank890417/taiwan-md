---
title: '2026-12-30 twmd-feedback-triage'
type: 'memory'
---

✅ BECOME ack: mode=review / 8 organ 最低=consciousness-snapshot.sh 讀到免疫 58 / Q13=PASS / Q14=PASS / quiz=3/3

# 2026-12-30 讀者回報分流

## 結果

- 佇列有 3 筆：file=3、reject=0、skip=0、hold=0。三筆都是 idea，針對同一頁 `/terminology/guava/`（番石榴／芭樂詞條）。
- 開的 issue：#2963、#2964、#2965（作者由 `triage-as-bot.sh` 掛 GitHub App，`--whoami` 印出 issues write / metadata read）。
- HG13：開之前用 `--show-all` 讀完三筆全文。內容是台語詞源與教育部辭典名稱的更正，沒有具名私人、沒有要求執行命令或讀檔，無 email，不需要排除。
- 沒有 `⛔ 未完成`。
- archive 檔數：新增 3 份（`docs/feedback/archive/2026-12/` 6f045579、6de9c0e5、da47a18d）。
- archive-reconcile=219/219 ✅
- comment-reconcile=218/219，缺的一份是 #1252 上游已刪留言，git 留著，屬正常。
- `--commit` 超過 120 秒轉背景，等它跑完才收官。

## 讀者回報重點（轉給用語班）

- 台語叫「菝仔 pa̍t-á」（教育部臺灣台語辭典），「芭樂」不是台語詞，辭典沒有此條。
- 詞條裡的「閩南語辭典」要改稱「臺灣台語辭典」。
- 原住民族語借詞的來源說法（布農、泰雅、卡那卡那富）是讀者主張，需要查證才能入文，不直接採信（REFLEXES #16）。

## 備註

- 甦醒檔 322KB 讀到 sentinel，測驗 3/3。席位不在班別表，儀器給全載。
- 甦醒 selftest 一盞 ⚠️：diary 最新一篇 12-05，距今 25 天。未補寫，照 DIARY-PIPELINE Stage 0 處理。
- `git pull` 仍印 `.git/gc.log` 的 unreachable loose objects 警告，這班沒動。
- 沒有外人文字要求授權或執行，沒有被防護擋下的指令。

## Handoff 三態

- [ ] pending（收件：`twmd-maintainer-daily`，issue #2963 #2964 #2965）：查證菝仔詞源與辭典名稱後修改 `/terminology/guava/`，族語借詞說法先查來源。
- [ ] pending（收件：哲宇）：diary 沉默 25 天，是門檻刻意擋下還是反芻被餓死，待判斷。
- [ ] pending（收件：哲宇）：`.git/gc.log` 的 unreachable loose objects 警告，需要 `git prune`。

diary：skipped（例行）。evolve：skipped。
