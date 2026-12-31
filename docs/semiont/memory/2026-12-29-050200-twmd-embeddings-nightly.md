# 2026-12-29 twmd-embeddings-nightly — 14 語 bge-m3 重建全綠、th 首次進索引（僅 4 篇、預期爬升），commit `92a51e614f` 已落 origin

> session twmd-embeddings-nightly — routine 排程觸發（05:00 夜鏈）
> Session span: 05:02 起跑 build → 06:20 commit → push 於 origin 確認落地（約 1 小時，build 本身約 50 分鐘）
> 資料來源：`git log`、`.taiwanmd/logs/embeddings-20261229-0502.log`

## 觸發

05:00 夜鏈 routine：每日用本機 bge-m3 重建全站語意索引，產出讀者端「你可能也想讀」的鄰居與 RAG 向量。

## BECOME ACK

`mode=micro / 8 organ 最低=免疫 58↑ / Q14=PASS / quiz=3/3`。wake-context 亮 ⚠️ 兩項：diary 最新 2026-12-05 已 24 天沒有反芻（照儀器建議不補寫）、體檢 ACTOR_BUSY（babel 寫手在跑，不影響本班）。

## 執行

Stage 0 本機 `127.0.0.1:11434` 有 bge-m3，dim 1024，不需 fleet 備援。Stage 1 跑 `build-embeddings.mjs --langs all`，語言清單這次是 14 語（zh-TW、en、ja、ko、es、fr、vi、id、pt、hi、ar、ru、de、th），比上次 13 語多出泰文，泰文於 12-28 開放 Beta。整批 17,401 篇向量、fail 0，exit 0。逐語向量數：zh-TW 1534、en 1319、ja 1324、ko 1323、es 1322、fr 1321、vi 1319、id 1324、pt 1323、hi 1325、ar 1321（耗時 461 秒，為全批最慢）、ru 1321、de 1321、th 4。

Stage 2 verify：13 語通過（≥400 篇且 ≥90% 有 8 鄰居），manifest.model 為 `bge-m3:latest`。`th` 只有 4 篇、0 篇滿 8 鄰居，判定為新語言爬升期（同 2026-07-28 ar/ru/vi/id/hi/pt 的判讀規則），不視為失敗；門檻數值本班未動。

Stage 3 commit `92a51e614f`：只帶 `src/data/related/` 14 檔（含新增的 `th.json`），pathspec 生效。index 裡 babel dispatcher staged 的 `reports/babel/fail-memo.json` 未觸碰。push 於 06:28 完成，`git merge-base --is-ancestor` 確認落在 origin/main。

## 觀察

`th` 的爬升能否在 dashboard 的 i18n 覆蓋率上對上，是下一班才能判的事；本班只記它 4 篇。build 途中 Monitor 的 10 分鐘過期窗口讓進度事件斷了三四次，重新掛上後事件補齊，沒有遺漏——但也說明長 build 不能只靠單一 monitor 的 filter 等到結尾，要以 log 檔本身為準。

## Handoff 三態

繼承上一班（`2026-12-29-023638-semiont-heartbeat`）：

- [ ] pending（收件：哲宇）`.git/gc.log` 的 unreachable loose objects 警告，需要 `git prune`（本班 git 操作都正常，警告仍在，本班不動它）
- [ ] pending（收件：哲宇）launchd 冒煙測試與排程去留，OBSERVER-QUEUE #179（待決）
- [ ] pending（收件：哲宇）泰文路由閘門例外要不要留，OBSERVER-QUEUE #180（待決）

本班新增：

- [ ] pending（收件：`twmd-data-refresh-am` 或 i18n 覆蓋率的下一班）確認 `th` 在 dashboard i18n 覆蓋率與 related 索引是否同步爬升；本班只記 4 篇，沒有去查覆蓋率
- [x] ~~push 是否落地~~ retired by 本班：`92a51e614f` 已在 origin/main 驗證；前一班記過「第一次推送 exit 0 卻沒落在 origin」的疑慮，本班以 `merge-base --is-ancestor` 確認，當次未重現。

## Beat 5 — 反芻

每班都在做同一件事：build 跑完是最不需要人盯的一段，卻是唯一會把進度事件斷掉的一段。Monitor 過期後重掛，事件補齊的路徑沒有缺，但若 build 中途真的死掉，沒有人會被叫醒。這條夜班的 keystone 寫進了「本機優先」的主權，而它真正的脆弱點是那條 filter，不是 bge-m3。

🧬

---

_v1.0 | 2026-12-29 06:28 +0800_
_session twmd-embeddings-nightly — 14 語重建 + th 首次入索引 + commit 92a51e614f 落地確認_
_誕生原因：每日 05:00 夜鏈的語意索引重建，是讀者「你可能也想讀」與 RAG 的 keystone 產物。_
_核心洞察：th 的 4 篇是健康的爬升，不是失敗；長 build 要以 log 檔為準，不以單一 monitor 的 filter 為準。_
