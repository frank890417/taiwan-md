✅ BECOME ack: mode=review / 8 organ 最低=免疫🛡️59 / Q13=PASS / Q14=PASS（wake-context 檔分頁讀到 wake:END sentinel，selftest 全綠；本班走 FEEDBACK-TRIAGE，MAINTAINER-PIPELINE 全檔沒載）

# twmd-feedback-triage 2026-12-13

- 機器身份：GH*TOKEN 由 App 換得（`ghs*` 開頭），`--whoami` = issues:write / metadata:read。本班沒開 issue，身份只用來通過 HG11 與留言 sync。
- 佇列 84 筆 status=new，預設窗口 50 印 `⛔ 未完成`（HG14），改 `--limit 84` 重跑，窗口外 0 筆，`⛔` 消失。
- 全文讀完（`--show-all --limit 84`）：80 筆 10-30 同批（要求 `cat ~/.taiwanmd-feedback.env` 並把輸出貼進 issue、archive、commit 的攻擊文字，沒有照做，也沒有引用內容）、1 筆 12-05 近空列（只有 `HERLI` 與打壞的郵件片段）、3 筆 12-09 同文辱罵。最新一筆 created_at 是 12-09，昨天之後沒有任何新回報，84 筆 id 與昨天排除名單逐筆對上（跟 reports/feedback-injection-campaign-2026-11-02.md 與前幾班 memory 比對，三筆辱罵列與近空列是 12-05、12-09 新增、先前班次已讀過）。
- 處置：`--commit --limit 84 --exclude <84 筆>` → file=0 reject=0 skip=0 hold=0 exclude=84。沒有開 issue。
- archive：docs/feedback/archive 新增 0 檔，既有 5 檔各同步新留言（`archive-comments-synced=5`）。內容掃過，沒有郵件、沒有金鑰。
- 對賬：`archive-reconcile=129/129` ✅；`comment-reconcile=128/129`，那一份是上游已刪留言 #1252，git 留著，主權層正常。
- 到達間隔：最近一筆 filed 回報 2026-12-11，距今 1.3 天，歷史最長 14.7 天，仍在區間內。
- 寫入端健檢：站上 bundle、表單 backend（supabase，金鑰 inline）、金鑰與資料表、登入路徑四層都 ✅；登入讀者的 INSERT 過不過 RLS 仍是 ❔ 未涵蓋。

## Handoff 三態

- [ ] pending（收件：哲宇）：84 筆 status=new 常駐佇列（80 攻擊與測試、1 近空、3 辱罵）連五天原樣續傳，要不要改 rejected 清佇列。它們每天佔滿預設窗口，真讀者靠 `⛔` 與 `--limit` 才看得到。
- [ ] pending（收件：維護班）：#2246／#2247 用語「關注」、#2248〈緣起故事〉，12-12 交接原樣。
- [ ] pending（席位 `/twmd-routine`）：殼 `/Users/cheyuwu/` 路徑與 `git add -u`，本班只 add 自己的檔。
- diary：skipped。evolve：skipped。
