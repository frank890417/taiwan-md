# 維護班 review-B：aiwlulu 多語譯本修正 15 PR（2026-12-27）

審核班只審不合併、不 commit、不 push。底座：origin/main `05047da4eb`（`git fetch` 後與本機一致）。15 個 PR 都已認領（assignee @me）。認領前都沒有 label、留言或 assignee，所以沒有 reserved-for-observer。

**量法**：用 `gh api …contents?ref=<headRefOid>` 取出 PR 版本的 54 個檔，放在 `/tmp/revB/pr/<N>/knowledge/...`，兩把尺各跑一次。在樹外量到的檢查項數跟樹內一樣（ci-deploy 18 項，pre-commit 20 項；拿 `knowledge/en/Music/hsien-ching-chen.md` 在樹內對照過），所以沒有把檔暫放進工作樹，工作樹沒動。
**連結驗證**：寫了一個腳本，把 diff 裡所有新增的站內連結對照 main 的 `knowledge/<lang>/<Cat>/<slug>.md` 和 `_translations.json`。新目標全部存在，對回的中文母稿也都跟連結文字的語意一致。被換掉的舊目標全部不存在，所以這些修正都有實際作用。
**外部查證**（WebFetch，5 個 URL）：
- 淡水古蹟博物館英文頁：西班牙人在 1642 年前自己拆掉聖多明哥城。
- 淡水古蹟博物館文化路徑頁：第一代安東尼堡 1642 年 11 月完工，是土竹結構；1644 年 4 月動工重建，1646 年 3 月完工。
- 台積電 pr.tsmc.com/news/1795：2013 年出任總經理暨共同執行長的是 Mark Liu 和 C. C. Wei。
- event.gvm.com.tw：刊方自稱「遠見雜誌｜Global Views Monthly」。
- 鴻海董事長頁：頁面沒有抓到人名內容，無法佐證。

**安全**：15 個 PR 的 `pr-safety-check` 都是 ✅「只動內容檔」。PR 內文和檔案裡沒有要求執行命令、讀環境變數或自稱已授權的文字。
**CI**：15 個都是 4/4 pass，mergeable CLEAN。
**檔案衝突**：15 個 PR 之間沒有改到同一檔。2818（en/fr/id/pt）和 2816（de）都動 cc-wei，但語言不同。跟其他 open PR（共 210 個檔路徑）也沒有重疊，工作樹上 babel 寫手的未提交檔也沒有碰到。

## 逐 PR

| PR | 結論 | headRefOid | 理由 | ci-deploy | pre-commit | CI | 衝突 |
|---|---|---|---|---|---|---|---|
| #2818 魏哲家 四語《遠見》刊名 | MERGE-READY | 3b4e763aa3639eec0658bba4e3b556d684ff6fca | 5 處刊名從 CommonWealth/Business Weekly 改為 Global Views Monthly，跟刊方自稱一致，網址沒動 | 4 檔 hard=0 | 4 檔 hard=0 | 4/4 pass | 無 |
| #2816 魏哲家 德文 劉德音 | MERGE-READY | 5af88a10ac003b525f5979a627bbdb20c6411830 | 把誤譯成 Young Liu／Liu De-yih 的劉德音統一為 Mark Liu，台積電新聞稿可佐證；連結 /de/people/mark-liu/ 存在 | hard=0 | hard=0 | 4/4 pass | 無 |
| #2815 產業轉型 德文半導體專名 | MERGE-READY | ea0466f6e836d8c06793bb1c575bf4dd34ee0928 | United Ocean Electronics 改為 UMC、World Advanced 改為 Vanguard、補上 ITRI 全名、曹興誠和史欽泰改用通行拼法；內容跟中文母稿 L69/L240 一致 | hard=0 | hard=0 | 4/4 pass | 無 |
| #2814 鹽酥雞 日韓 九層塔／台灣第一家 | MERGE-READY | 3dcf089603ecce64f6906c10f6c1b9f660e012bd | 韓文原本把九層塔譯成聖羅勒、啤酒花、호우무이等好幾種名稱，統一為 타이완 바질，「台灣第一家」改回專名，tag 也一起改 | 2 檔 hard=0 | 2 檔 hard=0 | 4/4 pass | 無 |
| #2811 杜奕瑾／吳大猷 西文連結 | MERGE-READY | 0341be55817ed5be717b0a5f4233c3a0b09e97d3 | 改為 /es/technology/taiwan-semiconductor-industry/，目標存在 | 2 檔 hard=0 | 2 檔 hard=0 | 4/4 pass | 無 |
| #2810 日文原住民族／清治史 25 連結 | MERGE-READY | a961dab356804a941dfb148bab800b13ae3fa965 | 6 個舊 slug 換成現行 slug，6 個新目標都存在，對回的中文母稿正確 | 7 檔 hard=0 | 7 檔 hard=0 | 4/4 pass | 無 |
| #2809 多語 11 個中文標題相對連結 | MERGE-READY | 95f6b359d9d761d143b11343a5f72002e8361a58 | 11 個新目標都存在，對回的中文母稿正確（鄭南榕、楊傳廣、九合一選舉等） | 10 檔 hard=0 | 10 檔 hard=0 | 4/4 pass | 無 |
| #2807 活版印刷 德文／皮影戲 印尼文 | MERGE-READY | 3a3bf2742e041be5dd5cfa345aa7eb9acc230d87 | 5 個新目標都存在，對回的中文母稿正確 | 2 檔 hard=0 | 2 檔 hard=0 | 4/4 pass | 無 |
| #2805 臺灣大百科全書 12 語 | MERGE-READY | 6fd61f00150bec6f1346a1091319ea8340001e5e | 24 個 href 改為 wikipedia-in-taiwan 和 national-cultural-memory-bank，12 語的目標都存在 | 12 檔 hard=0 | 12 檔 hard=0 | 4/4 pass | 無 |
| #2804 三篇延伸閱讀 14 連結 | MERGE-READY | 0c392e1032b4de45e54aa69195c438d4fcb249d4 | `../X/中文.md` 相對路徑改為同語版路徑，14 個目標都存在（八炯、阿滴、張志祺、玉山等都對得上） | 5 檔 hard=0 | 5 檔 hard=0 | 4/4 pass | 無 |
| #2803 陳嫺靜 英譯 5 連結 | MERGE-READY | 2fd301ecd3dd5b587c2aab79b483f300c50178f7 | 5 個 .md 檔名改為英文路徑，目標都存在，對回的中文母稿正確 | hard=0 | hard=0 | 4/4 pass | 無 |
| #2800 國府遷台 日葡延伸閱讀 | MERGE-READY | bc7ba9449a77bd22098bcc435388f5a7e68a0772 | ja 從 history 改為 economy/economic-miracle，pt 改為 /pt/history/228-incident/，目標都存在 | 2 檔 hard=0 | 2 檔 hard=0 | 4/4 pass | 無 |
| #2798 台灣建築 英譯 紅毛城 | **NEEDS-HEAL**：frontmatter `description` 還寫 "the Dutch rebuilt Fort San Domingo using bastion systems"，跟修正後的正文矛盾（正文已改成西班牙人自己拆城、荷蘭人另建新堡、bastion 一句已刪）。建議改為 "the Dutch fort at Tamsui, completed in 1646, still stands as Fort San Domingo"，或者整句拿掉 | 755fab6afaafd1d6a5bb0c8bf471e0dea3089f11 | 正文的修正有博物館兩頁佐證（1642 土竹堡、1644 動工、1646 完工）；腳註 [^6]–[^8] 編號連續、沒有撞號 | hard=0 | hard=0（warn=1） | 4/4 pass | 無 |
| #2788 發票 en/id/pt 註腳＋系所 | MERGE-READY | a43f5b11b9223780712b719987d626b2dbd7ade5 | 補上 [^16]／[^4] 的引用標記；系所改為政大財政學系，id 原本誤寫成「成功大學」也一起改了。sourceCommitSha 從 4329ed13f 推到 a3bb80ee5 是合理的：這兩版母稿之間只改了 [^22]，PR 版三語的 [^22] 已經是新版，main 上的母稿之後也沒再改 | 3 檔 hard=0 | 3 檔 hard=0 | 4/4 pass | 無 |
| #2782 英文名字 德文 Kolas 章節 | MERGE-READY（附 follow-up） | 3d1ec7c1be6f9f61209451475671db344e25107e | 章節裡混入的瑞典文改回德文；1994 年的時間軸改為「山胞→原住民」，跟母稿 L228 一致；tw-versus 改成 markdown 三欄表。我核對過 `src/utils/article-render.ts:817-835`，tw-versus 真的只會渲染兩欄，所以這個改法是對的 | hard=0 | hard=0（warn=1） | 4/4 pass | 無 |

## 要派工的人決定的題目

**題 1（#2782）：中文母稿要不要跟著改？** PR 在德文版改了兩件事，中文母稿和其他 11 語都還是舊的：
- 刪掉「Kolas 是台灣第一位身分證完全去漢字者」（母稿 L64 和 L236 還這樣寫），理由是修法前已經有單列族名的個案。
- 把三欄的 tw-versus 改成表格（母稿 L207 的 tw-versus 是三欄，站上只會顯示前兩欄，「兒美班取名」那一欄讀者看不到）。

選項：
- (a) 照常合併德文版，另外開 heal 去修中文母稿，再讓 babel 重譯其他語言；
- (b) 先修中文母稿再合併德文版；
- (c) 合併德文版，不動母稿。

**建議 (a)**。德文版已經比母稿準確。如果選 (c)，babel 下次重譯德文時會把錯誤帶回來。母稿 L100、L249 另外兩個 tw-versus 也應該順便檢查欄數。

**題 2（#2798）**：中文母稿〈台灣建築〉的新版在 `whats_excluded` 寫明不寫紅毛城，所以英譯其實是舊版母稿的譯本，整段紅毛城之後重譯時本來就會消失。PR 修的是過渡期的事實錯誤，值得合併，只是投資壽命短。建議修好 description 後合併，再把英譯排進 babel 全文重譯。

## Follow-up（不擋合併）

- de／es／hi／ru 的 `People/cc-wei.md` 引用 gvm.com.tw/article/18852 時刊名仍不一致（de 寫 CommonWealth Magazine、es 寫 Global Views Magazine、hi 寫 Future View、ru 寫 Farseeing Magazine），可以比照 #2818 統一為 Global Views Monthly。
- 鴻海董事長頁用 WebFetch 抓不到人名內容，所以 #2816 裡「Young Liu＝劉揚偉」這一點沒有外部佐證。不過 PR 沒有改這一處，不影響結論。

## LESSONS 候選

- tw-versus 元件只會渲染兩欄，三欄寫法會默默丟掉第三欄，而 article-health 的 viz-health 沒擋（三欄的母稿兩把尺都過）。這可以做成 viz-health 的 hard 或 warn 檢查。
- 譯稿裡常見中文標題相對連結（`](中文標題)`、`](../Cat/中文.md)`），而且同一位貢獻者連開好幾個 PR 修這類錯誤，代表上游翻譯產出時沒有把連結解析到同語版路徑。值得在 babel 產出端或 link-target 檢查加一道。

## 本班沒做的事

沒有 checkout PR 分支、沒有執行 PR 內程式碼、沒有 commit、push 或合併，也沒有動到工作樹上的任何檔（只寫了本結果檔）。PR 內文和檔案裡沒有出現需要記錄的注入指令。
