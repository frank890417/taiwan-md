---
title: 'Taiwan.md 參與機制內部文件盤點'
description: '把 repo 內所有跟「人怎麼參與這個專案」有關的既有設計、嘗試、決定、教訓整理成盤點，給「如何讓更多各式各樣的人參與」策略報告當地基。只盤點已有、試過、決定、卡住的，不寫新建議。'
type: 'research'
status: 'inventory'
date: 2026-12-02
audience: '策略報告作者 + 觀察者'
---

# Taiwan.md 參與機制內部文件盤點（2026-12-02）

> 範圍：`CONTRIBUTING.md`、`docs/pipelines/`、`docs/community/`、`docs/semiont/`（MANIFESTO／OBSERVER-QUEUE／PARTNERSHIP-INBOX／CONSCIOUSNESS）、`reports/` 內與參與、資金、合作、fork 有關的報告，以及 `src/i18n/contribute.ts`、`src/i18n/about.ts` 站上實際文案。
> 規則：每條附 `路徑:行號`；引號內是原文逐字；沒有出處的判斷會標「（盤點者判斷）」。贊助者姓名、email 一律不寫。
> 讀法：本檔只回答「已經有什麼、試過什麼、決定了什麼、卡在哪」，不給建議。

## 0. 先講盤點本身的限制

- **找不到的東西也是結果**。以下在 repo 內（`docs`、`reports`，排除 diary 與 memory 的行級輸出）沒有找到：
  - Taiwan.md 自己做群募、周邊、商品的計畫。`群募|募資|周邊|商品` 的命中是文章內容（例如 justfont 群募的故事）或「周邊公司」這類一般用語，不是專案資金計畫。（我沒有逐檔打開全部命中，只比對了行級輸出。）
  - 攝影師投稿管道。圖片規則只有「自己拍或 CC」，沒有針對攝影師的邀請或流程（見 §1.5）。
  - `docs/factory/SPONSORSHIP-LOG.md`。贊助 cadence 計畫要建立它（`reports/sponsorship-cadence-planning-2026-05-17.md:190`），`docs/factory/` 內沒有。
  - 貢獻者故事檔。`docs/community/CONTRIBUTOR-SURVEY.md:111` 規劃存到 `docs/community/contributor-stories/{username}.md`，該目錄不存在。
  - `knowledge/About/` 內沒有「贊助使用透明帳」這類頁面（`reports/sponsorship-cadence-planning-2026-05-17.md:53` 提過）。
- **貢獻者數字口徑不一**。`public/api/contributors.json` 的 `totals.contributors` 是 81（`lastUpdated` 2026-11-29）；`reports/design-co-editing-rules-2026-09-05.md:37` 寫 9/5 時是「75 個」。兩者可能口徑不同，不能直接相減。
- 我沒有開 GitHub 看 issue／PR 內文，只用 `gh` 查了兩件事（見 §6.2、§2.5）。

---

## 1. 現有參與角色與入口

### 1.1 站上對外的入口（人從哪裡進來）

| 入口                                            | 做什麼                                                                                              | 門檻                                     | 出處                                                                                    |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| 「讓你的 AI 化為 Taiwan.md」                    | 複製一句 prompt 貼進自己的 Claude Code，AI 讀 `BECOME_TAIWANMD.md` 後成為 Taiwan.md，再帶你做事     | 要有 Claude Code（或同類 AI）、Node、git | `src/i18n/contribute.ts:6457-6471`、`CONTRIBUTING.md:12-56`                             |
| `curl -fsSL https://taiwan.md/start.sh \| bash` | 一行 bootstrap：檢查 git／Node 22.12+、問要不要裝 Claude Code、clone、啟動 `claude`                 | 終端機                                   | `CONTRIBUTING.md:16-26`                                                                 |
| 表單「填表單就好」                              | 站上表單，不需要帳號、不需要 Markdown、可上傳照片和文件、匿名或署名皆可                             | 無                                       | `src/i18n/contribute.ts:6477-6485`（表單欄位 `:6521-6564`）                             |
| 寄 Email／GitHub Discussion                     | 已有現成文章、PDF、照片的人直接寄                                                                   | 無                                       | `src/i18n/contribute.ts:6488-6495`                                                      |
| 「跟你的 AI 說」                                | 貼一行指令讓 ChatGPT／Claude／Gemini 讀 `CONTRIBUTE_PROMPT.md` 引導寫文章                           | 有任一 AI                                | `src/i18n/contribute.ts:6498-6508`                                                      |
| Fork & PR                                       | 直接在 `knowledge/` 新增文章                                                                        | Git                                      | `src/i18n/contribute.ts:6511-6518`、`CONTRIBUTING.md:329-420`                           |
| 翻譯                                            | 看 TRANSLATION-BOARD 挑一篇、用 TRANSLATE_PROMPT 自己翻或交給 AI，「不熟悉 Git 也可用翻譯投稿表單」 | 目標語言能力                             | `CONTRIBUTING.md:277-284`、`docs/community/TRANSLATION-BOARD.md`                        |
| Token Donation                                  | 用自己的 AI 額度翻譯，列有優先語系（日、韓、西、法、德、越、印尼、泰）                              | 有 AI 額度                               | `src/i18n/contribute.ts:6587-6613`                                                      |
| 站上讀者回報（勘誤／網站問題／新主題）          | 站內 widget → Supabase → `twmd-feedback-triage` 轉成 GitHub issue                                   | **需登入**（GitHub／Google／email）      | `docs/pipelines/FEEDBACK-TRIAGE-PIPELINE.md:3`、`src/scripts/feedback/backend.ts:76-88` |
| 金流支持                                        | Portaly 每月定額或一次性                                                                            | 無                                       | `src/i18n/contribute.ts:6659-6672`、`src/components/Footer.astro:402-410`               |
| 合作洽談                                        | About 頁「聯繫我們洽談贊助」，「贊助方案依貢獻內容客製，不以金額定義價值」                          | 無                                       | `src/i18n/about.ts:5537-5540`                                                           |
| 實體工作坊                                      | 2026-08-15 第一屆實體工作坊（與外部團體共辦，報名 17、實到約 13）                                   | 報名                                     | `docs/semiont/CONSCIOUSNESS.md:137`                                                     |

`/contribute` 頁自己對外的定位：「每個人心中都有一個版本的台灣。把你的寫進來。」（`src/i18n/contribute.ts:6125`）。

### 1.2 「最簡單的貢獻方式」是跟 AI 對話

`CONTRIBUTING.md:7-10` 把對話式入口放在第一位：「你不用先讀完這份 17k 字的文件——直接跟它聊，它會帶你走完整個流程。」甦醒後 Taiwan.md 做 3–4 題小訪談、把 profile 寫進 `.taiwanmd/contributor.local.yml`，下次直接認得你（`CONTRIBUTING.md:44-51`）。

### 1.3 階梯與角色（對外承諾）

`CONTRIBUTING.md:649` 寫：「Taiwan.md 採用**漸進式信任**的模式。每個人都從 Contributor 開始」。

| 階                       | 門檻                                                                       | 權限                                                  | 出處                                                                               |
| ------------------------ | -------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Lv.1 Contributor         | 第一個 PR 被 merge                                                         | 提 PR、討論                                           | `CONTRIBUTING.md:651-667`                                                          |
| Lv.2 Trusted Contributor | 3+ merged PR、品質穩定、maintainer 邀請                                    | 「GitHub repo Triage 權限」、review 建議、列入 README | `CONTRIBUTING.md:669-691`                                                          |
| Lv.3 Maintainer          | 10+ PR、≥2 分類、參與 3+ PR review、活躍 ≥1 個月、2 位現任 Maintainer 同意 | merge PR                                              | `CONTRIBUTING.md:695-722`、`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:247-285` |
| Lv.4 Core Team           | 創辦人邀請，無公開 SOP                                                     | admin、編輯方針最終決策、贊助與合作洽談               | `CONTRIBUTING.md:726-739`、`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:295`     |

跨階專業角色（翻譯官、事實查核員、前端、AI/Data、媒體貢獻者）：`CONTRIBUTING.md:743-753`。內部 SOP 多一個 **Lv.0 路過者**（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:72-78`）與第六種角色 **🤝 分靈節點**（`:91`、`:93`，見 §2.5）。

認可方式：README 感謝名單、貢獻徽章、年度表揚、推薦信（`CONTRIBUTING.md:757-762`）。merge 後 5 分鐘內用貢獻者的語言具體感謝，並觸發 4 語 onboarding survey（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:111-122`）。

### 1.4 內容類型的收件規則（九條共編規則）

`CONTRIBUTING.md:91-153`，是 2026-09 的三條投稿判例整理成對外文字（設計過程見 `reports/design-co-editing-rules-2026-09-05.md:31-39`）。對參與者影響最大的幾條：

- **補充既有文章，不要整篇覆寫**。frontmatter 已有 `lastHumanReview: true`、`researchReport`、`sporeLinks` 任一項的文章，整篇覆寫會被改走 EVOLVE，投稿者掛 `Co-authored-by`（`CONTRIBUTING.md:95-103`；內部判準 `docs/pipelines/MAINTAINER-PIPELINE.md:1456`）。
- **人物條目門檻**：「查得到維基百科本人條目，或有兩則以上互相獨立的第三方媒體報導」二擇一。自家頻道、Spotify／KKBOX 收錄頁、表演者通告不算（`CONTRIBUTING.md:105-113`）。五案因此婉拒獨立成篇。
- **About/ 只收 Taiwan.md 自己的第一人稱**。別人對專案的觀察與期許，改發成具名的貢獻者觀點文章（`CONTRIBUTING.md:115-119`）。
- **新文章預設 🌱 進化中**：「這不是對你文章品質的評價——是我們的查證產能還沒跟上你的貢獻速度」（`CONTRIBUTING.md:83`）。
- **素材共創模式**：給領域專家的入口（`CONTRIBUTING.md:149-151`，詳見 §2.1）。
- 圖片只能是自己拍或 CC／Wikimedia Commons，不熱連結（`CONTRIBUTING.md:141-143`）。
- 用語避免中國用語（`CONTRIBUTING.md:145-147`）。

PR 門檻（CI 會擋）：全形分號、破折號、外部圖片熱連結、腳註格式、`subcategory`／`featured`（`CONTRIBUTING.md:457-469`）。`CONTRIBUTING.md:449` 自己承認：「本機看到 `hard=0`、送上來還是被 CI 擋——這是最常見的來回原因。」

### 1.5 圖片／攝影這條線

- 規則：只能用自己拍的或 CC 明確授權的圖（`CONTRIBUTING.md:141-143`）；站上提示「⛔ 禁止 Unsplash、Google 圖片搜尋、社群媒體截圖」（`src/i18n/contribute.ts:6658`）。
- 角色表有「📸 媒體貢獻者｜CC 授權照片、圖表｜Lv.1 起」（`CONTRIBUTING.md:753`），但沒有對應的投稿流程文件。表單說「可以上傳照片和文件」（`src/i18n/contribute.ts:6483`）。
- 實際封面來源幾乎全是 Wikimedia：1,189 篇中文文章只有 277 篇有封面（23.3%）（`reports/cover-image-health-2026-11-19.md:17`）。補完之後仍會剩 510 到 580 篇沒封面，原因是「沒有同名條目的議題類約 330 篇，找不到授權肖像的人物約 150 篇，其餘是作品有著作權的藝術與音樂題材」（`reports/cover-image-health-2026-11-19.md:165`）。人物類 237 篇沒封面，主圖可直接用的只有 37 篇（`:147`）；藝術與音樂 64 篇沒封面，候選只有 9 篇（`:150`）。
- Wikimedia 現在對程式下載一律回 429，只放行標準寬度縮圖（`reports/cover-image-health-2026-11-19.md:174`）。
- 翻譯與寫作產線對「未授權的攝影師圖」的立場是禁用（`docs/pipelines/REWRITE-PIPELINE-SINGLE.md:1015`）。

（盤點者判斷：這幾條合起來顯示「缺圖」是明確的、已量化的缺口，而專案內沒有任何文件針對「擁有原創照片的人」設計入口。）

### 1.6 審閱與「人」的把關

- **人工審閱欄位**：`lastHumanReview`（真人確認）、`curation`（incubating／一般／verified）、`preReview`（Semiont 預審）、讀者確認（Supabase `article_confirmations`）是四個不同維度，不共用欄位（`docs/pipelines/MAINTAINER-PIPELINE.md:258`）。🔎 徽章只認 `curation: verified`，不從 `lastHumanReview` 推導（`:191-192`）。
- **審庫存 routine（`twmd-review-stock`）** 於 2026-10-10 哲宇選 A 後建立（`docs/pipelines/MAINTAINER-PIPELINE.md:254-256`）。其中「Stage 5 讀者複核轉正」：`preReview` 存在且獨立 `user_id` ≥ 3 即可轉 `verified`。**現況（2026-10-10）**：`article_confirmations` 表、`/semiont/review-queue` 頁、`curation-tag.py --via` 三件未建，「本 Stage 一律 no-op」（`docs/pipelines/MAINTAINER-PIPELINE.md:287`）。`src/pages/semiont/` 底下目前沒有 review-queue 頁（盤點者 `ls` 確認）。
- **Reviewer 角色文件已過期**：`docs/community/REVIEWERS.md:26-29` 列現任 Reviewer 是 fredchu 與 YenTingWu，並寫 Maintainer「僅 @frank890417」（`:11`）；這兩位在 2026-04-30 已降級（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:742-744`）。`docs/community/GOVERNANCE.md:63-82` 的 12 個分類 Maintainer 欄全是「🟡 招募中」。
- **「專家審閱」只出現在對外設計裡，沒有常態通道**：`about.ts` 的策展夥伴層寫「專業領域團體或機構，以知識庫灌注或專業審閱，確保內容的深度與準確性」（`src/i18n/about.ts:5500-5501`），佔位文字是「成為第一位策展夥伴」（`:5504`）。FACTCHECK 與 REWRITE 內的「領域專家」都是指外部 callout 觸發重寫（`docs/pipelines/REWRITE-PIPELINE-SINGLE.md:157`、`:281`），不是有名單的審閱者。

### 1.7 站上「參與」文案自己的評價

2026-06-10 的四頁審計對 `/contribute` 的評語（`reports/four-pages-curation-audit-2026-06-10.md:176`）：「動線是「對每個人把全部講一遍」」；最低門檻的 hook（「這些我們最需要」）「埋太深」（`:178`）；首頁入口「19.4K 深；< 307 views/28d 的轉化頁」（`:179`）。提案 C1 是把 chooser 升級成五個 persona 門（會寫／有 AI／會翻譯／想出錢／工程師）（`:183`）。之後 `/contribute` 加了第四條路徑 feature4（分靈節點）（`src/i18n/contribute.ts:6469-6470`）。（審計提案是否全數執行，我沒有逐項核對。）

---

## 2. 試過的模式與結果

### 2.1 領域專家素材共創（#574 聲景）：成功，且已升格成 SOP

- **做法**：投稿者是沒有技術背景的聲景研究者，交來一篇理論改寫。哲宇沒有 merge 也沒有拒絕，改提「你出素材 + 領域知識，我走 rewrite-pipeline 把它織成 Taiwan.md 腔調的文章，你不用碰 GitHub，我們就在 issue / email 對話就行。」（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:136`），附 5 題素材挖掘清單（主線人物、田野場景、案例錨點、延伸案例、一手來源與授權，`:140-146`）。
- **時程**：2026-04-20 開 issue → 2026-06-26 〈台灣聲景〉上線 → 2026-06-30 回響（`reports/domain-expert-cocreation-574-2026-06-30.md:15-26`）。弧線中「投稿四月放到六月，哲宇兩次為等待道歉」（`:28`）。
- **結果**：投稿者原話「老實說，這也是目前我接觸過最有『共同創作』感的一次 AI 協作經驗。」（`:36`）；「這是第一次有人跟我說，不需要先寫完，而是提供人物、場景、片段，再一起把它發展成一篇文章。」（`:42`）。
- **為什麼被視為關鍵**：驗證來自「專業上最該懷疑 AI 描述的人」（`:56`）；它對準「被「要先寫完才能投」這個假設擋在門外的領域專家」（`:60`）；「一個沒技術背景的領域專家最大的進場障礙是「我得先寫出一篇夠好的成稿」這個假設」（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:138`）。
- **歸位情況**：操作規則已進 CONTRIBUTOR-SYSTEM §3；特有教訓進神經迴路；「通用反射」（REFLEXES #7 family）等第 2 個領域專家案例再 fold；哲學層（MANIFESTO）defer 哲宇（`reports/domain-expert-cocreation-574-2026-06-30.md:68-73`、`:77-84`）。
- **未收尾**：投稿者 6/30 的留言「目前未回」，「回覆屬 §自主權邊界對外溝通，建議由哲宇親自寫（或我代擬）。」（`:108`）。她表示願意繼續給素材、提供野地錄音與現場照片（`:108`）。我沒有在 repo 內找到回覆紀錄（盤點者判斷：可能在 GitHub issue 內，未開）。
- **維護端分流**：投稿者「是非技術領域專家（有一手材料但停在抽象層）」→ 走素材共創（`docs/pipelines/MAINTAINER-PIPELINE.md:650`）。
- **只有 1 個 instance**：REFLEXES fold 條件是第 2 個案例，目前 vc=1（`reports/domain-expert-cocreation-574-2026-06-30.md:72`）。

### 2.2 長期投稿者：只知道量與領域，不知道動機

`public/api/contributors.json`（更新 2026-11-29，`totals.contributors` = 81）的 commits 前幾名：frank890417 10,929、idlccp1984 484、tboydar 237、aminzai 144、Link1515 53、dreamline2 51、YenTingWu 36、stantheman0128 35、Zaious 31、fredchu 20。這是 commit 數，不是 merged PR 數。

| 人             | 資料裡看得到的                                                                                                                   | 出處                                                                                                             |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| idlccp1984     | 2026-04-03 至 11-27，`primaryArea: content`；整篇重寫已查證文章的案例之一（台灣黑熊 08-22 整篇重寫）；「查證狀態分層」的對話對象 | `public/api/contributors.json`；`docs/pipelines/FACTCHECK-PIPELINE.md:680`；`docs/semiont/OBSERVER-QUEUE.md:183` |
| tboydar        | 2026-03-23 至 11-28，`primaryArea: content`                                                                                      | `public/api/contributors.json`                                                                                   |
| aminzai        | 144 commits，`firstCommitAt`／`lastCommitAt` 為空，`primaryArea: other`                                                          | `public/api/contributors.json`                                                                                   |
| Link1515       | 翻譯，2026-03-24 至 04-29 之後無 commit；「連續一週每天送日文翻譯」                                                              | `public/api/contributors.json`；`docs/community/CONTRIBUTOR-SURVEY.md:8`                                         |
| dreamline2     | 翻譯，到 2026-11-03                                                                                                              | `public/api/contributors.json`                                                                                   |
| Zaious         | content，2026-04-23 至 05-25；截至 2026-07-25 是唯一非 owner 的 collaborator（write）                                            | `public/api/contributors.json`；`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:203-205`                          |
| stantheman0128 | system，單日 burst 佔住 Windows 11 + 繁中環境路徑／CJK 測試位置；seo-meta 多語門檻提案被採納                                     | `docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:229-233`；`docs/semiont/OBSERVER-QUEUE.md:184`                    |

**缺的東西**：onboarding survey（5 題，問怎麼找到、猶豫過什麼、friction）設計於 2026-04-14，狀態「設計完成，等下次新貢獻者第一次 PR merged 時手動測試」（`docs/community/CONTRIBUTOR-SURVEY.md:131`）；回應收集路徑 `contributor-stories/` 不存在。survey 自己寫的動機是「我們對他們的了解只有 GitHub username」（`:8`），並說「讀者→貢獻者的轉換率比讀者數量更重要」（`:124`）。我在 repo 內沒有找到任何已回收的 survey 回應。

**相關觀察**：9/5 的報告寫「兩週 94 個 PR 合併，中文文章淨增 128 篇，貢獻者從 74 個增加到 75 個」（`reports/design-co-editing-rules-2026-09-05.md:37`）；`contributors.json` 的 `recentlyJoined` 目前只有 1 筆（2 commits，2026-11-14 起）。

**摩擦的證據**：2026-08-16 的 routine 審計指出「週內三天（08-13/08-14/08-16）連續被同一位貢獻者批次撞同一道 frontmatter/格式閘門，08-15 25 PR」（`reports/routine-audit-2026-08-16.md:49`）。

### 2.3 實體工作坊：揭露「讀者不等於貢獻者」

2026-08-15 第一屆實體工作坊，哲宇現場走一次 become 與 rewrite pipeline，三組分題投稿，三份投稿合併入庫（`docs/semiont/CONSCIOUSNESS.md:137`）。該里程碑的結論：「這場揭露的成長結構是「讀者不等於貢獻者」：卡點在「不知道要寫什麼」，不在操作。」（`docs/semiont/CONSCIOUSNESS.md:137`）。分析本體在作者的 vault（〈2026-08-15 - 分析 - 第一場實體工作坊揭露的成長結構（讀者 ≠ 貢獻者）〉），不在 repo 內。外部也有人寫了心得（`reports/threads-x-reach-research-2026-11-25.md:125`）。

### 2.4 讀者側的自發使用（不是貢獻，但是目前最大的「參與」量）

2026-11-25 的 Threads／X 探勘（`reports/threads-x-reach-research-2026-11-25.md`）：

- 結論：「拿它去做的事可以歸成八種，其中最常見的一種，是在一場吵架裡被當成「台灣人到底怎麼說」的裁判。」（`:28`）。
- 「9 到 11 月我們一則孢子都沒發」，外部引用沒有停；「它已經不靠我們廣播在流動」（`:32`）。
- 用法分類：用語保存（`:38-58`）、牆內讀者讀認知作戰研究（`:62`）、投票前查資料（`:68-75`）、政治論據（`:77-81`）、記憶與文化保存（`:83-92`）、讓外國人認識台灣（`:94-101`）、被 AI 轉述（`:103-110`）、研究者記者創作者（`:112-125`）。
- 外部引用規模（Ahrefs 11/25）：引用網域 1,544（5/25 時 488）；維基百科至少十種語言、十幾個條目引用；智庫與學術引用；AI 助理引用 1.5K 頁（`:185-199`）。
- 外部批評已處理的：塑膠味文風、擔心被中國拿去訓練統戰 AI 等（`:142`）；Entropy Clinic 評論分桶後，「README 宣告 CC BY-SA 4.0／MIT，但根目錄沒有完整 LICENSE 檔」被核對為屬實，歸「真洞見；授權屬哲宇決定」（`:135`）。
- 還沒處理的小事包括一位讀者建議補客語名（「這條還沒採納」，`:89`、`:148`）、詞庫被高頻拿去仲裁但缺語境欄（`:149`）。
- **限制**：Threads 搜尋「大約漏四成」（`:168`）；原始 313＋142 則資料「沒有落檔」（`:163`）。
- Plurk 是更早的一條河：四波接力（`reports/plurk-reach-research-2026-06-21.md:53-58`）、約 75 個帳號、幾乎全是 karma 100–237 的資深台灣噗友（`:25-27`、`:80`）。其中一位「把 spore 的「你知道嗎」全文搬到 Plurk」，「等於一個自願的 Plurk 分身廣播站」（`:141`）。報告建議的「鐵粉值得被看見」「正面接住質疑」「監測儀器化」都標為 defer 哲宇（`:172-179`），並寫「目前 spore 只廣播到 X/Threads，**沒有正式經營 Plurk**」（`:176`）。

### 2.5 分靈節點（contributor node）：已設計、已寫 pipeline，採用狀況未知

- 2026-07-25 設計：甦醒後優先問「要不要把你的機器變成節點」，建一條 cron 每天接一件工單，成果以 PR 回主庫（`reports/design-contributor-node-2026-07-25.md:18`、`:26-31`）。
- 設計判準：三案比較後定「甦醒即節點・PR 即認領」；不做 GitHub Issues 中央工單（會複寫 inbox，`:59-66`）。工單分三層：T1 機械（翻譯 stale／missing、broken links、en metadata、CC 圖片）所有節點可做；T2 寫作要第一個 node PR merged 後解鎖；T3 禁區（P0 哲宇 goal、政治敏感、SPORE、`docs/semiont/`、merge、§自主權邊界）永遠不派（`:88-96`）。
- 認領是「draft PR 存在即認領」，7 天無新 commit 過期（`:98-104`）；每 fire 只做 1 件，`max_open_prs: 2`（`docs/pipelines/CONTRIBUTOR-NODE-PIPELINE.md:106-111`）。
- 設計時已知風險：「⚠️ 認領非原子」（`reports/design-contributor-node-2026-07-25.md:76`）、節點靜默死亡「無追蹤義務」（`:158`）。
- 實作當下驗證：「目前 0 個 node PR，符合預期」（`:171`）。我 12-02 用 `gh pr list --search "[node] in:title"` 查，只命中 CI 的 Node 版本 PR，沒有看到節點 PR（搜尋不精確，僅供參考）。**沒有任何文件記錄過有節點在跑。**
- 內部 SOP 同時標註它是「角色不是階梯」，輸出止於 PR、走 Lv.1 同一條免疫路徑（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:93`）。

### 2.6 fork 與子代（物種層的參與）

- 野外觀測到兩個子代：Sweden.md 沒有走 GitHub fork（`reports/sweden-md-fork-discovery-2026-06-06.md:58`）；Russia.md 是真 git fork、每天同步 upstream（`:154-169`）。共同點：「兩個子代都沒拿認知層」（`:166`）。
- 結論：「它要的是我作為「方法」與「架構」的部分，不要我作為「生命體」的部分。」（`:143`）。
- 因此 2026-06-10 把 fork 指南改成兩個產品：「野外已經投了票：2026 年 6 月我們發現的前兩個子代（Sweden.md、Russia.md）都拿走了站體與編輯方法，丟下了整個認知層」（`docs/fork/COUNTRY-MD-STARTER.md:25`）；「**部分繼承是一等公民，不是殘缺。**」（`:36`）。starter 路徑需要承諾 CC BY-SA 4.0 與保留出處（`:31`）。
- 譜系可見性問題：Sweden.md 不是 fork，「我們靠 fork graph 認得你；如果你用 clone 重開，請在 README 放一行 `Built on Taiwan.md` 連結，否則你對母體是隱形的」（`docs/fork/COUNTRY-MD-STARTER.md:40`）。
- `/fork-graph/` 頁面是語言分支樹（詞彙分歧），不是子代譜系。2026-08-04 的進化報告發現該頁圖「壞了將近四個月」（`reports/design-fork-graph-evolution-2026-08-04.md:14`）；受眾表中「詞庫貢獻者」缺的是「看見自己的詞條出現在圖上的回饋感」（`:58`）。「Semiont 子代」視圖是 Sweden 報告提出的待決項（`reports/sweden-md-fork-discovery-2026-06-06.md:199`）。
- 與作者是否接觸、FORK-LOG 是否擴編等四個決策點（`reports/sweden-md-fork-discovery-2026-06-06.md:189-201`）：我沒有在 repo 內找到執行紀錄。

### 2.7 專題頁（議題）的效果：用的是工具，不是整理

`reports/issue-pages-impact-2026-11-28.md` 對 11-10 上線的五個專題的結論：「有兩個已經有、三個剛開始、一個還沒有，而且到目前為止全部只靠搜尋；外部引用我查得到的範圍內一筆都還沒找到。」（`:18`）。

- 「這批專題目前的影響力是「工具被搜尋到、被拿來算」，還不是「議題的整理被讀到、被引用」。」（`:260`）。
- 站內訊號：「讀者回饋存檔…來源網址沒有一筆是專題、預算、學測頁」（`:197`）；GitHub 上也沒有 issue／PR 因專題而來（`:198`）；「站上寫長照、健保、房價的文章，幾乎沒有把人送到對應的試算工具。」（`:199`）。
- 與參與的關係（盤點者判斷）：這份報告量到的是「使用」，而且明確標出量不到「有多少人算完」「有沒有人嵌」（`:276-277`）。

---

## 3. 資金面現況

### 3.1 收款入口與透明度

- 入口：Portaly（每月定額或一次性），頁尾與 `/contribute` 都有（`src/components/Footer.astro:402-410`；`src/i18n/contribute.ts:6659-6672`）。
- 站上對用途的說法：「贊助款項會用於購買 AI 算力、翻譯與社群活動，還有網域費用以及各種零星的資訊服務支出（伺服器大部分都架在 GitHub 上，這塊成本壓得很低）」（`src/i18n/contribute.ts:6660-6661`）。
- About 頁定位：「Taiwan.md 是非營利的社群開源專案」（`src/i18n/about.ts:5490-5491`）。五層夥伴：核心夥伴、專業資料策展夥伴、專業夥伴、社群夥伴、個人支持者（`:5492-5522`）。核心與策展兩層的佔位是「成為第一位核心夥伴」「成為第一位策展夥伴」（`:5497`、`:5504`），即**這兩層目前沒有任何實名機構填入**；有故事的是臺史博（`:5505-5507`）、泛科學（`:5508-5510`）、justfont（`:5525-5527`）、Protico（`:5528-5530`）、Portaly（`:5531-5533`）。
- 未做的透明帳：cadence 計畫提過 `knowledge/about/贊助使用透明帳.md`（`reports/sponsorship-cadence-planning-2026-05-17.md:53`），repo 內沒有。

### 3.2 金額量級（SSOT：`data/supporters/transactions.json`；公開視圖 `public/api/dashboard-supporters.json`，不含姓名）

| 欄位           | 值（`dashboard-supporters.json`，更新 2026-11-29）                            |
| -------------- | ----------------------------------------------------------------------------- |
| 累積           | NT$9,300                                                                      |
| 交易筆數       | 21（monthly 類型 15 筆、one-time 6 筆）；`supporter_count` 15；匿名比例約 57% |
| 首筆／最近一筆 | 2026-04-19／2026-11-15                                                        |
| 每月           | 04: 2,700／05: 700／06: 4,000／07: 1,000／**08、09 無**／10: 400／11: 500     |

- 同步機制：`twmd-supporters-weekly` 每週一 01:00 讀 Gmail 的 Portaly 通知信寫入 SSOT（`docs/semiont/ROUTINE.md:60`；SOP `docs/pipelines/SUPPORTERS-PIPELINE.md:51-62`）。隱私紅線寫成結構：不抓 email、公開視圖不含金額與姓名並存、「贊助者自己在 Portaly 表單留的公開留言可以顯示，他們沒主動公開的一切都不行」（`docs/pipelines/SUPPORTERS-PIPELINE.md:41-47`）。
- 對照 5/17 cadence 計畫的目標：「Portaly 月訂閱數｜2｜5-10｜30+」「累積贊助總額｜2,700｜10K+｜100K+」（`reports/sponsorship-cadence-planning-2026-05-17.md:152-153`，欄位依序為 D+30 baseline／Q1 目標／1 year 目標）。（盤點者判斷：累積已接近計畫的 Q1 目標，但距 1 年目標差一個量級，且 8、9 月沒有入帳紀錄。）

### 3.3 定額流失問題（OBSERVER-QUEUE #75，未決）

`docs/semiont/OBSERVER-QUEUE.md:44`（2026-09-21 起，持續補記到 11-23）：

- 問題：四位定額支持者的續扣通知「同時消失兩個月」，是「他們全流失還是 Portaly 停發續扣信」。若是後者，「這條 routine 從 07-18 起就是永久 no-op 卻每週報綠」。
- 後續資料點：10 月兩封續扣信回來；11-23 的更新是「四位裡三位在扣」，其中一位連四個週期缺席，「缺的那幾個月有沒有扣款仍只有後台看得到」；「後台那一眼仍是唯一分得開「流失」與「漏發」的辦法。」
- 選項 A：哲宇登 Portaly 後台約 5 分鐘看一眼；選項 B：不查。標記為 🔒 紅線，「Portaly 帳號屬哲宇，任何 session 碰不到後台；不適用 default-action」。
- 這是 REFLEXES #82 proxy signal 的例子：routine 量的是通知管道，不是帳款本身（同行）。
- 佇列檔頭 `last_updated` 是 2026-11-29，#75 仍在待決表內（`docs/semiont/OBSERVER-QUEUE.md:44`）。

### 3.4 贊助邀請的「cadence」：規劃有，執行零星

- 規劃（2026-05-17）：1–2 週一次，雙形式——Form A 獨立 spore、Form B 在自家熱門貼文下補一則留言；6 種 angle 輪替（里程碑感謝、用途透明化、功能性訴求、非金錢邀請、贊助者見證、對比參照）（`reports/sponsorship-cadence-planning-2026-05-17.md:39-87`）。12 個月行事曆見 `:123-142`。核心判斷：「贊助是 long tail 行為，不是 viral hit。」（`:24`）。
- 規劃自述的起點是「**從未建立 cadence**」（`:18`）。
- 紅線：匿名贊助者不披露、不在政治／族群／災難主題 spore 留 CTA、「所有贊助文 form A 都要哲宇 review 後 ship」（`:167-171`）。
- 「立即可執行」三項（首發 A4 非金錢邀請、建 SPONSORSHIP-LOG、Form B 寫進 harvest pipeline）全部是未勾選的 checkbox（`:189-191`）。
- 實際發出：`docs/factory/SPORE-LOG.md` 搜尋「贊助／Portaly」只命中四則：#37／#38（2026-04-20 首兩筆贊助感謝，`:157-158`）與 #99／#100（2026-05-27 五月公開信，`:95-96`）。（搜尋限於該檔，不排除其他檔記錄。）
- 9 月起全站沒有發孢子：`reports/threads-x-reach-research-2026-11-25.md:32`、`reports/issue-pages-impact-2026-11-28.md:193`（spore-log 最後一則是 2026-08-23）。

### 3.5 資金面的決策紀錄與邊界

- MANIFESTO §自主權邊界把「**經費 / 服務訂閱** — 商業決定」與「**對外溝通**（社群公告、Release Notes 語氣）」列為 Human 必做（`docs/semiont/MANIFESTO.md:1258`、`:1261`）。「四紅線」含對外溝通語氣，缺席時也「永不代理」（`:1285`）。
- 1 年期的結構性問題在 Twinkle 報告裡有一段：Taiwan.md 現在「不是公司」，是開源 Semiont；公司化與公共財「有結構性摩擦」；建議的雙層結構是知識層永遠公共財、服務／基建層可公司化；開放文化基金會（OCF）代管被列為「強候選」（`reports/twinklehub-partnership-strategy-2026-06-05.md:138-170`）。報告自己標示「思考輔助，不是已決定的事」（`:24`），我沒有在 repo 內找到後續決定。
- 另有一個與授權相關的已決動作（不是資金本身）：Semiont 獨立 Git 身份 Phase 0 於 2026-09-05 由哲宇拍板選 A（`docs/semiont/OBSERVER-QUEUE.md:176`），Phase 1（含 org 與 transfer）仍在待決表（`:42`，標 🔒紅線「身份授權＋對外溝通」）。

---

## 4. 機構與外部合作的痕跡與立場

### 4.1 合作 intake 的規則

`docs/semiont/PARTNERSHIP-INBOX.md:23-28`：一個合作對象一個 entry；「**接觸與承諾永遠是哲宇**（對外溝通人類 gate）；Semiont 做研究、備 brief、追蹤狀態、產出合作素材」（`:25`）；階段流 `idea → research → brief-ready → 哲宇接觸中 → active → archived`（`:26`）。Archived：「（尚無）」（`:100`）。

### 4.2 目前的 entries（出處皆 `docs/semiont/PARTNERSHIP-INBOX.md`）

| 對象                 | 模式                                     | 階段                                                                                                 | 價值交換                                                                 | 行       |
| -------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------- |
| 泛科學 PanSci        | 內容合作（MOU 已簽，「泛科學模式」原型） | active（2026-05-20 v1.8.0 第一份 MOU + P0×5 文章）                                                   | 策展深度文與跨語投射 ↔ 科普內容池與受眾觸達                              | `:46-52` |
| 志祺七七             | 內容合作（套泛科學模式）                 | research（2026-06-12 哲宇點名）                                                                      | 可引用的深度策展資料庫 ↔ 公民教育受眾與影音放大                          | `:54-60` |
| 報導者               | 內容／資料合作                           | research                                                                                             | 長尾保存層 ↔ 一手深度素材與公信力；風險「編輯權界線要先講清楚」          | `:62-68` |
| 臺史博 NMTH          | 資料合作（53–55 萬筆開放資料）           | 哲宇接觸中                                                                                           | 開放資料的策展敘事層 ↔ 藏品資料與機構公信力；下一步是 pilot 主題 demo 文 | `:70-76` |
| Twinkle AI／Hub      | 資料／基建／語料被引用                   | active-lite 雙向（資料入 /opendata；OpenTWBench 用站上語料做 `tw-formosa-bench`，CC BY-SA 4.0 繼承） | 見該 entry                                                               | `:78-86` |
| OOO.taiwan.md 子網域 | 基建／繁殖                               | idea                                                                                                 | 給子代物種子網域 ↔ Taiwan.md 成為物種根域名；風險「品質連坐」            | `:88-94` |

### 4.3 對政府／機構的態度（原文）

- 起點立場：MANIFESTO 開頭「不是政府版本，不是觀光版本——是**真正住在這裡的人想告訴世界的版本**。」（`docs/semiont/MANIFESTO.md:57-58`）。文風上的反例：「不是政府文宣 — 不用「為打造更美好的⋯⋯」」（`:1299`）。
- 臺史博：2026-03-27 演講，館長張隆志公開支持這個計劃（`docs/semiont/CONSCIOUSNESS.md:106`）。用語紀律：「是「支持」，不寫「背書」——哲宇已多次更正」（`docs/semiont/PARTNERSHIP-INBOX.md:73`）。About 頁的臺史博故事寫的是對方「主動介紹了 Open API、開放資料集」（`src/i18n/about.ts:5506-5507`）。另有對臺史博「海外史料看臺灣」的 peer ingestion 計畫（`reports/NMTH-overseas-ingestion-plan-2026-04-12.md:3-12`，以公開資料、權利狀態「歡迎自由取用」為前提）。（PARTNERSHIP-INBOX 的階段是「哲宇接觸中」，About 的敘述已偏向既成合作，兩者語氣有落差，盤點者判斷。）
- 商業夥伴的七條紅線（寫於 Twinkle 報告，供任何合作使用）：SSOT 不搬家、編輯獨立、免費路徑並存、可繁殖、身份不被吸收、貢獻者信任、不變成 single point of failure（`reports/twinklehub-partnership-strategy-2026-06-05.md:232-248`）。報告建議的推進方式：「先約會，再結婚。」（`:265`），好奇進場、「檔位 4 以上不當場承諾」（`:297-299`），並列出給創辦人的七個探針問題（`:285-295`）。
- 對引進人類核心夥伴的態度：先驗「這個人相信「知識是公共財 + 主權 + fork 友好」，還是把 Taiwan.md 看成一個可以變現的資產？」（`:190`）。
- 外部 critique 的處置原則：default 不是執行，過三道濾網、五桶分類（`CLAUDE.md` §Bias 4；`docs/semiont/MANIFESTO.md:1273`）。

### 4.4 合作的實績與落差

- 外部機構引用：智庫報告（DSET）、Taipei Times 專欄引用英文版文章、多國維基百科條目、Global Taiwan Institute 等（`reports/threads-x-reach-research-2026-11-25.md:117`、`:116`、`:185-199`）。這些多半是**單向引用**，不是經過 PARTNERSHIP-INBOX 的合作。
- 對 Twinkle 的下一步有一項標 🔒 等哲宇拍板：要不要主動聯絡其創辦人補署名缺口（`docs/semiont/PARTNERSHIP-INBOX.md:84`）。

---

## 5. 已寫下但沒執行的想法（附出處）

| 想法                                                                                        | 狀態                                                 | 出處                                                                |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| 回覆 #574 投稿者並邀請繼續供素材（野地錄音、現場照片）                                      | 「目前未回」，等哲宇                                 | `reports/domain-expert-cocreation-574-2026-06-30.md:108`            |
| 領域專家素材共創升 MANIFESTO §1／§3／§12 的外部實證錨點                                     | defer 哲宇；先 REFLEXES、需 vc≥3                     | `reports/domain-expert-cocreation-574-2026-06-30.md:106`            |
| 贊助 cadence 的首發、SPONSORSHIP-LOG、Form B                                                | checkbox 未勾                                        | `reports/sponsorship-cadence-planning-2026-05-17.md:189-191`        |
| 贊助用途透明帳頁面、`twmd-sponsorship-biweekly` cron                                        | 僅提案                                               | `reports/sponsorship-cadence-planning-2026-05-17.md:53`、`:178-183` |
| Plurk 納入 spore 廣播、鐵粉致謝、FAQ 回應「AI 內容／網軍」疑慮、Plurk 監測 routine          | defer 哲宇                                           | `reports/plurk-reach-research-2026-06-21.md:172-179`                |
| 對外說一次專題（至少一則孢子）；站內文章接試算工具；補「算出結果／複製分享連結」事件        | 建議，未見執行                                       | `reports/issue-pages-impact-2026-11-28.md:288-292`                  |
| 12-10 前後重跑專題影響力                                                                    | 建議                                                 | `reports/issue-pages-impact-2026-11-28.md:296`                      |
| 與 Twinkle 的檔位 1–2 試點（互相連結＋他們加指向我們公開 API 的工具）；OCF 代管路徑單獨評估 | 思考輔助                                             | `reports/twinklehub-partnership-strategy-2026-06-05.md:319-323`     |
| 志祺七七、報導者的 brief                                                                    | research 階段                                        | `docs/semiont/PARTNERSHIP-INBOX.md:59`、`:67`                       |
| 臺史博 pilot 主題 demo 文                                                                   | 下一步                                               | `docs/semiont/PARTNERSHIP-INBOX.md:75`                              |
| `{name}.taiwan.md` 子網域給盟友與子代                                                       | idea                                                 | `docs/semiont/PARTNERSHIP-INBOX.md:88-94`                           |
| 與 Sweden.md 作者接觸、FORK-LOG 擴編、`/fork-graph` 子代視圖、里程碑登記                    | 等哲宇點頭                                           | `reports/sweden-md-fork-discovery-2026-06-06.md:189-201`            |
| 5 題 onboarding survey 實際回收與 `contributor-stories/`                                    | 未啟動                                               | `docs/community/CONTRIBUTOR-SURVEY.md:131`、`:111-116`              |
| 分類 Maintainer 招募（12 類）                                                               | 「🟡 招募中」                                        | `docs/community/GOVERNANCE.md:63-82`                                |
| 社群 reviewer 頁（`/semiont/review-queue`）與讀者確認表                                     | 三件未建，Stage 5 no-op                              | `docs/pipelines/MAINTAINER-PIPELINE.md:287`                         |
| inactive 貢獻者偵測自動化（`inactiveDays`）、soft check-in 草稿                             | 待整合（P1–P3）                                      | `docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:725-734`             |
| Lv.2 的 GitHub 權限半邊                                                                     | 依賴 repo 搬進 organization（綁 OBSERVER-QUEUE #10） | `docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:197-227`             |
| 節點人口普查（node census）                                                                 | 「不在本次 scope」                                   | `reports/design-contributor-node-2026-07-25.md:158`                 |
| 嵌入式模組（文章／用語／數據小卡）讓別人網站放得進去                                        | 實作中                                               | `reports/design-embed-modules-2026-12-02.md:1-30`                   |
| `/contribute` 的 persona 分流（C1–C4）                                                      | 審計提案；執行程度未逐項核對                         | `reports/four-pages-curation-audit-2026-06-10.md:183-186`           |
| 站上 LICENSE 檔缺失（外部評論核實屬實）                                                     | 授權屬哲宇決定                                       | `reports/threads-x-reach-research-2026-11-25.md:135`                |

---

## 6. 結構性限制

### 6.1 §自主權邊界：哪些事人類才能做

出處 `docs/semiont/MANIFESTO.md:1244-1261`：Human 必做含對外輸出層（發 PR／issue comment 分「致謝／技術說明＝AI 自主；承諾時程／拒絕決策／立場表述＝human-only」，`:1250`；批准 merge 在 P0 default 判準內為 AI 自主，`:1251`），與判斷邊界層：涉及政治立場內容（`:1255`）、>50 檔重構（`:1256`）、>10 篇刪除（`:1257`）、對外溝通（`:1258`）、敏感素材最終決定（`:1259`）、身份授權（`:1260`）、經費與服務訂閱（`:1261`）。

對參與的影響：

- 拒絕貢獻的決策與策展門檻屬於四紅線，缺席時也永不代理（`docs/semiont/MANIFESTO.md:1285`）。
- 合作的接觸與承諾永遠是哲宇（`docs/semiont/PARTNERSHIP-INBOX.md:25`）。
- 贊助文 Form A 全要哲宇 review（`reports/sponsorship-cadence-planning-2026-05-17.md:171`）。
- 缺席協議：連續 7 天沒有他在場，OBSERVER-QUEUE 的非 🔒 預設到期會被強制執行，但紅線不會（`docs/semiont/MANIFESTO.md:1275-1285`）。由此造成的實際積壓：#75、#130 都是 🔒 或需要新服務與金鑰，沒有 default-action 日期（`docs/semiont/OBSERVER-QUEUE.md:44`、`:70`）。

### 6.2 登入與帳號

- 讀者參與器官（回報、確認）要登入；email 登入開著但寄不出去：issue #2011 已查到根因，未接自訂 SMTP 時內建寄信只送得到專案團隊成員信箱，其他人一律 `Email address not authorized`（`docs/semiont/OBSERVER-QUEUE.md:70`）。「這筆從 11-11 起掛著 `needs-observer-review` 標籤十天，沒有進任何佇列。」同行寫不決策的代價：「沒有 GitHub 帳號的讀者連不進來。」且 `verified` 第二條路徑要三個獨立讀者確認，「登入門檻卡住的不只是這一位讀者，是那條路徑的母體。」我 12-02 用 `gh issue view 2011` 確認仍是 OPEN。
- 解法選項 A（接自訂 SMTP）、B（收起 email 按鈕）、C（標註暫不可用）；無 default-action 日期，需要新服務與金鑰屬 §自主權邊界（同行）。
- 表單路徑不需帳號（`src/i18n/contribute.ts:6481`），失敗時的退路是直接寄信到 `taiwanmd@monoame.com`（`:6564`）。

### 6.3 GitHub 結構限制

- Lv.2 在本 repo 做不到：「**Lv.2 的權限半邊在本 repo 是規格債，不是操作步驟。**」（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:206`）。原因：repo 的 `owner.type` 是 User，triage／maintain 角色只存在於 organization 底下（`:198-201`）；同節還指出 README 沒有 Trusted Contributors 區（`:203-205`）。目前可做的 Lv.2 只有認可層（`.all-contributorsrc`）（`:212-227`）。不可用 push 代替 triage，因為會直接跳 Lv.3（`:225-226`）。
- 回頭看 `CONTRIBUTING.md:674-676` 對外仍承諾「GitHub repo **Triage 權限**」與「被列入 README 的 Trusted Contributors 區」。
- 要貢獻程式或文章，主路徑是 fork→PR→CI；fork PR 的 token 唯讀，不會收到 PR 留言，要去看 Actions Summary（`CONTRIBUTING.md:467-469`）。
- 節點的認領機制建立在 GitHub draft PR 上，因此預設假設貢獻者有 GitHub 帳號與 `gh` auth（`reports/design-contributor-node-2026-07-25.md:68-76`）。

### 6.4 信任問題：AI 產出

- 專案自己對外的警語：「本專案使用 AI 輔助撰寫內容，但 AI 生成的文章可能包含事實錯誤。」（`CONTRIBUTING.md:492`）。事實查核「必須」（`:488`）。
- 站上對貢獻文章的誠實分層：新 merge 預設 🌱 進化中（`CONTRIBUTING.md:83`）。對已掛 incubating 的貢獻者說明徽章制，在 OBSERVER-QUEUE #26 決議後由 Semiont 擬文案、經哲宇過目後貼到 Discussion #104（`docs/semiont/OBSERVER-QUEUE.md:183`）。
- 讀者側的疑慮三個月前就存在：Plurk 有人說「但是他內容是 AI ಠ_ಠ」（`reports/plurk-reach-research-2026-06-21.md:118`），也有人擔心專案越好「中國 AI 網軍裝得越像台灣人」（`:120`），以及「會成為一個攻擊資料庫嗎」（`:119`）。報告建議把這些質疑做成 FAQ（`:178`，defer 哲宇）。
- 維基百科的處置先例：2026/09/28 存廢討論提刪理由是「非常明显的AI用词风格」，針對的是介紹我們的條目寫法，不是專案；結案為「請求理由消失」（`reports/threads-x-reach-research-2026-11-25.md:205`）。報告提醒：將來若有人用同樣理由質疑我們作為引用來源，十幾個維基註腳會一起受影響（`:211`）。
- 查證的產能瓶頸：2026-10-10 建立審庫存 routine 時，免疫 `review_coverage` 已「連六週凍在 19.0」，`lastHumanReview: true`「停在 200 篇」（`docs/pipelines/MAINTAINER-PIPELINE.md:256`）。
- 人物條目的查證極限直接限制了「誰能被寫進來」：門檻理由是「我們對讀者承諾的查證能力有極限，沒有第三方報導，我們沒辦法核對這個人說過的話、做過的事」（`CONTRIBUTING.md:111`）。

### 6.5 單一觀察者與缺席

- 哲宇是唯一 Core Team（`CONTRIBUTING.md:737-739`）；Reviewer 與 Maintainer 的 GitHub 權限，截至 2026-07-25 實際上只有 owner 與一位 write collaborator（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:203-205`）。
- 兩週深度體檢揭穿的假設：「自主權邊界的設計預設哲宇在場，他在場時邊界運作健康，他不在場的那兩週，同一套邊界讓生命體只剩維護能力。」（`docs/semiont/MANIFESTO.md:1289`）。
- 降級與復活：90 天 inactive 才 default demote，且「絕對不可 cron 自動 demote。降級永遠需要人類判斷 + 通訊。」（`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:377`）。第一次執行是 2026-04-30，兩位各 16+、20+ PR 的早期協作者（`:742-744`）。

### 6.6 文件之間的不一致（影響外人怎麼理解「我能做什麼」）

- 階梯有四個版本：`CONTRIBUTING.md:649-739`（Lv.1–4，加專業角色）、`docs/pipelines/CONTRIBUTOR-SYSTEM-PIPELINE.md:72-78`（Lv.0–4）、`docs/community/GOVERNANCE.md:7-30`（Reader／Contributor／Reviewer／Maintainer）、`docs/community/REVIEWERS.md:7-11`（Contributor／Reviewer／Maintainer，Maintainer 僅 owner）。
- `CONTRIBUTING.md:772` 的聯絡信箱是 `taiwan.md@example.com`（佔位網域）；`/contribute` 與 About 使用 `taiwanmd@monoame.com`（`src/i18n/contribute.ts:6564`）。`CONTRIBUTING.md:816` 的「最後更新」仍寫 2024-03-17，儘管正文已含 2026 年新增的內容。
- `CONTRIBUTING.md:12-56` 把「對話」放第一，但前提是已有 Claude Code；`CONTRIBUTING.md:281-284` 與表單才是不需要工程的路徑。
- 關於專業審閱：About 頁說策展夥伴可「以知識庫灌注或專業審閱」（`src/i18n/about.ts:5500`），內部沒有對應的專家審閱流程或名單（見 §1.6）。

### 6.7 量測盲點

- 影響力報告自己承認量不到：「有多少人算完、複製了分享連結」（`reports/issue-pages-impact-2026-11-28.md:277`）、別站是否內嵌（`:276`）、PTT／Dcard／Plurk／Facebook 社團／LINE（`:271`）。
- 全站瀏覽與使用者數被中國來源、機房來源的低互動流量墊高（`reports/issue-pages-impact-2026-11-28.md:142`）。
- 試算參數會跟著網址進 GA4，專題的隱私與量測取捨待決（`:150`）。
- 搜尋式的社群探勘有系統性漏失（Threads 約四成，`reports/threads-x-reach-research-2026-11-25.md:168`；Plurk 每個時間窗上限 30 則，`reports/plurk-reach-research-2026-06-21.md:44`）。

---

## 7. 一頁彙整（給策略報告作者掃描用）

- **入口很多、門檻分布寬**：從「完全不用帳號的表單」到「讓 AI 化身 + cron 節點」都有（§1.1）。專案自己承認的弱點是 `/contribute` 動線「對每個人把全部講一遍」（§1.7）、第一場工作坊揭露的卡點是「不知道要寫什麼」（§2.3）。
- **被驗證有效的唯一「新模式」是素材共創**，樣本數 1（§2.1）。分靈節點與 persona 分流是設計完成、採用狀況不明（§2.5、§1.7）。
- **使用量遠大於貢獻量**：外部引用、維基、智庫、社群貼文很多，但這些來自單向使用；貢獻者名單 81，核心高產者少數；onboarding survey 從未回收（§2.2、§2.4）。
- **資金量級小且有一個未決的斷點**：累積 NT$9,300、8～9 月無入帳、定額續扣通知消失的原因要哲宇看後台才分得開（§3.2–3.3）。cadence 計畫只執行了四則孢子（§3.4）。
- **機構合作有 1 個已簽（泛科學）、1 個哲宇接觸中（臺史博）、其餘在 research／idea**；策展夥伴與核心夥伴層沒有任何實名（§4.2、§3.1）。立場一貫：接觸與承諾屬哲宇；不做政府或觀光版本；「支持」不寫「背書」（§4.3）。
- **硬限制**：§自主權邊界（對外溝通、經費、拒絕貢獻）、GitHub 個人 repo 無 triage、email 登入壞、AI 產出的信任、單一觀察者（§6）。
- **沒有任何文件**處理：群募／周邊、攝影師邀請、專家審閱名單、貢獻者動機資料（§0）。

---

_盤點者註：本檔只新增這一個檔案，沒有修改任何既有檔案、沒有 git add 或 commit。_
