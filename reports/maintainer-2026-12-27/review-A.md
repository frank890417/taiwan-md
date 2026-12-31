# 維護班審核 A：aiwlulu 的 8 個內容事實修正 PR（2026-12-27）

量測底座：`git fetch origin` 之後的 origin/main（本機 main 與 origin/main 同步）。8 個 PR 已全部用 `--add-assignee @me` 認領。認領前都沒有 assignee、label 或留言，所以沒有 HOLD。
8 個 PR 的 `pr-safety-check.py` 都是 exit 0，每個只動 13 個內容檔。我沒 checkout 任何 PR 分支，也沒執行 PR 裡的任何程式碼。
量測方法：用 `gh api …/contents?ref=<head>` 把每個 PR head 版的 13 個檔抓到 `/tmp/revA/<N>/knowledge/...`，在 /tmp 上跑兩把 article-health。main 樹完全沒動，所以不用還原。
衝突檢查：`gh pr diff N | git apply --check --cached`，以 origin/main 為準。8 個 PR 之間沒有任何兩個改到同一檔。
CI：8 個 PR 的四項檢查（check-translation / frontmatter-gate / review / submission-standard）都 pass。GitHub 的 mergeable 狀態在審核當下還在計算（UNKNOWN）。
🛡️ PR 內文、留言與檔案裡都沒有要求執行命令、讀環境變數、改設定或自稱授權的文字。

| PR | 結論 | headRefOid | 一句理由 | WebFetch 查證 | ci-deploy | pre-commit | CI |
|---|---|---|---|---|---|---|---|
| #2813 王連晟 | **NEEDS-HEAL：hi 譯本衝突** | `b508ef46eb0275b6fb43a9e9e6594d81716a22cc` | 修正方向對：展覽手冊寫的是觀眾進場觸發、用小學生的聲音朗讀，不是整點、也不是合成人聲。zh＋12 語都同步改了，也都補了 [^18]（原本最大是 [^17]，不撞號）。**但** `knowledge/hi/Art/wang-lien-cheng-artist.md` 這個 hunk 套不上 main：babel 在 2026-12-27 02:51 的 commit `562808ee7c` 把 hi 從舊的 zh 重譯了一次，main 上的 hi 現在仍寫「जैसे ही समय का घंटा बजता है…सिंथेटिक मानवीय आवाज」（整點／合成人聲），錯的說法又被寫回去了。要補：以 main 現行 hi 為底，改開頭段並補 [^18]；或請作者 rebase hi 這一檔。其他 12 檔都套得上。另外這個 PR 沒有更新譯本的 source 欄位，PR 內文說是刻意的，不擋合併 | Ars Electronica 2017 手冊 p.18（WebFetch 超過大小上限，改用 curl 下載後以 PDFKit 抽文字）：原文是「When audiences enter the exhibition room, the machines start to turn the pages automatically and read their contents in the voice of elementary school students」✅。TFAM 手冊 PDF 是掃描圖檔，抽不出文字，未能驗證 | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2812 熱蘭遮城 | **MERGE-READY** | `d18d9efa13924d41741d24df2f5ca752e71b99d7` | 把 1626 年的「下令改名」和 1627 年 6 月「大員收到通知」分開寫，描述、概覽、正文、[^1] 都改了，新增的 [^2] 有兩個來源。印尼文的 1662 誤植也改回 1626。13 語都同步了。zh 的 warning 跟 main 一樣多，沒有新增 | tcmb.culture.tw：「1626年9月29日根據…阿姆斯特丹總公司的命令，將…奧倫治城改名為熱蘭遮城」✅。台江國家公園委託研究 PDF p.59：「1627 年 6 月收到阿姆斯特丹總公司，經由巴達維亞總督府轉來的通知，命令將奧倫治城改稱『熱蘭遮』」✅ | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2808 西班牙北台灣十六年 | **MERGE-READY** | `cb05af59dc97d81ecd2e2913fd8bc10cb0adc350` | 「聖多明哥城（今紅毛城）」改成「位於今日紅毛城一帶」，結語也分清楚西班牙舊堡和荷蘭的第二代安東尼堡（1644–1646）。en 版順手把「El Morro」改成「Hermosa」，對應中文的「艾爾摩沙」，改得對。zh 少了 1 個塑膠句和 2 個對位句型的 warning，沒有新增 | 淡水古蹟博物館英文頁：「It was torn down by the Spanish before they were expelled from Tamsui by the Dutch in 1642… The Dutch then built Fort Antonio near the ruins」✅。文化路徑指標頁：「1644年4月重建第二代安東尼堡…直至1646年3月才完工…主體結構保留至今」✅ | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2806 東寧王國 | **MERGE-READY** | `30421dd2c810ae3816a5322a2e5e1976f78d372c` | 原文「7/10 擊潰劉國軒」是錯的。現在寫成 7/10 初戰受挫、7/16 決戰、之後取得澎湖，朱術桂之死放回澎湖失守之後的脈絡，9 月呈降表、10 月抵臺受降。新註腳是 [^3]、[^4]，原本只有 [^1]、[^2]，不撞號。「10 月 8 日」與「身著明衣冠」兩個細節被拿掉，屬於收斂說法，可以接受 | 教育大市集 1660498：「10日，鄭、清雙方在澎湖展開接觸戰…於7月16日再度進攻」✅。《靖海紀事》識典古籍頁抓不到正文，無法驗證朱術桂之死與受降日期 | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2802 荷西明鄭時期 | **MERGE-READY** | `6a09c1a70edfdd7f059321fd8bab91ae9c47e85d` | 「1626 西班牙進入基隆、淡水」拆成 1626 年雞籠、1628 年淡水，描述、概覽、正文、[^7] 都同步改了，新增 [^8]、[^9]（原本最大是 [^7]）。13 語都同步了 | zh.wikipedia〈聖多明哥城〉：「1628年至1629年，西班牙人開始在此地…建城…命名為聖多明哥城」，跟 PR 用「1628 年進入淡水河口、隨後建城」的寫法一致 ✅。[^9] 的保存計畫 PDF 是掃描圖檔，抽不出文字，未能驗證 p.10 上陳國棟的說法 | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2801 台灣咖啡文化 | **MERGE-READY** | `61537f9117174d8403ccfda64160733d3e89e569` | 概覽的「約 550／570 家」改成正文 [^8] 已有的「2023 年底 546／564 家」，概覽和正文現在一致。en 概覽本來就對，只同步了 source 欄位。13 語都同步了 | 自由財經 1649185：「截至去年底統計，星巴克總店數已達564家…路易莎咖啡有546家」（2024-06-02 刊，即 2023 年底）✅ | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2799 福爾摩沙鳥類學 | **MERGE-READY** | `fd7583a0656435ef720a180765f9356c2f7c0384` | 延伸閱讀裡「1865 年史溫侯在淡水採集、是這份名錄條目之一」改成「1865 年 6 月在高雄發現的標本、1866 年在《Ibis》發表」。這樣也修掉一個時序問題：1865 年的標本不可能列在 1863 年的名錄裡。新增 [^26]（原本最大是 [^25]）。13 語都同步了 | 科博館 Collection-000530：「台灣首次紀錄：Swinhoe R. 1866, Ibis 1866: 122-123」「發現日期: 1865年6月」「發現地點: 高雄港邊」✅。頁面也提到史溫侯在淡水取得過一隻，所以原文不是無中生有，但「首次紀錄＝高雄」的說法更精確 | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |
| #2787 陳玉勳 | **MERGE-READY** | `f81b111d0227708d82ad9d182f76cdbc9f40337a` | 林青霞並沒有演《總舖師》。改列楊祐寧、夏于喬、林美秀，也拿掉了 12 語裡錯連到林青霞的連結，補上 [^6]（原本最大是 [^5]）。小瑕疵，不擋合併：zh 同一行前寫《總舖師》、後寫《總鋪師》（後者是原文本來就有的寫法），之後可以順手統一成片名正寫「總舖師」 | BIFF 2013 archive：Director CHEN Yu-Hsun；Cast「LIN Mei-Hsiu, YANG Yo, HSIA Kimi」，沒有林青霞 ✅ | 13 檔 hard=0 | 13 檔 hard=0 | 4/4 pass |

## 給合併的人

1. **用 merge commit 合併，不要 squash**。#2812、#2808、#2806、#2802、#2801、#2799、#2787 這 7 個 PR 把譯本的 `sourceCommitSha` 寫成 PR 第一個 commit 的 SHA（例如 `17a4af0adc`、`b0586c5b9`），squash 之後這些 SHA 在 main 上就不存在了。repo 慣例本來就是 merge commit（#2726 的 commits 已在 main 祖先鏈上），照慣例合就沒問題。
2. **#2813 先處理 hi 衝突再合**，見上表。順帶一提，在 babel 寫手合進來之前，main 上的 hi 一直是錯的版本（整點／合成人聲）。
3. **babel 寫手還在樹上跑**：合併前再跑一次 `git apply --check`，或直接看 GitHub 的 mergeable，避免同樣的「重譯覆蓋」又發生在其他 12×7 個譯本上。

## LESSONS 候選

- babel 重譯和人工事實修正 PR 撞在同一檔時，重譯會從**尚未合併修正的 zh** 把舊錯誤重新寫回譯本（#2813 hi 就是實例）。可以考慮讓 babel dispatcher 跳過「有開著的 PR 正在改」的譯本檔。
- PDF 來源 WebFetch 常卡在 10MB 上限，或遇到掃描圖檔。本機沒有 pdftotext / poppler，但可以用 Swift PDFKit 抽文字（`/tmp/revA-scripts/pdftext.swift`）。掃描圖檔仍然無解。
