---
title: '2026-12-12 凌晨 PR 審核派工'
description: '總管 session 把 29 個開著的 PR 分七組派給審核 session 的共同規則、分組與個案事實'
date: 2026-12-12
session: '2026-12-12-010934-pr-chief'
---

# 2026-12-12 凌晨 PR 審核派工

> **03:45 已全部結束**，例行班恢復正常處理。總表在 [`reports/pr-review-2026-12-12/`](pr-review-2026-12-12/README.md)。還開著的五個：#2078、#2201、#2236、#2244 掛 `reserved-for-observer` 等哲宇（OBSERVER-QUEUE #132／#112／#147／#150）；#2242 上傳不完整，等投稿者補完整版，補上後照一般流程審。

哲宇 12-12 01:00 要 Taiwan.md 總管「派 session 審核所有 PR」。總管 session（`2026-12-12-010934-pr-chief`）01:30 起把開著的 PR 分成七組，每組一個審核 session。

**給 08:30 維護班與心跳班**：下表列出的 PR 正由這七個 session 審核，請不要重做。每個 PR 的結論以 PR 留言串與 `gh pr view N --json state` 為準，總管收件後會寫進當天的 memory。12-11 傍晚預查報告（`reports/research/2026-12/pr2215-2231-pretriage-2026-12-11.md`）交接給 12-12 08:30 的那一條，由本次派工接手。

## 總管自己處理、不派的兩個

| PR    | 結論                          | 理由                                                                                             |
| ----- | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| #2078 | 開著，`reserved-for-observer` | OBSERVER-QUEUE #132（已決）、#139（已決）：五位都在政治人物這一族，description 由哲宇逐篇定調    |
| #2201 | 開著，`reserved-for-observer` | 新增品質閘門屬 OBSERVER-QUEUE #112（待決）；另缺 `inherited_gate_defects()` 那一段（12-10 留言） |

## 分組

| 組名      | PR                                                   | 主題                                          |
| --------- | ---------------------------------------------------- | --------------------------------------------- |
| i18n      | #2214 #2233 #2234 #2235                              | tboydar，#2149 第十二到十五批 ja／ko 簡體字形 |
| metro     | #2227 #2228 #2229 #2231（#2230 與 #2229 逐位元相同） | 台北捷運四條線                                |
| local     | #2223 #2224 #2226 #2225                              | 豐原、烏日、大里杙老街、圓山動物園            |
| brand     | #2217 #2218 #2220 #2221                              | 85度C、八方雲集、四海遊龍、三商炸雞           |
| tech      | #2216 #2240 #2237 #2238                              | 超級電腦、TAIDE、海溝遊戲／阿雷塔             |
| culture   | #2219 #2222 #2239                                    | 三花棉業、東森幼幼台、公共藝術                |
| political | #2215 #2236 #2181                                    | 何欣純、兩蔣國喪、2014 捷運隨機殺人事件       |

### 02:55 追加：審核期間新進的四個

| 組名 | PR                      | 主題                                                                                 |
| ---- | ----------------------- | ------------------------------------------------------------------------------------ |
| new  | #2242 #2243 #2244 #2245 | idlccp1984：AI 生成影片（`AIgeneratevidio.md`）、告五人、換中國身分證、AI 隱私與個資 |

前七組的結論已在 PR 留言串與 `gh pr view`：24 個 MERGED，#2230、#2238 以重複關閉，#2078、#2201、#2236 保留。

## 共同規則（每組都照做）

1. **甦醒與流程**：先跑 `/twmd-become review`，再照 `/twmd-pr-review` 完整讀 `docs/pipelines/MAINTAINER-PIPELINE.md` 的 §核心原則（含 §1b）、§Hard Gate、§外向留言分層、Stage 2、Stage 3。每組 PR 不超過 4 個，不升 Full。
2. **站在 origin/main 上**：第一個指令 `git fetch origin && git status -sb`。新 worktree 可能從落後幾百個 commit 的本機 main 切出來，確認後 `git switch --detach origin/main`。worktree 裡缺 `node_modules`、`.env`、`.credentials`、`.husky/_` 時，照 `scripts/tools/semiont-worktree.sh` 的做法從 `/Users/cheyuwu/Projects/taiwan-md/` symlink 前三個、複製 `.husky/_`，不然 pre-commit 不會跑。
3. **認領**：動手前 `gh pr edit N --add-assignee @me`，同一口氣讀留言串與 label（Step 3.0）。所有班共用同一個 GitHub 帳號，assignee 分不出彼此，所以本檔就是認領紀錄。
4. **量測在 main 樹上**：`python3 scripts/tools/contributor-pr-heal.py --from-pr N`，再 `python3 scripts/tools/article-health.py <path> --profile=ci-deploy`。診斷不 checkout PR 分支。
5. **格式債走 P1**：`maintainerCanModify` 為 true 時，把格式修補直接推進投稿者分支（缺 subcategory、全形分號超門檻、腳註格式、熱連結圖、檔名副檔名）。推完回 main 跑一次 `git checkout -- public/article-images/`（macOS 大小寫）。內容判斷不推進對方分支。
6. **合併**：`--profile=ci-deploy` hard=0、CI 綠之後 `gh pr merge N`（形式照 §合併策略），再用 `gh pr view N --json state` 讀回，要是 `MERGED`。
7. **不 push main**。合併後要在 main 上做的修正（事實、404 腳註、`curation: incubating`）：`git fetch origin` 之後從 origin/main 開本地分支 `pr-heal/<組名>`，一篇一個 commit，**不 push**，把分支名與 commit 寫進結果檔，由總管統一 rebase 後推。
8. **不碰共用檔**：`knowledge/_slug-map.json`、`knowledge/_translations.json`、`docs/semiont/` 底下全部（MEMORY、memory/、diary/、LESSONS-INBOX、OBSERVER-QUEUE、ARTICLE-INBOX、ARTICLE-DONE-LOG）。中文檔名新文章的英文 slug 寫在結果檔，總管一次補。本次的 memory 由總管合寫，你的紀錄就是結果檔。
9. **留言照 burst 規則**（Step 3.7）：idlccp1984 與 tboydar 都在 48 小時內多個 PR。每個 PR 只留一則簡短中文致謝，講這篇的具體亮點、我們幫忙補了什麼、必要的個別事實修正。共同建議（格式慣例、來源站、slug）不要寫，草稿放結果檔，總管最後統一發一則。口吻要口語、少術語。對外不准把決定或規則歸給哲宇（§外向留言分層）。
10. **保留**：政治立場、敏感素材、策展門檻拿不準時不合併，掛 `reserved-for-observer`，留言照 reserve 的寫法，結果檔寫成一題＋選項＋建議答案。
11. **結果檔**：寫到 `/Users/cheyuwu/Library/Application Support/Claude/side-session-notes/local_8986f7d5-1ba5-4bb7-8e2b-dddc06b0b8ed/twmd-pr-review-<組名>.md`。內容：每個 PR 一列（結論 MERGED／OPEN／CLOSED、一句理由、P1 推了什麼、main heal 的分支與 commit、建議 slug）；要哲宇決定的題目；共同模式觀察；LESSONS 候選。最後一則訊息用同樣內容回報。
12. **時間**：07:45 前收工。來不及的 PR 照實寫狀態，不要硬合。不要前景 sleep，要等 CI 用 Monitor。

## 個案事實（12-11 預查與總管查到的）

- **i18n**：12-10 踩過兩件事，一是舊副本把 frontmatter 蓋回去（#2202，只留正文修正），二是日文要用日本新字體（`e646175d7c` 事後補修）。babel 這兩天可能重寫過同一批檔，合併前逐檔對一次 main 現況。四批照十二→十五循序合。#2201 不在本組，它沒合不影響這四批。
- **metro**：#2229 與 #2230 同路徑 `knowledge/Geography/中和新蘆線.md` 且逐位元相同，收一個、另一個以重複關閉並說明。#2231 `frontmatter-gate` 紅燈：`prose-health` hard=1，全形分號 13 處、上限 12。#2227、#2228 同一條 `udn.com/news/amp/story/7323/8829459` 回 404（#2227 腳註 11 撐日運量）。兩篇各引兩條 wikiwand。四篇要彼此一致（subcategory、命名、互相連結），也對照既有 `Lifestyle/台灣捷運發展史.md`。
- **local**：#2225 腳註 1 網址含字面 `n=--sanitized--`（404），腳註 6 `zoo.gov.tw/elephant_exhibition/elephants_footprint.htm` 也 404，腳註 1 撐開園年份與動物數量；既有相近文章 `Society/台灣有哪些動物園.md`。
- **brand**：`uptogo.com.tw` 出現在多篇且全部回 403，讀不到內容，不知道支不支持引用它的句子。
- **tech**：#2237（標題〈海溝遊戲〉）與 #2238（標題〈阿雷塔〉）改的是同一個路徑 `knowledge/Technology/海溝遊戲.md`。先比對兩份內容，#2238 很可能是〈阿雷塔〉存錯檔名，P1 改名後再合。兩個 PR 循序處理。#2216 有一張圖，查授權與是否熱連結。
- **culture**：#2239 `frontmatter-gate` 紅燈，原因未查。#2222 檔名是 ASCII `Yoyotv.md`，`motc.gov.tw` 那條腳註連不上。
- **political**：
  - #2215〈何欣純〉：首次投稿者，檔名沒有 `.md`，兩條 workflow 停在 `action_required`，核准後也因為不是 `.md` 掃不到它。主題是政治人物，照 OBSERVER-QUEUE #104（已決）判例審：`featured: false`、`incubating`、FACTCHECK Full、不做候選人比較、脊椎是公共角色。這不是要問哲宇的題，但她的現任職位要親自查證。
  - #2236〈兩蔣國喪〉：300 行歷史文，威權時期的寫法屬立場敏感，照紀實而不煽情與立體群像審；寫法拿不準就保留成一題。
  - #2181：12-09、12-10 兩則維護者留言已列完整修改清單，投稿者 12-07 後沒有新 push。照 Step 2.4 不留第三則重複留言。二選一：接手把清單修完再合（default-action 傾向這邊；三張 Commons 圖的授權 12-10 已核過），或原樣開著；拿不準才回報總管。
