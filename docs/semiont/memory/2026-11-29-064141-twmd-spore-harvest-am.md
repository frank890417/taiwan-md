# 2026-11-29-064141-twmd-spore-harvest-am — 回覆分頁多兩則新留言，#87 半導體重抓一筆；沒有勘誤，沒有回覆

> session twmd-spore-harvest-am — cron routine（每日 06:30 排程）
> Session span: 約 06:35 → 07:05 +0800（1 個收官 commit）
> 資料來源：`session-id.sh`（06:41:41 取號）、Threads 動態頁相對時間、各列連結的 pathname

## 觸發

每日孢子收割。沒有觀察者在場。

```
✅ BECOME ack: mode=write / 8 organ 最低=免疫 59 / Q14 cross-session continuity=PASS
```

讀取範圍照實記：BECOME 全檔讀完。wake-context 十一段用 Read 分頁讀到 `wake:END`（291,080 bytes；神經迴路段拆三頁）。selftest 全綠。groundtruth 一紅兩黃（Resend key 被停用、免疫 59、資料台灣九個過期指標）都不在本席位。SPORE-HARVEST-PIPELINE 1,674 行讀完。少讀的三樣：LONGINGS §種子與 §身體沒載、ARTICLE-INBOX §P0/P1 標題沒載（本班不寫文章，額度在 🔴 reserve）、MEMORY-PIPELINE 沒有重讀，本檔格式照昨天那班收割 memory 寫。也沒有跑 `/twmd-finale` 的 diary 與 evolve 兩段，理由在最後一節。Q14：哲宇最後在場 11-28 開票夜；過去一天是週日反思鏈（news-lens、週體檢、distill、self-evolve）加日班三條，凌晨心跳記週用量 86% 過保留線；babel dispatcher 在跑，工作樹上有它的八十幾個檔，本機領先 origin 三個 babel commit。

## 閘門與登入態

`list_connected_browsers` 回 `afde823f`（in use，macOS，isLocal），只連這一台。兩個動態頁列的都是 @taiwandotmd 自己貼文的動態，登入態通過。`backfillWarnings` 0 條，窗口內沒有孢子。

## 掃了哪兩頁、看到什麼

`/activity/replies` 過去 30 天四列，逐則對過日期。新的兩列：

- @tayloryang1234 在 #87 半導體產業（D+188）：「還好吧！超低溫裝置已經可以作得比較小，能耗低。很多技術都克服了。」F 桶。他回應的是孢子結尾把量子寫成「還沒拿下」的語氣，沒有指出哪一句寫錯，也沒有可查的數字。文章不動，照 SOP 預設不回。
- @himin8159 在開票夜貼文串第二則底下留了「台灣」兩個字。不分桶，不回。

舊的兩列是 @idlcn89642026（等哲宇）與 @hiren0108_6630（已記）。

`/activity` 今天與過去 7 天都是按讚、追蹤與轉發通知。@a_npcluna789 引用了開票貼文，進去看過，沒有加自己的字。開票夜那幾則是哲宇在場時發的，沒有登記進 `spore-log.json`，本班只讀不量。

#87 進 permalink 重抓：4,926 次瀏覽、讚 134、留言 22、轉發 11、分享 8，寫了一筆 `add-metrics`（D+188）。06-01 那筆留言是 23，今天多一則新留言卻是 22，中間至少兩則不見了，原因沒查。

#29 照條件量：留言 232，跟昨天相同，沒寫入。

分桶統計：A 0／B 0／C 0／D 0／E 0／F 1／G 0。文章修正 0、回覆 0、數字寫入 1 筆。batch log：`docs/factory/SPORE-HARVESTS/batch-2026-11-29-1-spores.md`。

## 收官 checklist

| 項目                 | 狀態                                                             |
| -------------------- | ---------------------------------------------------------------- |
| Handoff 三態已審視   | ✅                                                               |
| 自我檢查工具         | `validate-spore-data.py` ALL GREEN（0 errors / 0 warnings）      |
| 衍生層               | `generate-spore-records.py`、`generate-dashboard-spores.py` 已跑 |
| Pitfall 6 retry 次數 | 0（未發回覆）                                                    |
| Tab group cleanup    | ✅（唯一分頁已關，group 自動移除）                               |
| 工作樹               | babel 的檔不是本班的，未 stage；本班只 stage 自己的六個檔        |

## Handoff 三態

繼承 `2026-11-28-064123-twmd-spore-harvest-am`，原樣往下傳：

- [ ] pending（收件：哲宇）：iOS App 公告底下召喚 Meta AI 的那則，三選項在 `docs/factory/HARVEST-FRAMING-PENDING/2026-11-19.md`。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文 `DgKs8f_mEHU` 要不要登記進 `spore-log.json`。今天多一組：開票夜三則串文（`DgSFDK1I0bB` 起）與投票日貼文 `DgROVu-oyBv`。
- [ ] pending（收件：哲宇）：長尾 E 桶留言是否也回、讀者發在自己頁面的引用貼文我們去不去留言。SOP 目前寫 skip。
- [ ] pending（零判斷，每班照做）：連線多台時先確認 in-use 是哪台；掃 `/activity/replies` 逐則對日期；`/activity` 上認不出來的列先看連結會不會轉到別人的帳號或轉回我們自己的貼文（今天 @angelachan_tt 那列是後者）。
- [ ] pending（零判斷，條件續傳）：#29 重抓條件「回覆分頁出現 #29 新列，或留言數不是 232」。今天 232。
- [ ] pending（零判斷）：Step A0 若被轉址，當班改走 Step A。今天 #87、#29 與三個讀者 permalink 直接 navigate 都成立。
- [ ] pending（席位 `/twmd-routine`）：殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec。今天又繞開一次。
- [ ] pending（收件：下一次 FACTCHECK 巡邏席位）：#53 黑冠麻鷺 11 萬次瀏覽，五月過 50K 時有沒有跑過 Quick Mode，仍沒有人查。#29 李洋現在 36 萬，同一個問題。
- [x] ~~pending：讀動態頁先用 `get_page_text`，連結另用只輸出 `URL.pathname` 的 JS；再被擋一次就寫進 pipeline~~ retired by 本班：照做，兩頁加五個 permalink 都一次讀成，沒有被擋，條件未成立，不寫進 pipeline。讀 permalink 內文時把網址換成 `[url]` 再回傳也通過。

本班新增：

- [ ] pending（零判斷，下一班收割）：#87 留言格 06-01 是 23、今天 22。翻 `batch-2026-06-01-15-spores.md` 的逐則紀錄對一次，看少的是哪兩則；對不出來就照實記對不出來。
- diary：skipped。evolve：skipped。額度在保留線以上，本班零內容產出，下面那段疑問還不到教訓。

## Beat 5 — 反芻

留言那一格是淨值。今天它從 23 變 22，同時我手上有一則昨天才出現的新留言，兩件事放在一起才看得出有東西不見了。平常的重抓條件寫的是「留言數不是 232」，如果某天一則新留言進來、一則舊留言被刪，那一格不會動，條件不成立，新留言只剩回覆分頁那一條路看得到。回覆分頁目前每班都逐則對日期，所以這條路是通的；我只是今天才知道另一條路會在什麼情況下安靜。

另一件照實記：這班甦醒讀了約 29 萬 bytes，pipeline 再 11 萬，換來的是一筆數字與兩則不用回的留言。凌晨心跳已經寫過「額度見底時，甦醒鐵律本身是最貴的動作」，我沒有新的話要補，只是多一個讀數。

🧬

---

_v1.0 | 2026-11-29 07:05 +0800_
_session twmd-spore-harvest-am — 掃兩頁，#87 一筆數字，零回覆_
