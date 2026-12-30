#!/usr/bin/env node
// 文章分享預覽圖（og:image）產生器（2026-12-19，v5）
//
// 為什麼有這支：
//   舊版（generate-og-images.mjs）開一個 Chromium 截圖。部署時畫圖只要 1–3 秒，
//   裝瀏覽器的系統套件卻要 14–22 秒；版面上的麵包屑與 19px 摘要縮成分享卡就讀不到，
//   標題還會掉一個字到下一行。這支照用語預覽圖的做法（generate-term-og.mjs）：
//   satori 排版 → resvg 畫成點陣 → sharp 壓成 JPG，不需要瀏覽器。
//   研究、版面拍板與量測：reports/og-image-optimization-2026-12-19.md。
//
// 版面（哲宇 2026-12-19）：
//   有封面照的放封面照（第一版樣張的版面），沒有的維持純文字。
//   標題「主題：副標」拆成大字與小字；沒有副標才放摘要，摘要只切在句讀上。
//   斷行只斷在詞與詞之間，行寬盡量平均。
//   封面照只用授權允許改作的（CC BY／BY-SA／CC0／公有領域／政府開放資料）；
//   合理使用、授權未定的走純文字版。
//
// 輸出：public/og-images/[lang]/{分類}/{slug}.jpg、public/og-images/semiont/diary/{slug}.jpg
//   路徑跟舊版一模一樣，SEO.astro、別名頁、日記頁都不用改。gitignore，CI 用 actions/cache 保存。
//
// 兩道閘門（同用語預覽圖）：
//   1. 缺字：畫之前查每個字有沒有在字型裡。缺字的不畫並列出來、結束碼 1；
//      有舊圖就留著舊圖，沒有就退回全站預設圖。
//   2. 增量：「要畫的字串＋版面版本＋字型雜湊＋封面照內容雜湊」算指紋，記在
//      public/og-images/manifest.json。只看內容，不看修改時間；改內文不會重畫。
//
// 用法：
//   node scripts/core/generate-article-og.mjs                  有變的才畫
//   node scripts/core/generate-article-og.mjs --force          全部重畫
//   node scripts/core/generate-article-og.mjs --only=people/李洋,en/people/ang-lee
//   --lang=ko、--slug=李洋、--diary、--no-diary             只看這一部分
//   node scripts/core/generate-article-og.mjs --out=/tmp/x     畫到別處（比對用）
//   --versions                       列出版本（登記在 lib/og-versions.mjs）
//   --version=all --slug=國安基金     各版本的樣張，畫到 .cache/og-preview/v1、v2…
//   誰跑它：npm run prebuild:og → scripts/core/generate-og.mjs（切換新舊引擎的開關在那裡）
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  Worker,
  isMainThread,
  parentPort,
  workerData,
} from 'node:worker_threads';
import matter from 'gray-matter';
import { FOLDER_TO_CATEGORY } from '../../src/config/categories.mjs';
import { DEFAULT_OG_VERSION, OG_VERSIONS } from './lib/og-versions.mjs';
import { parseVersionArg, versionList } from './lib/versions.mjs';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
);
const KNOWLEDGE = path.join(ROOT, 'knowledge');
const DIARY_DIR = path.join(ROOT, 'docs', 'semiont', 'diary');
const BRAND = path.join(ROOT, 'public', 'brand');
const FONT_DIR = path.join(ROOT, '.cache', 'article-og-fonts');
export const OUT_DIR = path.join(ROOT, 'public', 'og-images');

// 版面的尺寸與字級在 lib/og-versions.mjs，上線用哪一版也在那裡改
const CURRENT = OG_VERSIONS[DEFAULT_OG_VERSION];
const PREVIEW_DIR = path.join(ROOT, '.cache', 'og-preview');

const W = 1200;
const H = 630;
// JPEG 設定是掃出來的（報告有表）：mozjpeg 的量化表三加品質 70，失真跟 mozjpeg q80 相當，
// 照片版小約一成，每張 4–6 ms；完整的 mozjpeg 最佳化要 20–40 ms，是原本最慢的一段。
const JPEG = {
  quality: 70,
  progressive: true,
  optimiseCoding: true,
  overshootDeringing: true,
  quantisationTable: 3,
};

// 識別系統 v2 dark tokens，跟用語預覽圖同一組
const C = {
  bg: '#0f1b1f',
  ink1: '#e9f0ee',
  ink2: '#d3ddda',
  ink3: '#b9c6c5',
  brand: '#45c2ab',
};

// 有逐篇分享圖的語言，跟舊版同一份範圍；其他語言用各語言的花磚預設圖
export const OG_LANGS = ['zh-TW', 'en', 'ja', 'ko'];
const DIARY_LABEL = '覺醒日記';

const NOTO = 'https://cdn.jsdelivr.net/gh/notofonts/noto-cjk@';
const serif = (l, sha256) => ({
  name: `Serif${l}`,
  weight: 900,
  file: `NotoSerif${l}-Black.otf`,
  url: `${NOTO}Serif2.003/Serif/SubsetOTF/${l}/NotoSerif${l}-Black.otf`,
  sha256,
});
const sans = (l, sha256) => ({
  name: `Sans${l}`,
  weight: 500,
  file: `NotoSans${l}-Medium.otf`,
  url: `${NOTO}Sans2.004/Sans/SubsetOTF/${l}/NotoSans${l}-Medium.otf`,
  sha256,
});
export const FONTS = [
  serif(
    'TC',
    '55c68df309e702cdb56b9ffd6b8185468afc0cb070aa9c2f14099de0cae64d12',
  ),
  serif(
    'JP',
    'b7197366b775ccb6cd3473b7b09f2c5759a2fdfdbfedf975029203828d0ad386',
  ),
  serif(
    'KR',
    'e702be82c1940f7a566abfe15526ef51c3f7cfdad7df67bc0b797f934a67dd85',
  ),
  sans(
    'TC',
    'bf206dca0975779bac71cb49a037a364156ca98a0c431b1b7d6b29fb8952ac7e',
  ),
  sans(
    'JP',
    'f396a3b57256e4515be9cb41f7aac54766d654890082a9f1b5c2451b5c093d8a',
  ),
  sans(
    'KR',
    'b46988ef13e8bac08f3933af686eaf770972994f9b6d335be0184d60169b5431',
  ),
  // 白話字的聲調符（Pe̍h-ōe-jī 的 U+030D）不在思源宋體裡，拉丁字型補
  {
    name: 'SerifLatin',
    weight: 900,
    file: 'NotoSerif-Black.ttf',
    url: 'https://cdn.jsdelivr.net/gh/notofonts/notofonts.github.io@3a2262c1710440df154ef613c8d7a206c51035d8/fonts/NotoSerif/hinted/ttf/NotoSerif-Black.ttf',
    sha256: 'fe00a6442f96ca0ab8de868ed837a26810a984f1389298430133d22c91790230',
  },
];
const REGION = {
  ja: ['JP', 'TC', 'KR'],
  ko: ['KR', 'TC', 'JP'],
};
/** 字型堆疊：自己語言的字優先，宋體缺字退黑體。 */
export const stackFor = (kind, lang) => {
  const r = REGION[lang] || ['TC', 'JP', 'KR'];
  const s = r.map((x) => `Sans${x}`);
  return kind === 'serif'
    ? [...r.map((x) => `Serif${x}`), 'SerifLatin', ...s]
    : [...s, 'SerifLatin'];
};

/* ── 文字 ───────────────────────────────────────────────────────────── */

/** 去掉看不見的字（變體選擇符、零寬字、方向標記）與表情符號，空白收成一格。 */
export const cleanText = (s) =>
  String(s ?? '')
    .replace(/[\u200b-\u200f\u2060\ufe00-\ufe0f\ufeff]/g, '')
    .replace(/\p{Emoji_Presentation}/gu, '')
    // 夾在拉丁字母間的彎撇號，思源會畫成全形寬（Taiwan’ s），換成直撇號
    .replace(/(?<=\p{Script=Latin})’(?=\p{Script=Latin})/gu, "'")
    .replace(/\s+/g, ' ')
    .trim();

const PAIRS = {
  '「': '」',
  '『': '』',
  '《': '》',
  '〈': '〉',
  '（': '）',
  '(': ')',
  '“': '”',
};
const balanced = (s) => {
  const st = [];
  for (const c of s) {
    if (PAIRS[c]) st.push(PAIRS[c]);
    else if (Object.values(PAIRS).includes(c) && st.pop() !== c) return false;
  }
  return st.length === 0;
};

/** 「主題：副標」拆開。主題太長、或冒號落在引號括號裡，就不拆。 */
export function splitTitle(title) {
  const re = /\s*(?:：|——|—|: | – )\s*/gu;
  for (const m of title.matchAll(re)) {
    const a = title.slice(0, m.index);
    const b = title.slice(m.index + m[0].length);
    if (!a || !b) continue;
    if (visualLen(a) > 28) break;
    if (balanced(a)) return [a, b];
  }
  return [title, ''];
}

/** 粗估視覺寬度：全形 1、拉丁字母 0.55。只拿來決定要留幾個字，排版用字型的真實寬度。 */
export const visualLen = (s) =>
  [...s].reduce((n, c) => n + (c.codePointAt(0) < 0x1100 ? 0.55 : 1), 0);

/** 摘要收在句讀：先找放得下的最後一個句號或分號，太短才退到逗號。 */
export function clause(s, max) {
  if (visualLen(s) <= max) return s.replace(/[。.]$/, '');
  let strong = '';
  let weak = '';
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    n += visualLen(s[i]);
    if (n > max) break;
    const gap = s[i + 1] === ' ';
    const head = s.slice(0, i);
    if (/[。；！？]/.test(s[i]) || (/[.;!?]/.test(s[i]) && gap)) {
      if (balanced(head)) strong = head;
    } else if (/[，、]/.test(s[i]) || (s[i] === ',' && gap)) {
      if (balanced(head) && s[i] !== '、') weak = head;
    }
  }
  if (visualLen(strong) > max * 0.35) return strong;
  return weak || strong || s;
}

const NO_START = /^[\s，。、；：！？」』》〉）…—ー々,.;:!?)\]’”・]/;
const NO_END = /[「『《〈（(‘“]$/;
const segmenters = new Map();
function words(s, lang) {
  // 韓文與拉丁文照空白斷；中文日文用 ICU 的詞界
  if (lang === 'en' || lang === 'ko') return s.split(/(?<= )/);
  if (!segmenters.has(lang))
    segmenters.set(lang, new Intl.Segmenter(lang, { granularity: 'word' }));
  return [...segmenters.get(lang).segment(s)].map((x) => x.segment);
}

/**
 * 斷成最少的行數，只斷在詞界；同行數裡挑行寬最平均、斷點在標點後的。
 * width(s) 回傳文字寬度，max 是一行的上限，放不進 limit 行就回 null。
 * stop 是停在標點後的加分。split 可換成別的斷詞法（孢子圖用，見 scripts/tools/lib/card-text.mjs）。
 */
export function breakLines(
  s,
  lang,
  width,
  max,
  limit,
  split = words,
  stop = 0.12,
) {
  const t = [];
  for (const w of split(s, lang)) {
    if (t.length && (NO_START.test(w) || NO_END.test(t[t.length - 1])))
      t[t.length - 1] += w;
    else t.push(w);
  }
  const w = t.map(width);
  const total = w.reduce((a, b) => a + b, 0);
  const space = width(' ');
  for (let n = Math.max(1, Math.ceil(total / max - 0.5)); n <= limit; n++) {
    const ideal = total / n;
    // best[k][i]：前 k 行用掉前 i 個詞的最小代價
    const best = [new Map([[0, { cost: 0, prev: null }]])];
    for (let k = 1; k <= n; k++) {
      const cur = new Map();
      for (const [i, from] of best[k - 1]) {
        let sum = 0;
        for (let j = i; j < t.length; j++) {
          sum += w[j];
          if (sum - (t[j].endsWith(' ') ? space : 0) > max) break;
          const last = j + 1 === t.length;
          if (last !== (k === n)) continue;
          let cost = from.cost + (sum / ideal - 1) ** 2;
          if (!last && /[，、。；：！？]$|[,;:] $/.test(t[j])) cost -= stop;
          if (last && n > 1 && sum < ideal * 0.45) cost += 1;
          if (!cur.has(j + 1) || cost < cur.get(j + 1).cost)
            cur.set(j + 1, { cost, prev: i });
        }
      }
      best.push(cur);
    }
    if (!best[n].has(t.length)) continue;
    const out = [];
    for (let k = n, i = t.length; k > 0; k--) {
      const { prev } = best[k].get(i);
      out.unshift(t.slice(prev, i).join('').trim());
      i = prev;
    }
    return out;
  }
  return null;
}

/* ── 讀文章與日記 ───────────────────────────────────────────────────── */

const OPEN_LICENSE =
  /CC[ -]?BY(?!.*ND)|CC0|public domain|公有領域|公眾領域|OGDL|開放宣告|開放授權|^attribution/i;
/** 封面照能不能裁進分享圖。看不出授權的一律不用。 */
export const photoAllowed = (license) => {
  const s = String(license ?? '').trim();
  return OPEN_LICENSE.test(s) && !/fair use|合理使用|-ND|確認中/i.test(s);
};

// 只讀檔頭：五千多篇全文讀進來要兩秒，frontmatter 幾乎都在前 16 KB
const HEAD = Buffer.alloc(16384);
const readFront = (file) => {
  const fd = fs.openSync(file, 'r');
  const n = fs.readSync(fd, HEAD, 0, HEAD.length, 0);
  fs.closeSync(fd);
  let raw = HEAD.toString('utf8', 0, n);
  let end = raw.indexOf('\n---', 3);
  if (end < 0) {
    raw = fs.readFileSync(file, 'utf8');
    end = raw.indexOf('\n---', 3);
  }
  return matter(end > 0 ? `${raw.slice(0, end)}\n---\n` : raw).data;
};
const mdFiles = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    : [];

const GREEK = Object.fromEntries(
  [...'αβγδεζηθικλμνξοπρστυφχψω'].map((c, i) => [
    c,
    'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho sigma tau upsilon phi chi psi omega'.split(
      ' ',
    )[i],
  ]),
);
/** 日記檔名 → 網址 slug，跟 src/lib/semiont-diary.ts 同一套。 */
export function diarySlug(filename) {
  const m = filename
    .replace(/\.md$/, '')
    .match(/^(\d{4}-\d{2}-\d{2})(?:-(.+))?$/);
  if (!m) return null;
  if (!m[2]) return m[1];
  return `${m[1]}-${[...m[2]].map((c) => (c === '+' ? '-plus' : GREEK[c] || c)).join('')}`;
}

/** 日記沒有 frontmatter：標題取 H1，摘要取第一段夠長的文字。 */
export function diaryMeta(raw) {
  const ls = raw.split('\n');
  const h = ls.findIndex((l) => l.startsWith('# '));
  const title = h >= 0 ? ls[h].replace(/^#\s+/, '') : '';
  let description = '';
  for (const l of ls.slice(h + 1)) {
    const t = l.trim();
    if (!t || /^(#|---|!\[)/.test(t)) continue;
    const s = t.replace(/^>\s*/, '').replace(/^[_*]+|[_*]+$/g, '');
    if (s.length >= 20) {
      description = s;
      break;
    }
  }
  return { title, description: plain(description) };
}
const plain = (s) =>
  s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '');

/** 一張圖要畫的全部字串。 */
export function articleOgStrings({ lang, label, title, description }) {
  // 有些譯文的標題整句被引號包住（YAML 多包了一層），圖上不畫那對引號
  const t = cleanText(title).replace(/^(['"])(.+)\1$/u, '$2');
  const [main, sub] = splitTitle(t);
  const c = cleanText(plain(String(description ?? '')));
  return { lang, label, main, sub, desc: sub ? '' : clause(c, 64) };
}
export function diaryOgStrings({ title, description }) {
  const t = cleanText(title);
  const m =
    /^(\d{4}-\d{2}-\d{2}).{0,60}?(?:\s(?:—+|–)\s*|——|：|\s[|·]\s)(.+)$/u.exec(
      t,
    );
  const date = /^\d{4}-\d{2}-\d{2}/.exec(t)?.[0];
  return {
    lang: 'zh-TW',
    label: date ? `${DIARY_LABEL} ・ ${date}` : DIARY_LABEL,
    main: m ? m[2] : t,
    sub: '',
    desc: clause(cleanText(description), 64),
  };
}

const fontHash = FONTS.map((f) => f.sha256.slice(0, 12)).join('.');
export const fingerprint = (strings, photoHash = '', version = CURRENT) =>
  createHash('sha1')
    .update(
      `${version.template}|${fontHash}|${photoHash}|${JSON.stringify(strings)}`,
    )
    .digest('hex')
    .slice(0, 16);

async function loadEntries(version) {
  const { createJiti } = await import('jiti');
  const { ui } = await createJiti(import.meta.url).import(
    path.join(ROOT, 'src/i18n/ui.ts'),
  );
  const label = (lang, cat) =>
    ui[lang]?.[`categoryConfig.${cat}`] || ui['zh-TW'][`categoryConfig.${cat}`];
  const tr = JSON.parse(
    fs.readFileSync(path.join(KNOWLEDGE, '_translations.json'), 'utf8'),
  );
  const byZh = {};
  for (const [f, zh] of Object.entries(tr))
    (byZh[zh] ??= {})[f.split('/')[0]] = f;

  const list = [];
  for (const [folder, cat] of Object.entries(FOLDER_TO_CATEGORY)) {
    for (const f of mdFiles(path.join(KNOWLEDGE, folder)))
      list.push({
        lang: 'zh-TW',
        cat,
        slug: f.slice(0, -3),
        file: `${folder}/${f}`,
      });
    for (const f of mdFiles(path.join(KNOWLEDGE, 'en', folder))) {
      const slug = f.slice(0, -3);
      list.push({ lang: 'en', cat, slug, file: `en/${folder}/${f}` });
      // 其他語言的網址沿用英文 slug，檔案經 _translations.json 對過去
      const sib = byZh[tr[`en/${folder}/${f}`]];
      for (const lang of OG_LANGS.slice(2))
        if (sib?.[lang] && fs.existsSync(path.join(KNOWLEDGE, sib[lang])))
          list.push({ lang, cat, slug, file: sib[lang] });
    }
  }
  for (const e of list) e.data = readFront(path.join(KNOWLEDGE, e.file));

  // 授權以中文原文登記的為準（譯文可能沒帶到那一欄）
  const license = new Map();
  for (const e of list)
    if (e.data.image && e.data.imageLicense && !license.has(e.data.image))
      license.set(e.data.image, e.data.imageLicense);
  // 合理使用的封面照原則上不進分享圖；哲宇逐篇點頭的，檔頭寫 ogFairUse: true 放行。
  const fairUseOk = new Set(
    list
      .filter((e) => e.data.ogFairUse === true && e.data.image)
      .map((e) => e.data.image),
  );
  const photos = new Map();
  const photoOf = (image) => {
    if (typeof image !== 'string' || !image.startsWith('/')) return null;
    if (!photos.has(image)) {
      const p = path.join(ROOT, 'public', image);
      photos.set(
        image,
        (photoAllowed(license.get(image)) || fairUseOk.has(image)) &&
        fs.existsSync(p)
          ? {
              path: p,
              hash: createHash('sha1').update(fs.readFileSync(p)).digest('hex'),
            }
          : null,
      );
    }
    return photos.get(image);
  };

  const out = list.map((e) => {
    const strings = articleOgStrings({
      lang: e.lang,
      label: label(e.lang, e.cat),
      title: typeof e.data.title === 'string' ? e.data.title : e.slug,
      description: e.data.description,
    });
    const photo = photoOf(e.data.image);
    const prefix = e.lang === 'zh-TW' ? '' : `${e.lang}/`;
    return {
      id: `${prefix}${e.cat}/${e.slug}`,
      strings,
      photo: photo?.path || '',
      hash: fingerprint(strings, photo?.hash, version),
    };
  });
  for (const f of mdFiles(DIARY_DIR)) {
    const slug = diarySlug(f);
    if (!slug) continue;
    const meta = diaryMeta(fs.readFileSync(path.join(DIARY_DIR, f), 'utf8'));
    const strings = diaryOgStrings({
      ...meta,
      title: meta.title || f.slice(0, -3),
    });
    out.push({
      id: `semiont/diary/${slug}`,
      strings,
      photo: '',
      hash: fingerprint(strings, '', version),
    });
  }
  return out;
}

/* ── 字型 ───────────────────────────────────────────────────────────── */

async function ensureFonts() {
  fs.mkdirSync(FONT_DIR, { recursive: true });
  const out = {};
  await Promise.all(
    FONTS.map(async (f) => {
      const p = path.join(FONT_DIR, f.file);
      const ok = (b) =>
        createHash('sha256').update(b).digest('hex') === f.sha256;
      let buf = fs.existsSync(p) ? fs.readFileSync(p) : null;
      if (!buf || !ok(buf)) {
        console.log(`   ⬇️  ${f.file}`);
        const res = await fetch(f.url);
        if (!res.ok) throw new Error(`字型下載失敗 ${res.status}：${f.url}`);
        buf = Buffer.from(await res.arrayBuffer());
        if (!ok(buf))
          throw new Error(
            `字型雜湊對不上：${f.file}（上游換了檔，請確認後更新 sha256）`,
          );
        fs.writeFileSync(p, buf);
      }
      out[f.name] = buf;
    }),
  );
  return out;
}

const textOf = (s) => ({
  serif: s.main + s.sub,
  sans: s.label + s.desc + '…',
});

async function subsetFonts(full, jobs) {
  const { default: subsetFont } = await import('subset-font');
  const opentype = (await import('opentype.js')).default;
  const all = new Set(' …');
  for (const j of jobs)
    for (const t of Object.values(textOf(j.strings)))
      for (const c of t) all.add(c);
  const text = [...all].join('');
  const fonts = [];
  const advance = {};
  for (const f of FONTS) {
    const buf = await subsetFont(full[f.name], text, { targetFormat: 'sfnt' });
    fonts.push({ name: f.name, data: buf, weight: f.weight, style: 'normal' });
    const ot = opentype.parse(
      buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length),
    );
    advance[f.name] = Object.fromEntries(
      [...all]
        .map((c) => [c, ot.charToGlyph(c)])
        .filter(([, g]) => g.index !== 0)
        .map(([c, g]) => [c, g.advanceWidth / ot.unitsPerEm]),
    );
  }
  return { fonts, advance };
}
/** 一個字在堆疊裡的寬度（em）；沒有任何一支字型有這個字就回 undefined。 */
const advanceOf = (advance, kind, lang, c) => {
  for (const n of stackFor(kind, lang)) {
    const a = advance[n]?.[c];
    if (a !== undefined) return a;
  }
  return undefined;
};

/* ── 版面 ───────────────────────────────────────────────────────────── */

const svgUri = (s) =>
  'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
function brandAssets() {
  const wm = fs
    .readFileSync(path.join(BRAND, 'taiwanmd-wordmark.svg'), 'utf8')
    .replace(/#13222a/gi, C.ink1)
    .replace(/#007864/gi, C.brand);
  const vb = /viewBox="([\d.\s-]+)"/.exec(wm)?.[1].split(/\s+/).map(Number);
  if (vb?.length !== 4)
    throw new Error('標準字 SVG 讀不到 viewBox，格式可能改了');
  return {
    wordmark: svgUri(wm),
    ratio: vb[2] / vb[3],
    tile: svgUri(
      fs.readFileSync(path.join(BRAND, 'tile/taiwanmd-tile-dark.svg'), 'utf8'),
    ),
  };
}

// 分類字到標誌之間放得下的高度，含上下各留 30 px 的呼吸
const BODY_H = H - 120 - 38 - 44 - 60;
export const LEAD = { title: 1.16, body: 1.42, gap: 22 };

/** 決定字級與斷行。回傳 {title:{size,lines}, body:{kind,size,lines}|null}。 */
export function fitText(s, photo, widthOf, version = CURRENT) {
  const spec = photo ? version.photo : version.plain;
  const { box } = spec;
  const tryFit = (t, kind, size, limit) => {
    const lines = breakLines(
      t,
      s.lang,
      (x) => widthOf(kind, s.lang, x),
      (box / size) * 0.985,
      limit,
      undefined,
      version.stop,
    );
    return lines && { size, lines };
  };
  // 放不下就從尾端收字加刪節號；拉丁文與韓文收到整個單字
  const cut = (t, kind, size, limit) => {
    const unit =
      s.lang === 'en' || s.lang === 'ko' ? t.split(/(?<= )/) : [...t];
    while (unit.length > 1) {
      unit.pop();
      const head = unit.join('').replace(/[\s，、。,;:：；–—-]+$/, '');
      const r = tryFit(`${head}…`, kind, size, limit);
      if (r) return r;
    }
    return { size, lines: [t] };
  };
  const range = ([from, to]) =>
    Array.from(
      { length: Math.floor((from - to) / 4) + 1 },
      (_, i) => from - i * 4,
    );
  // 先試一行（主題與人名不拆開），再試兩行、三行
  const plans = spec.title.map((x, i) => [i + 1, range(x)]);
  const bodyText = s.sub || s.desc;
  const kind = s.sub ? 'serif' : 'sans';
  const sizes = s.sub ? spec.sub : spec.desc;
  const heightOf = (x, lead) => x.size * lead * x.lines.length;
  const room = (title) => BODY_H - heightOf(title, LEAD.title) - LEAD.gap;

  let fallback = null;
  for (const [limit, list] of plans) {
    for (const size of list) {
      const title = tryFit(s.main, 'serif', size, limit);
      if (!title) continue;
      if (!bodyText) return { title, body: null };
      for (const z of sizes) {
        const n = Math.min(
          photo ? 3 : 2,
          Math.floor(room(title) / (z * LEAD.body)),
        );
        const body = n > 0 && tryFit(bodyText, kind, z, n);
        if (body) return { title, body: { kind, ...body } };
      }
      // 這個字級標題放得下、副標要截斷：記下來，同行數的較小字級若能放完整就用那個
      fallback ??= title;
    }
    if (fallback) break;
  }
  const last = plans[2];
  const title =
    fallback || cut(s.main, 'serif', last[1][last[1].length - 1], last[0]);
  if (!bodyText) return { title, body: null };
  const z = sizes[sizes.length - 1];
  const n = Math.max(
    1,
    Math.min(photo ? 3 : 2, Math.floor(room(title) / (z * LEAD.body))),
  );
  return { title, body: { kind, ...cut(bodyText, kind, z, n) } };
}

export function layout(s, photo, A, widthOf, version = CURRENT) {
  const spec = photo ? version.photo : version.plain;
  const { chip } = version;
  const d = (style, children) => ({
    type: 'div',
    props: {
      style: { display: 'flex', boxSizing: 'border-box', ...style },
      children,
    },
  });
  const img = (src, w, h, style = {}) => ({
    type: 'img',
    props: { src, width: w, height: h, style },
  });
  const rows = (kind, { size, lines }, color, lineHeight, extra = {}) =>
    d(
      { flexDirection: 'column' },
      lines.map((t) =>
        d(
          {
            whiteSpace: 'pre',
            fontFamily: stackFor(kind, s.lang).join(', '),
            fontWeight: kind === 'serif' ? 900 : 500,
            fontSize: size,
            lineHeight,
            color,
            ...extra,
          },
          t,
        ),
      ),
    );
  const [width, height] = spec.panel;
  const frame = {
    width,
    height,
    background: C.bg,
    padding: spec.pad,
    flexDirection: 'column',
    justifyContent: 'space-between',
  };
  const brand = d({ alignItems: 'center', gap: 14 }, [
    img(A.tile, chip.tile, chip.tile, { borderRadius: 5 }),
    img(A.wordmark, Math.round(chip.wordmark * A.ratio), chip.wordmark),
  ]);
  if (spec.textless) return d(frame, [brand]);
  const { title, body } = fitText(s, photo, widthOf, version);
  return d(frame, [
    rows('sans', { size: chip.label, lines: [s.label] }, C.brand, 1.2, {
      letterSpacing: s.lang === 'en' ? '0.06em' : '0.14em',
    }),
    d(
      { flexDirection: 'column' },
      [
        // 大字的左側留白比小字寬，往左收一點，邊線才會對齊
        rows('serif', title, C.ink1, LEAD.title, {
          marginLeft: -Math.round(title.size * 0.03),
        }),
        body &&
          d({ marginTop: LEAD.gap }, [
            rows(
              body.kind,
              body,
              body.kind === 'serif' ? C.ink2 : C.ink3,
              LEAD.body,
            ),
          ]),
      ].filter(Boolean),
    ),
    brand,
  ]);
}

/* ── 渲染 ───────────────────────────────────────────────────────────── */

async function makeRenderer(fonts, advance, version) {
  const { default: satori } = await import('satori');
  const { Resvg } = await import('@resvg/resvg-js');
  const { default: sharp } = await import('sharp');
  sharp.concurrency(1);
  const A = brandAssets();
  const widthOf = (kind, lang, t) => {
    let n = 0;
    for (const c of t) n += advanceOf(advance, kind, lang, c) ?? 1;
    return n;
  };
  const photos = new Map();
  const photoRaw = async (p, ratio, { image: [, w], portraitY }) => {
    const key = `${w}:${p}`;
    if (!photos.has(key)) {
      if (photos.size > 40) photos.delete(photos.keys().next().value);
      let img = sharp(p).rotate().flatten({ background: '#ffffff' });
      if (portraitY && ratio < 0.9) {
        // 直式多半是人像，自動找重點會選到領口：固定取偏上的位置
        const full = Math.round(w / ratio);
        const top = Math.round(full * portraitY - H / 2);
        img = img.resize(w, full, { fit: 'fill' }).extract({
          left: 0,
          top: Math.min(full - H, Math.max(0, top)),
          width: w,
          height: H,
        });
      } else img = img.resize(w, H, { fit: 'cover', position: 'attention' });
      photos.set(
        key,
        await img.toColourspace('srgb').ensureAlpha().raw().toBuffer(),
      );
    }
    return photos.get(key);
  };
  /** 照片轉正後的寬高比。 */
  const ratioOf = async (p) => {
    const { width, height, orientation = 1 } = await sharp(p).metadata();
    return orientation > 4 ? height / width : width / height;
  };
  return async (strings, photo) => {
    const ratio = photo ? await ratioOf(photo) : 0;
    const v = photo && ratio < 1.25 ? version.upright || version : version;
    const [width, height] = (photo ? v.photo : v.plain).panel;
    const svg = await satori(layout(strings, photo, A, widthOf, v), {
      width,
      height,
      fonts,
    });
    // .pixels 每讀一次就複製整張圖，只讀一次
    const panel = new Resvg(svg, {
      font: { loadSystemFonts: false },
    }).render().pixels;
    let px = panel;
    if (photo) {
      // 先鋪照片，再把文字區貼在左下角
      px = Buffer.alloc(W * H * 4);
      const paste = (src, x, y, w, h) => {
        for (let i = 0; i < h; i++)
          src.copy(px, ((y + i) * W + x) * 4, i * w * 4, (i + 1) * w * 4);
      };
      const [x, w] = v.photo.image;
      paste(await photoRaw(photo, ratio, v.photo), x, 0, w, H);
      paste(panel, 0, H - height, width, height);
    }
    return sharp(px, { raw: { width: W, height: H, channels: 4 } })
      .removeAlpha()
      .jpeg(JPEG)
      .toBuffer();
  };
}

async function drawAll(render, jobs, out, report) {
  let next = 0;
  const lane = async () => {
    while (next < jobs.length) {
      const j = jobs[next++];
      try {
        const p = path.join(out, `${j.id}.jpg`);
        fs.mkdirSync(path.dirname(p), { recursive: true });
        fs.writeFileSync(p, await render(j.strings, j.photo));
        report(j.id, true);
      } catch (err) {
        report(j.id, false, String(err?.message || err));
      }
    }
  };
  // 壓縮在 sharp 自己的執行緒跑，等它的時候先排下一張
  await Promise.all([lane(), lane()]);
}

if (!isMainThread && workerData?.articleOg) {
  const { fonts, advance, jobs, out, versionId } = workerData;
  const render = await makeRenderer(
    fonts.map((f) => ({ ...f, data: Buffer.from(f.data) })),
    advance,
    OG_VERSIONS[versionId],
  );
  await drawAll(render, jobs, out, (id, ok, error) =>
    parentPort.postMessage({ id, ok, error }),
  );
}

const optOf = (args) => (n) =>
  (args.find((a) => a.startsWith(`--${n}=`)) || '').slice(n.length + 3);

export async function main(args = process.argv.slice(2)) {
  const opt = optOf(args);
  const unknown = args.filter(
    (a) =>
      !/^--(force|diary|no-diary|versions|(only|out|lang|slug|version)=.+)$/.test(
        a,
      ),
  );
  if (unknown.length)
    throw new Error(`不認得的參數：${unknown.join(' ')}（用法見檔頭）`);
  if (args.includes('--versions')) {
    console.log(versionList(OG_VERSIONS, DEFAULT_OG_VERSION));
    return;
  }
  // 指定版本＝看樣張：畫到別處、各版一個資料夾，不碰上線用的圖
  if (opt('version')) {
    const base = opt('out') || PREVIEW_DIR;
    const rest = args.filter((a) => !/^--(version|out)=/.test(a));
    const ids = parseVersionArg(
      OG_VERSIONS,
      DEFAULT_OG_VERSION,
      opt('version'),
    );
    for (const id of ids) {
      console.log(`── ${id} ${OG_VERSIONS[id].label} → ${path.join(base, id)}`);
      await draw([...rest, `--out=${path.join(base, id)}`], id);
    }
    return;
  }
  await draw(args, DEFAULT_OG_VERSION);
}

async function draw(args, versionId) {
  const opt = optOf(args);
  const version = OG_VERSIONS[versionId];
  const force = args.includes('--force');
  const only = opt('only').split(',').filter(Boolean);
  const out = opt('out') ? path.resolve(opt('out')) : OUT_DIR;
  const manifestPath = path.join(out, 'manifest.json');
  const t0 = performance.now();

  const entries = await loadEntries(version);
  const isDiary = (e) => e.id.startsWith('semiont/');
  const wanted = (e) =>
    (!opt('lang') || (!isDiary(e) && e.strings.lang === opt('lang'))) &&
    (!opt('slug') || e.id.split('/').pop() === opt('slug')) &&
    (!args.includes('--diary') || isDiary(e)) &&
    (!args.includes('--no-diary') || !isDiary(e));
  fs.mkdirSync(out, { recursive: true });
  let prev = {};
  let prevMissing = {};
  try {
    const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    prev = m.entries || {};
    prevMissing = m.missing || {};
  } catch {
    // 沒有或讀不出來：當沒畫過，全部重畫
  }
  const live = new Map(entries.map((e) => [e.id, e.hash]));
  // 文章改名或刪除：帳上拿掉，圖留著（舊網址可能還被分享著）
  const done = Object.fromEntries(
    Object.entries(prev).filter(([id]) => live.has(id)),
  );
  const jobs = entries
    .filter(wanted)
    .filter((e) =>
      only.length
        ? only.includes(e.id)
        : force ||
          (prevMissing[e.id]?.hash !== e.hash &&
            (prev[e.id] !== e.hash ||
              !fs.existsSync(path.join(out, `${e.id}.jpg`)))),
    );
  const redo = new Set(jobs.map((j) => j.id));
  const withPhoto = entries.filter((e) => e.photo).length;
  console.log(
    `🖼️  文章分享圖：${entries.length} 張（有封面照 ${withPhoto}），要畫 ${jobs.length} 張`,
  );

  // 缺字的記在帳上，標題摘要沒改就不重試（不然每次部署都為了它們載一次字型），但每次都列出來
  const missing = Object.fromEntries(
    Object.entries(prevMissing).filter(
      ([id, m]) => !redo.has(id) && live.get(id) === m.hash,
    ),
  );
  const problems = Object.values(missing).map((m) => m.note);
  const known = problems.length;
  if (jobs.length) {
    const { fonts, advance } = await subsetFonts(await ensureFonts(), jobs);
    const ready = [];
    for (const j of jobs) {
      const miss = new Set();
      for (const [kind, t] of Object.entries(textOf(j.strings)))
        for (const c of t)
          if (advanceOf(advance, kind, j.strings.lang, c) === undefined)
            miss.add(c);
      if (miss.size) {
        const note = `缺字 ${j.id}：${[...miss].map((c) => `${c}（U+${c.codePointAt(0).toString(16).toUpperCase()}）`).join(' ')}`;
        problems.push(note);
        missing[j.id] = { hash: j.hash, note };
        delete done[j.id];
      } else ready.push(j);
    }
    const hash = new Map(ready.map((j) => [j.id, j.hash]));
    const report = (id, ok, error) => {
      if (ok) done[id] = hash.get(id);
      else {
        delete done[id];
        problems.push(`畫失敗 ${id}：${error}`);
      }
    };
    const n =
      ready.length >= 100
        ? Number(process.env.OG_WORKERS) || Math.min(4, os.cpus().length)
        : 0;
    if (!n) {
      await drawAll(
        await makeRenderer(fonts, advance, version),
        ready,
        out,
        report,
      );
    } else {
      // 同一張照片的各語言版本排在一起，分給同一個 worker
      ready.sort((a, b) => a.photo.localeCompare(b.photo));
      const size = Math.ceil(ready.length / (n * 8));
      const chunks = Array.from({ length: n }, () => []);
      ready.forEach((j, i) => chunks[Math.floor(i / size) % n].push(j));
      const plainFonts = fonts.map((f) => ({
        ...f,
        data: new Uint8Array(f.data),
      }));
      await Promise.all(
        chunks.map(
          (c) =>
            new Promise((resolve, reject) => {
              const w = new Worker(new URL(import.meta.url), {
                workerData: {
                  articleOg: true,
                  fonts: plainFonts,
                  advance,
                  jobs: c,
                  versionId,
                  out,
                },
              });
              w.on('message', (m) => report(m.id, m.ok, m.error));
              w.on('error', reject);
              w.on('exit', resolve);
            }),
        ),
      );
    }
  }

  const sorted = Object.fromEntries(
    Object.entries(done).sort(([a], [b]) => (a < b ? -1 : 1)),
  );
  fs.writeFileSync(
    manifestPath,
    JSON.stringify(
      { version: version.template, missing, entries: sorted },
      null,
      1,
    ) + '\n',
  );
  console.log(
    `   完成 ${jobs.length - (problems.length - known)} 張，${((performance.now() - t0) / 1000).toFixed(1)} 秒`,
  );
  if (problems.length) {
    console.log(
      `   ⚠️ ${problems.length} 張沒畫（沿用舊圖，沒有舊圖就退回預設分享圖）：`,
    );
    for (const p of problems) console.log(`      ${p}`);
    process.exitCode = 1;
  }
}

if (
  isMainThread &&
  import.meta.url === pathToFileURL(process.argv[1] || '').href
) {
  main().catch((err) => {
    console.error(`⛔ 文章分享圖產生失敗：${err?.stack || err}`);
    process.exit(2);
  });
}
