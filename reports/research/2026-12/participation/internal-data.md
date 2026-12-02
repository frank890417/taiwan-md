---
title: '誰在參與 Taiwan.md：內部數據量測（2026-12-02）'
type: research-raw
scope: 只量測、不寫建議；量不到的標「量不到」
measured: 2026-12-02
repo_first_commit: 2026-03-17
---

# 誰在參與 Taiwan.md：內部數據量測

> 量測日 2026-12-02，repo 首個 commit 2026-03-17，全部時間窗約 8.5 個月。
> 所有數字旁附指令或檔案路徑。個人層級只出現公開 GitHub handle 與 git 公開作者名；贊助者、讀者回報者一律只給計數。
> 作者統計用 mailmap（`%aN`）、排除 merge commit（`--no-merges`）。手寫的分析腳本在 session scratchpad（`g.py`），邏輯等同下面描述的指令。

## 0. 先看這幾個數字

| 項目                                                   | 數字                    | 來源                                                     |
| ------------------------------------------------------ | ----------------------- | -------------------------------------------------------- |
| 非 merge commit 總數                                   | 17,078                  | `git log --no-merges --format=x \| wc -l`                |
| 其中 Semiont routine／機器作者（含哲宇帳號掛 🧬 開頭） | 14,192（83.1%）         | commit 標題以 🧬 開頭，`git log --no-merges --format=%s` |
| 外部人類作者 commit（去重後 83 人合計）                | 1,485（8.7%）           | 見 §1                                                    |
| 外部人類 git 作者（去重後）                            | 83 人（未去重 87）      | §1                                                       |
| 外部 PR 作者（排除 `frank890417`）                     | 78 人、1,393 個 PR      | §2                                                       |
| 網站上的外部、真人開的 issue 作者                      | 61 人                   | §2                                                       |
| 近 30 天仍有 commit 的外部作者                         | 10 人（近 60 天 13 人） | §1                                                       |
| 文章人工審閱比例                                       | 196／1,195 = 16.4%      | §9                                                       |
| 單次贊助累積                                           | NT$9,300、21 筆         | §6                                                       |

## 1. Git 作者分布

### 1.1 全期間作者數

指令：`git log --format='%aN' | sort -u | wc -l` → **93 個 unique 作者名**（`.mailmap` 31 行）。

排除對象（機器／管理者）：哲宇（`Che-Yu Wu`，9,843 個非 merge commit）、`Taiwan.md Semiont`（5,663，email 為 GitHub App `taiwanmd-semiont[bot]`）、`Taiwan.md`、`Taiwan.md Contributor`、`Claude`、`houston[bot]`（名稱含 bot）。（`git shortlog -sn`含 merge 時，`Taiwan.md` 48、`Taiwan.md Contributor` 54、`Claude` 8 筆；我未逐一確認它們背後是人還是機器，一律歸入排除）。以上共排除 6 個名稱 → 外部人類作者 **87 個名稱**。

mailmap 沒合併的同人多名（我手動去重，**屬判讀，非自動**）：

- `idlccp02` → `idlccp1984`
- `Po-Han (Stan) Shih · 施博瀚` → `Po-Han Shih`
- `唐鳳` → `Audrey Tang`
- `Bugn!i!` → `bugnimusic`

去重後 **83 人**。其中 `tboydar-agent` 名稱顯示為 agent 帳號（12 commit），我保留在 83 內（無法從 git 判斷背後是人還是 agent）；`Link1515`、`dreamline2` 依 CLAUDE.md 是 maintainer，也保留在 83 內，因為使用者要求的排除只有哲宇與 bot。

### 1.2 外部作者清單（commit 數前 15 與其碰的目錄）

目錄分類用 `git log --no-merges --name-only` 的路徑首段粗分：`content-zh` = `knowledge/<類別>/`（中文原稿）、`translation` = `knowledge/{en,ja,ko,es,fr,de,ru,pt,vi,id,ar,hi}/`。數字是「檔案觸碰次數」，不是 commit 數。

| 作者（git 名）            | commits | 首次       | 最後       | 活躍月份數 | 主要目錄（檔案觸碰次數）                    |
| ------------------------- | ------- | ---------- | ---------- | ---------- | ------------------------------------------- |
| idlccp1984（含 idlccp02） | 494     | 2026-03-27 | 2026-11-27 | 8          | content-zh 489、src 2                       |
| Dar                       | 193     | 2026-03-26 | 2026-12-02 | 7          | content-zh 374、translation 365、scripts 13 |
| 柒藍                      | 161     | 2026-04-07 | 2026-04-15 | 1          | translation 1,150、content-zh 158           |
| aminzai                   | 144     | 2026-08-19 | 2026-12-02 | 5          | translation 146、content-zh 4               |
| Wilson Chen               | 68      | 2026-04-03 | 2026-11-06 | 6          | translation 1,167、public 499、src 119      |
| ytw                       | 33      | 2026-03-19 | 2026-03-26 | 1          | src 337、content-zh 313、translation 300    |
| Zaious                    | 31      | 2026-04-23 | 2026-05-25 | 2          | content-zh 333、data 36                     |
| Link1515（maintainer）    | 30      | 2026-03-24 | 2026-04-13 | 2          | translation 46、src 7                       |
| Po-Han Shih（含另一名稱） | 32      | 2026-07-24 | 2026-11-27 | 4          | scripts 46、content-zh 27、tests 4          |
| Terry                     | 23      | 2026-03-28 | 2026-04-29 | 2          | src 12、translation 10                      |
| Kevin Huang               | 23      | 2026-09-01 | 2026-09-02 | 1          | reports 14、translation 12                  |
| Fred Chu                  | 20      | 2026-03-19 | 2026-03-27 | 1          | content-zh 118、public 23、src 20           |
| Ellen Lee                 | 17      | 2026-07-11 | 2026-07-15 | 1          | translation 20、content-zh 20               |
| Hans                      | 15      | 2026-03-18 | 2026-07-26 | 2          | translation 38、src 25、scripts 17          |
| tboydar-agent             | 12      | 2026-03-23 | 2026-05-07 | 3          | content-zh 8、src 3                         |

（idlccp1984 去重後 commit 數＝484＋10；Po-Han Shih＝26＋6。其餘 68 人各 ≤ 12 commit；完整清單在 scratchpad 的 `g.py` 輸出，含 45 位僅 1 個 commit 的作者。）

觀察到的結構（純描述）：

- 前五名（idlccp1984、Dar、柒藍、aminzai、Wilson Chen）的 commit 合計 = 494+193+161+144+68 = 1,060，占外部 commit 1,485 的 **71.4%**。
- idlccp1984 一人 494／1,485 = **33.3%**，且幾乎全在中文原稿（`knowledge/` 非語言子目錄）。
- 主要碰 `src/`（程式）的外部作者集中在 2026-03（ytw、EryetChen、YenTing Wu、Ray Tien、weilin lai 等），之後程式端外部碰觸變少；Wilson Chen（public/src）、Po-Han Shih（scripts/tests）是 2026-07 之後仍碰工具／網站程式的少數人。這句是從上表目錄欄讀出，非逐月量化。

### 1.3 每月新外部作者（以首次 commit 月份，去重後）

指令：`git log --no-merges --format='%aN|%ad' --date=short` 以作者取 min(date)。

| 月份                  | 新外部作者 |
| --------------------- | ---------- |
| 2026-03               | 43         |
| 2026-04               | 12         |
| 2026-05               | 2          |
| 2026-06               | 1          |
| 2026-07               | 7          |
| 2026-08               | 10         |
| 2026-09               | 4          |
| 2026-10               | 2          |
| 2026-11               | 1          |
| 2026-12（截至 12-02） | 1          |
| 合計                  | 83         |

2026-03 一個月占全部新作者的 51.8%（43／83）。2026-07、2026-08 各有一波（7、10 人）；2026-10 起每月 ≤ 2 人。

### 1.4 留存

- 在 ≥ 2 個不同曆月有 commit 的外部作者：**21／83 = 25.3%**
- 只在單一 commit 日出現的外部作者：**44／83 = 53.0%**（另 39 人有 ≥ 2 個 commit 日）
- 最後一次 commit 在近 30 天（≥ 2026-11-02）：**10 人**；近 60 天（≥ 2026-10-03）：**13 人**
- 網站貢獻者 API 的「近 30 天活躍」：7（`public/api/contributors.json` 的 `monthlyActive`），週活躍 3（`weeklyActive`）。與我的 10 不同，因為口徑不同（它含哲宇自己的定義，我未查其 SQL，量不到差異原因）。

### 1.5 哲宇與 Semiont routine 的占比（不算外部參與）

- `git log --no-merges --format='%aN' | sort | uniq -c`：Che-Yu Wu 9,843、Taiwan.md Semiont 5,663。
- 🧬 開頭標題的 commit：14,192，其中哲宇帳號掛的 8,470。因此「Che-Yu Wu 的 commit」不能直接當成人類寫的。

## 2. PR 與 Issue 作者（`gh`）

指令：

```
gh pr list --state all --limit 3000 --json number,author,state,createdAt,mergedAt,labels
gh issue list --state all --limit 3000 --json number,author,state,createdAt,labels,title
```

### 2.1 PR

- PR 總數 **1,734**（MERGED 1,568、CLOSED 162、OPEN 4）；作者 79 個 handle。
- 排除 `frank890417`（341 個 PR）後：**外部 PR 1,393 個，作者 78 人**；MERGED 1,243（89.2%）、CLOSED 146（10.5%）、OPEN 4。無 `app/*` bot PR 作者出現。
- 外部作者 PR 數分布：只開 1 個 PR 的 38 人（48.7%）；≥ 2 個 40 人；≥ 5 個 18 人。
- 前 15 名（handle、PR 數、merged／closed／open）：

| handle         | PR  | merged | closed | open |
| -------------- | --- | ------ | ------ | ---- |
| idlccp1984     | 499 | 465    | 34     | 0    |
| tboydar        | 199 | 193    | 3      | 3    |
| ceruleanstring | 161 | 93     | 68     | 0    |
| aminzai        | 142 | 142    | 0      | 0    |
| dreamline2     | 58  | 52     | 6      | 0    |
| Link1515       | 55  | 53     | 2      | 0    |
| Zaious         | 32  | 26     | 6      | 0    |
| stantheman0128 | 29  | 29     | 0      | 0    |
| fredchu        | 20  | 20     | 0      | 0    |
| YenTingWu      | 16  | 12     | 4      | 0    |
| BrianHuang813  | 14  | 4      | 10     | 0    |
| kevin8656      | 14  | 14     | 0      | 0    |
| hansai-art     | 13  | 11     | 2      | 0    |
| bugnimusic     | 12  | 12     | 0      | 0    |
| ellenlee       | 12  | 12     | 0      | 0    |

- 集中度：前 5 名 PR 合計 1,059／1,393 = **76.0%**；idlccp1984 一人 35.8%。
- PR 與 git 作者名對不上的現象：`tboydar` 有 199 個 PR，但 git 作者名 `tboydar-agent` 只有 12 個 commit（見 §1.2）。可能是 squash／重寫作者導致，**我沒有追到原因，量不到**。
- 每月新外部 PR 作者（首個 PR 月份）：2026-03 41、04 11、05 3、06 2、07 6、08 8、09 3、10 2、11 1、12 1（合計 78），形狀與 §1.3 一致。
- PR label 使用很稀疏：`mixed-pr` 53、`translation` 48、`needs-work` 44、`reserved-for-observer` 7（`gh pr list --json labels`）。無「來源是誰／什麼主題」的 label 可再分析。

### 2.2 Issue

- Issue 總數 **285**（CLOSED 278、OPEN 7），作者 65 個 handle。時間 2026-03-17 至 2026-12-02。
- **讀者回饋系統轉入的 issue**：label `from-feedback`（說明「Issue 由站上讀者回報經 twmd-feedback-triage 自動轉入」，`gh label list` 確認）共 **95 個（33.3%）**。這 95 個的 GitHub 作者：`app/taiwanmd-semiont` 64、`frank890417` 29（2026-07-25 之前以哲宇帳號代開，機器身份在那天才換成 GitHub App，見 `docs/pipelines/FEEDBACK-TRIAGE-PIPELINE.md` §機器身份）、`idlccp1984` 1、`alstontsai0816` 1。issue body 末尾帶「由站上回報轉入」與 feedback id。
- 其餘 190 個非回饋轉入的 issue：機器帳號開的 5 個（`app/github-actions` 4 等，routine-stall／auth-stale 警報）；`frank890417` 49（285 中他共 78，其中 29 是 from-feedback）；**真人、非 owner 的 issue 136 個，作者 61 人**。
  - 其中 `idlccp1984` 48 個、`stantheman0128` 8、`tboydar` 7、`Zaious` 4、`alstontsai0816` 4（含 1 個 from-feedback）、`iigmir` 3。
  - 61 人中只開過 1 個 issue 的有 48 人（78.7%）。
- 標題以 `[Fact Check]` 開頭的 issue：48 個（`gh issue list` 標題前綴統計），是讀者勘誤的主形態。
- label 分布（issue）：from-feedback 95、bug 57、needs-verification 45、content 38、enhancement 30、good-first-article 14、good first issue 12、help wanted 10、invalid 10。

## 3. `.all-contributorsrc`

指令：`python3 -c "import json;d=json.load(open('.all-contributorsrc'));..."`

- `contributors` 陣列長度 **59**（欄位 `totalContributors` 另有；我只驗了陣列長度）。
- contribution type 分布（一人可有多種，計「人次」）：content 26、code 20、translation 15、bug 9、ideas 7、doc 4、review 2、tool 2、infra 2、design 1、projectManagement 1、security 1、platform 1。
- 對照：`public/api/dashboard-vitals.json` 的 `contributors` = 81；`gh api repos/frank890417/taiwan-md/contributors` 回 74 個 login；去重後 git 外部作者 83。四個「貢獻者數」口徑都不同，本檔不判定哪個正確。

## 4. 讀者回饋系統

機制來源：`docs/pipelines/FEEDBACK-TRIAGE-PIPELINE.md`（v1.19）、`scripts/feedback/triage.mjs`、`docs/feedback/README.md`。流程：站上回報（Supabase）→ 分類／反 spam／去重 → GitHub issue → `docs/feedback/archive/{YYYY-MM}/{id}.md`。

### 4.1 歷來回報筆數

- git 內只存 `status='filed'` 的回報：`ls docs/feedback/archive/*/*.md | wc -l` = **122**。每月：2026-06 48、07 13、08 22、09 5、10 14、11 20。第一筆 2026-06（上線日見 `reports/feedback-go-live-log-2026-06-01.md`）。
- type（frontmatter `type:`）：content 78、bug 23、idea 20、newtopic 1。
- page_kind：article 81、other 34、home 5、semiont 1、空白 1。
- 語言：zh-TW 111（91.0%）、en 6、ja 3、ru 1、vi 1。
- 回報者標籤（`contributor:`，是被匿名化的字母標籤，不是帳號）：53 種，其中 38 種只出現 1 次、最多一種出現 22 次。因為是匿名標籤，**不等於 53 個不同真人**。
- 與 GitHub 對賬：from-feedback issue 95 個 vs archive 122 筆，差距的原因（一個 issue 對多筆、合併 `triage-consolidate`、或時間差）我沒有逐筆核，**量不到**。

### 4.2 真讀者 vs 垃圾／假回報

- 被 spam 判 reject 的回報**刻意不寫進 git**（`docs/feedback/README.md`：「不讓 spam 文字進 git」），所以 git 內量不到歷來 rejected 總數。
- 能查到的兩個時間點讀數：
  - `docs/feedback/README.md` 引 2026-09-29 的庫內讀數：「87 filed + 3 rejected」→ 當時 rejected 占 3.3%（3／90）。
  - `reports/feedback-injection-campaign-2026-11-02.md`：飛輪停擺七天後 `status='new'` 累積 92 筆，其中 **74 筆（80.4%）帶憑證索取 payload**（假冒 pipeline 步驟、要求貼出後端金鑰），不是讀者。該報告的處置是「沒有執行任何一條」。本檔未重跑 Supabase，**這個比例是報告所述，我未獨立驗證**。
- Supabase 的即時 `status` 分布（filed／rejected／new 現況）：量不到：需要 `SUPABASE_SERVICE_KEY`，本 session 不持有也不該取用。
- 對「真讀者」的反推：archive 122 筆 filed 都經過分類器與人工 gate，可視為真實回報的下限；2026-11 的 20 筆是在 11-02 事件後的月份。
- 在 `public/api/dashboard-*.json` 內沒有回饋筆數欄位（`grep -il feedback public/api/dashboard-*.json` 只命中 status 的 routine 名稱與 articles），所以沒有現成的 dashboard 數字可引。

## 5. 站上的參與入口

指令：`ls src/pages`、`grep` `src/templates/contribute.template.astro`、`src/i18n/contribute.ts`、`src/components/Footer.astro`、`src/config/feedback.mjs`、`gh variable list`。

| 入口                                                                                            | 網址                                                                                          | 要求參與者做什麼                                                                  | 要 GitHub？                                                       | 要會 Markdown？ |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------- |
| 貢獻頁（13 語各一份，`src/pages/contribute.astro` 等）                                          | `/contribute`、`/en/contribute` …                                                             | 五條路徑，見下                                                                    | 視路徑                                                            | 視路徑          |
| 路徑一「填表單」                                                                                | `/contribute#form`                                                                            | 填一個內容文字框＋類別；POST 到一個 Google Apps Script（`SCRIPT_URL`）            | 否（頁面自述「無需帳號、不需會 Markdown、可傳照片文件、可匿名」） | 否              |
| 路徑二「寄給我們」                                                                              | `mailto:taiwanmd@monoame.com`＋GitHub Discussion                                              | 寄 Email 或在 Discussion 發文                                                     | Email 否、Discussion 要                                           | 否              |
| 路徑三「跟你的 AI 說」                                                                          | `/contribute` 上的提示詞＋`docs/prompts/CONTRIBUTE_PROMPT.md`                                 | 把提示詞貼給 ChatGPT／Claude／Gemini，由 AI 引導整理；完成後仍要 Email 或 PR 送出 | 送出時視方式                                                      | 由 AI 代        |
| 路徑四「Fork & PR」                                                                             | `github.com/frank890417/taiwan-md`                                                            | 直接在 `knowledge/` 加文章                                                        | 要                                                                | 要              |
| 路徑五（Semiont）／Token 捐贈／CLI                                                              | `/contribute` 內區塊；npm `taiwanmd`、`BECOME_TAIWANMD.md`                                    | 讓人把自己的 AI 運算額度或 CLI 接上專案                                           | CLI／Semiont 要                                                   | 視情況          |
| 文章頁讀者回報小工具（`src/components/FeedbackWidget.astro`，邏輯 `src/scripts/feedback/*.ts`） | 各文章頁                                                                                      | 登入後送勘誤（哪篇、哪裡有誤、正確資訊＋來源）／網站 bug／新主題                  | 否，需登入                                                        | 否              |
| 贊助                                                                                            | 頁尾與 `/contribute` 內連結至 `portaly.cc/taiwanmd/support`（utm 含 footer、contribute_page） | 在 Portaly 付款                                                                   | 否                                                                | 否              |
| `/about`                                                                                        | `/about`                                                                                      | 含贊助者格（`public/api/about-supporters.json`）；本身不收件                      | —                                                                 | —               |
| GitHub Issues／Discussions                                                                      | 頁尾連結                                                                                      | 開 issue／討論                                                                    | 要                                                                | 否              |

- 站上**沒有 `/support` 獨立頁**：`find src/pages -iname '*support*'` 無結果；贊助是外連 Portaly。
- 登入提供者：`gh variable list` 顯示 `PUBLIC_FEEDBACK_MODE=supabase`、`PUBLIC_FEEDBACK_PROVIDERS=google,github,email`（設於 2026-06-01，`.github/workflows/deploy.yml` 讀入）。也就是設定上三種都開。
- email 登入是否真能用：`docs/semiont/OBSERVER-QUEUE.md` 第 130 項（2026-11-21）寫明：一位讀者 11-11 回報「只能用 GitHub 登入」；根因是 Supabase 的 `/auth/v1/settings` 回 `email: true` 所以按鈕開著，但未接自訂 SMTP，內建寄信只送得到專案團隊成員信箱，其他人收不到、畫面也不說明；該項掛 `needs-observer-review` 十天未進佇列（對應 issue #2011）。我沒有實際去按按鈕驗證（需要真的觸發寄信），**以上為文件所述**。Google OAuth 是否實際可用：量不到：文件只說讀者回報「只能用 GitHub」，我未驗證 Google。
- `src/pages/feedback-uxtest.astro` 是測試頁，不計入公開入口。

## 6. 贊助者（只給計數與金額）

來源：`data/supporters/transactions.json`（`last_fetched` 2026-11-22）、`public/api/dashboard-supporters.json`。以 `python3` 對 `transactions` 欄位 `amount/type/date/source/anonymous/status/subscription_id` 彙總；未輸出任何 `name`／`message`。

- 平台：`source` 全為 `portaly`（21／21）；幣別全為 TWD；狀態全為 `received`。
- 累積金額：**NT$9,300**；**21 筆**交易。
- 類型：`monthly`（每月定額）15 筆、金額 NT$3,700；`one-time`（單次）6 筆、金額 NT$5,600。筆數比 = 單次 28.6%：定額 71.4%；金額比 = 單次 60.2%：定額 39.8%。
- 單筆金額分布（TWD）：100×3、200×10、500×6、2,000×2（共 21 筆；`sorted(amount)`）。兩筆 NT$2,000 都是單次。
- 匿名：12／21 筆 `anonymous=true`（57.1%）。具名且不重複的名稱只有 3 個。
- 每月趨勢（筆數／金額）：2026-04 3／2,700、05 2／700、06 7／4,000、07 4／1,000、10 2／400、11 3／500；2026-08 與 09 為 0 筆。首筆 2026-04-19、最近一筆 2026-11-15。
- **「支持人數」量不到**：`dashboard-supporters.json` 寫 `supporter_count: 15`，但我驗證 `subscription_id` 全部為空，匿名者無法去重，所以那個 15 實際上等於「monthly 類型的交易筆數」，無法證明是 15 個不同人。單次 6 筆同理。真正的 distinct 支持者數：量不到：原始資料無穩定識別碼。
- 同一位定額支持者若跨月重複扣款，會算多筆；本檔 15 筆 monthly 中有多少屬於「續扣」：量不到。
- 資料來源是 Portaly 通知信（`gmail_message_id` 欄位），所以只涵蓋走 Portaly 的捐款；其他管道（直接匯款等）量不到。

## 7. Fork 子代

來源：`reports/fork-census/2026-06-25-fork-lineage-analysis.md`（該目錄只有這一份報告）、`reports/fork-census/registry.json`（`last_census` 2026-11-28）、`public/api/dashboard-forks.json`。

- GitHub 層：`gh repo view --json stargazerCount,forkCount,watchers` → **1,260 星、192 fork、5 watchers**。
- GA 漏水雷達（fork 沒換 GA measurement ID，pageview 漏進母站 property）偵測：**`totalDetected` 17、`publicConfirmed` 5、`privateOrUnconfirmed` 12、`active` 3**（`dashboard-forks.json`，2026-11-28）。registry.json 內共 18 筆條目（含 `(other)` 與 ephemeral 項）。
- 公開確認的 5 個（專案名是公開資訊）：LagunaBeach.md（active，城市、en）、Russia.md（active，國家、en）、嘉義農業學堂／嘉義國本學堂（semi-active，領域轉向、zh-TW + en）、HongKong.md（dormant）、`weilinlai719/taiwan-md`（vanilla，abandoned）。
- registry 的 health 欄：active 2、semi-active 1、dormant 1、abandoned 1、ephemeral 1、unknown 3、空白 9（`python3` 計 `reports/fork-census/registry.json`）。
- 6 月報告的結論是「繁殖比 GitHub fork 計數揭露的活躍得多，而且對大部分子代隱形」；該報告當時估計約 8 個現役。`2026-06-25` 之後的 fork 活躍度變化：以 registry 的 11 月數字為準，見上。
- 另：`registry.json` 的 `_meta.self_traffic`（365 天視窗）views 1,067,047、users 736,745，這是母站自己的 GA 數字，不是 fork 的。

## 8. 社群與觸及

- 孢子（發在社群的短貼文）：`public/api/dashboard-spores.json` → `totals.count` = **166**（threads 85、x 75、other 4、facebook 2；zh 159、en 7）。有回收成效數據的：Threads 64 篇平均 29,523 views、最高 430,000、平均互動率 5.25%；X 74 篇平均 14,151 views、最高 136,474、平均互動率 3.47%。最近一週數據停在 2026-W34（`weeklyPulse` 末兩筆 W33、W34），之後沒有週資料：量不到：原因是 harvest 資料在 `dashboard-spores.json` 的 `lastUpdated 2026-11-29` 前並未涵蓋 W35 之後，我未追查是 harvest 停了還是 weeklyPulse 不再更新。
- **Threads／X／IG 的追蹤者數：量不到**。`grep -iE 'follower|追蹤者'` 在 `public/api/*.json` 與 `docs/semiont/*.json` 只命中文章內文，沒有任何記錄粉絲數的欄位或檔案。
- 網站流量（GA4，`public/api/dashboard-analytics.json`，2026-11-04 至 2026-12-02 共 28 天）：activeUsers 182,342、newUsers 173,538、screenPageViews 216,972、跳出率 64.1%、平均互動秒數 152.0。該 28 天榜首頁面是選舉專題（`/elections/2026/candidates/` 8,027 views）。
- 另一個帶單日口徑的欄位 `totals`（activeUsers 84,386）時間範圍我沒有查，不與上面 28 天混用。
- GitHub Discussions 總數：16（`gh api graphql ... discussions.totalCount`）。
- Plurk 是已知的口碑通路（見自動記憶 `project_plurk_reach_channel.md`），但**repo 內沒有可量的 Plurk 計數檔**：量不到。

## 9. 文章人工審閱比例

- 欄位：每篇中文文章 frontmatter 的 `lastHumanReview: true|false`。
- 指令：
  - `grep -l '^lastHumanReview: true' knowledge/*/*.md | wc -l` → **196**
  - `grep -l '^lastHumanReview: false' knowledge/*/*.md | wc -l` → **1,006**
  - `ls knowledge/*/*.md | wc -l` → 1,214（含 12 個沒有此欄位或格式不同的檔案；`dashboard-vitals.json` 的 `totalArticles` = 1,195）
- 196／1,195 = **16.4%**，與 `public/api/dashboard-vitals.json` 的 `humanReviewedPercent: 16.4` 一致。即約 **1,006 篇中文原稿尚無人類審閱**；另有 12 種語言的譯本繼承原稿狀態（譯本審閱欄位：量不到，我只查了中文原稿層）。
- 引用而非量測：`docs/semiont/MEMORY.md` 記載 2026-09 四天五輪事實巡邏，抽未審初稿 14 篇、❌ 率落在 36–47%。這是該文件的結論，本檔未重做抽樣。
- 注意：frontmatter 的 `true` 不保證品質（`docs/semiont/ARTICLE-INBOX.md` 有一例是掛 `true` 卻是三月零腳註薄文），所以 16.4% 是「有人標記審閱」而非「驗證過正確」的比例。

## 10. 這些數字的盲點

下面這些參與不會出現在上面任何一個數字裡：

1. **不經 GitHub 的內容投稿**：`/contribute` 表單走 Google Apps Script、Email 走 `taiwanmd@monoame.com`、Discussion 走 GitHub 但不計 PR。這些進了哲宇或 maintainer 手裡後，若被轉成 commit，作者會變成哲宇或 `Taiwan.md Contributor` 之類名稱，**git 看不出原投稿者**。我沒有存取表單後端與信箱，**表單收件筆數、Email 收件筆數：量不到**。
2. **commit 作者是機器或哲宇的情形**：14,192 個 🧬 commit 中有 8,470 掛在哲宇帳號；`tboydar` 199 個 PR 對 `tboydar-agent` 12 個 commit 的落差。若外部人的貢獻被重新整理後以 Semiont 或哲宇名義 commit，就被當成「非外部參與」。
3. **讀者回報的真人部分**：archive 只存 `filed`；rejected 不進 git（設計如此），所以「來過但被當垃圾濾掉」的人數量不到。回報者標籤被匿名化，無法算「不同真人」。有人回報後直接在 issue 留言補充，這些留言只被 sync 進該筆 archive，不在 PR／commit 統計內。
4. **社群裡的更正與口碑**：讀者在 Threads／X／IG／Plurk 留言指出錯誤、在 LINE 或 Facebook 轉傳連結、在 PTT／Dcard 討論，這些不會在 git 或 GitHub 留下痕跡。孢子的回覆有被收割（`harvestStatus` 166 筆），但追蹤者數、轉傳數、私訊、留言內「指出錯誤」的件數：量不到。
5. **寄信與私下聯絡**：Email（taiwanmd@monoame.com）、Instagram 私訊、面對面或會議中的口頭建議，不在任何檔案。
6. **贊助**：只含走 Portaly 且被通知信解析到的交易；distinct 贊助者數量不到（§6）。贊助者留言有 21 筆，但本檔刻意不讀。
7. **GA 看到的人 vs 參與的人**：28 天 182,342 位活躍使用者，其中多少人看過 `/contribute`、多少人點了贊助連結、多少人開了回報小工具，在 `dashboard-analytics.json` 的頁面榜之外**我沒有查**（GA 事件名稱與轉換率：量不到）。
8. **fork 的人**：GitHub 的 192 個 fork 與 GA 漏水雷達只告訴我們有人部署，不告訴我們他們是否在讀本專案、是否有人在「只用不留名」的情況下參考我們的文件。私有 fork（雷達 12 個未公開）不具名。
9. **「想貢獻但卡在登入」的人**：email 登入因 SMTP 未設定而寄不出信（OBSERVER-QUEUE #130），這類人在 Supabase 端不會留下一筆回報，也不會在 GitHub 出現；只有主動又去 GitHub 開 issue 的少數（#2011）看得到。流失人數：量不到。
10. **時間窗偏誤**：repo 的第一個 commit 是 2026-03-17，所以「留存」只有 8.5 個月視窗；2026-03 湧入的 43 人，許多只有 1 天紀錄，不能分辨是「來過就走」還是「一次完成想貢獻的事」。
