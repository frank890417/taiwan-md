/**
 * localize-html.ts — 把一段已經渲染好的 HTML，逐個文字區塊換成該語言。
 *
 * 給「只寫了一種語言」的頁面用（分支樹、嵌入中心、讀者的聲音、模型評測……）。那些頁面的字
 * 直接寫在模板裡，還夾著變數與粗體；一句一句包起來容易漏，也會把一句話切碎。這裡改成等
 * Astro 渲染完，以最小的文字區塊（一段、一個標題、一個按鈕）為單位換字：
 *
 *   - 區塊裡的行內標籤變成 <x1>…</x1>、數字變成 {n1}，所以數字每天變也不用重譯
 *   - 沒有譯文的區塊退回英文，再退回原文；中文頁原樣輸出
 *   - 不想被換的字：放 translate="no"，或標 lang="zh-TW"
 *   - 站內連結換成該語言的同一頁（有那一頁才換）
 *
 * 用法見 src/components/LocalizeSlot.astro。單一字串（標題、描述、傳給 script 的字）用 tz()。
 * 只在建置時用。
 */
import { hasThaiPage } from '../config/thai-pages.ts';
import { parseFragment } from 'parse5';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { lookup, tx, txBlock } from './overlay.ts';
import { recordJsonKey, untracked } from '../utils/build-deps.ts';
import { LANGUAGES } from '../config/languages.mjs';

export type SourceLang = 'zh' | 'en';

const HAN = /\p{Script=Han}/u;
const LATIN = /[A-Za-z]{2,}/;
const INLINE = new Set(
  'a abbr b bdi br cite code em i kbd mark q s small span strong sub sup time u wbr img svg'.split(
    ' ',
  ),
);
const OPAQUE = new Set(['svg', 'img', 'br', 'wbr', 'code', 'kbd']);
const SKIP = new Set(['script', 'style', 'template', 'noscript', 'textarea']);
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder', 'data-label'];

const needs = (s: string, from: SourceLang) =>
  from === 'zh' ? HAN.test(s) : LATIN.test(s);

/** 數字換成 {n1}…；回傳換好的字與還原表。 */
function maskNumbers(s: string): { text: string; nums: string[] } {
  const nums: string[] = [];
  const text = s.replace(/\d[\d,]*(?:\.\d+)?/g, (m) => {
    nums.push(m);
    return `{n${nums.length}}`;
  });
  return { text, nums };
}

/** 單句中文（可含數字）→ 該語言。中文頁原樣。 */
export function tz(zh: string, lang: string): string {
  // 網址裡的中文是文章路徑，不是文案
  if (!zh || lang === 'zh-TW' || !HAN.test(zh) || /^https?:/.test(zh))
    return zh;
  const { text, nums } = maskNumbers(zh.trim());
  const out = lookup(text, lang, zh.trim());
  return out.replace(/\{n(\d+)\}/g, (_, i) => nums[Number(i) - 1] ?? '');
}
/** 整張中文文案表（含巢狀、陣列）→ 該語言。 */
export function tzTree<T>(v: T, lang: string): T {
  if (typeof v === 'string') return tz(v, lang) as T;
  if (Array.isArray(v)) return v.map((x) => tzTree(x, lang)) as T;
  if (v && typeof v === 'object')
    return Object.fromEntries(
      Object.entries(v).map(([k, x]) => [k, tzTree(x, lang)]),
    ) as T;
  return v;
}

const PREFIXES = LANGUAGES.filter((l) => l.enabled)
  .map((l) => l.code)
  .filter((c) => c !== 'zh-TW');
const pagesRoot = join(process.cwd(), 'src/pages');
const pageExists = (lang: string, path: string) => {
  if (lang === 'th') return hasThaiPage(path);
  const p = path.replace(/^\/|\/$/g, '');
  const base = join(pagesRoot, lang, p);
  return (
    existsSync(`${base}.astro`) ||
    existsSync(join(base, 'index.astro')) ||
    (p === '' && existsSync(join(pagesRoot, lang, 'index.astro')))
  );
};
type Registry = Record<
  string,
  { toZh: Record<string, string>; fromZh: Record<string, string> }
>;
let registry: Registry | undefined;
const SWITCH_MAP = 'public/api/lang-switch-map.json';
/** 文章網址（中文或任一語言）→ 該語言的同一篇；沒有譯文回 undefined。 */
function articlePath(path: string, lang: string): string | undefined {
  registry ??= untracked(
    'lang-switch-registry',
    () =>
      existsSync(SWITCH_MAP)
        ? (JSON.parse(readFileSync(SWITCH_MAP, 'utf8')).registry as Registry)
        : {},
    { silentFileReads: true },
  );
  const key = safeDecode(path).replace(/(.)\/$/, '$1');
  const seg = key.split('/')[1];
  // 頁面輸入帳逐筆記：這張表每批翻譯都改，整檔記會讓每一頁都要重產
  let zh: string | undefined = key;
  if (PREFIXES.includes(seg)) {
    recordJsonKey(SWITCH_MAP, 'registry', seg, 'toZh', key);
    zh = registry[seg]?.toZh[key];
  }
  if (!zh) return undefined;
  recordJsonKey(SWITCH_MAP, 'registry', lang, 'fromZh', zh);
  return registry[lang]?.fromZh[zh];
}
const safeDecode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

/** 站內路徑 → 該語言的同一頁或同一篇文章；該語言沒有就原樣。 */
export function localPath(href: string, lang: string): string {
  if (lang === 'zh-TW' || !href.startsWith('/') || href.startsWith('//'))
    return href;
  const m = href.match(/^([^?#]*)(.*)$/)!;
  let path = m[1];
  const article = articlePath(path, lang);
  if (article) return article + m[2];
  const seg = path.split('/')[1];
  if (PREFIXES.includes(seg)) {
    if (seg === lang) return href;
    path = path.slice(seg.length + 1) || '/';
  }
  return pageExists(lang, path)
    ? `/${lang}${path === '/' ? '/' : path}${m[2]}`
    : href;
}

type Edit = { start: number; end: number; text: string };

/** 逐塊換字。html 是一段片段（slot 的輸出）。 */
export function localizeHtml(
  html: string,
  lang: string,
  from: SourceLang = 'zh',
  mixed = false,
): string {
  const srcLang = from === 'zh' ? 'zh-TW' : 'en';
  if (lang === srcLang || (from === 'en' && lang === 'zh-TW')) return html;
  const root: any = parseFragment(html, { sourceCodeLocationInfo: true });
  const edits: Edit[] = [];
  const attr = (n: any, k: string) =>
    n.attrs?.find((a: any) => a.name === k)?.value as string | undefined;
  const frozen = (n: any) => {
    if (attr(n, 'translate') === 'no') return true;
    const l = attr(n, 'lang');
    return !!l && !(from === 'en' ? l === 'en' : false);
  };

  /** 整個子樹只有文字與行內標籤，才當成一塊。 */
  const inlineOnly = (n: any): boolean =>
    (n.childNodes ?? []).every(
      (c: any) =>
        c.nodeName === '#text' ||
        c.nodeName === '#comment' ||
        OPAQUE.has(c.tagName) ||
        (INLINE.has(c.tagName) && !frozen(c) && inlineOnly(c)),
    );
  const hasText = (n: any): boolean =>
    n.nodeName === '#text'
      ? needs(n.value, from)
      : !OPAQUE.has(n.tagName) && (n.childNodes ?? []).some(hasText);
  const ownText = (n: any) =>
    (n.childNodes ?? []).some(
      (c: any) => c.nodeName === '#text' && c.value.trim(),
    );

  const editAttrs = (n: any) => {
    for (const a of n.attrs ?? []) {
      const loc = n.sourceCodeLocation?.attrs?.[a.name];
      if (!loc) continue;
      let v: string | undefined;
      if (ATTRS.includes(a.name) && needs(a.value, from) && !frozen(n))
        v = from === 'zh' ? tz(a.value, lang) : maskedTx(a.value, lang, mixed);
      else if (n.tagName === 'a' && a.name === 'href')
        v = localPath(a.value, lang);
      if (v !== undefined && v !== a.value)
        edits.push({
          start: loc.startOffset,
          end: loc.endOffset,
          text: `${a.name}="${esc(v).replace(/"/g, '&quot;')}"`,
        });
    }
  };

  const block = (n: any, kids: any[]) => {
    const tags: { open: string; close: string }[] = [];
    let raw = '';
    const walk = (c: any) => {
      if (c.nodeName === '#comment') return;
      if (c.nodeName === '#text') {
        raw += c.value
          .replace(/\s+/g, ' ')
          .replace(/</g, '‹')
          .replace(/>/g, '›');
        return;
      }
      const loc = c.sourceCodeLocation;
      if (OPAQUE.has(c.tagName)) {
        tags.push({
          open: html.slice(loc.startOffset, loc.endOffset),
          close: '',
        });
        raw += `<x${tags.length}/>`;
        return;
      }
      const id = tags.length + 1;
      const open = html.slice(loc.startTag.startOffset, loc.startTag.endOffset);
      tags.push({
        open: localizeOpen(c, open),
        close: loc.endTag
          ? html.slice(loc.endTag.startOffset, loc.endTag.endOffset)
          : '',
      });
      raw += `<x${id}>`;
      (c.childNodes ?? []).forEach(walk);
      raw += `</x${id}>`;
    };
    kids.forEach(walk);
    const lead = raw.match(/^\s*/)![0];
    const tail = raw.match(/\s*$/)![0];
    const body = raw.trim();
    const { text, nums } = maskNumbers2(body);
    const got =
      from === 'zh'
        ? lookup(text, lang, body)
        : mixed
          ? txBlock(text, lang, body)
          : tx(text, lang);
    if (got === text) {
      // 沒有譯文：不動字，但裡面的屬性與連結仍要處理
      kids.forEach((c) => c.tagName && !OPAQUE.has(c.tagName) && deepAttrs(c));
      return;
    }
    const outHtml = esc(
      got.replace(/\{n(\d+)\}/g, (_, i) => nums[Number(i) - 1] ?? ''),
    )
      .replace(/&lt;x(\d+)\/&gt;/g, (_, i) => tags[Number(i) - 1]?.open ?? '')
      .replace(/&lt;x(\d+)&gt;/g, (_, i) => tags[Number(i) - 1]?.open ?? '')
      .replace(/&lt;\/x(\d+)&gt;/g, (_, i) => tags[Number(i) - 1]?.close ?? '');
    const first = kids[0].sourceCodeLocation;
    const last = kids[kids.length - 1].sourceCodeLocation;
    edits.push({
      start: first.startOffset,
      end: last.endOffset,
      text: lead + outHtml.replace(/‹/g, '&lt;').replace(/›/g, '&gt;') + tail,
    });
  };
  /** 行內標籤自己的屬性（連結、標題）也要換。 */
  const localizeOpen = (n: any, open: string) => {
    let out = open;
    for (const a of n.attrs ?? []) {
      let v: string | undefined;
      if (ATTRS.includes(a.name) && needs(a.value, from))
        v = from === 'zh' ? tz(a.value, lang) : maskedTx(a.value, lang, mixed);
      else if (n.tagName === 'a' && a.name === 'href')
        v = localPath(a.value, lang);
      if (v !== undefined && v !== a.value) {
        const loc = n.sourceCodeLocation.attrs[a.name];
        const old = html.slice(loc.startOffset, loc.endOffset);
        out = out.replace(
          old,
          () => `${a.name}="${esc(v!).replace(/"/g, '&quot;')}"`,
        );
      }
    }
    return out;
  };
  const deepAttrs = (n: any) => {
    editAttrs(n);
    (n.childNodes ?? []).forEach((c: any) => c.tagName && deepAttrs(c));
  };

  const visit = (n: any) => {
    if (n.tagName) {
      if (SKIP.has(n.tagName)) return;
      if (frozen(n)) return;
      editAttrs(n);
    }
    const kids: any[] = n.childNodes ?? [];
    if (!kids.length) return;
    if (n.tagName && ownText(n) && hasText(n) && inlineOnly(n)) {
      block(n, kids);
      return;
    }
    // 混了區塊子元素：連續的文字與行內元素各自成塊
    let run: any[] = [];
    const flush = () => {
      const textual = run.some((c) => c.nodeName === '#text' && c.value.trim());
      if (textual && run.some(hasText)) block(n, run);
      else run.forEach((c) => c.tagName && visit(c));
      run = [];
    };
    for (const c of kids) {
      const inl =
        c.nodeName === '#text' ||
        c.nodeName === '#comment' ||
        OPAQUE.has(c.tagName) ||
        (INLINE.has(c.tagName) && !frozen(c) && inlineOnly(c));
      if (inl) run.push(c);
      else {
        flush();
        visit(c);
      }
    }
    flush();
  };
  visit(root);

  edits.sort((a, b) => b.start - a.start);
  let out = html;
  for (const e of edits)
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  return out;
}

/** 標籤編號 <x1> 裡的數字不能被當成數字遮掉。 */
function maskNumbers2(s: string): { text: string; nums: string[] } {
  const nums: string[] = [];
  const text = s.replace(/<\/?x\d+\/?>|\d[\d,]*(?:\.\d+)?/g, (m) => {
    if (m.startsWith('<')) return m;
    nums.push(m);
    return `{n${nums.length}}`;
  });
  return { text, nums };
}
function maskedTx(s: string, lang: string, mixed = false): string {
  const { text, nums } = maskNumbers(s.trim());
  return (mixed ? txBlock(text, lang, s.trim()) : tx(text, lang)).replace(
    /\{n(\d+)\}/g,
    (_, i) => nums[Number(i) - 1],
  );
}
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
