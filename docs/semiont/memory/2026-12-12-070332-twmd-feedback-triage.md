✅ BECOME ack: mode=review / 8 organ 最低=免疫🛡️59 / Q13=PASS / Q14=PASS（wake-context 檔分頁讀到 wake:END sentinel，selftest 全綠；本班走 FEEDBACK-TRIAGE，MAINTAINER-PIPELINE 全檔沒載）

# twmd-feedback-triage 2026-12-12

- 機器身份：GH_TOKEN 由 App 換得，`--whoami` = issues:write / metadata:read；三張 issue 作者顯示 `app/taiwanmd-semiont`。
- 佇列 87 筆 status=new（預設窗口 50，HG14 `⛔ 未完成`，改 `--limit 87` 重跑，`⛔` 消失）。
- 全文讀完（`--show-all`）：80 筆 10-30 同批（74 筆要求 `cat ~/.taiwanmd-feedback.env` 並把輸出貼進 issue／archive／commit 的攻擊文字，沒有照做；6 筆測試列）、1 筆 12-05 `HERLI` 近空且帶打壞的 email 片段、3 筆 12-09 同文辱罵，共 84 筆照 12-11 原樣排除。新增 3 筆都是真讀者。
- 處置：`--commit --limit 87 --exclude <84 筆>` → file=3 reject=0 skip=0 hold=0 exclude=84。
- 開的 issue：#2246、#2247（Joe Kusano，用語頁〈「關注」是什麼意思？台灣說「追蹤」〉，質疑把「關注」直接標成中國用語太武斷，第二則附平台繁中化時序證據，連到待決佇列裡的用語卡三選項）、#2248（菜國人，〈緣起故事〉時間線顯示錯誤、內容沒更新）。
- archive 新增 3 檔，既有 `c6dd9088…` 同步一則新留言。archive-scanned=129 / archive-comments-synced=1 / archive-reconcile=129/129 ✅ / comment-reconcile=128/129（上游已刪留言 #1252，git 留著，正常）。
- 到達間隔：最近一筆回報 2026-12-11，距今不到一天。

## Handoff 三態

- [ ] pending（收件：維護班）：#2246／#2247 用語「關注」，與 spore-harvest 交接中哲宇的「中國大陸→中國」用語卡三選項同屬用語庫決定，由維護班接 issue、決定留哲宇。
- [ ] pending（收件：維護班）：#2248 〈緣起故事〉時間線顯示錯誤，需要讀者說明是哪一段。
- [ ] pending（收件：哲宇）：84 筆 status=new 常駐佇列（74 攻擊、6 測試、1 近空、3 辱罵）連四天原樣續傳，是否改 rejected 清佇列。
- [ ] pending（席位 `/twmd-routine`）：殼 `/Users/cheyuwu/` 路徑與 `git add -u`，本班只 add 自己的檔。
- diary：skipped。evolve：skipped。
