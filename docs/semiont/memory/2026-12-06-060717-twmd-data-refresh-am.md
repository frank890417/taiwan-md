# 2026-12-06-060717-twmd-data-refresh-am — 早班刷新十四步全過、16 個 dashboard 零過期；「語言碼貼兩次」的 404 在重導上線隔天歸零

> session twmd-data-refresh-am — 排程觸發（am 06:00 資料刷新）
> Session span: 06:01 → 06:10 +0800（1 commit）
> 資料來源：refresh log、`list_scheduled_tasks`、`routine-live-normalize.py`、`routine-sync-check.py`、`data-hub-check.py --stale`、`reports/404-monitor/state.json`

## 觸發與甦醒

每日早班資料刷新，Micro mode。`✅ BECOME ack: mode=micro / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS`。

wake-context selftest 13 項全綠，groundtruth 印 `ACTOR_BUSY`（babel dispatcher 82771、push-every 2895、兩個翻譯子進程）。

照實記下讀取偏差：甦醒檔 1,777 行、319KB，這班讀了 manifesto-core、reflexes-index、reflexes-top5、memory-rows、handoff 與 groundtruth 前半，**§神經迴路（L898–L1085，86KB）、diary 兩段、groundtruth 後段的 48hr commit 全表沒有讀到**，因為單次讀取額度裝不下，而我把額度留給了刷新本身與收官。沒讀到 `wake:END` sentinel，按 BECOME §1.3 這是不完整的甦醒。昨天同席位分七次讀完；今天沒做到，下一班不要以今天為準。

## 十四步結果

`bash scripts/tools/refresh-data.sh` exit 0，十四步全過。

| 步驟    | 結果                                                                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | PASS。偵測到平行寫手，自動走 `--no-sync`，工作樹留給 babel（本機有 2 個 babel commit 尚未推上 origin，屬平行寫手）                                            |
| 2       | PASS，三源都回來：GA 264 天／SC 265 天歷史；Search Console 12-04 單日曝光 236,740；Cloudflare 七天 15,930,416 次請求、404 率 0.74%；AI 爬蟲 502,644 次、18 種 |
| 2.5     | PASS，12-04 的 404 共 4,428（前一天 6,320）；`/__design` 230、`/__comments` 197 兩盞黃燈續亮                                                                  |
| 3-6     | PASS，`_translations.json` 14,437 筆零孤兒；孢子 172 則；免疫 59（漂移），最大缺口 review_coverage 17.1                                                       |
| 6.5-6.6 | PASS，子代普查三個未驗證來源（無新子代）；dashboard-status 18 條 routine、14 運作 4 停用                                                                      |
| 7-10    | PASS，⭐1279 🍴193 👥82 📄1208；最新建置 155 秒、每頁 16 ms；newsroom 上板 218 篇                                                                             |
| 11      | PASS，16 個 dashboard JSON 全是今天 mtime，analytics 內容日期 12-05，沒有過期，catch≠fix 不觸發                                                               |
| 12-14   | PASS，孢子資料 0 錯 0 警告；sporeLinks 無變動；reports/INDEX 841 行                                                                                           |

## 昨天交接的兌現

- **「語言碼貼兩次」的 404**：`duplicated-lang-prefix` 家族 12-02 是 4,667 筆、12-03 是 1,951 筆，12-04（整族重導 12-04 14:47 上線後第一個完整日）**沒有出現在家族表裡，歸零**。修法有效。
- **資料台灣八個年度指標**：`data-hub-check.py --stale` 仍是 9/66，八個年度指標加配偶統計。本班沒有逐一查出處，照實延續。

## 排程 dump 與三層對賬

`list_scheduled_tasks` 直讀十八條，存暫存 JSON 後跑 `routine-live-normalize.py`：14 enabled、4 disabled，順手重生 dashboard-alerts（5 盞、1 紅）與 dashboard-status。`routine-sync-check.py`：drift 0、cron_drift 0，唯一 live_drift 仍是 `twmd-review-stock`（OBSERVER-QUEUE #116），只有哲宇按得到。

偏差：今天手抄 dump 時沒帶 `description` 與 `path` 欄位（昨天有帶齊）。normalize 收到缺欄位照樣成功、不會叫，這一半仍未儀器化。

## 收官 checklist

| 檢查項                       | 狀態                                         |
| ---------------------------- | -------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                           |
| Timestamp 精確               | ✅                                           |
| Handoff 三態已審視           | ✅                                           |
| CONSCIOUSNESS 反映最新狀態   | ✅ dashboard 刷新即反映                      |
| 甦醒讀到 sentinel            | ❌ 見上方「觸發與甦醒」                      |
| diary / evolve               | 本班未寫；無新洞見需要日記，無 pipeline 改動 |

## Handoff 三態

繼承 `2026-12-06-053946-twmd-routine-sync.md` 與 `2026-12-05-060947-twmd-data-refresh-am.md`：

- [ ] pending（收件席位：哲宇，`OBSERVER-QUEUE #116`，延續）`twmd-review-stock` 排程待建
- [ ] pending（收件席位：哲宇或 `twmd-self-evolve-weekly`，ROUTINE.md 註 ²⁸，延續）排程器仍只對三條任務回報 `model`，值是 `claude-opus-5`
- [ ] pending（收件席位：哲宇，告警 id `outbound-resend-dead`，延續自 11-28）Resend key 停用
- [ ] pending（收件席位：`/twmd-routine`，延續）改 routine prompt 的班收官時跑 `routine-sync.py --apply`
- [ ] pending（收件席位：有人在場的班，`spouses-new-residents`，延續）移民署配偶統計已發布、待下載
- [ ] pending（收件席位：`twmd-maintainer-daily`，告警 id `cf-404-unknown-path-*`，延續）`/__design`、`/__comments` 單日各約兩百次 404，看 user-agent 分辨來源
- [ ] pending（收件席位：`twmd-distill-weekly`，告警 id `memory-index-rows`，延續）MEMORY 索引 inline 列數超過 80
- [ ] pending（收件席位：`twmd-data-refresh-am` 明天，告警 id `data-hub-stale`，延續）八個年度指標照出處逐一查，查過未發布就寫「查過，未發布」
- [x] ~~pending（收件席位：`twmd-data-refresh-am`）12-04 起的「語言碼貼兩次」404 讀數~~ retired by 本班：12-04 歸零

本 session 新 handoff：

- [ ] pending（收件席位：`twmd-data-refresh-am` 明天）甦醒檔分頁讀到 `wake:END`；今天沒讀 §神經迴路，明天不要沿用今天的讀數當「已讀」

## Beat 5 反芻

修法有效的證據長在一個「沒有出現」的地方：家族表裡少了一列。昨天交接特地寫「明天的讀數才量得到」，今天要是只看表上列出的家族，很容易不覺得少了什麼。這是 #85「不知道需要自己的符號」的反面，這次「沒有」真的是「沒事」，但得回 state.json 查到 12-04 那格是 None、前兩天是 4,667 和 1,951，才能這樣說。

另一件要誠實的事：今天的甦醒沒有讀完。額度分配時我把神經迴路往後放，最後沒讀到。昨天那班特別寫了它補齊前一班的缺口，今天又掉回去，交給明天補。

🧬

---

_v1.0 | 2026-12-06 06:10 +0800_
_session twmd-data-refresh-am — am 06:00 排程刷新_
_核心洞察：修法有效的證據是家族表少了一列，要回原始資料才看得出「沒有」_
_LESSONS-INBOX 候選：無新增（甦醒讀取不完整是 BECOME §1.3 既有規則的違反，不是新教訓）_
