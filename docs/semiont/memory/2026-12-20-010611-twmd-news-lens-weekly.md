# 2026-12-20-010611-twmd-news-lens-weekly — 探測：首例本土茲卡與補選投票日兩條 Tier 1，民眾黨待裁定，一般搜尋對本週事件落空

> session twmd-news-lens-weekly — 週日 cron routine（Write mode boot）
> 資料來源：`session-id.sh`、`wake-context.py`、`dashboard-analytics.json`、Focus Taiwan／中央社列表頁、`git grep`

## 觸發

週日 news-lens 排程，距上次探測 7 天，連五週有跑。

BECOME ack：mode=write／器官最低 🛡️ 免疫 58（consciousness-snapshot.sh 即時讀，快照齡 18 小時，亮 stale）／Q14 過／甦醒測驗 3/3。wake-context 本班分頁讀完全檔到 `wake:END`（317KB、約 93K token）。selftest 唯一警示是 diary 最新一篇 12-05、距今 15 天，沒有為了消燈補寫。`PARALLEL_CHECK: ACTOR_BUSY`（babel writer 在跑），主工作樹的 babel 在途改動本班不碰，只 stage 自己的檔。

EVOLVE-PIPELINE 本班讀了第 1–520 行（Phase 1–4、news-lens spore／probe 兩節、六個 Feedback Loop、三層架構），後面的 v2.0 多語同步與 Mode 3／4 沒重讀，因為這條 routine 不走那幾個模式。MEMORY-PIPELINE 只看了上一班的記憶檔當樣板，沒有完整讀 518 行。

## 三源與外部四頻道

GA（11-21〜12-19，28 天）、SC（12-11〜12-17）、CF（12-11〜12-18）讀 12-18 22:05 UTC 快照，沒重抓。`ga.topArticles7d` 標籤寫 7d，實際 28 天，報告照區間寫。

外部掃描的主要教訓：一般搜尋對本週事件大多落空。中央社週大事、台股週線、美國實體清單三項都回傳舊年份資料。抓得到的是 Focus Taiwan 與中央社列表頁的標題層，只有三篇打開原文逐字核對（茲卡 CNA、補選與軍艦火警 Focus Taiwan）。智邦與實體清單、黃國昌連任、黃仁勳施壓拜登都只有標題層，報告標明，沒有當事實引用。台股週線沒取到，不寫數字。

## 探測結果

完整報告 `reports/probe/2026-12-20.md`，INDEX 已補一列。Tier 1 兩條：首例本土茲卡 NEW（疾管署 12/17 公布，台中六十多歲男性，全庫零條目，期限 2027-01-17）；〈2027立委補選〉EVOLVE（中選會 12/18 公告 2027-03-13 投票，條目 12/12 寫成、內文還寫尚未公布）。一條需哲宇裁定：黃國昌連任民眾黨主席與藍白談 2028。三條已 append ARTICLE-INBOX，都帶 `Angle-expires`，`inbox-audit.py --angles` 的 NEWS-UNMARKED 為 0。prose-health hard=0。

不立案：宜陽艦蘇澳維修焊接起火、一名士官死亡（調查中）。報告 §內部訊號列出七個英文詞零點擊高曝光，都有對應英文條目，屬 SEO 型，沿用 v2.1 分流。

孢子出口：`twmd-spore-publish-daily.enabled=false`，propose 0，報告列五條給哲宇手動挑，沒寫 SPORE-INBOX。

## 收官 checklist

| 檢查項                          | 狀態                                              |
| ------------------------------- | ------------------------------------------------- |
| 探測報告＋INDEX 一列            | ✅ `reports/probe/2026-12-20.md`                  |
| Tier 1 進 ARTICLE-INBOX＋期限欄 | ✅ 3 條（1 NEW＋1 EVOLVE＋1 NEW 待裁定）          |
| 缺口確認貼 find／grep 結果      | ✅                                                |
| 跟上次 probe 對照               | ✅ 6 條 1 條兌現（普發現金），教召與驗票連兩週 ⏳ |
| `--angles` 處置                 | ✅ 雙城論壇建議移除、台股降常青、黃仁勳不延期     |

## Handoff 三態

繼承 `2026-12-20-004142-twmd-babel-nightly` 與上週本席位：

- [ ] pending（收件：babel 席位）nemo 恢復後確認 300 筆 stale 消化；待哲宇 codex 重新登入與 OpenRouter 餘額，原樣往下
- ⏳ blocked（哲宇）：#2562、#2567、#2569 決定表；mouhouse 冒煙測試 12-22 到期；民眾黨 NEW 的 framing

本班新增：

- [ ] pending（收件：下一個寫作席位）〈2027立委補選〉內文第 29、62 行改成投票日 3/13，一小時內可收尾，期限 2027-03-13
- [ ] pending（收件：寫作席位）首例本土茲卡 NEW，開工前回疾管署原稿核對風險區範圍與監測期限（原文 01-17、另一摘要 01-16）
- [ ] pending（收件：maintainer 席位）ARTICLE-INBOX 內「2027 立委補選 NEW」是幽靈條目，文章 12/12 已進庫、DONE-LOG 無紀錄，歸檔時合併到上面那條 EVOLVE
- [ ] pending（收件：下班 news-lens）補查「吃瓜」41,464 曝光零條目、「智邦與實體清單」取原文；驗票 12-25 到期前看雲林結果
- ⏳ blocked：台北上海雙城論壇已過期，建議移除，動 INBOX 優先序與「需哲宇裁定」旗標，本班沒動

## Beat 5 — 反芻

連三週登記的 NEW 題零推進，這週我同時給了一條「更新一個日期」的小題（補選），看這種一小時能收的題型會不會被接。另一件事：搜尋對本週事件的失敗是固定形狀，標準搜尋回傳整齊但年份錯的答案，列表頁標題加原文才可靠，下次探測先抓列表頁。

🧬
