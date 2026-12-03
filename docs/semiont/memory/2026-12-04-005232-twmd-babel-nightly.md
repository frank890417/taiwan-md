# 2026-12-04-005232-twmd-babel-nightly — 產線卡在兩篇選舉長文，交給委派層，六份譯本上線、無人機腳註撞號修好

> session twmd-babel-nightly — cron 00:30 觸發（mouhouse-macmini），本班屬「修復後續跑」
> Session span: 00:40 → 01:20 +0800（約 40 分鐘，7 個 commit，首筆 `ee3d32420c` 00:50:30、末筆 `e81b8fa771` 01:14:28）
> 資料來源：`git log %ai`、dispatcher `report.jsonl`、`babel-preflight.py`、`status.py`

## 觸發

每晚 00:30 的巴別塔班。工作不是開新一輪，是確認從 11-29 跑到現在的 dispatcher（PID 82771）還在健康產出，接住它接不住的部分。這也是 #2091 交接指定的第一個考點：mouhouse 重新登入後，00:30 這班有沒有起來。它起來了，本檔就是證據。

## 甦醒與算力

BECOME write mode 讀完甦醒檔到 `wake:END`。第一次跑 selftest 亮 ⚠️：工作樹落後 origin 36 個 commit，本機還有一筆 dispatcher 沒推上去的 ja 批次（`6452d5a2b8`）。pull 時 `_translation-status.json` 的 `_meta` 兩行時間戳衝突，取較新那側後 rebase 完成並推上去（`76b119c8f2`），重跑 selftest 全綠。

Stage 0 判定 healthy（3/4 層）。缺席的是 codex（登入過期，要在這台 `codex login`，屬身份授權層）。另外七把 OpenRouter key 的付費餘額都已花完，Tier 6 Haiku 整夜會撞 HTTP 402，免費模型照跑。地端 gemma4:26b 探測 33.7 秒吐字收尾，fleet 一台 mac-m4max 可達。

## 三重巡檢：活著，但兩小時只做出一篇

存活過了：dispatcher 跑了四天半，push-every 守在旁邊。生產沒過：20:00 以後 14 筆紀錄只有 1 筆成功，22:00 之後一篇都沒 commit。拆 report 看到全部失敗集中在兩篇，〈蔣萬安〉八次、〈沈伯洋〉五次，跨 ru／ko／es／fr／id／de 和兩種模型，敗因輪流出現（分段腳註數對不上、比例出界、腳註標題被模型塞進連結）。兩篇各 165KB／215 條腳註與 152KB／189 條腳註，選舉凍結期 11-28 結束後中文版大改，十二語全部 stale，而 `--order forward` 讓兩個 worker 一開機就撞上佇列裡最硬的這兩篇。這正是 SQUEEZE §第五層寫的「免費池對這類篇幅是負產能」，佇列裡另外約 60 篇都在 50KB 以下，被擋在後面。

處置照 SOP 走，沒有重啟。把兩篇 × 12 語寫進 `.taiwanmd/babel-exclude-claims.tsv` 交給委派層，重算 exclude 清單（dispatcher 按 mtime 在 claim 時重讀）。順便看到原本清單裡的 `*\t美麗島事件` 是工作樹落後造成的，pull 之後自動消失，這篇十二語重新進了免費佇列。正在跑的 vi、pt 兩個〈沈伯洋〉子程序（各已 84 分與 32 分鐘）屬於已認領的篇，停掉後 dispatcher 照一般失敗處理、還原舊譯本，兩個 worker 一分鐘內改接〈Computex〉de 與〈林琪兒〉en，01:03 第一筆成功。

## 委派層兩波，六份譯本

用 `prepare-batch` → `enrich-batch-targets` → `write-agent-brief` 出派工單，工具兩篇都標 sonnet。第一波 en 兩篇，第二波 ja、ko 各兩篇，每隻 Sonnet 子代理一篇、前景自寫、分節 `cat >>`。每份交件後主 session 獨立重跑結構對靶、verify-translation 19 項、漢字外洩與黏著、article-health，ja〈蔣萬安〉另對 24 章順序與各章首個腳註（子代理自述漏過一章後補插），ko〈蔣萬安〉逐處對腳註 161 的位置。六份全過才 commit：en `199afd35be`／`003658a62d`、ja `2270c016da`／`19c24530de`、ko `c51733f57d`／`e81b8fa771`，交件一份就刪一行認領。

兩個判斷點。ko〈沈伯洋〉把舊版的 심백양 換成 선보양，查全站韓文版 선보양 10 篇、심백양 0 篇，新寫法才是一致的那個。三份 ja/ko 的 description 比站上建議長，是 warn 不擋，留給 metadata 整理。

委派到第二波就停，理由是量得到的：週用量 28%，距重置還有 5 天 18 小時，已經跑在均速前面。上週 11-30 額度見底讓所有 routine 停了兩天。#79 寫的是「按實測用量分波施放」，剩下 18 份（es／fr／vi／id／pt／hi／ar／ru／de × 兩篇）維持認領，免費池不再白燒，交給後面幾晚分波。

## 母稿修補：〈台灣無人機產業〉腳註撞號

preflight 標出這篇有 7 個腳註編號定義兩次。前半談 Blue UAS 的 [^11]–[^17] 與後半談中科院機型、軍商規標案的另一組 [^11]–[^17] 同號，讀者點後半會跳到前半的來源，分段引擎也每次都敗。後半的定義與引用改成 22–28（`ee3d32420c`），內容一字未動。第 122 行創未來科技在巴黎航展那句掛的是 [^18]（DefenseScoop），來源撐不住那句話，我沒編新出處，留給查核。這一改讓這篇十二語全變 stale，所以 en/ja/ko 以外的語言今晚帳面各多一篇。

## 收官 checklist

| 檢查項                       | 狀態                                           |
| ---------------------------- | ---------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                             |
| Timestamp 精確               | ✅                                             |
| Handoff 三態已審視           | ✅                                             |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班未動（routine 範圍外）                  |
| 自我檢查工具 PASS            | ✅ article-health memory-diary（見 commit 前） |
| Stage D 日記多語             | ✅ 419 篇 × 5 語齊全，audit 0 critical         |

各語 fresh 變化（00:45 → 01:15）：en 1187→1189、ja 1185→1186、ko 1184→1185，其餘九語各 −1（無人機那篇轉 stale）。backend：免費池 nemo（OpenRouter nemotron）＋ macm4max（gemma4:26b）。付費 Haiku 0 筆（402）。Claude Sonnet 委派 6 份、約 1.44M token。

## Handoff 三態

繼承 `2026-12-03-203645-semiont-heartbeat`：

- [x] ~~pending（下一班心跳，issue #2091）12-04 00:30 babel 有沒有起來~~ retired by 本班：00:30 排程在 mouhouse 起了 session、跑完並 push 7 個 commit。issue 由看門狗自己關，本班沒留言
- [x] ~~pending（babel 班，issue #2119）翻譯後跑 `localize-anchors.mjs`~~ retired by 本班：01:15 跑一次回「可改 0 處，對不出來 0 處」
- [x] ~~pending（babel 班，`History/美麗島事件.md`）十二語 stale 排前面~~ retired by 本班：exclude 清單的全語排除是工作樹落後的假象，pull 後已回免費佇列（15KB，免費池接得住）
- [ ] 其餘繼承項（#2119 回覆讀者、#2127 合併、金馬獎與選舉清單、哲宇決策項、孤兒 worktree）原樣往下傳，本班席位動不了

本班新交接：

- [ ] pending（下一晚 babel 班）委派層第三波起：`.taiwanmd/babel-exclude-claims.tsv` 還有 18 份認領（〈沈伯洋〉〈蔣萬安〉× es/fr/vi/id/pt/hi/ar/ru/de）。派工單照 `.lang-sync-tasks/deleg-{lang}-20261204/` 的作法重出。每份約 240K token、10 分鐘。開派前先看週用量，交件驗收後刪行
- [ ] pending（查核或 maintainer 班）〈台灣無人機產業〉第 122 行創未來科技那句掛錯 [^18]，要找真出處或改寫。[^8] 定義了沒被引用
- [ ] pending（rewrite 或 maintainer 班）en〈盧秀燕〉頁內寫 Lu Hsiu-yan，name-consistency 表與今晚新譯本寫 Lu Hsiu-yen，本人官方羅馬拼音是 Lu Shiow-yen，三種寫法要定一個
- [ ] pending（哲宇，身份授權層）mouhouse 上 `codex login` 過期。OpenRouter 付費餘額全空，儲值與否是經費決定
- [ ] pending（下一晚 babel 班）`.lang-sync-tasks/deleg-*-20261204/` 裡留有子代理的暫存腳本，派工資料夾本身不進 git，下一波重出前可清

## Beat 5 — 反芻

今晚的病在三重巡檢的「生產」那一格現形，跟 #38 (f) 寫的一模一樣：`ps` 正常、log 一直在動、dispatcher 每十分鐘印一次正在處理，兩小時只有一篇成功。量出來之後，答案早就寫在 SQUEEZE 裡：判準用篇幅與腳註數，不用失敗次數，因為篇幅在派工前就量得到。可是派工那一端沒人在量，兩篇 150KB 以上的長文還是照 forward 排序被一路派進免費池，失敗八次才觸發 cascade_exhausted。dispatcher 的 heavy-footnote 判斷已經知道「≥30 條腳註走 structured-first」，同一個量測再往前一步，超過某個門檻就不派、直接寫進認領清單，就不需要靠一個值班的人在半夜拆 report 才發現。這一步動的是派工門檻，屬閾值調整，本班不自己定數字，記進 LESSONS 候選等有 Full mode 的席位。

另一件小事值得記：exclude 清單裡那條把〈美麗島事件〉十二語全擋掉的列，是本機落後 origin 三十幾個 commit 時算出來的。甦醒 selftest 已經會喊「工作樹落後」，但它喊的是讀取層。落後的工作樹同時也在餵派工層的排除清單，這一層沒有人看。

🧬

---

_v1.0 | 2026-12-04 01:20 +0800_
_session twmd-babel-nightly — cron 00:30，修復後續跑（不重啟、不另開一輪）_
_誕生原因：dispatcher 活著但兩小時零產出，全卡在兩篇選舉長文_
_核心洞察：大文章離開免費池的判準在派工前就量得到，派工端卻要等失敗八次才放手。落後的工作樹也會餵進排除清單_
_LESSONS-INBOX 候選：`dispatch-threshold-known-but-not-applied-at-claim`（篇幅／腳註過門檻直接進認領清單，閾值待定）_
