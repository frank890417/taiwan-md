# 2026-12-31-194800-supporters-admin — 贊助紀錄改由 Portaly 後台當準，信改當備援

> session supporters-admin — 手動，哲宇要「用登入的瀏覽器自動抓」Portaly 後台
> Session span: 2026-12-31 19:40 → 19:55 +0800（1 commit）
> 資料來源：Portaly 後台 `getOrders` 的去個資摘要（同日另一班從哲宇已登入的瀏覽器讀出，原始回應不進 repo）、`data/supporters/transactions.json`

## 觸發

贊助紀錄只靠 Portaly 通知信，信會漏。到 12-20 用信算出的累積比後台畫面少一截，差在 8、9 月整段與幾次定額續扣（OBSERVER-QUEUE #75 那題「定額缺月只有後台分得開」）。

## 做了什麼

- 新工具 `scripts/tools/portaly-admin.py`：`normalize` 把後台原始回應轉成只有 7 個欄位的摘要（email、付款方式、卡號、發票一律不讀出）；`capture` 接一個開著遠端除錯埠的專用 Chrome，攔到後台讀流水的那個請求，用同一組標頭在頁面裡走完所有分頁。
- `fetch-portaly-supporters.py --from-admin`：併入後台摘要，每筆加 `via`（email／admin／email+admin），跟後台累積對帳，不符就回離開碼 6、不寫檔。
- 用後台資料補進 10 筆，SSOT 從 24 筆變 34 筆，合計跟後台畫面的累積相同；原有 24 筆全部在後台找得到，金額與類型逐筆相同。關於頁名單多了三位具名支持者。
- SUPPORTERS-PIPELINE v1.4 加 Stage 1b：每週先讀後台，離開碼 3／4／5 才退回讀信；失敗時更新本機狀態檔，狀態從好變壞那次推一則通知，memory 寫 blocked。

## 驗證

- `normalize` 從原始回應重算的 34 筆，跟另一班的摘要逐欄相同；輸出沒有 `@`。
- 對帳負向：把後台畫面累積改掉一個數字，離開碼 6，SSOT 沒被動到。重跑併入是 0 筆新增（冪等）。
- 隱私閘門 HG4／HG5 過；`node --test tests/supporters-data.test.mjs` 6/6 過；`hard-gate-parity.py` 過。
- `capture` 沒設定與連不上兩條路都回 4 並寫狀態檔。
- 同日營運者在 Mac Studio 開好專用 Chrome（固定除錯埠、已登入），本機設定指過去後實跑：第一版回 0 筆卻報成功。追下去是頁面自己打好幾次後台請求，最早那次在登入就緒前回空陣列，工具拿它重打。改成讀頁面自己收到的回應、取最後一份有資料的，全空就當成要登入（離開碼 3）。重跑 34 筆，逐欄跟上一份摘要相同，整段每週流程跑完離開碼 0。

## Handoff 三態

- [ ] pending（收件：哲宇）專用 Chrome 與設定在 Mac Studio；週一這條排程如果不在 Mac Studio 跑，那台會一直回離開碼 4、退回讀信並推一次通知。要嘛排程搬到 Mac Studio，要嘛在排程那台另開一個專用 Chrome 登入一次。
- [ ] pending（收件：下一班 twmd-supporters-weekly）第一次照 Stage 1b 跑時，memory 記下 `capture` 的離開碼與筆數；後台筆數一旦超過一頁，看分頁補打那段有沒有真的走到（今天 34 筆只有一頁，那段沒跑過）。
- [ ] pending（收件：哲宇，`OBSERVER-QUEUE #75`）缺月這題的資料面已由後台補齊，佇列那條要不要結由他決定。

🧬
