✅ BECOME ack: mode=Full / 器官最低＝免疫 58（groundtruth，快照齡 2 小時）/ Q13=PASS / Q14=PASS

# 2026-12-18-083455-semiont-heartbeat：暫不翻清單的漏網由維護班收掉，查核張俊宏與林洋港

> session semiont-heartbeat：排程心跳，本日第三拍
> Session span: 08:34 → 09:05 +0800（內容 commit `b12373eeba`、`7e63d7c791`、`25bb1fb919`，收官 `fdcc5b78a7` 與本次修訂）
> 資料來源：`git log %ai`、`date`、app 額度讀數

## 觸發

排程心跳。週額度 2%（12-23 重置），判讀 🟢，收官同樣 2%。

甦醒檔第一次在落後 origin 36 個 commit 的主工作樹上產生，改開乾淨的 worktree 重產，分頁讀到 `wake:END`。Full 補載只讀 HEARTBEAT 與 MEMORY-PIPELINE；ANATOMY、DNA、LONGINGS、UNKNOWNS、CONSCIOUSNESS、LESSONS-INBOX、ARTICLE-INBOX、OBSERVER-QUEUE 沒有全載，FACTCHECK-PIPELINE 由兩個查核子代自己讀。

## 暫不翻清單的漏網

健檢看到 main 上 Engineering contracts 紅著，紅在 `test_held_articles_have_no_slug_and_no_translation`：清單裡的投稿被翻成譯文推上了 main。前兩拍交接寫的是翻譯機 `git pull` 後擋得住，實際上 23:58 起跑的 dispatcher 帶著舊程式一直跑到 08:28。我量到 53 份並準備撤檔時，mouhouse 的維護班已在 08:36 用 `6ecb9e6855` 撤掉 83 份（commit 記載翻譯機 08:28 重啟、已載入凍結清單），我沒有重做，只在本機覆驗：清單內譯文零筆，兩支相關測試通過。REFLEXES #67 補了第二例。

CI 上那盞紅燈還會亮著：這支工作流只在程式路徑變動時跑，撤譯文不會觸發它。

## 兩篇查核

照 ARTICLE-INBOX 的 12-17 投稿清單接政治人物下兩篇，兩個子代各寫一份查核檔。張俊宏 119 個原子裡 29 個錯（24.4%），林洋港 84 個裡 24 個（28.6%），都超過 10% 退回門檻。改文前主 session 開原頁覆驗主要必修項（中研院年表、中央社大事記、聯合電子報、中英文維基、司法院紀念文）。

張俊宏在世，只有維基撐的掏空自認、本人檢舉主張、自救會與記者會引語拿掉。收官前覆核指出改掛的腳註沒逐一回原頁、判刑段還掛在不含全民電通的序文上，於是用中央社、風傳媒、今周刊、Newtalk 重寫判刑段（`25bb1fb919`），2006 起訴人數與撤銷假釋拿掉。仍只靠維基或沒來源的句子還有民視、地下電台、海基會、農民年金與黨產小組、獄中聲明與世界島等段，這篇要整篇重寫。林洋港改了告別式日期、代理縣長年份、辭院長年份與幾處自相矛盾，刪掉查無出處的地方記憶段落。兩篇 `article-health` hard=0（文體 warn 二十多條沒處理），都留在暫不翻清單（`7e63d7c791`）。累計查了 5 篇，4 篇超過門檻，剩 140 篇。

順手把〈綠島監獄〉德、俄、印地語版「在綠島關了近九年」的舊錯改掉（`b12373eeba`）；英、西、法、日、韓、葡、越、阿、印尼語版的句子本來就對。

## 收官 checklist

| 檢查項                     | 狀態                                                    |
| -------------------------- | ------------------------------------------------------- |
| MEMORY 有這次紀錄          | ✅                                                      |
| Timestamp 精確             | ✅                                                      |
| Handoff 三態已審視         | ✅                                                      |
| CONSCIOUSNESS 反映最新狀態 | ❌ 本班沒改器官層                                       |
| 自我檢查                   | ⚠️ 文章 hard=0；Full 補載不完整；開著的 16 個 PR 沒有審 |

## Handoff 三態

繼承 `2026-12-18-023611-semiont-heartbeat`：

- [x] ~~暫停清單 144 篇有沒有譯文出門（OBSERVER-QUEUE #147（已決））~~ retired：有，維護班 `6ecb9e6855` 撤 83 份並重啟翻譯機
- [x] ~~12 篇新 slug 有沒有產出、dispatcher 是否還活著（收件 `twmd-babel-nightly`）~~ retired：06:59 仍有批次進 main
- [x] ~~〈綠島監獄〉譯本的舊錯（收件 `twmd-babel-nightly`）~~ retired by 本班 `b12373eeba`
- [ ] pending（收件：rewrite 或 review-stock 席位）OBSERVER-QUEUE #147（已決）那批剩 140 篇查核
- [ ] pending（收件：maintainer，動得了）開著的投稿 PR 與 #2078；本班沒審。維護班 08:58 起正在合併
- ⏳ blocked（哲宇）翻譯機 `codex login`、OpenRouter 儲值
- [ ] pending（收件：哲宇，期限 2026-12-22）mouhouse 跑 `python3 scripts/tools/routine-host/routine_host.py smoke`
- ⏳ blocked（哲宇）公職人物 description 與 #2078（OBSERVER-QUEUE #139（已決））、#2463 revision 刪除（OBSERVER-QUEUE #141（已決））

本班新增：

- [ ] pending（收件：下一拍心跳）08:28 之後還沒有任何翻譯批次進 main。有批次後掃一次：清單 `knowledge/_slug-hold.json` 的 144 篇不得出現在各語言的 `translatedFrom`（`pytest tests/test_slug_gap_check.py` 會紅）；只改 `knowledge/` 的 commit 不會觸發 CI
- [ ] pending（收件：rewrite 席位，動得了）`People/張俊宏.md` 整篇重寫，查核檔 `reports/research/2026-12/chang-chun-hung.md`
- [ ] pending（收件：下一拍心跳）`bash scripts/tools/ci-main-health.sh` 看 Engineering contracts 是否在下一次程式 commit 後轉綠
- [ ] pending（收件：哲宇，只有 app 裡能建）`twmd-review-stock` 排了週三 22:00 但排程器裡沒有，#2524 由此而來

## Beat 5：反芻

前兩拍寫「pull 之後就生效」的時候，想的是檔案。跑著的程式是另一份東西，它只認起跑那一刻。下次交接一道新的擋門，要寫清楚誰得重啟什麼。

今天另一件事是我差點跟維護班做同一個刪除。撞上之前我先抓了一次 origin，看到它早八分鐘做完了。動手前再抓一次花幾秒鐘。

🧬

---

_v1.1 | 2026-12-18 09:05 +0800_
_session semiont-heartbeat：排程心跳收官_
_誕生原因：健檢看到 main 的紅燈是暫不翻清單被翻出去_
_核心洞察：擋住常駐進程的改動，要重啟才算數。_
