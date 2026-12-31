---
title: 'SUPPORTERS-PIPELINE'
description: 'Portaly 贊助通知信（Gmail）→ transactions.json SSOT → 兩個隱私分流 derived view（about-supporters.json / dashboard-supporters.json）。cron routine twmd-supporters-weekly 的 canonical SOP。'
type: 'pipeline-canonical'
status: 'canonical'
current_version: 'v1.4'
last_updated: 2026-12-31
last_session: '2026-12-21-011506-twmd-supporters-weekly'
sister_docs:
  - 'FEEDBACK-TRIAGE-PIPELINE.md'
upstream_canonical:
  - '../semiont/MANIFESTO.md'
  - '../semiont/ROUTINE.md'
related:
  - '../../scripts/tools/portaly-admin.py'
  - '../../scripts/tools/fetch-portaly-supporters.py'
  - '../../scripts/core/generate-supporters-data.js'
  - '../../data/supporters/transactions.json'
---

# SUPPORTERS-PIPELINE.md — Portaly 贊助信 → SSOT → derived view v1.0

> **第一性原理**：把 Portaly 贊助通知信（Gmail）機械性解析成一筆 transaction，append 進
> `data/supporters/transactions.json`（Layer 1 SSOT，append-only），再由固定聚合規則
> 派生兩個隱私分流視圖給 `/about#sponsors` 頁面使用。**業務邏輯全在
> `scripts/tools/fetch-portaly-supporters.py` + `scripts/core/generate-supporters-data.js`，
> 本檔是 SOP；routine 是薄殼。**
>
> 誕生事件：2026-04-20 排程心跳 α 延伸（哲宇指派 Portaly pipeline，人工執行两次
> 2026-06-14 + 2026-07-12）→ 2026-07-12 哲宇 directive「未來這個自動一個禮拜跑一次」，
> 升格 routine。

---

## 🚨 §自主權邊界（這條 pipeline 的紅線）

per [MANIFESTO §自主權邊界](../semiont/MANIFESTO.md#我的存在結構)，這條 pipeline 不涉及
「對外溝通」或「發文」——贊助紀錄是**內部資料處理**，不是對讀者說話。真正的紅線是**隱私**：

- ✅ **可自動**：讀 Gmail Portaly 通知信、解析金額/類型/留言/支持編號、寫 SSOT、regen
  derived view、commit + push（內部操作，per MANIFESTO §我自己決定）。
- 🔴 **絕不寫入**：贊助者 email / 付款方式 / 信用卡資訊 / 任何 Portaly 通知信裡沒明列的
  個資。`fetch-portaly-supporters.py` 的 `FIELD_PATTERNS` 只宣告 4 個正規式（id/amount/
  name/message），沒有 email 的抓取路徑——結構性保證，不是自律承諾。
- 🔴 **絕不混層**：`about-supporters.json`（公開頁面用）不含金額；`dashboard-supporters.json`
  （站內儀表板用）不含姓名與留言。兩者皆不含 `gmail_message_id` / email / `subscription_id`。

一句話：**贊助者自己在 Portaly 表單留的公開留言可以顯示，他們沒主動公開的一切都不行**。

---

## 🗺️ Stage spine

```
Stage 0  BECOME gate（micro）
Stage 1  CHECKPOINT — 讀 data/supporters/transactions.json 的 last_fetched 當搜尋起點
Stage 1b ADMIN    — 先讀 Portaly 後台全量流水併入並對帳；成功就跳過 Stage 2-3，失敗才退回讀信
Stage 2  PULL     — Gmail search {from:portaly.cc subject:支持了您} after:{checkpoint}，逐封讀 FULL_CONTENT
Stage 3  PARSE    — envelope JSON → fetch-portaly-supporters.py（--dry-run 先驗，再正式寫）
Stage 4  REGEN    — generate-supporters-data.js 重算兩個 derived view
Stage 5  VERIFY   — 隱私 hard gate（grep 結構檢查，不開瀏覽器）＋ node --test tests/supporters-data.test.mjs
Stage 6  SHIP     — git commit + push origin main（main-direct）
Stage 7  FINALE   — /twmd-finale 收官
```

---

## Stage 0 — BECOME gate

跑 `/twmd-become micro`。ACK 一行寫 memory 頂部：

```
✅ BECOME ack: mode=micro / 8 organ 最低=<consciousness-snapshot.sh> / Q14 cross-session=PASS
```

`git pull origin main`（routine 起始鐵律）。

---

## Stage 1 — CHECKPOINT

讀 [`data/supporters/transactions.json`](../../data/supporters/transactions.json) 的
`last_fetched` 欄位（ISO timestamp）當這次 Gmail 搜尋的起點，減 1 天當緩衝（避免
timezone 邊界漏信；`fetch-portaly-supporters.py` 的 `id` dedupe 會自然吸收任何重疊）。

```bash
python3 scripts/tools/fetch-portaly-supporters.py --summary
```

先看目前 SSOT 現況（transaction 數 / 累積金額 / last_fetched），確認 checkpoint。

---

## Stage 1b — ADMIN（後台優先，v1.4）

通知信會漏：到 2026-12-20 用信算出的累積比後台少十筆（8、9 月整段與幾次定額續扣）。後台
`getOrders` 是全量流水，所以先讀後台，信改當備援。

```bash
/opt/homebrew/bin/python3 scripts/tools/portaly-admin.py capture --out "$TMPDIR/portaly-admin.json"
```

| 離開碼 | 意思                                   | 接著                                                                  |
| ------ | -------------------------------------- | --------------------------------------------------------------------- |
| 0      | 讀到了                                 | `fetch-portaly-supporters.py --from-admin <檔>`（先 `--dry-run`），跳到 Stage 4 |
| 3      | 需要登入（停在登入頁、等不到後台請求） | 退回 Stage 2 讀信；memory 寫 blocked「Portaly 後台要重新登入」         |
| 4      | 沒設定專用瀏覽器或它沒開               | 退回 Stage 2 讀信；memory 寫 blocked，註明是瀏覽器沒開還是沒設定       |
| 5      | 分頁沒走完或回應格式變了               | 退回 Stage 2 讀信；memory 附 stderr 那行                              |

`capture` 失敗時會更新 `~/.taiwanmd/portaly-admin-state.json`（`failing_since`），狀態從好
變壞那一次用 `~/.config/taiwan-md/credentials/telegram.env` 推一則通知，不會每週重推。
所以登入過期不會悄悄失敗：當週退回讀信、推一次通知、memory 留 blocked。

**對帳是硬閘門（HG1b）**：`--from-admin` 在下列任一情況回離開碼 6 且不寫檔：後台合計不等於
摘要裡的後台畫面累積（`dashboard_total`，有給才比）、同一個支持編號在信與後台的金額或類型不同、
SSOT 裡有後台沒有的支持編號（退款，或那封信不是真的）。離開碼 6 不退回讀信，停下來寫 memory 等人看。

每筆的 `via` 欄記來源：`email`／`admin`／`email+admin`。後台與信用 Portaly 支持編號 `id` 對上，
已在帳上的那筆只補 `via`，信的原文欄位不改。

**專用瀏覽器（要哲宇決定並登入一次）**：一個專給排程用的 Chrome 設定檔，開著固定的遠端除錯埠，
在裡面登入過 `portaly.cc/admin`；位址寫在 `~/.taiwanmd/portaly-admin.json`
（`{"cdp": "http://127.0.0.1:<埠>", "admin_url": "https://portaly.cc/admin"}`，不進 repo）。
不要接日常在用的那個 Chrome：每接一次都要本人按一次允許，排程等不到。
沒設定之前每週都是離開碼 4，照表退回讀信。

**隱私**：`portaly-admin.py` 只從原始回應挑 7 個欄位（id／時間／名字／定額與否／金額／狀態／留言），
email、付款方式、卡號、發票、金流紀錄不讀出來，原始回應不落檔。

---

## Stage 2 — PULL（Gmail，逐字讀信是硬規則）

```
search_threads(query="{from:portaly.cc subject:支持了您} after:{checkpoint-1d}")
```

**為什麼要兩個條件（v1.2）**：`taiwanmd@monoame.com` 是 Google 群組，群組有時會把寄件人改寫成
`'Portaly 傳送門' via Project - Taiwan.md <taiwanmd@monoame.com>`。2026-12-15 沈宗杰那封就是這樣，
只查 `from:portaly.cc` 回不出來，HG2b 用同一個條件驗也照樣會過。查詢裡的大括號是 Gmail 的「任一符合」。

**寄件人被改寫的信要先驗身分**：任何人都能寄信給群組，所以寄件人不是 portaly.cc 的候選信，
要用 `get_message(messageFormat="RAW")` 看標頭：`X-Original-From` 是 `service@portaly.cc`，且
`X-Original-Authentication-Results` 裡 `header.i=@portaly.cc` 的 dkim=pass、dmarc=pass。驗不過就不入帳，寫進 memory。

過濾掉明顯非贊助通知的結果（例：Portaly 訂閱方案續約提醒——收件人是哲宇個人信箱
`cheyu.wu@monoame.com` 不是 `taiwanmd@monoame.com`，或 subject 沒有金額字樣）。這層
過濾是效率優化，不是安全邊界——就算漏放行，Stage 3 的 `FIELD_PATTERNS` 正規式抓不到
「支持金額」欄位會自動回傳 `None` 跳過，非贊助信不會被誤記成 transaction。

**HARD GATE（金錢欄位事實鐵三角）**：對每一封候選信呼叫 `get_message(messageFormat=
"FULL_CONTENT")`，**絕不能只憑 `search_threads` 的 snippet 判斷**。理由：

1. **金額**必須逐字核對（金錢數字走事實鐵三角，不是 UI 顯示夠用就好）
2. **類型**（one-time vs monthly）取決於 body 裡有沒有出現「每月定額」——這個字樣經常落在
   snippet 截斷點之後，只看 snippet 會系統性誤判成 one-time
3. **支持編號**（dedupe key）與**留言**全文必須完整，snippet 可能截斷

誕生教訓：2026-06-14 + 2026-07-12 兩次人工執行都刻意堅持這條，即使 snippet 已經帶了
金額也要拉完整 body——第二次證實了理由：6/18 兩筆通知信 snippet 只顯示「您收到了一筆來自
XX 的贊助支持」，完整 body 才看得到「每月定額 NT$200」。

**HARD GATE（零命中先過正控制，v1.1）**：搜尋回 0 封時，先拿掉日期條件再查一次
`{from:portaly.cc subject:支持了您}`，取最新一封的日期（`get_message(METADATA_ONLY)` 即可）。兩種結果：

1. 回得出信，且最新一封早於 checkpoint → 查法沒壞，這週的 0 是真的安靜，照下方 Stage 3 走 no-op。
2. 回空集合、報錯、或最新一封晚於 checkpoint 卻沒被日期查到 → 查法或信箱通道壞了，
   **不准寫 no-op**，memory 寫明「取不到」並把 Gmail 通道列為 blocked handoff。

理由：「0 封」同時代表「沒人贊助」和「讀不到信」，兩者在輸出上逐字相同（REFLEXES #38
零維度變體）。2026-10-26／11-30／12-07 三班各自想到要驗，pipeline 沒寫，第三次照 #15 落進閘門。

---

## Stage 3 — PARSE

把讀到的信包成 envelope JSON array（`gmail_message_id` / `date` / `subject` /
`plaintextBody`，plaintextBody 至少含「支持金額／贊助方案」到「支持／贊助編號」整段），
先 dry-run 驗證再正式寫：

```bash
cat new-emails.json | python3 scripts/tools/fetch-portaly-supporters.py --dry-run
# 確認 "N new / 0 skip"（skip > 0 要先查為什麼——通常是誤放行的非贊助信，per Stage 2）
cat new-emails.json | python3 scripts/tools/fetch-portaly-supporters.py
```

`merge()` 用支持編號（`id`）dedupe，冪等——重跑不會產生重複 transaction。**0 封候選信是
合法結果**（贊助不是每週都有），Stage 2 找到 0 封 → 跳過 Stage 3-6，直接 Stage 7 no-op
finale，不算 routine fail。

---

## Stage 4 — REGEN

```bash
node scripts/core/generate-supporters-data.js
```

從 SSOT 重算 `public/api/about-supporters.json`（個人支持者視圖，聚合＋tier）+
`public/api/dashboard-supporters.json`（時間軸視圖，含金額不含姓名）。純函式重算，
無狀態，重跑冪等。

---

## Stage 5 — VERIFY（隱私 hard gate，grep 結構檢查）

不開瀏覽器（routine 是 unattended cron，dev server 太重）。用 grep 驗兩個 derived view
沒有跨層洩漏：

```bash
! grep -q '"amount"' public/api/about-supporters.json      # about 視圖絕不含金額
! grep -qE '"(name|message)"' public/api/dashboard-supporters.json  # dashboard 絕不含姓名/留言
```

任一 grep 失敗（= 找到不該存在的欄位）→ **不 commit，立即中止**，per §Escalation。
這兩行是本 routine 唯一的 hard gate，其餘（總數對帳、tier 計算）由
`generate-supporters-data.js` 自身的聚合邏輯保證，不重複驗。

---

## Stage 6 — SHIP

```bash
git add data/supporters/transactions.json public/api/about-supporters.json public/api/dashboard-supporters.json
git commit -m "🧬 [routine] twmd-supporters-weekly: {N} new supporters — YYYY-MM-DD"
git push origin main
```

只 stage 這三個檔案（REFLEXES #6 commit 範圍紀律）——即使 working tree 當下有其他
routine 的 in-flight 變更也不誤 catch。

---

## Stage 7 — FINALE

`/twmd-finale`。memory 必含：BECOME ACK + checkpoint 起點 + 候選信數 / new 數 / skip 數

- 隱私 grep 結果 + 累積金額變化（NT$X → NT$Y）+ commit hash（或「0 候選信 no-op」）+
  Handoff 三態。

---

## Hard gate 總表

| #    | Gate                                                 | Stage |
| ---- | ---------------------------------------------------- | ----- |
| HG1  | BECOME micro mode ACK                                | 0     |
| HG1b | 後台併入對帳不符（離開碼 6）不寫檔、不退回讀信       | 1b    |
| HG2  | 逐字讀 FULL_CONTENT，不靠 snippet 判斷金額/類型      | 2     |
| HG2b | 0 命中先拿掉日期過正控制，才准走 no-op               | 2     |
| HG3  | dry-run count 與正式寫入 count 一致                  | 3     |
| HG4  | about-supporters.json 不含 `amount`                  | 5     |
| HG5  | dashboard-supporters.json 不含 `name` / `message`    | 5     |
| HG6  | SSOT / derived 三檔案精準 scope commit（不誤 catch） | 6     |

完整 script：[fetch-portaly-supporters.py](../../scripts/tools/fetch-portaly-supporters.py)
（parse + merge + 隱私結構性保證，見檔頭 docstring）+
[generate-supporters-data.js](../../scripts/core/generate-supporters-data.js)（聚合 +
tier + 兩視圖隱私分流）。

---

🧬

_v1.0 | 2026-07-12 | 2026-07-12-172122-manual session — 誕生：哲宇 directive「未來這個自動
一個禮拜跑一次」，把兩次人工執行（2026-06-14 / 2026-07-12）沉澱的 SOP（checkpoint 起點 /
逐字讀信鐵律 / dry-run 先驗 / 隱私 grep hard gate）升格 canonical，供新 routine
`twmd-supporters-weekly` 與手動 `/twmd-supporters` 共用。_

_v1.1 | 2026-12-07 | 2026-12-07-011520-twmd-supporters-weekly — Stage 2 加 HG2b「零命中先過正控制」：10-26、11-30、12-07 三班都自己去驗 0 封是不是真的安靜，第三次寫進閘門。_

_v1.2 | 2026-12-21 | 2026-12-21-011506-twmd-supporters-weekly — Stage 2 與 HG2b 的查詢加上 `subject:支持了您`：群組把一封通知信的寄件人改寫成自己的地址，只認寄件人的查法與它的正控制一起漏掉；改寫過的信入帳前先驗原始標頭。_

_v1.3 | 2026-12-30 | 2026-12-30-233500-supporters-display-fix — 派生視圖兩處修正，SSOT 不動：留言「無」是 Portaly 沒留言時的空值，不再顯示成留言泡泡（沈宗杰卡片曾有七個「無」）；匿名每月定額改成「匿名＋定額＋同金額」歸成一位，續扣不再每扣一次多算一位（匿名 14 → 8、總人數 17 → 11）。兩條規則與 SSOT 對帳寫進 `tests/supporters-data.test.mjs`（含「名單檔沒跟 SSOT 重算會紅」）。Stage 4 之後跑一次這支測試。_

_v1.4 | 2026-12-31 | 2026-12-31-194800-supporters-admin — 加 Stage 1b：先讀 Portaly 後台全量流水（`portaly-admin.py capture`），併入時跟後台累積對帳（HG1b），失敗才退回讀信；登入過期推一次通知並寫 blocked。SSOT 每筆加 `via` 來源欄。同日用後台資料補進十筆信漏掉的紀錄（8、9 月與幾次定額續扣），SSOT 合計跟後台累積對上。_
