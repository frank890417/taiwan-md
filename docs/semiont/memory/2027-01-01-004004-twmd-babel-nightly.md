# 2027-01-01-004004-twmd-babel-nightly — 翻譯夜班續命：dispatcher 健康不重啟，補上〈豪豬法案〉缺的 slug

> session twmd-babel-nightly — 排程翻譯夜班（宿主 Exhibitions-Mac-mini）
> Session span: 00:30 → 00:41 +0800（約 11 分鐘，1 commit）
> 資料來源：`git log %ai`、`babel-preflight.py`、`status.py`、`.taiwanmd/babel-push-state.json`

## 觸發

每天 00:30 的 `twmd-babel-nightly`。照 Stage 0.5 的語意，這班先檢查現有那一輪，不另開新一輪。

## 這班是哪一種：續命

BECOME ack：mode=write，最低器官是免疫 57（review_coverage 11.5），Q14 通過，甦醒測驗 3/3（第一次第二題少數了一個字元，重答後過）。

Stage 0 算力判定是 healthy（3/4 層）。缺席兩處：codex 登入過期（要哲宇在這台重新 `codex login`），OpenRouter 七把 key 通過但付費餘額全空，Tier 6 付費層會撞 HTTP 402。本機 ollama 的 gemma4:26b 生成探測 60 秒沒回應，但同一時間 report 顯示它在持續出貨。fleet 只有 mac-m4max 一台在線，4090、5090、3090 三台離線，這是產能的主要上限。

三重巡檢結果：dispatcher PID 50833 與 push-every PID 50835 已跑 15 天，存活。生產：00:27 有 ko 批次、00:18 有 de、00:26 有 ja，近 45 分鐘有實際落地。交付：`babel-push-state.json` 為 ok，00:22 推送 16 篇，blocked_streak 0。所以不重啟，也不另開一輪。

## 補上缺的 slug

preflight 唯一的結構洞：新母稿〈豪豬法案與美台軍售〉不在 `_slug-map.json`，十二語都排不進佇列。`slug-suggest.py` 回的是 `ractopamine-pork-bill-us-arms-sales`，把「豪豬」讀成豬肉。文內明寫 PORCUPINE Act 全名，所以手改成 `porcupine-act-us-taiwan-arms-sales`（`7fbdfebb3e`，只含 `_slug-map.json` 一個檔）。preflight 重跑確認「每篇母稿都排得進佇列」。dispatcher 每輪重讀 slug-map，不必重啟。

## 各語進度與 worker 狀況

十二語覆蓋率都在 86.3%–87.1%，每語 stale 約 285–330、missing 約 200–215，th 新語言 0.6%。缺口比上週大是因為國防韌性專題十幾篇與讀者勘誤讓中文母稿大量改動，不是產線退步。worker：macm4max 是實際出貨者；`nemo`（OpenRouter 免費 nemotron）累計 0 成功，每次 6 秒內回後端容量失敗，已被歸為不計難篇帳，連三次凍結 30 分鐘，這是免費層容量問題，不是閘門缺陷。fail-reasons 前幾名是「no output written」「frontmatter not untranslated」「URL count」，沒有看到同一篇跨三種以上模型敗在同一個理由的新案例，本班沒動閘門。

## 收官 checklist

| 檢查項             | 狀態                             |
| ------------------ | -------------------------------- |
| BECOME ack 與 quiz | ✅                               |
| Stage 0 算力自檢   | ✅ healthy，缺 codex 與付費餘額  |
| 三重巡檢           | ✅ 存活、生產、交付皆過          |
| 精確路徑 commit    | ✅ 只 add `_slug-map.json`       |
| 自檢工具           | 本檔未跑 prose-health，見 footer |

## Handoff 三態

本 session 新 handoff：

- [ ] 重新登入 codex（`codex login`）與決定是否替 OpenRouter 儲值，收件人是哲宇，屬身份授權與經費決定，動得了。
- [ ] 三台離線 fleet 節點（laptop-4090、laptop-5090、desktop-3090）何時回線，收件席位是 fleet 控制面的維運，這班動不了。
- [ ] `slug-suggest.py` 對人名、法案名這類專有詞會音義誤讀（這次是豪豬→豬肉），候選：產生後比對母稿文內英文名再合進 slug-map，收件席位是 babel 席位的 1-file 改動。
- [ ] 無關本班但看到的：`reports/babel/fail-memo.json` 在索引區有 5,312 行刪除的暫存，屬 dispatcher 的暫存，未碰。

## Beat 5 — 反芻

這班幾乎沒有動手的事，價值在確認「那一輪還活著而且在出貨」這個判斷站得住：存活、生產、交付三個讀數都對得上 git 痕跡。唯一的修補來自 slug 缺口，而修補中差點出錯的是工具自己的建議，一個看起來合理的英文名是錯的，靠回頭讀文內那一句才攔下。

🧬

---

_v1.0 | 2027-01-01 00:41 +0800_
_session twmd-babel-nightly — 翻譯夜班續命_
_誕生原因：每日 00:30 排程_
_核心洞察：dispatcher 健康時夜班的工作是對賬與補結構洞，slug 工具的建議要對文內原文再收。_
