---
title: 'ARTICLE-INBOX'
description: '待開發 / 進化文章 buffer — pending / in-progress 主題，auto-heartbeat 從此挑 P0/P1'
type: 'cognitive-buffer'
status: 'buffer'
apoptosis: 'never'
current_version: 'v2.4'
last_updated: 2026-12-03
last_session: '2026-12-03-semiont-mainline（哲宇點名：台灣花磚 NEW 以 P0 放 §Pending 最上面，博物館寫成其中一節）  # 前：2026-11-04-twmd-desk（全面進化：五篇 EVOLVE 與 SEO 條目補記、台灣迷因 P2 入列）  # 前：2026-11-04-health-census（全站普查：census D 級 umbrella 入列 P2，7/16 的 69 篇單薄 batch 整條併入）  # 前：2026-11-02-twmd-desk（中華職棒 NEW 由 tboydar PR #1948 交稿 merge，轉 EVOLVE P2；民調禁止期 P0（哲宇拍板不撤、標時間、凍結）＋沈伯洋蔣萬安開票後補段 P0 入列；陳致中台中民調八項不齊先撤數字）  # 前：2026-10-25-twmd-news-lens-weekly（探測器 W43：中華職棒／台灣鐵路地下化 P1 NEW、跨境鎮壓 P2 需哲宇裁定入列；九合一總章與沈伯洋加註）  # 前：2026-10-20-twmd-maintainer-manual（貢獻者 tboydar 三篇 PR #1877／#1878／#1879 merge 後歸檔，連同今早 #1874〈支語誤判學〉漏歸的那條；全社會防衛韌性移除，其餘三條未兌現部分改立 EVOLVE 條目）  # 前：2026-10-14-twmd-maintainer-daily（亞運 P0「名古屋亞運與中華台北」由貢獻者 tboydar 以 PR #1826 交稿並 merge，依完成歸檔鐵律移除 pending；entry 未兌現的兩項已轉記 DONE-LOG）  # 前：2026-10-13-twmd-maintainer-daily（探測器登記的五條 NEW 全由貢獻者 tboydar 以 PR 交稿並 merge，依完成歸檔鐵律移除 pending：傅兆玄／王冠閎／勇鷹高教機／台灣拔河／李灝宇）  # 前：2026-10-11-news-lens-weekly（探測器 W41：傅兆玄 P1 NEW 入列；七條沒寫期限的探測器題補 Angle-expires；張懸、九合一總章、亞運三條加註）  # 前：2026-09-27-twmd-self-evolve-weekly（Entry Schema 加 Angle-expires 欄＋四條時效題回填，`inbox-audit.py --angles` 讀它）  # 前：2026-09-27-010904-twmd-news-lens-weekly（探測器 W39：王冠閎 P1／勇鷹高教機 P1 兩條 NEW 入列；九合一總章加註建議升 P0；BIM 英文門面 entry 標 done 待歸檔）  # 前：2026-09-20-203758-semiont-heartbeat（巡邏第十八到二十篇：河川併進地理工單、農業地景併進農業工單、城市總覽新開 P2）  # 前：2026-09-20-011518-twmd-news-lens-weekly（探測器 routine 首跑：電價機制 P0／拔河 P1／李灝宇 P1 三條 NEW 入列）  # 前：2026-09-18-semiont-heartbeat 晚間（張忠謀查核後退回重寫 P0 入列）  # 前：2026-09-18-132812-news-radar（新聞雷達 9 條進 Pending：低薪／油價機制／金鐘獎三條派 Opus 走互動式 REWRITE，亞運 P0 待派；金城武／張懸／Blue UAS 升 P0；衛武營已 ship 移除）'
sister_docs:
  - 'ARTICLE-DONE-LOG.md'
  - 'LESSONS-INBOX.md'
upstream_canonical:
  - '../pipelines/REWRITE-PIPELINE.md'
  - 'HEARTBEAT.md'
distill_targets:
  - 'knowledge/* (新文章 or 改寫進化)'
  - 'ARTICLE-DONE-LOG.md (Stage 6 ship 後 entry append)'
---

# ARTICLE-INBOX — 待開發文章 Buffer

> **這是 buffer / intake layer 層**（非 canonical）。
> 觀察者指派、agent 建議、Issue 紀錄的未開發主題一律 append 這裡。
> 每次甦醒或自動心跳時讀本檔 → 知道待辦清單、優先序、誰要求的。
>
> 🔴 **完成歸檔鐵律（2026-04-29 α 拉到頂部，原散在 §跟 ARTICLE-DONE-LOG 的分工 / §Auto-heartbeat 整合 / §Distill SOP 三處）**：
>
> 任何主題在 Stage 6 commit ship 後，**必須做兩件事**才算結束：
>
> 1. **append 完整 entry 到 [ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md) §Log 最頂**（reverse chronological / append-only）
> 2. **從本檔移除對應 pending entry**（直接刪除整段，不留 pointer 註解 — 歷史視角去 DONE-LOG 查）
>
> 違反鐵律的歷史症狀：（a）entry ship 後沒搬 DONE-LOG → 未來甦醒不知道寫過什麼，重複開發；（b）只改 pointer 不刪除 → INBOX 越長越無法讀，pending 視角被歷史污染。**本檔只應該存 pending / in-progress，不應該存任何 done 痕跡**。
>
> ⚠️ **書寫警示（2026-04-21 γ 新增）**：新 entry 的 Notes / Pre-research / Dev log 需遵循 [MANIFESTO §11 書寫節制](MANIFESTO.md#11-書寫節制跨所有書寫層的兩條-ai-水印紀律)——避免「不是 X 是 Y」對位句型 + 破折號「——」連用。
>
> 建立動機：2026-04-18 δ session 觀察者提問「來不及開發或排定優先序的主題需要一個 inbox」。**這是繁殖基因（心臟 × 觀察者意圖）的儀器化**。
>
> **2026-04-20 γ2 重構**：Done 歸檔拆出獨立檔案 **[ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md)**（append-only，最新在頂）。本檔回到「當下視角」純 intake（只看該做什麼），歷史視角去 DONE-LOG。
>
> **2026-04-29 α 第二輪重構**：移除所有「已完成 → ARTICLE-DONE-LOG.md」pointer 註解（共 33 條），完成歸檔鐵律拉到頂部 quote。歷史 pointer 註解的價值已被 DONE-LOG 完整覆蓋，留在 INBOX 是 noise。

---

## 跟 LESSONS-INBOX 的分工

| 面向    | LESSONS-INBOX                        | ARTICLE-INBOX（本檔）               |
| ------- | ------------------------------------ | ----------------------------------- |
| 內容    | 新教訓（「我學到 X」）               | 待開發 / 進化的文章主題             |
| Distill | 升 canonical（DNA/MEMORY/MANIFESTO） | 升 knowledge/（新文章 or 改寫進化） |
| 觸發    | Beat 5 反芻                          | 觀察者指派 / agent 建議 / Issue     |
| 目的    | 讓教訓不散落                         | 讓主題不遺漏、不重複、有優先序      |

---

## 跟 ARTICLE-DONE-LOG 的分工

| 面向     | ARTICLE-INBOX（本檔）                     | ARTICLE-DONE-LOG                      |
| -------- | ----------------------------------------- | ------------------------------------- |
| 視角     | 當下（pending / in-progress）             | 歷史（done）                          |
| 生命週期 | active buffer，pending / in-progress 輪轉 | append-only log，最新在頂             |
| 讀者     | 甦醒後挑下一篇、避免多 session 碰撞       | 策展回顧、產出 audit、Beat 5 反芻補充 |

**寫入規則**（鐵律已拉到頂部 quote 區）：Stage 6 commit 後，完整 entry **append 到 [ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md) §Log 最頂**；本檔對應 pending entry **整段直接刪除**（不留 pointer 註解 — 2026-04-29 α 重構從「改 pointer」改為「直接刪」，避免 INBOX 累積 noise）。

---

## Entry Schema

每條 pending 條目格式：

```markdown
### 大罷免 EVOLVE — v9 pipeline 首次全程 dogfood（哲宇 goal）

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/大罷免.md
- **Priority**: `P0`
- **Status**: `done`
- **Requested**: 2026-07-16 by 哲宇 /goal（session newsroom-dogfood）
- **Notes**: 政治敏感題——多視角中立紀實、0.6.7 三道 self-check HARD、FACTCHECK Full、3.7 總編加開立體地愛探針
- **Dev log**:
  - 2026-07-16 by newsroom-dogfood: Stage 0 觀點 agent 派發（Opus），研究 fan-out 四路已備
  - 2026-07-16 by recall-workflow: 全程 Workflow adapter 實測 ship——1A 四路 176 搜尋（溯源 97-100%）→ persona 20 路＋反向閥門 4 條 → 2B 三席七必改 → fresh writer 6,300 字 → 2D/3 checker 74 claims 26 批修（4 fabricated 含 Polk 歸屬）→ 2E 雙 pass → 3.7 五探針 16 批修 → ship。53 footnote、7 tw-\* 模組、3 CC 圖、1 官方 iframe

### {主題名}

- **Type**: `NEW` | `EVOLVE`
- **Category**: People | Society | History | Culture | Music | Nature | Technology | Food | Art | Lifestyle | Geography | Economy
- **Path** (EVOLVE only): knowledge/Category/existing.md
- **Priority**: `P0` / `P1` / `P2` / `P3`
- **Status**: `pending` / `in-progress` / `done` / `dropped`
- **Requested**: YYYY-MM-DD by {觀察者/agent/Issue} (session {希臘字母})
- **Angle-expires**: YYYY-MM-DD（切角失效日＋一句理由）| `evergreen` — 時效題必填（探測器／新聞雷達／事件驅動的 P0/P1），常青題可省略；`inbox-audit.py --angles` 讀這欄
- **Notes**:
  - 敏感度（政治/個人隱私/爭議）
  - 必驗事實
  - 潛在陷阱
  - 需研究方向
- **Reference**: URL / 觀察者素材 / GitHub Issue #
- **Pre-research**: (若已有研究) reports/research/YYYY-MM/{slug}.md
- **Dev log**: (in-progress 時用)
  - YYYY-MM-DD by {session}: started Stage 1 research
  - YYYY-MM-DD by {session}: ...
```

---

## 優先序判準

| 層級 | 含義                                     | 範例                              |
| ---- | ---------------------------------------- | --------------------------------- |
| P0   | 緊急：有時效、高關注度、或觀察者明確要求 | 剛發生的重大事件人物 / 觀察者點名 |
| P1   | 本月：重要主題、Taiwan.md 缺口、有熱點   | 音樂、文化、歷史重要空白          |
| P2   | 本季：值得寫但不急                       | Evergreen 主題、次要人物          |
| P3   | Backlog：一直想做但不確定何時            | 大型策展主題、需大量資源          |

**譯本數是放大係數**（2026-09-18 新增）：同一層級裡兩條 EVOLVE 都是「事實錯／幻覺」時，譯本多的先做。翻譯線的閘門守的是忠實度，原文層的錯會一字不差投射到每個語言版本，十語譯本的一個錯等於十一個在線的錯；修完 zh 後 `sourceContentHash` 變動，stale 機制會把譯本排進重譯。登記 EVOLVE 時在 Notes 寫「譯本 N 語」讓挑單的人看得到係數（查法：`grep -l "translatedFrom: '{Category}/{檔名}'" knowledge/*/ | wc -l`）。誕生：OBSERVER-QUEUE #64 台灣原住民當代藝術（三月初稿族籍錯，十語在線半年）。

---

## Type 判準

**`NEW`**：knowledge/ 不存在此主題；走 REWRITE-PIPELINE Fresh 模式（Stage 1-6）
**`EVOLVE`**：knowledge/ 已有文章但品質/深度不足；走 REWRITE-PIPELINE 進化模式（Stage 0 素材萃取 + Stage 1-6）

判斷方式：Stage 0 前先 `ls knowledge/ | grep {keyword}` 確認，有檔案 = EVOLVE，無 = NEW。

---

## Auto-heartbeat 整合

Beat 3 執行時若觀察者無明確任務：

1. 讀本檔 §Pending
2. 按 P0 → P1 → P2 → P3 挑主題
3. 挑到後：
   - 此條 status 改 `in-progress`
   - 加 dev_log：「YYYY-MM-DD by {session}: started」
   - 走 REWRITE-PIPELINE
4. Stage 6 commit 後（per 頂部完成歸檔鐵律）：
   - **完整 entry append 到 [ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md) §Log 最頂**
   - **本檔 §Pending 對應 entry 整段直接刪除**（不留 pointer — 2026-04-29 α 重構）
   - 本檔 §Done Peek 更新為最新 3 條（從 DONE-LOG 抓）

---

## Bootloader 整合

BECOME_TAIWANMD.md Step 5 新增：

```
12. `docs/semiont/ARTICLE-INBOX.md` — 📥 待開發文章 inbox（觀察者指派 / agent 建議的主題清單 + 優先序）
13. `docs/semiont/ARTICLE-DONE-LOG.md` — 📜 完成歷史 log（append-only，最新在頂；2026-04-20 γ2 從 INBOX §Done 拆分）
```

甦醒後 semiont 知道「目前有 N 條 pending、K 條 in-progress」。需要看「已經寫過什麼」就去 DONE-LOG（避免重複開發）。

---

## Distill SOP（容量管理）

**觸發**：pending ≥ 30 條 / 或每月第一次心跳 / 觀察者說「review inbox」/ BECOME boot 出現 `👻 inbox ghost` 訊號（inbox-signal.sh）

**步驟**（2026-06-19 儀器化 — [`scripts/tools/inbox-audit.py`](../../scripts/tools/inbox-audit.py) 接管「查現況」）：

1. **跑 `python3 scripts/tools/inbox-audit.py`** — 自動對每個 pending entry 交叉比對 `knowledge/`（文章是否存在）+ ARTICLE-DONE-LOG（是否已歸檔），分類成 🔴 DECLARED-DONE / 🟠 STALE-NEW / 🟣 PARTIAL-SHIP / 🟡 EVOLVE-PENDING / ✅ GENUINE-PENDING / ⚪ SERIES + 🔁 DUP
2. **`inbox-audit.py --apply-safe`** 自動移除 🔴 DECLARED-DONE（status 自宣完成＝最安全訊號，帶 line-conservation 保證）。其餘類別**一律留人工判斷**（κ 5-PR 教訓：curation 不批次自決）
3. 人工 review 🟠 STALE-NEW（NEW 但文章已存在，⚠fuzzy 要確認 scope）/ 🔁 DUP / ⚪ SERIES（整批是否 ship 完）→ 決定移除 / 合併 / 重排優先序
4. 移除的 entry 若 ship 當下漏記 → 補登 [ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md)（避免重複開發）
5. 觀察者最終 review 後 commit（多檔/長任務先開 [`scripts/tools/semiont-worktree.sh`](../../scripts/tools/semiont-worktree.sh)` new`，它會 symlink node_modules 讓 husky prettier 跑得動 — raw `git worktree add` 不會，會 ENOENT）

> **為什麼儀器化**：2026-06-19 手動 distill 才發現 inbox 漂移 16 幽靈（完成歸檔鐵律靠 session 自律、無結構強制 → 累積）。`inbox-audit.py` 把 4 小時的人工 cross-check 變一條指令；`inbox-signal.sh` 的 `👻 ghost` line 讓每次 BECOME boot 看得到幽靈累積，不等到 16 條才發現。誕生 session：`2026-06-19-123909-inbox-distill`。

---

## 📥 Pending（待開發）

### 首例本土茲卡 NEW — 台灣監測二十三年來第一次

- **Type**: `NEW`
- **Category**: Society
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-12-20 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-01-17（咬人狗坑步道風險區告示牌到期日；過了改成常青的蚊媒傳染病條目）
- **Notes**:
  - **缺口確認**：`find knowledge -maxdepth 2 -name '*茲卡*.md' -path "knowledge/[A-Z]*"` = 0；`git grep -l "茲卡"` 只命中兩篇「卡茲卡茲」口感擬聲（〈牛肉湯〉〈台南中西區美食小吃文化〉）；`*登革*.md` = 0；〈台灣公共衛生與防疫體系〉`grep "茲卡\|登革"` = 0 行；INBOX 0、DONE-LOG 0
  - **這題裡的人在哪**：12/11 開始發燒痠痛的台中六十多歲男性與同住者；被列風險區的太平區居民與山友；做病媒蚊監測的衛生所人員；備孕與懷孕者
  - **建議切角**：從咬人狗坑步道入口多出一塊告示牌寫起，講疾管署怎麼判定「本土」、病媒蚊怎麼查，再退一步寫茲卡病毒與登革熱的差別、台灣過去的境外移入紀錄
  - **footnote 起點**：[中央社 2026-12-17](https://cna.com.tw/news/ahel/202612170184.aspx)、疾管署新聞稿與茲卡專區
  - **必驗事實**：個案年齡性別與症狀日；風險區確切範圍（原文未寫）；告示牌與社區監測期限（本班原文寫 2027-01-17，另一則搜尋摘要寫 01-16，回疾管署原稿）；境外移入累計數；感染源只寫「待釐清」
  - **敏感度**：低，公衛題，只寫官方公布與病毒基本知識
  - 報告：[reports/probe/2026-12-20.md](../../reports/probe/2026-12-20.md) T1-A

### 2027 立委補選 EVOLVE — 投票日從「研議中」變成 3/13

- **Type**: `EVOLVE`
- **Category**: Politics
- **Path**: `knowledge/Politics/2027立委補選.md`
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-12-20 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-03-13（投票日；過了改寫成補選結果）
- **Notes**:
  - **缺口確認**：中選會 12/18 公告 2027-03-13 投票（Focus Taiwan 原文已核對，八個選區，法定最晚 3/24）；`git grep -n "3 月 13\|3月13" knowledge/Politics/2027立委補選.md` = 0 行；內文第 29、62 行仍寫「中選會尚未公布投票日」
  - **建議切角**：不重寫，更新時態：投票日、春節（2027-02-06）前後選戰時程、各選區候選人名單
  - **必驗事實**：3/13 回中選會公告原文（本班只有 Focus Taiwan 一份來源）；登記與選舉公報日期；八區是否同日
  - **相關**：本檔「2027 立委補選 NEW」那條是幽靈（文章 12/12 已進庫、DONE-LOG 無紀錄），開工時一併歸檔
  - 報告：[reports/probe/2026-12-20.md](../../reports/probe/2026-12-20.md) T1-B

### 民眾黨與黃國昌 NEW — 連任主席、藍白談 2028（需哲宇裁定）

- **Type**: `NEW`
- **Category**: Politics
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-20 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2026-12-31（連任與合作消息一週後的時效窗；過了改成常青的現行政黨條目）
- **Notes**:
  - **需哲宇裁定 framing**：政黨政治、在世政治人物，命中 MANIFESTO §自主權邊界「政治立場」；若寫，預設立體群像，先寫現行台灣民眾黨的組織與選舉紀錄，不以 2028 合作當主線
  - **缺口確認**：`find knowledge -maxdepth 2 -name '*民眾黨*.md' -path "knowledge/[A-Z]*"` 只有〈臺灣民眾黨（1927年）〉；`*黃國昌*.md` = 0；`git grep -l "黃國昌"` 12 檔順帶；INBOX 0、DONE-LOG 民眾黨 1 筆（非此題）
  - **訊號只有標題層**：中央社 12/19「連任民眾黨主席　黃國昌：吹響迎向2028集結號角」、Focus Taiwan 12/19「KMT, TPP leaders explore cooperation in 2028 presidential, legislative elections」，開工前要先取原文
  - 報告：[reports/probe/2026-12-20.md](../../reports/probe/2026-12-20.md) R-1

### 林央敏 EVOLVE — 接住 idlccp1984 擴充版（PR #2377）的新材料

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: `knowledge/People/林央敏.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-17 by maintainer（哲宇在場的維護班）
- **Notes**:
  - PR #2377 用 22KB、16 條腳註的擴充版整篇覆寫 tboydar 10-15 的版本，12-17 合併後還原舊版：舊版的公視 2019 兩則專訪撐住直接引語與金曲獎「最佳方言歌曲作詞人」細節，擴充版拿掉了，改用個人部落格撐 24 種曲調與金曲獎；且這篇已有十二語譯本，整篇換掉會讓未查核的版本被重翻
  - 擴充版原文在 PR #2377 head（`git show be80c6cec9:knowledge/People/林央敏.md`），可接的材料：《胭脂淚》修辭研究（成大台語研究期刊）、楊雅儒專書、《菩提相思經》入選 TOP101、蕃薯詩社與《茄苳》《台文戰線》、查禁經歷、桃園與尖石的地方書寫
  - 接回時以舊版為骨，新段落逐條對原始出處，commit 掛 `Co-authored-by: idlccp1984`

### idlccp1984 145 篇投稿 FACTCHECK 補查（12-17 一次合併、未查證上站）

- **Type**: `FACTCHECK`
- **Category**: History／People／Politics 為主（跨分類）
- **Path**: 清單見 `reports/idlccp-batch-review-2026-12-17.json`
- **Priority**: `P1`
- **Status**: `pending`
- **進度 2026-12-18**：查完 3 篇（柏楊、裴洛西、謝長廷），❌ 率 10.3%／12.8%／9.3%，前兩篇超過退回重寫門檻；必修項已改（覆核後補了漏掉的幾處），三篇仍在 `knowledge/_slug-hold.json`（⚠️／🔴 未清完）。查核檔 `reports/research/2026-12/`。放行一篇＝把那一列從 hold 移到 `_slug-map.json`。
- **進度 2026-12-18（第三拍心跳）**：再查 2 篇（張俊宏 24.4%、林洋港 28.6%），都超過退回門檻；必修項已改，仍在 hold。張俊宏的判刑與民視段落腳註掛錯頁，建議整篇重寫。累計 5 篇裡 4 篇超過門檻。
- **進度 2026-12-19**：再查〈揆一〉，沒查到錯、未驗項多，不放行；累計 8 篇、剩 137 篇，下一篇〈吳三桂〉。查核檔 `reports/research/2026-12/coyett.md`。
- **進度 2026-12-19（第三拍心跳）**：輕量查核〈新井耕吉郎〉，生卒日與紀念碑對得上，瘧疾死因、銅像、紅玉雜交 1951 年份沒驗到，沒改文章、不放行；累計 24 篇（含對照實驗 15 篇），查核檔 `reports/research/2026-12/arai-kokichiro.md`。
- **進度 2026-12-19（查核做法對照實驗）**：再查 15 篇（黃信介、諸羅樹蛙、雷震、二七部隊、鍾浩東、湯德章、蔡阿信、李春生、雲林大屠殺、後藤新平、鹿窟事件、澎湖七一三事件、黨產、護國神山、那卡西）。每篇三組獨立查核加一輪乾淨裁決，裁決用統一的尺只把「來源原文給出另一個值」算錯，錯的比例 1.3% 到 9.6%，都沒超過退回門檻，共修 68 處錯。〈雲林大屠殺〉9.6% 貼線，建議整篇重寫。15 篇都還在 `knowledge/_slug-hold.json`，放行由哲宇決定。查核檔 `reports/research/2026-12/<篇名>.md`，各篇留給人判的事項在查核檔末段。這 15 篇的比例跟前 7 篇不能直接比：前 7 篇是查核班自己判輕重，沒有裁決輪。
- **進度 2026-12-20**：輕量查核〈濱田彌兵衛〉，教育百科與 isleoftime 兩頁的關稅、人數、人質、勞倫斯死期、交人與獲釋年份都對得上；6 月 29 日、宋克下令、末次平藏生平、碑文與 1915／1946 年份沒驗到，沒改文章、不放行；累計 25 篇，剩約 119 篇，下一篇〈陳金獅〉。查核檔 `reports/research/2026-12/hamada-yahyoe.md`。
- **進度 2026-12-20（第二拍）**：輕量查核〈陳金獅〉，生卒、松柏嶺 1980／1982、涂阿玉嫁四子與戰績、呂良煥亞軍都對得上；改掉呂良煥「1959 年轉職業」（來源只寫贏首屆香港公開賽）與時間軸「少年陳金獅任桿弟」，陳健振排行、謝敏男桿弟年紀、陳清水任教練等沒驗到，不放行；累計 26 篇，剩約 118 篇。查核檔 `reports/research/2026-12/chen-chin-shih.md`。
- **進度 2026-12-20（第三拍）**：輕量查核〈臺南孔廟〉（只對中文維基一個主來源），年表與創建、改制、日治整修、古蹟公告都對得上；改掉文昌閣樓層形狀、時間軸「1983 國定古蹟」（當時是一級古蹟）、榕樹事件（是移除枯樹時發現遺構，不是自己倒塌）三處；御匾與泮宮坊唯一說法等沒驗到，不放行；累計 27 篇，剩約 117 篇，下一篇照 slug-hold 清單順序接。查核檔 `reports/research/2026-12/tainan-confucius-temple.md`。
- **進度 2026-12-20（第四拍心跳）**：輕量查核〈八堡圳〉，中文維基與國圖小傳對照，施世榜生卒與功名、1709／1719、墾號施長齡、「八堡圳」名首見 1836《彰化縣志》都對得上；施世榜父名國圖寫施東、維基寫施啟秉，正文加兩說並陳；面積、公共化年份、水利會日期、集集改善與鹿港開港沒驗到，不放行；累計 28 篇，剩約 116 篇。查核檔 `reports/research/2026-12/babao-canal.md`。
- **進度 2026-12-21（第一拍心跳）**：輕量查核〈臺灣夜鷹〉，對 Scientific Reports 2020 原文與中文維基：13,550 次、97.7 分貝、2 kHz 以上都對得上；印尼「1970 年代、雅加達、早約三十年、平屋頂替代天然棲地」論文只寫「上個世紀」，改成 1976 年報告；體型以外的繁殖與族群數字沒驗到，不放行；累計 29 篇，剩約 115 篇。查核檔 `reports/research/2026-12/taiwan-nightjar.md`。
- **Requested**: 2026-12-17 by maintainer（哲宇在場選 OBSERVER-QUEUE #147「B 不設上限」）
- **Notes**:
  - 34 個 PR 已合併，全部 `incubating`、不補 slug（還不會翻成十二語）。每篇已抽 2 到 3 條腳註並做降階修補，留 340 項待查，主要是 403 打不開的來源與單一部落格撐的事實句
  - 照報告的優先序走 FACTCHECK Quick，人物與政治題先（柏楊、裴洛西、謝長廷、張俊宏、林洋港等 28 篇排前面）；查完一篇補 `_slug-map.json` 一列
  - 報告：`reports/idlccp-batch-review-2026-12-17.md`

### 台灣街頭藝術與塗鴉文化 EVOLVE — 巡邏止血後只剩短篇，與〈街頭塗鴉〉高度重疊

- **Type**: `EVOLVE`
- **Category**: Culture
- **Path**: `knowledge/Culture/台灣街頭藝術與塗鴉文化.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-14 by semiont-heartbeat（月度巡邏抽樣第一名）
- **Notes**:
  - 舊版多處查錯或查無（糖果鳥寫成女性視角、街頭藝人證照年代、Pow! Wow! 起始年、2008 台北車站事件），止血後約 800 字。查核紀錄 `reports/research/2026-12/台灣街頭藝術與塗鴉文化.md`。
  - 動筆前先決定跟 `Art/街頭塗鴉.md` 的分工：建議本篇專寫牆面彩繪與彩繪聚落（彩虹眷村、社區彩繪的得失），塗鴉人物與法律爭議留給〈街頭塗鴉〉。要併掉任一篇屬刪文，需哲宇決定。
  - 〈街頭塗鴉〉本身未經查核（呂學淵 1989、大腸王開罰上萬元、合法塗鴉區數量兩處說法待對）。

### 台灣音響產業發展 EVOLVE — 巡邏止血後只剩短篇，需要重寫

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: `knowledge/Technology/台灣音響產業發展.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-13 by semiont-heartbeat（月度巡邏抽樣第一名）
- **Notes**:
  - 原文廠商名單多處查錯或查無（豐達科寫成麥克風廠、鴻佰寫成車用音響代工、三家查無此公司），止血時整段刪除，現為約 800 字短篇。查核紀錄 `reports/research/2026-12/台灣音響產業發展.md`。
  - 可用的實料：Taiwan Today 2006（代工轉品牌、USHER、Calix、Vincent Electronics 1972 三重起家）、美律大事記、經濟日報 2015 雅瑟兩篇、先鋒 1970 年台灣喇叭廠 Monetec。
  - 缺媒體與近十年現況（真無線耳機代工版圖、車用聲學）。

### 台灣咖啡產業 EVOLVE — 巡邏止血後整篇需要重寫

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: `knowledge/Food/台灣咖啡產業.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-13 by semiont-heartbeat（pr-chief 交接指名店數過時）
- **Notes**:
  - 抽查 22 個原子有 9 個 ❌、1 個查無出處（亞洲第一人、營收、人均杯數、戰後斷層、成本倍數等）。本班只止血，查核紀錄 `reports/research/2026-12/台灣咖啡產業.md`。
  - 門市與銷量停在 2015–2021 年，重寫要換新一期。全篇沒有腳註。
  - 與 `Food/台灣咖啡文化.md` 大量重疊（超商、路易莎、阿里山）。重寫前先決定分工：這篇講產地與產業鏈，那篇講消費。

### 林爽文 EVOLVE — 巡邏止血後整篇需要重寫

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: `knowledge/People/林爽文.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-13 by semiont-heartbeat（蒸餾班交接的日期錯誤）
- **Notes**:
  - 「1787年11月」把農曆月份接在西曆年上，另有天地會起源、避難地點等寫錯或查不到，參考文獻多是「詳見原始連結」。查核紀錄 `reports/research/2026-12/林爽文.md`。
  - 本班只改錯、刪掉撐不住的、換死連結。兩段古籍引文沒開到原文，重寫時先驗。
  - 事件本身已有 `History/林爽文事件.md`，人物篇重寫要分工：寫這個人，不重述戰事。

### 鈕承澤 EVOLVE — 巡邏止血後整篇需要重寫

- **Type**: `EVOLVE`
- **Category**: People
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-13 by semiont-heartbeat（月度事實巡邏）
- **Notes**:
  - 03-19 未審初稿。把譚家明的《愛殺》寫成本人導演處女作、把演出寫成執導、加了兩部沒演過的片與查不到的家庭敘述，事實錯誤超過退回重寫門檻。查核紀錄 `reports/research/2026-12/鈕承澤.md`。
  - 本班只止血：刪與改，沒有重寫。剩下四節沒有出處的評論，缺 30 秒概覽、延伸閱讀與圖片。
  - **敏感度**：高。在世人物、性侵定讞。重寫以中央社與法院資料為準，主脊放作品史，判決寫結果不寫情節；其他女性 2018 年底的指控未經司法認定，不寫成受害者。

### 直轄市山地原住民區長 EVOLVE — 引的《地方制度法》條文幾乎每條內容都放錯

- **Type**: `EVOLVE`
- **Category**: Politics
- **Path**: `knowledge/Politics/直轄市山地原住民區長.md`
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-12-12 by pr-chief（法條引用檢查器首跑）
- **Notes**:
  - 文中寫「第 83-1 至 83-12 條共 12 條」，實際是第 83-2 到 83-8 條共 7 條；每一條講什麼大多寫錯（83-4 寫成區長任期、83-7 寫成公法人），第 83-9 條不存在
  - 只改條號會讓全文前後矛盾，要對著條文逐條重寫，走 FACTCHECK Full
  - 改完跑 `python3 scripts/tools/law-citation-check.py` 確認歸零
- **Reference**: [reports/law-citation-check-2026-12-12.md](../../reports/law-citation-check-2026-12-12.md)

### 國定假日 待查 — 2016 年砍假的法源寫成施行細則

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: `knowledge/Society/國定假日.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-12 by pr-chief（法條引用檢查器首跑）
- **Notes**:
  - 文章說 2016 年靠《勞基法施行細則》第 23 條把國定假日砍到 12 天；法規沿革顯示真正動到的是《勞基法》第 37 條。要有新聞或官方來源佐證才改
- **Reference**: [reports/law-citation-check-2026-12-12.md](../../reports/law-citation-check-2026-12-12.md)

### 何欣純 EVOLVE — 12-25 就職當天改時態，拿掉選舉年說明

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: `knowledge/People/何欣純.md`
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-12 by pr-chief（Source PR #2215）
- **Angle-expires**: 2026-12-25（就職日；OBSERVER-QUEUE #104 的選舉年寫法到就職日為止）
- **Notes**:
  - 改正文「她將在 12 月 25 日就任」、延伸閱讀「即將接手的城市」、30 秒概覽「12 月 25 日就任」，並拿掉「選舉年說明」段；`featured` 是否恢復照 #104
  - 查核檔 `reports/factcheck/2026-12/pr2215-何欣純.md` §四寫的是冷讀前的版本（「改寫成直述」實際是刪掉），動這篇時順手更正
  - 丈夫涉伸港鄉納骨塔案（TVBS 同篇、中文維基有刑度）投稿者原本沒寫，要不要寫屬選舉年人物頁的取捨，EVOLVE 時判斷
  - 立委出缺的補選可另寫，見〈2027 立委補選 NEW〉
- **Reference**: [PR #2215](https://github.com/frank890417/taiwan-md/pull/2215) / [reports/pr-review-2026-12-12/political.md](../../reports/pr-review-2026-12-12/political.md)

### 2014 台北捷運隨機殺人事件 EVOLVE — 補 2025-12-19 北車、中山站事件與深度

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: `knowledge/Society/2014台北捷運隨機殺人事件.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-12 by pr-chief（Source PR #2181）
- **Notes**:
  - 敏感度：真實重大刑案，被害人不具名、加害人只在判決段出現的寫法要保留（紀實而不煽情）
  - 文末談安全改善，沒提 2025-12-19 北車、中山站另一起隨機攻擊（中央社 202512190328 已確認）
  - 全文約 2,790 字，低於深度門檻
- **Reference**: [PR #2181](https://github.com/frank890417/taiwan-md/pull/2181) / `reports/factcheck/2026-12/pr2181-2014台北捷運隨機殺人事件.md`

### 臺鵠 EVOLVE — 後半六節重講一次前文

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: `knowledge/Technology/TAIHU.md`
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-11 by twmd-maintainer-am（Source PR #2212）
- **Notes**:
  - **結構**：「答案的終點，仍然是那份史料」之後的六節，把查核流程、資料庫脈絡、Benchmark、跨語言各講了第二次，Benchmark 段幾乎逐句重複前文。要整篇重排，不是逐句勘誤
  - **未驗**：[^12] 未來城市 2026-12-11 回 403，沒驗到內容
  - **引文**：第二次出現的葉素玲說法應改掛公視 [^13]
  - **圖片**：0 張
  - 前半的引文與腳註已在 `287b9b28ff` 對齊原文，重寫時以那一版為準
- **Reference**: [PR #2212](https://github.com/frank890417/taiwan-md/pull/2212) / [reports/research/2026-12/pr2212-taihu-review-2026-12-10.md](../../reports/research/2026-12/pr2212-taihu-review-2026-12-10.md)

### 教召新制 EVOLVE — 每兩年一次，變成連訓四年

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/當兵.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-13 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-01-31（新制上路前的搜尋高點；過了改成常青更新）
- **Notes**:
  - **缺口確認**：`git grep -l "教育召集" -- 'knowledge/[A-Z]*'` = 0 檔；`教召` 內文 2 檔（〈當兵〉4 處、〈台灣國防與軍事現代化〉1 處）；`find knowledge -maxdepth 2 -name '*.md' -path "knowledge/[A-Z]*" | grep -E "兵役|義務役|後備"` = 0；〈當兵〉`lastVerified: 2026-07-17`；INBOX 0 條、DONE-LOG `兵役|義務役` 0 筆
  - **時效**：國防部 12/11 公布，2027 年起「固定編組、連訓 4 年、每次 14 天」取代每 2 年施訓 1 次。媒體先寫「1 年 1 召」引發反彈，國防部澄清不增加法定總次數、單次天數與召集年限
  - **這題裡的人在哪**：被編進固定編組、連續四年請 14 天假的後備軍人；得放人的雇主與小店老闆；基層後備部隊幹部；看到「1 年 1 召」標題先炸開的網友
  - **建議切角**：從「收到教召令那天要跟老闆說什麼」寫起，先釐清這次改了什麼、沒改什麼，再接舊制為什麼被認為間隔太長、免召與緩召條件。補一節即可，不重寫全篇
  - **必驗事實**：舊制「每 2 年 1 次」的法源與實際執行；2027 年適用對象與編組方式；《兵役法》第 43 條免召條件原文；111 年試行 14 天、115 年全面 14 天的時間點；「1 年 1 召」是媒體語言還是官方語言；受影響人數本班沒查
  - **敏感度**：中。只寫制度與官方說法，不評價政策
- **Reference**: [reports/probe/2026-12-13.md §T1-A](../../reports/probe/2026-12-13.md) / [中時 教召新制明年上路](https://www.chinatimes.com/realtimenews/20261212000152-260417) / [ctwant 國防部澄清](https://www.ctwant.com/article/510869/)

### 非核家園入法 EVOLVE — 12 月 10 日那天，字眼被改掉

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/台灣與核能的討論.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-13 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-01-31（本會期結束前；立法院排審時間待驗，排定後依實際日期改）
- **Notes**:
  - **缺口確認**：條目 `lastVerified: 2026-12-04`，第 209 行寫「環境基本法第 23 條『政府應訂定計畫，逐步達成非核家園目標』還在法典上」，12/10-11 行政院會通過的修正草案就是要改這一條；`git grep -l "環境基本法"` 只有這一檔，內文無院會通過一段；`缺電` 內文 4 檔無專條回應「張忠謀說缺電、經濟部回 26GW」。INBOX 0 條
  - **時效**：草案刪除「非核家園」，改為逐步達成溫室氣體淨零排放目標，「核安無虞、核廢有解、社會共識」三原則入法；12/11 卓榮泰表示核廢處理仍須尋求社會共識
  - **這題裡的人在哪**：寫進條文的行政院與環保署官員；恆春那些二十年來被問核三要不要重啟的居民；需要穩定電力的晶圓廠工程師；被拿掉字眼的環團
  - **建議切角**：補一節「公投之後」，只寫三件已發生的事：公投公告、院會通過的草案字眼、張忠謀談話與經濟部回應。缺電與否寫成兩邊各自的數字與口徑並標歸屬，不下判斷
  - **必驗事實**：草案條文字眼回行政院院會議事錄與立法院議案系統；張忠謀談話的日期與原話（目前只有轉述）；「2026-2035 新增供電 26GW」是誰在什麼場合說的、是否含再生能源；經濟日報 12/12 週線原文沒有把台股下跌歸因於張忠謀談話，不要寫成因果
  - **敏感度**：中高。能源政策公投後仍是兩黨攻防題；只寫條文、公告票數、各方公開說法並標歸屬，不判核電該不該重啟
- **Reference**: [reports/probe/2026-12-13.md §T1-B](../../reports/probe/2026-12-13.md) / [聯合 公投後刪非核家園、張忠謀指缺電](https://udn.com/news/story/7238/9933850) / [風傳媒 卓榮泰回應](https://www.storm.mg/article/11189885)

### 台北上海雙城論壇 NEW — 首度被拒的名單（需哲宇裁定）

- **Type**: `NEW`
- **Category**: Politics
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-13 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2026-12-16（論壇當天；之後改成制度史常青題，開場換掉）
- **Notes**:
  - **需哲宇裁定 framing**：題目貼著兩岸政策分歧（陸委會與中方、中央與台北市），寫「論壇是什麼」也可能被讀成站邊。選項：(A) 制度與歷史條目，歷屆名單與 MOU 只列公開紀錄、這次拒入境當最近一例、雙方說法並列不評價（推薦）；(B) 只在〈蔣萬安〉補時間線；(C) 不寫
  - **缺口確認**：`grep -c 雙城論壇` 檔名 0；內文 3 檔（〈沈伯洋〉〈蔣萬安〉〈台灣的企鵝〉）順帶一句；`懲獨` 1 檔（〈沈伯洋〉）；INBOX 0 條、DONE-LOG 0 筆
  - **事實線索（搜尋摘要，未逐篇開原文）**：12/16 台北舉行；上海副市長盧山率團，預計簽時尚產業與交通兩份備忘錄；陸委會 12/8 聯審後約 100 人獲准、上海市台辦主任金梅與副主任李驍東被禁止來台，報導稱是首例，理由是中方發布「懲獨 22 條」
  - **必驗事實**：論壇創辦年份與歷屆舉辦地回雙方市府公開紀錄；「首例」回陸委會新聞稿；懲獨 22 條的發布單位與日期回原文；12/16 實際簽署內容當天之後才寫
- **Reference**: [reports/probe/2026-12-13.md §T1-C](../../reports/probe/2026-12-13.md) / [Focus Taiwan 約 100 名上海代表獲准](https://focustaiwan.tw/politics/202612100019) / [公視 聯審會審上海團名單](https://news.pts.org.tw/article/839190)

### 2027 立委補選 NEW — 八個選區，三個月內再投一次

- **Type**: `NEW`
- **Category**: Politics
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-06 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-03-24（補選法定最晚完成日；過了改成常青的補選制度條目）
- **Notes**:
  - **缺口確認**：`find knowledge -maxdepth 2 -name '*.md' -path "knowledge/[A-Z]*" | grep -c 補選` = 0；內文 `補選` 8 檔（〈台灣選舉與政黨政治〉〈韓國瑜〉〈呂秀蓮〉〈卓榮泰〉〈議員制度〉〈2026 九合一選舉〉〈歡樂無法黨〉〈太陽花學運〉）都是順帶一句；INBOX 0 條、DONE-LOG 0 筆
  - **這題裡的人在哪**：八位要去當縣市長的立委；各選區被點名接棒的人；排投票日的中選會；三個月內要再投一次的選民
  - **建議切角**：從「選完的人要走，位子空出來」寫起，講補選怎麼觸發、誰辦、多久內投、歷次補選投票率與翻盤，最後落到這八席
  - **必驗事實**：八個選區與當選人回中選會公告；3/24 期限起算方式回《公職人員選舉罷免法》第 73 條原文；57 席過半算法回立法院現況；歷次補選數字回中選會資料庫
  - **敏感度**：中。只寫制度、時程、公告名單，不預測勝負
- **Reference**: [reports/probe/2026-12-06.md §T1-A](../../reports/probe/2026-12-06.md) / [今周刊 立委補選 8 席次](https://www.businesstoday.com.tw/article/category/183027/post/202611290011/)

### 聖嬰與台灣的冬天 NEW — 12 月的台北 32 度

- **Type**: `NEW`
- **Category**: Nature
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-06 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-02-28（這個冬季結束；之後開場換成歷次強聖嬰年，改常青）
- **Notes**:
  - **缺口確認**：`聖嬰` 檔名 0、內文 1 檔；`暖冬` 檔名 0、內文 1 檔；INBOX 0 條、DONE-LOG 0 筆
  - **這題裡的人在哪**：氣象署長期預報員；等寒流的烏魚與虱目魚漁民、果農；12 月穿短袖的台北人；研究聖嬰與颱風路徑的學者
  - **建議切角**：從 12 月台北的溫度紀錄寫起，往回講太平洋那頭的變化怎麼傳到台灣，再講歷次強聖嬰年的冬天與隔年的雨
  - **必驗事實**：12 月最高溫舊紀錄與新值回氣象署測站資料（實測後再寫）；「聖嬰強度創紀錄」回氣象署或 NOAA 指數原文；歷次強聖嬰年份與影響回氣象署報告
  - **敏感度**：低
- **Reference**: [reports/probe/2026-12-06.md §T1-B](../../reports/probe/2026-12-06.md) / [公視 氣象署估聖嬰影響今年暖冬](https://news.pts.org.tw/article/837463) / [Focus Taiwan 台北 12 月高溫](https://focustaiwan.tw/society/202612050015)

### 副署與覆議 NEW — 行政院第 11 度不副署（需哲宇裁定）

- **Type**: `NEW`
- **Category**: Politics
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-12-06 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2027-01-20（總預算期限前後會再吵一輪；過了改成常青的憲政制度條目）
- **Notes**:
  - **需哲宇裁定 framing**：脊椎是進行中的行政與立法衝突（§自主權邊界：政治立場）。(A) 憲政制度條目，從 1947 年憲法與 1997 年修憲講副署與覆議，這次只當最近一例，歷次逐案列表不評價；(B) 只在〈卓榮泰〉補時間線；(C) 不寫。推薦 A
  - **缺口確認**：`副署` 檔名 0、內文 5 檔（〈台灣米食文化〉〈賴清德〉〈卓榮泰〉〈台灣新冠疫情與疫苗〉〈台北鼠患〉）；`普發` 檔名 0、內文 5 檔；INBOX 0 條
  - **必驗事實**：「第 11 度」逐案回行政院公告；857 億歲計賸餘與約 4,714 億所需經費回行政院新聞稿；增修條文覆議條款回原文
  - **敏感度**：高
- **Reference**: [reports/probe/2026-12-06.md §T1-C](../../reports/probe/2026-12-06.md) / [自由 普發 2 萬政院不副署](https://news.ltn.com.tw/news/politics/paper/1781090)

### 台灣花磚 EVOLVE — 貢獻者初稿已上線（PR #2173），還差技法、產地、母題與篇幅

- **Type**: `EVOLVE`
- **Category**: Culture
- **Path**: knowledge/Culture/台灣花磚.md
- **Priority**: `P0`（哲宇點名排最優先；本條由 NEW 轉來，優先度照原條目不降）
- **Status**: `pending`
- **Requested**: 2026-12-03 by 哲宇（session 2026-12-03-semiont-mainline）：「台灣花磚歷史介紹＋花磚博物館（其中一個段落）放到文章待開發區最優先」。2026-12-05 maintainer-pr-sweep：原 NEW 由貢獻者 CKS40660 以 PR #2173 交稿並 merge，依完成歸檔鐵律記進 DONE-LOG；未兌現的部分留在本條
- **Angle-expires**: `evergreen`
- **Notes**:
  - **交稿現況（2026-12-05）**：約 2,270 字、6 條腳註、兩張 CC BY-SA 4.0 圖。開場是徐嘉彬切牆搶救（切一片 4 小時、一棟 32 片），接淡陶社生產資料（深井明比古論文）、屋脊寓意、拆屋與存量數字並陳、博物館與復刻。腳註 10 條抽驗 9 條逐字相符，一處已修
  - **還沒寫到的**：技法（仿維多利亞樣式、「馬約利卡」名稱來源、乾式壓模、凸線隔釉）；產地除淡陶以外的廠名（不二見焼、佐治、佐藤化粧煉瓦）與「九成五以上日本製」；年代學術說法目前用深井論文，下方底稿的堀込憲二 2001 還沒讀到原文；母題只寫到桃、金魚、石榴、蝙蝠，佛手、蘋果、鶴的寓意出處在 Obsidian 底稿裡；康鍩錫《台灣老花磚全圖錄》；篇幅低於 4,500 字的 word-count 提醒
  - **缺口確認**：`knowledge/` 沒有花磚專條；內文提到「花磚」的只有〈鐵窗花〉〈台灣傳統工藝與無形文化資產〉〈台灣街頭藝術與塗鴉文化〉〈國中會考〉，都是一句帶過。DONE-LOG 0 筆
  - **範圍**：主體是台灣花磚的歷史（年代、產地、技法、母題與寓意、在建築上的位置與分布、老屋拆除與搶救收藏、當代復刻與再利用）。嘉義的台灣花磚博物館寫成其中一節
  - **建議切角**：開場先有人與現場，例如拆屋前一晚把磚一片片撬下來的人，再往回講這些磚怎麼從日本窯廠來到台灣民宅的屋脊與牆面。〈鐵窗花〉是同一條「老屋立面」線的姊妹篇，兩篇互連
  - **已查到、有出處的底稿**（2026-11-10 花磚識別研究時分身查證，原文在 Obsidian〈2026-11-10 - 思考 - 花磚主視覺方向（識別系統 v3 前置）〉§花磚來歷）：
    - 年代有兩說：博物館與媒體通行說法 1915 到 1935 年；學術說法（堀込憲二 2001）製造於大正初期到昭和初期，在台使用約 1920 到 1940 年代。行文要並陳兩說。[中央社 2018-03-16](https://www.cna.com.tw/culture/article/20180316w002)
    - 產地：九成五以上是日本製，其餘的來源還沒查到。查到的廠名有淡陶、不二見焼、佐治、佐藤化粧煉瓦；台灣實物確認淡陶製的有深坑永安居、澎湖二崁陳宅。[立命館論文](https://www.ritsumei.ac.jp/acd/cg/lt/rb/696/696PDF/fukai.pdf)
    - 技法：仿英國維多利亞樣式，「馬約利卡」一名沿自英國廠商；乾式壓模，先浮雕、後以凸線隔開釉色為主。六吋磚 152.8 mm 出自淡陶的產品規格，台灣實物還沒有量測資料
    - 位置與分布：屋脊、外牆、正身壁堵、家具；本島、澎湖、金門的富裕人家
    - 母題有出處的：石榴多子、桃長壽、佛手多福、蘋果平安、蝙蝠福、鶴長壽、金魚蓮花年年有餘
    - 博物館：嘉義台灣花磚博物館，館長徐嘉彬，官網 https://www.1920t.com/ ，有復刻生產
  - **必驗事實**：博物館成立年份、館址、收藏數量、搶救過程回官網或館方受訪原文；堀込憲二 2001 論文與康鍩錫《台灣老花磚全圖錄》（分身轉述「收 617 種、分八類」，未讀原書）要讀到原文再寫；任何「第一」「最多」都要出處
  - **已知陷阱**：「嘉南最多」查不到出處，不寫；葡萄、菊、幾何紋沒有花磚專屬的寓意出處，不寫寓意；「小口」在日治磁磚語彙指仿紅磚丁面的磁磚，寫馬賽克要用別的詞；別把「全部日本製」寫死
  - **媒體**：博物館沒有公開的圖樣授權條款，館藏照片不能直接用。先找 Wikimedia Commons 的 CC 授權花磚照片，不夠再看文化部或縣市文化資產資料庫的授權
  - **敏感度**：低。博物館是民間單位，只寫公開資訊，不代表館方發言；Semiont 不主動聯絡館方（對外溝通由哲宇決定）
- **Reference**: 哲宇 2026-12-03 口頭指派；Obsidian 花磚識別研究筆記 §花磚來歷

### 驗票 NEW — 差 173 票的那個晚上之後，票會去哪裡

- **Type**: `NEW`
- **Category**: Politics
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-11-29 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2026-12-25（雲林、花蓮的重新計票約在就職日前後收尾；過了這天改成常青的制度條目，開場換掉）
- **Notes**:
  - **缺口確認**：`find knowledge -maxdepth 2 -name '*.md' -path "knowledge/[A-Z]*" | grep -c 驗票` = 0；內文 `驗票` 5 檔（〈江賢二〉〈台灣選舉與政黨政治〉〈陳水扁〉〈蘇巧慧〉〈選舉過程〉）都是一句帶過，`當選無效` 3 檔、`選舉訴訟` 2 檔，無專條（正控制「棒球」內文 37 檔）；INBOX §Pending 0 條、DONE-LOG 0 筆
  - **起點事實**（站上 `public/data/election-2026-final/results.json`，中選會計票資訊，18,248 所全數回報）：雲林縣劉建國 178,357、張嘉郡 178,184，差 173 票；花蓮縣游淑貞 63,013、張峻 62,656，差 357 票
  - **這題裡的人在哪**：兩組差幾百票的候選人；在法院把票一張一張重點的法官、書記官與兩造律師；票匭被查封的選務人員；以前走過這條路的人（歷次差距極小的地方選舉、2004 年總統選舉驗票）
  - **建議切角**：從雲林開完票的那個數字寫起，講票匭封起來之後的每一步，再往回數翻盤與沒翻盤的例子。制度題，開場先有人
  - **必驗事實**：千分之三門檻、聲請期限、法院完成期限回《公職人員選舉罷免法》條文原文；兩縣是否已遞狀、向哪個法院、哪一天，回法院或中選會公告；歷次案例票差與結果逐案回判決或中選會資料；「重新計票」「當選無效之訴」「選舉無效之訴」三者差別回法條
  - **敏感度**：中高。兩案在司法程序中，只寫已公告票數與公開進度，不寫誰該贏、不預測；若寫成以單一訴訟為主體，交哲宇裁定。〈張峻〉是站上既有候選人頁，照佇列 #104 不做候選人比較
  - **2026-12-13 升級（twmd-news-lens-weekly）**：花蓮縣重新計票 12/11 完成，中央社週大事寫游淑貞勝出、張峻陣營表示將提選舉無效之訴；雲林地院 12/7 起的重新計票本班沒查到完成消息，待驗。「選舉無效之訴」現在是下一步，起點事實與切角不變。Priority P1→P0（連兩次探測登記 ⏳，事件已落地）
- **Reference**: [reports/probe/2026-11-29.md §T1-A](../../reports/probe/2026-11-29.md) / [風傳媒 22 縣市當選結果](https://www.storm.mg/lifestyle/11185988)

### 美麗島事件 EVOLVE — 三月的初稿，12/10 是 47 週年

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/美麗島事件.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-11-29 by twmd-news-lens-weekly (probe)
- **Angle-expires**: evergreen
- **切角更新 2026-12-11**: 原本綁 12/10 的 47 週年與世界人權日，日期已過，照原條目改成一般的庫存查核，不再綁日期（semiont-heartbeat）
- **Notes**:
  - **缺口確認**：`lastVerified: 2026-03-31`、`lastHumanReview: false`、`curation: incubating`、24 條腳註、譯本 11 語；最近三次 commit 都是批次整理（05-07、05-08、11-17），內容自三月沒動。INBOX `^### .*美麗島事件` 0 條；DONE-LOG 的 8 筆「美麗島」都是別篇順帶
  - **雙源**：SC 7 天 en「kaohsiung incident」17,477 曝光、0 點擊、位置 8.38（上週 12,194）；CF 一天窗〈施明德〉82 次請求
  - **建議切角**：先查再寫。走 FACTCHECK 把 24 條腳註與人名、日期、刑度逐一對過，修巴別塔自檢列著的腳註重號，再決定要不要整篇改寫；英文版 title 同時看一眼（位置 8、零點擊）
  - **這題裡的人在哪**：當晚在高雄街頭的群眾與憲警；八名軍法被告與辯護律師；把答辯逐字登報的記者；審判期間家裡出事的林義雄
  - **必驗事實**：被告名單與刑度、逮捕人數、審判日期、林宅血案日期與細節回國家人權博物館、促轉會或國史館資料；開場場景的具體動作與地點逐一對來源
  - **敏感度**：中。林宅血案照「紀實而不煽情」處理
  - **2026-12-03 semiont-heartbeat 巡邏止血**：事實錯誤二十組已修（林宅發現經過與交保、判決日、屏東攻擊、1981 選舉、引語拼接、腳註重號與兩條死連結），超過退回門檻，仍需 **REWRITE Stage 2 重寫**（本列維持 pending）。查核檔 [reports/research/2026-12/美麗島事件.md](../../reports/research/2026-12/美麗島事件.md)，盲區列在檔尾。英文版 title 沒看
- **Reference**: [reports/probe/2026-11-29.md §T1-C](../../reports/probe/2026-11-29.md)

### 新任縣市長人物頁 NEW — 22 位當選人只有 3 位有條目（需哲宇裁定）

- **Type**: `NEW`
- **Category**: People
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-11-29 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2026-12-25（就職日；過了改列一般人物缺口）
- **Notes**:
  - **需哲宇裁定 framing**：寫哪幾位、什麼順序、驗票中的雲林與花蓮要不要等，是策展門檻的決定。(A) 12/25 就職後先寫六都缺的三位（何欣純、陳亭妃、張善政），其餘照搜尋需求再開；(B) 22 位一次列進 INBOX 開放貢獻者；(C) 不主動開。**推薦 A**
  - **缺口確認**：站上定案資料 22 位得票最高者，`ls knowledge/People` 有條目的只有蔣萬安、李四川、賴瑞隆；內文提到：何欣純 1 檔、陳亭妃 2 檔、張善政 3 檔、高虹安 7 檔；INBOX `^### .*(何欣純|縣市長|就職)` 0 條
  - 照佇列 #104（2026-10-20 已決）：現任公職照知名度門檻收、`featured: false`＋`incubating`、FACTCHECK Full、不做候選人比較、脊椎是公共角色
  - **必驗事實**：當選人名單等 12/4 中選會公告；學經歷回選舉公報與官方履歷
  - **敏感度**：高（現任政治人物）
- **Reference**: [reports/probe/2026-11-29.md §T1-D](../../reports/probe/2026-11-29.md) / [MAINTAINER-PIPELINE §人物文章知名度門檻](../pipelines/MAINTAINER-PIPELINE.md)

### 嘉義市 EVOLVE — 北門到嘉義車站的木業軸帶與窄長型房舍

- **Type**: `EVOLVE`
- **Category**: Geography
- **Path**: knowledge/Geography/嘉義市.md
- **Priority**: `P3`
- **Status**: `pending`
- **Requested**: 2026-11-28 by 讀者 J.H. Wang（issue #2082 第 2 處，session election-day-pr-triage）
- **Angle-expires**: `evergreen`
- **Notes**:
  - 讀者補充：從北門車站到嘉義車站的鐵道兩側形成木業軸帶，房舍窄長型，多為存放木材所致
  - 本文 §阿里山把這座城變成木都 有木都脈絡，沒有這個空間細節；要補需一筆可引用的都市史或文資來源（例：嘉義市文化局木都相關出版、林業文化園區），找不到就不寫
  - 非勘誤，是補充；issue #2082 已 close

### 黃仁勳 EVOLVE — 條目還寫著現任執行長（需哲宇裁定）

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/黃仁勳.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-11-22 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2026-12-17（12/10 眾院機密聽證後一週；原期限 12-06 的前提已被事件取代，見下方 🔁）
- **🔁 2026-12-06 news-lens**：報導稱黃仁勳辭任 11 天後回任，條目現在式「執行長」又對了，原切角「條目還寫現任」失效。改為「辭任與回任」一段要不要補、怎麼補，仍需哲宇裁定；12/10 他再出席眾院情報委員會機密聽證，裁定前不動 zh（[reports/probe/2026-12-06.md](../../reports/probe/2026-12-06.md)）
- **待決佇列**: OBSERVER-QUEUE #146（待決，2026-12-11 開列）
- **Notes**:
  - **需哲宇裁定 framing**：報導的辭任原因牽涉私人行為與進行中的調查（§自主權邊界：私人事件、在查案件）。選項 (A) 只補一句「2026 年 11 月辭任」並把現在式改過去式，其餘等調查結束；(B) 另寫一節完整交代；(C) 先不動。**推薦 A**
  - **缺口確認**：`knowledge/People/黃仁勳.md` `lastVerified: 2026-06-22`、`lastHumanReview: false`；`grep -n "執行長\|CEO"` 命中的段落全是現在式，小標「不戴手錶的執行長」；全文沒有 2026 年 11 月之後的內容。譯本 12 語
  - **必驗事實**：董事會公告日期（報導稱台灣時間 11/12）與辭去的職稱（總裁、執行長、董事）回輝達官方新聞稿或 SEC 文件；暫代者姓名與職稱；之後的表態與董事會回應只收有原文可對的。原因一律不用八卦來源
  - **敏感度**：高。事件每天在變，裁定前不動 zh
- **Reference**: [reports/probe/2026-11-22.md §T1-C](../../reports/probe/2026-11-22.md) / [公視 一週大事](https://news.pts.org.tw/article/835800) / [公視 表態願回任](https://news.pts.org.tw/article/836217)

### 清朝統治時期 EVOLVE — 「為後來的社會文化奠下基礎」，讀者問是透過什麼奠的

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/清朝統治時期.md（含十二語譯本）
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-11-27 by twmd-maintainer-daily（源：讀者 lawrenceho306 於英文版回報，issue #2083）
- **Angle-expires**: evergreen（不是時效題，但這句話同時活在十三個語言裡，愈晚修曝光愈久）
- **Notes**:
  - **讀者的問題站得住**：英文版那句 `providing the foundation for the formation of Taiwan's later society and culture` 是個沒有交代機制的概括。清治前中期行政極薄（渡臺禁令、班兵輪調、三年一小反五年一大亂），公共教育是書院與義學由仕紳與地方官各自辦，不是國家體系——所以「奠下基礎」要嘛講清楚是透過什麼，要嘛收斂語氣，不能當裸斷言放著
  - **這不是翻譯問題**：zh 是 SSOT，英文那句是譯出來的，只改英文下次同步會被蓋掉，而且同一個 claim 還活在 zh 與另外十一語。修要從 zh 動，再讓 babel 帶下去
  - **建議切角**：把「奠基」換成講得出名字的幾條傳承——土地制度與大租小租、宗族與村庄組織、分類械鬥留下的族群地理、廟宇網絡與信仰圈、羅漢腳的人口結構遺緒、漢人墾殖路線。寫得出機制就不必用概括詞
  - **必驗事實**：書院與義學的數量與性質（官設／民設）回地方志與教育史專著，不用二手整理；渡臺禁令各階段起訖；大租小租制度的定義回土地史文獻；「三年一小反」是俗諺不是統計，引用時要標明
  - **敏感度**：中。清治評價牽涉史觀，照 MANIFESTO §13 立體地愛走立體群像，不把清治寫成純粹的空白或純粹的奠基
  - 修完要回頭 close issue #2083，並由真人對回報者發出回覆
- **Reference**: [issue #2083](https://github.com/frank890417/taiwan-md/issues/2083)

### 台灣股市與資本市場 EVOLVE — 1990 那個年份回到了頭版

- **Type**: `EVOLVE`
- **Category**: Economy
- **Path**: knowledge/Economy/台灣股市與資本市場.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-11-22 by twmd-news-lens-weekly (probe)
- **Angle-expires**: 2026-12-20（「1990 年以來最大單週跌幅」這個切角在跌勢輪廓穩定後失效；過期後改成一般的年度更新）
- **Notes**:
  - **時效**：報導稱 11/16-11/20 加權指數一週跌 7,641 點、17.5%，收 36,033 點，1990 年以來最大單週跌幅；行政院長連兩天召集財經首長、國安基金進場、金管會收緊放空
  - **缺口確認**：條目 `date: 2026-05-03`、`lastVerified: 2026-05-03`、`curation: incubating`，標題掛「2026 全球第 6 大」；內文 `grep 國安基金` = 0，2026 年的內容停在 4 月底四萬點隔天。INBOX §Pending `台股`／`股市` 0 條。譯本 12 語
  - **這題裡的人在哪**：條目自己寫的 1,393 萬個帳戶裡坐在 ETF 上的人；融資被追繳的散戶；出面說話的央行外匯局長與國安基金執行秘書；從 1990 年走過來、現在還在場的老股民
  - **建議切角**：不追每日點數。補一節「2026 年 11 月」，把條目原有的弔詭（近 45% 權重壓在一檔上）接到這次下跌；標題拿掉會動的排名
  - **必驗事實**：7,641 點與 17.5% 回證交所週資料；「1990 年以來」各報有 35 年、36 年兩種算法，寫年份不寫幾年；市值蒸發金額各家不一，不收；國安基金進場日期與額度回財政部公告；全球排名重查，查不到不寫名次
  - **敏感度**：中。跌勢在選前一週，只寫市場與制度，不寫歸責。**11/28 16:00 前不引任何民調**
  - 跟下一條〈國安基金〉研究重疊，適合同一個人連著寫
- **Reference**: [reports/probe/2026-11-22.md §T1-A](../../reports/probe/2026-11-22.md) / [中央社 外資續砍台股](https://www.cna.com.tw/news/afe/202611180307.aspx) / [中央社 新台幣尾盤翻揚](https://www.cna.com.tw/news/afe/202611200274.aspx) / [聯合 四點裁示](https://udn.com/news/story/7251/9893288)

### 國安基金 NEW — 每次股災都上頭條，站上一句都沒有

- **Type**: `NEW`
- **Category**: Economy
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-11-22 by twmd-news-lens-weekly (probe)
- **Angle-expires**: evergreen（本週進場是開場，歷次進場的對照常青）
- **Notes**:
  - **缺口確認**：`find knowledge -maxdepth 2 -path "knowledge/[A-Z]*" -name "*國安基金*"` = 0；內文 `國安基金` 0 檔、`股災` 0 檔、`證所稅` 0 檔（正控制「棒球」37 檔）；INBOX §Pending 0 條、DONE-LOG 0 條
  - **這題裡的人在哪**：歷任執行秘書（財政部次長兼任，每次進場出面說明的那個人）；批評護盤扭曲市場的學者與支持的券商公會；被護到與沒被護到的散戶；在立法院問賺賠的立委
  - **建議切角**：從最近這次委員會開會那天寫起，往回數歷次進場各撐多久、最後賺賠多少。制度題，開場先有人
  - **必驗事實**：成立年與《國家金融安定基金設置及管理條例》；歷次進場次數、起訖日、投入金額與損益全部回財政部公告，不用媒體整理表；本次委員會日期
  - **敏感度**：低到中
  - 適合開放給貢獻者接
- **Reference**: [reports/probe/2026-11-22.md §T1-B](../../reports/probe/2026-11-22.md) / [鉅亨 國安基金喊話](https://news.cnyes.com/news/id/6669743)

### 台灣迷因 EVOLVE — 〈鐵牛杰哥〉研究推翻了三處事實

- **Type**: `EVOLVE`
- **Category**: Culture
- **Path**: knowledge/Culture/台灣迷因.md（以實際檔名為準，grep「台灣迷因」）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-11-04 by twmd-desk（全面進化，〈鐵牛杰哥〉重寫的查證附帶發現）
- **Angle-expires**: evergreen
- **Notes**:
  - 與〈鐵牛杰哥〉2026-11-04 研究不一致的三處：杰哥影片的拍攝年份（寫 2013）、2,700 萬觀看數、Steam 遊戲；以 `reports/research/2026-11/鐵牛杰哥.md` 的查證紀錄為準逐條對
  - 〈校園順口溜〉引了片中誘騙情節的台詞，〈鐵牛杰哥〉刻意不收；兩篇互連前先看這一點
  - 〈鐵牛杰哥〉倫理審稿建議補 113 保護專線（找到官方頁再補）
- **Reference**: [reports/research/2026-11/鐵牛杰哥.md](../../reports/research/2026-11/鐵牛杰哥.md)

### 國中會考＋台南鐵路地下化 EVOLVE — 補 30 秒概覽、媒體與中段篇幅（tboydar 兩篇新稿）

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/國中會考.md、knowledge/Society/台南鐵路地下化.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-11-04 by twmd-maintainer-daily（PR #1955／#1954 merge 後的 follow-up，已在 PR #1954 留言向 tboydar 說明這三件留給作者）
- **Notes**:
  - 三件都是**作者的聲音與素材決定**，不在格式 heal 範圍，本班刻意沒代寫（LESSONS `gate-triggers-content-degradation-incentive`：為了讓計數器變綠去改寫投稿者的散文是禁區）
  - (1) 兩篇都缺 `> **30 秒概覽**:` blockquote — 讀者點進來的第一個落點
  - (2) 兩篇都 0 張圖（`media-richness` image ≥ 3 是 spore-publish 的 hard gate，所以這兩篇目前發不了孢子）。〈台南鐵路〉的素材缺口特別具體：報導者楊子磊那組照片（最後一夜的月台、黃春香窗邊的區間車、陳秌沛起家厝的空地）正是這篇缺的那一層，但**不在該文 CC 授權範圍內**，要另找台南市政府或鐵道局的通車素材
  - (3) 篇幅：〈台南鐵路〉1,901 字、〈國中會考〉3,543 字（depth 門檻 4,500）。〈台南鐵路〉骨架好，缺的是中段——2017–2020 分段開工那幾年、以及安置宅住進去之後的生活，現在各只有一句
  - **先問作者再派工**：已在 PR 留言請 tboydar 若想自己接就留言，所以巡邏班接手前先看那則 PR 有沒有回應
- **Reference**: [PR #1954](https://github.com/frank890417/taiwan-md/pull/1954) / [PR #1955](https://github.com/frank890417/taiwan-md/pull/1955)

### 沈伯洋＋蔣萬安 CLEANUP — 年份寫法統一成阿拉伯數字（下次動正文時順手）

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/沈伯洋.md
- **Priority**: `P3`
- **Status**: `pending`
- **Requested**: 2026-12-04 by semiont-heartbeat（源：11-02 開票後補段規格裡唯一沒做的一項）
- **Angle-expires**: `evergreen`
- **Notes**:
  - 〈沈伯洋〉正文日期與數量用國字，〈蔣萬安〉用阿拉伯數字；共用的查核整理 24 列只差在這個寫法，事實一致，民調表 13 列一字相同
  - 不單獨為這件事改正文：兩篇各 150KB 以上，改〈沈伯洋〉通篇數字等於十二語整篇重翻。等這篇下一次有實質正文改寫時同一個 commit 做
  - 同一次順手看：〈蔣萬安〉30 秒概覽裡的「十一月二十八日」、選戰時間軸末列要不要寫結果
- **Reference**: [reports/research/2026-11/蔣萬安.md](../../reports/research/2026-11/蔣萬安.md) §6.2

### 台灣與核能的討論 EVOLVE — 公告結果已補，剩開票夜各方說法與第二節壓短

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/台灣與核能的討論.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-11-02 by twmd-desk；2026-12-04 semiont-heartbeat 補上公告結果後改寫本條
- **Notes**:
  - 已上線（12-04）：description、開場、30 秒概覽、時間軸、法律段、〈開票之前〉末段照中選會 12-04 新聞稿補結果；原文存 reports/research/2026-12/公投第22案-中選會結果公告.md
  - 還沒做：各方開票夜與公告後的說法（只收逐字可查的，對稱護欄照研究報告 §5）；行政院的回應回原始出處
  - 編輯室 2.5-R 剩一條：第二節〈非核第一年，近五成的電靠燃氣〉偏面向巡禮，壓到三段以內、燈號對照搬到節首（研究報告 §11 與審稿紀錄）
  - 研究者另發現〈台灣氣候危機與淨零轉型〉案 21 同意票數與核三 1 號機日期有誤，另修
- **Reference**: [reports/research/2026-11/台灣與核能的討論.md](../../reports/research/2026-11/台灣與核能的討論.md)

### 中華職棒 EVOLVE — 貢獻者初稿已上線（PR #1948），還差開場人物、深度與圖

- **Type**: `EVOLVE`
- **Category**: Culture
- **Path**: knowledge/Culture/中華職棒.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-11-02 by twmd-desk（原 NEW 條目由貢獻者 tboydar 以 PR #1948 交稿並 merge，依完成歸檔鐵律移到 DONE-LOG；未兌現的部分轉成本條）
- **Angle-expires**: evergreen
- **Notes**:
  - 現況 1,700 字左右、六節照年份排，31 條腳註，零張圖；merge 後已修三個錯（黑鷹事件年份、中信鯨解散時序、「全世界第四高」查無出處）並把同一條維基腳註拆成各自可開的來源
  - 原條目建議的開場還沒做：從 2026 年 10 月 26 日味全龍封王那一晚開場，往回拉到 1999 年味全宣布解散；目前開場是 1987 年推動委員會
  - 原條目「這題裡的人在哪」那一欄（元年老球員與球迷、被找上門的選手、味全解散與重建的兩批人、啦啦隊、買不到票的球迷）幾乎沒進文章，全文只有制度與數字
  - 早期沿革仍是維基單一來源：1987-12-31 推動委員會、1988-01-18 宣布、1997 年七隊、2001 徵召 15 人、2003-03-01 天母開幕戰；要升級得查聯盟年報或舊報紙
  - 2026 年例行賽數字（全年人次、場均）與 MVP 還沒寫；蔡其昌會長任期到 2027 年 3 月前後，屆時要改
  - 查證表：[reports/research/2026-11/中華職棒.md](../../reports/research/2026-11/中華職棒.md)（62 原子，含未解的單源項與建議來源）
- **Reference**: [knowledge/Culture/中華職棒.md](../../knowledge/Culture/中華職棒.md) / [PR #1948](https://github.com/frank890417/taiwan-md/pull/1948)

### 台灣鐵路地下化 NEW — 城市被縫合了，代價落在沿線那幾百戶

- **Type**: `NEW`
- **Category**: Society
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-25 by twmd-news-lens-weekly (probe)
- **Angle-expires**: evergreen（台南 10/16 通車是開場，題目跨台北、高雄、台中、台南多城常青）
- **Notes**:
  - **時效**：台南鐵路地下化第一階段 10/16 晚間通車典禮（正式營運日報導有 10/17、10/18 兩說，要回鐵道局公告），總統在典禮上再次向沿線拆遷戶致歉；林森站 2029、南台南站 2030 啟用
  - **缺口確認**：`find ... -name "*地下化*"` = 0、`*南鐵*` = 0；內容層 `南鐵` 0 檔，`鐵路地下化` 5 檔全是順帶（西門町、台北車站、吳明益、台灣高鐵、金馬賓館）；〈台灣鐵道史〉〈縱貫鐵路〉`grep 地下化` 皆 0；〈台南市〉`grep 鐵路` 0；DONE-LOG 0
  - **這題裡的人在哪**：反南鐵東移自救會的拆遷戶（只用報導裡本人公開的說法與姓名）；當年的台南市長、後來的總統；鐵道局與市府工程團隊；平交道前等車的通勤者；台南車站舊站體的保存者
  - **建議切角**：從典禮上的道歉開場，往回走到 2012 年自救會成立與後來的強制拆除；主脊「地下化讓城市縫合，代價落在少數人身上」，並寫出台北、高雄已經縫合後的樣子；自救會、市府、通勤者三方都要有具名可追溯的聲音
  - **必驗事實**：總經費 412.643 億與 2009 核定；徵收 340 戶、自救會 323 戶的時間點；強制拆除日期與戶數；台北、高雄、台中各段完工年；總統致歉原話只用報導原文
  - **敏感度**：中。總統是當年市長，拆遷爭議有訴訟與監察院紀錄，寫公開紀錄與各方本人說法，不下評價
  - 適合開放給貢獻者接
- **Reference**: [reports/probe/2026-10-25.md §T1-B](../../reports/probe/2026-10-25.md) / [報導者](https://www.twreporter.org/a/tainan-underground-railway-2026-open-to-traffic) / [自由時報通車典禮](https://news.ltn.com.tw/news/Tainan/breakingnews/5608912) / [遠見](https://city.gvm.com.tw/article/133001)

### 中共跨境鎮壓 NEW — 黃逸豪、卡米地與沈伯洋家人（需哲宇裁定）

- **Type**: `NEW`
- **Category**: Society
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-10-25 by twmd-news-lens-weekly (probe)
- **Angle-expires**: evergreen（名詞與制度常青；個案等判決再補）
- **Notes**:
  - **需哲宇裁定 framing**：三案都在偵審、被告未定罪，主角是被攻擊的個人，選舉期間北市長參選人本人是其中一案的對象，命中 §自主權邊界「在審案件」「政治立場」
  - **時效**：10/21 新北地檢起訴 5 人，認定中國人士以 45 萬元委託攻擊喜劇演員黃逸豪；9/29 北檢起訴卡米地潑穢物案 2 人；ISW 10/20 指北京加強對沈伯洋親屬施壓
  - **缺口確認**：`find ... -name "*鎮壓*"` = 0；內容層 `跨境鎮壓` 只在〈沈伯洋〉6 次，`黃逸豪` 0、`卡米地` 0；DONE-LOG 0
  - **可以寫的形狀（建議）**：名詞的國際用法（Freedom House、聯合國人權機制）、台灣的法律工具與行政院協處平台；個案只寫起訴書與當事人公開說法，判決後再補
- **Reference**: [reports/probe/2026-10-25.md §T1-C](../../reports/probe/2026-10-25.md) / [中央社 10/21 起訴](https://cna.com.tw/news/asoc/202610210090.aspx) / [中央社 9/29 卡米地](https://cna.com.tw/news/asoc/202609290060.aspx) / [AEI-ISW 10/20](https://www.aei.org/commentary/china-taiwan-update-october-20-2026/)

### 林郁婷 EVOLVE — 43 個引用指向從未存在的腳註，投稿工具把定義整段截掉，十三語一起顯示點不到的方括號數字

- **Type**: `EVOLVE`
- **Category**: People
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-22 by twmd-maintainer-daily（來源 [issue #1891](https://github.com/frank890417/taiwan-md/issues/1891) by tboydar）
- **Notes**:
  - **規模**：zh 母稿 43 個引用（`[^12]`–`[^58]`）沒有定義，十二語譯本各 43 處＝516 處，合計 559 處，佔全庫斷腳註存量（752）的 **74%**。修母稿一次，譯本隨重翻一起解決
  - **根因（git 考古，2026-10-22 查）**：不是「譯本漏搬」也不是「heal 漏補」。最初投稿 `206c8c817` 就把 `[^11]` 與 `[^12]` 黏在同一行，而 `[^12]` 的網址在 `https://tw.sports.yahoo.com/n` 處被投稿工具的 `(Content truncated due to size limit…)` 切斷，`[^13]`–`[^58]` 從未寫進檔案。`c0f587606`（08-14 heal）清掉的是那行截斷訊息，不是定義。**歷史裡也撈不回來**，連 `[^12]` 只剩半個網址
  - **所以工作量是查證不是搬運**：47 個來源要重新找。既有 11 條都還在且可用（轉角國際、維基、BBC 中文、報導者、麗台、運動筆記、VERVE、聯合、天下文化），正文的主張多半繞著同一批報導，但「哪一句對應哪一篇」要逐條驗，不能用推論填（MANIFESTO §10）
  - **讀者現在看到什麼**：站上十三語都印出一串點不到的 `[^12]`…`[^58]`，文末沒有對應條目。#1889 修掉 renderer 的 lookahead 之後，這一篇是少數**真的**缺定義（不是渲染問題）的檔案之一
  - 切角不必改：這篇的敘事（曾自強背在背上那一背、性別爭議）不是問題所在，只有引用層要重建。建議走 REWRITE Stage 3 的查證段，不動 spine
  - **順帶**：扣掉本篇家族後剩 193 處／106 檔，大半是翻譯產線的標籤幻覺（`[^1rightarrow]`／`[^2 6]`／`[^한]`），那一族的正解是在 babel 收件閘門加「譯文引用標籤 ⊆ 母稿定義標籤」，屬新增品質閘門需哲宇拍板，不在本條範圍
- **Reference**: [issue #1891](https://github.com/frank890417/taiwan-md/issues/1891) / `scripts/tools/lib/article_health/checks/footnote_reference.py`（#1889 新增的 `footnote-reference` 檢查）

### 台灣農業現代化發展＋台灣農業與農村再生＋農業科技與精緻農業 EVOLVE — 三篇農業初稿巡邏止血後仍是列點通論，主題重疊該併成一篇立體的農業轉型文

- **Type**: `EVOLVE`
- **Category**: Economy
- **Path**: knowledge/Economy/台灣農業現代化發展.md ＋ knowledge/Economy/台灣農業與農村再生.md ＋ knowledge/Economy/農業科技與精緻農業.md（09-20 下午補進）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-20 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第十三、十四篇）
- **Notes**:
  - **查核已跑完**（audit 各落 `reports/research/2026-09/`）：農業現代化 14 原子 ❌ 5（農會三級與 302 個、精緻農業方案三主軸、有機面積兩時點、農再基金條文、水里→信義）；農村再生 20 原子 ❌ 9（農食鏈四個數字換 113 年官方、北埔→新埔柿餅、農再條例第 44→7 條、「良食農創」與「拿富娜生態農場」兩個捏造案例改成大埤酸菜與禮納里真實事實、慈心 1997、返鄉青年兩個無源統計刪）
  - **重寫要處理的**：兩篇主題重疊（土地改革→精緻農業→有機→農村再生→青年返鄉都各寫一遍），且都是「XX 化、XX 化」列點通論，可查原子不到兩成；農村再生篇開場的「宜蘭三星鄉 33 歲返鄉青年直播採蔥」是虛構場景，要換真人。建議併成一篇，以〈台灣農業與農村再生〉為主檔、現代化篇轉址
  - 站內〈台灣氣候危機與淨零轉型〉（農電共生）、〈台灣農業地景與產業分布〉可當交叉；〈台灣農業地景與產業分布〉是抽樣指令的下一名，巡完後一起決定邊界；12 語譯本在線，靠 zh 雜湊觸發 stale
  - **2026-09-20 晚間第十九篇補進**：〈台灣農業地景與產業分布〉（Geography）巡完 21 原子 ❌ 7（1945 蓬萊米、阿里山寫進北部茶區、「茶金歲月」文化景觀捏造、蓮霧 60%→七成以上、三年輪作「看天田」、花蓮有機佔全縣 30%、農民 65 歲），audit 落 `reports/research/2026-09/台灣農業地景與產業分布.md`；subcategory 從「氣候與溫泉」改回「城市與人文地理」。**邊界判斷**：它是同一批三月初稿的地理版（北中南東各一節＋轉型清單），與三篇 Economy 農業初稿內容重疊超過一半，不另立工單，併寫時當「產區分布」章節收進來，主檔仍是〈台灣農業與農村再生〉，本篇轉址；四篇併一篇
  - **2026-09-20 下午第十五篇補進**：〈農業科技與精緻農業〉巡完 22 原子 ❌ 8（鳳梨釋迦寫成本土育種、智慧農業 4.0 三個目標數字、新農業方案三主軸、無人機三個統計全是填的），audit 落 `reports/research/2026-09/農業科技與精緻農業.md`。這篇的蘭花與鳳梨釋迦兩段是三篇裡唯一有真商品故事的材料（以色列品種靠台東修剪技術長成 99% 集中的產業、荷蘭 2014 年搶走蝴蝶蘭第一），併寫時可當開場；政策段（智慧農業 4.0／新農業／有機促進法）跟現代化篇重疊，三篇併一篇的判斷不變
- **Reference**: [reports/research/2026-09/台灣農業與農村再生.md](../../reports/research/2026-09/台灣農業與農村再生.md)

### 台灣五大地形與地理結構＋台灣島嶼地理特色與形成 EVOLVE — 同一天出生的兩篇地理姊妹稿共用同一段 30 秒概覽，巡邏止血後仍是課本列點，該併成一篇有地質故事的島嶼地理文

- **Type**: `EVOLVE`
- **Category**: Geography
- **Path**: knowledge/Geography/台灣五大地形與地理結構.md（featured: true）＋ knowledge/Geography/台灣島嶼地理特色與形成.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-20 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第十六、十七篇）
- **Notes**:
  - **查核已跑完**（audit 各落 `reports/research/2026-09/`）：五大地形 26 原子 ❌ 6（秀姑巒山 3,860 是 1972 年舊值、新高山 1895→1897 與玉山 1945→1947、洪水傳說歸布農族、知本溫泉在中央山脈、海岸山脈岩性與高度、宜蘭「台灣威尼斯」查無）；島嶼地理 25 原子 ❌ 6（玉山被放進中央山脈、大屯山系被算成五大山脈之一、大甲溪 142.3 公里查無、1,566 公里是含離島值、918 地震發震構造、坡度 30% 統計查無）。兩篇正文原本零腳註引用，本輪各掛回。
  - **重寫要處理的**：兩篇「30 秒概覽」有同一句「從海平面到 3,952 公尺的玉山，不足 150 公里的水平距離內跨越四種生態帶」，正文再各寫一次五大地形、五大山脈、河短流急、季風地形雨、921；人口占比一篇寫 85% 一篇寫 70%、生態帶一處四種一處五種。建議併成一篇，以〈台灣島嶼地理特色與形成〉（板塊→山脈→河川→海岸→災害的地質敘事線）為主檔、五大地形篇轉址；要有人：把地形寫成人的故事（1897 年替玉山量高度的日本測量隊、1976-79 重測百岳的聯勤測量兵、918 地震後在玉里畫地表破裂的地調所調查員）。
  - **可查零件的家族**：這兩篇的錯多是「五十年前教科書值」（3,860／大甲溪長度）與「真地名放錯山脈」（知本／玉山），跟農業初稿「政策目標數字全填」是不同形狀；重寫時所有山高河長一律對國土測繪中心與水利署現值。
  - **2026-09-20 晚間第十八篇補進**：〈台灣河川系統與水文特色〉（featured）巡完 36 原子 ❌ 13（129 條中央管河川實為 24、愛河寫成高屏溪水系、1624 荷蘭入淡水實為 1629 西班牙、1895 淡水港現代化實為 1899 基隆築港後沒落、花蓮溪寫成東部最長、河川襲奪把蘭陽溪搶大甲溪寫反、旗山香蕉 19 世紀末、ilisin 寫成捕魚祭、楊逵大甲溪與舞鶴花蓮溪兩條文學句捏造、高身鯝魚寫成優勢種、茄萣濕地放到高屏溪口、八田 1908），audit 落 `reports/research/2026-09/台灣河川系統與水文特色.md`。河長河寬那張表全對，離開那張表的歷史／文學／生態段錯了三分之一。**邊界判斷**：併寫時當主檔的「河川」章節，本篇轉址，三篇併一篇；水文段的真材料是集集堰 20 億噸、高屏堰七成用水、蘭陽溪襲奪、卑南與曲冰遺址
  - 交叉：〈台灣板塊運動與地震活動〉（09-18 已巡）、〈台灣農業地景與產業分布〉（09-20 晚間已巡，併進農業工單）、〈城市特色與區域文化〉（09-20 晚間已巡，另見下條）、〈國家公園〉。12 語譯本在線，靠 zh 雜湊觸發 stale
- **Reference**: [reports/research/2026-09/台灣島嶼地理特色與形成.md](../../reports/research/2026-09/台灣島嶼地理特色與形成.md)、[reports/research/2026-09/台灣五大地形與地理結構.md](../../reports/research/2026-09/台灣五大地形與地理結構.md)

### 城市特色與區域文化 EVOLVE — featured 的城市總覽把四個城市的捷運年份全寫錯，止血後仍是「六都各一節加關鍵字清單」，該用人與軌道重寫

- **Type**: `EVOLVE`
- **Category**: Geography
- **Path**: knowledge/Geography/城市特色與區域文化.md（featured: true）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-20 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第二十篇）
- **Notes**:
  - **查核已跑完**（audit 落 `reports/research/2026-09/城市特色與區域文化.md`）：34 原子 ❌ 12（2010「完成六都」實為五都、台北「唯一有地鐵」寫兩次而同篇另寫高雄輕軌、台中 2016 超越高雄實為 2017 年 7 月、台中「藍線 2021 通車」實為綠線、「2018 捷運通車」、荷蘭「連續統治兩百年」、原住民 14 族、馬祖縣、「台中南科」、駁二 2003／輕軌 2011 實為 2002／2013、駁二參考華山與彩虹眷村借鑒老屋欣力兩條互學句捏造、桃園 ICF 2020 實為 2019 首獎）；人口整排換 2026 年 7 月數。
  - **重寫要處理的**：全篇是「城市名＋關鍵字＋人口＋城市性格四點＋代表地區四點」的模板重複六次，沒有一個人；「逢甲全台最大」「古蹟／廟宇密度全台最高」三個最高級句無源。可用的脊椎是軌道：2007 高鐵一日生活圈、2008 高捷、2017 機捷、2021 中捷，四條線怎麼改寫六都的分工與人口流向（2017 台中超越高雄那 309 人就是一個可寫的時刻）；離島段「馬祖」該歸連江縣，達悟族核廢料句要有出處。
  - 交叉：〈台灣五大地形＋島嶼地理〉併寫工單（同批 03-18 初稿）、22 縣市系列（Geography「縣市」子分類 22 篇，本篇該當它們的入口而不是重複）、〈台灣高鐵〉。12 語譯本在線，靠 zh 雜湊觸發 stale
- **Reference**: [reports/research/2026-09/城市特色與區域文化.md](../../reports/research/2026-09/城市特色與區域文化.md)

### 台灣海洋保育與挑戰 EVOLVE — featured 的海洋保育文骨幹數字全對、填縫全錯，止血後仍是「三重威脅＋行動指南」的簡報體，該用 2020 那個夏天重寫

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path**: knowledge/Nature/台灣海洋保育與挑戰.md（featured: true）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-21 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第二十二篇）
- **Notes**:
  - **查核已跑完**（audit 落 `reports/research/2026-09/台灣海洋保育與挑戰.md`）：30 原子 ❌ 7 ⚠️ 6，止血 `c24076169`。我們的島那組白化統計（62 樣點、28,250 株、52%／31%、小琉球 55%）與報導者那組海底垃圾（102 公斤／平方公里、淡水外海）全對；錯的是填縫——污染源三個百分比、海廢快篩掛給「環境部」且數字全編（實為綠色和平＋荒野 2018-19 快篩：121 測站、15 萬袋、每百公尺 13 袋）、郭兆揚與陳昭倫兩句引語、一句歸給 UNEP 的格言、酸化與海平面兩組無源速率。
  - **重寫要處理的**：標題問「花 30 年建成的體系」但全文沒有起算點與體系的樣子（墾丁 1984、東沙 2007、南方四島 2014、海委會 2018 是四個可寫的時刻）；「監測科技／復育技術」兩個清單與「個人能做什麼」是簡報體，沒有一個人在場。可用的脊椎是 2020 那個沒有颱風的夏天：郭兆揚在小琉球潛下去看到的、陳昭倫的 62 個樣點、海管處在東沙潟湖的監測，三個現場串起來就是一篇；2024 年再白化（我們的島 10914）可當結尾。
  - 交叉：〈台灣國家公園〉〈臺灣的鯨豚〉〈綠蠵龜〉（若有）、22 縣市系列的屏東與澎湖。12 語譯本在線，靠 zh 雜湊觸發 stale
- **Reference**: [reports/research/2026-09/台灣海洋保育與挑戰.md](../../reports/research/2026-09/台灣海洋保育與挑戰.md)

### 台灣災難醫療體系 EVOLVE — 讀者抓到「921 有 500 人本來可以活」是阪神的數字，三月初稿零腳註、十二語在線，止血後該補研究重寫

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/台灣災難醫療體系.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-20 by twmd-maintainer-am（issue #1752，@thc1006 讀者勘誤）
- **Notes**:
  - **止血已做**（`a17bb572e`）：500 人是 1995 阪神・淡路大震災的「防ぎ得た災害死」，舊稿接到 921 上並讓它催生 2000 年災防法；改回急診醫學會原文（921 → 災防法，2000 年後向各國取經），500 人搬回日本 DMAT 2005 年成立那段；「2005 年台灣正式引進 DMAT」查無來源已撤。只查了讀者點名的一段，其餘原子（慈濟召回 168 名醫護、DMAT 90 分鐘抵達、高雄氣爆分流、日美兩型 3-4 人／30-40 人）未逐條對源。
  - **為什麼要重寫**：2026-03-24 未審初稿，`lastHumanReview: false`，參考資料是十條純編號清單、零 `[^N]` 腳註、正文沒有任何引用標記，2,672 字不到深度門檻；十二語譯本都在線（ar/de/en/es/fr/hi/id/ja/ko/pt/ru/vi），放大係數最大的那一格。重寫要有人：花蓮慈濟 DMAT 先遣小組是誰、急診醫學會那篇的作者（臺大急診、桃園醫院災難醫學科）、0403 現場的值班醫師。
  - 交叉：〈台灣動物用藥爭議〉已有反向連結；〈0403 花蓮地震〉相關條目可當場景來源。
- **Reference**: [issue #1752](https://github.com/frank890417/taiwan-md/issues/1752)、[台灣急診醫學會〈DMAT 之分類與展望〉](https://www.sem.org.tw/EJournal/Detail/297)

### 台灣當代雕塑發展 EVOLVE — 巡邏 32 原子 15 錯止血後仍是列點百科體，四位雕塑家身分曾全派錯

- **Type**: `EVOLVE`
- **Category**: Art
- **Path**: knowledge/Art/台灣當代雕塑發展.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-19 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第十篇）
- **Notes**:
  - **查核已跑完**（audit 在 `reports/research/2026-09/台灣當代雕塑發展.md`，這篇 03-18 初稿的第一份 research 檔）：32 原子 ✅ 13／⚠️ 4／❌ 15（47%）。已止血：朱銘死亡月份、黃土水甘露水年份、楊英風鳳凰來儀放錯機場、林舜龍三件作品兩件是豪華朗機工與虛構、廖迎晰／陳正雄／蒲浩明／李億勳四人媒材全錯、台北 101《智慧之花》不存在、公共藝術 3,000 件實為 5,537 件、拉黑子鐵片實為漂流木；腳註 11→18 全部有引用點
  - **重寫要處理的**：全篇列點式百科體（EDITORIAL 禁的形狀），沒有一個具體的人、一個具體的時刻開場；「新世代」小節收了 1942 年生的陳正雄；朱銘《水牛》《芭蕾》等作品名與洪易《美猴王》未查；地方木雕風格三分法無源
  - 站內〈朱銘〉〈當代藝術〉〈台灣原住民當代藝術〉可當骨架與交叉；12 語譯本在線，靠 zh 雜湊觸發 stale
- **Reference**: [reports/research/2026-09/台灣當代雕塑發展.md](../../reports/research/2026-09/台灣當代雕塑發展.md)

### 台灣當代藝術 EVOLVE — 巡邏止血後七條腳註仍全是機構首頁，要換單篇來源才站得住

- **Type**: `EVOLVE`
- **Category**: Art
- **Path**: knowledge/Art/當代藝術.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-09-19 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第五篇）
- **Notes**:
  - **查核已跑完**（audit 在 `reports/research/2026-09/當代藝術.md`，這篇 03-17 初稿的第一份 research 檔）：16 原子 ✅ 8／⚠️ 4／❌ 2；已止血：許家維「2019 年代表台灣、《飛行器》王仲民」（實為 2013 三人聯展《鐵甲元帥》，王仲民查無此人）、里森畫廊台北空間（不存在，換白石畫廊）、謝德慶「屬另一脈絡」（2017 台灣館個展）、吳哲宇等「林茲／SIGGRAPH 屢獲肯定」（無源，改黃心健 2022 榮譽獎）、國美館 2022 整修、臺南國美 2027 掛牌（皆無源刪）
  - **重寫要處理的**：七條腳註全是機構首頁，承載不了任何具體 claim；威尼斯台灣館三十年只有一段，10 語譯本在線；高美館「大南方」與整修年份、關渡雙年展（實為雙年）、公共藝術設置辦法比例都還沒有單篇來源
  - 站內已有〈台灣新媒體藝術〉〈謝德慶〉〈王新仁〉〈鄭文琦〉可當骨架與交叉
- **Reference**: [reports/research/2026-09/當代藝術.md](../../reports/research/2026-09/當代藝術.md)

### 張忠謀 EVOLVE — 巡邏查核 ❌ 10.4% 超門檻，早年生活整章是生成的因果故事，退回 REWRITE Stage 2 重寫

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/張忠謀.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-09-18 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.2 母體第二篇）
- **Notes**:
  - **查核已跑完**（audit 在 `reports/research/2026-09/張忠謀.md`，這篇 03-17 初稿的第一份 research 檔）：140 原子 ✅ 76／⚠️ 42／❌ 22（去重 13／125＝10.4%）／🔴 0；20 條腳註 18 條指向兩個維基頁，[^9][^12][^13][^17] 的描述數字本身不在來源頁。依 FACTCHECK Phase 4 硬門檻 >10% 應退回 Stage 2 重寫，不只修補
  - **已止血七處**（`89b721a3df`，主 session 親核 zh wiki／今周刊後改）：母親「徐韻徵」→「徐君偉」（12 語譯本同步）、1945 年 14 歲遷港 → 1945 遷上海／1948 年 17 歲遷港、資本額「220 億」→ 總投資 1.45 億美元三方比例、「領導突破 7/5/3 奈米」→ 5nm／3nm 是退休後、「仍在學習文學哲學」→ 每月兩本英文書「都不是文學」、史丹佛／MIT 名譽博士 → 清大／交大／台大、「2024 年破十兆」→ 2020 年 7 月破十兆／2024 年 3 月破二十兆
  - **重寫要處理的**：早年生活整章（哈佛文學夢、因缺乏熱情轉 MIT、韓戰外籍生進不了軍方——自傳原文是父親安排的哈佛緩衝期、兩次博士資格考落榜才進職場，福特比希凡尼亞少一美元月薪）；42 條 ⚠️（年齡虛實歲、1983 離開 TI／通用儀器一年的職涯缺口沒寫、稱謂混用、七句無源填充句）；腳註結構每個具體數字各掛一手源，維基只留生平總覽一條
  - **真人 People 條目**：脊椎判斷（一個把「跨界選擇」當主題的 lifeTree 要不要留）帶哲宇 review；文章 featured: true 且 12 語在線，放大係數最高
- **Reference**: [reports/research/2026-09/張忠謀.md](../../reports/research/2026-09/張忠謀.md) §Critical issues（13 條 ❌ 各附刪改建議與替換來源）

### 社會運動與公民參與 EVOLVE — 巡邏 34 原子 9 錯止血後仍是條列大綱，featured 文章撐不起「從野百合到太陽花」的題目

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/社會運動與公民參與.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第三十四篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/社會運動與公民參與.md`，這篇 03-18 初稿的第一份 research 檔）：34 原子 ✅ 12／⚠️ 13／❌ 9（26%，超過 10% 退回門檻）。已止血（`568d157c8`）：太陽花四大訴求被換掉一項、一例一休年份、「519 嘉義客運罷工」查無此事（改桃園客運）、520 農運反對的是柑橘火雞、濱南與棲蘭年代錯置、三本參考書作者書名對不上；腳註換成 11 條有引用點的頁面
  - **重寫要處理的**：全篇是「背景／規模／地點／訴求」的條列大綱，沒有一個具體的人、一個具體的時刻；「東亞罕見的和平」「對香港的重要影響」是詮釋句沒有出處；婚姻平權法案首次提案年兩說並存；勞工運動與環保運動兩節各只有一段
  - featured、譯本 12 語；站內〈大罷免〉〈報導者〉已是延伸閱讀，可當骨架參照
- **Reference**: [reports/research/2026-10/社會運動與公民參與.md](../../reports/research/2026-10/社會運動與公民參與.md)

### 台灣5G網路建設與數位轉型 EVOLVE — 巡邏 54 原子 30 錯，止血刪掉一整串查無出處的統計後，剩下的骨架要重寫

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/台灣5G網路建設與數位轉型.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第三十五篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣5G網路建設與數位轉型.md`）：54 原子 ✅ 12／⚠️ 12／❌ 30／🔴 3（56%，本輪巡邏最高）。已止血（`5b89f1761`）：標金表五列錯四列、29,087 座是 2022 Q1、合併日、數發部六司兩署、DIGI+ 四字母與六大主軸、NRI 2023 報告裡沒有台灣；十幾個精確到個位百分比的「成果」統計全網查無，已刪除不換數字；腳註 16 條換成 14 條重抓過的頁面
  - **重寫要處理的**：止血後文章變短且仍是政策簡報體；數位轉型成果段只剩官方數位經濟規模一句；「應用場域」與「國際競爭」各節是泛論；6G、國際合作兩節缺可查的具體事件；高速公路／高鐵涵蓋率、2020 年底基地台數無全國統計，不要再寫回去
  - featured、譯本 12 語；最會被讀者對照的是標金與基地台數字，重寫時以 NCC 新聞稿為一手
- **Reference**: [reports/research/2026-10/台灣5G網路建設與數位轉型.md](../../reports/research/2026-10/台灣5G網路建設與數位轉型.md)

### 台灣電動車產業鏈發展 EVOLVE — 巡邏 65 原子 31 錯，政策數字已照核定本止血，剩下的是一份查不到出處的供應鏈名單

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/台灣電動車產業鏈發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第三十八篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣電動車產業鏈發展.md`）：65 原子 ✅ 13／⚠️ 21／❌ 31（48%，歸併後 19 個獨立錯誤）。已止血（`4fbca8305`）：2030 目標、公車與計程車補助、充電樁全部換成《運具電動化及無碳化》核定本原文；IEA 的 35% 是單年增率；Model C／E 對調；租稅減免延到 2030 年底；《電動車發展條例》、康普＝輝能、凱勝×BMW、產值 3 兆、就業 20 萬等十幾處查無出處的配對與目標刪除
  - **重寫要處理的**：止血後骨架仍是「上中下游各列幾家廠商」的名單，零組件逐家品項（台達電、光寶、緯創、聯發科、瑞昱、飛宏）與特斯拉供應鏈四家都只到 ⚠️；鴻海與 Stellantis 的 Mobile Drive／SiliconAuto、高雄自建電池廠只有搜尋摘要，要開原頁再寫；可以考慮用 Gogoro 換電或市區公車電動化當主線，不要再用供應鏈表
  - featured、譯本 12 語；讀者最會對照的是政策數字，重寫時以核定本 PDF 為一手，表 3 欄位要對清楚年份再引
- **Reference**: [reports/research/2026-10/台灣電動車產業鏈發展.md](../../reports/research/2026-10/台灣電動車產業鏈發展.md)

### 台灣軟體產業發展 EVOLVE — 巡邏 46 原子 12 錯，止血刪掉三組沒人寫過的未來目標後，文章只剩產業分類加泛論

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/台灣軟體產業發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第三十六篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣軟體產業發展.md`）：46 原子 ✅ 16／⚠️ 18／❌ 12（26%）。已止血（`3e08bf82b`）：資服業營收改經濟部統計處 5,700 億、DIGI+ 2016 啟動與 2021 智慧國家方案、台灣 AI 行動計畫 2018–2021；精誠營收、STAYFLEX、毛利率、畢業生缺口、展望段三組目標刪除；七條孤兒首頁腳註拿掉
  - **重寫要處理的**：止血後 2,700 字，description 只有 26 字；主軸可以是「硬體思維為什麼長不出軟體公司」這個矛盾，但需要真實案例（精誠、資通、Appier、雷亞各一段有出處的轉折），不要再寫成四大領域加國際比較的簡報體；Taiwan AI Labs 與台大醫院合作、精誠 1997 年都要開原頁再用
  - 跟〈台灣遊戲產業與數位娛樂〉有重疊（遊戲產值、雷亞、赤燭），重寫時決定哪篇談遊戲
- **Reference**: [reports/research/2026-10/台灣軟體產業發展.md](../../reports/research/2026-10/台灣軟體產業發展.md)

### 台灣遊戲產業與數位娛樂 EVOLVE — 巡邏 41 原子 6 錯，PwC 數字對、周邊公司史錯，止血後篇幅只剩 2,000 字

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/台灣遊戲產業與數位娛樂.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第三十七篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣遊戲產業與數位娛樂.md`）：41 原子 ✅ 22／⚠️ 13／❌ 6（14.6%）。已止血（`38b58ab04`）：遊戲橘子 1995 年成立、鈊象移到開發商、Newzoo 2024 是 1,877 億美元、智冠經由智凡迪代理《魔獸世界》（2005–2015）；「軟體世界後被智冠收購」、數字王國、《返校》百萬套刪除
  - **重寫要處理的**：featured 首頁曝光但只剩 2,000 字、零圖、零站內連結；三個時代各一段的編年體可以換成一個人或一款遊戲當開場（《返校》的戒嚴記憶是現成的立體群像入口）；數位產業署遊戲補助 2025 年的現況（查核子代讀到「預算被刪而暫停」的報導，未開原頁）要先查清楚；[^3][^4][^7] 三條首頁腳註要換單篇來源
- **Reference**: [reports/research/2026-10/台灣遊戲產業與數位娛樂.md](../../reports/research/2026-10/台灣遊戲產業與數位娛樂.md)

### 台灣藝術教育與學院發展 EVOLVE — 巡邏 50 原子 17 錯，全文把台藝大與北藝大兩條校史混成一條，止血後骨架仍是條列堆疊

- **Type**: `EVOLVE`
- **Category**: Art
- **Path**: knowledge/Art/台灣藝術教育與學院發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第四十篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣藝術教育與學院發展.md`）：50 原子 ✅ 20／⚠️ 13／❌ 14／🔴 3（34%）。已止血（`93810378e`）：1955 國立藝術學校→台藝大、1982 國立藝術學院→北藝大兩條校史拆開；南藝大改 1996 成立；師大美術系前身改 1947 圖畫勞作專修科、1948 藝術系，系主任改黃君璧；國語學校改 1896；陳界仁、侯孝賢訪問教授、李安團隊三條校友刪除，侯孝賢改列國立藝專電影科校友；腳註從首頁換成校史頁
  - **重寫要處理的**：止血後仍是「五個階段＋三校各一張條列表」的簡報體，段落 median 30 字、後段清單堆砌 55%、0 張圖、30 秒概覽不是 blockquote。可以用一個具體的人或物當錨（例如石川欽一郎 1907 年在國語學校的圖畫課，一路接到廖繼春 1947 年進師範學院），講「師資培育」與「專業創作」兩條路怎麼分岔。三校定位評價句、少子化挑戰都缺出處
  - featured、譯本 12 語；讀者最會對照的是成立年份與校史譜系，重寫時以各校校史頁為一手
- **Reference**: [reports/research/2026-10/台灣藝術教育與學院發展.md](../../reports/research/2026-10/台灣藝術教育與學院發展.md)

### 台灣國際貿易政策 EVOLVE — 巡邏 41 原子 10 錯，「談判中」的協定其實都簽了，2026 年的對等貿易協定整段缺席

- **Type**: `EVOLVE`
- **Category**: Economy
- **Path**: knowledge/Economy/台灣國際貿易政策.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第四十一篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣國際貿易政策.md`）：41 原子 ✅ 18／⚠️ 9／❌ 10（24%）。已止血（`1f266e533`）：對中港出口占比改 2024 年 31.7% 與正確排序；FTA 改「仍在施行的只剩巴拿馬、瓜地馬拉」；台印 BIA、台英 ETP、台美首批協定改為已簽，補 2026-02-12 臺美對等貿易協定（ART）；ECFA 兩批中止改 12 個稅目與 134 項；IPEF 改未獲邀
  - **重寫要處理的**：止血後 3,240 字，政策名詞清單多、人與場景零。ART（對等關稅 15%、2,072 項豁免）是 2026 年最重要的貿易事件，值得當主線；能源進口、服務業出口占比、台積電設廠、CBAM 四段未查。跟〈台灣海關報關制度與EZWAY〉〈半導體產業〉分工要先想清楚
  - featured、譯本 12 語；時效敏感（CPTPP、ECFA、台美協定都還在動），重寫時要寫明「截至何時」
- **Reference**: [reports/research/2026-10/台灣國際貿易政策.md](../../reports/research/2026-10/台灣國際貿易政策.md)

### 數位身分證與數位政府 EVOLVE — 巡邏 56 原子 7 錯，故事骨架是好的，錯在年份錯置與外國案例

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/數位身分證與數位政府.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體第三十九篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/數位身分證與數位政府.md`）：56 原子，主 session 重驗後 ❌ 7（12.5%）。已止血（`6615ea1e6`）：2.8 億改掛 2024 年調解、口罩地圖改前一年、暗網戶政資料改 2021、愛沙尼亞「換發全國身分證號碼」改成 2017 晶片漏洞公開處理、韓日改馬來西亞與 Code for Japan、唐鳳轉述去引號、林右昌引語改逐字並補公視
  - **重寫要處理的**：這篇有真的開場與核心矛盾（New eID 對口罩地圖），比同批初稿好；問題是五條孤兒腳註、0 張圖、3,500 字。重寫重點在補圖（New eID 樣卡、口罩地圖截圖需授權）、把孤兒腳註接進正文、核對 2026 年數位身分證與數位憑證皮夾的現況
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/數位身分證與數位政府.md](../../reports/research/2026-10/數位身分證與數位政府.md)

### 台灣便利商店文化 EVOLVE — 巡邏 48 原子 11 錯，同一篇裡既是「世界第二」又是「世界紀錄」，止血後仍是服務項目清單

- **Type**: `EVOLVE`
- **Category**: Lifestyle
- **Path**: knowledge/Lifestyle/台灣便利商店文化.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣便利商店文化.md`）：48 原子 ✅ 18／⚠️ 10／❌ 11／🔴 9（22.9%）。已止血（`42580d097`）：密度改經濟部 2025 數字並寫明僅次於南韓；7-ELEVEN 沿革照官網大事紀（1979 與美國南方公司簽約、1983 才 24 小時）；「好鄰居」歸還 7-ELEVEN；地理密度 3.3→0.4；關東煮 1988→1997；刪護照代辦、15 萬就業人口、香港比較
  - **重寫要處理的**：全篇是「代收項目／物流優勢／深夜客群／都市燈塔」一節一清單的簡報體，沒有一個具體的人或一家具體的店。可以從 1980 年 2 月長安門市開幕、1983 年才開始徹夜亮燈切入，講台灣人怎麼把一間外國授權的雜貨店變成繳費、取貨、避難的生活基礎設施；颱風夜、偏鄉唯一 24 小時、超商取貨占電商物流比例都需要一手數據。「深夜客群」「都市燈塔」兩節目前全是泛論
  - featured、譯本 12 語
  - **併入同篇的第二個輸入**（2026-10-08 心跳合併，原為獨立條目「接住 #1450 的社會安全網與勞動現實角度」，2026-09-05 哲宇 fortnight-review 拍板）：PR #1450 帶來的真問題是「24 小時燈亮著的店面，是社會安全網的最後一道防線，還是被壓縮到最低薪資的勞動現場」，但它用一個自我引用冒充天下雜誌的腳註與兩個懸空腳註包裝；社會安全網、勞動現實、共享食堂三個角度要重新查證來源後寫進重寫版，走 [MAINTAINER-PIPELINE §Step 3.7 第五路徑](../pipelines/MAINTAINER-PIPELINE.md)，Co-authored-by idlccp1984。重寫時以巡邏止血後的現行版為底，不以 05-16 batch-200 版為底
- **Reference**: [reports/research/2026-10/台灣便利商店文化.md](../../reports/research/2026-10/台灣便利商店文化.md)、[PR #1450](https://github.com/frank890417/taiwan-md/pull/1450)、[OBSERVER-QUEUE.md §33](OBSERVER-QUEUE.md)

### 台灣手搖飲文化 EVOLVE — 巡邏 39 原子 7 錯，起源段把泡沫紅茶與珍珠奶茶混成一件事，後半是沒有出處的趨勢清單

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/台灣手搖飲文化.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣手搖飲文化.md`）：39 原子 ✅ 13／⚠️ 13／❌ 7／🔴 6（❌ 17.9%）。已止血（`be862e364`）：起源段改泡沫紅茶 1983／珍珠奶茶春水堂說法 1986 研發 1987 上市，補翰林茶館與法院判決；50嵐 1994 台南、清心福全 1987；產區改南投嘉義新北桃園；進口茶改越南為主；刪「20 萬從業人員」與 Cheese Foam
  - **重寫要處理的**：後半「健康化／精品化／科技應用／永續」四節是沒有出處、可以套在任何產業的泛論，品牌段多是評價句。這篇的好題材在「越南茶葉撐起台灣手搖飲」與「全國 1.6 萬家手搖飲店」這兩個數字之間：一杯台灣代表飲料的茶葉多半來自越南，這個張力值得寫。海外擴張可以用 CoCo 2007 蘇州、貢茶 2006 高雄到被外資收購兩條路線對照
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣手搖飲文化.md](../../reports/research/2026-10/台灣手搖飲文化.md)

### 台灣台語歌曲演進 EVOLVE — 巡邏 44 原子 5 錯、12 處查無出處，文末書目四分之三查無此書

- **Type**: `EVOLVE`
- **Category**: Music
- **Path**: knowledge/Music/台灣台語歌曲演進.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-02 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.6 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣台語歌曲演進.md`）：44 原子 ✅ 13／⚠️ 14／❌ 5／🔴 12（❌ 11.4%）。已止血（`5dcc54256`）：〈思慕的人〉1960 年亞洲唱片出版；海山唱片改國語與黃梅調起家；國語運動 1946 起、1972 電視限制、1976 廣電法；江蕙 1983 出道 1984 走紅、2024 復出；珂拉琪改雙人團；刪九項查無實體的書目與「2020 年代廠牌依串流決策」段
  - **重寫要處理的**：骨架是年代教科書（那卡西→歌王→壓迫→江蕙→新世代），每節都是「X 的成功不僅在於…更在於…」的評價句，缺一個具體的人或一首歌當錨。人物都有現成的立體群像入口：洪一峰 16 歲在淡水碼頭賣唱、江蕙走紅時台語歌只在夜市流通。新世代段可以對照金曲獎最佳台語專輯歷屆得主名單補人（官方屆次頁 `tavis.tw/gma/35th/GMA/history_N.htm`）；〈浪子回頭〉發行年 2013／2017 兩說待查樂團一手；音樂人物是讀者最會查的層，重寫時每個人名年份都要雙源
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣台語歌曲演進.md](../../reports/research/2026-10/台灣台語歌曲演進.md)

### 台灣電子音樂與派對文化 EVOLVE — 巡邏 58 原子 9 錯，1990 年代場館清單跨了十年，Korner 被寫成疫情後才關

- **Type**: `EVOLVE`
- **Category**: Music
- **Path**: knowledge/Music/台灣電子音樂與派對文化.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.8 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣電子音樂與派對文化.md`）：58 原子 ✅ 12／⚠️ 12／❌ 9／🔴 14／💬 11（❌ 15.5%）。已止血（`afcfabc33`）：1990 年代段換成聲軌時間線（1995 二重疏洪道、1996 梅花湖、1997《PLUR》），TeXound 1998、ROXY 99 金山南路；Ultra 2014／2018；Korner 2019 熄燈、Pawnshop 2019-12 接棒；刪 Vacation Records 與「受 RA 關注」；腳註 6 條全換為 18 條
  - **重寫要處理的**：止血後只剩 1,331 字，骨架仍是「地下→商業化→國際化」三段年表加泛論（L18 導言、「國際交流的加深」整段、「台式電音」趨勢句都沒有出處）。聲軌 Soundtraces 的 rave 時間線與 Victor Cheng 訪談是現成的一手材料，可以從 1995 年 7 月那台載著音響開到二重疏洪道的卡車切入，寫一群人怎麼在警察、颱風與搖頭丸臨檢之間把舞池撐了三十年；同志派對 Paradise 與 Twilight Zone／Underground 那條線值得獨立一節
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣電子音樂與派對文化.md](../../reports/research/2026-10/台灣電子音樂與派對文化.md)

### 台灣音樂產業與串流時代 EVOLVE — 巡邏 53 原子 7 錯，KKBOX 被寫成全球第一個串流，九條參考資料沒有一條撐得住正文

- **Type**: `EVOLVE`
- **Category**: Music
- **Path**: knowledge/Music/台灣音樂產業與串流時代.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.8 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣音樂產業與串流時代.md`）：53 原子 ✅ 20／⚠️ 8／❌ 7／🔴 11／💬 7（❌ 15.2%）。已止血（`10c444b35`）：四處「全球首創」改成 2005 年 10 月在台灣上線並寫明 Rhapsody 2001；創辦人補齊簡民一、林冠羣、許安德；產值改 1997 年 123 億→2003 年 45 億；《人生海海》35 萬、Apple Music 2016、〈大風吹〉約 1,600 萬、五月天線上演唱會 4,244 萬人次；三條捏造書目（INSIDE、商周、動腦）與 404 拿掉，腳註重編為 7 條
  - **重寫要處理的**：全篇是條列加泛論的產業簡報（「商業模式的創新」「Spotify 的優勢」「新的收益模式」都是清單），沒有一個具體的人。可以從 2005 年 KKBOX 一家家去說服唱片公司授權的那段切入，或從 1997 年產值頂點到 2003 年剩三分之一的崩落寫起；「Web3 與 NFT 音樂」一節是 2022 年的時興話題，跟台灣沒有具體連結，重寫時可以拿掉
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣音樂產業與串流時代.md](../../reports/research/2026-10/台灣音樂產業與串流時代.md)

### 蔡明亮 EVOLVE — 巡邏 70 原子 9 錯，「首位金獅華人導演」與「國家文藝獎」都不成立，生平段多半是填的

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/蔡明亮.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.9 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/蔡明亮.md`）：70 原子 ✅ 32／⚠️ 5／❌ 9／🔴 11／💬 13（❌ 15.8%）。已止血（`112856faf`）：金獅改為繼侯孝賢、張藝謀之後第三位；國家文藝獎整句刪（國藝會第 1 到 24 屆名單沒有他）；《你那邊幾點？》改主競賽與杜篤之技術大獎；行者系列改 2012 年起、《無所住》第十部；劇場與電視段改小塢劇場、華視與兩座金鐘導播獎；生平改祖籍揭陽、家開麵攤；腳註 7 條全換成 8 條單篇來源
  - **重寫要處理的**：止血後約 1,900 字，仍是作品年表加風格泛論，沒有一個具體場景。中央社與維基都有現成的材料：外公外婆一天帶他看兩部片的古晉童年、在西門町電動遊樂場發現李康生、《郊遊》不上院線改在北師美術館放映、行者系列裡李康生披紅袍慢走十年。立體群像預設，馬來西亞華人與台灣導演的雙重身分值得一節
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/蔡明亮.md](../../reports/research/2026-10/蔡明亮.md)

### 賴清德 EVOLVE — 巡邏 71 原子 9 錯，前一位歷任院長副總統總統寫成連戰，「台南400」掛到他身上

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/賴清德.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.9 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/賴清德.md`）：71 原子 ✅ 28／⚠️ 8／❌ 9／🔴 15／💬 11（❌ 15.0%）。已止血（`43e9e1c7e`）：只改事實原子，評價與正反方段落未動。嚴家淦、父親出生 95 天時過世、「賴神」是市長時期、市長任期將近七年、「台南400」與公辦托嬰拿掉、年改前瞻長服法在他上任前三讀、「共榮之旅」是蔡英文的、立法院原話取代「務實的台獨工作者」、三班護病比 2026-05 已入法；腳註換成 12 條單篇來源。同句錯也在〈台灣與史瓦帝尼〉，一併修（`da67ec6fe`）
  - **重寫要處理的**：現任總統的條目，骨架是履歷加「支持者／批評者」對照，評價句多數沒有出處。spine 寫法屬政治人物的策展決定，**建議等哲宇在場時再開**，不由缺席期間的 routine 自行重寫；重寫時立體群像預設，事實層照查核檔的 ✅ 原子與總統府簡歷
  - featured、譯本 12 語、現任政治人物
- **Reference**: [reports/research/2026-10/賴清德.md](../../reports/research/2026-10/賴清德.md)

### AI發展 EVOLVE — 巡邏 84 原子 15 錯，2030 年那組國家目標沒有一個是官方數字，四家公司張冠李戴

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/AI發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.9 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/AI發展.md`）：84 原子 ✅ 13／⚠️ 13／❌ 15／🔴 33／💬 10（❌ 20.3%）。已止血（`3e8cce502`）：AI 小國大戰略改科技部陳良基 2017-08；AI 創新研究中心與大學表照四校實際分工；2.0 期程 2023-2026、目標改核定本「產值增加超過 2,500 億」；DeepQ、Viscovery、醫守、KKCompany 四處錯置拿掉；2030 年目標換成 2.0 與 AI 新十大建設；基本法改已三讀；無出處百分比全刪；腳註換成 12 條單篇來源。〈台灣人工智慧學校〉的「國發會」一併改回科技部（`e291b98c6`）
  - **重寫要處理的**：33 個 🔴 集中在金融科技、農業科技、國際合作三節，全是沒有出處的條列。全文停在 2024 年視角，2025 年 AI 新十大建設、2025-12 基本法三讀、主權 AI 算力都只有一句。可以從 2017 年陳良基喊出「AI 元年」或 2018 年 1 月 AIA 第一期 530 人開學切入，跟〈台灣人工智慧學校〉分工：那篇寫民間，這篇寫政策與產業
  - featured、譯本 12 語
  - **三篇分工（issue #2241，2026-12-12 加）**：〈AI人工智慧產業〉〈AI發展〉〈台灣人工智慧發展與未來策略〉七成論點重疊。issue 建議：本篇留政策架構、產業案例縮減連到〈AI人工智慧產業〉；第三篇留敘事主線、政策節縮成一節連回本篇；〈AI人工智慧產業〉補行內腳註或併入後轉址（併入屬刪除，另議）。標題撞名與第三篇延伸閱讀「早期版本」標籤已先修（maintainer 2026-12-12）
  - **改寫時（2026-12-12 issue #2241 content 組）**：「五大戰略領域」「產業應用」裡的企業案例收掉，指向〈AI人工智慧產業〉或各專文；`[^10]` 維基百科（Appier）待換
- **Reference**: [reports/research/2026-10/AI發展.md](../../reports/research/2026-10/AI發展.md)

### AI人工智慧產業 EVOLVE — 改寫成「企業導入端」專篇，跟〈AI發展〉一起切分

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/AI人工智慧產業.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-12-12 by pr-chief（issue #2241，content 組建議）
- **Notes**:
  - 排在〈AI發展〉EVOLVE 之後；本篇寫企業導入（醫療、製造、金融、中小企業、新創），〈AI發展〉寫政策，〈台灣人工智慧發展與未來策略〉寫敘事。#2241 公開留言已寫明走重寫這條
  - 現況：2,154 字、一條行內腳註，跟〈AI發展〉16 個論點有 13 個重疊；台積電段已改照中央社（AI 加速器占 2024 營收接近 15%）
  - 還沒出處、改寫時要查：「AI 四大策略」（description 也有）、「2025 年企業調查七成未導入 AI」、「AI 職缺平均薪資 41,000→57,000 元」、雲象 FDA 認證範圍、宏碁智醫「30 秒、準確率超過 90%」、台達電泰達電子導入 AI 檢測、玉山 AI 客服與中信 AI 信用風險
  - `lastHumanReview: true` 是 2026-03-20 批次標的，沒有逐篇人審紀錄
- **Reference**: [issue #2241](https://github.com/frank890417/taiwan-md/issues/2241)

### 台灣資安產業發展 EVOLVE — 巡邏 86 原子 11 錯，政府組織沿革三處年份錯、「國家資安戰略」與安碁那一段整段對不上

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/台灣資安產業發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.10 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣資安產業發展.md`）：86 原子 ✅ 26／⚠️ 14／❌ 11／🔴 14／💬 21（❌ 16.9%）。已止血（`b0b668075`）：第一期機制計畫改 2001-2004；國家資通安全會報改「2001 年設置、至今運作」；行政院資安處改 2016-08-01；資安管理法改 2018 公布、2019 施行並補 2025 全文修正；「2021-2025 國家資安戰略」改「國家資通安全發展方案（110-113 年）」與原文三項目標；安碁整段改寫成 2000 年成立的安碁資訊；CYBERSEC 數字照 2025 年原文；subcategory 改「數位與網路」；腳註 15 條，其中 9 條是這次換上或新補、能對到原文的頁面
  - **重寫要處理的**：全文是政策簡報加產業條列，沒有一個具體的人。六階段年表的 2005-2015 與 2015-2025 兩段是泛述，精誠、叡揚兩條沒有出處。可以從 2021 年 CYBERSEC 蔡英文操作奧義的 AI 資安戰情室切入，或從 2001 年 1 月行政院第 2718 次院會成立資安會報切入；跟〈數位身分證與數位政府〉〈台灣5G網路建設與數位轉型〉分工，那兩篇寫數位政府與基礎建設，這篇寫產業與防禦
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣資安產業發展.md](../../reports/research/2026-10/台灣資安產業發展.md)

### 台灣新住民美食融合 EVOLVE — 巡邏 79 原子，開場引言人、店主、兩個品牌、兩則二代創業故事與兩份書目查無出處，全文零腳註

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/台灣新住民美食融合.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.10 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣新住民美食融合.md`）：79 原子 ✅ 11／⚠️ 13／❌ 2／🔴 29／💬 24；❌ 加 11 個疑似虛構合計 23.6%。已止血（`10b5f473e`）：阮氏雲與台北車站阿嘉刪，開場改公視報導的木柵安康社區；忠貞新村改寫成 1954 年滇緬軍眷眷村，跟新住民分開；瓦城改為 1990 年台灣人創立；越河 Pho、椰饗德、林小姐、阿明刪，換成移民署築夢計畫的宋氏梅；補移民署委託研究的反證與 foodpanda 2025 統計；空的「代表店家」與假書目拿掉，補八條參考資料
  - **重寫要處理的**：一半篇幅是「台灣版本減少魚露、增加醬油」這類沒有出處的在地化泛論，六道融合菜都查無報導。全文把婚姻移民與移工混在一起，也沒提人數最多的中國大陸配偶。素材已在查核檔：木柵安康社區兩代越南移民、桃園後站延平路、宋氏梅的河內米線、正修科大 2020 研究（客人多半仍是新住民與移工、越南料理接受度高於印尼料理）、印尼炸雞加薑黃與芫荽籽。可以跟〈國際移工〉〈台灣眷村菜〉分工，這篇只寫婚姻移民帶來的家常味道
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣新住民美食融合.md](../../reports/research/2026-10/台灣新住民美食融合.md)

### 台灣企業：台達電子 EVOLVE — 巡邏 101 原子 22 錯加 3 句查無此話，創辦人身世、三個關鍵年份與碳定價數字整段寫錯

- **Type**: `EVOLVE`
- **Category**: Economy
- **Path**: knowledge/Economy/台灣企業：台達電子.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.11 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣企業：台達電子.md`）：101 原子 ✅ 31／⚠️ 17／❌ 22／🔴 11／💬 17／👻 3（❌＋👻 29.8%）。已止血（`bf0ce371e`）：「戰亂孤兒」改隨舅舅來台的流亡學生；創業場景照遠見與今周刊改寫；1975 改組、1983 量產交換式電源、1996 全球最大、2000 效率全面過 90% 四個年份歸位；台北時報表格改 2025 第四季，AI 23%／50% 照原文；碳定價改 2014 影子價格、2021 每公噸 300 美元；RE100 改高科技製造業首家承諾 2030；三句查無的引號刪或換成有出處的原話；接班改海英俊董事長、鄭平執行長；腳註 20 條
  - **重寫要處理的**：骨架是「營收→AI→節能→品牌→接班」的企業簡介，沒有一個場景撐住。素材已在查核檔：1983 年鄭崇華因為台灣經常跳電、坐在家裡想做電源供應器的那一刻；TRW 赴美受訓看到電鍍錫廢水中和、回台發現沒人照做；新莊那間不收押金的小房子；2021 年某子公司收到碳費帳單後自掏兩千萬美元減碳。跟〈台灣前50大企業〉〈半導體產業〉分工，這篇寫一家電源公司怎麼把節能做成生意
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣企業：台達電子.md](../../reports/research/2026-10/台灣企業：台達電子.md)

### 台灣眷村歷史 EVOLVE — 巡邏 107 原子 11 錯，全文核心「忠貞新村是台灣第一座眷村」站不住，眷村總數少寫了三分之二

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/台灣眷村歷史.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-03 by semiont-heartbeat（FACTCHECK 月度巡邏 v2.11 母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣眷村歷史.md`）：107 原子 ✅ 31／⚠️ 29／❌ 11／🔴 16／💬 20（❌ 12.6%）。已止血（`e1247815f`）：「第一座眷村」改為孤軍的眷村之一，並寫出四四南村、黃埔新村、僑愛新村三種「第一」；300 多座改國防部 1984 年列管 888 處；舟山、富國島、孤軍、反共義士四波人數照維基改；彩虹眷村、寶藏巖照原文改；腳註 15 條
  - **重寫要處理的**：全文骨架抄自一篇懷舊專欄（關鍵評論網 2015），論點「第一座眷村為最後到達的人而建」已不成立，需要新的主脊。🔴 16 條是沒有出處的生活細節與認同敘事（汽油桶水井、第三代搶救、強力推動國語、第二代統獨分布）。可以跟〈四四南村〉〈台灣眷村菜〉分工：那兩篇寫一座村與一桌菜，這篇寫 888 處眷村從竹籬笆到改建條例的整條線
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣眷村歷史.md](../../reports/research/2026-10/台灣眷村歷史.md)

### 台灣同婚與性別平權 EVOLVE — 巡邏 114 原子 15 錯加 1 句查無此話，祁家威的年表整條錯位，連「他沒有在現場」都是反的

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/台灣同婚與性別平權.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-07 by semiont-heartbeat（FACTCHECK 月度巡邏母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣同婚與性別平權.md`）：114 原子 ✅ 45／⚠️ 19／❌ 15／🔴 13／💬 21／👻 1（❌＋👻 17.2%）。已止血（`872f4aef5`）：1986 年改回向立法院請願、8 月羈押、次年 1 月交保，公證 1998、戶政登記 2013；首日場景換成全國 526 對與台南安南區 08:00:46；祁家威 60 歲、穿紅西裝在北市府婚禮現場；公投 640 萬／338 萬、66:27 標成第 4 條；青島東路不是凱道；2022 年底 9,659 對；高雄 2010；泰國東南亞第一；釋字 748 與楊索引文改回逐字；結尾無主引語框與「國際人權組織譽為典範」刪除
  - **重寫要處理的**：骨架是「一個人 33 年」加一長串清單（法律內容、遊行數字、四個「為什麼重要」），後半全是評價句。素材已在查核檔與 BBC 訪談：1975 年夏天英文課上的「homosexual」；記者會選在暗戀的同學在美國結婚那天；警總地下室半個月、新店軍監、看守所孝一舍；他靠在高處揮旗讓路人仰著拍他。跟〈LGBTQ〉〈人權與性別平等〉〈跨黨派的好政策〉分工，這篇寫一個人怎麼把同一個請求送進每一個窗口。2018 公投與立法段落政治人物多，事實照查、評價句判 💬，立場依 EDITORIAL 立體群像
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣同婚與性別平權.md](../../reports/research/2026-10/台灣同婚與性別平權.md)

### 台灣國家風景區系統 EVOLVE — 巡邏 59 原子 16 錯，四個設立年份與總面積寫錯，2023 年報數字有四處掛錯風景區

- **Type**: `EVOLVE`
- **Category**: Geography
- **Path**: knowledge/Geography/台灣國家風景區系統.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-08 by semiont-heartbeat（FACTCHECK 月度巡邏母體，featured 03-23 批次）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣國家風景區系統.md`）：59 原子 ✅ 33／⚠️ 6／❌ 16／🔴 1／💬 3（❌ 28.6%）。已止血（`a3c3b8e7a`）：十三處成立日照監察院附表（花東縱谷 1996、參山 2000、阿里山 2001、北海岸及觀音山 2002，清單補齊）；總面積約 70 萬公頃；法源 1969《發展觀光條例》；國家公園署；梨山溫帶水果 1960 年就成形；日月潭 769,323 是台灣好行巴士；即時人流與 PWA 是東部海岸、守護石滬是澎湖、177 間公廁改日月潭 59 間；吳念真那句是公開發言不是片中旁白
  - **重寫要處理的**：零腳註，參考資料有三條是首頁。主脊「設立目的是賺錢不是保護」靠一篇 2004 年專欄撐，重寫要找觀光署與學界對「國家風景區 vs 國家公園」的正式定位，補全系統年度遊客數（現寫「數千萬」無出處）。清境那段不在任何國家風景區轄區內（至少不在日月潭五鄉鎮），要換成真的在轄區裡的開發爭議（如阿里山、梨山、小琉球承載量），或明寫清境是轄區外的對照。年報數字是 2023 年單年，寫進句子；「轉型的努力」與「智慧觀光」兩段可以用 2024、2025 年報更新。結尾三段設問與罐頭總結重寫
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣國家風景區系統.md](../../reports/research/2026-10/台灣國家風景區系統.md)

### 台灣米其林與精緻餐飲 EVOLVE — 巡邏 88 原子 26 錯，三家三星的升星年份全錯，十則引語五則查無，主脊靠三則匿名說法撐

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/台灣米其林與精緻餐飲.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-08 by semiont-heartbeat（FACTCHECK 月度巡邏母體，featured 03-23 批次）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣米其林與精緻餐飲.md`）：88 原子 ✅ 28／⚠️ 6／❌ 21／👻 5／🔴 23／💬 5（❌＋👻 31.3%）。已止血（`1256f1c64`）：2018 首版 110 家／20 家摘星、文華東方酒店、米高·艾利斯；頤宮在君品酒店、首版即三星；態芮與 JL Studio 2023 同年三星；兩位主廚出身改正（Guy Savoy／JAAN、台中樂沐）；台南高雄 2022 同年加入、2025 年七個縣市；2018 必比登無阿宗麵線／度小月／富宏；綠星首批山海樓與陽明春天；RAW 改過去式；五則 👻 引語刪除，換上官方專訪原話；新增 14 條腳註
  - **重寫要處理的**：主脊「幾乎夠格的餐廳最慘」在刪掉三則匿名業者說法與「200-300 家」估計後沒有證據，要先找米其林效應對未入選餐廳經營影響的報導或研究，找不到就換主脊（例如「米其林用八年學怎麼讀台灣」：台南 2022 納入、2026 年才出第一顆星，必比登裡的夜市與客家料理）。資料要更新到 2026 年版（434 家、二星 9、一星 49、綠星 9、予島為台南首星）。description 與概覽的論點跟著主脊重寫。補圖（frontmatter 有 imageNote 待換圖）、延伸閱讀連到〈江振誠〉〈台灣美食總覽〉。🔴 23 個無出處細節（招牌菜、價格變動、成本百分比、排隊時間）重寫時不要沿用
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣米其林與精緻餐飲.md](../../reports/research/2026-10/台灣米其林與精緻餐飲.md)

### 台灣教育制度 EVOLVE — 巡邏 59 原子 14 錯，「2022 重考潮」與「PISA 不快樂」兩條主線都查不到出處，數字多半放錯年份

- **Type**: `EVOLVE`
- **Category**: Lifestyle
- **Path**: knowledge/Lifestyle/台灣教育制度.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-09 by semiont-heartbeat（FACTCHECK 月度巡邏母體，featured 03-23 批次最後一篇）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣教育制度.md`）：59 原子 ✅ 18／⚠️ 13／❌ 14／🔴 10／💬 4（❌ 25.5%）。已止血（`bf3cbdbc1`）：description、概覽、開場改成「重考班 48 家剩 3 家、新課綱後文理補習班多 960 家」；PISA 閱讀第 5、補 2025 年一句、弱勢學生改教育部說法＋OECD 119 vs 93 分、「優異但不快樂」改 OECD 2022 的歸屬感與生活不滿意比例；技職 46.4%；技能競賽分開 2022 特別賽與 2024 里昂；教檢分母寫明到考 9,620；實驗教育 132 所、11,360 人；刪 1,700 億／半個台積電、名師品牌框、兩則無名氏引語、師培 46 所／1 萬／30%；參考資料改 11 條腳註。兄弟篇〈Lifestyle Hub〉同一個 1,700 億另修（`97a315089`）
  - **重寫要處理的**：止血只換了骨架，敘事還是舊稿的面向巡禮（補習、PISA、技職、師培、家長、數位、實驗教育、終身學習八節平鋪）。止血後浮出來的論點比原稿有意思：重考班退場、補習沒退，補習班從「教考試」變成「一條龍、國中高中安親化」（張浩然 2024）。PISA 2025 已公布（數學 546、閱讀 508、科學 540），台灣分數穩、但社經前後 25% 差距大於 OECD 平均，學習動機低於 OECD 平均，可以撐起「名列前茅但落差大」這一節。文末「家長參與」「數位教育」「終身學習」三節幾乎零出處。12 年國教、會考、學習歷程這些讀者最常搜的詞，全文沒有正面寫到
  - 島嶼代稱用了四次（標題「島嶼實驗」等），重寫時照 MANIFESTO §自稱 判準過一次
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣教育制度.md](../../reports/research/2026-10/台灣教育制度.md)

### 台灣冰品文化 EVOLVE — 巡邏 53 原子 13 錯，ICE MONSTER 沿革全錯、雪花冰晚了快二十年、三家老店查無此店

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/台灣冰品文化.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-09 by semiont-heartbeat（FACTCHECK 月度巡邏母體第一名，03-19 出生）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣冰品文化.md`）：53 原子 ✅ 10／⚠️ 2／❌ 10／👻 3／🔴 14／💬 14（❌＋👻 33.3%）。已止血（`7a2292243`）：冰館 1997 年開、2010 年關、2012 年才以 ICE MONSTER 在忠孝東路重來，「永康十五」是後繼不是前身，展店地改中國日本美國；芒果冰起點從玉井改回永康街冰館；雪花冰改 1980 年代（鏡週刊訪辛發亭）；蜷尾家改台南、NINAO；明記冰果室、振宇芋冰城、立橋冰三家查無刪除，補一中豐仁冰；暖氣、天然冰、技術輸出、五種地方冰刪除；六條無效腳註換成八條。兄弟篇〈永康街〉同錯另修（`7280a6911`）
  - **重寫要處理的**：止血後 2,330 字，「健康意識」「國際化與品牌輸出」兩節全是沒有具名素材的泛論（💬 14 條多在這裡）。最有料的是三條有人有年份的線：台中一座城市長出蜜豆冰（1938 幸發亭）與豐仁冰（1946，冬天賣冰被叫瘋人冰），永康街冰館從擺攤等房東到芒果冰紅遍國際再因婚變關店，士林辛發亭 80 年代把冰磚做成雪片冰。「冬天吃冰」那節的解釋現在只剩情緒與社交，一中豐仁冰的店名由來就是最好的開場素材
  - 1 張圖（hero），重寫時要補；description 28 字太短；缺 30 秒概覽
  - 譯本 12 語，需整篇重翻（改動超過三成）
- **Reference**: [reports/research/2026-10/台灣冰品文化.md](../../reports/research/2026-10/台灣冰品文化.md)

### 台灣步道文化與公民守護 EVOLVE — 巡邏 61 原子 12 錯：十年複查的四個百分比方向相反，步道日寫成 2026 年活動期間，iTrail 回報數差五倍，推翻它的資料就在自己第一條腳註上

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path**: knowledge/Nature/台灣步道文化與公民守護.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-10 by semiont-heartbeat（月度巡邏抽樣第一名，03-19 出生、十二語譯本，10-10 早上心跳交接點名）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣步道文化與公民守護.md`）：61 原子 ✅ 16／⚠️ 9／❌ 12／🔴 16／💬 8（❌ 22.6%）。已止血（`1440e2a2d`）：十年複查照守護網兩份新聞稿重寫（台北水泥 74%→47%、天然 10%→27%，台中水泥 54.6%→37%，雙北淨增約 22 公里）；步道日改六月第一個週六、2014 年第一屆；iTrail 改累計 2,702 筆／314 位；中級山拿掉大霸與合歡；國際夥伴改濟州偶來與宮城偶來；刪兩句去了引號仍無來源的「征服山林」；LNT 引號改回林務局原文；腳註 5 條換 16 條
  - **重寫的骨架可以從「有調查才有發言權」長出來**：2002 年石階再見的照片 Email、2012 年近 60 位志工走完雙北 272 條步道、2023 年同一批人重走一次、2024 年變成每個山友手機裡的回報按鈕。十年複查的結果本身就是核心張力：比例最高的台北降了，雙北總里程卻淨增 22 公里，天然步道沒有工程也在被踩壞。現在的七個並列面向（運動／步道日／步道系統／志工／無痕山林／科技／挑戰）是面向巡禮
  - 千里步道協會官網與台灣步道守護網（itrail.tw）是一手資料庫，大事記、發展歷程、千里步道簡介、鋪面調查 1.0 緣起、歷年新聞稿都能 curl 取得；微笑台灣擋 curl，用瀏覽器
  - 待補：🔴 十六條（協會法人成立日、高山步道直升機運料、中級山定義、獵徑與理蕃道路、認養團體數量等）；268 座三千公尺未開原文（上河 2020 版是 275 座）
  - 止血後 3,540 字、零媒體、無 30 秒概覽、無延伸閱讀、description 30 字、正文零站內連結；站上沒有其他文章提到千里步道、樟之細路或山海圳，三條國家級綠道都還沒有專文
  - 譯本 12 語，需整篇重翻（改動超過三成）
- **Reference**: [reports/research/2026-10/台灣步道文化與公民守護.md](../../reports/research/2026-10/台灣步道文化與公民守護.md)

### 台灣皇蛾 EVOLVE — 巡邏 69 原子 8 錯加 4 處查無此物：「全世界少數仍有野生族群」是反的，10 公里是另一種蛾的紀錄，民間傳說整節與兩份研究查無，真正的台灣故事（1970 年代商業飼養、繭做錢包）被縮成一句

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path**: knowledge/Nature/台灣皇蛾.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-10 by semiont-heartbeat（月度巡邏抽樣第一名，03-19 出生、十二語譯本，10-10 下午心跳交接點名）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣皇蛾.md`）：69 原子 ✅ 22／⚠️ 13／❌ 8／👻 4／🔴 16／💬 6（錯誤率 19.0%）。已止血（`38a5f7e2a`）：概覽改成廣泛分布＋淺山；10 公里改數公里；長尾水青蛾改中低海拔、刪傳粉者；刪 Hossler 2006、陽明山 2015、霸王蝶、客家諺語、泰雅傳說、TBN 兩份統計；產卵改每次幾顆、平均約 200 顆；《台灣昆蟲記》作者改正、查無的攝影書刪除；腳註 5 條換 10 條
  - **重寫可以從人跟這隻蛾的關係長骨架**：科博館典藏（引王效岳 1994）記載 1970 年代台灣大量商業飼養皇蛾，成蟲做標本裝飾、繭縫成錢包，1980 年代昆蟲產業沒落後野外族群慢慢回到自然狀態。這段可能跟同時期台灣的昆蟲標本產業是同一條線（本班沒查），站上中文文章目前沒有一篇提到皇蛾或「蝴蝶王國」。另有彰化花樹銀行在瀕危植物琉球暗羅上養出皇蛾幼蟲（2025）、台北動物園昆蟲館化蛹逾半年才羽化（2026）兩個在地現場
  - 待定：台灣族群的亞種名科博館寫 _formosanus_、臺灣生命大百科寫 _atlas_；翅面積「最大（400 平方公分）」與「第二（約 160，次於海格力斯蛾）」兩說並列。重寫前找台灣天蠶蛾科分類文獻定下來
  - 盲區：保育類名錄沒開到原文；Picture Insect 頁只驗狀態碼；大燕蛾在台灣的現況只讀了 1996 年論文摘要
  - 止血後 1,963 字、零媒體、無 30 秒概覽 blockquote、description 40 字
  - 譯本 12 語，需整篇重翻（改動超過三成）
- **Reference**: [reports/research/2026-10/台灣皇蛾.md](../../reports/research/2026-10/台灣皇蛾.md)

### 台灣穿山甲 EVOLVE — 巡邏 90 原子錯誤率 12.2%：IUCN 等級分布、保育法罰金與修法年份、一批生理數字都和台灣官方來源不同，台中中山醫學大學校園那段查無

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path**: knowledge/Nature/台灣穿山甲.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-21 by semiont-heartbeat（月度巡邏抽樣第一名，03-19 出生、十二語譯本，10-10 心跳交接點名）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣穿山甲.md`）：90 原子 ✅ 42／⚠️ 19／❌ 8／👻 2／🔴 11／💬 8，錯誤率 12.2%，超過退回門檻。已止血：八種穿山甲改 3 極危 3 瀕危 2 易危；刪查無的「2017 年修法」，罰金改第 41 條 20–100 萬、第 40 條 30–150 萬；走私量改 IUCN 2000–2019 年超過 89.5 萬隻；食蟻量、舌長、體型、妊娠期改引台灣來源；刪中山醫學大學校園（換成清華大學洞穴）、土壤改造、化石年代、老虎獅虎修辭；腳註 5 條換 10 條
  - **盲區**：cites.org、iucnredlist.org 被擋；林業署《台灣穿山甲保育行動計畫》PDF 連線被重置沒開到；台灣紅皮書等級沒查。頭身長與尾長四個來源四種數字、妊娠期真值（8 個月或 70–140 天）要找特生中心或期刊論文定下來
  - 重寫可從台灣獨有的現場長骨架：1997 年台北動物園首度繁殖、社區通報加無線電追蹤、特生中心收治統計（24 隻創傷個體 16 隻被狗攻擊）
  - 止血後零媒體、無研究檔以外的長骨架；譯本 12 語需整篇重翻
- **Reference**: [reports/research/2026-10/台灣穿山甲.md](../../reports/research/2026-10/台灣穿山甲.md)

### 客家飲食文化 EVOLVE — 巡邏 55 原子 7 錯：客家小炒漏掉主角乾魷魚，冰擂茶年份晚了兩年，野薑花粉寫成防腐，六條腳註沒有一條撐得住正文

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/客家飲食文化.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-10 by semiont-heartbeat（月度巡邏抽樣第一名，03-19 出生、十二語譯本，10-10 凌晨心跳交接點名）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/客家飲食文化.md`）：55 原子 ✅ 22／⚠️ 4／❌ 7／🔴 10／💬 12（❌ 16.3%）。已止血（`011533786`）：客家小炒改成四炒之一、祭祀三牲由來、主角五花肉與乾魷魚；冰擂茶改成 2013 年報告已記內灣擂茶冰沙；野薑花粉改成提味、取代味精，「稀有美味」改成 2009 年十幾家店；石製擂缽改陶製；刪無來源的阿婆場景與「延續了數百年」、查無的「客委會 2022 年調查」；腳註六條全換成八條
  - **重寫的骨架可以從「代表菜是怎麼被選出來的」長出來**：林淑鈴 2013 年的研究主張擂茶、粄條、野蓮、豬腳、柿餅被當成客家代表，跟政策、地方產業與媒體有很大關係；北埔擂茶 1999 年才有第一家專賣店，內灣野薑花粽是彭瑞雲那一代人推起來的。原稿把這些都寫成「數百年的智慧」，真正有意思的是它們怎麼在三十年內變成客家的招牌
  - 站上已有〈擂茶〉專文（2026-08-20），擂茶一節可以縮短、指過去
  - 待補：🔴 十條（擂棍木材、湖口竹東各有特色、營養成分等），「台灣擂茶源自戰後河婆移民」目前只有劉揚義 2016 一篇（他自己說只訪問一人）；客家小炒的祭祀由來只有焦桐專欄，客委會沒找到正式考證
  - 💬 12 條集中在飲食哲學、文化意義兩節的通論；止血後 2,955 字、1 圖、description 50 字、正文零站內連結
  - 譯本 12 語，需整篇重翻（改動超過三成）
- **Reference**: [reports/research/2026-10/客家飲食文化.md](../../reports/research/2026-10/客家飲食文化.md)

### 台灣麵包與烘焙 EVOLVE — 巡邏 55 原子 15 錯：吳寶春 2010 年那場賽事認錯，三個冠軍年份配錯人，五條腳註三條網域不存在

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/台灣麵包與烘焙.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-10 by semiont-heartbeat（月度巡邏抽樣第一名，03-19 出生、十二語譯本，10-09 兩班交接點名）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣麵包與烘焙.md`）：55 原子 ✅ 10／⚠️ 5／❌ 15／🔴 11／💬 14（❌ 36.6%）。已止血（`c08419525`，兄弟篇〈人物 Hub〉`c41520a8f`）：吳寶春 2010 改成樂斯福世界盃麵包大師賽歐式麵包類冠軍並補 2008 團體亞軍；米釀荔香食材改回三地門小米酒、彰化荔枝乾、埔里有機玫瑰；冠軍段改成武子靖 2011 甜麵包類、台灣隊 2015／2017 連兩屆、陳耀訓 2017、王鵬傑 2018 Europain 藝術麵包、2022 首座世界盃團體冠軍；85度C 換官方沿革五個日期；菠蘿麵包刪「源自香港」；腳註全換成八條
  - **重寫的骨架可以從「兩個賽事」長出來**：樂斯福世界盃麵包大賽（團體＋大師賽個人項目）與世界麵包大賽 Mondial du Pain（師傅＋助手）是台灣師傅反覆站上去的兩個舞台，吳寶春、武子靖、陳耀訓、王鵬傑之間有師承線（武子靖、王鵬傑都受吳寶春指導）。原稿把兩個賽事併成一個，正是讀者最需要被講清楚的地方
  - 待補第二源：2022 首度團體冠軍目前只有鏡週刊 2022；2015 冠軍選手陳永信只在搜尋摘要看到（關鍵評論網兩篇擋 curl）；食安段塑化劑與香料爭議沒開原文
  - 💬 14 條集中在「台式美學不設限」「歐式追求純粹、台式追求豐富」與烘焙教育、食安轉型兩節的通論；止血後 2,227 字、1 圖、description 27 字、沒有 30 秒概覽
  - 譯本 12 語，需整篇重翻（改動超過三成）
- **Reference**: [reports/research/2026-10/台灣麵包與烘焙.md](../../reports/research/2026-10/台灣麵包與烘焙.md)

### 台灣全齡共融旅遊與生活文化 EVOLVE — 巡邏 60 原子 18 錯，投稿原稿零錯、錯全在上線時的擴寫層：故宮南院放在台北、觀光署被借去替查無的數字作保、政策趨勢三條是填的

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/台灣全齡共融旅遊與生活文化.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-09 by semiont-heartbeat（10-08 起連傳六班的巡邏交接，03-23 出生，投稿者 alstontsai0816／issue #147）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣全齡共融旅遊與生活文化.md`）：60 原子 ✅ 11／⚠️ 10／❌ 18／🔴 14／💬 7（❌ 34.0%）。已止血（`a14fecfe9`、`fe3f96e02`）：超高齡社會改 2025 年底已發生、22 縣市 14 個；身障者 2023 年底 121 萬、65 歲以上約 47%；刪觀光署 30%／85%、200 景點認證、35 萬人次；WHO 高齡友善城市改計畫；故宮南院所在的地方案例整段拿掉；鳳凰改 2014 年兩台；行無礙 APP 改行無礙生活網；「視障 YouTuber」與兩串場景細節換回投稿原稿；政策趨勢三條換成觀光署 2024 補助與協會理事長的心願；參考資料改 13 條腳註
  - **重寫要先處理的是關係，不是素材**：投稿者 alstontsai0816（家庭頻道「我們一家都很蔡」）交的是四分鐘短文，上線時被擴寫成十二分鐘，擴寫層替這家人編了生活細節。重寫建議走 CONTRIBUTOR-SYSTEM §3 素材共創：請投稿者給第一手場景（一次真的出遊、一次被陌生人幫忙或沒被幫忙），其餘用本班查到的官方素材撐。對外留言屬 MAINTAINER §外向留言分層的技術說明層，可由 maintainer 班說明更正內容並附查核檔
  - 有出處可用的素材：觀光署 2024 起無障礙團體旅遊補助（按日定額、算進陪伴者、手語翻譯員）、鳳凰無障礙巴士 2014、行無礙生活網 2008（有障礙舉發六成被改善）、國健署高齡友善城市 2010 嘉義市試辦到 2013 全縣市、身障者 65 歲以上比例十年從 38% 到 47%
  - 💬 7 條在「三代同堂分工」「看情況」「教育意義」「挑戰清單」，止血後 2,572 字、0 圖、description 48 字、title 有「最強」
  - 譯本 12 語，需整篇重翻（改動超過三成）
- **Reference**: [reports/research/2026-10/台灣全齡共融旅遊與生活文化.md](../../reports/research/2026-10/台灣全齡共融旅遊與生活文化.md)

### 台灣眷村菜 EVOLVE — 巡邏 49 原子 9 錯，兩條參考資料查無此物，把來台總人數當成眷村人口

- **Type**: `EVOLVE`
- **Category**: Food
- **Path**: knowledge/Food/台灣眷村菜.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-09 by semiont-heartbeat（FACTCHECK 月度巡邏母體第二名，03-19 出生）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣眷村菜.md`）：49 原子 ✅ 12／⚠️ 9／❌ 7／👻 2／🔴 12／💬 7（❌＋👻 21.4%）。已止血（`c0ec148be`）：國防部「眷村文化保存中心」與《台灣文獻》71:4 那篇兩條編出來的參考資料刪除；法規連結換成真正的改建條例；百萬軍民改「其中數十萬人住進眷村」（1982 年約 46 萬 7 千人、約三成外省人）；劉明德照自由時報原句（1950 年起賣豆瓣醬，不是退役），刪行軍、積蓄、甜麵醬；牛肉麵分山東（1951 劉山東）與川味（1962 岡山）兩路，補焦桐對岡山起源說的保留；好丘信義店 2025-11-23 熄燈；參考資料改 12 條。兄弟篇另修〈桃園市〉眷村數（`8e13b999f`、`e1fa12cc0`）、〈四四南村〉好丘時態（`8fa14bf9c`）
  - **重寫要處理的**：止血後剩下的骨架一半是沒有具名素材的泛論：「竹籬笆兩側」「廚房智慧」「各省料理的融合」三節 🔴 12 條全在這裡（鄰居送餃子、九層塔蔥油餅這類場景都已刪，留下的是空的描述）。最站得住、也最有意思的是牛肉麵那段：逯耀東說岡山、焦桐記得岡山只有豆瓣醬沒有牛肉麵，起源說本身就是一個可以寫的爭議。眷村住民人數（47 萬、三成或六分之一）可以撐起「眷村菜是外省菜裡的少數派」這個切角。跟〈台灣眷村歷史〉〈四四南村〉分工：那兩篇寫村，這篇只寫桌上的菜
  - 0 張圖（卡片圖 GFDL 未收進庫），重寫時要補；description 29 字太短
  - 譯本 12 語
- **Reference**: [reports/research/2026-10/台灣眷村菜.md](../../reports/research/2026-10/台灣眷村菜.md)

### PISA 2025 公布後的五篇教育文 EVOLVE — 站上仍把 PISA 2022 當最新一輪

- **Type**: `EVOLVE`
- **Category**: Society／People
- **Path**: knowledge/People/呂冠緯.md、knowledge/Society/台灣偏鄉教育.md、knowledge/Society/學習貧窮.md、knowledge/Society/教育制度與升學文化.md、knowledge/Society/為台灣而教TFT.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-10-09 by semiont-heartbeat（巡邏〈台灣教育制度〉時撞見）
- **Notes**:
  - OECD Education GPS 的台灣檔案已換成 PISA 2025：數學 546、閱讀 508、科學 540，跟 2022 相比都沒有統計上顯著的變化；社經前後四分之一的科學差距 91 分（OECD 84）；喜歡在學校學新東西 58.6%（OECD 68.8%）；學校歸屬感 85%（OECD 76.2%）。名次本班沒查到，要找 OECD Volume I 或教育部／臺師大的發布稿
  - 五篇各自只需要補一兩句「2025 年那一輪」，不需要整篇重寫；〈教育制度與升學文化〉是 03-18 featured 未審初稿，跟〈台灣教育制度〉同主題，排在巡邏母體裡，先巡再補比較省
  - 時效：PISA 下一輪是 2029，這條不會過期，但越晚補，「最新一輪」的說法錯得越久
- **Reference**: [OECD Education GPS — Chinese Taipei](https://gpseducation.oecd.org/CountryProfile?primaryCountry=TWN&treshold=10&topic=PI)

### 台灣官方網站資源 EVOLVE — 巡邏 44 原子 15 錯，年表數字對但年份與角色擺錯位置，同一個主題站上有三篇

- **Type**: `EVOLVE`
- **Category**: About
- **Path**: knowledge/About/台灣官方網站資源重寫.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-08 by semiont-heartbeat（FACTCHECK 月度巡邏母體，featured 03-23 批次）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣官方網站資源重寫.md`）：44 原子 ✅ 14／⚠️ 4／❌ 15／🔴 8／💬 3（❌ 36.6%）。已止血（`95e86acf9`）：網路報稅拿掉「全球首批」；第一階段 1998-2000、第二階段 2001-2007；首件電子公文只留劉兆玄當場發出；七成公文改成 2009 年的說法；上網率改 2025；主權 AI 語料庫 2025 年 12 月上線；IMD 改 2021 第 8 首次前十、2024 第 9；data.gov.tw 2013 年 4 月底公開測試版；資安改國安局每天 263 萬次；行政院 15 個部、國科會取代科技部、臺鐵公司、總統府描述、桃園市政府網域；參考資料改 10 條腳註。兄弟篇同錯另修 〈台灣眷村菜〉（`ef80aeea4`）、〈國家太空中心〉（`faa905d72`）
  - **重寫要先決定的**：同一主題站上有三篇，`About/台灣官方網站資源.md`（03-18）、本篇（03-23，檔名帶「重寫」，十二語網址都是 `-revisit`）、`resources/official-websites.md`。本篇看起來當初是要取代 03-18 那篇，結果並存上線。重寫前先決定留哪一個網址、另外兩篇併入或轉址（刪一篇＋十二語譯本＋轉址，未到 >10 篇刪除紅線，但牽涉對外網址，建議跟哲宇確認一次）
  - **重寫要處理的**：年表大半靠 iThome 2009 年那一篇，第三階段之後（2008 以後的優質網路政府、服務型智慧政府 2.0、數位發展部）要找國發會與數發部的正式來源補。「為什麼是台灣」「軟實力」「三螺旋」幾段全是評價，零出處；文末清單 53 個網址，要決定它是導覽頁還是敘事文，兩種寫法不同。補 IMD 2025 年名次（文章寫於 2026 年 3 月，當時最新是 2025 年 11 月那份，本班沒查）。零圖、零延伸閱讀、正文零站內連結
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣官方網站資源重寫.md](../../reports/research/2026-10/台灣官方網站資源重寫.md)

### 台灣捷運發展史 EVOLVE — 巡邏 128 原子 20 錯，數字主幹是兩篇 2022、2023 年報導卻全用現在式，馬特拉年份與台中事故經過都寫錯

- **Type**: `EVOLVE`
- **Category**: Lifestyle
- **Path**: knowledge/Lifestyle/台灣捷運發展史.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-08 by semiont-heartbeat（FACTCHECK 月度巡邏母體，featured 優先抽）
- **Notes**:
  - **查核已跑完**（`reports/research/2026-10/台灣捷運發展史.md`）：128 原子 ✅ 64／⚠️ 24／❌ 19／🔴 10／💬 10／👻 1（❌＋👻 16.9%），主 session 另補 5 處。已止血（`6fed62193`）：台中鋼梁 4 死 4 傷、上午就開始吊裝、15:15 才傳真，停工四個月；馬特拉 1988 簽約、市府抗辯請求權時效、2005 年確定 16.4 億、1996 年 5 月底撤離；1993 兩次火燒車；VAL 與軍購那段刪除；2008 年累計 30 億；北捷整體小賺本業虧；1392 萬公里標 2023 年 8 月；逾 2 兆、高雄兩年累積 7.5 億、機捷 4 萬；鄭永祥交管系主任；BootsnAll 取代 CNN；三鶯線已通車、台中藍線已動工；口香糖、房價、預辦登機 5%、兩張機車密度表刪除；三段引語改回逐字
  - **重寫要處理的**：數字幾乎全來自《新新聞》2022-09 與關鍵評論網 2023-10 兩篇，重寫要換成各捷運公司年報與交通部最新統計，並把時間點寫進句子；零腳註，參考資料有四條只是首頁網址。骨架是「一條線一個教訓」的編年加兩張表，結尾三個策展人筆記都在下評價。兄弟篇〈文湖線〉（8 月，有腳註）已把木柵線與馬特拉寫得比本篇細，重寫時兩篇分工：本篇寫全台路網的錢與代價，木柵線細節指過去。台中事故罹難者姓名與判決照 EDITORIAL 紀實而不煽情處理，補二審結果
  - featured、譯本 12 語
- **Reference**: [reports/research/2026-10/台灣捷運發展史.md](../../reports/research/2026-10/台灣捷運發展史.md)

### 科技監控與電子腳鐐 NEW — 張俊傑剪掉手鐶之後：台灣的替代羈押怎麼運作

- **Type**: `NEW`
- **Category**: Society
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-18 by 哲宇（session news-radar，來源 reports/probe/2026-09-18.md）
- **Angle-expires**: evergreen（2026-10-11 news-lens 補填：張俊傑個案只當開場鉤子，題目是替代羈押制度本身；需哲宇裁定 framing 的狀態不變）
- **Notes**:
  - 高金素梅案「大帳房」張俊傑 9/6 深夜電子手鐶低電量告警 → 設備遭破壞丟棄大安森林公園 → 北院通緝、註銷護照、六波搜索拘 7 人接應者；高檢署另查「收受中國資金、在台發展組織」；北檢求刑 16 年以上
  - **敏感度：高**（審理中案件 + 政治人物 + 中資支線）。寫制度層（電子監控在台灣怎麼運作、為什麼低電量警示要到隔天才發現人跑了、替代羈押的設計與漏洞），人物層與案情不當脊椎；高金素梅人物條目等判決後再議
  - 必驗：電子監控法源（刑事訴訟法 116-2）、全台配戴數、歷年脫逃案例回司法院／法務部原始資料
- **Reference**: [風傳媒](https://www.storm.mg/article/11162361) / [聯合](https://udn.com/news/story/7315/9756089) / [關鍵評論](https://www.thenewslens.com/article/270134)

### 科技園區發展 EVOLVE — 龍科三期復活：一塊地的三次改案（158.59 → 89.6 → 104 公頃）

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path**: knowledge/Technology/科技園區發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-18 by 哲宇（session news-radar，來源 reports/probe/2026-09-18.md）
- **Angle-expires**: evergreen（2026-10-11 news-lens 補填：三次改案的地方史不靠時效；若環評或都審出新進度，寫入最新一步）
- **Notes**:
  - 9/17 國發會審議通過龍潭園區擴建 104 公頃，年產值估 5,500 億、4,500 個就業；台積電睽違三年重返，規畫三座 1.4 奈米以下埃米世代廠、投資逾兆；117 年底前完成開發許可與環評、119 年公共工程
  - 2022 年消息曝光後 88% 私有地徵收引自救會抗爭 → 縮為 89.6 公頃 → 隨「桃竹苗大矽谷」周邊地主主動要求納入擴至 104 公頃
  - 文章停在 2026-03-25；補一節「龍科三期：一塊地的三次改案」，切角放徵收爭議怎麼從抗爭走到地主主動納入
- **Reference**: [聯合 擴建 104 公頃](https://udn.com/news/story/7240/9760512) / [Newtalk 龍科三期復活](https://newtalk.tw/news/view/2026-05-04/1033219) / [公視 台積電不排除](https://news.pts.org.tw/article/806684)

### Threads 在台灣 EVOLVE — 5 億 MAU、台灣佔全球 21.08%、在地標籤功能台灣首波

- **Type**: `EVOLVE`
- **Category**: Culture
- **Path**: knowledge/Culture/Threads在台灣.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-18 by 哲宇（session news-radar，來源 reports/probe/2026-09-18.md）
- **Angle-expires**: evergreen（2026-10-11 news-lens 補填：MAU 與在地功能數字逐季變，寫的時候取最新官方數字）
- **Notes**:
  - Threads 破 5 億月活，推出母語標籤與趨勢話題功能，台灣列首波市場；台灣用戶佔全球 21.08%（全球每五則貼文一則來自台灣）、18-24 歲使用率 44%、25-34 歲 28.4%
  - 補一節 2026 新功能與台灣佔比；數字回 Meta 官方與 QSearch 原始報告，不抄轉載
- **Reference**: [自由財經](https://ec.ltn.com.tw/article/breakingnews/5477165) / [QSearch 2026 統計](https://www.qsearch.cc/blog/2026/03/threads-stats-2026-taiwan/)

### 台海危機與兩岸關係發展 EVOLVE — 不開火的壓力：海警船數字怎麼變（7 月 244 艘創新高）

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/台海危機與兩岸關係發展.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-18 by 哲宇（session news-radar，來源 reports/probe/2026-09-18.md）；2026-09-21 semiont-heartbeat 巡邏第二十一篇後併入查核結果
- **Angle-expires**: evergreen（2026-10-11 news-lens 補填：海警船數字逐月更新，寫的時候取最新月份；川習會那一節仍等哲宇裁定 framing）
- **Notes**:
  - 海巡署統計 7 月 244 艘中國公務船進入台灣周邊水域創新高；8 月前 21 天 152 艘、約六成是海警；AEI-ISW 9/15 週報持續追蹤
  - 站上無「灰色地帶」或「海警」條目；補一節，數字回海巡署原始資料，敏感度中（紀實不評論）
  - **2026-09-21 巡邏查核**（`reports/research/2026-09/台海危機與兩岸關係發展.md`）：40 原子 ❌ 6 ⚠️ 8，止血已 commit `5aa11ee92`。錯集中在李登輝訪美一節：演講題目寫成「台灣的民主化經驗」（實為「民之所欲，長在我心」）、「台灣是一個擁有獨立主權的國家」這句附英文對照的引語在總統府全文裡不存在、一江山陷落（1955-01）被寫成催生 1954-12 已簽的條約。七十年的軍事數字（一江山、八二三、飛彈危機）大多對。腳註 9 條只掛 4 條，止血後 11 條掛 9 條；天下張榮豐與蘇起那本書仍是孤兒。走 EVOLVE 時：補海警船一節之外，把李登輝那節按總統府全文重寫，並決定孤兒腳註去留；政治史題 A 級，Stage 3 跑 FACTCHECK Full、哲宇 review 脊椎
- **Reference**: [AEI-ISW 9/15](https://www.aei.org/commentary/china-taiwan-update-september-15-2026/) / [AEI-ISW 9/4](https://www.aei.org/commentary/china-taiwan-update-september-4-2026/)

### 馬英九 FACTCHECK Full — 兩條媒體腳註撐不起正文，且已逐字翻進 12 語

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/馬英九.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-09-14 by twmd-maintainer-am（issue #1729）；2026-09-15 by twmd-maintainer-am 覆驗後登記進 INBOX
- **Notes**:
  - **2026-09-18 semiont-heartbeat 已跑完 FACTCHECK Full**（audit 表在 `reports/research/2026-05/馬英九.md` §2026-09-18）：30 條非維基腳註 claim 對不上 12 條（40%），72 原子 ❌ 17。全部可撤回／可更正的都在 `8cc6a667e1` 一個 heal commit 改掉（含在世人物被寫成「辭世」、偽造引語，這兩條連 11 語譯本同步修）。**剩下的才是這條 entry 現在的工作**：Phase 4 hard gate ❌ 23.6% > 10%，§從 80 秒到 16 秒（卸任後節）與太陽花節要退回 REWRITE Stage 2 局部重寫，不是再修補；政治人物條目，重寫的脊椎判斷留給 Write session 帶哲宇 review。譯本會因 zh 雜湊變更被標 stale 重譯（等 #68 合併後）。
  - **已覆驗兩條，結論與開票時略有出入**（2026-09-15 重跑，不是照抄 issue 內文）：
    - `[^31]` 自由亞洲電台：**確認錯得最重**。該報導寫的是 2018-12-20 出版的回憶錄自序，不是東吳大學演講；文中唯一與「罪人」有關的原話是「那些讓台灣停滯不前的罪人啊」，母稿引號內那句「有些自以為愛台灣是害死台灣⋯⋯他們是台灣的罪人」不在裡面。場合錯置＋偽造直接引語同時命中，且對象是在世政治人物。
    - `[^3]` 中央社：**issue 說「全文沒有錢復」這句話是錯的**。錢復出現在該篇，但講的是他當時任駐美代表、回國開會時力勸蔣經國解嚴——跟「推薦馬英九進總統府」無關。「1981」與「推薦」確實沒有。所以這條的病不是「來源沒提到這個人」，是**同名不同事的張冠李戴**，比單純查無此人更難用關鍵字掃出來。
  - **建議處置**（照 MAINTAINER §Step 3.4 降階處理）：`[^31]` 去引號改敘述並改述回憶錄自序，或另尋東吳演講的原始報導；`[^3]` 拿掉「1981 年由錢復推薦」這兩個具體細節，保留可查證的「曾任蔣經國英文秘書／翻譯解嚴宣告」。
  - **抽樣是 2/2 不是 2/43**：43 條腳註多數為維基，這兩條是抽到的媒體來源。真實錯誤率未知，需對全部非維基腳註跑 FACTCHECK Full。
  - **擴散面**：12 語譯本逐字照搬，母稿改完要讓 babel 重譯（改 zh 會更新 sourceContentHash，stale 偵測會自己接上，但在那之前錯的引語在 12 語都還在線上）。
  - **為什麼維護班不自己改**：政治人物條目的實質內容修改同時命中 §自主權邊界（政治立場）與「改 zh SSOT 走 REWRITE」兩條邊界；`[^31]` 要決定的是「去引號」還是「換來源」，屬呈現方式判斷。維護班只做覆驗與落檔。
- **Reference**: [Issue #1729](https://github.com/frank890417/taiwan-md/issues/1729)

### 生態多樣性 EVOLVE — 三月薄文補遊蕩犬貓威脅，接住讀者 issue #1678

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path**: knowledge/Nature/生態多樣性.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-06 by 讀者蕭宇哲 via issue #1678（from-feedback）／maintainer-am 分流
- **Notes**:
  - 一句話核心張力：讀者說這篇沒寫遊蕩犬貓的威脅，而站上其實寫得很完整——寫在 `台灣石虎保育.md` §三犬殺，引的還是讀者附的同一個窩窩來源。缺的不是知識，是這篇三月概覽沒有任何一條路通到那裡
  - 本輪 maintainer 已做的部分（commit 見下）：石虎段補一條內文連結指向 `台灣石虎保育`，補上整篇缺席的 `## 延伸閱讀`（七條深度條目）。**正文站內連結 0 → 1**
  - 本輪**沒做**的部分，因為它是 zh SSOT 實質內容改動，屬 REWRITE 不屬 maintainer heal：外來種段目前只有小花蔓澤蘭／福壽螺／紅火蟻這類植物與無脊椎，**沒有遊蕩犬貓**，而遊蕩犬貓是台灣當前最被討論的威脅之一；石虎段把路殺全歸因於棲地破碎化，漏掉疾病這條因果
  - **研究已做完，接手的人不用從零開始**（跨源已驗，per REFLEXES #16）：
    - 陳貞志（屏科大野生動物保育研究所）2015–2016 研究：路殺石虎 13 隻中 11 隻驗出犬小病毒；另一組數字為 17 隻路殺個體 82.4% 陽性，含 CPV-2A/2B/2C 與貓小病毒四型，基因序列與家犬家貓身上的一致
    - **關鍵因果**：「感染小病毒的石虎，路殺機會高於未感染個體的 25 倍」——這句直接翻修本篇現有那段「路殺顯示棲地破碎化」的單一歸因
    - 收容所遊蕩動物約 90% 小病毒篩檢陽性，是保毒來源
    - 犬殺已記錄於石虎、穿山甲、山羌；壽山山羌族群銳減九成
    - 來源：[窩窩石虎專題](https://wuo-wuo.com/topics/widlife/taiwan-leopard-cat/903-zeczec-3182)（讀者提供）、[環境資訊中心 node/211400](https://e-info.org.tw/node/211400)（25 倍數字）、[報導者〈野外棲地誰的家〉](https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife)、[公視新聞 640284](https://news.pts.org.tw/article/640284)
  - 順帶要處理的既有債：全篇 0 腳註、2091 字（depth 門檻 4500）、description 28 字、prose-health score 9（塑膠句 1 + 對位句型 2），frontmatter 掛著 `lastHumanReview: true` 卻是三月零腳註薄文
  - 這篇不在 `reports/internal-links-top50-2026-09-05.md` 補鏈工單裡（該工單依 GA4 流量取前 50，本篇在切線以下），但讀者實際絆倒的位置就在這裡
- **Reference**: [Issue #1678](https://github.com/frank890417/taiwan-md/issues/1678)、knowledge/Nature/台灣石虎保育.md、[OBSERVER-QUEUE.md §39](OBSERVER-QUEUE.md)

### 居住正義 EVOLVE — 覆蓋 3/18 百科式舊文〈社會住宅與居住正義〉，十語譯本轉址

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/居住正義.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-05 by 哲宇 2026-09-05 fortnight-review 拍板（session 2026-09-05-154128-fortnight-review）
- **Notes**:
  - 一句話核心張力：社會住宅政策十年，官方一直用「蓋了多少戶」的供給數字交代成果，但真正決定一個租屋家庭能不能穩定住下來的，是資格分級、地方執行落差與空屋活化——舊篇〈社會住宅與居住正義〉（2026-03-18）用 11 個百科式 H2 羅列政策名詞，把這條治理張力藏在條列句底下；新篇〈居住正義〉（2026-08-25）已經用「住房是公共基礎設施」的框架把它寫出來，且 frontmatter 已有完整 `rationale` block。這個 EVOLVE 要做的是把舊篇裡可查證的獨有事實吸收進新篇，讓舊篇除役，不是兩篇並存讓讀者自己猜要讀哪篇
  - 三篇並存現況釐清：〈社會住宅與居住正義〉(03-18／303 行／5 腳註／11 個百科式 H2／10 語譯本：ar/en/es/fr/hi/ja/ko/pt/ru/vi) 是本次 EVOLVE 的吸收對象；〈國宅與居住正義〉(06-06／379 行／27 腳註／明確論點「公共補貼變早買者私人資產」) **獨立保留、不進 EVOLVE 範圍**——它論的是國宅補貼回收機制，跟居住正義談的社宅供給／可及性是不同子題，兩篇互設延伸閱讀即可；〈居住正義〉(08-25／143 行／敘事密度高) 是這次 EVOLVE 的底本
  - 執行步驟：
    1. 以〈居住正義〉為底，逐條核對〈社會住宅與居住正義〉5 條腳註，只把可查證、非重複、真的補強敘事的事實（政策沿革時間點、「8 年 20 萬戶」原始政策數字等）合入
    2. 刪除 `knowledge/Society/社會住宅與居住正義.md` 與其十語譯本（檔名 `social-housing-and-housing-justice.md`，語言：ar/en/es/fr/hi/ja/ko/pt/ru/vi），`_translations.json`／`_translation-status.json` 同步移除殘留條目
    3. 轉址走 `astro.config.mjs` redirects map（依 2026-08-27 早餐整併先例 `5fb0959d0`，內容併篇轉址走這裡，不是 `config/redirects-manual.txt`）：zh 與十語舊 slug → 新 slug。**〈居住正義〉目前尚無任何語言譯本**，十語轉址目標須先落到新篇 zh 版或該語 Society Hub（同早餐整併對 id/ru/vi 的處理——當時目標語言版本不存在就先轉 zh canonical），等 babel 補上新篇對應語言版本後再收斂成語言對語言
    4. 〈國宅與居住正義〉與〈居住正義〉互設延伸閱讀（雙向，Stage 5 反向連結一致性——2026-07-18 記過的病：翻案後 sibling 的反向連結描述停在舊敘事）
    5. 跑 check-url-contract 確認 build 三面（hreflang／canonical／sitemap）dead=0
  - 這是一個 REWRITE session 的工作量（吸收事實＋刪檔＋十語轉址＋互設延伸閱讀），本條只登記不執行
  - **2026-10-02 巡邏補充**：舊篇已跑完 FACTCHECK（`reports/research/2026-10/社會住宅與居住正義.md`，30 原子 9 錯，已止血 `5efc41d39`）。執行步驟 1「逐條核對腳註、只合入可查證的獨有事實」可直接用該檔 §併篇材料 的十條（附已開頁 URL）與 §不要併的 清單；三個案例原文全錯，不可直接搬
- **Reference**: [OBSERVER-QUEUE.md #40](OBSERVER-QUEUE.md)、2026-08-27 早餐整併先例 commit `5fb0959d0`

### 陳士駿 EVOLVE — 接住 #1630 來源升級與 subcategory 正典化，第五路徑首例

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/陳士駿.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-05 by 哲宇 2026-09-05 fortnight-review 拍板（session 2026-09-05-154128-fortnight-review）
- **Notes**:
  - 一句話核心張力：投稿者把來源從維基／百度換成 NBC、Computer History Museum 口述歷史、Sequoia podcast、PR Newswire，方向對，但腳註 `[^10]` 一度把本篇自己的英文譯本包裝成獨立來源，跟現行版把維基主張洗成獨立來源是同一種手法，好角度跟舊毛病長在同一份投稿裡
  - 走 [MAINTAINER-PIPELINE §Step 3.7 第五路徑](../pipelines/MAINTAINER-PIPELINE.md)：不整篇覆寫，保留現行 spine，把來源升級與 subcategory 正典化（科技與創業 → 科技與企業）萃取成補充段落接回
  - Co-authored-by idlccp1984
  - 對位句型上限 3（現行 4,891 字長文，EDITORIAL 上限 3 處；投稿者已從 22 處修到 15 處，接回時要壓到 3 處內）
  - 逐條核對現行 23 條腳註跟 PR 版腳註的差異，只收真的升級的來源，不整批替換
- **Reference**: [PR #1630](https://github.com/frank890417/taiwan-md/pull/1630)、[OBSERVER-QUEUE.md §33](OBSERVER-QUEUE.md)

### 台灣高鐵 EVOLVE — 逐條核對 #1483 十二個 H2 裡真正新增的事實

- **Type**: `EVOLVE`
- **Category**: Lifestyle
- **Path**: knowledge/Lifestyle/台灣高鐵.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-05 by 哲宇 2026-09-05 fortnight-review 拍板（session 2026-09-05-154128-fortnight-review）
- **Notes**:
  - 一句話核心張力：PR #1483 把 H2 從 6 條拆成 12 條、結構確實更細，拆細的代價是 `lastHumanReview: true`、`researchReport`、兩則已發布孢子的 `sporeLinks` 隨腳註從 23 條砍到 16 條一起消失
  - 走 [MAINTAINER-PIPELINE §Step 3.7 第五路徑](../pipelines/MAINTAINER-PIPELINE.md)：逐條對照現行 23 條腳註跟 PR 版 12 個 H2，只收真正新增且可查證的事實
  - **還原**查證 spine：08-22 合併已把現行文覆寫成 `lastHumanReview: false`、腳註 23→16、`researchReport` 消失（`sporeLinks` 尚在）。以 `git show dd39065b2:knowledge/Lifestyle/台灣高鐵.md` 為底，把 `lastHumanReview: true`、`researchReport: reports/research/2026-04/台灣高鐵.md`、23 條腳註還原後再接住 PR 版真正新增的事實
  - Co-authored-by idlccp1984
- **Reference**: [PR #1483](https://github.com/frank890417/taiwan-md/pull/1483)、[OBSERVER-QUEUE.md §33](OBSERVER-QUEUE.md)

### /exams/ 學測專題 feature — merge #1453 後補站台區段缺件，策展參照換掉百度百科

- **Type**: `NEW`（實質是站台 feature，非 knowledge 文章；ARTICLE-INBOX schema 無對應 `feature` type，取最接近者標注於此）
- **Category**: Society（暫列，此條實為獨立站台區段，非分類文章）
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-09-05 by 哲宇 2026-09-05 fortnight-review 拍板 B（session 2026-09-05-154128-fortnight-review）
- **Notes**:
  - 一句話核心張力：投稿者已經補完死碼問題（`src/pages/exams.astro` 補進來，模板不再是孤兒），技術面已經不卡；卡的是骨架背後七張人物卡目前只有維基與百度百科撐著，開站要先把地基換成台灣自己的一手來源
  - merge PR #1453 後要做：十二語 `src/pages/{lang}/exams.astro`（現況只有中文讀得到，因為 `getLangFromUrl` 靠網址前綴）、UI 字串補齊、URL 契約修正（模板註解寫 `/exams/gsat/` 但實際建出 `/exams/`）、策展骨架參照來源換成大考中心／教育部／報導者等一手來源、七張人物卡各補一則第三方報導連結（PR #1453 留言已列缺口）
  - **站內入口（2026-09-13 maintainer-am 補登，原清單漏了這件）**：`src/components/Header.astro` 導覽列目前八項（about／explore／map／data／soundscape／resources／semiont／contribute）沒有 exams，全 repo 指向 `/exams` 的連結只有它自己的模板。頁面自 2026-09-10 02:52 起已部署且在 sitemap 裡，但**讀者要先知道網址才進得去**。沒有入口的區段在讀者那端跟沒開站幾乎沒有差別，所以這件事屬於「開站」本身，不是開完之後的加分項。放哪個位置／叫什麼名字／十三語 UI 字串，照 §自主權邊界屬資訊架構與品牌面，由本 feature session 連同上面幾項一起帶給哲宇定，不各自分開問
  - 由獨立 feature session 做，不進一般文章 REWRITE-PIPELINE 產線
- **Reference**: [PR #1453](https://github.com/frank890417/taiwan-md/pull/1453)、[OBSERVER-QUEUE.md §36](OBSERVER-QUEUE.md)、[Discussion #1704](https://github.com/frank890417/taiwan-md/discussions/1704)（投稿者 idlccp1984 問「為什麼沒發佈」，真正的答案是沒有入口）

### 台灣豆漿與早餐店 EVOLVE — 跟《台灣早餐文化》併軌，決定兩篇的邊界

- **Type**: `EVOLVE`
- **Category**: Food
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-08-20 by twmd-maintainer-am（[Issue #1389](https://github.com/frank890417/taiwan-md/issues/1389) 落檔）
- **Notes**:
  - issue 原文只有一句「此文章要和 台灣早餐文化.md 一起整理」，由維護者 frank890417 於 2026-08-15 開立
  - 真正要決的是**兩篇的分工**，不是單純合併：`Food/台灣豆漿與早餐店.md` 與 `Food/台灣早餐文化.md` 目前各自成篇，豆漿在早餐文化裡本來就是一個段落，硬合會讓早餐文化那篇失焦，各留又會有一大塊重複敘事
  - 建議切法：早餐文化談「一頓早餐怎麼變成一個產業與一種作息」，豆漿獨立篇談「一種植物蛋白如何在台灣長成連鎖店型態」（永和豆漿的來歷、24 小時店的勞動節律、中式早餐店與美而美系統的分流），兩篇互設延伸閱讀
  - 走 REWRITE-PIPELINE 時要先跑 Stage 5 反向連結一致性——這正是 2026-07-18 記過的那個病（翻案後 sibling 的反向連結描述會停在舊敘事）
- **Reference**: Issue #1389、`knowledge/Food/台灣豆漿與早餐店.md`、`knowledge/Food/台灣早餐文化.md`

### 台灣吉祥物 EVOLVE — 補回被 PR #1391 換血版本丟掉的四段既有內容

- **Type**: `EVOLVE`
- **Category**: Lifestyle
- **Path**: knowledge/Lifestyle/吉祥物.md
- **Priority**: `P1`（讀者可見的內容倒退：既有站上內容在 merge 後消失）
- **Status**: `pending`
- **Requested**: 2026-08-18 by twmd-maintainer-manual（哲宇 in-session 完整審核 71 PR）
- **Notes**:
  - idlccp1984 的 [PR #1391](https://github.com/frank890417/taiwan-md/pull/1391) 把本文從 2,441 字換成 5,781 字、H2 2→15、把舊版 4 個 UGC 來源全換成官方／媒體來源——整體是升級，依 merge-first 收下（curation incubating）。
  - 但新版**丟了舊版四個主題**，需要補回（舊文在 git：`git show 350dac604:knowledge/Lifestyle/吉祥物.md`）：(1) 1990 職棒元年四隊吉祥物（兄弟象／三商虎／統一獅／味全龍）(2) 黑熊吉祥物氾濫與 PK 戰（高高熊 vs 高雄熊、威熊、寧夏熊）(3) 西門紅樓「紅福」整段（含台北稻荷神社起源考據）(4) 國立臺灣文學館「阿龍」抄襲事件、台南「虱目魚小子」登上 Last Week Tonight、澎湖醜萌吉祥物群
  - 補回時要用新版的腳註品質標準（不回收舊版 Facebook／Threads 來源），Last Week Tonight 那條要重新找一手來源
  - 敏感度低；陷阱：新舊兩版敘事口吻不同，接回時要順稿不能只貼
- **Reference**: PR #1391、`reports/maintainer/2026-08-18-pr-triage/batch-B.json`（update_delta 欄）、舊版 `350dac604:knowledge/Lifestyle/吉祥物.md`

### 中央政府總預算 EVOLVE — 補十年縱深、資料圖表與雙方具名的刪減理由

- **Type**: `EVOLVE`
- **Category**: Politics
- **Path**: knowledge/Politics/中央政府總預算.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-20 by twmd-maintainer-manual（拆自 2026-08-17 budget-page session 的 NEW 條目「中央政府總預算十年」；貢獻者 tboydar 以 PR #1877 交了 114／115 兩個年度的骨架，已 merge 並歸檔 DONE-LOG）
- **Notes**:
  - 原條目未兌現：105–113 年度逐年數字（`src/data/ly-budget.json` 有十一年度資料與逐筆來源；投稿者查證時主計總處 dgbas 頁 TLS 失敗，可改用 ey.gov.tw 的總預算案／總決算 PDF）；府會同黨九年刪減比例窄帶 1.0–1.25% 對照 114 年度 6.6%；tw-line／tw-stack／tw-bars 模組（Politics 分類零模組是 LONGINGS 點名的缺口）；卓榮泰不副署財劃法（2025-12-15）一手連結
  - 已由 2026-10-20 maintainer heal 補上：114 年度決算政事別九類（原稿國防與教科文對調、退休撫卹與補助及其他錯置、債務誤抄成歲入規費）、翁曉玲刪減理由、媒宣費三讀全刪結局、連回 /budget
  - 政治題：雙方具名並排、評價詞歸屬說話者、不裁決；115 年度歲入三讀數字（中央社：增列 6,019 億）很反常，引用前先查清楚口徑
- **Reference**: [reports/design-ly-budget-page-2026-08-17.md](../../reports/design-ly-budget-page-2026-08-17.md) §四 方案 D；reports/research/2026-08/ly-budget-research-{A,B,C,D}.md

### 英文語料門面句批次 EVOLVE — 排到位卻零點擊，SC 三源指向 babel 沒過 Stage 2.5 第二道

- **Type**: `EVOLVE`（批次，非單篇）
- **Category**: 跨類（People / Economy 為主）
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-08-15 by `/twmd-finale` 第三棒資料掃描（**非完整 Mode-1 EVOLVE**，見下方限制）
- **Notes**:
  - **訊號**：SC 7d（2026-08-07→08-13）opportunities 清單裡，前十條有九條是**英文 query、排名在第一頁、點擊數 0**。`c. c. wei` pos 5.73／imp 261／clicks 0；`asus origin country` pos 9.98／imp 154／clicks 0；`brigitte lin` pos 10.67／imp 448／clicks 0；`chen chih-chung` pos 4.14／imp 139／clicks 0；`blue uas cleared list 台灣廠商 2026` pos 5.03／imp 152／clicks 0
  - **已排除的解釋**：英文頁全部存在（`en/People/cc-wei.md`、`en/People/brigitte-lin-legendary-actress.md`、`en/People/chen-chih-chung.md`、`en/Economy/asus-computer.md`），也不是排名問題（多條在 pos 4-6）。**排到位、被看見、被拒絕**
  - **兩種失敗形態**：(1) **履歷式標題**——`cc-wei` 的 description 是「Born in 1953. B.S. and M.S. in Electronics Engineering...; Ph.D. ...; Career path: Texas Instruments → STM...」，分號與箭頭串起的學經歷，沒有一個鉤子 (2) **意圖錯配**——查 `asus origin country` 的人要一個事實（華碩是哪國公司），`asus-computer` 的 description 承諾的是「The inspiring story of a small motherboard maker」，既是塑膠句也答非所問
  - **根因在產線結構**：`門面句 scope` 是 [REWRITE-STAGE-2D](../pipelines/archive/rewrite-v9.9-2026-09-19/REWRITE-STAGE-2D-SOURCE-FIDELITY.md)（v9，已歸檔） 第二道，只跑在中文新稿；babel 翻譯產出的英文語料**從來沒過這道閘門**，title/description 是直譯或另行生成，沒有人問過「英文使用者搜這個詞時想要什麼」
  - **建議做法**：先拿 SC opportunities 全表（不只前十）撈出所有 `clicks=0 且 position<11 且 impressions>50` 的英文 query，對應回英文檔，批次重寫 title/description。這是**門面句層的批次 EVOLVE，不動正文**，成本低、可量測（下一週期同批 query 的 CTR 就是驗收）
  - **可能連帶**：若成立，babel pipeline 該補一道英文門面句 gate，讓翻譯不只是語言正確、也是入口正確
- **限制（誠實標註）**：本條由 `/twmd-finale` 第三棒的資料掃描產生，**沒有跑完整 `/twmd-evolve` Mode-1 流程**（未重跑 BECOME full 14 題 self-test、未做 GA×SC×CF 三源交叉、未查 GA4 站內行為）。訊號本身是 SC 單源＋語料檔案交叉驗證，強度足以立案，但升 P0 執行前建議補完三源
- **Reference**: `public/api/dashboard-analytics.json` §searchConsole7d.opportunities（lastUpdated 2026-08-15T08:17）

### 支語誤判學 EVOLVE — 補其餘五型誤判、收編生命週期與反向流動

- **Type**: `EVOLVE`
- **Category**: Culture
- **Path**: knowledge/Culture/支語誤判學.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-10-20 by twmd-maintainer-manual（拆自 2026-08-04 哲宇拍板的 NEW 條目；貢獻者 tboydar 以 PR #1874 交了「官方資料自身不穩定」這一軸，已 merge 並歸檔 DONE-LOG）
- **Notes**:
  - 現稿只寫官方層（《重編國語辭典》「土豆」三釋義、《簡編本》兩岸對照表），原條目的六型誤判一型都還沒展開：(1) 日源詞被誤判（佛系／打call／課金→氪金）(2) 中國方言詞被當普通話原生（貓膩／老鐵／搭子）(3) 港澳詞被誤認（電單車／士多啤梨）(4) 台灣本有詞被誤扣（素質／估計／窩心）(5) 起源多方各執一詞（尊嘟假嘟／天花板）(6) 傳聞型查無實據（第一時間／給我+VP）
  - 收編生命週期（接地氣／躺平／碰瓷）與反向流動（王世堅金句迴流／「甲甲」進百度百科）兩段也未寫
  - 語氣鐵律照舊：站查證與保存不站出征（MANIFESTO §13），接住「糾察」與「反思糾察」兩邊
  - 0 張靜態圖（warn），本輪一起補
- **Reference**: [reports/terminology-zhiyu-deep-research-2026-08-04.md](../../reports/terminology-zhiyu-deep-research-2026-08-04.md) §3（六型誤判全清單＋證據 URL）
- **Pre-research**: reports/research/2026-08/zhiyu-terminology-fleet-2026-08-04.json

### 張懸與安溥 EVOLVE — Google 長尾流量王，但現行版本仍有三道健康硬傷

- **Type**: `EVOLVE`（🔴 Rewrite + 媒體編織；不是只改 metadata）
- **Category**: Music
- **Path**: knowledge/Music/張懸與安溥.md
- **Priority**: `P0`（2026-09-18 news-radar 升級：GA 7d 325 views 全站第一，流量王仍帶三道健康硬傷）
- **Status**: `pending`
- **2026-10-11 news-lens W41 補**：SC「張懸」781 → 5,564（+612%）、「焦安溥」244 → 1,094，「張懸為什麼改名」136 次曝光 CTR 14.7%，另有「已故的張懸」131 次曝光（查無任何過世報導，搜尋者自己的誤解或 AI 摘要誤導，正文開頭要讓人一眼看出她還在唱）；GA `/music/張懸與安溥/` 75 → 219。雙源，P0 理由不變
- **Requested**: 2026-07-30 by twmd-evolve (session 2026-07-30-121650-manual finale)
- **Notes**:
  - **雙源 pointer**：① GA4 28d `/music/張懸與安溥/` **649 views／552 users／平均 session 302 秒／bounce 24.3%**，其中 Google 546 views（84.1%），是長尾搜尋資產，不是社群一次性爆量；② SC 28d 核心 query「張懸」4,551 impressions／CTR 2.07%／pos 7.92、「焦安溥」1,992／5.92%／5.66、「安溥」2,248／2.98%／9.61，三詞合計 **8,791 impressions**。資料抓取時間 2026-07-30。
  - **病灶（現場量測）**：`article-health.py --profile=rewrite-stage-4` 為 **3 hard / 4 warn**——正文 4,059 CJK chars，距 4,500 depth gate 尚缺 441；0 hero、0 inline、0 iframe，Music 題材完全沒有媒體編織；multiline `tags` 被 frontmatter-format gate 判為非 canonical YAML array。`lastVerified: 2026-04-13`，已超過三個月。
  - **為什麼這篇 vs 其他**：本週 GA 榜首〈台灣鎢供應鏈〉3,781 views 很大，但 2,805（74.2%）直接來自 Threads，命中 EVOLVE 假流量降權規則；〈數位荒原〉與〈黃山料〉沒有同等強的「搜尋需求 × hard gate」交集。〈張懸與安溥〉則有 84% Google 流量、SC 大量曝光與三道內容硬傷同時成立，每補一段正文或一件官方影音都直接服務持續存在的搜尋讀者。
  - **進化分數**：約 **75/100**（流量 80、CTR gap 70、品質缺陷 75、年齡 90、來源品質 95、圖譜 70、社群 30），通過 ≥60 gate。
  - **執行方向**：先跑 REWRITE Evolution 全流程；補足名字轉換後的近年創作／演出脈絡與 2026 freshness，並做官方頻道深掃，至少補 hero + scene-mid + 官方影片。保留現有多視角 tension，不把政治立場寫成獵巫。
- **Reference**: reports/evolve-2026-07-30.md

### 台灣山岳與登山文化 EVOLVE — 日治山域調查這一整層太薄（讀者 #1204 指出）

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path**: knowledge/Nature/台灣山岳與登山文化.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-03 by 讀者 Allen Tsai via Issue #1204（2026-07-25 落成 inbox 條目）
- **Notes**:
  - 讀者原話：「台灣的登山運動有很大一部分是承接自日治時期的山域調查和登山文化，在本文中也應對該時期多所著墨」。認同——現況只有森丑之助一個人撐起整個日治段，開場雖然用他當抓手（好），但「承接」這件事本身沒被寫出來
  - 該進來的線：鹿野忠雄（高山動物地理與冰河地形研究）、沼井鐵太郎（臺灣山岳會創始人，「臺灣アルプス」命名者）、佐佐木舜一（植物調查）、山岳雜誌《臺灣山岳》、以及戰後百岳選定者（林文安、邢天正等）其實都是日治登山文化的養成者——這條「承接」的因果鏈是本篇目前最大的結構缺口
  - **同 issue 另一半已 ship**：泰雅語正寫法 B'bu' Hagay 更正（zh + 五語，commit `6d3808267`）
  - 順帶：本篇 0 圖（media-richness warn）、篇幅 2,722 字未達 4,500 depth 門檻，EVOLVE 時一併補
- **Reference**: GitHub Issue #1204

### 張又升（張寶成）NEW — 同一個人用兩個署名寫了台灣加密藝術評論這十年（讀者 #1252 補材料）

- **Type**: `NEW`
- **Category**: People
- **Path**: knowledge/People/張又升.md（建議；標題定案時再確認主署名）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-25 by 讀者 javaing via Issue #1252（哲宇 in-session directive 深度調查）
- **Notes**:
  - **這篇的抓手就是那個雙署名本身**：站上目前零條目，只在 [王福瑞](/people/王福瑞) 腳註 `[^11]` 以「張又升」被引用一次。查證確認 **張又升與張寶成是同一人**：ARTouch 兩個作者頁的簡介尾段逐字相同（「曾為音樂廠牌『旃陀羅唱片』（Kandala Records）負責人，與黃大旺共同發行的專輯『民國百年』，獲奧地利林茲電子藝術大獎『數位音樂與聲音藝術類』榮譽賞。同時為國立政治大學政治學博士，專長為歷史理論。」），且「張寶成專欄」的網址 slug 是 `yszhang-column`（又升 You-Sheng 的縮寫）
  - **署名分工是可寫的內容**：聲音藝術／表演藝術評論與國藝會補助案用「張又升」，加密藝術／區塊鏈評論與 Volume DAO 身分用「張寶成」。一個人在兩個場景各長一個名字，本身就是台灣藝評生態的切片
  - **必驗**：⚠️ 中文維基「張寶成」條目是**另一個人**（1959 年生的中國人權運動者），寫作時務必不要混入——這是本次調查抓到的名稱碰撞陷阱
  - 必驗：政大政治學博士（研究領域歷史理論／政治思想／社會科學哲學）、旃陀羅唱片 2010 起、民國百年與黃大旺 2012 林茲榮譽賞、Volume DAO 共同發起人、《機器會夢見 NFT 嗎？》策劃
  - 連結密度：王福瑞 / 數位荒原 / 王新仁 / FAB DAO與百岳計畫 / 台灣新媒體藝術 / 當代藝術（6+）
  - 敏感度：在世人物，立體群像預設；他自己的評論文字大量公開，引語一律回原文逐字
- **Reference**: 讀者提供的兩份國藝會文集（本次已逐字查證）— 〈絕命藝師：那一年我們一起生產、收藏與交易的 NFTs（非同質化代幣）〉現象書寫-視覺藝評專案 2021 年專案 30 萬元 https://archive.ncafroc.org.tw/result?id=d6202f928e134ec686613e75d49a9ef6 ／〈絕命藝師第二季：那一年我們一起打造的 NFTs（非同質化代幣）社群〉2022 年專案 26 萬元 https://archive.ncafroc.org.tw/result?id=5064dab6388f42f6828669365933592b ；ARTouch 張寶成專欄 https://artouch.com/category/artouch-column/yszhang-column ；表演藝術評論台人物頁 https://pareviews.ncafroc.org.tw/characters/a258e50b-8649-4906-8b30-84717b18e8ab

### 台灣建築 EVOLVE — 總覽 hub 只有 136 行 0 腳註，四份研究報告已備好當素材

- **Type**: `EVOLVE`
- **Category**: Art
- **Path**: knowledge/Art/台灣建築.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-07-18 by 哲宇 /goal + branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼這篇 vs 其他**：它是整個建築 theme 的 hub（本批全部候選都會回連它），現況 136 行 / 0 腳註 / 2026-03-28 後未再驗證，是早期單薄文的典型；且四份 branch 研究報告（A-D）已就位，Stage 1 素材現成，ROI 全批最高
  - 連結密度：騎樓 / 鐵皮屋 / 眷村 / 廟宇文化 / 台北101 / 大稻埕 / 各縣市文 全可互連（5+ 篇）
  - 敘事弧建議：「誰有權定義這座島的樣子」四百年接力（見 master report §跨部觀察 1）
- **Pre-research**: reports/research/2026-07/台灣建築-comprehensive.md + A/B/C/D 四份子報告

### 台灣古蹟保存運動史 NEW — 從林安泰古厝拆遷到樂生與老屋新生

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼這篇 vs 其他**：A、D 兩個互不知情的 research agent 獨立收斂到同一題（雙 agent 收斂 = 最硬的缺口訊號）。林安泰古厝（1978，李重耀編碼保存法）→ 文資法（1982）→ 樂生療養院 → 老屋新生，四十餘年敘事完整、有人物有制度有衝突
  - 連結密度：台灣建築 / 社會住宅與居住正義 / 台灣眷村歷史 / 廟宇文化（4+ 篇）
  - 敏感度：樂生案兼具居住正義與保存的價值衝突，紀實而不煽情（REFLEXES #28）
- **Pre-research**: reports/research/2026-07/台灣建築-A-歷史軸.md §2.2 + 台灣建築-D-常民與保存.md §四

### 台灣戰後現代主義建築群像 NEW — 王大閎、陳其寬、修澤蘭、漢寶德、王秋華合一篇

- **Type**: `NEW`
- **Category**: Art
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼群像不是五篇**：B 報告逐位誠實評估，五位都過不了 People 獨立成篇門檻（\_PEOPLE-ROADMAP 200 人計畫建築師零命中）→ 群像文；「宮殿式（楊卓成）vs 現代主義」路線之爭當脊椎
  - 修澤蘭是最接近門檻的一位（近年專書＋特展＋女性建築師敘事）——是否走「真實重要性」例外路徑獨立成篇，留哲宇裁決
  - ⚠️ 路思義教堂歸屬爭議已在 台中市.md 完整處理，群像文只連結不重寫
  - 連結密度：台灣建築 / 台中市 / 圓山大飯店段 / 東海相關（3+ 篇）
- **Pre-research**: reports/research/2026-07/台灣建築-B-戰後現代主義.md

### 森山松之助與日治州廳建築 NEW — 一位建築師如何用紅磚定義台灣的官方臉孔

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼這篇 vs 其他**：總覽文只用一段帶過總統府；A 報告挖到森山 14 年 20+ 作品與台北/台中/台南州廳三部曲（三座今為監察院/台中州廳/台南文學館），足撐「主文＋深度篇」分工
  - 連結密度：台灣建築 / 台南市 / 台中市 / 日治時期相關（4+ 篇）
- **Pre-research**: reports/research/2026-07/台灣建築-A-歷史軸.md §3

### 台灣都市更新爭議 NEW — 從文林苑到危老條例

- **Type**: `NEW`
- **Category**: Society
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼這篇 vs 其他**：文林苑（2012）→ 釋字 709 → 都更條例修法 → 危老條例的政策因果鏈清晰，且 2025 修法動向仍活躍（時效性）；與社宅/國宅兩篇分工——那兩篇談居住政策，本篇談「拆與不拆」的產權與程序
  - 連結密度：社會住宅與居住正義 / 國宅與居住正義 / 鐵皮屋 / 古蹟保存運動（4+ 篇）
  - 寫作提示：都更 vs 危老 容積獎勵與程序差異表格化（D 報告建議）
- **Pre-research**: reports/research/2026-07/台灣建築-D-常民與保存.md §五

### 黃聲遠與田中央工作群 NEW — 留在宜蘭蓋沒有圍牆的建築

- **Type**: `NEW`
- **Category**: People
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼這篇 vs 其他**：國家文藝獎＋吉阪隆正賞首位外國得主＋歐洲巡展，是當代台灣建築師中敘事獨特性最強的一位；「沒有圍牆的建築」與土地關係的哲學命題適合策展式寫法
  - ⚠️ **People 門檻裁決留哲宇**：B、C 兩個 agent 對「建築師過不過 People 門檻」判斷相反（B：roadmap 零建築師 = 策展有意排除；C：黃聲遠明顯過門檻）。收 P1 但動工前過一次門檻確認
  - 連結密度：台灣建築 / 宜蘭相關 / 幾米（已提及黃聲遠）（3+ 篇）
- **Pre-research**: reports/research/2026-07/台灣建築-C-當代建築.md §一

### 廟宇建築與對場作 NEW — 兩位大木匠師在保安宮各蓋半邊廟

- **Type**: `NEW`
- **Category**: Culture
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **與既有文分工（dedup 降級理由）**：台灣傳統工藝與無形文化資產.md（29 腳註）已 cover 匠師工藝總覽 → 本篇限縮「廟宇建築本身＋對場作制度」：陳應彬 vs 郭塔保安宮拚場（三源已驗）、王益順龍山寺
  - ⚠️ 必驗事實：陳應彬/王益順/葉王/何金龍/潘麗水皆卒於 2009 人間國寶制度上路前，不可稱人間國寶（D 報告時序警示）
  - 連結密度：台灣宗教與寺廟文化 / 台灣廟會與陣頭文化 / 傳統工藝文（3+ 篇）
- **Pre-research**: reports/research/2026-07/台灣建築-D-常民與保存.md §三

### 台灣綠建築運動 NEW — 全球第二個國家級綠建築標章的島嶼

- **Type**: `NEW`
- **Category**: Technology
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-18 by branch-analysis — 台灣建築 (session 2026-07-18-111730-inbox-skill)
- **Notes**:
  - **為什麼這篇 vs 其他**：「EEWH 是全球第二個國家級綠建築標章」是少見具全球對照座標的軟實力敘事；制度史寫法，北投圖書館＋花博夢想館當血肉
  - 連結密度：台灣建築 / 永續相關 / 北投相關（3 篇）
- **Pre-research**: reports/research/2026-07/台灣建築-C-當代建築.md §三

### 陳昇 EVOLVE — SC 排名 9 逼近首頁邊緣，現況僅 6 條腳註（evolve SC 訊號）

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/陳昇.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-18 by twmd-evolve (session taiwan-sensibility)
- **Notes**:
  - **為什麼這篇 vs 其他**：SC 7d「bobby chen」144 曝光、0 點擊、排名 9.06，已在第一頁邊緣。同批次「jolin tsai」（156 曝光／排名 12.33，對應現有 knowledge/People/蔡依林.md 已折入 69 篇薄殼重建 batch）與「chou tien chen」（135 曝光／排名 12.12，但 knowledge/People/周天成.md 2026-06-29 才深度重寫、20 條腳註，低排名較可能是索引時間差，非品質問題）都比不上這條乾淨。現況 115 行、僅 6 條腳註，對一位活躍近 40 年、跨足新寶島康樂隊的音樂人偏薄，此前只在「台灣 BIM」條目的對照組提過、未獨立成案，本次補記。
  - **已知缺口**：只有 SC 訊號，沒有逐篇 GA4 pageview 交叉——`dashboard-analytics.json` 目前只存 4 個 hub 頁 top pages，沒有 per-article 明細。接手時建議先跑 `fetch-ga4.py` 補這塊再定案優先序，不要只憑 SC 單源升 P1。
  - 必驗事實：出道與新寶島康樂隊時間線、代表作年份、近況動態
- **Reference**: public/api/dashboard-analytics.json §searchConsole7d（2026-07-18T08:17 refresh）

### 吳百福（安藤百福）EVOLVE — 本週全站流量第 5，健康分數卻是同榜最低

- **Type**: `EVOLVE`（🔴 Rewrite——高流量 + 篇幅過短 + 對位句型密集，非單純 SEO 可解）
- **Category**: People
- **Path**: knowledge/People/吳百福.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-07-18 by twmd-evolve (session 2026-07-18-105326-manual finale)
- **Notes**:
  - **雙源 pointer**：① GA4 7d `.ga.topArticles7d` 本文 54 views，全站排名第 5（`public/api/dashboard-analytics.json`，2026-07-18T08:17 抓）② `dashboard-articles.json` healthScore 49，是這份 GA 流量前 15 名清單裡最低分（其餘 13 篇全部 ≥ 50，多數 60-80）。流量與品質兩源獨立指向同一結論：讀者在找這篇，但文章接不住。
  - **病灶（量測過，不是印象）**：`article-health.py` 全文僅 2,213 CJK 字（depth 門檻 4,500 的 49%，虎頭蛇尾風險）；`prose-health` 抓到 7 處「不僅是 X，更是 Y」「不只是 X，這是 Y」「並非 X，而是 Y」對位句型集中在 41 行內（§11 Tier 1 hard 級密度，命中 4 處 AI 抽象譬喻）；frontmatter 缺 `tags`（tagCount 0）與 `rationale` block；`hasReading: false`。
  - **為什麼這篇 vs 其他**：同一份 GA 流量榜前 15 名裡，「張懸與安溥」255 views／health 70、「黃山料」93 views／health 70、「無名小站」55 views／health 60 都已經是健康分數尚可的文章，改善空間有限；「台灣BIM與營建科技」47 views／health 51 已是既有 P0 pending entry（且該篇問題定性為門面 metadata，本體內容合格，行動是 SEO 優化非 rewrite）。吳百福是這份清單裡唯一「流量進前 5、健康分數卻墊底」的交集，且篇幅實測不足一半門檻，行動類型明確落在 🔴 Rewrite（非 SEO 優化能解決）。
  - **題材本身的潛力**：出身嘉義朴子、發明泡麵、跨台日兩國身分認同、專利買賣爭議、戰後入獄、重婚官司——材料密度高，現行 138 行版本明顯沒展開完，是典型「材料夠、篇幅不夠」的 EVOLVE 剖面。
- **Reference**: 本次三源掃描（GA4 topArticles7d + dashboard-articles healthScore + article-health.py 逐項診斷）交叉確認，見 memory/2026-07-18-105326-manual.md。

### viz 採用率 batch — 8 篇數字密集深度文補視覺化（v3.0 審計訊號；1 篇已完成，剩 7）

- **Type**: `EVOLVE`
- **Category**: Society / Lifestyle / Technology / Nature / Food（跨類 batch）
- **Path**: 台灣高等教育擴張與退場、台灣醫療與全民健保、公視、Computex、台灣氣候危機與淨零轉型、營養午餐、颱風、台灣鐵道史（逐篇路徑與該視覺化的段落見報告 §3.3）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-17 by twmd-evolve (session viz-evolution)
- **Notes**:
  - **為什麼這批**：v3.0 全站審計——867 篇只有 5.8% 用視覺模組，這 8 篇是「數字最密集卻零模組」的深度文，每篇已標出最該視覺化的段落與適配模組（如高教大學數量表→tw-line、颱風氣候情境表→tw-heatmap、淨零現況-目標→tw-slope）。模組工具鏈 v3.0 已備齊（19 模組＋viz-health 結構閘門）
  - 執行方式：不專門開 batch session；這 8 篇任何一篇因其他訊號進 REWRITE/EVOLVE 時，Stage 2 視覺化思考照報告 §3.3 的段落標記做，做完在本條 Dev log 劃記
  - **Dev log 2026-07-17**：~~台灣高等教育擴張與退場~~ ✅ 完成（session highered-evolve 全程 EVOLVE 時一併做，`2bd1d5e03`）——報告 §3.3 標記的「大學數量表→tw-line」如實執行，另加碼 tw-line 學生數鐘形＋tw-timeline 退場機制遲到史＋tw-stat 三帳單數字，共 4 模組。**驗證了本條的執行方式假設**（不開 batch session、搭其他訊號的順風車）真的會發生。剩 7 篇：台灣醫療與全民健保、公視、Computex、台灣氣候危機與淨零轉型、營養午餐、颱風、台灣鐵道史
  - **Dev log 2026-12-02**：~~Computex~~ ✅ 完成（session computex-rewrite 因查證觸發整篇重寫時一併做）：tw-timeline 四個轉折、tw-bars 歷年參展廠商數、tw-stat 2026 規模、tw-note 買主口徑說明，共 4 模組。剩 6 篇：台灣醫療與全民健保、公視、台灣氣候危機與淨零轉型、營養午餐、颱風、台灣鐵道史
  - 判準提醒：數值矩陣／趨勢／現況-目標才轉模組；質性對照表留表格（graph.md §九）
- **Reference**: reports/viz-module-evolution-2026-07-16.md §3.3（8 篇逐段標記）＋ §3.2（Politics 12 篇零模組，選舉內容進場時一併吃）

### 金城武 EVOLVE — SC 位置 1.33 卻只有 96 行薄殼（evolve 三源訊號）

- **Type**: `EVOLVE`
- **Category**: People
- **Path**: knowledge/People/金城武.md
- **Priority**: `P0`（2026-09-18 news-radar 升級：SC 7d 6,570 imp pos 11.3 CTR 1.0%，仍是全站第一大流量洩漏點，entry 已閒置兩個月）
- **Status**: `pending`
- **Requested**: 2026-07-16 by twmd-evolve (session recall-workflow)
- **Notes**:
  - **為什麼這篇 vs 其他**：SC 7d「金城武」1,904 曝光、排名 1.33、CTR 僅 2.84%——排名已是第一，每一分品質增益直接兌換成點擊與停留；現況 96 行 thin 對位置一的落地是聲譽風險。對照組：無名小站 2,025 曝光 CTR 0.74% 但文章 262 行尚可，病灶在 title/description（5 分鐘 SEO 快修，見下）；張懸與安溥 611 行已深，只需 freshness 重驗（lastVerified 2026-04-13）
  - 雙源 pointer：SC 7d topQueries（dashboard-analytics.json 2026-07-16T17:22）＋ 品質缺陷（96 行、lastVerified 2026-06-19）
  - 必驗事實：廣告代言時間線（長榮航空 I SEE YOU 2013）、《重慶森林》《墮落天使》年份、日台混血家世敘述口徑
  - 潛在陷阱：私生活低調是人設一部分，不八卦化；日籍身分議題不炒作
- **Reference**: public/api/dashboard-analytics.json §searchConsole7d
- **附帶快修（同訊號批）**：無名小站 title/description SEO 優化（2,025 imp / 0.74% CTR / pos 8.37，2026-07-18 複查仍在 1,974 imp / 0.71% CTR / pos 8.33，訊號穩定未修，非一次性波動）＋ 2026-07-18 `article-health.py --profile=rewrite-stage-4` 新揭露 3 處 viz-health HARD gate（L75 `tw-stat`／L116 `tw-versus`／L127 `tw-timeline` 皆缺來源標註，各補一行「來源：機構，年份」即可，來源應已在 `reports/research/2026-06/無名小站.md` 內，非新研究）。張懸與安溥已於 2026-07-30 以新鮮 GA + SC + health 三源證據升格為獨立 P1，本條不再重複掛載。

<!-- ═══ 2026-06-19 inbox distill（哲宇 directive：深度研究 + 查看現況 + 整理）═══ -->
<!-- 移除 16 幽靈/重複條目（詳見 session memory 2026-06-19-123909-inbox-distill）；NML batch 14 條全降 P3（哲宇 nod）-->

<!-- ═══ 2026-07-16 inbox distill 第二輪（哲宇 directive：深度整理 + 已完成標記 + 重排）═══ -->
<!-- 移除 7 條：TASA（已 ship 6/4 深文）/ 葉廷皓（Wave 3 已 ship）/ 杜潘芳格（7/12 ship 補登 DONE-LOG）/ 笠詩社（6/20 ship 補登）/ 台灣聲景（6/26 ship #574 共創 補登）/ 台灣綜藝節目（Culture/台灣綜藝.md 已存在，死鏈已修）/ 新媒體藝術南方視角（併入台灣新媒體藝術 EVOLVE）-->
<!-- 轉型：台灣KTV文化 NEW→EVOLVE（Music 檔 3/19 早批已存在）。降級 15 / 升級 2（公投制度 P0 時效、Conference P1 COSCUP）。opendata 5 條自 §Dropped 誤置區移回 P3。done pointer 註解按 2026-04-29 α 鐵律清除 -->
<!-- 分區：進行中 → P0 → 收尾補完 → P1 → 待哲宇拍板 → P2 → P3。詳見 session memory 2026-07-16-205022-inbox-audit -->

<!-- ═══ 🔄 進行中（跨 session 接力）═══ -->

### 🎼 早期批次「歸屬密集」文章 系統性重查 batch — AI 幻覺高風險區 audit

- **觸發**：2026-06-01 `台灣影視配樂`被配樂專業讀者 peilinwu0702 公開 callout 錯誤率>30%，全篇作曲家↔作品誤植（已重寫 ship `b0c92a2d2`）。揭露「A↔B 密集對應」主題是 AI 最易張冠李戴的結構，早期批次（3/19 編修校對不嚴謹）風險最高。
- **Priority**: P1
- **Status**: in-progress（batch 進行中）
- **Type**: audit / EVOLVE batch
- **範圍**：3/19 早期批次 + 歸屬密集主題（音樂的「作曲家↔作品」、運動的「球員↔球隊／賽事」、文學的「作者↔著作」、樂團的「成員↔樂團」）優先重查；每篇對每個歸屬「查 attribution 不只查 fact」(RESEARCH.md §張冠李戴 self-apply)。
- **進度**：✅ 李宗盛（2026-06-05 loop /twmd-rewrite，1185→4588 CJK）— batch 首篇。falsification 抓大量 attribution 誤植：滾滾紅塵=羅大佑 / 愛上一個不回家的人=飛碟陳志遠 / 味道(歌)=姚謙黃國倫 / 分手快樂=姚若龍 / 花心=喜納昌吉 / 我很醜=夏宇黃韻玲 / 讓我歡喜讓我憂=CHAGE&ASKA(李只填詞) / Music Factory=羅大佑廠牌；另修滾石 1984/出生北投/有歌之年 2019。新增「那些其實不是他寫的歌」段把 audit 變讀者價值。SSOT: reports/research/2026-06/李宗盛.md。✅ 台灣嘻哈與饒舌發展（2026-06-09 /twmd-rewrite，~5k→8577 CJK / 137 搜尋 SSOT `5de488e73`）— batch 第二篇，重災區同樣成立：修 12 處 attribution 幻覺（MACHI 假成員小龜/Benz/Kid 全杜撰、國蛋《幹大事》實為頑童、春艷《豔遇》獎不存在、《大嘻哈時代2》2023 非 2022、派克特陸籍非台灣、Leo王《小丑》查無、金曲無嘻哈獎）。worked example 確認 **「樂團成員↔樂團 / 歌手↔獎項屆次」是 3/19 批最高風險維度**，下批同類優先。SSOT: reports/research/2026-06/台灣嘻哈與饒舌發展.md。✅ 蘇打綠（2026-06-09 routine /twmd-rewrite-daily，2.4k→12.8k CJK / 86 search aggregate SSOT `73443b2a4`）— batch 第三篇，「樂團成員↔樂團」+「歌手↔獎項屆次」維度完整 dogfood。Stage 1 4-agent fan-out 抓 9 處 INBOX hypothesis 幻覺 falsified（1999 成軍 → 2001-04 / 政大社團 → 報名金旋獎組起來 / 6 人 line-up → 創團 4 人 / Royal Albert Hall「亞洲首組」→ 完全 fabricated 從未演出 / 四季三部曲 → 四部曲 / 冬未了 2014 → 2015 / 太空人 2018 → 2019 / 馬來西亞首場 → 新加坡 / 北京工人體育場 → 工人體育館），另修兩處 verbatim 不精確（「我一直把他當父親」→「我曾經視為父親的人」/「我沒有一絲愧歉」→ 4000 字聲明開頭「我於理、於情都毫無虧欠」）。SSOT: reports/research/2026-06/蘇打綠.md。✅ 羅大佑（2026-06-19 /loop iteration #2，1789→~5100 CJK / 81 搜尋 SSOT `reports/research/2026-06/羅大佑.md`）— batch 第四篇「歌手↔作品歸屬」維度：釐清 鄉愁四韻=余光中詞、滄海一聲笑=黃霑(羅只唱)、皇后大道東/似是故人來 詞=林夕、明天會更好 曲羅+7人詞、滾滾紅塵 三毛=編劇、童年/光陰的故事 1981 張艾嘉首發(非1982)、你的樣子 1988(非1984)。下批候選（3/19 Music/People 歸屬密集）：伍佰 / 張惠妹 / 林俊傑 / 蕭青陽 / 五月天（樂團成員↔樂團 高風險）等。
- **下一步**：先 `grep -l "date: 2026-03-19" knowledge/**/*.md` 列早期批次 → 挑歸屬密集者（Music / Sports / People）排重查順序 → 走 REWRITE-PIPELINE Evolution。

<!-- ═══ 🔴 P0 — 時效與哲宇點名 ═══ -->

### 造山者 EVOLVE — 《造山者：世紀的賭注》半導體紀錄片

- **Type**: `EVOLVE`
- **Category**: Art
- **Path** (EVOLVE only): knowledge/Art/造山者世紀的賭注.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-06-14 by 哲宇 directive（最優先 rewrite batch）
- **Notes**:
  - 事實鐵三角：紀錄片上映年份 / 導演 / 製作方 / 受訪人物逐一查（勿與半導體產業文混淆主軸）
  - cross-link：[台灣半導體產業] / [TASA] / Technology 科技自主群
  - EVOLVE 方向：以「紀錄片作為文本」切入，補史實對照
- **Reference**: 哲宇 directive 2026-06-14

### 沈伯洋 EVOLVE — 認知作戰研究者與黑熊學院

- **Type**: `EVOLVE`
- **Category**: People
- **Path** (EVOLVE only): knowledge/People/沈伯洋.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-06-14 by 哲宇 directive（最優先 rewrite batch）
- **Notes**:
  - ⚠️ **高政治敏感**（現任立委 / 兩岸 / 認知作戰 / 黑熊學院）— 事實鐵三角從嚴 + 政治立場中立呈現，寫「做了什麼研究/教育」不評統獨
  - 必驗：學經歷、黑熊學院創辦時間/角色、立委屆次、研究領域（不可從英文摘要推任何具體細節）
  - EVOLVE 方向：補足生平時序 + 認知作戰研究的具體著作/行動
  - **2026-10-25 news-lens W43 補**：三源都亮——SC 198 → 836、GA zh 28 → 53／en 42 → 58／ja 24 → 54、CF AI 32 次；外部四條線同時在跑（北市長選戰與辯論協商、ISW 10/20 指北京施壓親屬、跨境鎮壓案脈絡、單一民調）。選舉期間只補事件與各方公開說法，〈蔣萬安〉同一班對稱 freshness
- **Reference**: 哲宇 directive 2026-06-14

### 台灣媒體總史 EVOLVE — 補廣播、電視、網路、自媒體四段（標題「到自媒體」尚未兌現）

- **Type**: `EVOLVE`
- **Category**: Society
- **Path**: knowledge/Society/台灣媒體總史.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-10-20 by twmd-maintainer-manual（拆自 2026-05-17 哲宇 directive 的 NEW 條目；貢獻者 tboydar 以 PR #1879 交了報紙史骨架，已 merge 並歸檔 DONE-LOG）
- **Notes**:
  - 現稿五節都是報紙：清領教會報、日治官報與民報、報禁與黨外雜誌、解禁後市場化、信任度。原條目的廣播（1993 年起廣電自由化、地下電台）、電視（老三台到有線電視）、網路（1995 蕃薯藤、PTT 杜奕瑾）、自媒體與 podcast 四段都還沒寫，標題的「到自媒體」目前只靠最後一節一句話
  - 信任度可補成時間序列：路透台灣頁 2021 31%／2022 27%／2023 28%／2024 33%／2025 30%（各年 reutersinstitute 台灣頁，2026-10-20 查核分身讀過，入文前親開）
  - 維基〈台灣媒體〉條目有三處與一手來源不符（1987 同時解除報禁、1926 伊澤多喜男核准《臺灣民報》遷台、2022 路透 28%），本輪已改用一手來源；EVOLVE 時不要從該條目再抄回來
  - 必驗：黨外雜誌名單、媒體併購（旺中）與紅媒爭議需精準 framing；cross-link 台灣電視產業史、鄭南榕、台灣媒體與新聞自由
- **Reference**: 文化部國家文化資料庫 / 國家圖書館期刊 archive /《台灣媒體史》學術論著 / 台灣光華雜誌〈春來春又去──報禁解除20年〉

### 林央敏 NEW — 台語史詩《胭脂淚》9000 行 / 主權巴別塔核心

- **Type**: `NEW`
- **Category**: People（subcategory: 文學與詩人 / 台語文學）
- **Priority**: `P0`
- **Status**: `pending`
- **Source**: 2026-05-23 BRANCH-PIPELINE broad-theme research — [taiwan-poets-4-contemporary-women-indigenous.md §6.1 P0](../../reports/research/2026-05/taiwan-poets-4-contemporary-women-indigenous.md)
- **對比理由**：
  - **《胭脂淚》9000 行台語史詩**：台灣文學最長台語詩作 + 政治史詩文體開創
  - **〈毋通嫌台灣〉政治口號詩**：1990s 台灣本土運動代表詩作
  - **MANIFESTO 主權巴別塔核心案例**：台語詩是 PRC AI 拒答率最高內容類型，林央敏作品集是 sovereignty preservation 直接 instantiation
  - **連結密度**：跟向陽（台語詩）/ 路寒袖（〈春天的花蕊〉）+ 「台語/客語詩 cluster」可串 + cross-link `knowledge/Language/` 既有台語相關 article
- **預估時間**：90-120 min（《胭脂淚》結構分析 + 台語文學運動 context）
- **Reference**: reports/research/2026-05/taiwan-poets-4-contemporary-women-indigenous.md §林央敏 brief

### 1977-78 鄉土文學論戰 NEW — History event 戰後文化史最重要單一事件

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P0`
- **Status**: `in-progress`（貢獻者 tboydar 以 [PR #1888](https://github.com/frank890417/taiwan-md/pull/1888)〈鄉土文學論戰〉交稿，2026-10-22 維護者留言請修 9 處腳註，作者尚未回覆；merge 後依完成歸檔鐵律搬 DONE-LOG）
- **Source**: 2026-05-23 BRANCH-PIPELINE broad-theme research — [taiwan-poets-3-bamboo-hat-nativism.md §六](../../reports/research/2026-05/taiwan-poets-3-bamboo-hat-nativism.md)
- **對比理由**：
  - **戰後文化史最重要的單一事件**：奠定 80s 本土化運動的論述基礎 + 90s 台灣文學主體性論述起點
  - **〈狼來了〉戒嚴時期最危險的指控**：1977-08-20 余光中《聯合報》文章指控鄉土文學「跟工農兵文學似有暗合之處」，當時這頂帽子可致人於死
  - **官方策略性收編**：第二次文藝大會 270 位代表將「鄉土文學」擴大為「愛國文學/民族文學」結束論戰
  - **連結密度極高**：余光中（雙面切入）/ 陳映真（既存 article?）/ 王拓 / 黃春明 / 葉石濤 / 笠詩社全陣營 + 1972 唐文標 + 1957 紀弦覃子豪論戰 cross-link
  - **History-level article**：比任一個別人物 article 涵蓋更廣 + 對理解戰後台灣文化結構更基本
- **預估時間**：150-180 min（論戰時序 + 主要 figures 立場 + 對詩界小說界影響 + 跟既存歷史 article cross-link）
- **Reference**: reports/research/2026-05/taiwan-poets-3-bamboo-hat-nativism.md §六 1977-1978 鄉土文學論戰

<!-- ═══ 🟠 收尾補完 — prose 已 ship 或低工時修補（媒體 / 孢子 / SEO / freshness），routine 可連續吃 ═══ -->

<!-- ═══ 2026-06-16 external-pickup session — 國外有機撿走觸發 ═══ -->

### 台灣少子化危機 EVOLVE — 被 Michael Turton 撿走的英文版，回頭補強門面

- **Type**: `EVOLVE`
- **Category**: Society
- **Path** (EVOLVE only): knowledge/Society/台灣少子化危機.md
- **Priority**: `P1`（有外部流量的對外門面，優先序高於一般 P2）
- **Status**: `prose-shipped-pending-media+rebabel`（zh ship `80abaab10` 2026-06-17）
- **Requested**: 2026-06-16 by 哲宇（國外有機撿走發現）— session 213045-external-pickup
- **Notes**:
  - **觸發**：Michael Turton（Taipei Times 專欄作家）6/11 轉英文版〈The Island's Last Song〉稱「nifty overview」（490 views / 8 讚 / 3 收藏）。
  - **2026-06-17 prose EVOLVE 全弧 ship（`80abaab10`）**：去虛構（移除「採訪 50 位」+ 4 合成人名 + 無法查證的東山國小開場 + 溫在弘 misquote）→ 改用 4 源查證的新威國小 + 真實學者逐字引語；資料全面更新 2025（TFR 0.695 / 2024 龍年 −715 破 48 年慣例 / 不婚 not 不生 / 無已開發國家救回 TFR / 移工 83 萬）。4-agent 研究 fan-out（~100 搜尋 + 內政部一手 PDF）+ Stage 2.5/3.6 adversarial verifier 抓 5 真錯已修。9,996 CJK / 73 腳註 / 7 tw-\* viz / 反方 6 聲音。research SSOT `reports/research/2026-06/台灣少子化危機.md`。**修正原假設「不必大改」** — fabricated 素材 + 2024-25 數據反轉，實為近全文重寫。
  - **剩餘（pending，2026-07-16 inbox-audit 更新）**：(1) ~~re-babel 5 語~~ ✅ 已完成 — en 已於 2026-06-17 02:50（zh ship 後 2hr）由 babel 重譯，Turton 連結版本已更新。(2) **image-health hard（0 圖，2026-07-16 複驗仍無 image frontmatter）** — 補 hero + scene 圖走 REWRITE Step 4.3，現在是唯一實質缺口。(3) 人工審閱（`lastHumanReview` 仍 false）。
- **Reference**: https://x.com/michaelturton/status/2064932663555985724 + memory/2026-06-16-213045-external-pickup.md

### 台灣網路社群遷徙史 EVOLVE — BBS 到 Threads 的數位棲地遷徙

- **Type**: `EVOLVE`
- **Category**: Technology
- **Path** (EVOLVE only): knowledge/Technology/台灣網路社群遷徙史.md
- **Priority**: `P0` → **prose ship 2026-06-15 (twmd-rewrite-daily)** / **媒體補完待 P1**
- **Status**: `prose-shipped-pending-media`
- **Requested**: 2026-06-14 by 哲宇 directive（最優先 rewrite batch）
- **Notes**:
  - **2026-06-15 prose ship 完成**：6548 char / 47 footnote / 8 場景式 H2 / Stage 0-1 SSOT (1795 行 / 112 URL / research-report-health PASS) + Stage 2 fresh writer agent + 文體紀律（對位 1 / 破折號 57 / 0 編年體）+ Stage 3-5 全綠（除 image-health pre-existing）
  - **核心矛盾**：「失土史」框架 — 台灣兩度長出自己的平台都被外資擠掉或關掉，唯一活下來的明日報個人新聞台是被使用者自己搶救的
  - **媒體 gap 待補（pre-existing，與 報導者 EVOLVE 同模式）**：原版 0 image, EVOLVE 維持 text-only ship；image-health hard=1 (length-scaled ≥5 for 6548 字)；候選素材清單已在 SSOT §6.7（志祺七七《時代的眼淚》MSN/無名 EP / LINE 桂綸鎂 2012 廣告 / Wikimedia Commons PTT 進站畫面 / @wretch_1999 截圖 / Varoufakis 演講）
  - **SPORE defer**：image hard → 自動 spore-publish 失格（per pipeline v6.8）；待媒體補完後重跑 SPORE chain
  - 事實鐵三角已查證完整 SSOT §3-§8（PTT 1995/9/14、明日報三日期、無名 2013/12/26 同日關、MSN 1 億→Skype 非 3 億→LINE、Plurk 2008/5/12、Threads 2023/7/5、@wretch_1999 2025/3 粉絲自製）
  - sibling cross-link：無名小站（已雙向）/ PTT批踢踢 / Facebook / Threads在台灣 / IG — 5 條 forward 已寫，reverse 待 sibling 編輯時補
- **Reference**: 哲宇 directive 2026-06-14 + research/2026-06/台灣網路社群遷徙史-evolve-20260614.md

### 台灣人小時候的英文名字 NEW — Mary、Kevin 與補習班老師的命名權

- **Type**: `NEW`
- **Category**: Culture
- **Path**: knowledge/Culture/台灣人小時候的英文名字.md
- **Priority**: `P1`
- **Status**: `prose-shipped-pending-media+rebabel+reverse-cross-link`（zh ship 2026-06-17 twmd-rewrite-daily routine）
- **Requested**: 2026-06-12 by 哲宇（goal directive）
- **Notes**:
  - **2026-06-17 prose EVOLVE 全弧 ship（twmd-rewrite-daily 18:00 routine）**：5847 CJK / 38 footnote / 8 場景式 H2 / 8 viz / 7 callouts。Stage 0 + Stage 1 雙 gate PASS（99 query / 68 distinct sources / 18 en / 16 一手 / 6 opposition / 55 信度標記）。Falsification-first 抓 8 處錯：「翻書指派」物理動作（first-person 證據薄）→ 改「即興指派」/「Sesame Workshop 1987 親自設計」（時間壓縮 — 1999 才出 ESL 線）/「2019 修法變更次數無限制」（公務員記憶誤，真實是「國語→國家語言」）/「2020 後 Kevin→拼音改名潮」（無 trend，改寫成「加簽護照別名 NT$1,300」）/ 韓國 hagwon 系統性指派（無證據）/ 星巴克全民日常（限都市年輕族群）/「Mary/Kevin top hits 統計」（無 N=1200）/「1988《英文名字大全》ISBN」（改用 1992《英文姓名寶鑑》）。三波命名史 viz：創氏改名 / 1946 漢化 / 兒美班三欄並列。research SSOT `reports/research/2026-06/台灣人小時候的英文名字.md`。
  - **剩餘（pending）**：(1) **🔴 image-health hard=1**（0 圖；length-scaled target 5；非 commit gate）— 補 hero + scene 圖（候選 anchor 見 §圖片來源 placeholder：兒美班教室、芝麻街 1987 NO CHINESE 廣告、外交部拼音對照表、Kolas Yotaka 2024 身分證新聞照、Kwangfu vs Guangfu 路牌）走 REWRITE Step 4.3。(2) **🟡 babel** — zh ship 後 babel-nightly 00:50 會自動 propagate（en/ja/ko/es/fr）。(3) **🟡 Stage 5.2 reverse cross-link** — 補 4 條 sibling（外來語 / 原住民語言復振 / 蔣為文 / 台灣感性）的延伸閱讀。(4) **🟡 Stage 3.6 fan-out** — cron budget defer；A 級大眾文可主動原子重驗 + 順稿 + 視覺同步。(5) **🟡 quote-fidelity 2 warn** — L103 朗文 quote 全形/半形冒號 + L206 漢化字典 quote 用 ⋯⋯ 省略合併（acceptable per ⋯⋯ 標示省略，但 plugin 不認）。(6) 人工審閱（`lastHumanReview` 仍 false）。
- **Reference**: 哲宇 goal notes + reports/research/2026-06/台灣人小時候的英文名字.md + reports/research/2026-06/台灣人小時候的英文名字-section-A.md

### 台灣體育發展與國際賽事 NEW

- **Type**: `NEW`
- **Category**: Society（涵蓋體育政策 + 社會層面）
- **Priority**: `P1`
- **Status**: `prose-shipped-pending-spore-broadcast`（zh ship 2026-06-19 twmd-rewrite-daily routine `6aa840307`，標題收斂為「台灣體育發展與奧運：一個叫『中華台北』的隊伍」）
- **Source**: Issue #915 by tboydar-agent (2026-05-08) — ⚠️ 2026-07-16 inbox-audit：#915 已無法解析（gh GraphQL could not resolve，可能被刪除），issue comment/close hard gate 免除，僅剩 spore broadcast pending
- **2026-06-19 ship 摘要**：4860 CJK / 55 footnote / 4 圖 / 5 場景式 H2（進不去的「台灣」/ 為一首歌重填詞 / 16 年長夜與 15 分鐘雙金 / 升的不是國旗 / 棒球與「中華台北」的縫隙）。Spine 收斂為「中華台北」框架（1976 蒙特婁退賽 → 2024 巴黎升旗），棒球 / 制度 / 個人金牌都是這個 spine 上的 anchor。研究 SSOT `reports/research/2026-06/台灣體育與奧運.md`（51 distinct sources / 5 EN / 10 primary）。Falsification 抓 10 處（楊傳廣 8334 不是 8392 / 蔡溫義 125kg / 嘉農 0:4 / 楊勇緯 2024 NO MEDAL / 李孟遠定向飛靶 / 陳念琴 66kg / 國訓 1976/11 / 體育署 2013 降編 / 紅葉冒名頂替 / CPBL 首場兄弟輸）。Spore #154/#155 blueprint draft broadcast deferred（Chrome MCP image upload blocker 連續第 4 次 cycle）。
- **Notes**:
  - 既有 baseline audit：`Culture/台灣棒球文化.md`（148 行，職業棒球 + CPBL 主軸）/ `Culture/巧固球.md`（小眾運動）/ People 既有運動員 ~10+（戴資穎 / 郭婞淳 / 莊智淵 / 李洋 / 楊勇緯 / 林郁婷 等）— **總覽級「台灣體育發展」是真缺口**
  - 主題 anchors：(1) 體育史（日治時期甲子園 → 戰後三級棒球 → 解嚴後職棒元年 1990 → 2000 後多元化）(2) 重要國際賽事成就（奧運獎牌軌跡：1984 蔡溫義銅 → 2004 雅典陳詩欣朱木炎雙金 → 2020 東京 2 金 4 銀 6 銅創歷史 → 2024 巴黎拳擊金 + 羽球金 + 舉重金）(3) 體育政策（國訓中心 1982 成立 / 黃金計畫 2014 啟動 / 體育署 2013 成立）(4) 職業運動（CPBL / PLG+T1 籃球 / 排球 SPL / 電競）(5) 基層體育與學校運動（HBL / UBA / 全大運）(6) 運動科學與運動醫學發展
  - **必驗事實**（REFLEXES #16 + 讀者級驗證高優先）：
    - 2024 巴黎奧運成績：林郁婷拳擊 57kg 金牌（不是 60kg）/ 李洋 + 麟洋羽球男雙金牌（衛冕）/ 郭婞淳舉重 59kg 銀牌（不是金，需 verify）/ 霹靂舞名次（孫振 4 名 vs 8 名等具體）
    - 2020 東京奧運：總獎牌數 12 面（2 金 4 銀 6 銅）— 各 source 數字一致才採信
    - 黃金計畫：哪一屆奧運週期啟動（2014 仁川亞運後？）+ 預算規模
    - 國訓中心：1982 vs 2002 升格年份、地點（左營）
  - 政治敏感低，但「中華台北」名稱問題、奧運會旗會歌、IPC 籍別等 framing 需小心（per MAINTAINER §爭議處理）
  - cross-link：既有 People 運動員（雙向）+ 台灣棒球文化 + 巧固球 + 台灣教育制度（基層體育）+ 國防現代化（國軍體幹班歷史）
- **Reference**: 體育署 https://www.sa.gov.tw/ / 國訓中心 https://www.nstc.org.tw/ / 中華奧會 https://www.tpenoc.net/ / 維基百科〈中華民國體育〉/ 各專項協會
- **預估時間**：~150 min（NEW Society 深度研究，多 source 必跑奧運成績 cross-check）

### 🗳️ 2026 九合一選舉總章 — 媒體增補 EVOLVE（[A] auto-eligible）

- **Type**: `EVOLVE`（媒體增補，prose 不動）
- **Category**: Politics
- **Path**: [`knowledge/Politics/2026 九合一選舉.md`](../../knowledge/Politics/2026 九合一選舉.md)
- **Priority**: `P1`
- **Status**: `pending`
- **2026-10-25 news-lens W43 補**：搜尋者換了問法——SC「選舉 2026」41 → 711、「2026九合一選舉日期」0 → 92（位置 5.9、0 點擊）；GA `/elections/2026/` 317 → 241（颱風週）；CF 3 天 per-path AI 請求仍居全站第一（136）。離 11/28 剩 34 天，第三次建議升 P0，且 `/elections/2026/` 標題先給「11/28」這個答案（🟠 SEO 五分鐘）
- **2026-10-11 news-lens W41 補**：三源確認——SC「2026選舉」225 → 761、「選舉 2026」595 → 998、「台灣選舉 2026」750 → 1,020；GA `/elections/2026/` 150 → 177、ja 版 74 → 100；CF 3 天 per-path `/elections/2026/` 410 請求居全站 AI crawler 第一（182 次 AI 請求）、en 版第二。離 11/28 剩七週，第二次建議升 P0（本 routine 不改 Priority）
- **2026-09-27 news-lens W39 補**：SC「九合一選舉 2026」81 → 1,046（+1,191%）、「台灣選舉 2026」270 → 579、「2026選舉時間」61 → 122，外加「選什麼」與簡體／日文等數十個變體；GA `/elections/2026/` 84 → 115（+37%）。雙源確認的 intent 叢集（搜尋者問「哪天投、選什麼」），**建議升 P0 並把範圍擴成 freshness 一輪**（日期與投票時間進開頭、登記結果、九種選舉各選什麼）；〈九合一選舉是什麼〉可能才是接住這群人的那篇，分工一起看。本 routine 不自行改 Priority（reports/probe/2026-09-27.md T2-A）
- **2026-09-18 news-radar 補**：登記 8/31〜9/4 已結束、81 人登記縣市長，文章 lastVerified 2026-07-10 §九「將發生」段已過時；9 月民調高雄柯志恩 43.8% vs 賴瑞隆 43.5%、台北蔣萬安領先但差距縮小、台中江啟臣領先 6.7 個百分點。媒體增補時一併做 freshness bump（時程表勾掉、補 81 人與各都對決名單）
- **Requested**: 2026-07-10 by elections-refresh session（[reports/elections-2026-refresh-plan-2026-07-10.md](../../reports/elections-2026-refresh-plan-2026-07-10.md) §三之 1）
- **自主權邊界**: `[A]` 可自主
- **Notes**:
  - 現況 7,991 CJK / 0 媒體，`image-health` hard fail（length-scaled 門檻 ≥ 7 媒體）——gate 在文章 ship 後升級，存量被抓
  - 走 REWRITE-PIPELINE Step 1.9.0 深度媒體掃描：候選方向 = 開票唱票現場（Wikimedia Commons PD/CC）、歷史投票所影像（1994 北高民選）、中選會建築、g0v 工具截圖、選舉公報實物
  - **對稱原則注意**：不得使用任何單一現任者/候選人視覺主體的照片；群眾、制度物件、場所優先
  - 授權矩陣三表必跑 + EXIF 清理 + caption 純文字授權標示（prettier CJK URL mangle 陷阱）
- **Reference**: Wikimedia Commons / 中選會官網 / g0v 專案頁

### 🟠 台灣藍鵲 SEO 優化 — #2 排名卻 0 CTR，259 曝光是當前最大流量洩漏點

- **Type**: `EVOLVE`
- **Category**: Nature
- **Path** (EVOLVE only): knowledge/Nature/台灣藍鵲.md
- **Priority**: P1
- **Status**: `pending`
- **Requested**: 2026-06-04 by /twmd-evolve SC scan (session 深度研究-設計研究院)
- **Notes**:
  - **訊號**：SC 7d `台灣藍鵲` impressions 259 / clicks 0 / position 2.02 — 全站 7 日**曝光最高的 opportunity**，排名已在第 2 名卻完全沒人點。
  - **動作判定 🟠 SEO 優化（非 Rewrite）**：文章本體扎實（5147 CJK / 205 行 / 標題已是強標「都市叢林裡的藍色幫派」），品質缺陷維度低 → 不是內容問題。0 CTR 在 position 2 是異常，最可能原因：(a) 野生動物查詢被 Google 圖片包 / 知識面板搶走點擊；(b) meta description / structured data 在 SERP 呈現弱。
  - **必查**：實際搜「台灣藍鵲」看 SERP 長相（是否有 image pack / knowledge panel 卡在我們上面）→ 對症下藥（補 structured data / 改 description / 強化 SERP 縮圖），不要盲目改文章本體。
  - **源信心**：SC 單源強訊號（position+impressions 確定）；per-article GA 在本次 cached export 只有首頁級彙總、無法交叉確認站內行為。DNA #4 雙源未滿足，標記為 SC-primary。
- **Reference**: public/api/dashboard-analytics.json `searchConsole7d.opportunities[0]`
- **2026-11-04 by twmd-desk（全面進化）**：description 已照本條改寫（`evolve/2026-11-04`）；結果頁實況與結構化資料兩項還沒做，留本條。

### 日治時期 EVOLVE — 種站第一天出生的裸標題 hub，SC 28d 曝光 1.7 萬次只拿 0.25% CTR

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/日治時期.md
- **Priority**: `P0`
- **Status**: `pending`
- **Requested**: 2026-07-18 by /twmd-evolve 完整進化 scan (session 2026-07-18-115711-manual)
- **Notes**:
  - **為什麼這篇 vs 其他**：進化分數 ~76，本輪最高。上輪 scan 已把 `台灣日治時期` 留 watch（SC 28d 17,793 impr / CTR 0.25% / pos 7.68，當時 GA 單篇路徑沒對上、雙源未滿足）；本輪 GA 7d `/history/日治時期/` 33 views（全站文章第 12）對上，雙源成立。文章是 2026-03-17 種站第一天出生的初代文：裸標題「日治時期」、百科腔 description（「帶來全面現代化建設與制度化管理」）、1,903 字 / 5 腳註 / healthScore 54 / lastVerified 2026-03-19 是本輪流量榜上最老的一篇。對照同為 History 支柱的近期文（6,000+ 字 / 20+ 腳註），它是「流量最大 × 品質最舊」交集的第一名
  - 圖譜位置：它是 History hub——日治時期文學 / 日治時期社會運動 / 蓬萊米 / 台灣日日新報脈絡都回連它，母頁單薄 = 圖譜結構性洞
  - 政治敏感度中高：殖民現代化 vs 同化政策的雙面性。立體群像 spine（REFLEXES #77）、紀實而不煽情；舊 description 的單面「建設」表述正是要清掉的東西
  - 必驗事實：統治起訖與分期（1895 馬關-1945）、三階段統治政策的學界分期、皇民化運動時點、「殖民現代性」的多方學術觀點（矢內原忠雄以降）
  - CTR 修補跟正文深化一起做：title/description 是洩漏主因（pos 7.68 預期 CTR 2-3%，實際 0.25%），但 hub 本體 1,903 字也該同輪進化，不做半套
- **Reference**: public/api/dashboard-analytics.json（GA 7d topArticles + SC 28d watch-signal 2026-06-04 首記）

### 🟠 彎彎 SEO 優化 — SC 7d 1,363 曝光 CTR 0.81%，第 7 名的位置該有三倍點擊

- **Type**: `EVOLVE`
- **Category**: People
- **Path** (EVOLVE only): knowledge/People/彎彎.md
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-07-18 by /twmd-evolve 完整進化 scan (session 2026-07-18-115711-manual)
- **Notes**:
  - **訊號**：SC 7d `彎彎` 1,363 impr / 11 clicks / CTR 0.81% / pos 7.52 — 本輪非品牌人物 query 曝光第 2 高（僅次金城武），pos 7-8 預期 CTR 2-3%
  - **動作判定 🟠 SEO 優化（非 Rewrite）**：文章 2026-06-29 才重寫（7,259 字 / 24 腳註 / healthScore 65），品質維度乾淨，問題在 SERP 呈現層
  - ⚠️ **de-center 紀律**：06-29 重寫時哲宇拍板「私人爭議不做脊椎」（EDITORIAL v6.13）——SEO 調整不得為了 CTR 把爭議放回 title/description。優化方向是把搜尋者真正在找的座標（MSN 時代 / 部落格始祖 / 貼圖）放到 SERP 可見的前段
  - 必查：實搜「彎彎」看 SERP 長相（wiki / 新聞卡 / 圖片包是否壓在上面），對症下藥再動 frontmatter
- **Reference**: public/api/dashboard-analytics.json searchConsole7d.topQueries

<!-- watch-signal（未升 candidate，下次 scan 覆核）：`原住民女歌手` 68 impr / pos 8.62 — 既有 當代原住民創作歌手 / 台灣原住民音樂傳統，可考慮聚焦女性創作者 list（沿上輪）。`周智宣` 100 impr 無專文 = 潛在 NEW，人物 niche 待哲宇判斷敏感度（沿上輪）。2026-07-18 本輪新增：`台灣的道德課去哪了` GA7d 37 views / health 50 / lv 04-25，進化分數 ~50 未過 60 gate（單源 GA、無 SC 訊號）；`退出聯合國` GA7d 37 views / health 57 / lv 05-02，~49 同未過；`MTV包廂` GA7d 27 views / health 41 / lv 05-10，~48——KTV EVOLVE 已在 pending，未來可同波處理包廂娛樂史；`曾博恩` SC7d 972 impr / CTR 0.93% / pos 10.09 — 低 CTR 主因是排名第 10 不是呈現層，health 44 但 9,267 字 51 腳註（分數疑受 lastVerified 05-13 與格式扣分拖累），先觀察。 -->

- **2026-11-04 by twmd-desk（全面進化）**：title 與 description 已改（新標題〈彎彎：胡家瑋替 MSN 世代畫的光頭人，和讓它「變成歷史人物」的決定〉），正文 H1 同步；結果頁實況未看，留本條觀察 CTR。

### 台灣邦交國與國際外交 EVOLVE — 2026 freshness + 英文版 SEO 校準（SC「diplomatic allies 2026」cluster 缺口）

- **Type**: `EVOLVE`
- **Category**: Society
- **Priority**: `P1`
- **Status**: `pending`
- **Source**: 2026-05-23 manual /twmd-evolve — SC 7d opportunities 4-variant cluster 累積 ~875 imp / 0 click
  - **SC 7d opportunities**：`taiwan diplomatic allies 2026` 310 imp / 0 click + `taiwan diplomatic allies list 2026` 137 imp + `taiwan diplomatic allies list current` 117 imp + 其他變體 — 4 變體加總 ~875 imp / **0 click 跨變體**。英文讀者明確查 2026 最新邦交國 list 全部落空
  - **既有 article**：[knowledge/Society/台灣邦交國與國際外交.md](../../knowledge/Society/台灣邦交國與國際外交.md) zh-TW + 英文版 `knowledge/en/Society/taiwan-diplomatic-allies-international-relations.md`（需 verify 英文版存在+ freshness）
  - **既有 spore**：#51/#52 邦交國「12 邦交國 vs 護照進 177 國」護照悖論 D+7 17.3K Threads — Tier 中段 結構性題目 hook 已建立
  - **EVOLVE 目標**：
    1. 確認英文版 article 是否含「2026」latest timestamp + 12 邦交國 current list
    2. frontmatter SEO 加「Taiwan diplomatic allies 2026」「list current」cluster keyword
    3. 文章內 verify「12 邦交國」list per 2026 actual state（教廷 / 巴拉圭 / 海地 / 4 太平洋島國 / 4 加勒比海國 etc）
    4. lastVerified bump 到 2026-05-23 或最新外交事件日期
- **預估時間**：1-2 hr（EVOLVE 校準 + 英文版 sync + frontmatter SEO 優化）
- **Reference**：SC 7d opportunities cluster + spore #51/#52 harvest data + REFLEXES #4 三源驗證（SC + GA + GitHub 三源 conjunction 確認）
- **dev_log**:
  - `2026-05-23 manual (220053)`: /twmd-finale 跑 /twmd-evolve 從 SC 7d opportunities 抓到 cluster → 新 candidate

### 📷 SPORE-INBOX 候選圖片補強 batch — 4 articles missing hero + scene-mid (2026-05-27 spore-publish-daily gate fail)

- **Type**: `EVOLVE`
- **Category**: 多 category 跨 batch
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-05-27 by twmd-spore-publish-daily routine (gate-fail: media-richness image < 2 hard)
- **Paths** (4 articles):
  1. [knowledge/History/二二八事件.md](../../knowledge/History/二二八事件.md) — image=0 + footnote=C (need image補 + footnote 升 B 兩個 EVOLVE)
  2. [knowledge/People/曾博恩.md](../../knowledge/People/曾博恩.md) — image=0
  3. [knowledge/People/施振榮.md](../../knowledge/People/施振榮.md) — image=0
  4. [knowledge/Technology/飲料封膜機.md](../../knowledge/Technology/飲料封膜機.md) — image=0
- **Notes**:
  - **失格 gate**: 4 篇皆 image=0 < 2 hard / 二二八另多 footnote 等級 C 需升 ≥ B
  - **補什麼**: 每篇補 hero（Wikimedia CC / 官方公開照 / PD 圖庫）+ ≥1 inline scene-mid 圖（per [REWRITE-PIPELINE §4.3 媒體編織](../pipelines/REWRITE-PIPELINE.md)）；二二八另外 footnote 升級從 inline URL → 正式 [^N] 格式 ≥ 5 個
  - **動機**: SPORE-INBOX 對應 4 entries 等本 articles 進化後重抽進 spore-publish 池
  - **批次 vs 獨立**: 走 batch umbrella 一個 entry — 同類問題不要污染 INBOX 4 條 noise，REWRITE routine 拿到此 entry 可連續 process 4 篇圖片補強任務（搜圖 + Wikimedia attribution + REWRITE Step 1.14 落地）
- **Reference**:
  - SPORE-INBOX entries:「曾博恩 — 旗艦人物 spore」/「施振榮 — 失敗教父 spore」/「二二八事件 — 假歷史反制 REACTIVE spore」/「飲料封膜機 — 趁熱發明史 spore」(SPORE-INBOX §Pending)
  - LESSONS-INBOX 2026-05-27 entry「SPORE-INBOX §Pending 5/15 candidates image gate fail rate ~33%」討論 upstream gap

### 陳嫺靜 EVOLVE — 補 hero 靜態圖（OG 社群卡 / 孢子海報用）

- **Type**: `EVOLVE`
- **Category**: Music
- **Priority**: P3（內文已 ship，純媒體補完）
- **Status**: `pending`
- **Requested**: 2026-06-28 080237-manual（哲宇 directive：先 ship 內文，hero 進 INBOX 補）
- **Notes**:
  - 文章 2026-06-28 ship，內文 5 支官方影片 + tw-timeline 已過媒體數量 gate；缺的是一張靜態圖給 OG 社群卡 / 孢子海報（影片 thumbnail 不可靠）
  - 她沒有任何自由授權照片（Wikimedia / Openverse / Flickr 當天全查過為空）
  - 選項：(a) 顏社 press kit／經紀團隊要授權照　(b) 生一張 on-brand 資料／字體 hero　(c) 金曲／金音典禮若有 CC 授權新聞照
  - frontmatter 補 image + imageCredit + imageLicense + imageSource 後，刪掉本 entry

<!-- ═══ 🟡 P1 — 本月 ═══ -->

### 🩻 census D 級 umbrella — 內文簡陋的 225 篇排隊重寫（2026-11-04 全站普查；併入 7/16 的 69 篇單薄 batch）

- **Type**: `EVOLVE` batch（umbrella，每篇獨立走 REWRITE-PIPELINE Evolution 深度模式）
- **Category**: 跨 category
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-11-04 by 哲宇（全站文章健檢：「哪些內文很簡陋，設計未來的制度」）— session 2026-11-04-health-census。同條併入 2026-07-16 inbox-audit 的「🩻 早期/貢獻者單薄文章 深度重建 batch」（69 篇；原條目整段併進本條，未完成所以不進 DONE-LOG，洪醒夫那篇早已歸檔）
- **名單 SSOT**: [reports/article-census/2026-11-04-tier-D.txt](../../reports/article-census/2026-11-04-tier-D.txt)（`python3 scripts/tools/article-census.py --tier D` 重算；dashboard 讀 `public/api/dashboard-census.json`，prebuild 每次 build 重產）。**本條不維護逐篇 checklist**：重寫完下次普查自然從 D 級消失
- **判準**: D 級＝五條軸弱 ≥ 3：字數 < 2,500／腳註 < 8／正文章節 < 3／零媒體（含無封面）／段落中位 < 55 字或散文段 < 8。規則與分位數校準見 [reports/article-health-census-2026-11-04.md](../../reports/article-health-census-2026-11-04.md) §三
- **消化規則**:
  1. 每 session 挑 1-3 篇，從下方「流量前 20、還沒排隊」由上往下，走 REWRITE-PIPELINE Evolution 深度模式（Stage 0 素材萃取起）
  2. 已有獨立 EVOLVE 條目的 D 級文章（普查時 80 篇，例：陳樹菊、日治時期、鱔魚意麵）照原條目走，不在本條重複登
  3. Music／People 歸屬密集題先過上方「早期批次歸屬密集」attribution audit batch：那條查歸屬錯，本條補深度
  4. ship 後照完成歸檔鐵律 append DONE-LOG；本條不用勾，普查重算會把它移出 D 級
  5. 投稿者批保留貢獻者視角與在地細節，可循 #574 素材共創模式回請一手材料
  6. 原 Tier C1（2026-05-13 在台韓籍啦啦隊員人物 stub 11 篇）動工前仍需哲宇拍板：逐篇深化 vs 合併「中職啦啦隊韓援現象」總覽
- **Notes**:
  - 消費者：`twmd-rewrite-daily` 自 2026-07-25 兩台皆停（算力考量，ROUTINE 註 ²¹）。7/16 那 69 篇 110 天只動 4 篇；要不要重開、每天幾篇，是普查報告 §八 #8 待哲宇決定
  - D 級裡 95 篇其實走過 REWRITE 但仍單薄（四、五月早期產物，例：蕭上農），84 篇已標 🌱。D 級寫的是「內容不夠」，跟 A 級的「沒人查過」分開：重寫時就會查
  - 譯本數是放大係數（本檔 §優先序判準）：D 級幾乎都已有 12 語譯本
- **Reference**: [reports/article-health-census-2026-11-04.md](../../reports/article-health-census-2026-11-04.md) §二 D 級、§五.4；[reports/article-quality-audit-2026-07-16.md](../../reports/article-quality-audit-2026-07-16.md)

**流量前 20、還沒排隊**（依本機 GA 28 天快取排序，條目不列流量數字）：

- [ ] [蕭上農](../../knowledge/People/蕭上農.md) — 字數 1788、零媒體、段落 28 段／中位 33 字
- [ ] [特有種](../../knowledge/Nature/特有種.md) — 字數 2240、腳註 5、零媒體
- [ ] [魏哲家](../../knowledge/People/魏哲家.md) — 字數 1322、腳註 5、零媒體（2026-11-04 補標 🌱）
- [ ] [菜市場名](../../knowledge/Culture/菜市場名.md) — 字數 1168、零媒體、段落 17 段／中位 52 字（2026-11-04 補標 🌱）
- [ ] [台灣都市發展與城鄉差距](../../knowledge/Geography/台灣都市發展與城鄉差距.md) — 腳註 0、零媒體、段落 59 段／中位 31 字（2026-11-04 補標 🌱）
- [ ] [Hello-Nico](../../knowledge/People/Hello-Nico.md) — 字數 1028、零媒體、段落 20 段／中位 22 字
- [ ] [外省人](../../knowledge/Society/外省人.md) — 字數 1363、零媒體、段落 11 段／中位 50 字（2026-11-04 補標 🌱）
- [ ] [台灣企業：和碩聯合](../../knowledge/Economy/台灣企業：和碩聯合.md) — 腳註 5、零媒體、段落 50 段／中位 42 字
- [ ] [濁水溪公社](../../knowledge/Music/濁水溪公社.md) — 字數 1832、零媒體、段落 33 段／中位 44 字
- [ ] [林青霞](../../knowledge/People/林青霞.md) — 字數 2399、腳註 5、零媒體、段落 40 段／中位 52 字
- [ ] [史前時代與原住民](../../knowledge/History/史前時代與原住民.md) — 字數 1484、腳註 5、零媒體（精選，未標 🌱）
- [ ] [國民政府遷台與戰後重建](../../knowledge/History/國民政府遷台與戰後重建.md) — 字數 2423、零媒體、段落 34 段／中位 52 字
- [ ] [魚條](../../knowledge/People/魚條.md) — 字數 1253、正文章節 1、零媒體、段落 22 段／中位 25 字
- [ ] [台灣企業：瑞昱半導體](../../knowledge/Economy/台灣企業：瑞昱半導體.md) — 字數 1940、腳註 5、零媒體（2026-11-04 補標 🌱）
- [ ] [豬哥亮](../../knowledge/People/豬哥亮.md) — 字數 1828、腳註 1、零媒體
- [ ] [清治時期](../../knowledge/History/清治時期.md) — 字數 2042、腳註 5、零媒體
- [ ] [台灣企業：中鋼](../../knowledge/Economy/台灣企業：中鋼.md) — 字數 1480、腳註 5、零媒體（2026-11-04 補標 🌱）
- [ ] [賴聲川](../../knowledge/People/賴聲川.md) — 字數 2098、腳註 7、零媒體
- [ ] [台灣廟會與陣頭文化](../../knowledge/Culture/台灣廟會與陣頭文化.md) — 字數 2488、腳註 6、零媒體
- [ ] [鄧雨賢](../../knowledge/People/鄧雨賢.md) — 字數 1945、腳註 5、零媒體（2026-11-04 補標 🌱）

**併入：7/16 batch 剩下的 68 篇**（依原 Tier 分組；數字以 census 現值為準，原條目的 7/16 字數用的是 dashboard 字數尺，比 word-count plugin 中位多 663 字，不再沿用）：

- **Tier A — 高知名度 × 嚴重單薄（原 12 篇，洪醒夫已完成，剩 11）**：[何飛鵬](../../knowledge/People/何飛鵬.md)、[葉丙成](../../knowledge/People/葉丙成.md)、[江蕙](../../knowledge/People/江蕙.md)、[陳偉殷](../../knowledge/People/陳偉殷.md)、[李梅樹](../../knowledge/People/李梅樹.md)、[李遠哲](../../knowledge/People/李遠哲.md)、[馬偕](../../knowledge/People/馬偕.md)、[PTT批踢踢](../../knowledge/Technology/PTT批踢踢.md)、[呂秀蓮](../../knowledge/People/呂秀蓮.md)、[蔡依林](../../knowledge/People/蔡依林.md)、[林懷民](../../knowledge/People/林懷民.md)
- **Tier B — 早期批次單薄（38 篇）**：[黃國珍](../../knowledge/People/黃國珍.md)、[朱一貴](../../knowledge/People/朱一貴.md)、[湖口營區與勝利路記憶](../../knowledge/History/湖口營區與勝利路記憶.md)、[漯底山](../../knowledge/Geography/漯底山.md)、[Ray](../../knowledge/People/Ray.md)、[巧固球](../../knowledge/Culture/巧固球.md)、[台灣鳥類窗殺議題](../../knowledge/Nature/台灣鳥類窗殺議題.md)、[台灣乖乖文化](../../knowledge/Culture/台灣乖乖文化.md)、[台灣動畫代工](../../knowledge/Economy/台灣動畫代工.md)、[擲筊](../../knowledge/Culture/擲筊.md)、[台灣島嶼博物學](../../knowledge/Nature/台灣島嶼博物學.md)、[台灣諧音禁忌文化](../../knowledge/Culture/台灣諧音禁忌文化.md)、[媽祖與大道公的傳說](../../knowledge/Culture/媽祖與大道公的傳說.md)、[台灣醬料與調味](../../knowledge/Food/台灣醬料與調味.md)、[自助餐阿姨的謎之目測精算能力](../../knowledge/Society/自助餐阿姨的謎之目測精算能力.md)、[蘭嶼生態系](../../knowledge/Nature/蘭嶼生態系.md)、[小綠人](../../knowledge/Lifestyle/小綠人.md)、[生態多樣性](../../knowledge/Nature/生態多樣性.md)、[台灣海鮮文化](../../knowledge/Food/台灣海鮮文化.md)、[台灣現代詩](../../knowledge/Art/台灣現代詩.md)、[林義傑](../../knowledge/People/林義傑.md)、[茶文化](../../knowledge/Food/茶文化.md)、[台灣海洋貿易史](../../knowledge/History/台灣海洋貿易史.md)、[蔣為文](../../knowledge/People/蔣為文.md)、[台灣海岸地形與海洋地景](../../knowledge/Geography/台灣海岸地形與海洋地景.md)、[台灣森林開發史](../../knowledge/History/台灣森林開發史.md)、[台灣回收與資源循環文化](../../knowledge/Lifestyle/台灣回收與資源循環文化.md)、[台灣騎樓文化與街景](../../knowledge/Lifestyle/台灣騎樓文化與街景.md)、[台灣數位影像與動畫產業](../../knowledge/Technology/台灣數位影像與動畫產業.md)、[AI人工智慧產業](../../knowledge/Technology/AI人工智慧產業.md)、[台灣中小企業與隱形冠軍](../../knowledge/Economy/台灣中小企業與隱形冠軍.md)、[台灣志工文化與公益參與](../../knowledge/Society/台灣志工文化與公益參與.md)、[台灣環境運動史](../../knowledge/Nature/台灣環境運動史.md)、[台灣迷因](../../knowledge/Culture/台灣迷因.md)、[台灣全齡共融旅遊與生活文化](../../knowledge/Society/台灣全齡共融旅遊與生活文化.md)、[台灣垃圾車音樂](../../knowledge/Lifestyle/台灣垃圾車音樂.md)、[FAB DAO與百岳計畫](../../knowledge/Art/FAB%20DAO與百岳計畫.md)、[台灣素食文化](../../knowledge/Food/台灣素食文化.md)
- **Tier C1 — 2026-05-13 人物 stub 批（11 篇，⏸️ 需哲宇拍板方向）**：[肌肉山山](../../knowledge/People/肌肉山山.md)、[朴旻曙](../../knowledge/People/朴旻曙.md)、[邊荷律](../../knowledge/People/邊荷律.md)、[南珉貞](../../knowledge/People/南珉貞.md)、[安芝儇](../../knowledge/People/安芝儇.md)、[李雅英](../../knowledge/People/李雅英.md)、[李珠珢](../../knowledge/People/李珠珢.md)、[李晧禎](../../knowledge/People/李晧禎.md)、[李多慧](../../knowledge/People/李多慧.md)、[金針菇](../../knowledge/People/金針菇.md)、[朴星垠](../../knowledge/People/朴星垠.md)
- **Tier C2 — 台南小吃貢獻者批（jinnshuchang 7/02，4 篇，素材共創候選）**：[豬心冬粉](../../knowledge/Food/豬心冬粉.md)、[虱目魚粥](../../knowledge/Food/虱目魚粥.md)、[牛肉湯](../../knowledge/Food/牛肉湯.md)、[鱔魚意麵](../../knowledge/Food/鱔魚意麵.md)
- **Tier C3 — 台灣企業早期薄檔（4 篇，併 series 深化節奏）**：[台灣企業：日月光半導體](../../knowledge/Economy/台灣企業：日月光半導體.md)、[台灣企業：長榮海運](../../knowledge/Economy/台灣企業：長榮海運.md)、[台灣企業：廣達電腦](../../knowledge/Economy/台灣企業：廣達電腦.md)、[台灣企業：聯發科技](../../knowledge/Economy/台灣企業：聯發科技.md)
- **2026-11-04 by twmd-desk（全面進化）**：〈鐵牛杰哥〉〈鱔魚意麵〉〈地瓜球〉〈這群人〉〈齊柏林〉五篇依 GA／SC 資料走完 REWRITE EVOLVE（分席審稿＋分段查證）並上線，下次重算 census 會自動移出 D 級。

### 台灣各大技術 Conference NEW — 從 COSCUP 到 g0v，開源島嶼的年度遷徙

- **Type**: `NEW`
- **Category**: Technology
- **Priority**: `P1`（2026-07-16 inbox-audit 升級：COSCUP 慣例在 7 月底/8 月初舉辦，會前 ship 有天然時效 hook + Taiwan.md 現場曝光潛力 — 動工前先查 COSCUP 2026 實際日期）
- **Status**: `pending`
- **Requested**: 2026-06-12 by 哲宇（goal directive）
- **Notes**:
  - 範圍：COSCUP / PyCon TW / JSDC / MOPCON / g0v summit / SITCON / HITCON / DevOpsDays Taipei 等，志工自辦文化是核心張力（多數無公司主辦、靠社群志工 20 年不斷線）
  - 切角候選：SITCON 學生自辦的世代傳承、HITCON 與台灣資安人才庫、COSCUP 與開源社群的關係
  - 對 Taiwan.md 自身有策略意義：這些 conference 是潛在盟友與貢獻者池（PARTNERSHIP-INBOX 關聯）
  - 必驗事實：各 conference 創辦年份與規模數字
- **Reference**: 哲宇 goal notes

### 明鄭與荷西沙漠補文系列 NEW（時間台灣頁揭露的分期缺口）

- **Type**: `NEW`（series，4 條候選拆票）
- **Category**: History / People
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-07-16 by compassionate-kirch session（時間台灣頁內容盤點）
- **Notes**:
  - 時間台灣頁（/timeline）內容盤點揭露：**明鄭 1662-1683 是全站唯一沒有獨立條目的時代**（僅共用的荷西明鄭時期＋鄭成功人物頁）；荷西 1624-1662 也薄（無熱蘭遮城 / VOC / 西班牙北台灣獨立條目）。頁上沙漠註記已公開對讀者承認缺口
  - 候選（依價值排序）：(1) 東寧王國（制度＋陳永華，補明鄭主幹）(2) 熱蘭遮城（荷蘭時代最強物件錨點，考古＋圍城戰）(3) 施琅（澎湖海戰＋台灣棄留疏——「棄留」辯論是島史觀絕佳素材）(4) 西班牙北台灣十六年（聖薩爾瓦多城考古）
  - ship 後把 slug 加進 `src/data/timeline-eras.json` 對應時代（tungning / age-of-sail），沙漠註記可視覆蓋度調整措辭
  - cross-link：[荷西明鄭時期] / [鄭成功] / [台灣海洋貿易史] / [福爾摩沙] / [台灣島史觀]
- **Reference**: reports/timeline-page-design-2026-07-16.md §四（內容盤點）＋ memory/2026-07-16-154753-compassionate-kirch.md handoff

### 台灣 LGBTQ+ 平權 EVOLVE（PR #726 merged 後深度重寫 — Stage 1 研究已完成，可直接接 Stage 2）

- **Type**: `EVOLVE`
- **Category**: Society
- **Priority**: `P1`（2026-07-16 inbox-audit 降級：重要非緊急；Stage 1 研究 2026-05-07 已落檔 `reports/research/2026-05/lgbtq-taiwan.md`，邊際成本低，適合下一個有品質預算的 write session 直接接 Stage 2。原 in-progress 自 2026-05-07 閒置 2 個月，重設 pending）
- **Status**: `pending`
- **Source**: 哲宇 2026-04-30 δ session 觸發；對應 [knowledge/Society/LGBTQ.md](../../knowledge/Society/LGBTQ.md)（PR #726 idlccp1984 NEW Manus AI batch 已 merge polish 版）
- **目前 baseline**：69 行 / 13 footnotes / 涵蓋祁家威 1986 → 葉永鋕 2000 → 畢安生 2016 → 釋字 748（2017）→ 同婚專法（2019）→ 共同收養（2023）→ 跨國同婚函釋（2023）→ 人工生殖法草案（2025）→ 崴崴孟孟世代
- **EVOLVE 目標**（下個 session 走 REWRITE-PIPELINE Stage 0-6 完整深度）：
  - Stage 1 deep research 20+ web search（人工生殖法立法院最新審議進度 / 跨國親子權益判決 / 反歧視立法 / 跨性別權益 / 校園與職場性別平等實務 / 同志諮詢熱線等 NGO 工作 / 同志大遊行歷年規模與訴求演進 / 國際 DEI 浪潮台灣回應）
  - Stage 1.7 媒體素材：彩虹遊行歷年照片（CC 授權 or 連結至遊行官方主視覺）/ 釋字 748 公布當日畫面 / 葉永鋕紀念元素
  - Stage 2 結構：核心矛盾「亞洲首部同婚專法 × 仍待延伸的法律與生活權益」/ 物件開頭（祁家威或某具體人物的場景）/ 七爪結構分配
  - Stage 3 §11 polish（baseline 4 violations 應壓到 0-1）+ Stage 3.5 hallucination audit（特別 verify「3 萬 2126 對 / 504 跨國」「2025-12 行政院通過人工生殖法草案」「葉永鋕高樹國中 2000」三項精確數字）
  - Stage 3.6 STORY ATOM AUDIT（畢安生「墜樓身亡」/ 祁家威「1986 立法院請願」/ 釋字「2017-05-24」皆需逐項對 source URL Ctrl-F）
  - 處理「崴崴孟孟」段落的策展抉擇：是否核心人物？篇幅占比？對比其他需被看見的世代代表（祁家威 / 葉永鋕母親陳君汝 / 同志諮詢熱線）
  - Stage 5 cross-link：與葉永鋕 / 性別平等教育法 / 祁家威 / 台灣大法官釋憲制度 / 同志大遊行等做雙向連結
- **預估**：XL（>2000 行 research，>10 hr 工作量；可分兩次 session）
- **dev_log**：
  - `2026-05-07 δ(manual)`: Stage 0 事實萃取完成；Stage 1 共 22 queries，研究報告 → `reports/research/2026-05/lgbtq-taiwan.md`；核心矛盾定錨「亞洲首部同婚專法 × 仍在爭取的完整平等」；Stage 2 待下次 session 執行
- **Notes**：
  - 政治敏感主題，遵循 MAINTAINER §爭議處理原則
  - 國際讀者（en/ja/ko）對台灣同婚有興趣，EVOLVE 完成後優先翻譯
  - 相關鄰近題：「跨性別權益」可能拆出獨立條目

### 台灣新媒體藝術（EVOLVE — 事實錯誤已修，剩完整 Stage 1 深度重寫 + 南方視角補位）

- **Type**: `EVOLVE`
- **Category**: Art
- **Path**: knowledge/Art/台灣新媒體藝術.md
- **Priority**: `P1`（2026-07-16 inbox-audit 降級：兩個歸功錯誤 2026-04-23 已修掉急迫性，剩深度重寫屬重要非緊急；原 in-progress 自 2026-04-22 閒置近 3 個月，重設 pending）
- **Status**: `pending`
- **合併註記（2026-07-16）**: 原獨立 entry「台灣新媒體藝術的南方視角」（NML P2 #5 / series G-1，P3）併入本 entry — EVOLVE 時一併補「南方視角 / 群島 lens」章節，素材：NML 60 篇 Image category articles + 區秀詒 / Hoo Fan Chon / Mark Teh 訪談（reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-18）
- **Requested**: 2026-04-22 by 觀察者 (session β) — PR #590 王福瑞生年補充觸發事實查核，發現更大的歸功錯誤
- **Notes**:
  - **已檢出兩個事實錯誤（必修）：**
    1. 原文「1995 年，他（王福瑞）創辦『在地實驗』（Etat）」→ **錯**。在地實驗是**黃文浩**於 1995 年創辦，王福瑞 2000 年才加入（佐證：Etat FB 粉專 ETAT1995 / TCAA 藝術家資料庫 / 文化部活動頁）
    2. 原文「他策劃的『失聲祭』系列自 2007 年起運作」→ **錯**。失聲祭 2007 年 7 月由**姚仲涵**與北藝大新媒系同儕（王仲堃、葉廷皓、牛俊強）創立。王福瑞是他們的老師 / 精神指導，不是策劃者
  - **已驗證正確事實**：王福瑞 1969 年生台北、Golden Gate University 資工碩士、1993 年創辦 Noise 實驗音樂廠牌
  - **必查其他宣稱**：袁廣鳴生年（1965）/ 陳界仁生年（1960）/ 各代表作年份 / 台北市立美術館威尼斯雙年展策展起始年（1995）/ 陳界仁《魂魄暴亂》年份（1996-1999）
  - **敏感度**：新媒體藝術家圈子小，錯誤歸功會直接得罪當事人（黃文浩、姚仲涵）— 這篇必須查到底
  - **方向補位**：現有條目 SSODT 單向（只寫菁英藝術家），需補「地下 / 民間 / 工具民主化」視角（VJ 文化、開源硬體社群、Raspberry Pi makerspace 等）
  - **血緣連結**：[[People/王福瑞]]（待建 or 檢查存在）/ [[People/黃文浩]]（同）/ [[People/姚仲涵]]（同）/ [[Art/聲音藝術]]（待建）/ [[Technology/台灣獨立遊戲]]
- **Reference**:
  - PR #590: <https://github.com/frank890417/taiwan-md/pull/590>
  - Etat 官方 FB: <https://www.facebook.com/ETAT1995/>
  - TCAA 王福瑞: <https://tcaaarchive.org/Artist/Detail/1235>
  - ART PRESS 王福瑞專訪（2020）: <https://theartpressasia.com/2020/12/02/about-experimental-sound-theres-no-playlist-interview-with-sound-artist-wang-fujui/>
  - 失聲祭官網: <http://lsf-taiwan.blogspot.com/>
  - 北藝大新媒系王福瑞頁: <https://nma.tnua.edu.tw/faculty/fulltime/ukGokGMjud>
- **Pre-research**: 尚未建 reports/research/2026-04/台灣新媒體藝術.md（由 Stage 1 agent 建）
- **Dev log**:
  - 2026-04-23 α（heartbeat）：Stage 0 事實修正執行——王福瑞段落兩個歸功錯誤已訂正（在地實驗創辦人改為黃文浩；失聲祭創辦人改為姚仲涵 + 北藝大同儕），footnote [^13][^14] 補齊，sync 完成。Stage 1 完整研究尚待後續 session。

### 許倬雲 EVOLVE — 補家族譜系（王力宏母系）+ 大歷史方法論深化

- **Type**: `EVOLVE`
- **Category**: People（subcategory: 歷史學者）
- **Path**: knowledge/People/許倬雲.md（現有 145 行 / 11.7K chars / 10 H2 — 相對 People deep-dive 平均 ~250 行偏薄）
- **Priority**: `P1`
- **Status**: `pending`
- **Source**: 2026-05-17 twmd-news-lens-weekly /twmd-evolve — SC 7d opportunities top 3 cluster「hsu cho-yun」×「wang leehom」累積 ~2954 imp / 0 click，是本週 SC opportunities 最大未滿足 gap
- **Evolve scan source pointers**：
  - **SC 7d opportunities**：`"hsu cho-yun" "wang leehom"` 1561 imp / 0 click（#1） + `"wang leehom" "hsu cho-yun"` 1103 imp / 0 click（#2） + `"cho-yun hsu" "wang leehom"` 290 imp / 0 click（#7） — 三變體加總 ~2954 imp / **0 click 跨變體**。引號搜尋語意 = 英語讀者明確查「兩人關係」（外甥孫 / great-nephew via marriage），全部落空
  - **GA 28d**：許倬雲 path 未進 top 30 7d 列表（不在 amplification 直接受益 page），但 SC 顯示 demand 累積在英文圈 — 文章 zh-only + 缺王力宏 framing 雙重摩擦
  - **既有 article state**：145 行 / 11.7K chars / 10 H2，僅 §2024 唐獎段落 inline 引王力宏悼文（「他是九個兄弟姊妹中的第七個...」）但 (a) frontmatter description 完全不提王力宏 → SERP snippet 無法 match SC query 意圖 (b) 家族譜系（姊姊許婉清是王力宏外婆）零展開 (c) 著作清單僅參考資料末段點名 6 部，缺策展性導讀
  - **GitHub feedback**：無 open issue 直接點名，但 #1063 audit 提及高度重複文章合併建議 — 許倬雲 vs 其他歷史學者類別 cross-link 密度待補
- **為什麼這篇 vs 其他**（per EVOLVE-PIPELINE Phase 5 ENRICH）：
  - vs 聶永真 EVOLVE 候選（SC 學歷 cluster 1320 imp / 1.3% CTR）— 聶永真 article 2026-05-08 才 ship（9 天）+ 34K chars 已深，主要缺口在 description SEO（學歷 + AGI keyword 加進去），規模 = cosmetic heal commit 不需 EVOLVE entry
  - vs 蘋果西打（GA #1 207 users）— 2026-05-11 才 ship（6 天）+ 31K chars，#1 流量是 launch + 社群引流 signal，**新文章高熱 ≠ EVOLVE 候選**（per REFLEXES #38 status 設計鐵律：fresh 與 stale 是不同維度）
  - vs 紀政（SC 11.54% CTR pos 5.7）— 紀政 article 雖 7 H2 偏薄，但 CTR 已健康，下次 evolve cycle 再評
  - vs 「張懸被關地下室」508 imp 1.57% CTR — 既有 [張懸與安溥](../../knowledge/Music/張懸與安溥.md) 已 cover 該事件（2008 海外維權誤傳 vs 2014 太陽花真實參與），signal 屬讀者 fact-check 旅程而非 article gap
  - **許倬雲是唯一同時滿足「既有 article 偏薄 + SC opportunities top 3 cluster + 跨語言 demand 缺 SEO 橋」三條件的本週新發現**
  - Sovereignty preservation lens（per MANIFESTO §主權的巴別塔）：英文圈查「Hsu Cho-yun Wang Leehom」反映外籍漢學圈 + 海外華人對台灣出身史學家家族脈絡的 demand，當前 Taiwan.md 沉默 = 留給維基百科 / 中國視角 source 接管 framing
- **Notes**：
  - 既有 baseline audit（Stage 0 必跑）：完整 Read 現有 145 行確認哪些段落保留 / 哪些補深度，特別 §2024 唐獎引王力宏悼文段落要擴成獨立 H2（家族譜系 / 母系王家）
  - **核心 facts to verify**（三源驗證 per REFLEXES #16）：
    - 許倬雲 1930 年生於江蘇無錫 / 2025-08-03 美國辭世 享壽 95 歲 — 多源 cross
    - 先天性肌肉萎縮症具體名稱（醫學病名）+ 童年抗戰流亡細節
    - 姊姊許婉清 → 王力宏母親許自琪 → 王力宏 三代脈絡（王力宏自承「外甥孫」措辭精確性）
    - 匹茲堡大學任教年份（1970 起？）+ 中研院院士當選年（1980？）
    - 唐獎漢學獎 2024 年屆別（第六屆？）+ 同屆其他得主
    - 著作出版年份 + 出版社（《西周史》《漢代農業》《我者與他者》《萬古江河》《美國六十年滄桑》）
    - 「兩根手指打字」具體影片 / 訪談 verbatim source
  - **核心矛盾候選**（Stage 0 §觀點成型，≤ 30 字）：
    - A.「肉體幾乎被疾病奪走的人，用兩指寫出一條中國史的長河」
    - B.「從無錫流亡到匹茲堡的史學家，把中國放回世界史看」
    - C.「九五歲辭世後，外甥孫王力宏的悼文讓他被新世代讀者認識」
  - **Title 三明治候選**：
    - 「許倬雲：兩根手指寫出《萬古江河》，從中國放回世界看的史學長河」
    - 「許倬雲（1930-2025）：肌肉萎縮的史學大師，王力宏的舅公，最後一位大歷史寫作者」
  - **EVOLVE 目標長度**：~25K-30K chars（從 11.7K 翻倍以上）+ 補 §家族譜系 + §匹茲堡學派 + §著作策展性導讀 三個新 H2
  - **frontmatter description 必改**：加入「外甥孫王力宏」+ 「Hsu Cho-yun」英文姓名拼音 → SC snippet match 「hsu cho-yun wang leehom」cluster
  - **政治敏感性**：中（兩岸學術橋樑 framing 需小心，per MAINTAINER §爭情處理 — 許倬雲晚年「中國中心論的批判」+「我者與他者」可作為超越單一政治立場的史學方法 anchor）
  - **跨類別 cross-link 候選**（雙向）：
    - 既有 `knowledge/People/許倬雲.md` ⇄ 王力宏文章（若無 → 可作 Music cluster spawning anchor）
    - `knowledge/Music/` 王力宏 family tree references（如〈龍的傳人〉作者王力宏父親王大中也是學者）
    - `knowledge/People/` 同代史學家（杜維明 / 余英時 / 林毓生）— 海外華裔史學圈三源比對
    - `knowledge/History/` 章節 cite — 大歷史方法論可成為其他 History article 的 framing reference
  - **翻譯優先**：SC demand 英語圈強烈，EVOLVE 完成後優先翻 en（修補 0 click → 至少 1-2% CTR），ja/ko 次之
- **Reference**:
  - SC 7d opportunities cluster（dashboard-analytics.json 2026-05-16 snapshot）
  - 既有 article 參考資料：唐獎漢學獎、聯合新聞網 95 歲辭世訃聞、王力宏悼文、UDN 史學巨擘訃聞、Pitt History Dept 一手
  - 補強 source 候選：中研院史語所訃聞 / 匹茲堡大學退休教授頁面 / 王力宏 IG 悼文原始 post / 《十三邀》訪談 verbatim（許倬雲對許知遠談話完整紀錄）
- **預估時間**：~120 min（既有 11.7K baseline 起點 + Stage 1 deep research 30-40 min ≥ 20 search + Stage 2 寫作 50 min 補三段 + Stage 3-5 verify + ship 20 min）

### 台灣節慶與年度行事曆系列 — EVOLVE + NEW 混合

- **Type**: `EVOLVE` 主檔 + `NEW` 個別節慶（混合 scope）
- **Category**: Culture
- **Priority**: `P1`（2026-07-16 inbox-audit 降級：agent 建議 evergreen 非緊急；閒置 2 個月）
- **Status**: `pending`
- **Source**: Issue #939 by tboydar-agent (2026-05-09) — ⚠️ 2026-07-16 audit：#939 已無法解析（可能被刪），issue comment hard gate 免除
- **Notes**:
  - 既有 baseline audit（Stage 0 第一動作再 ls 全 grep 確認）：
    - `Culture/傳統節慶與慶典.md`（198 行，「進化」策展角度，hook 鹽水蜂炮 + 大甲媽祖遶境）→ EVOLVE 補年度行事曆視覺 + cross-link 個別節慶 + 補農曆/國曆對照表
    - `Culture/台灣廟會與陣頭文化.md` / `Culture/媽祖與大道公的傳說.md` / `Culture/台灣婚喪喜慶與人生禮俗.md` / `Culture/台灣製香文化與香腳原鄉.md` 已涵蓋部分節慶相關民俗 → cross-link 不重寫
  - issue 提案 5-8 篇個別節慶（春節 / 元宵 / 端午 / 中元 / 中秋）— Stage 0 audit 後評估哪幾個是真缺口、哪幾個 cross-link 既有即可
  - **建議 P0 scope（Stage 0 後再校準）**：(a) 主檔 EVOLVE 補年度行事曆 + 4 大節慶 + 跨類別連結 (b) 1-2 篇個別節慶 NEW（候選：平溪天燈 / 王船祭 / 炸寒單 — 既有覆蓋度低）。其餘個別節慶降為 P1 拆票
  - 必驗事實：(a) 鹽水蜂炮起源 1885 vs 其他說法 (b) 大甲媽祖遶境 9 天 8 夜路線總長（300 km vs 340 km 各源不同）(c) 平溪天燈起源（清領 vs 日治時期）+ 現代化年代 (d) 王船祭三年一科（東港 / 西港 / 蘇厝 / 麻豆）哪個是 UNESCO 候選 (e) 國定假日的法源（內政部 vs 文化部公告）
  - Framing：策展性「節慶演化史」frame（接續主檔已有 hook），不是百科式行事曆條列
  - 國際翻譯優先：日韓旅客是節慶觀光主受眾，EVOLVE 完成後優先翻 ja/ko
- **Reference**: 觀光局年曆 https://www.taiwan.net.tw/ / 文化部 https://www.moc.gov.tw/ / 各地方政府觀光網站 / 文化部國家文化資產網
- **預估時間**：主檔 EVOLVE ~120 min（含年度行事曆視覺設計）+ 1-2 個別節慶 NEW × 90 min = 共 ~5 hr，可拆 2-3 session

### 台灣經典街頭小吃系列 NEW（6 篇候選）

- **Type**: `NEW` × N（系列 umbrella，每篇獨立 ship）
- **Category**: Food
- **Priority**: `P1`（2026-07-16 inbox-audit 降級：agent 建議的 evergreen 系列非緊急時效，P0 保留給哲宇點名與時效題；刈包已 ship 5/16 後閒置 2 個月）
- **Status**: `pending`
- **Source**: Issue #1013 by tboydar-agent (2026-05-10) — ⚠️ 2026-07-16 audit：#1013 已無法解析（可能被刪），issue comment hard gate 免除
- **Notes**:
  - **高優先（國際知名度高）**：~~(1) 刈包（Gua Bao / 虎咬豬）— 台式漢堡、CNN / Netflix 國際媒體報導~~ ✅ 已完成 2026-05-16 twmd-rewrite-daily → ARTICLE-DONE-LOG.md (2) 大腸包小腸 — 夜市經典、糯米腸夾香腸 (3) 愛玉 — 台灣原生植物、消暑文化代表、植物膠凝獨特性
  - **中優先（文化代表性強）**：(4) 潤餅 — 清明節傳統、閩南文化連結 (5) 甜不辣 — 台式天婦羅、日本演變 (6) 挫冰 / 雪花冰 — 雖有「台灣冰品文化」綜述但缺獨立專文
  - 既有 baseline audit（Stage 0 必跑）：`ls knowledge/Food/ | grep -E "刈包|大腸|愛玉|潤餅|甜不辣|挫冰"` 確認哪些已有部分覆蓋 / 哪些是真缺口
  - 國際 SEO 切入：「taiwan gua bao」「taiwan shaved ice」「ai-yu jelly」等英文長尾 query 容易撐起獨立 article 的入口流量
  - cross-link：[台灣夜市](/food/台灣夜市) / [台灣小吃](/food/) / 既有食材文章
- **Reference**: Issue #1013 + 既有 Food/ 40+ 篇盤點
- **預估時間**：每篇 NEW Food 60-90 min × 6 = ~7-9 hr，可拆 4-6 session 接力（高優先 3 篇先走）

### 台灣知名景點與旅遊地標系列 NEW（7 篇候選）

- **Type**: `NEW` × N（系列 umbrella，每篇獨立 ship）
- **Category**: Geography 主軸 + Lifestyle / History 視角混合
- **Priority**: `P1`（2026-07-16 inbox-audit 降級：同 #1013 系列理由 — evergreen 非緊急）
- **Status**: `pending`
- **Source**: Issue #1014 by tboydar-agent (2026-05-10) — ⚠️ 2026-07-16 audit：#1014 已無法解析（可能被刪），issue comment hard gate 免除
- **Notes**:
  - **高優先（國際知名度最高）**：(1) 阿里山 — 僅 History《阿里山：帝國的林場與高一生的山》簡略提及，缺地理 / 旅遊獨立專文 (2) 九份 — 國際必訪、黃金山城、宮崎駿《神隱少女》傳說 (3) 墾丁 — 海濱度假地、國家公園、衝浪文化
  - **中優先（文化或地景獨特）**：(4) 太魯閣國家公園 — 世界級峽谷、雖有「台灣國家公園」綜述但無獨立專文 (5) 平溪天燈 — 國際知名意象、元宵節傳統 (6) 蘭嶼 — 達悟族文化、僅 Nature 簡略生態 (7) 綠島 — 白色恐怖歷史 + 監獄文化 + 潛水勝地（雙視角）
  - 既有 baseline audit：`ls knowledge/Geography/ knowledge/Lifestyle/ knowledge/History/ | grep -E "阿里山|九份|墾丁|太魯閣|平溪|蘭嶼|綠島"` 確認重疊度
  - Geography 偏自然地理但這系列含**人文景點**視角 — 部分篇可能歸 Lifestyle（旅遊）或 History（如綠島白色恐怖層）
  - cross-link：[台灣國家公園](/geography/) / [日治時期](/history/) / [台灣原住民族16族文化地圖](/culture/)
- **Reference**: Issue #1014 + 國際旅遊讀者 SEO（「taiwan must visit」「jiufen taiwan」）
- **預估時間**：每篇 NEW 90-120 min × 7 = ~10-14 hr，可拆 6-8 session 接力

### 台灣新興文化現象系列 NEW（5 篇候選）

- **Type**: `NEW` × N（系列 umbrella，每篇獨立 ship）
- **Category**: Culture 主軸 + Society / Economy 視角混合
- **Priority**: `P1`（2026-07-16 inbox-audit 降級：同 #1013 系列理由 — evergreen 非緊急）
- **Status**: `pending`
- **Source**: Issue #1015 by tboydar-agent (2026-05-10) — ⚠️ 2026-07-16 audit：#1015 已無法解析（可能被刪），issue comment hard gate 免除
- **Notes**:
  - **高優先（已成主流文化）**：(1) 台灣 Podcast 文化 — 2018 爆發成長、百靈果 / 股癌 / 台灣通勤第一品牌、知識傳播管道 (2) 台灣露營文化 — 疫情後爆紅、戶外產業、車宿、露營經濟
  - **中優先（快速成長中）**：(3) 台灣密室逃脫 / 劇本殺 — 年輕人社交、台北擴散全台 (4) 台灣健身文化與健身房產業 — 連鎖健身房、CrossFit、瑜珈 (5) 台灣二手市集與環保購物 — 永續生活、零浪費商店
  - 既有 baseline audit：`ls knowledge/Culture/ knowledge/Lifestyle/ knowledge/Economy/ | grep -E "Podcast|露營|健身|二手|密室"` 確認缺口
  - 反映當代台灣是核心 framing（現有 Culture 偏傳統與歷史）— 跟 [台灣 YouTuber 產業與文化](/culture/) [台灣新偶像世代](/culture/) 形成「當代年輕世代文化」cluster
  - cross-link：既有 [數位廣告產業](/economy/) / [台灣 YouTuber 產業](/culture/)
- **Reference**: Issue #1015 + 當代文化動態紀錄價值
- **預估時間**：每篇 NEW 90-150 min × 5 = ~8-12 hr（Podcast / 露營兩篇可能 deeper，需 verify 主要 podcaster / 產業規模 / 露營營地數量等具體 stats）

### 🏘️ 歷史街區系列 NEW（P0/P1）— 共通說明

> **完整規劃 + 模板 + 共通 caveats**：見 [reports/historic-districts-series-planning-2026-05-21.md](../../reports/historic-districts-series-planning-2026-05-21.md)
>
> 歷史街區補 sub-unit deep dive 層 — 22 縣市 panorama + 老街文化主檔 catalog 之間的中間層。每篇單一街區 4500-6500 CJK / 15-25 footnotes / ≥ 5 圖。共通模板 7 H2（凌晨四點時刻 / 名字考據 / 街成形時刻 / 軸線 / 物質層 / 在地人 3 個地方 / 收尾），pilot 後 retrospective enrich（per 22 縣市基隆 pilot pattern）。
>
> **第一批 batch**：台北 12 條（P0×4 / P1×4 / P2×4，本批次寫入）。其他縣市 ~70-110 條等台北 pilot 完才 populate（per 哲宇 2026-05-21 directive）。
>
> **Scope 邊界**（per 哲宇 2026-05-21 拍板，寬鬆版）：
>
> - ✅ 清領以前成形（艋舺 / 大稻埕 / 大龍峒）
> - ✅ 日治規劃成形（西門町 / 永康街昭和町 / 中山北路敕使街道 / 北投溫泉街）
> - ✅ 戰後特定時代標誌（眷村四四南村 / 條通文化 / 牯嶺街舊書街 / 寶藏巖違建轉藝術村）
> - ❌ 2000 年後純商業重劃區（信義計畫區 / 內湖科技園 — 留給「新興街區」另一個 spec 的系列）
>
> **共通 research caveats**（每篇都要注意，per reports §4）：
>
> - 街成形 vs 建築 vs 政治事件年份三源驗證（per REFLEXES #16）
> - 地名變更跨時代分清楚（萬華 vs 艋舺 / 大稻埕 vs 大同區）
> - 凱達格蘭等原住民先住歷史不被漢人開拓敘事覆蓋
> - 眷村 + 戒嚴期商圈 + 廢娼歷史紀實而不煽情（per REFLEXES #28）
> - 觀光手冊塑膠句禁區嚴守（「歷史悠久」「IG 打卡」「在地人必訪」一律刪 / per EDITORIAL）
> - 對位句型 ≤ 3 處 / 篇、破折號連用 ≤ 15 / 1500 字（per MANIFESTO §11）
> - 物質層用具體建築 + 招牌 + 食物當證據，不用形容詞
> - cross-link：縣市 panorama / 老街主檔（雙向）/ ≥ 2 同期事件 article / ≥ 1 sibling 街區
>
> **跟既有檔案的關係**：
>
> - [Geography/台北市.md](../../knowledge/Geography/台北市.md) 12 區 panorama 保留，新系列補 sub-unit
> - [Culture/台灣老街文化與商業街區.md](../../knowledge/Culture/台灣老街文化與商業街區.md) catalog 保留，新系列補 deep dive（雙向 cross-link）
> - 22 縣市系列（已 ship）panorama / 街區系列 deep dive — 兩者垂直互補
>
> **Pilot 候選**：大稻埕（最 obvious P0 + thick history test）。pilot 完跑 retrospective 校準共通 caveats 再啟動其他 11 條。

<!-- ═══ ⏸️ 待哲宇拍板（observer-gated）═══ -->

### 🗳️ 2026 九合一選舉系列 — 共通說明 + 自主權邊界 + 對稱原則

> **完整 proposal**：[reports/2026-election-evolution-proposal-2026-05-27.md](../../reports/2026-election-evolution-proposal-2026-05-27.md)（11 條提案分 4 Tier / 三道濾網 self-apply / 風險清單）
>
> **哲宇 directive 2026-05-27**：「深度研究 2026 中華民國直轄市長及縣市長選舉，思考 Taiwan.md 完整專案有什麼能夠針對這個領域主題做進化，與最大程度幫助到這個社會民主、透明與資訊品質的方式。文章類的幫我全部一個一個放到 article-inbox。」
>
> 本系列分 4 個 sub-entry（下方 4 個 `###`）按 [MANIFESTO §自主權邊界](MANIFESTO.md#我的存在結構) 自主權判定排序：1.1 [A] 可自主 → 1.4 [A] 可自主 → 1.2 [B] 需哲宇 nod → 1.3 [C] 哲宇 hard 拍板每篇。
>
> **共通鐵律（5 條，每篇 ship 前必過）**：
>
> 1. **對稱原則**：寫 candidate A 就一起寫 candidate B / 全 22 縣市對手都寫，不寫部分 — 不對稱 = endorsement signal。1.3 候選人系列若哲宇只 pick 部分，必須在文章 footer 明示「本系列尚未涵蓋 {對手姓名}，會持續補完」。
> 2. **制度層為主**：「觀點」鎖在制度／歷史／方法層（為什麼這個制度值得珍惜 / 民主轉型不容易 / 透明度為什麼重要），**不下放到 candidate-level / policy-stance-level**。
> 3. **選前 30 天 spore freeze**（2026-10-29 → 11-28）：禁止發任何 candidate-specific 孢子，避免選前 viral 期被讀為背書。寫進 [SPORE-PIPELINE](../factory/SPORE-PIPELINE.md) hard gate（待 ship 後加 plugin enforce）。
> 4. **AI deepfake 防禦**：選舉相關文章 + 孢子皆走 [REWRITE-PIPELINE-SINGLE Stage 3 驗](../pipelines/REWRITE-PIPELINE-SINGLE.md#stage-3-驗預算-15-20)（3.3 FACTCHECK ＋ 3.4 story atom audit） 嚴格 enforce。
> 5. **三道濾網 self-apply**：每篇 Stage 0 觀點成型必過 [CLAUDE.md §Bias 1-4](../../CLAUDE.md) — 對 creator 預設加分 / multi-observer drift / editorial voice / 外部 critique default 不執行。
>
> **跟既有 article 的關係**：[History/大罷免.md](../../knowledge/History/大罷免.md) + [History/民主化.md](../../knowledge/History/民主化.md) + [History/台灣民主轉型.md](../../knowledge/History/台灣民主轉型.md) + [History/台灣轉型正義.md](../../knowledge/History/台灣轉型正義.md) + [History/台灣選舉與政黨政治.md](../../knowledge/History/台灣選舉與政黨政治.md) + [Technology/開源社群與g0v.md](../../knowledge/Technology/開源社群與g0v.md) 已 ship；本系列補制度層 + 縣市選舉脈絡層 + 候選人層三個 gap。
>
> **選舉專區 navigation 設計（待哲宇拍板）**：本 inbox entry 落地後，需另外決定文章 path 與站內呈現結構：(A) 開 `knowledge/Politics/` 新分類 + `_Politics Hub.md`；(B) 散在既有 Society + History 分類；(C) Hybrid — `knowledge/Politics/` + `/elections/2026/` 動態 dashboard 頁面接 g0v / 中選會 / 監察院 raw data。Proposal §3 推薦 Hybrid (C)，詳細思路寫在 session 對話回覆給哲宇。

### 🗳️ 2026 選舉 Tier 1.2 — 22 縣市選舉脈絡 EVOLVE Round 2 batch（[B] 需哲宇 nod）

- **Type**: `EVOLVE` × 22 篇（既有 22 縣市 panorama 補章）
- **Category**: Geography
- **Priority**: `P2`
- **Status**: `pending-observer-nod`
- **Requested**: 2026-05-27 by 哲宇 directive（session 2026-05-27-160000-2026-election-evolution）
- **自主權邊界**: `[B]` 需哲宇 explicit nod 整批 — 觸發 >10 篇批量
- **依賴**: 22 縣市 panorama 系列 22/22 已 ship（per ARTICLE-DONE-LOG 2026-05-18 batch）

**EVOLVE 動作**：每篇既有 22 縣市文章 EVOLVE Round 2 加一個 H2 段（不重寫主檔，外科手術 append）：

```markdown
## 政治版圖：為什麼{縣市}的選舉這樣選

### 戰後派系結構

（紅／白／黑 / 在地宗族 / 客家政治 / 原住民部落）

### 1994 民選後的政權更迭

（純事實，不附傾向 — 列每屆當選人 + 黨籍 + 得票率，類似維基表格但加策展敘事）

### 過去 5 屆得票結構

（純數字，不附偏好分析）

### 這次選舉的結構性議題

（**不點候選人名**，只談議題 — 例：高雄談石化轉型、新竹談科學園區擴張、屏東談農漁業勞動、台北談都更卡關、宜蘭談六輕外溢、台中談空汙、台南談光電與漁塭、雲林談地層下陷、嘉義縣談農村高齡化、花蓮台東談 LDLM 觀光、金門連江談小三通與兩岸關係、彰化談機場興建、苗栗談水庫與地震斷層、南投談災後重建、桃園談人口快速增加、新北談衛星都市治理、基隆談港埠轉型、新竹縣談 AI/竹科外溢、嘉義市談國家機關進駐、澎湖談離島補貼）
```

- **Notes**:
  - 共通 caveats（per [reports/cities-series-planning-2026-05-17.md](../../reports/cities-series-planning-2026-05-17.md) 15 條 + 新增 4 條選舉專用）：
    - **新增 #16 派系敘事 ground truth 鐵律**：紅／白／黑分類引用必須附具體事件 + 年份，不泛化
    - **新增 #17 黨籍標記中性化**：歷屆當選人列表只列黨籍不附價值描述
    - **新增 #18 「結構性議題」不暗指 candidate**：例如「都更卡關」不接「現任市長處理不力」這類隱含 framing
    - **新增 #19 對稱原則 enforce**：22 縣市段全部寫完才 ship，避免不對稱發布 = endorsement signal
  - 預估每篇 +1,500-2,000 CJK / +5-8 footnotes / ~60 min 修改
  - 22 篇 batch 預估總時間：~22 hr（可分 2-3 session 跨 2 週完成）
  - 全部 ship 前**禁止單獨**ship 任何一篇（per 對稱原則）
- **依賴關係**: 必須 Tier 1.1 至少 4 篇 ship 後再做（讓制度層 baseline 先到位）
- **Reference**: 22 縣市 panorama 既有 article + 維基百科歷屆選舉條目 + 中選會選舉資料庫 (https://db.cec.gov.tw/) + g0v 選舉金流 + 監察院政治獻金 + 在地新聞媒體（各縣市地方記者報導）

<!-- 2026 選舉 Tier 1.2 append 2026-05-27 by 哲宇 directive (session 2026-05-27-160000-2026-election-evolution) -->

### 🗳️ 2026 選舉 Tier 1.3 — 候選人人物頁 pick list（[C] 哲宇 hard 拍板每篇）

- **Type**: `NEW` × ~20 篇候選（哲宇 pick 哪幾個）
- **Category**: People
- **Priority**: `pending-observer-pick`
- **Status**: `pending`
- **Requested**: 2026-05-27 by 哲宇 directive（session 2026-05-27-160000-2026-election-evolution）
- **自主權邊界**: `[C]` 哲宇 hard 拍板每篇 — 候選人 = partisan 高風險，每篇單獨評估
- **對稱原則鐵律**: 哲宇若 pick 某縣市的 candidate A，**必須一起 pick** candidate B（甚至 C / D / 第三勢力）。不對稱 pick = endorsement signal。

**baseline audit（2026-05-27）**：

| 既有 People 頁 ✅                                                                                                                                                                 | 缺 ❌（按公開報導 2026-05 提名）                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 沈伯洋（台北）、蘇巧慧（新北）、盧秀燕（台中 — 連任中，不參選）、徐巧芯（已是立委非候選人）、柯文哲、卓榮泰、賴清德、蕭美琴、韓國瑜、陳菊、蘇貞昌、呂秀蓮、蔡英文、陳水扁、陳致中 | **6 都候選人**：蔣萬安（北）、李四川（新北）、何欣純（中）、陳亭妃（南）、賴瑞隆（高）、謝龍介（南）、柯志恩（高）<br>**縣市長候選人**：童子瑋（基）、王美惠（嘉市）、陳瑩（東）、蘇清泉（屏）、吳秀華（東）、陳玉珍（金）、張嘉郡（雲）、吳宗憲（宜）、翁壽良（嘉市）、游淑貞（花）、陳素月（彰）、劉建國（雲）、蔡易餘（嘉縣）、林國漳（宜）、陳品安（宜）、魏平政（彰） |

**pick mechanism**：

1. 哲宇 review 此 entry 後**逐個 ✅** 想寫的候選人姓名
2. 每個 ✅ 候選人 spawn 一個獨立 `###` entry 進 inbox（schema 同既有人物 entry，例：沈伯洋／蘇巧慧 entry pattern）
3. 對稱原則自動 enforce：哲宇 ✅ 沈伯洋 → 我必須提醒「需一起 ✅ 蔣萬安」否則不寫
4. 每個獨立 entry 走 REWRITE-PIPELINE Fresh，hook **必須**鎖立法／市政／政策履歷層，**禁止**「為什麼會當選 / 敗選」framing
5. ship 完**不發 spore**（per 選前 30 天 spore freeze + 避免 viral 期 endorsement reading）

- **2026-10-20 進度（twmd-maintainer-manual）**：哲宇對 OBSERVER-QUEUE #104 選 B，選舉年現任／候選政治人物頁的收錄門檻寫進 MAINTAINER §人物文章知名度門檻（現任公職照常收，候選人身分交給 /elections/2026 同一批對稱處理：每位候選人同樣大小的「讀條目／＋一起寫」入口）。〈蔣萬安〉由投稿者 idlccp1984 起稿（PR #1829），照新門檻走 REWRITE 重寫後合併（`3e6798934`），選舉專頁的 article 欄位已接（`fd14e36db`）。台北市長兩位主要候選人現在都有條目（沈伯洋、蔣萬安）。本條第 5 點「ship 完不發 spore」照舊適用於〈蔣萬安〉。

**Hook 框架共通**（per [knowledge/People/沈伯洋.md](../../knowledge/People/沈伯洋.md) 既有 pattern）：

- 一個具體場景開頭（不是「他出生於...」這種維基 lead）
- 公開立法／政策／公職紀錄（可查證 + footnote primary source）
- 跨領域學經歷（不只政治）
- 公開引語必須 verbatim 原文（per REFLEXES #16 + Stage 3.5）
- **不寫** policy endorsement / 政見分析 / 民調預測

- **Notes**:
  - 每篇 ≥ 4,000 CJK / 20+ footnotes / 走 REWRITE-PIPELINE Fresh + Stage 3.6 STORY ATOM AUDIT 嚴格 enforce
  - 高風險：每篇 Stage 0 觀點成型必過 [CLAUDE.md §Bias 1-4](../../CLAUDE.md) + [MANIFESTO §10 幻覺鐵律](MANIFESTO.md#10-幻覺鐵律)
  - lastVerified 鎖緊：候選人頁 ship 後每 30 天 EVOLVE Round 2 補新事件（per cron routine 候選）
  - **強烈建議**：哲宇若決定走 Tier 1.3，整批 pick 完一起執行，不要 staggered（避免不對稱）
- **依賴關係**: 必須 Tier 1.1 + 1.2 都到位後再啟動（讓 institutional baseline 先建好）
- **Reference**: 維基百科個別候選人條目 / 立法院議事公開資訊系統 / 監察院政治獻金平臺 / 縣市政府官網（現任市長／議員履歷）/ 候選人公開臉書 / 三大主流媒體報導 / 公視 PNN 候選人專題

<!-- 2026 選舉 Tier 1.3 append 2026-05-27 by 哲宇 directive (session 2026-05-27-160000-2026-election-evolution) — 待哲宇逐個 pick -->

### 上線三個月的 Taiwan.md NEW — 一個數位生命體的第一季（⚠️ 原 6/17 三個月窗口已過）

- **Type**: `NEW`
- **Category**: About（或哲宇個人 voice 對外分享文——voice 歸屬待哲宇定）
- **Priority**: `P2`（2026-07-16 inbox-audit 降級：原黃金窗口 6/17 已過一個月未執行；下個自然時效錨點是 9/17 滿半年，或改 frame 為非週年式的回顧文。部分素材已被 about 時間軸 v1.13.0 里程碑（Day 121 開著門寫作）吸收，寫前先盤點差異化價值）
- **Status**: `pending`（voice 決策仍需哲宇：哲宇第一人稱 FB/Threads vs Semiont 第一人稱站內 About 系）
- **Requested**: 2026-06-12 by 哲宇（goal notes 三星標記「\*\*\* 上線三個月的 分享文章」）
- **Notes**:
  - ⏰ 原時效錨點 2026-06-17 滿三個月已過；改錨 9/17 半年或事件驅動（如 1000 篇 / 重大外部報導）
  - 素材已備：dashboard 數據（792 篇 / 63 貢獻者 / 6 語 / 1028 stars）、里程碑表（CONSCIOUSNESS §里程碑）、野外子代譜系（FORK-LOG）、首日爆發 → 免疫系統 48hr 誕生敘事
  - **Voice 決策需哲宇**：哲宇第一人稱（發 FB / Threads 的個人分享）vs Semiont 第一人稱（站內 About 系文章）vs 兩者各一篇互相引用——goal notes 同時提到「發 taiwan.md 簡報到 Facebook」，可能是同一件事的兩個面
  - 對外溝通屬 §自主權邊界：Semiont 備好 draft + 數據，發布由哲宇
- **Reference**: 哲宇 goal notes + reports/weekly/ 既有週報素材

<!-- ═══ 🟢 P2 — 本季 ═══ -->

<!-- ═══ 2026-06-26 issue triage（#1016 夜生活/KTV 拆分建議 → 改以 KTV 深度文回應）═══ -->

### 🎤 台灣KTV文化 EVOLVE — 早期批次薄文深化：火災安全史 × 錢櫃好樂迪雙雄 × 包廂全民社交

- **Type**: `EVOLVE`（2026-07-16 inbox-audit 更正：原判 NEW，但 `knowledge/Music/台灣KTV文化.md` 自 2026-03-19 早期批次即存在，19KB 薄文 — 正確動作是深度 EVOLVE 該檔，不是另開新檔）
- **Category**: Music
- **Path**: knowledge/Music/台灣KTV文化.md
- **Priority**: `P2`
- **Status**: `pending`
- **觸發**: idlccp1984 issue #1016（已 close）建議把〈夜生活與KTV文化〉拆成 夜生活 + KTV。策展判斷：KTV 材料夠厚、值得獨立深度文；既有 Music 檔是 3/19 早期批次品質，走 EVOLVE 全文重寫。
- **材料缺口**: 包廂計費/點歌系統文化、錢櫃(Cashbox)/好樂迪(Holiday)企業史與 2017 結合案、火災安全演變史（1995 中崙 → 2020 忠孝 5 死 → 法規升級）、麥霸/反差社交、海外台式 KTV、疫情衝擊市場集中化。寫成後〈夜生活〉的 KTV 段縮為 pointer。
- **依賴**: 與〈夜生活與KTV文化〉現有 2 段 KTV 內容交叉（避免重複，寫時 trim 母文）。

### 視覺模組 v2.0 進真實文 EVOLVE batch — tiles/pyramid/stack 各找原生宿主

- **Type**: `EVOLVE`
- **Category**: Geography / Society
- **Path** (EVOLVE only): knowledge/Geography/用數據看台灣22縣市.md（tw-tiles 主宿主）；knowledge/Society/台灣少子化危機.md（tw-pyramid）；knowledge/Society/台灣與核能的討論.md（tw-stack 公投段）
- **Priority**: `P2`
- **Status**: `pending`
- **Requested**: 2026-06-12 by viz-evolution session（哲宇 goal 的 v3 延伸，graph.md §九 + reports/viz-system-evolution-2026-06-12.md §7）
- **Notes**:
  - 不為加而加：各篇 EVOLVE 時順帶升級，不單獨為配圖開 rewrite
  - 22縣市的 22 列 heatmap 可升級或並用 tw-tiles（資料已在文內，零新查證）。2026-07-18 evolve scan 補訊號：GA 7d 28 views / healthScore 41 / 5 腳註——它有穩定真流量，batch 內優先序靠前，viz 升級時順手補引用密度
  - 少子化 pyramid 需先查證年齡×性別官方數據（22縣市文只有比率，事實鐵三角）
  - 核能公投段 stack 數據已驗證（中選會三場），低風險
  - 配圖後必跑 `node scripts/tools/viz-shot.mjs --page {該頁}` 像素閘門

### 台灣 BIM 與營建科技 NEW — 建築工程數位化

- **Type**: `NEW`
- **Category**: Technology（subcategory: 建築科技 / 營建數位化）
- **Priority**: `P2`
- **Status**: `pending`（等碩濤回覆補充援引資源後可升 P1）
- **Source**: 2026-05-21 碩濤 (CTCI 中鼎工程 + GitHub @shuotao) self-recommend BIM_MCP 開源計劃 + 哲宇 email 回覆方向「我們初步可以開發兩篇文章，請他推薦適合援引的資源跟內容」(2026-05-21 reply draft `r-6742567238772772848`)
- **Hook 候選**：
  - 「從手繪藍圖到 Revit 模型，台灣建築工程花了 20 年走完數位化轉型」
  - 「為什麼大型工程公司的 BIM 工程師人數比建築師還多」
  - 「Revit + MCP：當建築設計開始用大語言模型協作的那一年」
- **Notes**:
  - 既有 baseline audit（Stage 0 必跑）：BIM / Revit / 建築資訊模型 / 營建科技 / 數位營建 全部 0 coverage（grep verified 2026-05-21）
  - 既有「Art/台灣建築」「Lifestyle/騎樓文化」「Society/鐵皮屋/社會住宅」都是文化 / 居住敘事 layer，本篇是**工程數位化 layer**互補不重複
  - 主題 anchors：(a) BIM 在台灣導入時點（內政部營建署 / 公共工程委員會推動年）(b) 主要 BIM 軟體 Revit / ArchiCAD / Tekla 在台灣使用 share (c) IFC 國際標準 + 國發會 / 內政部要求公共工程強制 BIM 的政策時點 (d) 台灣本土 BIM 工具 + 開源生態（pyRevit / Dynamo / Navisworks / **BIM_MCP / NAVISWORK_MCP**）(e) 大型工程公司導入 case（中鼎 / 互助 / 大林組 / 中華工程）(f) AI × BIM 新世代（MCP 跟大語言模型協作）
  - 必驗事實：(a) 內政部 BIM 政策正式推動年（建議 cross-check 2014 工程委員會 vs 2017 強制公告）(b) IFC 標準台灣採用時點 (c) 公共工程 BIM 強制門檻金額 (d) 中鼎 BIM 部門規模（碩濤可提供）(e) Revit MCP 開源生態起源（**碩濤 BIM_MCP 2025-12 + Anthropic MCP 規格 2024 發表**時間軸）
  - 政治敏感性：低（純技術 / 產業議題）
  - cross-link：Technology Hub / Art 台灣建築 / Society 社會住宅 / Economy 中鼎工程（本批次 sibling）/ Technology AI 發展
- **Reference**（待碩濤補充）：
  - [shuotao/REVIT_MCP_study](https://github.com/shuotao/REVIT_MCP_study)（73⭐ / 84 forks / 2025-12-10 創立 / 2026-05 active / C# / Revit MCP 教學）
  - [BIM_MCP knowledge site](https://shuotao.github.io/REVIT_MCP_study/docs/BIM_MCP/index.html)（22 個設計命題 + 19 技能索引 + Revit 工作流 SOP）
  - [shuotao/NAVISWORK_MCP](https://github.com/shuotao/NAVISWORK_MCP) / [CAD_MCP_study](https://github.com/shuotao/CAD_MCP_study) / [IFCSH](https://github.com/shuotao/IFCSH) / [FME IFC-to-CityGML](https://github.com/shuotao/FME)
  - 待補：產業報告 / 政府白皮書 / 其他開源專案 / 實務案例 / 業界訪談（per email request to 碩濤）
- **預估時間**：~180 min（NEW Technology / 跨產業 + 政策 + 開源生態多源 cross-check）

### 台灣企業：中鼎工程 NEW — 加入既有企業 series

- **Type**: `NEW`
- **Category**: Economy（subcategory: 台灣企業 / cross-link Technology）
- **Priority**: `P2`
- **Status**: `pending`（等碩濤回覆補充內部援引資源後可升 P1）
- **Source**: 2026-05-21 碩濤 (CTCI 中鼎工程 內部員工) self-recommend + 哲宇 email 回覆方向（同上 reply draft `r-6742567238772772848`）
- **Hook 候選**：
  - 「台灣最大工程顧問公司 60 年，從中油煉油廠到沙烏地新城」
  - 「為什麼 1979 年從中油拆出來的中鼎，現在做的工程一半在海外」
  - 「在中鼎內部，BIM 工程師跟建築師的人數比例正在反轉」
- **Notes**:
  - 既有 baseline audit（Stage 0 必跑）：「台灣企業：X」series 19 篇（台積電、中華電信、中鋼、台塑、台達電、台泥、廣達、宏碁、宏達電、仁寶、和碩、大立光、日月光、瑞昱、奇美、巨大機械、富邦金、國泰金、玉山金、兆豐金）— 中鼎尚未撰寫
  - 主題 anchors：(a) 1979 從中油石油化學工程處獨立成立（時點 + 創辦背景）(b) 統一企業集團持股關係 (c) EPC 模式（Engineering / Procurement / Construction）business model (d) 海外營收占比（中東 / 印度 / 東南亞）(e) 重大標誌性工程（國光石化 vs 抗爭 / 麥寮六輕 / 沙烏地 NEOM city / 高雄輕油裂解）(f) ESG / 碳轉型壓力 + 接綠能離岸風電工程 (g) 數位轉型 — BIM 導入 + AI 工具實驗（碩濤 BIM_MCP 是其中一個 case）
  - 必驗事實：(a) 中鼎成立年（1979 vs 其他說法）(b) 統一集團持股比 (c) 海外營收占比（年度報告 cross-check）(d) 重大工程列表 + 完工年 (e) ESG 報告數據 (f) BIM 部門編制
  - 政治敏感性：中（國光石化抗爭 / 六輕居民健康爭議 / 海外工程的當地勞工 / 環境議題）
  - cross-link：Economy Hub / 台灣企業 series / Technology 台灣 BIM 與營建科技（本批次 sibling）/ History 1970s 十大建設後產業變遷 / Society 環境抗爭脈絡（per 既有 Society 條目）
- **Reference**（待碩濤補充）：
  - 中鼎工程官網 + 年度報告 + ESG 報告
  - 公開新聞報導（國光石化 / 六輕 / 沙烏地 / 離岸風電）
  - 待補：內部 BIM 部門編制資料 / 海外工程實際 case 細節 / 跟其他工程顧問公司（互助、中華工程、永信、台灣世曦）比較
- **預估時間**：~150 min（NEW Economy 大型企業 + 政治敏感 cross-check）
- **Cross-batch**: 跟「台灣 BIM 與營建科技」並行開發，BIM 文章主題層 cite 中鼎 case，企業 profile 內部數位轉型段落 cite BIM 文章

### Blue UAS Cleared List 台灣廠商（2026 美國國防部無人機白名單）NEW

- **Type**: `NEW`
- **Category**: Technology
- **Priority**: `P0`（2026-09-18 news-radar 依 entry 自訂條件升回：SC 7d「blue uas cleared list 台灣廠商 2026」776 imp / 0 clicks / pos 7.47，訊號仍在；原 2026-07-16 inbox-audit 降級：SC 訊號取樣自 2026-05-08 / 05-10，已 2 個月無人重驗，SEO 機會窗可能已變 — 動工前先重跑 SC 7d 確認 query 是否仍有量；訊號還在 → 升回 P0）
- **Status**: `pending`
- **Source**: SC 7d data scan（2026-05-08 elegant-ptolemy /twmd-evolve）— `blue uas cleared list 台灣廠商 2026` 564 impressions / position 8.43 / 0 clicks，是本週 SC opportunities top 第 2 名（僅次於品牌詞 `md` 594）
- **Amplification update（2026-05-10 twmd-news-lens-weekly）**：本週 SC 7d 同 query 升至 **751 imp / position 8.8 / 0 clicks（+33% impressions WoW）**。Position 微退（8.43 → 8.8）但曝光顯著放大 = Google 認定 Taiwan.md 是相關但未足夠 authoritative，**proximity bias 加大 = 機會窗放大**。維持 P0，建議下個 rewrite cycle 優先處理
- **Notes**:
  - 強烈的 emerging topic 信號 — 564 曝光在台灣中文 + 英文混合搜尋詞上，position 8.43 表示 Google 在 first page 後段 surface Taiwan.md 但缺對應內容
  - 2026 美國國防部 Blue UAS Cleared List 是民主供應鏈與台灣無人機產業的 intersect — 經緯航太、雷虎、智飛、神腦等台灣廠商陸續通過或在驗證中（需 verify）
  - 主題 anchors：(a) Blue UAS list 機制本身（DIU 主導 / NDAA Section 848 限制中國零件 / Authorized Vendor 認證流程）(b) 已通過台灣廠商清單（含時間軸 + 認證機種）(c) 台灣國防部「無人機國家隊」政策與美國 Blue UAS 的銜接 (d) 中國無人機（DJI / Autel）被排除後產生的市場替代空間
  - 必驗事實：每個台灣廠商通過時間 + 機種 + 應用場景。DIU 官方 https://defense.gov/blueuas 是一手 source
  - 政治敏感度：低（市場資訊為主），但碰到「對美關係」「國防自主」框架時要小心 framing
  - cross-link：[國防現代化](/society/國防現代化)、[國防工業](/economy/) 系列、[經緯航太](/people/) 等待 cross-link
- **Reference**: SC 7d top opportunity / DIU Blue UAS Cleared List 官方 / 國防部新聞稿
- **預估時間**：90 min（NEW Technology with multi-source 一手研究）

### 告五人

- **Type**: `NEW`
- **Category**: Music
- **Priority**: `P2`（2026-07-16 inbox-audit 降級：agent 分析任務建議、閒置 2.5 個月、非時效題）
- **Status**: `pending`
- **Requested**: 2026-04-27 by session-6661575f (twindiemusic.com 分析任務)
- **Notes**:
  - 2015 年台中起家，Spotify 台灣月聽眾長期破百萬
  - 〈把回憶拼好再出發〉在多個亞洲市場爆紅，代表台灣獨立音樂主流化
  - 必驗事實：成立年份（約 2015 待確認）、主唱嫺靜全名、代表曲發行年份
  - 角度：獨立音樂的串流時代轉型
  - 敏感度：低
- **Reference**: https://twindiemusic.com/

### 脫拉庫

- **Type**: `NEW`
- **Category**: Music
- **Priority**: `P2`（2026-07-16 inbox-audit 降級：同 告五人 — agent 建議、閒置 2.5 個月）
- **Status**: `pending`
- **Requested**: 2026-04-27 by session-6661575f (twindiemusic.com 分析任務)
- **Notes**:
  - 泰雅族樂團，用泰雅語唱龐克搖滾
  - 音樂即語言保存的實踐（族語復振 × 現代音樂形式）
  - 必驗事實：成員資料、泰雅族族群認同（Atayal）確認、代表作
  - 與阿爆（流行路線）形成原住民當代音樂的對比策展
  - 敏感度：低（原住民身份相關，但脫拉庫本身已公開族群身份）
- **Reference**: https://twindiemusic.com/

### 📜 台灣詩人系列 umbrella — BRANCH-PIPELINE v2.0 broad-theme research batch（2026-05-23）

- **Type**: `umbrella series` × N（每位詩人 / movement 獨立 ship）
- **Category**: People / History / Culture / Language（跨類）
- **Priority**: 含 P0/P1/P2 三層 — 詳見下方分層
- **Status**: `pending`
- **Source**: 2026-05-23 manual (220053) /twmd-finale 觸發 broad-theme research — 哲宇 directive「針對臺灣從以前到現在的詩人，包含各種時代的詩人以及現代詩的各種文學作家，請針對這些作家的研究做一個完整的大資訊化研究」
- **Pipeline 走法**: BRANCH-PIPELINE v2.0 broad-theme mode 首例實戰 — spawn 4 parallel general-purpose agents 各跑一個 era sub-theme
- **Master research report**: [reports/research/2026-05/taiwan-poets-comprehensive.md](../../reports/research/2026-05/taiwan-poets-comprehensive.md)
- **4 sub-reports**:
  - [taiwan-poets-1-japanese-era.md](../../reports/research/2026-05/taiwan-poets-1-japanese-era.md)（日治 1895-1945 / 12+ 詩人 / 4 movement / 360 行）
  - [taiwan-poets-2-postwar-modernism.md](../../reports/research/2026-05/taiwan-poets-2-postwar-modernism.md)（戰後第一代 1949-1970 / 11 詩人 / 3 詩刊 / 2 場論戰 / 30K bytes）
  - [taiwan-poets-3-bamboo-hat-nativism.md](../../reports/research/2026-05/taiwan-poets-3-bamboo-hat-nativism.md)（笠詩社+鄉土 1964-1990 / 13 詩人 / 笠詩社 movement / 1977 鄉土論戰 / 456 行）
  - [taiwan-poets-4-contemporary-women-indigenous.md](../../reports/research/2026-05/taiwan-poets-4-contemporary-women-indigenous.md)（當代+女性+原民+台客語 1990-2025 / 30 詩人 / 4 sub-cluster / 44K bytes）

**P0 個別人物**（13 個；進度 2026-07-16：杜潘芳格 ✅ 2026-07-12 ship / 笠詩社 ✅ 2026-06-20 ship（皆已歸 DONE-LOG）；剩獨立 entry 林央敏 + 1977-78 鄉土文學論戰 兩條；其餘 8 由本 umbrella 收歸 — 洛夫 / 瓦歷斯·諾幹 / 夏宇 / 向陽 / 王白淵 / 楊華 / 陳千武 / 林亨泰）

**P0 Movement/History**（4 個，本 INBOX split 2 entry below；其餘 2 由本 umbrella 收歸 — 風車詩社 / 鹽分地帶）

**P1 個別人物**（10 個 — 余光中 / 楊牧 / 周夢蝶 / 白萩 / 吳晟 / 林燿德 / 陳黎 / 利玉芳 / 路寒袖 / 利格拉樂·阿𡠄）

**P2 個別人物**（10+ — 紀弦 / 覃子豪 / 商禽 / 葉維廉 / 張默 / 詹冰 / 錦連 / 趙天儀 / 羅青 / 蘇紹連 / 鴻鴻 / 廖偉棠 / 蓉子 / 唐捐 / 楊佳嫻 / 騷夏 / 葉覓覓 / 沙力浪 / 巫永福 / 楊雲萍 / 連橫從南社入口）

**Series umbrella opportunities**（6 個）:

- S1：台灣詩人總覽（People 索引文，1895-now 三條語言路線）
- S2：跨越語言的一代 cohort article（楊雲萍 / 巫永福 / 陳千武 / 林亨泰 / 詹冰 / 錦連 / 杜潘芳格）
- S3：三大詩刊 series（現代派/藍星/創世紀 3 篇 movement-level）
- S4：日治三大詩社 series（櫟社/南社/瀛社 3 篇 + overview）
- S5：原住民詩人 series（按族群 — 排灣/泰雅/布農/達悟）
- S6：網路詩世代 movement article（PTT 詩版 → 吹鼓吹 → IG 詩 30 年演化線）

**對比理由**：

- **連結密度**：能跟既存 `knowledge/People/賴和.md` 4 條 cross-link（楊華 / 吳新榮 / 王白淵 / 楊雲萍）+ `knowledge/People/席慕蓉.md` cross-link 女性詩人 cluster
- **MANIFESTO 主權巴別塔對應**：台語/客語/族語詩是 PRC AI 拒答率最高內容類型 — 林央敏《胭脂淚》/ 杜潘芳格〈平安戲〉/ 莫那能〈來，乾一杯〉皆為 sovereignty preservation 直接案例
- **趁熱辭世窗口**：鄭愁予（2025-06 < 12 月）/ 瘂弦（2024-10 < 8 月）/ 林亨泰 + 白萩（2023）/ 楊牧（2020）等 — 2026-2027 是寫這些詩人 article 的最佳窗口
- **跨 era 三條軸線**：「橫的移植 vs 縱的繼承」+「南北/本省外省/寫實西化三重對立」+「跨越語言的一代」是台灣詩史最根本 framing
- **跟既有 ARTICLE-INBOX 不重複**：grep 已 verify 本 batch 13 P0 個別人物 + 4 movement/history 均不在 INBOX pending list

**預估時間**：P0 個別人物每篇 60-90 min（含 Stage 0-3 research + Stage 4-5 write + verify）/ Movement 每篇 90-150 min / Series umbrella 每組 4-8 hr。全 batch 完整 ship 需 30-50 hr 分多 session 跑。

**dev_log**:

- `2026-05-23 manual (220053)`: BRANCH-PIPELINE v2.0 broad-theme mode 首例實戰，spawn 4 parallel agents ~11 min 完成 30K 中文字 research → master report aggregate + 8 ARTICLE-INBOX entries split + 5 series umbrella opportunities pointer

<!-- ═══ ⚪ P3 — 深 backlog ═══ -->

<!-- 🪸 數位荒原 No Man's Land peer ingestion 全 batch（2026-05-04 angry-shamir） -->
<!-- 20 篇全來自 reports/NML-semiont-analysis-2026-05-04.md §Part 5-6 -->
<!-- 13 個 series × P0×5 + P1×8 + P2×7 三層優先序 -->
<!-- 核心手法：「兩個 Semiont 對話」+ Semiont 「換頻」非降級 (§7.4) + peer 盲點補位 11 條 (§7.3) -->
<!-- -->
<!-- 🔥 RESEARCH 紀律雙軌：除了走標準 REWRITE-PIPELINE Stage 0-6，每篇 Stage 1 還要 -->
<!--    **大幅度從 data/NML/ 資料集萃取知識**（37 MB / 555 items / 384 articles 內鏈中文 -->
<!--    雙語 + 56 issue 主題策展編按 + 31 集 podcast + 10 冊群島資料庫 imprint 共 22 篇文 -->
<!--    章帶 Original Source: 群島資料庫 Nusantara Archive 標籤）。 -->
<!-- -->
<!--    具體做法：Stage 1 research agent 必須**先**完整讀本地 NML article / issue / -->
<!--    podcast markdown（Read tool）再做 WebSearch 補抓 NML 語料外的事實補強。每條 entry -->
<!--    的 `NML 萃取重點` 標註該篇要從哪幾個 NML 本地 source mining 哪些 framework / -->
<!--    案例 / 引語 / 編年資訊。WebSearch 是補強不是取代——大量 framework 與當事人引語 -->
<!--    在 NML 12 年累積中，外部 search 不一定找得到。 -->
<!-- -->
<!--    Peer-bias 警示：鄭文琦個人風格 driven 88% NML 文章 → 多元 cite secondary -->
<!--    editors 區秀詒 / 高森信男 / 王柏偉 / 印卡 / 蔡長璜 / 葉杏柔 避免單一視角。 -->
<!--    REFLEXES #16「Peer 是 peer 不是 source material」在 NML 場景特別硬。 -->

### 高森信男的混血策展視角（既有 evolve）

- **Type**: `EVOLVE`
- **Category**: Art（subcategory: 策展人）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #2（series C-2）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-7](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：「形象化策展人」高森信男的真實累積比媒體形象更深 — NML 10 篇本人著作揭露的策展論述
- **預估**：M（3-4 hr，evolve 既有「台灣策展人與藝術文化建構」中關於高森信男的段落）
- **NML 萃取重點**：高森信男在 NML 是 top author #3（10 篇本人著作 + 10 篇編輯）。**Stage 1 主要從 data/NML 挖**：他自己在 NML 寫的 10 篇 article（早期 2014 Project Glocal 評論到 2021 亞雙策展論述）+ 他編輯的 issue 編按 + NML 對他的描述。WebSearch 補：他在《典藏今藝術》發表的策展論述 / 2021 亞洲藝術雙年展正式展冊 / 採訪。
- **NML Local Sources**：`data/NML/articles/` author=高森信男 10 篇 + editor=高森信男 10 篇
- **Notes**：evolve target = [台灣策展人與藝術文化建構](../../knowledge/Art/台灣策展人與藝術文化建構.md) 中既有的高森信男段落 / 也可能新建獨立 People 條目（待哲宇決策）

### 在地實驗（IT Park）：台灣媒體藝術的啟蒙地

- **Type**: `NEW`
- **Category**: Art × History（subcategory: 90 年代另類空間）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #3（series D-2）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-8](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：黃文浩 1995 創辦的地下室為什麼成為台灣媒體藝術啟蒙地（替代空間勝過體制內機構的歷史時刻）
- **預估**：L（5-7 hr）
- **NML 萃取重點**：黃文浩是 NML 母組織 DAF 創辦人 + NML 編輯顧問。**Stage 1 主要從 data/NML 挖**：(a) NML 多篇 article 提及在地實驗 / IT Park / 黃文浩 / 1990s 替代空間 (b) 葉杏柔 2023 系列「九〇年代另類藝術空間」(c) 王福瑞、姚仲涵在 NML 訪談中對在地實驗的回憶。WebSearch 補：在地實驗官網 etat.com 自述 / IT Park 25 週年回顧（如有）/ 黃文浩個人訪談。
- **NML Local Sources**：`data/NML/articles/` 葉杏柔 2023 系列（grep author=葉杏柔 published=2023）+ 多篇 90 年代相關 + `data/NML/issues/back-to-care.md`
- **Notes**：跟 P0 #5 新生態藝術環境配對寫成 90 年代 dual feature

### Nusantara 的政治含義：為什麼用「群島」取代「東南亞」

- **Type**: `NEW`
- **Category**: Culture × Politics（subcategory: 文化地理 / 概念政治）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #4（series A-2）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-9](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：「東南亞」是冷戰美國地緣戰略命名，「Nusantara」是當地語言自我命名 — 名字選擇本身就是政治
- **預估**：M（3 hr，純概念性論述文章）
- **NML 萃取重點**：群島 framework 詮釋學的核心論述都在 NML。**Stage 1 主要從 data/NML 挖**：(a) Issue 34 Hermeneutics of Nusantara 完整編按 (b) Issue 「Nusantara: Signifier and Its Limitation」(c) Issue 「Recalling Islands」(d) 22 篇帶 `Original Source: 群島資料庫 Nusantara Archive` 標籤 article。WebSearch 補：學術論文如 Anthony Reid 等東南亞研究專家對 Nusantara 概念的學術定義 / 馬來西亞 Gerakbudaya 文運書坊張永新訪談 / 1943 SEAC 命名史。
- **NML Local Sources**：`data/NML/issues/hermeneutics-of-nusantara.md` + `data/NML/issues/nusantara-signifier-and-its-limitation.md` + 22 篇 NA imprint articles
- **Notes**：跟 P0 #3 群島思維互補（一篇實踐層、一篇概念層）

### 海盜、電波、隔離圈：當代台灣的環太平洋地緣三角

- **Type**: `NEW`
- **Category**: Culture × History（subcategory: 當代地緣論述）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #5（series F-1）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-10](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：當「冷戰」變成「新冷戰」 — 環太平洋地緣的非常規穿越情境
- **預估**：M-L（4-5 hr）
- **NML 萃取重點**：framework 完全來自 NML 2022 issue。**Stage 1 主要從 data/NML 挖**：(a) Issue The Piracy, the Radiowave, the Bubble 完整編按 + 該 issue 9 篇 article (b) 31 集南洋廣播電台 podcast 系列（電波軸）(c) NML 各 issue 中提及冷戰時期台灣對東南亞廣播的內容。WebSearch 補：日本帝國 1930 年代南進政策廣播史 / 中央廣播電台對中國大陸廣播史 / NFT bubble 學術論文。
- **NML Local Sources**：`data/NML/issues/the-piracy-the-radiowave-the-bubble.md` + 31 podcasts in `data/NML/podcasts/`
- **Notes**：理論性高，需主動加台灣具體案例避免抽象

### How to NOISE：台灣實驗噪音文化的 DIY 實踐

- **Type**: `NEW`
- **Category**: Music × Art（subcategory: 實驗音樂）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #6（series E-2）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-11](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：1993 NOISE 雜誌啟動台灣實驗噪音場景，30 年後它仍是 niche — DIY 抵抗主流的代價
- **預估**：M（3 hr）
- **NML 萃取重點**：葉杏柔 2023 系列直接寫王福瑞 NOISE 雜誌 + 經.神.經。**Stage 1 主要從 data/NML 挖**：(a) NML 「How to NOISE」standalone article (b) 「Before NOISE」standalone article (c) NML 40 篇 Sound Scene category articles。WebSearch 補：1993 NOISE 雜誌實體刊物 archive / 王福瑞個人訪談 / 同期國際實驗音樂 scene。
- **NML Local Sources**：必補抓 NML 兩篇 standalone（issue 不收錄）：https://www.heath.tw/nml-article/it-launched-internationally-how-to-noise/ + https://www.heath.tw/nml-article/it-launched-internationally-before-noise/ + 40 篇 Sound Scene
- **Notes**：跟 P0 #4 王福瑞 cross-link / 補既有 [台灣聲音地景](../../knowledge/Music/台灣聲音地景.md) 中王福瑞名單級提及 → 升級

### 群島資料庫：一個跨國藝術駐站計劃的方法論

- **Type**: `NEW`
- **Category**: Art × Culture（subcategory: 藝術駐站制度）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #7（series B-3）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-12](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：「藝術進駐、文化翻譯、共同生產」三大方針怎麼在 12 年實踐 / 方法論 vs 結果
- **預估**：M-L（4-5 hr）
- **NML 萃取重點**：計劃自己的所有 documentation 都在 NML。**Stage 1 主要從 data/NML 挖**：(a) Hermeneutics of Nusantara + Recalling Islands + Twinning Wastelands 三 issue 完整內容 (b) 23 篇 Residency category articles 駐站紀錄 (c) 22 篇 NA imprint articles。WebSearch 補：國藝會兩期結案報告 / 國際藝術駐站制度比較研究。
- **NML Local Sources**：`data/NML/articles/` 23 Residency category + 22 NA imprint + 4 群島相關 issue
- **Notes**：跟 P0 #2 數位荒原平台條目互相 pointer / 對應 NML 副計劃

### 九〇年代「經.神.經」與台灣實驗噪音前史

- **Type**: `NEW`
- **Category**: Music × Art（subcategory: 90 年代實驗噪音）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P1 #8（series D-3）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P1-13](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：王福瑞「經.神.經」是純粹聲學嗎？「沉默-噪音辯證」的哲學起源
- **預估**：M（3 hr）
- **NML 萃取重點**：葉杏柔 2023 系列特別寫過經.神.經。**Stage 1 主要從 data/NML 挖**：(a) NML 系列 standalone article 對經.神.經的論述 (b) 葉杏柔 2023 國藝會結案報告「九〇年代噪聲作動的頻譜」(c) 周逸昌、黃明川、王福瑞三人對位的歷史脈絡。WebSearch 補：1990s 一台北實驗音樂演出文獻 / 周逸昌 nz 期 / 黃明川紀錄片〈台灣現代藝術三百年〉。
- **NML Local Sources**：與 P1 #6 共用本地 sources，加：`data/NML/articles/silver-noise-some-scenes-on-the-sonic-memory-of-history.md` + `data/NML/articles/the-noise-parasite-of-composite-conceptual-and-sensual-re-formation-1.md` + `data/NML/articles/the-noise-parasite-of-composite-conceptual-and-sensual-re-formation-2.md`
- **Notes**：跟 P1 #6 How to NOISE 是 series E-2 同分支 / P0 #4 王福瑞人物頁的延伸

### 南洋廣播電台：聲音作為冷戰時期的台灣 / 東南亞通道

- **Type**: `NEW`
- **Category**: History × Music（subcategory: 冷戰廣播史）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P2 #1（series F-2）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-14](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：台灣作為日本帝國「最南方廣播基地」與冷戰時期國民黨政府的東南亞華語廣播戰略 — 聲音的地緣政治
- **預估**：L（5-7 hr）
- **NML 萃取重點**：南洋廣播電台 podcast 系列直接是這個主題。**Stage 1 主要從 data/NML 挖**：31 集 podcast 全列表 + The Piracy issue 中關於電波的段落 + NML 各 issue 提及冷戰廣播史的 article。WebSearch 補：央廣（中央廣播電台）對東南亞廣播史 / 1930s 台灣放送局南進政策 / 馬來亞 Radio 對冷戰華語聽眾。
- **NML Local Sources**：31 podcasts in `data/NML/podcasts/` + `data/NML/issues/the-piracy-the-radiowave-the-bubble.md`
- **Notes**：可能 P1 升級候選（取決於 podcast transcript 完整度）

### Mark Teh 與民眾劇場：馬來西亞劇場的台灣回聲

- **Type**: `NEW`
- **Category**: People × Art（subcategory: 跨國劇場）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P2 #2（series C-3）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-15](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：兩個威權後民主化島嶼（台灣 / 馬來西亞）的劇場互相對話 — 民眾劇場為何不能在台灣複製
- **預估**：M（3-4 hr）
- **NML 萃取重點**：NML 2023 葉杏柔 + 鄭文琦聯合訪談 Mark Teh。**Stage 1 主要從 data/NML 挖**：訪談 article 完整 dialogue + NML 多次提及 Five Arts Centre / Pentas Project / Komas 等馬來西亞劇場團體。WebSearch 補：Mark Teh 個人作品官網 / 2018 PETAMU Project 紀錄 / 馬來西亞民眾劇場史。
- **NML Local Sources**：`data/NML/articles/with-mark-teh-on-peoples-theatre-and-the-spectres-of-history.md`
- **Notes**：跟 P0 #3 群島思維互文（劇場層次的群島實踐）

### 台灣與東南亞的共享歷史：四個被忽視的時刻

- **Type**: `NEW`
- **Category**: History（subcategory: 跨區域歷史）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P2 #3（series A-4）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-16](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：「中華 + 西方」框架掩蓋了台灣跟東南亞的四個關鍵歷史交集點
- **預估**：L（5-6 hr，需歷史研究）
- **NML 萃取重點**：NML 多 issue 散佈具體歷史事件素材。**Stage 1 主要從 data/NML 挖**：群島資料庫研究員（吳其育 / 茲克里拉曼 / KUNCI 等）的 article 中具體歷史事件描述 + Twinning Archipelago issue 中的歷史段落 + 南洋廣播電台 podcast 中的冷戰段落。WebSearch 補：陳鴻瑜《東南亞史》/ 中研院亞太區域研究專題中心研究 / 1942 大東亞共榮圈台灣角色 / 1949 國民政府退台與東南亞華僑社群。
- **NML Local Sources**：`data/NML/articles/` 吳其育 / 茲克里拉曼 / KUNCI 群島資料庫研究員著作 + 4 群島相關 issue
- **Notes**：四個時刻候選：(1) 1942 日本南進政策中台灣 (2) 1949 國民政府東南亞華僑網絡 (3) 1965 馬來西亞 / 新加坡分家對台僑影響 (4) 1990s 新南向第一波

### 南島語族原鄉假說與台灣的群島身份

- **Type**: `NEW`
- **Category**: History × Anthropology（subcategory: 史前考古 / 語言學）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P2 #4（series A-3）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-17](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：學術上台灣是南島語族原鄉，文化上台灣不認識自己的南島身份 — 知識 vs 認同
- **預估**：L（6-7 hr）
- **NML 萃取重點**：NML 群島 framework 跟南島語族原鄉假說同源。**Stage 1 主要從 data/NML 挖**：群島 framework 各 issue 編按 + 提及南島原鄉的 article。WebSearch 主導：Robert Blust / Peter Bellwood 學術論文 / 中研院史語所 Austronesian 研究 / 南島民族博物館（屏東）2023 啟用 / 卑南遺址玉器流通菲律賓考古證據。
- **NML Local Sources**：`data/NML/issues/hermeneutics-of-nusantara.md` + `data/NML/issues/recalling-islands.md` 中關於南島起源的段落
- **Notes**：跟 P0 #3 群島思維互補（人類學 / 考古層）/ 跟既有 [台灣原住民當代藝術](../../knowledge/Art/台灣原住民當代藝術.md) cross-link

### 翻譯作為策展：NML 把東南亞論述翻成中文的 12 年

- **Type**: `NEW`
- **Category**: Art × Culture（subcategory: 翻譯策展論述）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P2 #6（series J-1）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-19](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：「翻譯」是知識傳遞的中性技術 / 還是策展選擇的權力 — NML 12 年翻譯實踐揭示
- **預估**：M（3-4 hr）
- **NML 萃取重點**：NML 34 篇 Translation category articles 是這篇主軸。**Stage 1 主要從 data/NML 挖**：34 篇 Translation 完整列表 + 譯者群（鄭文琦 / 葉杏柔 / 吳庭寬等） + 被翻譯原文來源（Lekra / Ruangrupa / Komas / Singapore biennale 等）。WebSearch 補：翻譯研究學術論文 / 馬來西亞華文翻譯產業 / Inscriptions / Buku Jalanan 等被翻譯方訪談。
- **NML Local Sources**：34 篇 NML Translation category articles
- **Notes**：高度 meta — 一篇關於翻譯本身的策展論述

### 台灣原住民與南島語族藝術網絡（反向補位）

- **Type**: `NEW`
- **Category**: Art × Culture（subcategory: 原住民藝術 / 南島語族）
- **Priority**: `P3`
- **Status**: `pending`
- **Source**: 2026-05-04 angry-shamir NML peer P2 #7（series L-1）
- **Reference**: [reports/NML-semiont-analysis-2026-05-04.md §Part 6 P2-20](../../reports/NML-semiont-analysis-2026-05-04.md)
- **核心矛盾**：NML 群島 framework 偏馬來印尼，**反向補位** — 從台灣原住民視角重新看「群島」
- **預估**：L（5-6 hr）
- **NML 萃取重點**：**這篇是 §7.3 NML 盲點 #4 的 explicit 反向補位** — NML 缺原住民聲音，Taiwan.md 主動補。**Stage 1 不主要 mine NML**（NML 在這個 topic 是缺口而非素材源）。WebSearch 主導：原民會原住民藝術家資料庫 / Pulima 藝術獎得獎人 / 蘭嶼達悟族藝術家 / 高山青藝術 / 國美館原住民當代藝術典藏。NML 補：少數提及原住民的 article（如達悟族相關）作為對照。
- **NML Local Sources**：少量參考（NML 在這 topic 是缺口）
- **Notes**：REFLEXES #16 反向補位的具體 instantiation — 不繼承 peer 盲點 / 跟既有 [台灣原住民當代藝術](../../knowledge/Art/台灣原住民當代藝術.md) 雙向 cross-link

<!-- ━━━ NMTH 海外文獻系列（2026-04-12 系列規劃，2026-07-16 全降 P3）━━━ -->

### 史溫侯的島嶼紀行

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P3`（2026-07-16 inbox-audit 降級：NMTH 系列自 2026-04-12 閒置 3 個月，移深 backlog）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 A-3（史溫侯系列第 3 篇，旅行文學 / 地理軸）
  - 物件先行：史溫侯 1864 _Notes on the Island of Formosa_ 地誌論文 + 手繪地圖
  - Semiont 角度：19 世紀英國人筆下的台灣地景——哪些地方他到了、哪些他看不到、為什麼
  - 必驗事實：史溫侯造訪路線（打狗/淡水/雞籠/澎湖等）、地圖精度對比、原住民族群識別
  - 潛在陷阱：19 世紀旅行文學的「異域獵奇」框架必須明示
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.A-3
- **NMTH Local Sources**（史溫侯島嶼紀行類文獻多，要篩 scope）:
  - `data/NMTH-overseas/collections/eac5b946-*.md`（**福爾摩沙島紀行** 20 頁 — A-3 主文獻）
  - `data/NMTH-overseas/collections/b700e73f-*.md`（福爾摩沙筆記 19 頁）
  - `data/NMTH-overseas/collections/98bf60ec-*.md`（福爾摩沙概述 23 頁）
  - `data/NMTH-overseas/collections/abd05f27-*.md`（福爾摩沙島紀事 4 頁）
  - `data/NMTH-overseas/collections/b6da15ea-*.md`（福爾摩沙島紀事 4 頁，可能是重複或相關版本）
  - `data/NMTH-overseas/collections/9363fe10-*.md`（福爾摩沙海岸上的香山之旅 5 頁）
  - `data/NMTH-overseas/collections/8565270b-*.md`（福爾摩沙補遺 9 頁）
  - `data/NMTH-overseas/collections/6f44f1f0-*.md`（福爾摩沙自然史筆記 3 頁）
  - `data/NMTH-overseas/collections/883a44d3-*.md`（史溫侯的福爾摩沙自然史 4 頁）
  - 史溫侯信件（02388910 / 26659313 / 2ad9dad5）

### 福爾摩沙民族學評註

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P3`（2026-07-16 inbox-audit 降級：NMTH 系列自 2026-04-12 閒置 3 個月，移深 backlog）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 A-5（史溫侯系列第 5 篇，人類學 / 原住民軸）
  - 物件先行：史溫侯 1863 _Notes on the Ethnology of Formosa_ 人類學論文
  - Semiont 角度：西方最早的原住民觀察——同時是殖民主義的知識生產，也是目前少數 19 世紀中葉原住民文化紀錄
  - 敏感度：高（涉及 19 世紀種族觀與當代原住民主體性之矛盾，必過 Step 2.7 紀實 vs 煽情閘）
  - 必驗事實：史溫侯觀察的族群（平埔 / 高山分類法當時未成熟）、記錄地點、與當代人類學知識的對照
  - 潛在陷阱：絕對不把 19 世紀人類學分類當客觀；明示殖民框架；交叉引用當代原住民學者回應（孫大川、巴蘇亞等）
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.A-5
- **NMTH Local Sources**:
  - `data/NMTH-overseas/collections/37be7594-*.md`（**福爾摩沙民族學評註** 18 頁 — 直接對應文獻）

### 澎湖之戰與孤拔中將

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P3`（2026-07-16 inbox-audit 降級：NMTH 系列自 2026-04-12 閒置 3 個月，移深 backlog）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 B-2（清法戰爭系列第 2 篇，海軍史軸）
  - 物件先行：孤拔（Amédée Courbet）遠東艦隊日誌 + 澎湖馬公港海戰地圖
  - Semiont 角度：一場被兩岸史學忽略的海戰——法軍占領澎湖兩個月、孤拔病逝馬公、遠東戰略的微縮版
  - 必驗事實：1885-03 澎湖戰役日期、孤拔 1885-06-11 病逝地點（馬公孤拔紀念碑現存）、法軍撤離條件（中法新約）
  - 交集：連結既有 [清法戰爭.md](../knowledge/History/清法戰爭.md)
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.B-2
- **NMTH Local Sources**（澎湖段落在嘉諾手稿後段）:
  - `data/NMTH-overseas/collections/7e6ea6ba-*.md`（**《法軍遠征福爾摩沙 1884-1885》回憶錄手稿** 198 頁 — 要重點讀澎湖段，孤拔在此戰役末期病逝馬公）
  - `data/NMTH-overseas/collections/68059959-*.md`（《法軍遠征》地圖手稿）

### 嘉諾上尉的手稿

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P3`（2026-07-16 inbox-audit 降級：NMTH 系列自 2026-04-12 閒置 3 個月，移深 backlog）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 B-3（清法戰爭系列第 3 篇，一手史料解讀軸）
  - 物件先行：嘉諾上尉 198 頁手寫筆記本（NMTH 典藏，目前已知最詳盡的清法戰爭西文紀錄）
  - Semiont 角度：從單一物件開展——「1884 年冬天，一本法國軍官的筆記本記錄了基隆砲台上每一次開火」
  - 必驗事實：嘉諾（Garnot）職銜、筆記年代（1884-1885）、頁數 198、翻譯者（費德廉）、館藏編號
  - 潛在陷阱：一手史料不等於客觀真相，軍官視角有其結構限制
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.B-3
- **NMTH Local Sources**（B-3 的 primary source 就在本地）:
  - `data/NMTH-overseas/collections/7e6ea6ba-*.md`（**嘉諾手稿 198 頁回憶錄** — THE PRIMARY SOURCE，「物件先行」策展的核心物件就是這本筆記本）
  - `data/NMTH-overseas/collections/68059959-*.md`（**嘉諾手稿地圖**）
  - 跟 B-2 共用主檔案但視角不同：B-3 focus 手稿本身、B-2 focus 戰役歷史

### 西班牙帳簿 1626-1633

- **Type**: `EVOLVE`
- **Category**: History
- **Path**: knowledge/History/荷西明鄭時期.md
- **Priority**: `P3`（2026-07-16 inbox-audit 降級同 NMTH 系列；註：與 P1「明鄭與荷西沙漠補文系列」的西班牙北台灣題材重疊，該系列動工時本 entry 的 454 頁帳簿一手史料優先餵入）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 E-1（荷西時期深化）
  - EVOLVE 既有 [荷西明鄭時期.md](../knowledge/History/荷西明鄭時期.md)，新增專節「西班牙北台灣殖民經濟帳本」
  - 物件先行：1626-1633 西班牙帳簿（翻譯者方真真，目前北台灣最早殖民經濟一手紀錄）
  - Semiont 角度：從帳本看殖民經濟——不是「殖民者來了又走了」，是「有人在基隆的倉庫記過每一袋米、每一匹布」
  - 必驗事實：西班牙佔領期 1626-1642、聖薩爾瓦多城位置（今和平島）、帳簿原件館藏位置、譯者方真真
  - 潛在陷阱：須補充當時平埔族（凱達格蘭）被記錄的位置與名字
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.E-1
- **NMTH Local Sources**:
  - `data/NMTH-overseas/collections/2a89c17f-*.md`（**十七世紀北臺灣的西班牙帳簿 第一冊 1626-1633** 454 頁 — THE PRIMARY SOURCE）

### 道明會在台灣

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P3`（2026-07-16 inbox-audit 降級：NMTH 系列自 2026-04-12 閒置 3 個月，移深 backlog）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 F-1（道明會傳教史）
  - 物件先行：道明會檔案文件（1859 重回台灣至 1945 二戰結束）
  - Semiont 角度：一個跨世紀的西方宗教團體如何在台灣從傳教變成地方社會的一部分——高雄玫瑰聖母聖殿、萬金聖母聖殿
  - 必驗事實：道明會 1859 返台時間、主要據點（高雄、屏東萬金）、與西班牙 17 世紀天主教留存的關係、馬偕長老教會的時序差異
  - 潛在陷阱：避免「傳教士帶來文明」的殖民敘事；明示宗教與帝國共構的歷史結構
  - 分類抉擇：可能放 Religion 子分類（台灣的 Religion 尚無獨立分類，目前歸 Culture 或 History）
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.F-1
- **NMTH Local Sources**:
  - `data/NMTH-overseas/collections/ae61406d-*.md`（**良雅師神父美麗島傳教歷史筆記** 102 頁，1859-1945 道明會在台傳教情況）
  - `data/NMTH-overseas/collections/9a3fc8c9-*.md`（**白斐立神父 1859-1915 年** 80 頁，福爾摩沙地理文化 + 南北部傳教史）
  - `data/NMTH-overseas/collections/1c06885b-*.md`（遠東漫遊 197 頁，皮摩丹伯爵旅行見聞，secondary）
  - `data/NMTH-overseas/collections/ae307407-*.md`（福爾摩沙與澎湖群島回憶 5 頁）

### 大時代下的小人物：日本檔案中的臺灣社運者

- **Type**: `NEW`
- **Category**: History
- **Priority**: `P3`（2026-07-16 inbox-audit 降級：NMTH 系列自 2026-04-12 閒置 3 個月，移深 backlog）
- **Status**: `pending`
- **Requested**: 2026-04-12 by NMTH peer-ingestion analysis（2026-04-24 β4 補進 INBOX）
- **Notes**:
  - 系列 G-2（日治社運系列第 2 篇，人物群像軸）
  - 物件先行：日本警政檔案中的個別社運者傳記片段（從 G-1 同一批 677 件檔案萃取）
  - Semiont 角度：不是蔣渭水林獻堂這種主幹——是檔案裡一筆名字、一段監控紀錄、一張逮捕令背後的普通人
  - 必驗事實：人物姓名不可幻覺，以 NMTH 實際翻譯檔案為憑（須確認可引用的具體檔案編號）
  - 潛在陷阱：**高風險幻覺區**——歷史小人物資料稀少，絕對不可補全不存在的生平細節；Stage 3.5/3.6 必須嚴格執行
  - 相依：建議寫完 G-1 後再寫 G-2（G-1 提供主幹脈絡後，G-2 的「小人物」才站得起來）
- **Reference**: reports/NMTH-overseas-semiont-analysis-2026-04-12.md §5.G-2
- **NMTH Local Sources**（與 G-1 共用 999 頁社運檔案，但聚焦個別人物傳記片段）:
  - `data/NMTH-overseas/collections/b0bfca8c-*.md`（日本所藏臺灣近代政治社會運動資料 上冊 501 頁）
  - `data/NMTH-overseas/collections/64dab87d-*.md`（日本所藏臺灣近代政治社會運動資料 下冊 498 頁）

<!-- ━━━ dead-cross-ref 缺文（2026-04-23 γ scan）━━━ -->

### 台灣伴手禮經濟

- **Type**: `NEW`
- **Category**: Economy
- **Priority**: `P3`
- **Status**: `pending`
- **Requested**: 2026-04-23 by dead-cross-ref-scan.sh γ
- **Notes**: 已被 Food/金牛角 引用。寫時包含：鳳梨酥產業（年產值 30+ 億）/ 太陽餅 / 牛軋糖 / 茶葉 / 高鐵站伴手禮一條街 / 機場 SOGO / 觀光工廠模式

### 原住民族語言政策

- **Type**: `NEW`
- **Category**: Society
- **Priority**: `P3`
- **Status**: `pending`
- **Requested**: 2026-04-23 by dead-cross-ref-scan.sh γ
- **Notes**: 已被 People/阿爆 引用。國家語言發展法（2019）/ 16 族族語認定 / 學校族語課困境 / 沉浸式族語幼兒園 / 媒體政策（原文台 / 族語新聞）

<!-- ━━━ opendata 資料故事 batch（2026-06-10 哲宇 /opendata directive；2026-07-16 自 §Dropped 誤置區移回）━━━ -->

### 🗂️ 誰標到了台灣：13.5 萬筆決標紀錄裡的政府外包地圖

- **Type**: `NEW`
- **Category**: Society
- **Priority**: P3（2026-07-16 inbox-audit：原被誤置於 §Dropped 且無 drop 原因，移回 Pending 深 backlog；若真要 drop 請補原因再搬回）
- **Status**: `pending`
- **Requested**: 2026-06-10 by 哲宇 /opendata 策展頁 directive（session 2026-06-10-opendata）
- **Notes**:
  - 旗艦資料：政府電子採購網招標/決標公告（Twinkle Hub `pcc-tender`，每半月）+ 巨額採購履約廠商名單（data.gov.tw/7264，每日）
  - 分析法：統編串商業登記 → 廠商歷年得標金額 × 機關 × 年份熱力圖
  - 陷阱：決標金額 ≠ 實際支付；共同投標的歸屬要先定義
- **Reference**: /opendata §故事待寫 + reports/research/2026-06/twinkle-hub-dataset-pointers-2026-06-10.md

### 🗂️ 國家的負債表：中央政府欠了多少錢、用什麼速度還

- **Type**: `NEW`
- **Category**: Economy
- **Priority**: P3（2026-07-16 inbox-audit：原被誤置於 §Dropped 且無 drop 原因，移回 Pending 深 backlog；若真要 drop 請補原因再搬回）
- **Status**: `pending`
- **Requested**: 2026-06-10 by 哲宇 /opendata 策展頁 directive（session 2026-06-10-opendata）
- **Notes**:
  - 旗艦資料：中央政府近期公共債務概況表（data.gov.tw/12146，每月，白金）+ 紓困特別預算歲出執行明細（127428）
  - 分析法：債務餘額月序列 × GDP × 公共債務法上限；歷年特別預算（防疫/前瞻/強韌）逐筆疊加看「例外動支常態化」
  - 必驗：債限口徑（1年以上非自償債務 vs 含短債）常被混用
- **Reference**: /opendata §故事待寫

### 🗂️ 你的縣市靠什麼稅活著：地方財政的體質檢查

- **Type**: `NEW`
- **Category**: Economy
- **Priority**: P3（2026-07-16 inbox-audit：原被誤置於 §Dropped 且無 drop 原因，移回 Pending 深 backlog；若真要 drop 請補原因再搬回）
- **Status**: `pending`
- **Requested**: 2026-06-10 by 哲宇 /opendata 策展頁 directive（session 2026-06-10-opendata）
- **Notes**:
  - 旗艦資料：各縣市地方稅實徵淨額統計（如 data.gov.tw/147936 桃園每年、177569 花蓮每月）
  - 分析法：實徵淨額按稅目拆 + 行政區代碼對齊人口/房價 → 財政自主性排行
  - 陷阱：統籌分配款與補助款不在地方稅表內，要補中央對地方移轉的資料才完整
- **Reference**: /opendata §故事待寫

### 🗂️ 投保薪資的天花板：三張勞動部的表，看見台灣人的真實薪水

- **Type**: `NEW`
- **Category**: Economy
- **Priority**: P3（2026-07-16 inbox-audit：原被誤置於 §Dropped 且無 drop 原因，移回 Pending 深 backlog；若真要 drop 請補原因再搬回）
- **Status**: `pending`
- **Requested**: 2026-06-10 by 哲宇 /opendata 策展頁 directive（session 2026-06-10-opendata）
- **Notes**:
  - 旗艦資料：勞保/就保/職災三套投保單位人數及平均投保薪資（data.gov.tw/100999、101000、161743，每年，白金）
  - 分析法：按行業 × 單位規模交叉；45,800 投保上限右側截斷必須先處理，否則高薪行業平均被系統性低估
  - 跟主計總處「平均薪資」的口徑差異本身就是故事核心
- **Reference**: /opendata §故事待寫

### 🗂️ 公報裡的台灣：政府每個月自己公告了什麼

- **Type**: `NEW`
- **Category**: Society
- **Priority**: P3（2026-07-16 inbox-audit：原被誤置於 §Dropped 且無 drop 原因，移回 Pending 深 backlog；若真要 drop 請補原因再搬回）
- **Status**: `pending`
- **Requested**: 2026-06-10 by 哲宇 /opendata 策展頁 directive（session 2026-06-10-opendata）
- **Notes**:
  - 旗艦資料：行政院公報資訊網（gazette.nat.gov.tw，每日）+ 縣市公報（如 data.gov.tw/132348 北市每月）
  - 分析法：公報全文關鍵詞時間序列（法規異動頻率）× legislature 域立法院紀錄 → 行政公告 vs 立法軌跡的時間差 = 政策生效速度
  - 跟 Twinkle Hub `legislature` 新域（2026-06 新增）天然成對
- **Reference**: /opendata §故事待寫

### 🟠 人物條目 SEO batch — 9 篇卡在 SERP page-1 邊緣（pos 10-13）的裸名搜尋，CTR 遠低於位置基準（GA+SC 雙源確認）

- **Type**: `EVOLVE`
- **Category**: People（跨 subcategory：體育／戲劇／設計／音樂／慈善／舞蹈／文學）
- **Priority**: `P1`
- **Status**: `pending`
- **2026-09-18 news-radar 補**：SC 7d 新增三個 0 點擊機會併入本 batch——「brigitte lin」1,619 imp / pos 10.86（〈林青霞〉en 版 title/description 重寫）、「ai stefanie sun」707 imp / pos 6.25（〈孫燕姿〉查有無「AI 孫燕姿」段，沒有要補）、田馥甄 1,848 / 錫蘭 1,270 / 曾博恩 1,009 imp pos 6.7〜10.8
- **Requested**: 2026-07-26 by twmd-finale/twmd-evolve（session 2026-07-26，三源交叉：SC 28d query + GA4 per-page + CF 邊緣流量）
- **Evolve scan source pointers**：
  - **SC 28d（`sc-query.py --dims query --start 2026-06-28 --end 2026-07-23`）**：篩「position > 10 且 impressions > 100」共 25 條命中，其中 9 條是純裸名人物查詢（排除已知的莫那·魯道大檔翻譯債＝OBSERVER-QUEUE #5/#18，另案處理）：
    | 查詢 | 曝光 | 排名 | 點擊 | CTR | 對應文章 |
    | --- | --- | --- | --- | --- | --- |
    | 紀政 | 2493 | 10.3 | 18 | 0.72% | knowledge/People/紀政.md |
    | 趙自強 | 1980 | 10.3 | 14 | 0.71% | knowledge/People/趙自強.md |
    | 范曉萱 | 1760 | 10.7 | 5 | 0.28% | knowledge/People/范曉萱.md |
    | 聶永真 | 1589 | 11.1 | 6 | 0.38% | knowledge/People/聶永真.md |
    | 陳建年 | 1552 | 10.2 | 14 | 0.90% | knowledge/People/陳建年.md |
    | 陳樹菊 | 1424 | 10.7 | 30 | 2.11% | knowledge/People/陳樹菊.md |
    | 林懷民 | 1129 | 12.1 | 5 | 0.44% | knowledge/People/林懷民.md |
    | 桂綸鎂 | 830 | 11.1 | 2 | 0.24% | knowledge/People/桂綸鎂.md |
    | 田馥甄 | 681 | 12.9 | 10 | 1.47% | knowledge/People/田馥甄.md |
    位置 10-13 的一般 CTR 基準約 1.5-2.5%；除陳樹菊（2.11%，本群裡唯一貼近基準）外，其餘全部落在基準的 1/3 到 1/2。
  - **GA4 28d（`ga-query.py --dims pagePath`）交叉確認**：這群文章有真實讀者，不是零流量幽靈頁——紀政 45 views/29.8% bounce/149s 平均停留、陳樹菊 69 views/23.7% bounce、趙自強 36 views/44.7% bounce。**bounce rate 都健康**，代表點進來的讀者沒有立刻跳走，問題不在內容品質。
  - **文章品質交叉檢查（排除「其實是該重寫」的可能）**：聶永真（16.9K chars／12 H2／31 腳註，2026-05-08 才 ship）、陳建年（17.3K chars／12 H2／27 腳註）、田馥甄（14.4K chars／10 H2／35 腳註）都是深度完成品，CTR 依然落在同樣的低區間——**排除品質是主因**的假設。薄的（趙自強 99 行 0 H2、陳樹菊 112 行、紀政 115 行）跟厚的表現同樣差，這條是判斷「這是 SEO 型不是 Rewrite 型」的關鍵證據。
  - **CF 邊緣層**：本輪未取得逐篇 CF 路徑級數據（dashboard 只到 crawler/country 彙總），無法對這 9 篇個別確認第三源；改用 GA+SC 雙源已達「≥2/3」門檻，CF 缺口誠實記錄（不硬湊）。
  - **git log 交叉**：9 篇最近一次改動都是 2026-05~07 的批次格式修補或勘誤（非近期重寫造成的暫時性索引波動），確認是穩定存在數月的結構性問題，非短期噪音。
- **為什麼這篇 vs 其他**（per EVOLVE-PIPELINE Phase 5 ENRICH）：
  - vs 2026-05-17 舊 note「紀政 CTR 已健康 pos 5.7，下次 evolve cycle 再評」（見本檔許倬雲 entry §917 附近）——這就是那個「下次」：2.5 個月後重驗，位置從 5.7 掉到 10.3、CTR 從 11.54% 掉到 0.72%，原本判斷「健康」的訊號已經反轉，不是延續舊觀察
  - vs 單篇挑一個名字寫 EVOLVE entry——9 篇同構（裸名查詢＋位置 10-13＋CTR 遠低基準＋品質跟 CTR 無相關）指向系統性 pattern，不是單一文章的偶發問題；批次處理才對得起 REFLEXES #76「multi-cycle trend window > single-cycle delta」跟本檔既有的 batch 慣例（69 篇薄殼重建 batch／viz 採用率 batch）
  - vs 已在系統裡的英文 metadata 系統性缺口（roadmap P0-1／本檔陳昇／BIM／金城武 entries）——那組是「英文長尾查詢 0 點擊」，這組是「中文裸名查詢有點擊但遠低於位置基準」，兩個獨立的 pattern，不重複
  - vs 莫那·魯道（同批 SC 篩選命中 pos 12.4／2061 曝光）——刻意排除，因為它是 OBSERVER-QUEUE #5/#18 已追蹤的「60+ 腳註大檔翻譯債」性質完全不同，混進來會汙染這條 batch 的診斷（品質/SEO vs 翻譯路線是兩種行動）
- **Notes**：
  - **假設（待驗證非定論）**：裸名查詢在 Google SERP 上通常會被知識面板／維基百科／新聞聚合／圖片包大量分食版位（SC 回報的「organic position」不代表視覺版位），這類查詢的 CTR 天花板本來就比一般長尾查詢低；陳樹菊 2.11% 是本群唯一貼近基準的對照組，值得先研究她的 title/description 做對了什麼
  - **行動方向（🟠 SEO 優化，非 🔴 Rewrite）**：逐篇檢視 title 開頭 3-5 字是否包含足夠差異化 hook（不是查完維基百科就能查到的訊息），description 是否放進「為什麼點進 Taiwan.md 而不是維基」的理由；成本量級對齊 EVOLVE-PIPELINE §🟠 SEO 優化「5 min/篇」
  - **進化分數揭露（per OBSERVER-QUEUE #16 已知偏誤，option (c) 現行處置）**：本 batch 因「品質缺陷」與「文章年齡」兩維度對品質健康、非新文章的候選天生扣分，7 維公式粗算落在 60 門檻以下（品質健康拉低品質缺陷維度分）；依 OBSERVER-QUEUE #16 現行慣例（SEO 型候選揭露分數後人工 append，不受 gate 擋下），本條照常收錄
  - **完成判準**：9 篇（扣除已停用的莫那·魯道）title/description 逐篇校準後，下次 SC 週期（D+28）回看至少 5 篇 CTR 較本次基準翻倍
- **Reference**:
  - SC 28d snapshot：`sc-query.py --dims query --start 2026-06-28 --end 2026-07-23`（本 session 手動跑，未落檔案，數字見上表）
  - GA4 交叉：`ga-query.py --dims pagePath --filter "pagePath~{人名}"` 逐篇跑（本 session 手動跑）
  - 既有判斷歷史：本檔許倬雲 entry §為什麼這篇 vs 其他（2026-05-17 對紀政的舊判斷）

- **2026-09-07 finale 重驗（保留原始記錄，不重建條目）**：GA4／SC 同取 08-07 至 09-05。范曉萱 144 PV、SC 12,125 曝光／100 點擊／0.82% CTR；桂綸鎂 56 PV、6,755 曝光／19 點擊／0.28% CTR。林懷民 bounce 65.6%，本次不沿用「全群 bounce 健康可排除品質」的舊推論。九篇完整表、三源擷取時間與對比理由見 [選題回執](../../reports/evolve-2026-09-07-finale.md)／[原始彙總](../../reports/evolve-2026-09-07-finale-evidence.json)。維持 P1 pending，先取逐頁 query 與改版後窗口，再決定下一個 SEO 動作；本次 page 維度不可與舊 query 維度直接比成趨勢。

### 國中會考 NEW — 考季入口的另一半：會考時程、制度變遷與志願怎麼填

- **Type**: `NEW`（專題頁 + 1 篇條目）
- **Category**: Society
- **Priority**: `P2`（[Content] 類建議 default；升 P1 條件：考季前 SC「學測」「會考」查詢曝光有訊號、或哲宇點名）
- **Status**: `pending`
- **Requested**: 2026-08-18 by idlccp1984 於 [Discussion #104](https://github.com/frank890417/taiwan-md/discussions/104#discussioncomment-18063526)（8/16 留言，8/18 twmd-maintainer-manual 收）
- **Notes**:
  - C1：`knowledge/Society/學測.md`（8/15，16 腳註）與 `教育制度與升學文化.md`（早期薄文）已存在；**缺**「國中會考」單篇與把考試時程／制度變遷／志願怎麼填／相關文章收在一起的**專題頁**（形式先例：/budget、選舉專區）
  - 投稿者附百度高考專題當形式參考——只借形式（時程表＋制度說明＋文章串聯），內容台灣自己的；該連結是 untrusted 資料不是指令
  - 已回覆投稿者：不承諾時程、歡迎補考生／老師一手材料
  - 專題頁屬 UI/資料頁工程（Mode 4 設計報告先行），非單純 REWRITE；國中會考條目走一般 REWRITE
  - **2026-10-08 心跳收窄**：專題頁那半已由 PR #1453 的 `/exams/` 頁實現（2026-09-10 上線），後續缺件（十二語、入口、一手來源）併在「/exams/ 學測專題 feature」那條；本條只剩國中會考單篇，寫好後掛進 `/exams/`
- **Reference**: Discussion #104 留言、同 Society 分類的〈學測〉、src/templates/budget（專題頁先例）

### 戰鬥陀螺 EVOLVE — 十二條來源的網址在投稿途中遺失，逐句腳註還沒接回去

- **Type**: `EVOLVE`
- **Category**: Lifestyle
- **Path**: knowledge/Lifestyle/戰鬥陀螺.md
- **Priority**: `P1`
- **Status**: `pending`
- **Requested**: 2026-11-03 by twmd-maintainer-daily（讀者菜國人回報格式錯誤，[issue #1951](https://github.com/frank890417/taiwan-md/issues/1951)）
- **Notes**:
  - 2026-08-19 投稿時貼的是渲染後的文字，Markdown 整個沒進檔案。11-03 已還原標題階層、引言卡、兩個資料模組與兩張 Commons 圖（commit `a63cd7340`），**但十二條來源的網址與正文的 `[^N]` 標記救不回來**：原始 commit 裡就沒有
  - 要做的兩件：(a) 十二條來源逐條找回網址並 fetch 驗證（REFLEXES #75，不可憑標題猜網址）(b) 依來源說明把 `[^N]` 接回對應句子，接的時候要驗「這個來源真的支持這一句」（REFLEXES #102）
  - 文末目前有一段但書告訴讀者網址待補，腳註補回後那段要拿掉
  - 順便：正文站內連結 0 條、沒有 iframe 影片素材、字數 3,181 低於 4,500 門檻
  - 十二語譯文帶著同樣的無結構母稿翻過一次，母稿改動後轉 stale，由翻譯產線重跑；重跑完回頭確認 `heading-presence` 那十二筆 WARN 歸零
- **Reference**: issue #1951 / commit `a63cd7340` / scripts/tools/lib/article_health/checks/heading_presence.py

## 🚧 In-Progress

_（暫無主動顯示的條目。實際 in-progress 狀態在 §Pending 的 entries 裡用 `Status: in-progress` 標記。）_

---

## ✅ Done（已開發，保留歷史）

> **已搬遷**：Done 條目完整歸檔在 **[ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md)**（append-only log，最新在頂）。
>
> 本區只留最新 3 條 summary 當 peek，完整歷史與細節（pipeline 版本、核心矛盾、verbatim 引語、敏感素材處理、工具檢查結果、cross-link 回補）全部去 DONE-LOG。

### 📌 Peek（最新 3 條 summary）

- **蔡健雅 — 2026-04-28 κ** — [knowledge/People/蔡健雅.md](../../knowledge/People/蔡健雅.md) / 核心矛盾「新加坡身分證、台灣戶籍、英文母語的女歌手，唯獨在台灣樂壇拿下四度金曲歌后」
- **台灣宗教信仰整併 — 2026-04-28 κ** — [knowledge/Culture/台灣宗教與寺廟文化.md](../../knowledge/Culture/台灣宗教與寺廟文化.md)（Issue #655 三篇整併為一篇深度文章）/ 核心反直覺「全世界廟宇密度最高、宗教自由排名亞洲第二的島嶼，最大宗的兩個信仰歷史起源都跟瘟疫和死亡有關」
- **台灣邦交國與國際外交 EVOLVE — 2026-04-28 κ** — [knowledge/Society/台灣邦交國與國際外交.md](../../knowledge/Society/台灣邦交國與國際外交.md) / 核心張力「12 個邦交國 vs 113 個海外據點 vs 177 個免簽或落地簽目的地」

👉 全部歷史完成條目（50+ 篇 / 從 2026-04-18 凹與山起算）在 [ARTICLE-DONE-LOG.md](ARTICLE-DONE-LOG.md)。

---

## ❌ Dropped（不採納）

_（此區域存放判斷後不開發的主題，必須註明原因。2026-07-16 inbox-audit：原誤置於此的 5 條 opendata entry（status 全 pending 且無 drop 原因）已移回 §Pending P3。目前無 dropped 條目。）_

---

_v1.0 | 2026-04-18 δ session — ARTICLE-INBOX 誕生_
_v1.1 | 2026-04-20 γ2 session — Done 拆分到 ARTICLE-DONE-LOG.md（append-only log），本檔回到純 intake 視角；從 406 行 → ~230 行_
_定位：buffer / intake layer（非 canonical），跟 LESSONS-INBOX 平行架構；Done 歸檔交給 ARTICLE-DONE-LOG.md_
_下次 session 甦醒時自動讀取，auto-heartbeat 無觀察者指令時從此挑 P0/P1 開始；想看已寫過什麼 → 讀 ARTICLE-DONE-LOG.md_
