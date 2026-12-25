/**
 * tw-scenes — 「你會遇到的」場景卡。body：每行一個 scene id（src/data/travel/scenes.json 的 scenes[].id）。
 *
 * 一張卡：上面一張圖、圖下的紙上放兩三字標題（宋體）、一兩句、一行「讀〈文章名〉」，照片卡最下面一行署名。
 * 卡上的字全部來自 scenes.json，這裡不寫任何句子。sourceClause／moreClauses／checked 是查核用的，不顯示。
 *
 * 圖：
 *   photo:<key> → src/data/travel/scene-photos.json 的那一筆（T7 維護）。檔不存在、鍵不存在、
 *                 或 src 指的檔不在 public/ → 改用 fallback（tile:<slug>），再沒有就用分類磚。
 *                 卡片下緣一行小字：拍攝地、年份、作者、授權（不貼在照片正下方，同列卡片的標題才對齊）。
 *   tile:<slug>  → public/brand/tile/render/travel-<slug>-256.webp；slug 以 cat- 開頭就直接用 cat-<x>-256.webp。
 *                 檔不存在時退回 fallback 寫的 tile:cat-<x>，沒寫就用文章所屬分類的磚，再沒有才用 cat-lifestyle
 *                 （介面契約 §2 的佔位規則：一律用 fs.existsSync 判斷，不准 404）。
 *
 * 文章連結：article 是相對 knowledge/ 的中文路徑。zh 頁連中文原文；其他語言（頁面讀英文散文）連英文譯文，
 * 找不到譯文退回中文。標題用 articles-index.ts 的 getArticleByZhPath 取（非同步），
 * 所以在模組載入時先解析好 scenes.json 用到的每一篇（top-level await），render 時只查表。
 * 連結文字取標題冒號前那一段（〈天燈：1820 報平安的信號…〉→〈天燈〉），完整標題放在 title 屬性。
 *
 * 這個檔也匯出 tw-voices 共用的小工具（SCENES_DATA、articleRef、readLink、tileImg）；
 * 具名匯出不會被 facts.ts 當成 widget 註冊（它只收 default 與 widget）。
 */
import { ENABLED_LANGUAGE_CODES } from '../../../config/languages';
import { tx } from '../../../i18n/overlay.ts';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { esc, type TravelWidget, type Txt } from '../render-core';
import scenesJson from '../../../data/travel/scenes.json';
import { getArticleByZhPath } from '../../articles-index';
import { DEPS_ENABLED, recordDep, recordGroup } from '../../build-deps';

export interface SceneEntry {
  id: string;
  title: Txt;
  text: Txt;
  article: string;
  sourceClause: string;
  moreClauses?: string[];
  footnote: string;
  image: string;
  fallback?: string;
}

export interface VoiceEntry {
  id: string;
  quote: Txt;
  name: Txt;
  role: Txt;
  context?: Txt;
  article: string;
  sourceClause: string;
  footnote: string;
}

interface ScenesFile {
  scenes: SceneEntry[];
  voices: VoiceEntry[];
}

export const SCENES_DATA = scenesJson as unknown as ScenesFile;

/* ── 文章標題與連結（模組載入時解析好） ─────────────────────────────── */

export interface ArticleRef {
  href: string;
  /** 冒號前的短標題（連結文字） */
  title: string;
  /** 完整標題（title 屬性） */
  full: string;
}

/** 站上標題多是「主題：副標」。連結文字只取主題那一段。 */
function shortTitle(t: string): string {
  const m = /^(.+?)(?:：|:\s)/.exec(t);
  return m && m[1].trim() ? m[1].trim() : t;
}

async function resolveRef(
  lang: string,
  path: string,
): Promise<ArticleRef | null> {
  const i = path.indexOf('/');
  if (i < 1) return null;
  const cat = path.slice(0, i).toLowerCase();
  const slug = path.slice(i + 1);
  const hit = await getArticleByZhPath(lang, cat, slug);
  if (!hit) return null;
  const prefix = hit.lang === 'zh-TW' ? '' : `/${hit.lang}`;
  return {
    href: `${prefix}/${hit.article.category}/${encodeURIComponent(hit.article.slug)}`,
    title: hit.article.shortTitle || shortTitle(hit.article.title),
    full: hit.article.title,
  };
}

const REFS = new Map<string, Record<string, ArticleRef | null>>();
{
  const paths = [
    ...new Set(
      [...(SCENES_DATA.scenes ?? []), ...(SCENES_DATA.voices ?? [])]
        .map((e) => e.article)
        .filter(Boolean),
    ),
  ];
  const resolved = await Promise.all(
    paths.map(async (p) => ({
      p,
      zh: await resolveRef('zh-TW', p),
      ...Object.fromEntries(
        await Promise.all(
          ENABLED_LANGUAGE_CODES.filter((l) => l !== 'zh-TW').map(async (l) => {
            const own = await resolveRef(l, p);
            // 該語沒有這篇就連英文版，再沒有才連中文
            const hit = own?.href.startsWith(`/${l}/`)
              ? own
              : await resolveRef('en', p);
            return [l, hit] as const;
          }),
        ),
      ),
    })),
  );
  for (const { p, ...r } of resolved)
    REFS.set(p, r as Record<string, ArticleRef | null>);
}

/**
 * 文章連結：zh 頁連中文；其他語言連英文譯文（找不到退回中文）。找不到文章回 null。
 * 解析是在模組載入時做的，不屬於任何一頁，所以這裡替目前這一頁補記頁面輸入帳（沒開帳時是空操作）。
 */
export function articleRef(path: string, lang: string): ArticleRef | null {
  if (DEPS_ENABLED) {
    recordDep(`knowledge/${path}.md#summary`);
    if (lang !== 'zh-TW') recordGroup(`articles-index:${lang}`);
  }
  const r = REFS.get(path);
  return r ? (r[lang === 'zh-TW' ? 'zh' : lang] ?? null) : null;
}

/** 「讀〈文章名〉」／"Read: <title>" 那一個連結 */
export function readLink(ref: ArticleRef, lang: string, cls: string): string {
  const text =
    lang === 'zh-TW'
      ? `讀〈${ref.title}〉`
      : tx('Read: {title}', lang, '讀〈{title}〉').replace(
          '{title}',
          ref.title,
        );
  const tip = ref.full !== ref.title ? ` title="${esc(ref.full)}"` : '';
  return `<a class="${cls}" href="${esc(ref.href)}"${tip}>${esc(text)}</a>`;
}

/* ── 圖 ───────────────────────────────────────────────────────────── */

const TILE_DIR = '/brand/tile/render';

export function publicExists(p: string): boolean {
  return existsSync(resolve(process.cwd(), 'public', p.replace(/^\/+/, '')));
}

export interface TileImg {
  src: string;
  srcset: string;
  /** 實際用到的檔名（不含尺寸後綴），例 travel-breakfast、cat-lifestyle */
  name: string;
}

/**
 * 花磚圖：slug 是 cat-<x> 就用分類磚，否則 travel-<slug>。檔不存在時改用 fallbackCat（預設 cat-lifestyle）。
 * 給 256 與 512 兩張（512 不存在就只給 256）。
 */
export function tileImg(slug: string, fallbackCat = 'cat-lifestyle'): TileImg {
  const want = slug.startsWith('cat-') ? slug : `travel-${slug}`;
  const name = publicExists(`${TILE_DIR}/${want}-256.webp`)
    ? want
    : fallbackCat;
  const s256 = `${TILE_DIR}/${name}-256.webp`;
  const s512 = `${TILE_DIR}/${name}.webp`;
  return {
    src: s256,
    srcset: publicExists(s512) ? `${s256} 256w, ${s512} 512w` : `${s256} 256w`,
    name,
  };
}

interface ScenePhoto {
  src: string;
  w?: number;
  h?: number;
  author?: string;
  license?: string;
  licenseUrl?: string;
  sourceUrl?: string;
  place?: Txt;
  year?: string;
  alt?: Txt;
  /** 裁切時要留住的位置（object-position），沒寫就置中 */
  focus?: string;
}

/** scene-photos.json 由 T7 維護，可能還不存在：每次 render 讀一次，讀不到就當空表（不 import，免得缺檔時 build 失敗）。 */
function loadPhotos(): Record<string, ScenePhoto> {
  try {
    const raw = readFileSync(
      resolve(process.cwd(), 'src/data/travel/scene-photos.json'),
      'utf-8',
    );
    const d = JSON.parse(raw);
    return d && typeof d === 'object' ? d : {};
  } catch {
    return {};
  }
}

function safeHttp(u: string | undefined): string {
  return u && /^https?:\/\//i.test(u) ? u : '';
}

const SIZES = '(min-width: 1100px) 220px, (min-width: 700px) 45vw, 50vw';

interface Figure {
  /** 圖本身（卡片第一格） */
  fig: string;
  /** 照片署名（集中印在全部卡片下面）；花磚沒有 */
  credit: string;
}

function tileFigure(spec: string, fb: string): Figure {
  const t = tileImg(spec.replace(/^tile:/, ''), fb);
  return {
    fig:
      `<figure class="tv-scene-fig tv-scene-fig--tile">` +
      `<img class="tv-scene-img" src="${esc(t.src)}" srcset="${esc(t.srcset)}" sizes="${SIZES}" width="256" height="256" alt="" loading="lazy" decoding="async">` +
      `</figure>`,
    credit: '',
  };
}

/**
 * 花磚檔不在時退回哪片分類磚：fallback 寫了 tile:cat-<x> 就用它；否則用文章所屬分類的磚
 * （〈天燈〉在 Culture → cat-culture），那片也不在才用 cat-lifestyle。
 */
function fallbackCat(s: SceneEntry): string {
  if (s.fallback?.startsWith('tile:cat-')) return s.fallback.slice(5);
  const cat = `cat-${(s.article ?? '').split('/')[0].toLowerCase()}`;
  return publicExists(`${TILE_DIR}/${cat}-256.webp`) ? cat : 'cat-lifestyle';
}

/**
 * 照片與署名。署名放在卡片最下面一格（§18.7「作者、授權、來源寫在卡片下緣」），
 * 不緊貼在照片下：同一列裡有照片的卡跟花磚卡的標題才會對齊。
 */
function photoFigure(
  p: ScenePhoto,
  pick: (t: Txt | undefined | null) => string,
  zh: boolean,
): Figure {
  // 年份查不到時是空字串：只印地點，不留多餘的「，」
  const where = [pick(p.place).trim(), String(p.year ?? '').trim()]
    .filter(Boolean)
    .join(zh ? '，' : ', ');
  const author = (p.author ?? '').trim();
  const src = safeHttp(p.sourceUrl);
  const lic = (p.license ?? '').trim();
  const licUrl = safeHttp(p.licenseUrl) || src;
  const parts: string[] = [];
  if (where) parts.push(esc(where));
  if (author)
    parts.push(
      src
        ? `<a class="no-external-icon" href="${esc(src)}" target="_blank" rel="noopener">${esc(author)}</a>`
        : esc(author),
    );
  if (lic)
    parts.push(
      licUrl
        ? `<a class="no-external-icon" href="${esc(licUrl)}" target="_blank" rel="noopener">${esc(lic)}</a>`
        : esc(lic),
    );
  const wh =
    p.w && p.h ? ` width="${Number(p.w)}" height="${Number(p.h)}"` : '';
  return {
    fig:
      `<figure class="tv-scene-fig tv-scene-fig--photo">` +
      `<img class="tv-scene-img" src="${esc(p.src)}"${wh} sizes="${SIZES}" alt="${esc(pick(p.alt))}"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ''} loading="lazy" decoding="async">` +
      `</figure>`,
    credit: parts.length
      ? parts.join('<span class="tv-scene-sep" aria-hidden="true"> · </span>')
      : '',
  };
}

function sceneFigure(
  s: SceneEntry,
  photos: Record<string, ScenePhoto>,
  pick: (t: Txt | undefined | null) => string,
  zh: boolean,
): Figure {
  const img = (s.image ?? '').trim();
  const fb = fallbackCat(s);
  if (img.startsWith('photo:')) {
    const p = photos[img.slice(6)];
    if (
      p &&
      typeof p.src === 'string' &&
      p.src.startsWith('/') &&
      publicExists(p.src)
    )
      return photoFigure(p, pick, zh);
    // 照片還沒登記或檔不在：改用 fallback 指的花磚，再沒有就用分類磚
    return tileFigure(
      s.fallback?.startsWith('tile:') ? s.fallback : `tile:${fb}`,
      fb,
    );
  }
  if (img.startsWith('tile:')) return tileFigure(img, fb);
  return tileFigure(`tile:${fb}`, fb);
}

const widget: TravelWidget = {
  kind: 'tw-scenes',
  render(body, ctx) {
    const byId = new Map((SCENES_DATA.scenes ?? []).map((s) => [s.id, s]));
    const photos = loadPhotos();
    const cards: string[] = [];
    const credits: string[] = [];
    for (const raw of body.split('\n')) {
      const id = raw.trim();
      if (!id || id.startsWith('#')) continue;
      const s = byId.get(id);
      if (!s) continue;
      const title = ctx.pick(s.title);
      const text = ctx.pick(s.text);
      if (!title || !text) continue;
      const ref = articleRef(s.article, ctx.lang);
      const f = sceneFigure(s, photos, ctx.pick, ctx.zh);
      if (f.credit) credits.push(`<b>${esc(title)}</b> ${f.credit}`);
      // 卡片固定四格（圖、標題、句子、文章連結），樣式用 subgrid 讓同一列的卡逐格對齊；照片出處集中到卡片下面
      cards.push(
        `<li class="tv-scene" data-scene="${esc(s.id)}">` +
          f.fig +
          `<h3 class="tv-scene-title">${esc(title)}</h3>` +
          `<p class="tv-scene-text">${esc(text)}</p>` +
          `<p class="tv-scene-read">${ref ? readLink(ref, ctx.lang, 'tv-scene-link') : ''}</p>` +
          `</li>`,
      );
    }
    return cards.length
      ? `<div class="tv-scenes-wrap"><ul class="tv-scenes" role="list">${cards.join('')}</ul>` +
          (credits.length
            ? `<p class="tv-scenes-credits">${ctx.zh ? '照片：' : tx('Photos: ', ctx.lang, '照片：')}${credits.join(ctx.zh ? '；' : '; ')}</p>`
            : '') +
          `</div>`
      : '';
  },
};
export default widget;
