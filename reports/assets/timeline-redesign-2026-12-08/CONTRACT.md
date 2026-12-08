# /timeline 改版：元件之間的約定

設計報告：`reports/design-timeline-redesign-2026-12-08.md`。這份是給同時動工的幾個子代理對齊用的，每個人只寫自己的檔，靠這份約定接得起來。

## 1. 誰寫哪個檔

| 檔案                                             | 負責                       |
| ------------------------------------------------ | -------------------------- |
| `src/components/timeline/TimelineCover.astro`    | L1                         |
| `src/components/timeline/TimelineOverview.astro` | L1                         |
| `src/components/timeline/TimelineToc.astro`      | L2                         |
| `src/components/timeline/TimelineChapter.astro`  | L3                         |
| `src/components/timeline/TimelineAnchors.astro`  | L4                         |
| `src/components/timeline/TimelineArticles.astro` | L4                         |
| `src/components/timeline/TimelineFigures.astro`  | L4                         |
| `src/utils/article-thumb.ts`                     | L4                         |
| `src/i18n/timeline.ts`                           | U1                         |
| `src/templates/timeline.template.astro`          | L5（第二波，其他人不要動） |
| `src/styles/timeline.css`                        | L5（第二波，其他人不要動） |

不要動清單以外的任何檔。不要 `git add`、不要 commit、不要跑 `npm run build` 或開發伺服器（好幾個人同時跑會互相蓋 `dist/`）。寫完用 `npx prettier --write <你的檔>` 整理格式。

## 2. 樣式

- 每個元件自己帶 `<style>`（Astro scoped）。要管到子元件（例如 `ArticleCard`）裡的元素時用 `:global()`。
- class 一律 `tl-` 開頭。**class 名裡不能出現 `card` 這四個字母**（`src/styles/dark-polish.css` 會在深色模式對含 `card` 的 class 鋪半透明底）。
- **顏色只能用這些變數**，不寫任何色碼、不用 Tailwind 的顏色 class、不用 `dark:`：
  `--id-paper`、`--id-paper-2`、`--id-paper-3`、`--id-line`、`--id-line-strong`、`--id-ink-1`、`--id-ink-2`、`--id-ink-3`、`--id-brand`、`--id-brand-strong`、`--id-brand-soft`、`--id-on-brand`。深色模式會自動切換，不用另外寫。
- **不用時代色**。`timeline-eras.json` 的 `color` 欄位不要讀。
- **形狀**：直角為主。圓角只有 `0`、`8px`（卡片）、`16px`（標籤）。不加陰影（封面那張紙卡例外，見 L1 的說明）。線都是 `1px solid var(--id-line)`；章首那條墨線是 `1px solid var(--id-ink-1)`。
- **字體**：
  - 數字（年份、年數、編號、統計）：`font-family: var(--tl-font-num, 'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, monospace); font-variant-numeric: tabular-nums;`
  - 章號大數字：`font-family: var(--tl-font-display, 'Newsreader', 'Noto Serif TC', serif); font-weight: 400;`
  - 標題：`var(--font-title)`；內文：`var(--font-reading)`；介面小字：`var(--font-interface)`。
  - 這兩支網路字（IBM Plex Mono、Newsreader）由 L5 在模板載入，元件不要自己載。
- **小標**（「關鍵時刻」「從這篇讀起」這種）統一用全域 class `tl-label`，由 L5 在 `timeline.css` 定義（等寬字、0.72rem、字距 0.08em、`--id-ink-3`）。元件只要掛上這個 class，不要自己再寫樣式。小標的標籤用 `<h3 class="tl-label">`。
- **間距**：大間距用 `--space-4`（1.5rem）、`--space-5`（2rem）、`--space-6`（2.5rem）、`--space-7`（3rem）、`--space-8`（4rem）。小間距直接寫 0.25／0.5／0.75／1rem。
- **斷點**：手機 `@media (max-width: 719.98px)`；桌機側欄 `@media (min-width: 1024px)`。
- **方向**：一律用邏輯屬性（`margin-inline`、`padding-inline-start`、`inset-inline-start`、`border-inline-start`、`text-align: start`）。不寫 `left`／`right`／`ml-`／`pr-`。阿拉伯文頁是右到左。
- 全站有幾條會干擾的規則，要蓋掉：`main img` 有 `max-height: 400px` 與 `border-radius: 12px`（`src/styles/global.css:392-397`）；`main a` 會加底線（`global.css:404-423`）。
- 觸控區至少 44×44 px。動態只准淡入與顏色轉場，並尊重 `prefers-reduced-motion`。
- 沒有 JS 時所有內容都要看得到、連結都能用。

## 3. 文字

元件不自己翻譯。所有顯示的字串都由模板翻好，用 props 傳進來。元件裡不能出現任何寫死的中文或英文顯示文字（`aria-label` 也一樣）。

## 4. 各元件的 props

```ts
// 文章摘要型別：import type { ArticleSummary } from '../../utils/articles-index';

// ── L1 ─────────────────────────────────────────────
// TimelineCover.astro
interface CoverProps {
  kicker: string; // 小標，等寬字
  title: string; // <h1>
  subtitle: string;
  stats: { value: number | string; label: string }[]; // 8 個時代／40 個關鍵時刻／89 篇文章
}

// TimelineOverview.astro
interface OverviewEra {
  id: string; // 章的錨點 id
  num: string; // '01'…'08'
  title: string; // 例「世界航線上的福爾摩沙」
  subtitle: string; // 慣稱，例「荷西競逐」
  yearsLabel: string; // 例「1624–1662」
  start: number | null; // 西元年；史前是 null
  end: number;
  durationLabel: string | null; // 例「38 年」；史前是 null
  thumb?: { src: string; isTile: boolean }; // 小方縮圖（可能沒有）
}
interface OverviewProps {
  label: string; // 小標「八個時代」
  title: string; // <h2>「1624 年以來的四百年，清治佔了一半以上」
  note: string; // 比例條的說明
  eras: OverviewEra[];
}

// ── L2 ─────────────────────────────────────────────
// TimelineToc.astro
interface TocProps {
  label: string; // nav 的 aria-label 與桌機清單上方的小標
  items: { id: string; num: string; label: string }[];
}

// ── L3 ─────────────────────────────────────────────
// TimelineChapter.astro，兩個 slot（2026-12-08 第二輪改）：
//   - side（具名）：導言下方的短內容，模板放 TimelineFigures（`<Fragment slot="side">`，
//     要寫在 TimelineChapter 的直接子層）。≥1280 導言＋side 疊在左欄、年表在右欄跨兩列；
//     DOM 順序是 導言 → 年表 → side，<1280 照這個順序由上往下。side 裡的人物在 ≥1280 排成一欄
//     （TimelineChapter 設 --tl-figure-min: 100%，TimelineFigures 讀這個變數決定欄寬下限）。
//   - 預設：TimelineAnchors、TimelineArticles。只有一篇主幹的章包一層 .tl-split，
//     ≥1024 大卡在左、文章列在右；兩篇主幹的章是兩張大卡並排、文章列在下。
//   兩個 slot 都先 render 成字串、去空白後才決定要不要輸出外框（空的運算式不會留下空殼）。
interface ChapterProps {
  id: string; // section 的 id，不能改
  num: string; // '01'…'08'
  yearsLabel: string;
  title: string; // <h2>
  subtitle: string;
  intro: string;
  eventsLabel: string; // 小標「關鍵時刻」
  events: { year: string; title: string; desc: string; href?: string }[];
}

// ── L4 ─────────────────────────────────────────────
// 三個元件都要能自己適應容器寬度（模板會把它們放進不同寬度的格子：
// 只有一篇主幹文章的章，≥1024 大卡佔左半、文章列佔右半；人物在章首的 side slot）。
// 用 auto-fill／auto-fit 的格線，不要寫死欄數。
// TimelineAnchors 另有兩個由元件自己加的 class：tl-anchor-noread（沒有閱讀分鐘，CTA「讀這篇」改用介面字型）、
// tl-focus-top／tl-focus-upper（照片封面的裁切焦點，對照表在元件的 COVER_FOCUS，之後應搬到資料層）。
// 手機（<720）大卡封面 3:1、描述最多兩行；其他寬度 2:1、最高 16rem。
interface ReadingItem {
  entry: ArticleSummary; // 本語言的文章摘要（沒有譯文時是中文原文的）
  href: string;
  image?: string; // 封面：本語言文章的 image，沒有就給中文原文的；都沒有就是 undefined
}

// TimelineAnchors.astro：主幹文章大卡，用 <ArticleCard density="premium">，
// coverImage 一定要有值（coverOrTile）。
interface AnchorsProps {
  lang: string;
  label: string; // 小標「從這篇讀起」
  items: ReadingItem[];
  eager?: boolean; // 第一章的圖用 eager，其餘 lazy
}

// TimelineArticles.astro：文章列，用 <ArticleCard density="row"> 加 rowThumb／rowThumbIsTile。
interface ArticlesProps {
  lang: string;
  label: string; // 小標「這個時代的文章」
  items: ReadingItem[];
}

// TimelineFigures.astro（欄寬下限可由外層用 --tl-figure-min 調，預設 9.5rem）
interface FiguresProps {
  label: string; // 小標「這個時代的臉」
  figures: { href: string; name: string; image?: string }[]; // image 同上，是封面路徑
}

// src/utils/article-thumb.ts
// 有封面且 public/article-images/_thumbs/ 底下有 160px 版就用它；否則用分類花磚。
export function rowThumbOf(
  image: string | undefined,
  category: string,
): { src?: string; isTile: boolean };
// 大卡封面：有封面用封面；沒有就用分類花磚 512 版（/brand/tile/render/cat-<分類>.webp）。
export function coverOrTile(
  image: string | undefined,
  category: string,
): { src?: string; isTile: boolean };
```

## 5. 掛鉤（跨元件要對上的屬性）

- 章與章之間不換底色（整頁是紙白），靠大編號、墨線與留白分段。
- 章的根元素：`<section id={id} class="tl-chapter" data-tl-chapter>`，並設 `scroll-margin-top: calc(var(--header-h, 110px) + 4.5rem)`。
- 目錄連結：`<a href={`#${id}`} data-tl-toc-link={id}>`。L2 的腳本用 `IntersectionObserver` 觀察 `[data-tl-chapter]`，把對應的連結標成 `aria-current="location"`。
- 總覽的每一列是連到 `#${id}` 的連結。
- GA 標記沿用舊名，不改：所有連結與文章卡帶 `data-ga-section="timeline_page"`；事件連結 `data-ga-label="event_link"`、人物 `data-ga-label="figure_chip"`。新加的：目錄連結 `data-ga-label="toc_link"`、總覽列 `data-ga-label="overview_era"`。
- `--header-h` 是全站導覽列實際擋住的高度（`Header.astro` 量的），黏住的東西用它定位。

## 6. 參考寫法（只讀，不要改）

- 牆加紙卡：`src/templates/category-hub.template.astro`（`.hub-band`、`.hub-card`，L338–361、L1179–1246）；`src/components/home/HallBook.astro`（L110–133、L308–343）。
- 側邊目錄與手機錨點列：`src/components/travel/TravelToc.astro`、`src/styles/travel/layout.css`（`.tv-toc*`）。
- 文章列帶縮圖：`src/components/home/HallBook.astro` L204–221；`src/components/travel/TravelProse.astro` L125–160。
- 文內年表模組的結構與樣式：`src/utils/article-render.ts` L842–861、`src/styles/article-modules.css` L456–509。
- 識別手冊的章首、標籤、圖說樣式：`src/templates/brand.template.astro` L2898–2942、L2698–2716。
- 現行模板（要被換掉的）：`src/templates/timeline.template.astro`。
