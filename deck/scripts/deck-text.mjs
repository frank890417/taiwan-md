// 從簡報原稿（slides/<id>/index.tsx）讀出每一頁的文字：分幕、標題、畫面上的字、講稿。
// 用 TypeScript 的語法樹讀，不執行程式，所以 <Live> 裡顯示的是寫在原稿裡的快照數字。
//
// 給 build.mjs 用：產出 /deck/outline*.md（AI 與搜尋引擎讀得到的文字版）
// 和塞進簡報 HTML 的 <noscript>（不跑 JavaScript 的爬蟲也看得到內容）。
import fs from 'node:fs';
import ts from 'typescript';

// 這些標籤裡的字接在同一行；其他標籤（div、p、h1、li…）各自成一行
const INLINE = new Set([
  'span',
  'b',
  'em',
  'i',
  'strong',
  'small',
  'code',
  'a',
  'sup',
  'sub',
  'u',
  'mark',
  's',
  'tspan',
  'abbr',
  'kbd',
]);
// 這些元件的內容照常讀（Live 類的子節點是快照數字）
const PASS = new Set(['Deck', 'Live', 'LiveIf', 'LiveWan', 'Fragment']);
// 這些元件不輸出文字
const SKIP = new Set(['PageNo']);

const tagName = (n) => n.tagName.getText();
const attr = (opening, name) => {
  for (const p of opening.attributes.properties) {
    if (!ts.isJsxAttribute(p) || p.name.getText() !== name || !p.initializer)
      continue;
    const i = p.initializer;
    if (ts.isStringLiteral(i)) return i.text;
    if (ts.isJsxExpression(i) && i.expression) {
      const e = i.expression;
      if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e))
        return e.text;
      if (ts.isTemplateExpression(e))
        return e
          .getText()
          .slice(1, -1)
          .replace(/\$\{[^}]*\}/g, '…');
    }
  }
  return undefined;
};
const hasClass = (opening, c) =>
  (attr(opening, 'className') ?? '').split(/\s+/).includes(c);

/** JSX 文字的空白規則：含換行的段落逐行修剪後用一個空白接起來 */
const jsxText = (raw) => {
  if (!raw.includes('\n')) return raw;
  const lines = raw.split('\n');
  const out = [];
  lines.forEach((l, i) => {
    let t = l.replace(/\t/g, ' ');
    if (i > 0) t = t.replace(/^ +/, '');
    if (i < lines.length - 1) t = t.replace(/ +$/, '');
    if (t) out.push(t);
  });
  return out.join(' ');
};

// 嵌入網頁與圖片在文字版裡的標記（英文版用 LABELS.en）
export const LABELS = {
  zh: {
    embed: (t, src) => `［即時網頁：${t}${src ? `（${src}）` : ''}］`,
    img: (a) => `［圖：${a}］`,
  },
  en: {
    embed: (t, src) => `[Live page: ${t}${src ? ` (${src})` : ''}]`,
    img: (a) => `[Image: ${a}]`,
  },
};
let L = LABELS.zh;

/** 把一棵 JSX 攤平成一行一行的字 */
const flatten = (node) => {
  const lines = [];
  let cur = '';
  let edge = false; // 剛跨過一個行內標籤的邊界
  // 標籤邊界兩側是英數字（或一邊英數一邊漢字）時補一個空白：「SPECIES」「Semiont」不黏在一起；中文之間、標點旁不加
  const add = (t) => {
    const a = cur.slice(-1);
    const b = t[0];
    const W = /[A-Za-z0-9]/;
    const H = /\p{Script=Han}/u;
    if (
      edge &&
      a &&
      b &&
      ((W.test(a) && (W.test(b) || H.test(b))) || (H.test(a) && W.test(b)))
    )
      cur += ' ';
    cur += t;
    edge = false;
  };
  const push = () => {
    const t = cur.replace(/\s+/g, ' ').trim();
    if (t) lines.push(t);
    cur = '';
  };
  const walk = (n) => {
    if (ts.isJsxText(n)) {
      const t = jsxText(n.text);
      if (t) add(t);
      return;
    }
    if (ts.isJsxExpression(n)) {
      const e = n.expression;
      if (!e) return;
      if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) {
        if (e.text.trim()) add(e.text);
        else if (e.text) cur += e.text;
        return;
      }
      // {cond && <div/>}、{arr.map(...)}：裡面的 JSX 照樣讀
      const visit = (x) => {
        if (
          ts.isJsxElement(x) ||
          ts.isJsxSelfClosingElement(x) ||
          ts.isJsxFragment(x)
        )
          walk(x);
        else ts.forEachChild(x, visit);
      };
      visit(e);
      return;
    }
    if (ts.isJsxFragment(n)) {
      n.children.forEach(walk);
      return;
    }
    const opening = ts.isJsxElement(n)
      ? n.openingElement
      : ts.isJsxSelfClosingElement(n)
        ? n
        : null;
    if (!opening) return;
    const name = tagName(opening);
    if (SKIP.has(name)) return;
    if (name === 'br') {
      push();
      return;
    }
    if (name === 'WebEmbed' || name === 'SiteFigure' || name === 'iframe') {
      push();
      const t = attr(opening, 'title') ?? attr(opening, 'alt') ?? '';
      const src = attr(opening, 'src') ?? '';
      lines.push(L.embed(t, src));
      return;
    }
    if (name === 'img') {
      const a = attr(opening, 'alt');
      if (a) {
        push();
        lines.push(L.img(a));
      }
      return;
    }
    if (/^[A-Z]/.test(name) && !PASS.has(name)) return; // 圖表等元件：不輸出
    const inline = INLINE.has(name) || PASS.has(name);
    if (!inline) push();
    edge = true;
    if (ts.isJsxElement(n)) n.children.forEach(walk);
    edge = true;
    if (!inline) push();
  };
  walk(node);
  push();
  return lines;
};

/** 多行接成一行：兩邊都是中文或全形標點就直接接，否則補空白 */
const joinLines = (lines) =>
  lines.reduce((acc, l) => {
    if (!acc) return l;
    const cjk = /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u;
    return acc + (cjk.test(acc.slice(-1)) && cjk.test(l[0]) ? '' : ' ') + l;
  }, '');

const firstJsx = (node) => {
  let found;
  const visit = (x) => {
    if (found) return;
    if (ts.isJsxElement(x) || ts.isJsxFragment(x)) found = x;
    else ts.forEachChild(x, visit);
  };
  visit(node);
  return found;
};
const findAll = (node, pred, acc = []) => {
  if (pred(node)) acc.push(node);
  ts.forEachChild(node, (c) => {
    findAll(c, pred, acc); // 回傳值要丟掉：forEachChild 遇到 truthy 會停
  });
  return acc;
};
const isEl = (x) => ts.isJsxElement(x);

/**
 * 讀一份簡報原稿。
 * @returns {{ pages: { n: number, name: string, act: string, title: string, body: string[], caption: string[], notes: string }[] }}
 */
export const readDeck = (file, lang = 'zh') => {
  L = LABELS[lang] ?? LABELS.zh;
  const sf = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const comps = new Map();
  let order = [];
  let notes = [];
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        const name = d.name.getText();
        if (
          name === 'notes' &&
          d.initializer &&
          ts.isArrayLiteralExpression(d.initializer)
        ) {
          notes = d.initializer.elements.map((e) =>
            ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)
              ? e.text
              : '',
          );
        } else if (/^P\w+$/.test(name) && d.initializer) {
          comps.set(name, d.initializer);
        }
      }
    }
    if (ts.isExportAssignment(st)) {
      const arr = findAll(st.expression, ts.isArrayLiteralExpression)[0];
      if (arr) order = arr.elements.map((e) => e.getText());
    }
  }
  if (!order.length)
    throw new Error(`${file}：找不到 export default 的頁面清單`);
  const pages = order.map((name, i) => {
    const init = comps.get(name);
    if (!init) throw new Error(`${file}：找不到頁面 ${name}`);
    const root = firstJsx(init);
    const els = findAll(root, isEl);
    const byClass = (c) => els.filter((e) => hasClass(e.openingElement, c));
    const section = els.find((e) => tagName(e.openingElement) === 'section');
    const label = section
      ? (attr(section.openingElement, 'data-label') ?? '')
      : '';
    const chromeTop = byClass('chrome-top')[0];
    const act = chromeTop
      ? (flatten(chromeTop.children.find((c) => isEl(c)) ?? chromeTop)[0] ?? '')
      : '';
    const chromeBottom = byClass('chrome-bottom')[0];
    const caption = chromeBottom
      ? chromeBottom.children.filter(isEl).flatMap((c) => flatten(c))
      : [];
    const h1 = els.find((e) => tagName(e.openingElement) === 'h1');
    const h1Lines = h1 ? flatten(h1) : [];
    const title = joinLines(h1Lines) || label.replace(/^\d+\s*/, '');
    // 內文＝section 裡扣掉頁首頁尾
    const skip = new Set([chromeTop, chromeBottom].filter(Boolean));
    const body = [];
    if (section) {
      for (const c of section.children) {
        if (skip.has(c)) continue;
        body.push(...flatten(c));
      }
    } else body.push(...flatten(root));
    // 標題已經放在頁名，內文裡同一組字拿掉一次
    for (const l of h1Lines) {
      const k = body.indexOf(l);
      if (k >= 0) body.splice(k, 1);
    }
    return { n: i + 1, name, act, title, body, caption, notes: notes[i] ?? '' };
  });
  return { pages };
};

const mdEsc = (s) => s.replace(/^([#>-])/, '\\$1');

/** 文字版（Markdown） */
export const toMarkdown = (
  { pages },
  { title, intro, slideUrl, notesLabel },
) => {
  const out = [`# ${title}`, '', ...intro.flatMap((l) => [l, ''])];
  let act = null;
  for (const p of pages) {
    if (p.act && p.act !== act) {
      act = p.act;
      out.push(`## ${act}`, '');
    }
    out.push(`### ${p.n}. ${p.title}`, '', `<${slideUrl}?p=${p.n}>`, '');
    const body = p.body;
    for (const l of body) out.push(`- ${mdEsc(l)}`);
    if (p.caption.length) out.push(`- ${p.caption.map(mdEsc).join(' · ')}`);
    if (body.length || p.caption.length) out.push('');
    if (p.notes) {
      const lines = p.notes.split('\n');
      out.push(
        `> ${notesLabel}${lines[0]}`,
        ...lines.slice(1).map((l) => `> ${l}`),
        '',
      );
    }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n');
};

const h = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const md2 = (s) => h(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** 給不跑 JavaScript 的讀者：放進 <noscript> 的純 HTML 版 */
export const toNoscript = (
  { pages },
  { title, intro, slideUrl, mdUrl, notesLabel, mdLabel },
) => {
  const out = [`<noscript><article class="deck-text">`, `<h1>${h(title)}</h1>`];
  for (const l of intro) out.push(`<p>${h(l)}</p>`);
  out.push(`<p><a href="${mdUrl}">${h(mdLabel)}</a></p>`);
  for (const p of pages) {
    out.push(
      `<section><h2><a href="${slideUrl}?p=${p.n}">${p.n}. ${h(p.title)}</a></h2>`,
    );
    const body = p.body;
    if (body.length)
      out.push(`<ul>${body.map((l) => `<li>${h(l)}</li>`).join('')}</ul>`);
    if (p.notes)
      out.push(
        `<blockquote>${h(notesLabel)}${md2(p.notes).replaceAll('\n', '<br>')}</blockquote>`,
      );
    out.push('</section>');
  }
  out.push('</article></noscript>');
  return out.join('\n');
};
