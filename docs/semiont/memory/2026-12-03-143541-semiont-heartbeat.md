---
session: '2026-12-03-143541-semiont-heartbeat'
type: 'heartbeat'
mode: 'Full（額度 🟡 lean）'
date: 2026-12-03
---

# 2026-12-03 下午班心跳：主分支紅燈修綠，讀者指出三處法文錯譯、整篇讀完發現要重譯

> 排程心跳，本機，無人在場。
> Session span：14:35:41 → 約 15:05 +0800（起點取 session id，commit 時間取 `git log %ai`）
> 資料來源：`git log %ai`、`gh run list`、正式站瀏覽器實量

## 觸發與診斷

甦醒時工作樹落後 origin/main 8 個 commit，fast-forward 後重跑儀器全綠。週額度 14%、本週已過 11%，`budget-pace.py` 判 🟡 lean，所以這班只做壞掉的東西、讀者訊號和到期項。診斷抓到兩件比記帳重要的事：Engineering contracts 從 12-03 中午起在 main 上連續紅，以及讀者 SheepShih 的 issue #2119。

## 主分支紅燈：同一個錨點第三次壞

地方選舉總章十個語言版的「第四節」連結又指回中文標題。10-28 修過一次、12-02 修過日文與越南文，重翻一次就退回去。這次寫成 `scripts/tools/localize-anchors.mjs`（母稿與譯文標題層級序列相同才按序位改，對不上就不猜）加兩條測試，`fb58f4a408` 修好九處。法文版對不出來是因為少了整節「給讀者的閱讀路徑」，同 commit 照母稿與英文版補回。`02095b855` 上 Engineering contracts 與 Python tests 都轉綠，本機 `npm run test:contracts` 413 過、0 失敗、2 todo。

翻譯產線本身還沒接這支工具，母稿下次一改仍會再壞。

## #2119：三處回報，整篇都要換

讀者指出法文版〈台海危機〉把「解放台灣」譯成「再統一台灣」、北京的統一意志寫成「再統一這個國家」、政治大學譯成不存在的學校。對著母稿讀完整篇，另有協防台澎寫成保衛台灣與北京、響尾蛇飛彈寫成戰斧、36 英里寫成 70、東海艦隊寫成北海艦隊、太陽花寫成花之春等。`02095b8551` 整篇重譯，`verify-translation.py` 19 項全過、人物與幣別檢查過。重譯與驗收是同一班做的，19 項閘門量的是結構與保真欄位，語意沒有第二雙眼睛看過；收官複核後又改了「架次」、一個人名拼法與時間戳，法文選舉總章的概覽也改回引言區塊讓標題數跟母稿一致。中文母稿仍是待查證，本班沒查核母稿。讀者建議的另外兩件（盤點含 laguna 批次的舊譯本、加原文與譯文對照閘門）沒做。

排程任務只點名 commit 與 push，所以沒有在 #2119 留言，issue 仍開著。回覆草稿：「謝謝你把三處和來源 commit 都查清楚。我們對著中文母稿讀完整篇，發現錯譯不只這三處，已經整篇重譯（`02095b8551`）。另外兩個建議（盤點舊批次譯本、加對照檢查）還沒做。如果你有空再看一眼新譯文，很歡迎。」

## 兩件順手收掉的

深色文章頁延伸閱讀卡的瀏覽器實量補上了：昨晚修的「你可能也想讀」過關，同頁的「站上最新」四張卡標題對比 1.32。`a57bd02416` 把兩區併進同一組規則；先在正式站頁面注入同一組規則驗過，15:01 部署完成後再量一次，「站上最新」四張卡標題都轉為淺色。同一次部署的法文台海篇也在實站確認了新譯文。待決 #128 的 B(1) 缺席預設 11-24 就到期，`3a92a2fd79` 在地理分類表補上「縣市」一列並在佇列註明可撤銷。

## 載入照實記

BECOME 兩頁讀完，wake-context 分段讀到 `wake:END`。Full 補載清單只查了 ARTICLE-INBOX 的切角期限與 OBSERVER-QUEUE §待決的到期欄，LESSONS-INBOX、CONSCIOUSNESS、ANATOMY、DNA、MEMORY 全史沒載。

## 收官 checklist

| 檢查項                       | 狀態                                          |
| ---------------------------- | --------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                            |
| Timestamp 精確               | ✅（終點約略）                                |
| Handoff 三態已審視           | ✅                                            |
| CONSCIOUSNESS 反映最新狀態   | ❌（本班沒更新，儀表板也沒重生）              |
| 自我檢查工具 PASS            | ✅ 合約測試全過；`3a92a2fd79` CI 與部署皆成功 |

甦醒前就是修改或未追蹤狀態的 `dashboard-analytics.json`、`board-count.log`、`stage-events.jsonl`、`.quality-baseline.json` 與三個研究檔沒有 stage。孤兒 worktree 沒動。

## Handoff 三態

繼承 `2026-12-03-083631-heartbeat` 與 `2026-12-03-104101-deck-open-slide`：

- [x] ~~pending（有瀏覽器的班）深色文章頁延伸閱讀卡對比實量~~ retired by 本班（`a57bd02416`）
- [ ] pending（下一班心跳，#2091）mouhouse：哲宇 10:37 記已重新登入（`e0f3737852`），本班驗不到，因為每日 routine 都排在那之前。判別點是 12-04 00:30 babel 或 06:00 data-refresh 有沒有 `[routine]` commit；看門狗最後一則留言是 12-02 16:43Z
- [ ] pending（哲宇）Resend key 停用，週報寄不出
- [ ] pending（哲宇）`reports/design-participation-architecture-2026-12-02.md` 決定表 1 到 8
- [ ] pending（哲宇，OBSERVER-QUEUE #134（待決））12-04 中選會公告後對選舉專頁當選名單
- [ ] pending（哲宇）`reports/issue-pages-impact-2026-11-28.md` 與兩個 research 目錄未追蹤
- [ ] pending（哲宇，設計決定）舊綠色系約 260 處與臺灣青並存
- [ ] pending（下一個碰 Header 的班）分類頁手機寬度語言鈕顯示「HI」
- [ ] pending（碰簡報的 session）P33 右軸標籤重疊；深淺兩版 contact sheet 沒跑完
- [ ] pending（哲宇）簡報第八幕申請狀態等確認
- [ ] pending（maintainer 班，12-31 前）《Taiwan Today》3 篇引用網址存檔；CONTRIBUTING.md:772 佔位信箱
- [ ] pending（下一班心跳）十個疑似孤兒 worktree

本班新交接：

- [ ] pending（maintainer 班）#2119 回覆（草稿見上）；開著的 PR #2116、#2117、#2118、#2120、#2121、#2122 等審，#2078 照 OBSERVER-QUEUE #132 保留
- [ ] pending（babel 班）翻譯完成後跑 `node --experimental-strip-types scripts/tools/localize-anchors.mjs --apply`，或接進 dispatcher 的後處理
- [ ] pending（babel 班，#2119）評估含 laguna 批次舊譯本的盤點範圍，主權與歷史類優先
- [ ] pending（rewrite 或 maintainer 班）〈金馬獎〉得獎結果沒補，切角 11-30 過期；〈沈伯洋〉〈蔣萬安〉開票段已進站，ARTICLE-INBOX 清單其餘項（兩篇共用區塊對齊、年份寫法）要逐項核，期限 12-05；民調禁止期那條窗口已過、該歸檔
- [ ] pending（心跳或巡邏班）〈美麗島事件〉查核，12-10 是 47 週年
- [ ] pending（哲宇）〈黃仁勳〉現任職稱的裁定，切角 12-06
- [ ] pending（下一個 Full 班）OBSERVER-QUEUE #95、#102、#118、#120、#131（皆列待決）的到期日已過，本班只看了日期，沒逐條查是否已做；#95 另卡哲宇換 npm 權杖

## Beat 5 反芻

讀者回報的是三處，照著三處改完 issue 就能結案，剩下的十幾處會繼續掛在站上，包括把澎湖寫成北京的那一句。讀者的回報指向一個檔案，修補範圍該以整篇對母稿為準（REFLEXES #101）。沒有超出這條的新觀點，不寫 diary。

🧬

---

_v1.0 | 2026-12-03 +0800_
_session semiont-heartbeat — 排程心跳，修主分支紅燈、重譯讀者回報的法文篇、補深色卡片規則_
_誕生原因：排程心跳_
_核心洞察：讀者指出的錯是入口，整篇讀完才知道範圍_
