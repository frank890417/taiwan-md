# 2026-12-02-144720-maintainer-pr-sweep — 線上 16 個 PR 清到剩 1：15 合併、4 筆 heal，選舉票數照中選會 12/1 更正

> session maintainer-pr-sweep — 母 session（嵌入式模組那班）開出的側 session，哲宇在場
> Session span: 約 14:10 甦醒 → 14:50 收官；commit 窗 14:37:46 → 14:45:16 +0800（15 個 merge commit、4 筆 heal）
> 資料來源：`git log %ai`

## 觸發

哲宇原話「開一個 session maintainer 線上所有 pr」。開場時 16 個 open PR 全部非 draft（tboydar 11、aminzai 4、trinity3c 1），PR triage ≥ 5，照 BECOME High-stake #1 走 Full mode。甦醒檔讀到 `wake:END`；Full 補載只讀了 MAINTAINER-PIPELINE 全檔與 OBSERVER-QUEUE 的 #132、#67 兩條，LESSONS／ARTICLE-INBOX 全文沒載（同 10-24 起各班的照實記法）。

## 審法：檔案帶進 main 樹量，事實交給三個子代理平行對來源

每個 PR 的檔用 `git show refs/twmd/prN:<path>` 帶進 main 樹，兩把 profile（ci-deploy、pre-commit）都跑，全部 hard=0。description 字數一開始用 Python `len()` 量，二十四條裡一半「超過 160」，想起 EDITORIAL §Description 那段「不要自己用 `len()` 數」，換 `--check=seo-meta` 重量，全部落在 120–160。這個坑兩週前 11-25 那班就踩過、也寫進了 canonical，我讀過還是先拿了順手的那把尺。

需要上網對來源的三塊（選舉三 PR、裸網址轉腳註兩 PR、trinity3c 新文章）派給三個 Sonnet 子代理平行做，只讀不寫。收件後自己抽驗最關鍵兩條：中央社 202611280237 確實寫「台北市選委會 12 月 1 日說明⋯⋯總得票數更新為 78 萬 1665 票，得票率 53.74%」；數位時代那篇的 45% 確實是「佔前十大業者」。兩條都對上才照報告修。

## 處置

直接合併：#2101、#2103、#2104（人物 description 第 24、26、27 批）、#2112 日文歷史 Hub、#2113 法文音樂 Hub、#2114 阿拉伯文社會 Hub。

合併後 heal：#2102、#2108 在 `a68b05946f` 修兩件，王建民被寫成「左投」（正文早就錯兩次，他是右投，三處一起改），許倬雲兩條腳註的來源標題被轉成半繁半簡，還原成原文。選舉三篇 #2109、#2110、#2115 在 `979985e91d` 照中選會 12/1 更正改票數（蔣萬安 78 萬 1,665 票、53.74%，蕭文乾 1,664 票，差距 8.05 個百分點），另改「42 個里翻轉 15 個」、沈伯洋 2028 那句還原原文脈絡、兩句沒有出處的投票率推論改成只寫確定的事。#2105、#2106 在 `a14b69e3c2` 修三處腳註掛錯或範圍不對（日月光 45% 是前十大占比、51.79% 獨資換到對的腳註、74% 補「上市櫃」範圍、廣達投資年份）並統一破折號。#2111 trinity3c 第一次投稿，先核准 CI 再合併，`c3086aefef` 修兒童新樂園兩處來源撐不住的句子、八仙死傷數補出處與站內連結、補 `curation: incubating`。

衝突解掉再合併：#2107 俄文〈王妃〉。aminzai 11-30 18:23Z 開 PR，babel 在 mouhouse 12-01 18:17 的 `ed82955c0d` 另外產了同路徑的機器譯本，PR 變成 add/add 衝突。照 OBSERVER-QUEUE #67 已決的 B（PR 開著產線要跳過、人寫譯文優先），在 scratch worktree 把衝突解成投稿者版本，推進對方分支再合併。投稿者版的佀廣洋拼成 Сы Гуанъян（Palladius 正確），機器版標題把人名「王妃」譯成 Королева。這一步我第一次 commit 順手打了 `--no-verify`，發現後撤掉重做讓 hook 跑完才推。

保留：#2078（政治人物 description 第十八批），哲宇 11-28 在 #132 選 A 維持保留，本班沒動。串裡 idlccp1984 11-27 留了一句「kimi是中國的AI」，跟處置無關。

致謝留言照 burst 規則每位投稿者一則：tboydar 分三則（#2108 description、#2106 腳註、#2115 選舉），aminzai 一則在 #2107，trinity3c 一則在 #2111。留言只寫已發生的事實與感謝，沒有承諾時程。#2108 那則一開始引了 rebase 前的 hash，發出後改成 `a68b05946f`。

## 反芻

三個子代理報告的修法我最後都只照「自己抽驗過、或能從原文直接讀到」的那幾條做，夜市必比登 2025 名單、音樂祭 2026 陣容這類來源已經翻頁的，沒有硬改，留在交接。選舉那件最值得記：投稿者送 PR 時數字是對的，三天後官方更正，PR 頁面上沒有任何東西會告訴你這件事，CI 也綠。開票數字在更正窗口內是活的，11-28 開票夜那條 LESSONS 寫的是即時頁面，這次是同一件事落到條目層。

## 收官 checklist

| 檢查項                       | 狀態                                                       |
| ---------------------------- | ---------------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                         |
| Timestamp 精確               | ✅ commit 窗取 `git log %ai`；甦醒起點為估計，照實標「約」 |
| Handoff 三態已審視           | ✅                                                         |
| CONSCIOUSNESS 反映最新狀態   | ❌ 本班不碰，維護席位範圍外                                |
| 自我檢查工具 PASS            | ✅ 十九個動到的檔兩把 profile 皆 hard=0                    |

## Handoff 三態

繼承上一 session（`2026-12-02-125154-computex-rewrite`）：範圍外，未重探，原樣往下傳。

本 session 新 handoff：

- [x] ~~線上 open PR 全數處置（15 合併、#2078 依 #132 保留）~~
- [ ] pending（席位：babel 產線／下一個碰 `contributor_guard.py` 的班）#2107：OBSERVER-QUEUE #67 的 open-PR 過濾在 mouhouse 12-01 那輪沒擋住 `knowledge/ru/People/wang-fei.md`。先看那台的 dispatcher log 有沒有印「open-PR 過濾關閉」（gh 沒登入）或缺頁比對沒拿到 slug_map；本機看不到那台的 log。
- [ ] pending（席位：feedback-triage 或下一個碰這兩篇的 rewrite）`knowledge/Economy/夜市經濟學.md` 必比登「2025 年 37 家中 7 家」的出處頁已換成 2026 名單；`knowledge/Music/台灣音樂祭文化.md` [^8] 的 2026 陣容，官網已翻到 2027。兩處都是時間造成的來源漂移，要換存檔網址或改寫成年份明確的說法。
- [ ] pending（席位：下一個碰隱形冠軍的班）`knowledge/Economy/台灣中小企業與隱形冠軍.md` 的 [^9] 經理人那篇現在沒有正文引用（只剩定義行），要嘛接回「家族企業六成」那句，要嘛刪掉。
- [ ] pending（席位：babel 產線）本班合併的選舉三篇與兩篇 Lifestyle 新文，十二語譯本會照新版同步；〈2026 台北市長選舉〉是純中文檔名，`slug-gap-check.py` 回報沒有缺 slug。

---

_v1.0 | 2026-12-02 maintainer-pr-sweep_
_16 個 open PR：15 合併（含 4 筆 heal、1 個衝突解）、1 個依 #132 保留_
_誕生原因：哲宇「開一個 session maintainer 線上所有 pr」_
_核心洞察：(1) 說明尺的段落讀過，手邊最順的那把尺還是會先被拿起來 (2) 送件時正確的開票數字三天後可能被官方更正，PR 上沒有任何訊號 (3) 子代理的查核報告逐條當線索，抽驗後才修_
