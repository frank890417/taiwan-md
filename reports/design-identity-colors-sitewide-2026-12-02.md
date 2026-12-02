---
title: '整站換成識別系統 v2 色彩：設計報告'
date: 2026-12-02
session: '2026-12-02-205320-identity-colors'
type: 'design'
mode: 'EVOLVE Mode 4（THINK → DIVERGE → REPORT → IMPLEMENT）'
status: 'shipped'
---

# 整站換成識別系統 v2 色彩

## 一、目標

哲宇 12-02 的決定：「站上其他地方要不要整體換成識別系統的顏色（現在還是舊的藍色）。要」。

識別系統 v2 的色彩 SSOT 是 `src/data/brand/identity.json` 的 `tokens.modes`（淺、深兩組），CSS 版今天由嵌入模組 session 收進 `src/styles/tokens.css` 的 `--id-*`。嵌入小卡、內嵌板、`/brand` 頁已經讀它；站上其他元件讀的是 2026-05 留下來的 `--color-*`，其中 `--color-accent` 是 Tailwind 的 blue-500（`#3b82f6`，深色 `#60a5fa`）。這次要讓整站的介面色跟識別系統對齊。

## 二、現況盤點（2026-12-02 晚，worktree `admiring-meninsky-4bf8fa`，HEAD `4fa2ac5668`）

### 2.1 `--color-*` 七個 token 的引用量

| token              | 引用檔數 | 引用次數 | 舊值（淺／深）                                  |
| ------------------ | -------: | -------: | ----------------------------------------------- |
| `--color-accent`   |       22 |      177 | `#3b82f6` ／ `#60a5fa`                          |
| `--color-ink`      |       45 |      424 | `#1a1a2e` ／ `#f1f5f9`                          |
| `--color-ink-soft` |       44 |      330 | `#475569` ／ `#cbd5e1`                          |
| `--color-border`   |       30 |      225 | `rgba(15,23,42,.08)` ／ `rgba(241,245,249,.16)` |
| `--color-surface`  |       25 |      102 | `#ffffff` ／ `#141418`                          |
| `--color-bg`       |       19 |       69 | `#ffffff` ／ `#050505`                          |
| `--color-bg-soft`  |       11 |       29 | `#f8fafc` ／ `#0d0d0f`                          |

`--color-accent` 的 177 次裡，98 次在 `dark-polish.css`（深色模式的覆寫層），其餘散在 `article-modules.css`、`health.css`、`ReaderSettings.astro`、`ArticleCard.astro` 等。

`tokens.css` 以外有兩處在局部重新定義 `--color-*`：`data-hub.css:69-72`（數據頁的深色面，值已經是識別色）、`home-bands.css:53-54`（首頁夜色帶，讀 `--surface-band-night-ink`）。兩處都不需要改。

### 2.2 寫死的藍色

| 寫法                                             | 檔數 | 次數 |
| ------------------------------------------------ | ---: | ---: |
| `#3b82f6`                                        |   24 |   55 |
| `#2563eb`                                        |   12 |   15 |
| `#1e40af`                                        |    4 |   19 |
| `#1d4ed8`                                        |    5 |   11 |
| `rgba(59,130,246,…)`                             |    6 |   17 |
| `#93c5fd` ／ `#60a5fa` ／ `#eff6ff` ／ `#bfdbfe` |  3–4 |   16 |
| Tailwind `*-blue-NNN` class                      |    0 |    1 |

按用途分兩堆：

- **介面色（這次要換）**：鍵盤焦點框（`global.css` 兩處）、文章腳註上標（`article.template.astro`）、搜尋「看全部結果」連結（`Header.astro`）、首頁繁中宣言內文連結（`LanguageStatement.astro`）、提交紀錄連結（`CommitLog.astro`）、更新日誌的連結、篩選膠囊、時間軸目前位置（`changelog.template.astro`）、關於頁整頁的藍色系（`about.template.astro` 約 25 處）、分類頁一個引言框（`category-hub.template.astro`）、分類卡 hover（`CategoryGrid.astro`）、產業頁深色面板的按鈕與連結（`companies.template.astro`）、意見回饋的第二強調色（`FeedbackWidget.astro`）。
- **資料色（不動）**：`categoryConfig.ts` 與 `--cat-technology`（科技分類的類別色）、`dataConfig.ts`（產業別）、`EconCharts.astro`、dashboard 的 js／css、`graph.astro`、聲景頁、`--status-vital-cells`、`ReaderDoors` 的 blue 門、`TimelineDay` 的 `accent="blue"`、`dark-polish.css` 裡 dashboard 貢獻者分區的三色。這些是「這一類資料用這個顏色」，換掉會讓圖例跟其他頁對不上，屬於類別色收斂那條線（四套色盤待決），這次不碰。`brand.template.astro:336` 是識別頁展示舊版的示意，保留。

### 2.3 其他舊色系（只記錄，這次不改）

站上還有一套更早的綠色系：`#1a3c34`（29 檔 112 次，多半是標題與深色字）、`#2d5016`（10 檔 76 次）、`#006d77`（8 檔 29 次）、`#065f46`（13 檔 44 次）。換完之後它們會跟臺灣青 `#007864` 並存，色相接近但不同。另外 slate 系的中性色（`#64748b` 138 次、`#94a3b8` 116 次、`#1a1a2e` 145 次等）跟新的 ink 色幾乎同值，視覺上不會跳。這兩批都列為後續待決，見 §八。

## 三、發散：三個方案

| 方案                       | 做法                                                                           | 改動面                              | 好處                                                         | 代價                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| **A｜token 改指向**        | `tokens.css` 裡 `--color-*` 的值改成 `var(--id-*)`，淺深兩組各自對應；元件不動 | 1 檔改值，177＋1,179 處引用自動跟上 | 一處改、全站生效；回滾只要還原一個檔；跟 `/brand` 頁同一組值 | 寫死藍色的地方不會跟上；`--color-*` 跟 `--id-*` 兩套名字並存                                                                  |
| **B｜逐元件改讀 `--id-*`** | 把 1,356 處 `var(--color-*)` 全部改寫成 `var(--id-*)`，再刪掉 `--color-*`      | 約 60 檔                            | 只剩一套名字                                                 | 超過 50 檔（§自主權邊界的大規模重構線）；跟分類表收斂 session 大面積撞檔；回滾要還原 60 檔；換來的只是命名統一，畫面跟 A 一樣 |
| **C｜A＋介面寫死藍色掃除** | A，再加上 §2.2「介面色」那一堆寫死藍色改讀 `--id-*`                            | 約 15 檔                            | 畫面上看得到的舊藍色全部消失；資料色維持原樣                 | 比 A 多碰 14 個檔，其中 `CategoryGrid`、`category-hub` 也在分類表 session 的範圍裡（只動顏色那幾個字，衝突以 rebase 處理）    |

**判準**：

1. 改動面要能回滾（MANIFESTO §8 有 SOP 就跑 ＋ 神經迴路「批次修正必須先 dry-run」）；
2. 不碰 §自主權邊界 >50 檔重構線；
3. 資料色跟介面色分開（REFLEXES #38 混維度：同一個 `#3b82f6` 在焦點框是介面色，在科技分類是資料色，處置相反）；
4. 驗收量的是實際渲染，不只是 token 表（REFLEXES #82 量替身）。

**定案：C（以 A 為核心）**。A 單獨做的話，文章腳註、關於頁、更新日誌、產業頁、鍵盤焦點框都還是藍的，哲宇要的「整體換掉」不成立；B 的成本全花在命名，畫面沒有比 C 多得到什麼。`--color-*` 這個名字留著當語意層（bg／ink／surface／accent），值由識別系統提供，日後要統一命名再另案處理。

## 四、對照表（舊 token → 新 token）

| 舊 token           | 淺色指向       | 深色指向       | 新值（淺／深）         |
| ------------------ | -------------- | -------------- | ---------------------- |
| `--color-bg`       | `--id-paper`   | `--id-paper`   | `#ffffff` ／ `#0f1b1f` |
| `--color-bg-soft`  | `--id-paper-2` | `--id-paper-2` | `#f3f6f5` ／ `#152429` |
| `--color-surface`  | `--id-paper`   | `--id-paper-2` | `#ffffff` ／ `#152429` |
| `--color-ink`      | `--id-ink-1`   | `--id-ink-1`   | `#13222a` ／ `#e9f0ee` |
| `--color-ink-soft` | `--id-ink-2`   | `--id-ink-2`   | `#435258` ／ `#b9c6c5` |
| `--color-border`   | `--id-line`    | `--id-line`    | `#dce3e1` ／ `#26383e` |
| `--color-accent`   | `--id-brand`   | `--id-brand`   | `#007864` ／ `#45c2ab` |

`--color-surface` 刻意分模式：淺色的卡片跟頁面同為白、靠邊框分層；深色若也指 `paper`，卡片會跟頁面同色，所以深色指 `paper-2` 抬一階，跟舊值（`#141418` 比 `#050505` 亮一階）的關係一致。

**新增的 token**（都在 `tokens.css`）：

- `--id-ok` ／ `--id-warn` ／ `--id-bad`：identity.json 有、CSS 版漏收的三個狀態色，補齊。
- `--id-night-brand`（`#45c2ab`）、`--id-night-brand-strong`（`#7dd8c6`）、`--id-night-on-brand`（`#0b1517`）：給「不論淺深模式底都是深色」的面用（產業頁深色面板、首頁夜色帶）。值取 identity.json 深色那組，淺深模式同值。
- `--color-accent-on-ink`：放在 `--color-ink` 底上的強調色。右下角三顆浮動鈕（`.md`、Aa、回到頂端）是 ink 底配 accent 字，臺灣青比舊藍暗，直接沿用會掉到 3.0（淺）與 1.9（深），所以這個 token 取相反模式那組的 brand：淺色 `#45c2ab`、深色 `#007864`。

## 五、對比度（identity.json `text_pairs` ＋ 實際組合）

`text_pairs` 17 組在淺、深兩個模式全部過 AA（最低是 `line-strong` 對 surface 3.45／3.56，屬大字標準 3.0）。表外、這次改動會產生的實際組合：

| 組合                            | 模式   |   舊 | 新（未處理） |                        新（處理後） |
| ------------------------------- | ------ | ---: | -----------: | ----------------------------------: |
| accent 字 on 白底（連結、腳註） | 淺     | 3.68 |         5.43 |                                5.43 |
| 浮動鈕：accent on ink           | 淺     | 4.64 |         3.00 | 7.4（改用 `--color-accent-on-ink`） |
| 浮動鈕：accent on ink           | 深     | 2.32 |         1.90 |                         4.7（同上） |
| skip link：bg 字 on accent 底   | 淺／深 |    — | 5.43 ／ 7.99 |                                同左 |
| 品牌色 on 夜色帶 `#102119`      | 淺     |    — |         3.09 |     7.62（改用 `--id-night-brand`） |

舊藍色在白底上本來就只有 3.68，沒過 AA；換成臺灣青反而升到 5.43。實作後的驗收以 Playwright 量 computed style 為準（§七）。

## 六、實作清單

**Commit 1｜accent 與介面藍色**（可單獨回滾）

1. `tokens.css`：`--color-accent` 淺深兩處改指 `--id-brand`；加 `--color-accent-on-ink`、`--id-ok/warn/bad`、`--id-night-*`；更新檔頭那句「不在這裡默默改」的註解。
2. `global.css`：焦點框兩處改 `var(--color-accent)`；`.floating-md` 字色改 `--color-accent-on-ink`。
3. `ReaderSettings.astro`：Aa 與回到頂端兩顆浮動鈕的字色改 `--color-accent-on-ink`。
4. `article.template.astro`：腳註上標三處改 `--color-accent`。
5. `Header.astro`、`LanguageStatement.astro`、`CommitLog.astro`、`CategoryGrid.astro`、`category-hub.template.astro`、`FeedbackWidget.astro`：寫死藍色改讀 token。
6. `changelog.template.astro` ＋ `dark-polish.css`：連結、搜尋框焦點、篩選膠囊、時間軸目前位置。**三處連動**：模板的 class 字串、`classList.toggle()`、`dark-polish.css` 的屬性選擇器用同一串字，三處同一個 commit 改齊。
7. `about.template.astro`：整頁藍色系改 `--id-brand`／`--id-brand-strong`／`--id-brand-soft`。
8. `companies.template.astro`：深色面板的按鈕、連結、數字改 `--id-night-*`。
9. `dark-polish.css`：註解裡描述「accent 是淺藍」的句子跟著改。

**Commit 2｜中性色與深色底**（可單獨回滾）

1. `tokens.css`：bg／bg-soft／surface／ink／ink-soft／border 改指 `--id-*`（§四）。
2. 深色底從 `#050505` 變 `#0f1b1f` 之後，照「近黑」調的深色 token 要一起重調，否則首頁色帶的節奏會被吃掉：`--surface-band-sage`、`--surface-band-mist`、`--surface-paper`、`--surface-band-night`、`--scene-nature-bg`。

## 七、驗收

1. `npx astro build` 通過。
2. Playwright 截圖：首頁、文章頁（〈從張懸到安溥〉）、分類頁（歷史）、`/data/`、`/terminology/`、`/dashboard/`、`/about/`，各 1440 與 390 寬、淺色與深色，共 28 張；改前拍正式站、改後拍本機 build，逐張自己看過。
3. 對比度：`text_pairs` 全過，加上 §五表外組合以 computed style 實量。
4. 推之前 `npm run check:types`、`npm run test:contracts`。

截圖存放：`reports/assets/identity-colors-2026-12-02/before/`、`after/`（WebP）。

## 八、範圍外與後續待決

- **類別色與資料視覺化**：照任務邊界不動（§2.2 資料色那一堆）。
- **舊綠色系**（`#1a3c34`、`#2d5016`、`#006d77`、`#065f46`，合計約 260 處）：換完之後跟臺灣青並存。要不要收斂成 `--id-ink-1`／`--id-brand-strong` 是下一個設計決定。
- **slate 系寫死中性色**：跟新 ink 色接近，暫留。
- **`--color-*` 與 `--id-*` 兩套名字並存**：方案 B 的命名統一另案。
- **dark-polish.css 的寫死深色面**（`#1e293b` 等少數）：深色底改成帶青的 `#0f1b1f` 後，這些 slate 面會略偏冷，實作後看截圖決定要不要順手處理。

## 九、風險

- 深色模式整體底色從近黑變成帶青的深色，是這次最大的視覺變化；Commit 2 可單獨回滾。
- `--color-border` 從 8% 透明改成不透明 `#dce3e1`，淺色邊框會略深一點。
- 分類表收斂 session 同時在改 `CategoryGrid.astro`、`category-hub.template.astro` 等檔；這次只動顏色那幾個字，衝突以 rebase 處理。

## 十、實作後記與驗收結果（2026-12-02 21:00–21:10）

**落地的 commit**（main 上的 hash）：`5d914252b4`（本報告＋改前截圖）、`4f84ae6855`（accent 與介面藍色，14 檔）、`2a443cb2c6`（中性色與深色底，只動 `tokens.css`）、`b4302e8caf`（兩個「本來就是深底」的區塊）、`90b89270e8`（驗收結果），以及 §十一 補驗那一個 commit。

**實作中多出來的一件事**：`data-hub.css` 的 `.dh-section.is-dark` 跟首頁夜色帶 `.home-band--night` 都在區塊內重新定義了 ink 與 surface，但沒重新定義 accent。舊藍色放深底約 4.6，臺灣青淺色值放深底只剩約 3，所以兩處各加一行 `--color-accent: var(--id-night-brand)`。這兩行是在第一次 build 打包 CSS 之後才改的，第二次 `astro build` 才進 `dist/`，用 grep 打包檔確認過。

**build**：`npm run prebuild && npx astro build` 通過（20,607 頁）；補完上面兩行後再 `npx astro build` 一次，通過。`npm run check:types` 0 errors，`npm run test:contracts` 全過。

**對比度實量**（`contrast-live.mjs`，Playwright 讀 computed style、往上疊背景色算實際對比；9 頁 × 淺深 × 19 個選擇器）：

| 量測對象                 | 不到 AA 的數量 | 主要是哪些                                                           |
| ------------------------ | -------------: | -------------------------------------------------------------------- |
| 改前（正式站 taiwan.md） |             23 | 深色模式右下浮動鈕 2.32（每頁兩顆）、更新日誌與產業頁的白字藍底 3.68 |
| 改後（本機 build）       |              1 | 深色文章頁「你可能也想讀」卡片標題 1.23（改前 1.04，見下方既有問題） |

這張表的範圍只有 9 頁、19 個指定選擇器；更廣的類別掃描見 §十一。

原始紀錄：`reports/assets/identity-colors-2026-12-02/contrast-before.txt`、`contrast-after.txt`；腳本 `contrast-live.mjs`、`shots.mjs` 一起放在同一個資料夾（在 repo 根目錄跑，import `playwright`）。

**截圖**：`reports/assets/identity-colors-2026-12-02/before/`（正式站）與 `after/`（本機 build），檔名 `{before|after}-{home|article|category|data|terminology|dashboard|about}-{1440|390}-{light|dark}.webp`，各 28 張，逐張看過。主要差異：

- 強調色：導覽、連結、腳註上標、Aa 與 `.md` 浮動鈕從藍變臺灣青；關於頁的按鈕、標籤、引言從藍變臺灣青。
- 深色底：從近黑 `#050505` 變深青黑 `#0f1b1f`，卡片抬一階到 `#152429`。
- 首頁與文章頁的大標題字型在本機截圖跟正式站不同，是 justfont 網路字型只對正式網域授權，跟這次改色無關。

**換色過程撞見、但改前就存在的問題**（不在這次範圍，留給後續）：

1. 深色模式文章頁底部「你可能也想讀」卡片：標題寫死舊綠 `#1a3c34`，放在深色卡片上幾乎看不見（改前 1.04、改後 1.23），每行字後面還有一塊淺色底。屬於 §2.3 舊綠色系那一批，`dark-polish.css` 有替 explore／latest／category 頁的卡片補深色規則，文章頁沒有。
2. 分類頁（歷史）手機寬度的語言切換鈕顯示「HI」，正式站一樣。

## 十一、補驗（推上 main 之後，21:15–21:25）

advisor 指出三塊出貨前沒看到的地方，`dist/` 還在，直接重開本機伺服器補量：

1. **首頁整頁**（`after/after-home-full-1440-{dark,light}.webp`、`after-home-full-390-dark.jpg`；先前的截圖都只有首屏）：深色模式下工具區、竹青帶、紙色帶、霧藍帶彼此分得開，也跟 `#0f1b1f` 的底分得開；夜色帶比底更深，生命體卡片清楚；繁中宣言那塊寫死淺底的區塊在深色模式仍是淺底，連結 `#005a4b` 可讀。1440 深色逐段看過，另外兩張存檔未逐段看。
2. **更新日誌的互動狀態**：淺色的時間軸目前位置是 `#005a4b` 配 `#e0f0eb`，正確。深色量到白字配 10% 淡底，臺灣青標示不見了：連結的 hover class 被 `dark-polish.css` 兩條子字串規則（`[class*='bg-[#f1f5f9]']`、`[class*='text-[#1e293b]']`）命中，Commit 1 刪掉的那條舊規則原本壓著它們。補一條明寫目前位置的深色規則，重 build 後量到 `#7dd8c6` 配 `#173a36`（7.38）。搜尋框 `focus:ring-[var(--color-accent)]/20` 有產出 CSS（打包檔裡是 `color-mix(in oklab, var(--color-accent) 20%, transparent)`）。提交紀錄連結深色是 `#45c2ab` 配 `#152429`。
3. **「寫死底色、裡面讀臺灣青」的類別掃描**（`sweep.mjs`）：21 頁（加上健康、預算、住宅、名字、工具、專題、所得、產業、探索、最新等先前沒量的頁）× 淺深兩模式，走過所有可見文字，computed color 是臺灣青四個值（`#007864`、`#45c2ab`、`#005a4b`、`#7dd8c6`）之一的全部算對比：共 3,081 個元素，0 處不到 AA。限制：底色是漸層或圖片的元素算不出背景，略過不計。
