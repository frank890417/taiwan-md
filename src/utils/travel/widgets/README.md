# 旅遊手冊 widgets

章節散文（`src/data/travel/chapters/{zh,en}/*.md`）裡的 ` ```tw-xxx ` 區塊，由這個資料夾裡同名的 widget 渲染成 HTML。設計脈絡：`reports/design-taiwan-travel-handbook-2026-12-06.md` §十六、§十七。

## 怎麼加一個 widget

1. 新增 `tw-xxx.ts`，`export default` 一個物件：

   ```ts
   import type { TravelWidget } from '../render-core';
   import { rows } from '../widget-utils';

   const widget: TravelWidget = {
     kind: 'tw-xxx',
     render(body, ctx) {
       // body：區塊內文，已解開 HTML entity；rows(body) 以 | 分欄
       return ''; // 沒東西可畫就回空字串，頁面不留殘骸
     },
     clientScript: undefined, // 可選：瀏覽器端互動 IIFE，頁面用到才輸出一次
   };
   export default widget;
   ```

2. `facts.ts` 用 `import.meta.glob('./widgets/*.ts', { eager: true })` 自動註冊，不用改別的檔。未註冊的 kind 輸出空字串。
3. 樣式放 `src/styles/travel/xxx.css`，模板自動載入整個資料夾。

## ctx 可以用的東西（定義在 `render-core.ts` 的 `TravelWidgetCtx`）

| 名稱                                     | 用途                                                                |
| ---------------------------------------- | ------------------------------------------------------------------- |
| `lang`、`zh`                             | 目前頁面語言；zh-TW 頁讀中文散文，其他 12 語讀英文散文              |
| `byId`、`isRenderable(f)`                | 事實表；**未驗證或不存在的 id 一律不畫**                            |
| `pick(t)`、`esc(s)`                      | 取目前語言的字串、HTML 跳脫                                         |
| `inline(id, mode)`                       | 行內短句（`'fact'`）或整句（`'claim'`）＋出處小圖示，會自動登記來源 |
| `use(id)`                                | 只登記來源、不輸出文字（自己排版事實時用）                          |
| `useSource({...})`                       | 登記非事實 id 的來源（免簽名單、氣象署資料、站點表）                |
| `staleAttrs(f)`                          | 逾期屬性字串，加在自己的列上，瀏覽器端會自動亮「可能已變動」        |
| `icon(name)`                             | 站上行線圖示（`src/icons/taiwan-icons.mjs`）                        |
| `visa`、`climate`、`transit`、`chapters` | `visa-free.json`、`climate.json`、`transit.json`、首頁章卡資料      |

## tw-fact 摺疊

`tw-fact` 區塊（每行一個事實 id）裡，一行 `+ 標籤` 表示從下一行起的 id 收進原生 `<details class="tv-more">`，預設收合、不靠 JS、內容仍在 HTML 裡。

## tw-checklist 清單

`tw-checklist` 區塊每行 `狀態 | 事實 id`，狀態是 `free`（免稅）、`limit`（有限量）、`declare`（要申報）、`no`（不能帶）、`fine`（罰則）、`info`（須知）；`# 組標題` 一行為可選的分組小標。每列是原生 `<details>`：summary 只有「圖示＋狀態文字＋事實 short（第一組數字放大）」，展開才是完整 claim。事實缺 `short` 時退回整句 claim，所以上這個 widget 的事實應先補 `short`。

## tw-scenes 場景卡（你會遇到的）

每行一個 scene id，對到 `src/data/travel/scenes.json` 的 `scenes[].id`。每張卡：一張圖、兩三字標題（宋體）、一兩句、一行「讀〈文章名〉」（en 頁「Read: 標題」）。容器寬 ≥720 px 排四欄，以下兩欄。卡上的字全部來自 `scenes.json`，程式裡不寫句子。

- `image`：`photo:<key>` 讀 `src/data/travel/scene-photos.json`（卡片最下面一行小字：拍攝地、年份、作者、授權；§18.7「寫在卡片下緣」）；那個檔、那個鍵、或 `src` 指的檔不存在時，改用 `fallback`（`tile:<slug>`）。`tile:<slug>` 用 `public/brand/tile/render/travel-<slug>-256.webp`，`tile:cat-<x>` 用分類磚；花磚檔不在時退回文章所屬分類的磚（再不在才用 `cat-lifestyle`），一律 `fs.existsSync` 判斷，不會 404。
- 文章連結：`article` 是相對 `knowledge/` 的中文路徑。zh 頁連原文，其他語言連英文譯文，找不到譯文退回中文。標題用 `articles-index.ts` 的 `getArticleByZhPath` 取；它是非同步的，所以 `tw-scenes.ts` 在模組載入時（top-level await）先把 `scenes.json` 用到的文章解析好，render 時只查表。連結文字取標題冒號前那段，完整標題放 `title` 屬性。
- 查核欄位（不顯示）：`sourceClause` 是文章裡到腳註記號為止的那一個子句，逐字照 md（含 `**`）；`moreClauses` 是同一條腳註罩到的其他子句；`footnote` 是記號；`checked` 是點開來源核對到的原文與日期。存的是子句不是整段，記號後面的話不算有出處。檢查（scenes 與 voices 一起查，在 repo 根目錄跑，「找不到 0」才算過）：

  ```sh
  python3 - <<'EOF'
  import json, re
  d = json.load(open('src/data/travel/scenes.json')); bad = 0
  for e in d['scenes'] + d['voices']:
      md = open(f"knowledge/{e['article']}.md").read(); fn = e['footnote'].split()[0]
      for c in [e['sourceClause'], *e.get('moreClauses', [])]:
          if not re.search(re.escape(c) + r' ?' + re.escape(fn), md): bad += 1; print('✗', e['id'], c[:30])
  print('找不到', bad)
  EOF
  ```

## tw-voices 他們這樣說

每行一個 voice id（`scenes.json` 的 `voices[].id`）。一欄一人：可選的一行 `context`（談什麼）、引語（宋體大字）、姓名、一行身分、「引自 Taiwan.md〈文章名〉，原始出處見該文腳註」連到文章。容器 ≥640 px 三欄，以下一欄。引號是全頁唯一用九重葛（`--id-signal`）的地方，其他 widget 的樣式不准用這個色。引語只收站上文章裡帶腳註、有名有姓的原話；文章裡沒有的半句（即使來源有）不上。

## tw-ten 行前十件事

每行 `標籤 | 事實 id | 錨點`。標籤是兩到四字名詞；錨點是頁內段落 id（`entry`、`getting-around`…，可省略）。每列是原生 `<details>`（照 tw-checklist）：summary 是 48 px 小磚、Mono 編號（在磚旁的紙上）、標籤、事實的 `short`（第一組數字放大）；展開是完整 claim（帶 ↗）與「看細節」連到 `#錨點`。容器 ≥640 px 兩欄、由上往下排（左 1–5、右 6–10）。小磚是十片不同的現成分類磚，順序寫死在 `TILES`，按列輪流。為了一頁一事實，十件事用到的 id 不要在同頁其他段再出現。

## tw-strip 花磚收邊列

區塊內容可空：

````
```tw-strip
```
````

畫一排一片高的花磚，滿內容區寬，做法比照 `Footer.astro` 的 `.footer-tiles`（同一張 `/images/footer-tiles.webp` 橫向重複），不加陰影。§18.7：全頁只用三處（封面下、「他們這樣說」之後、「出事了」之前）。

## 三條規矩

1. **數字只從資料來**。widget 裡不寫死任何規定、價格、日期、數量；要的資料不在 JSON 就先補事實（走核對腳本），不要寫進程式或散文。
2. **預設全部看得見**（graph.md §三.9）：伺服器先把完整內容畫出來，JS 只做篩選、標亮、列印。關掉 JS 頁面照樣完整。
3. **照識別手冊**（/brand，v3.0）：顏色只用 `--id-*` token，資料圖用手冊的類別六色與序列五階；卡片 1 px 線、圓角 8 px、標籤 16 px、不加陰影；數字用 IBM Plex Mono；方向一律 inline-start／inline-end（阿拉伯文頁會翻轉）。

改完跑 `python3 scripts/tools/travel-fact-check.py`（會檢查所有 tw-\* 區塊裡的事實 id）。
