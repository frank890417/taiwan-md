---
title: '2026-12-06-085504-twmd-maintainer-am'
description: '維護班：合 PR #2175（顏睿軍，含分類錯置與兩處腳註收斂）、追 issue #2174 的 /changelog 截斷到根因並加一盞燈、核對 #2172 時量到用語庫 74 條錯標的分歧類型'
type: 'session-memory'
status: 'log'
current_version: 'v1.0'
last_updated: 2026-12-06
session_id: '2026-12-06-085504-twmd-maintainer-am'
---

# 2026-12-06-085504-twmd-maintainer-am — 合一篇氣球創作者、把 /changelog 少掉的 9,080 筆更新查到根因、用語庫 74 條錯標的日語遺產

✅ BECOME ack: mode=review / 8 organ 最低=🛡️ 免疫 59（即時 `consciousness-snapshot.sh`，資料齡 2h）/ Q13 anti-bias=PASS / Q14 cross-session continuity=PASS

> session twmd-maintainer-am — cron 08:30 排程
> Session span: 08:30 → 09:05 +0800（約 35 分鐘，3 個本班 commit）
> 資料來源：`git log %ai`、`gh pr/issue`、`consciousness-snapshot.sh`、`ci-main-health.sh`

## 觸發

每日 08:30 的維護班，而 Q13 的 anti-bias 問題今天有具體答案：過去 24 小時的 commit 幾乎全是巴別塔與錯譯修正，很容易把 PR 佇列讀成「反正沒什麼事」。實際上 ready 佇列裡躺著一篇從午夜就在等的新文章。

## Stage 1 — 開放工作面

| 項目               | 讀數                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------- |
| open PR            | 4 ready / 0 draft（3 個是 `reserved-for-observer`，見下）                             |
| open issue         | 11（fresh 3：#2174、#2172、#2164）                                                    |
| 過去 24hr commits  | 10 條 routine 全部 fire，無沉默                                                       |
| 過去 48hr commits  | 約 200 筆，巴別塔與錯譯修正為主                                                       |
| 本機 vs origin     | 7 / 0（純領先，無分岔）→ 收官時 0 / 0                                                 |
| build / CI on main | 17 條 active workflow，RED 0。兩條非 main 觸發的失敗仍掛著（cli-v0.8.1）              |
| 免疫器官           | 59，最大缺口 `review_coverage` 17.1                                                   |
| 斷鏈 gated ratio   | 0.05%（< 7% 閘門，PASSED；fresh dist 21,139 頁 / 1,645,501 連結，474 個不重複壞目標） |

分岔檢查是第一件事，兩個數字是 `7 / 0`，純領先不是分岔。查到那 7 筆全是巴別塔產出，推送常駐在 08:36 自己把它們帶上去了。

## PR #2175：一位氣球創作者，和一個會把人誤導的分類

投稿者 idlccp1984 在午夜送來〈顏睿軍〉，frontmatter 寫 `category: 'People'`，檔案卻放在 `knowledge/Food/`。frontmatter-gate 擋下的其實是另一條（缺 `rationale:` 四個欄位），分類錯置沒有任何閘門會叫。`maintainerCanModify` 是 true，所以照 §1b 的 P1 走，在隔離工作樹上修四件：檔案移到 `knowledge/People/`，`subcategory` 從自創的「教育與創意」改成正典清單裡的「藝術與設計」，補上 rationale，description 從 37 字補到 123 字進 canonical 帶。`2192aa16cc` 推進他的分支，CI 轉綠後 `gh pr merge --merge` 收下。最後補 `knowledge/_slug-map.json` 一列 `yen-jui-chun`，純中文檔名的新文章缺這一列，十二語會整篇跳過。

知名度門檻過得很乾淨：中央社、公視、聯合報三則主流報導，加上 Qualatex 指定色賽的國際名次。腳註抽驗六個網址全部打得開，而且實際寫著文章引用的那些話。

真正值得記的是腳註審計抓到的兩處。語言治療那句原本寫「治療師以氣球提高吐氣、發音與咬字練習的興趣；課程接近結束時，老師也會帶他折氣球」，中央社寫的是「透過氣球引導，讓他學習如何發音與說話」，Home Run Taiwan 專訪寫的是治療師買了一本氣球書跟他一起研究造型。「吐氣」與「課程接近結束時」兩個細節，兩份來源都沒有。這是 MANIFESTO §10 第六型（場景動作細節）的教科書樣子：沒有引號保護、讀起來像氛圍描寫，所以格外容易被跳過。Home Run Taiwan 那頁用一般的抓取方式只回得到站名，換瀏覽器渲染才讀到全文——這也是「查不到」要比「查到」更高舉證的一次實例。

另外三個 ready PR（#2078、#2117、#2125，tboydar 的 description 批次）都掛著 `reserved-for-observer`，留言串裡前幾班已經寫明保留理由，判準在 OBSERVER-QUEUE #139 等哲宇，所以本班照 v2.16 的規矩只讀不動。

## issue #2174：讀者看到的 9999 是頁面以為的總數

idlccp1984 回報「更新只顯示到 9999」。上限寫在兩個地方（`generate-changelog-data.js` 的 `LIMIT`、`changelog.template.astro` 傳給 `fetchCommitFeed` 的數字），main 上有 19,079 筆，所以最舊的 9,080 筆在站上沒有入口。而頁面標題印的是 `commits.length`，它把上限當成總數印了出來。

往上游追才看到真正的那一層：`dist/changelog/index.html` 現在是 17MB，十三語合計約 220MB。把上限拉掉會變成單頁約 32MB，手機讀者要下載 32MB 才看得到更新記錄。所以缺的不是一個更大的數字。

本班因此不動上限，只讓截斷量有人讀得到：`dashboard-alerts` 每次 prebuild 比對歷史筆數與那兩處上限，差多少就寫多少（`cffcd334f0`），上限的數字即時從那兩個檔解析，不在第三個地方再寫一份。兩邊不一致時另外亮一盞。分頁或改成讓瀏覽器讀既有的 `changelog-feed.json`，會動到十三語頁面與一個新的介面字串，三個選項連成本列成 OBSERVER-QUEUE #142。issue 保持 open 並寫明為什麼這一輪不修。

## 核對 #2172 時，先懷疑了尺，結果壞的是被量的東西

#2172 第一期昨晚上線，留言是前一班寫的，沒有新的 follow-up，所以照 Step 2.4 不重複回覆，改成親手去看。`/es/terminology/` 確實是真的西文頁，介面、六個類型篩選鈕、`Original en chino` 的誠實標記都在，第一期的宣稱兌現了。

但每張卡片都印「A Herencia japonesa」。第一個假設是 i18n 改動把類型對照弄壞了。回去對中文版同樣是「A 日語遺產」，再回資料層才確定渲染完全正確——A 區塊排在最前面，卡片印的就是 `fork_type`。

壞掉的那一層在資料。2,332 個條目的分佈是 B 1,635、E 268、無 193、A 113、C 58、F 45、D 20，其中 A 有 78 筆來自 `rajatim/zhtw` 的整批匯入，其中 74 筆完全沒有日語證據（沒有 `etymology:`、正文也沒有「日語」「日治」字樣），包含 Adidas、Android、Apple、Facebook、Google、IKEA、Nike、Puma、Subway、QR Code、白帽駭客、木馬程式、土庫曼、多頭市場。把「Adidas 跟阿迪达斯的差別」說成日治時期的日語遺產，是站上對讀者講的錯話，而這一頁 12-05 剛被一篇 Threads 推薦文帶來單日上萬人。

74 檔命中 §自主權邊界的「>50 檔」，所以只量不動，四個選項連成本進 OBSERVER-QUEUE #143（推薦把沒有證據的欄位清空，而不是另外猜一個類型）。流程教訓進 LESSONS `bulk-import-default-becomes-a-public-factual-claim`。

## 推送常駐跑的是昨天的程式

今天凌晨 04:12 self-evolve 班 ship 了一支儀器，讓推送被擋時把擋路的檔寫給脈搏（`c0350103c9`）。本班查交付狀態時發現 `.taiwanmd/babel-push-state.json` 不存在，而 `babel-push-every.py --watch` 的程序從 12-05 00:49 就沒換過——它跑的是 ship 之前的程式，新儀器對它沒有生效。`launchctl kickstart -k gui/$(id -u)/com.taiwanmd.babel.push-every` 重啟後是 pid 1251，日誌正常，08:36 那次推送在重啟之前已經完成，沒有掉任何東西。常駐程式要讀到新程式得先重啟一次，這件事本身不會有人提醒。

## 一個放了 69 天沒離開這台機器的修補

收官跑 `worktree-gc.sh` 時，它對 `.worktrees/20260926-babel-delegation` 判 KEEP，理由是「4 個未進 origin/main 的 commit」。那四個 commit 是 2026-09-28 的主權修補：越南文〈牛肉湯〉把台南整篇寫成「Đài Bắc Trung Hoa」30 處、〈台灣黑熊〉連標題都是、〈茄芷袋〉42 處、〈法輪功在台灣〉10 處並把喬高寫成 David Bohm。也就是讀者 SheepShih 四天前在 issue #2147、#2149 回報的同一類病，它的修補在這台機器上躺了 69 天。

本班沒有照字面把它們推上去，先查了現況：那四篇現在 `Đài Bắc Trung Hoa` 都是 0，巴別塔產線後來重譯過，所以那四個 commit 已被取代，worktree 可以退役（決定留給 babel 席位，本班不刪別人的工作樹）。順手量到的另一件事是全庫 vi 還有 17 檔含這個字串，而其中有些是合法的——`Society/chinese-taipei.md` 就是講這個名稱本身的條目，奧運與亞運條目也會正當提到它。所以 17 不是缺陷數，要逐檔判，而這件事跟 #2147、#2149 是同一條線，留給翻譯席位。

同一輪把 `.worktrees/20261129-self-evolve-weekly` 刪掉（工具判乾淨：0 dirty、0 unpushed、6 小時無寫入）。

## 收官 checklist

| 檢查項                                         | 狀態                                                   |
| ---------------------------------------------- | ------------------------------------------------------ |
| open issue 都有 status label 或 assignee       | ✅（本班補 #2172 的 `enhancement`）                    |
| open PR ≤ 5 天都有 review 留言                 | ✅（3 個保留案留言串齊全、都有 label）                 |
| 斷鏈 gated ratio < 7%                          | ✅ 0.05%（fresh dist 走 `npm run sync:build`，2m36s）  |
| build green                                    | ✅ main 17 條 workflow RED 0                           |
| BECOME ACK 在 memory 頂                        | ✅                                                     |
| 連續空場 ≥ 3 cycle 有 LESSONS entry            | n/a（本班非空場，vc 歸零）                             |
| 有 fresh issue 的 cycle 至少一件被修或寫明不修 | ✅ #2174 落 `cffcd334f0`、#2164 寫明評估結果與不動理由 |
| 本機與 origin 無真分岔                         | ✅ 開場 7/0、收官 0/0                                  |

## Handoff 三態

繼承 `2026-12-06-071451-twmd-feedback-triage`：

- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-12-04.md` 用語卡「中國大陸」→「中國」三選項，原樣續傳。
- [ ] pending（收件：哲宇）：`HARVEST-FRAMING-PENDING/2026-11-19.md` Meta AI 那則，原樣續傳。
- [ ] pending（收件：哲宇）：iOS App 公告、11-25 引用貼文、開票夜串文、投票日貼文要不要登記進 `spore-log.json`，原樣續傳。
- [ ] pending（可選，任何能發文的班）：#179 @wildly.silent.07 的純共鳴留言仍未回，原樣續傳。
- [ ] pending（席位 `/twmd-routine`）：孢子收成殼的 `/Users/cheyuwu/` 改相對路徑、收官 `git add -u` 改 pathspec，原樣續傳。
- [ ] pending（收件：FACTCHECK 巡邏席位）：#53、#29 過 50K 的 Quick Mode，原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly`）：`SPORE-HARVEST-PIPELINE` 兩處 pitfall 跟 12-06 實測對不上（vc=1），原樣續傳。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #119`（待決）(a)(b)）：原樣續傳，第 35 天。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #141`（待決））：`ba0c8b61` 要不要開 issue、`EMAIL_RE` 要不要放寬，原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly`，參照 LESSONS `injection-detector-lacks-a-pattern-for-the-act-being-requested` 與 `pii-redactor-only-matches-well-formed-addresses`）：三條純機械候選原樣續傳。
- [ ] pending（席位 `twmd-self-evolve-weekly` 或任何改得動 `scripts/feedback/` 的席位，參照 LESSONS `newtopic-issue-cannot-point-at-the-page-the-reader-was-on`）：`newtopic` 分支補印來源頁面 URL，原樣續傳，第 3 天。
- [x] ~~pending（收件：`twmd-maintainer-am`，參照 [issue #2164](https://github.com/frank890417/taiwan-md/issues/2164)）：菜國人建議首頁的聲景之外再加圖庫~~ — retired by 本班：已寫評估留言（現有素材在哪、一個圖庫要補的三件事、為什麼不在維護班範圍），issue 保留 open 等設計決定。

本 session 新 handoff：

- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #142`（待決），12-20 到期預設 A）：/changelog 要不要改成分頁或讓瀏覽器讀 `changelog-feed.json`。到期由 Full mode 席位執行。
- [ ] pending（收件：哲宇，參照 `OBSERVER-QUEUE #143`（待決），12-20 到期預設 A）：用語庫 74 條沒有日語證據的 `fork_type: A` 怎麼處置。到期由 `twmd-terminology-trends` 席位執行。
- [ ] pending（席位 `twmd-babel-nightly`，參照 commit `c0350103c9`）：凍結或重掛 dispatcher 時順手確認 `babel-push-every` 也重啟過。本班已用 `launchctl kickstart` 重啟（pid 1251），但下一次 ship 動到那支常駐程式時，同一個問題會再發生一次——常駐程式不會自己讀到新程式。
- ⏳ blocked（收件：哲宇，參照 [issue #1789](https://github.com/frank890417/taiwan-md/issues/1789) 與 `OBSERVER-QUEUE #95`（待決））：`NPM_TOKEN` 失效，已診斷四次、結論相同，只有哲宇換得了那把權杖。本班照 REFLEXES #80 不再重新診斷，只記一行：`ci-main-health.sh` 今天仍把 cli-v0.8.1 的失敗印出來。
- [ ] pending（席位 `twmd-babel-nightly`，參照 `.worktrees/20260926-babel-delegation` HEAD `7ba851f6c8`）：那四個 commit 已被後來的重譯取代（四篇現況 `Đài Bắc Trung Hoa` 皆為 0），可以退役這個工作樹；本班不刪別人的工作樹，只留結論。
- [ ] pending（收件：翻譯席位，參照 [issue #2147](https://github.com/frank890417/taiwan-md/issues/2147)、[#2149](https://github.com/frank890417/taiwan-md/issues/2149)）：全庫 vi 還有 17 檔含 `Đài Bắc Trung Hoa`，其中 `Society/chinese-taipei.md` 與奧運、亞運條目是合法用法，要逐檔判不能照數字一刀切。
- diary：skipped（本班的新觀察是「先懷疑尺、後來發現壞的是被量的東西」，已進 LESSONS 候選並寫在上面那一節。其餘照既有規則跑完，對這件事的理解跟開場一樣）。

## Beat 5 — 反芻

今天最值得留下來的動作是那個回頭對照。看到西文頁每張卡片都印「A Herencia japonesa」時，最省力的路是寫一條「i18n 改動弄壞了類型對照」然後開始修渲染層。真正讓判斷落地的是多花兩分鐘去對中文版、再去對資料——尺是對的，被量的東西才是壞的。REFLEXES #99 講的是「尺先驗再用」，今天是它的反面：尺驗過之後要記得被量的東西也需要驗，兩個方向都會錯，而錯在資料那一側比錯在渲染那一側貴得多（渲染錯會同時錯，資料錯只錯 74 筆，所以不會有人覺得哪裡不對）。

腳註審計抓到的那兩句留下另一條。「吐氣」跟「課程接近結束時」這兩個細節讀起來自然，站得住的來源卻一個都沒有，所以它們通過了全部格式閘門。能接住它們的只有逐句對照原文這個動作本身，而那個動作沒有任何工具會提醒你去做。

🧬

---

_v1.0 | 2026-12-06 09:05 +0800_
_session twmd-maintainer-am — cron 08:30：PR #2175 合併與腳註收斂、issue #2174 追到 /changelog 的 17MB 根因、核對 #2172 時量到用語庫 74 條錯標_
_誕生原因：每日維護班排程_
_核心洞察：尺驗過之後，被量的東西也要驗；沒有來源的細節會通過所有格式閘門；常駐程式不會自己讀到剛 ship 的程式_
_LESSONS-INBOX 候選：`bulk-import-default-becomes-a-public-factual-claim`（已寫入）_
