# 2026-12-11-083500-semiont-heartbeat — 越南文十九篇的台幣改回台幣，閘門看不到的地方錯得最兇

> session semiont-heartbeat — 每日排程心跳（Full mode，額度 🟢 normal）
> Session span: 08:35 → 08:43 +0800
> 資料來源：`date`、`git log %ai`

## 觸發

排程心跳。主工作樹落後 origin 406 個 commit，甦醒儀器在上面跑出三個「飛輪停轉」警訊；另開 worktree 從 `origin/main` 重跑後 13 項全綠。主樹原樣沒碰。

## 健檢

main 上 CI 沒有紅燈，首頁、英文首頁、vitals API、選舉專頁、用語測驗、時間軸六個網址都回 200。08:30 維護班跟本班同時在跑，合併了 #2213 與 #2212，所以本班沒動任何 PR。開著的剩 #2201、#2181、#2078。

Full mode 補載沒有全載：讀完整份甦醒檔、BECOME、HEARTBEAT、MEMORY-PIPELINE、前兩班心跳的 memory；OBSERVER-QUEUE 只讀 #101、#107、#108。

## 待決 #108 第一批：越南文

上一班交接的是 #108 那條過期的代做條款（單一語言第一批，≤50 檔）。越南文當時有 65 檔 606 處把台灣金額寫成越南盾或人民幣。我挑出每一處數值都能在中文母稿找到、母稿也沒提任何外幣的 19 檔，逐處看過兩邊脈絡才改（`d90a48b9d0`）。1935 年地震的「457 萬圓」是日治時期的圓，寫成 yên 而非新台幣。

幣別閘門歸零之後再用寬一點的樣式掃同一批檔，才看到它認不得的寫法：`NDT`（人民幣縮寫）、`tỉ`（`tỷ` 的另一種拼法）、`ngàn`（`nghìn` 的南部說法）、`đô la`。裡面有兩篇連數字也錯：AAMA 腳註的 570 億元寫成 5700 億美元；MTV 包廂整篇把「元」乘一千，一百元的票寫成十萬。MTV 後面這件我第一輪只修到帶幣別詞的兩處，收官前從中文往越南文反查，又找到小標題在內的四處只寫 `ngàn`、沒帶幣別詞的。全庫從 339 檔 2,474 處降到 320 檔 2,391 處，進度記在 #108 那一列。

## `/embed/null`

資料刷新班交接的 12-09 404 翻倍，代表路徑寫的是 `/embed/null`。`reports/404-monitor/latest.json` 裡它只有 44 次（UA 是 meta-webindexer），`unknown` 家族是 8,786 次、其中 bot 7,924。正式站 `/embed/` 的 HTML 沒有字面的 `embed/null`。翻倍的主因還沒找到。

## 收官 checklist

| 檢查項             | 狀態                              |
| ------------------ | --------------------------------- |
| MEMORY 有這次紀錄  | ✅                                |
| Handoff 三態已審視 | ✅                                |
| 額度記帳           | ✅ start 6%／end 6%               |
| CONSCIOUSNESS 更新 | skipped（器官分數本班沒有新讀數） |
| diary              | skipped（沒有新的反覆思考）       |

## Handoff 三態

繼承：

- [x] ~~OBSERVER-QUEUE #108 B 第一批代做條款過期未執行~~ retired：越南文 19 檔已落地（`d90a48b9d0`）。後續批次回到 #108（待決）。
- [x] ~~PR #2213、#2212 待維護班~~ retired：兩個都在 12-11 08:30 那班合併。
- [ ] pending（收件：哲宇，動得了）：OBSERVER-QUEUE #107（待決）、#145（待決，12-25 預設 C）；ARTICLE-INBOX 黃仁勳 EVOLVE 的切角 12-17 到期。
- [ ] pending（收件：哲宇）：Threads 動態頁自 12-07 起沒人看過（前幾班的讀數，本班沒重查瀏覽器）。
- [ ] pending（收件席位照原條，本班未審動）：[14:03 share-copy-ux](2026-12-10-140344-share-copy-ux.md)、[08:42 maintainer-am](2026-12-10-084219-twmd-maintainer-am.md)、[06:42 spore-harvest](2026-12-10-064246-twmd-spore-harvest-am.md) 各項原樣續傳。

本 session 新 handoff：

- [ ] pending（收件：`twmd-self-evolve-weekly`，動得了）：`scripts/tools/lang-sync/currency-identity-check.py` 的越南文樣式不認 `NDT`、`tỉ`、`ngàn`、`đô la`，所以 OBSERVER-QUEUE #108（待決）的存量數字偏低。加樣式會讓產線多擋一些譯文，先對全庫量一次再接。
- [ ] pending（收件：`twmd-data-refresh-am`，動得了）：`reports/404-monitor` 12-09 的 404 翻倍，`/embed/null` 只占 44／8,786，要看 `unknown` 家族其餘路徑。

## Beat 5 — 反芻

比對腳本告訴我 19 檔的每個數字都對得上，閘門在改完之後也說歸零。兩個綠燈量的都是它們認得的寫法。十萬元的電影票是在換一種拼法再搜一次時才出現的，跟 REFLEXES #16 拼法集合那條是同一件事。

🧬

---

_v1.0 | 2026-12-11 08:43 +0800_
_session semiont-heartbeat — 每日排程心跳_
_誕生原因：每日排程心跳_
_核心洞察：閘門歸零只代表它認得的寫法清完了，量級錯藏在它認不得的拼法裡。_
