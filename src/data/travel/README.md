# 旅遊手冊資料層（/travel/）

會過期的規定住這裡，頁面依 id 讀。設計見 `reports/design-taiwan-travel-handbook-2026-12-06.md` §八。

- `facts/<章>.json`：事實條目。章：`basics`（首頁：電話、手機）、`entry`、`getting-around`、`money-and-phone`、`when-to-go`。
- `visa-free.json`：免簽國家名單，入境章的表與免簽查詢用。
- `chapters/{zh,en}/<章>.md`：各章散文。行內用 `{{fact:<id>}}` 帶入事實的短句，整條事實用 ` ```tw-fact ` 區塊（一行一個 id）。
- 檢查：`python3 scripts/tools/travel-fact-check.py`（結構）、`--probe`（抓官方頁比對逐字錨點）、`--stale`（逾期）、`--json`（給 dashboard 警報）。

## 事實欄位

| 欄位           | 說明                                                                                                     |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| `id`           | `<章>.<主題>.<細項>`，只用小寫英數、`.`、`-`                                                             |
| `claim`        | `{zh, en}` 一句完整規定。兩語的數字要一致                                                                |
| `short`        | 可選 `{zh, en}`，散文行內用的短語（例「抵達前 3 天內」）                                                 |
| `sourceUrl`    | 官方原頁（政府機關或營運業者）                                                                           |
| `sourceName`   | `{zh, en}` 機關名                                                                                        |
| `sourceAnchor` | 原頁上的一段逐字句，腳本比對它還在不在                                                                   |
| `pageUpdated`  | 官方頁自己標的更新日，沒有就 `null`                                                                      |
| `verifiedAt`   | 打開原頁、比對到錨點的日期；沒比對到是 `null`                                                            |
| `verifiedBy`   | `agent` 或 `human`（真的有人開瀏覽器看過才寫 human）                                                     |
| `cadence`      | 多久要重驗：`monthly`、`quarterly`、`semiannual`、`annual`、`event`                                      |
| `tier`         | `T1` 隨時可能變、`T2` 一年內可能變、`T3` 幾乎不變                                                        |
| `confidence`   | `firsthand`（主 session 或人親自核對）、`high`、`single`（只有一個薄來源）、`unverified`（不渲染成事實） |
| `conflicts`    | 官方頁彼此不一致時，另一方的 `{claim, sourceUrl, sourceName, sourceAnchor}`                              |
| `expires`      | 試辦截止日這類有明確期限的，`YYYY-MM-DD` 或 `null`                                                       |
| `note`         | 給維護者的話，不渲染                                                                                     |
