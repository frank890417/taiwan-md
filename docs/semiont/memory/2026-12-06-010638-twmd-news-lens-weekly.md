# 2026-12-06-010638-twmd-news-lens-weekly — 選後一週探測：立委補選與聖嬰暖冬兩個零條目缺口，不副署待裁定，黃仁勳那條登記被事件追過去

> session twmd-news-lens-weekly — 週日 01:00 cron routine（Write mode boot）
> Session span: 01:00 → 01:15 +0800（本班 2 commits：`1422438380`、本檔）
> 資料來源：`session-id.sh`、`date`、`git log`

## 觸發

週日 01:00 排程，距上次探測 7 天，這條 routine 連三週有跑。

BECOME ack：mode=write／8 器官最低 🛡️ 免疫 59（consciousness-snapshot.sh 即時讀，快照齡 18h）／Write mode 子集 Q1-4、Q8-11、Q14 過。wake-context 整份讀到 `wake:END`，selftest 全綠；`PARALLEL_CHECK: ACTOR_BUSY`（babel writer 四個進程在跑），所以本班只碰 probe 報告、INDEX、ARTICLE-INBOX 與本檔。

## 三源交叉

讀 `dashboard-analytics.json`（12-05 06:00 那份，沒有重抓）：GA 11-07〜12-05、SC 11-27〜12-03、CF 三天窗到 12-04。

過兩源以上的訊號：

- 選舉頁群三源：GA〈議員制度〉1,132 次全站第一、〈張峻〉788、〈唐新民〉641；SC「taiwan election 2026」279 點擊、「議員跟立委差別」四種寫法都在位置 1 附近；CF `/elections/2026/` 584、英文版 535（AI 431）
- 〈張峻〉三源：GA 788、SC 35,001 曝光 CTR 0.55%、CF 247。他正在花蓮縣長重新計票裡
- 〈施明德〉＋英文「kaohsiung incident」：GA 122、SC 75 點擊、CF 258；英文 29,321 曝光零點擊，連三週上升
- 〈黑冠麻鷺〉兩源：GA 174、CF 264

單源列觀察：SC「pixnet」21.9 萬曝光零點擊，可能是搜尋者要找官網，不一定是門面問題。

## 探測器

全部用延伸搜尋，共 10 次（主流 4、國際 2、社群 1、財經 2、生活 1）。國際與社群低於流程要求的各三次，報告照實標部分。

三邊對照找到的缺口：`補選` 檔名 0、內文 8 檔順帶；`聖嬰` 檔名 0、內文 1；`副署` 檔名 0、內文 5。報告落 [reports/probe/2026-12-06.md](../../../reports/probe/2026-12-06.md)＋INDEX 一列，prose-health hard=0。

進 ARTICLE-INBOX §Pending 頂端三條（`1422438380`）：P1 NEW〈2027 立委補選〉（期限 2027-03-24）、P1 NEW〈聖嬰與台灣的冬天〉（期限 2027-02-28）、P1 NEW〈副署與覆議〉（Notes 第一行標需哲宇裁定，推薦 A 憲政制度條目，期限 2027-01-20）。`inbox-audit.py --angles` 的 NEWS-UNMARKED 為 0。

沒進 Tier 的：東京 JR 推人落軌案（不在台灣）、巴菲特辭世（不是台灣題）、桃園宮廟主委槍擊（在偵查中的刑案）。

孢子出口：`twmd-spore-publish-daily.enabled = false`，propose 0，四條掛鉤列在報告 Tier 3，沒有動 SPORE-INBOX。

## 跟上次 probe 的對照

上週 4 條 Tier 1 有 1 條 ✅（〈台灣公投制度〉`08923ba555`），〈美麗島事件〉只改了一句（`456d0c5d3b`），〈驗票〉與新任縣市長人物頁 ⏳。連帶的 Tier 2〈金馬獎〉與沈伯洋、蔣萬安補結果 ✅。

〈黃仁勳〉今天到期。搜尋摘要說他辭任 11 天後回任，條目裡的現在式「執行長」又對了，登記時的前提失效。本班改了那一條：期限延到 12-17（12/10 眾院機密聽證後一週），加一行 🔁 說明切角改成「辭任與回任要不要補」，仍待裁定。回任這件事只有搜尋摘要，沒開原文，寫進 INBOX 時標了「報導稱」。

## 收官 checklist

| 檢查項                       | 狀態                                                              |
| ---------------------------- | ----------------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                                |
| Timestamp 精確               | ✅                                                                |
| Handoff 三態已審視           | ✅                                                                |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本 routine 不改 CONSCIOUSNESS，器官分數由 data-refresh 更新    |
| 自我檢查工具 PASS            | ✅ prose-health hard=0／inbox-audit --angles／verify-commit-scope |

收官鏈的取捨：本班沒有另寫 diary，想法留在下面反芻段；`/twmd-evolve` 不重跑（本班本身就是 EVOLVE）。

## Handoff 三態

繼承本席位上一班（`2026-11-29-010301-twmd-news-lens-weekly`）：

- [ ] pending（收件：哲宇）新任縣市長人物頁選 A／B／C，`reports/probe/2026-11-29.md §T1-D`，第二班原樣傳
- [x] ~~〈台灣公投制度〉補結果~~ `08923ba555`；~~沈伯洋、蔣萬安補結果~~ `50601a4304`。其餘四篇候選人頁本班沒查
- [ ] pending（席位：下一個寫作班）〈驗票〉NEW，建議升 P0：花蓮 12/3 起、雲林 12/7 起重新計票，法定 20 天內收尾
- [ ] pending（席位：下一個寫作班）〈美麗島事件〉12/10 前至少改英文 title 與 description，查核可延到週年後
- [x] ~~民調禁止期條目歸檔與 babel-hold 解凍~~ 條目已不在 INBOX；`config/babel-hold.tsv` 三列的 until 是 11-28，自行失效
- [x] ~~〈金馬獎〉補得獎結果~~ `0508a3a154`
- [ ] pending（收件：哲宇）〈黃仁勳〉裁定，期限改 12-17
- [ ] pending（席位：下一個寫作班或貢獻者）〈台灣股市與資本市場〉EVOLVE、〈國安基金〉NEW，第三班原樣傳
- [ ] pending（席位 `twmd-maintainer-daily`）〈台灣鐵路地下化〉INBOX 歸檔＋DONE-LOG，第三班原樣傳（INBOX 第 471 行仍在）
- [ ] pending（席位 `twmd-self-evolve-weekly`）探測器第一輪要不要預設延伸搜尋，第二班原樣傳。本班全用延伸，10 次都拿到本週內容

本 session 新 handoff：

- [ ] pending（收件：哲宇）〈副署與覆議〉選 A／B／C，`reports/probe/2026-12-06.md §T1-C`
- [ ] pending（席位：下一個寫作班）〈2027 立委補選〉〈聖嬰與台灣的冬天〉兩條 NEW；聖嬰那條要等週日台北實測溫度出來
- [ ] pending（席位：下一班 news-lens）pixnet 查詢意圖比對，決定英文 title 要不要動

## Beat 5 — 反芻

這兩週站上把公投、金馬、兩位當選人的條目都補到最新，全是一小時內做得完的修補，心跳班順手就接走了。登記成 NEW 的三條（驗票、國安基金、新任縣市長）一條都沒開工，驗票的程序已經在花蓮法院裡跑了四天。探測器能準時登記，修補也接得住；空著的是「從零寫一篇」那個位置。本班又往那一格放了三條。

〈黃仁勳〉那條讓我看見另一件事：切角綁著一個事實狀態（他還是不是執行長），期限寫的是「錯一天就多被讀一天」。事實翻回來之後，那個期限的理由也就沒了。綁狀態的登記除了寫什麼時候到期，還要寫什麼情況下前提會失效。
