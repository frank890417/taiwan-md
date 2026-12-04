// 簡報的翻譯層：從繁中原稿（slides/taiwan-md/index.tsx）產生其他語言版（slides/taiwan-md-<lang>/index.tsx）。
//
// 原稿是唯一來源。翻譯放在 i18n/<lang>.json，鍵是原稿裡的中文、值是譯文：
// - 一段行內文字（例如 `<b>0→1 敘事</b>與策展判斷`）整段當一句翻，裡面的標籤換成編號
//   `<0>0→1 敘事</0>與策展判斷`，譯文要保留同樣的編號，產生時再換回原本的標籤（屬性、即時數字都不動）。
// - 屬性（alt、title、aria-label、data-label）、講稿、顯示用的字串常數：整串翻。
// - 程式拿來比對的中文（routine 排程的「每天」、星期）不翻；數字與日期格式在原稿用 LANG 分支。
//
// 用法：
//   node scripts/i18n.mjs extract <lang>   列出還沒翻的句子 → i18n/<lang>.todo.json
//   （build.mjs 會呼叫 generate()；缺翻譯的句子保留中文並列出來）
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const HAN = /\p{Script=Han}/u;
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
  'br',
]);
const INLINE_COMPONENTS = new Set(['Live', 'PageNo']);
const ATTRS = new Set([
  'alt',
  'title',
  'aria-label',
  'data-label',
  'placeholder',
]);
// 自訂元件（大寫開頭）的字串屬性預設都是顯示用文字，除了這些
const COMPONENT_NON_TEXT = new Set([
  'src',
  'href',
  'className',
  'id',
  'key',
  'select',
  'poster',
  'style',
  'bg',
  'stroke',
  'color',
]);
const textAttr = (tag, attr) =>
  /^[A-Z]/.test(tag) ? !COMPONENT_NON_TEXT.has(attr) : ATTRS.has(attr);
// 這些宣告裡的中文是資料或比對用的，不翻
const SKIP_DECL = new Set([
  'ROUTINE_SNAPSHOT',
  'WEEKDAY',
  'routineSortKey',
  'css',
  'cadenceLabel',
  'fmtWan',
  'LiveWan',
]);

const isJsxEl = (n) => ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n);
const nameOf = (n) =>
  (ts.isJsxElement(n) ? n.openingElement : n).tagName.getText();

/** JSX 文字的空白規則（跟 React 一樣）：含換行的段落逐行修剪後用一個空白接起來 */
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

/** 這個子節點能不能放進一段行內文字 */
const isInline = (c) => {
  if (ts.isJsxText(c)) return true;
  if (ts.isJsxExpression(c)) {
    if (!c.expression) return true;
    // 裡面有 JSX（{cond && <div/>}、{arr.map(...)}）就當成區塊，分開處理
    let hasJsx = false;
    const v = (x) => {
      if (hasJsx) return;
      if (
        ts.isJsxElement(x) ||
        ts.isJsxSelfClosingElement(x) ||
        ts.isJsxFragment(x)
      )
        hasJsx = true;
      else ts.forEachChild(x, v);
    };
    v(c.expression);
    return !hasJsx;
  }
  if (isJsxEl(c)) {
    const n = nameOf(c);
    if (!INLINE.has(n) && !INLINE_COMPONENTS.has(n)) return false;
    return ts.isJsxSelfClosingElement(c) || c.children.every(isInline);
  }
  return false;
};

const ENT = {
  nbsp: '\u00a0',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  middot: '·',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  times: '×',
  rarr: '→',
  larr: '←',
};
const decode = (t) =>
  t
    .replace(/&(\w+);/g, (m, e) => ENT[e] ?? m)
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
const strLit = (e) =>
  e && (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e));

/**
 * 走過原稿，對每一個可翻的單位呼叫 translate(key, info)；回傳 undefined 表示不換（保留中文）。
 * 回傳 { output, units }：output 是換好的原始碼，units 是看到的所有單位（給 extract 用）。
 */
export const transform = (src, translate) => {
  const sf = ts.createSourceFile(
    'index.tsx',
    src,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const edits = [];
  const units = [];
  const problems = [];
  let page = '';

  const tr = (key, info) => {
    units.push({ key, ...info, page });
    return translate(key, { ...info, page });
  };

  // 開始標籤裡的中文屬性換掉（給行內標籤用：整段重組時沿用原本的標籤文字）
  const renderOpening = (opening) => {
    let text = opening.getText();
    const base = opening.getStart();
    const reps = [];
    for (const p of opening.attributes.properties) {
      if (
        !ts.isJsxAttribute(p) ||
        !p.initializer ||
        !textAttr(opening.tagName.getText(), p.name.getText())
      )
        continue;
      const init = p.initializer;
      const lit = ts.isStringLiteral(init)
        ? init
        : ts.isJsxExpression(init) && strLit(init.expression)
          ? init.expression
          : null;
      if (!lit || !HAN.test(lit.text)) continue;
      const t = tr(lit.text, { kind: 'attr', attr: p.name.getText() });
      if (t !== undefined)
        reps.push([
          init.getStart() - base,
          init.getEnd() - base,
          `{${JSON.stringify(t)}}`,
        ]);
    }
    for (const [a, b, r] of reps.sort((x, y) => y[0] - x[0]))
      text = text.slice(0, a) + r + text.slice(b);
    return text;
  };

  // 一段行內文字 → 帶編號的句子；slots[k] 是第 k 個標籤或運算式
  const serialize = (nodes, slots) => {
    let out = '';
    for (const c of nodes) {
      if (ts.isJsxText(c)) out += decode(jsxText(c.text));
      else if (ts.isJsxExpression(c)) {
        if (!c.expression) continue;
        if (strLit(c.expression)) out += c.expression.text;
        else {
          const k = slots.length;
          slots.push({ type: 'expr', node: c });
          out += `<${k}/>`;
        }
      } else if (ts.isJsxSelfClosingElement(c)) {
        const k = slots.length;
        slots.push({ type: 'self', node: c });
        out += `<${k}/>`;
      } else {
        const k = slots.length;
        slots.push({ type: 'el', node: c });
        out += `<${k}>${serialize(c.children, slots)}</${k}>`;
      }
    }
    return out;
  };

  // 譯文（帶編號）→ JSX 原始碼
  const render = (markup, slots) => {
    const used = new Set();
    let i = 0;
    const parse = (closing) => {
      let out = '';
      let text = '';
      const flush = () => {
        if (text) out += `{${JSON.stringify(text)}}`;
        text = '';
      };
      while (i < markup.length) {
        const m = /^<(\/?)(\d+)(\/?)>/.exec(markup.slice(i));
        if (!m) {
          text += markup[i++];
          continue;
        }
        i += m[0].length;
        const k = Number(m[2]);
        if (m[1]) {
          if (k !== closing) throw new Error(`標籤 </${k}> 對不上`);
          flush();
          return out;
        }
        const slot = slots[k];
        if (!slot || used.has(k)) throw new Error(`標籤 <${k}> 不存在或重複`);
        used.add(k);
        flush();
        if (m[3]) {
          if (slot.type === 'el') throw new Error(`<${k}/> 原本有內容`);
          out +=
            slot.type === 'self'
              ? renderOpening(slot.node)
              : slot.node.getText();
        } else {
          if (slot.type !== 'el') throw new Error(`<${k}> 原本是空標籤`);
          const inner = parse(k);
          out +=
            renderOpening(slot.node.openingElement) +
            inner +
            slot.node.closingElement.getText();
        }
      }
      if (closing !== undefined) throw new Error(`<${closing}> 沒有關起來`);
      flush();
      return out;
    };
    const res = parse(undefined);
    if (used.size !== slots.length)
      throw new Error(`少了 ${slots.length - used.size} 個標籤`);
    return res;
  };

  const doRun = (run) => {
    const slots = [];
    const key = serialize(run, slots).replace(/\s+/g, ' ').trim();
    if (!HAN.test(key)) {
      // 沒有中文的句子不翻，但裡面標籤的屬性可能有中文
      for (const s of slots) visitAttrsOnly(s.node);
      return;
    }
    const t = tr(key, { kind: 'rich' });
    if (t === undefined) {
      for (const s of slots) visitAttrsOnly(s.node);
      return;
    }
    let body;
    try {
      body = render(t, slots);
    } catch (e) {
      problems.push(`${page}「${key.slice(0, 40)}」：${e.message}`);
      for (const s of slots) visitAttrsOnly(s.node);
      return;
    }
    const first = run[0];
    const last = run[run.length - 1];
    // 頭尾含換行的空白在 JSX 裡本來就會被吃掉，保留原樣；其餘空白由譯文決定
    const lead = ts.isJsxText(first)
      ? (/^\s*\n\s*/.exec(first.text)?.[0] ?? '')
      : '';
    const trail = ts.isJsxText(last)
      ? (/\s*\n\s*$/.exec(last.text)?.[0] ?? '')
      : '';
    edits.push([first.getStart(), last.getEnd(), lead + body + trail]);
  };

  // 行內標籤裡（沒被整段換掉時）的中文屬性
  const visitAttrsOnly = (n) => {
    const v = (x) => {
      if (ts.isJsxAttribute(x)) visitAttr(x);
      else ts.forEachChild(x, v);
    };
    v(n);
  };
  // 一個屬性：顯示用的字串就翻；運算式就往裡面走（例如 peak={{ label: … }}）
  const visitAttr = (p) => {
    if (!p.initializer) return;
    const init = p.initializer;
    const lit = ts.isStringLiteral(init)
      ? init
      : ts.isJsxExpression(init) && strLit(init.expression)
        ? init.expression
        : null;
    if (!lit) {
      if (ts.isJsxExpression(init) && init.expression) visit(init.expression);
      return;
    }
    const tag = p.parent.parent.tagName.getText();
    if (!HAN.test(lit.text) || !textAttr(tag, p.name.getText())) return;
    const t = tr(lit.text, { kind: 'attr', attr: p.name.getText() });
    if (t !== undefined)
      edits.push([init.getStart(), init.getEnd(), `{${JSON.stringify(t)}}`]);
  };

  const doChildren = (children) => {
    let run = [];
    const flush = () => {
      if (run.some((c) => !ts.isJsxText(c) || c.text.trim())) doRun(run);
      run = [];
    };
    for (const c of children) {
      if (isInline(c)) run.push(c);
      else {
        flush();
        visit(c);
      }
    }
    flush();
  };

  const visit = (n) => {
    if (ts.isImportDeclaration(n)) return;
    if (ts.isVariableDeclaration(n) && SKIP_DECL.has(n.name.getText())) return;
    // 講稿：標上第幾頁，翻譯時跟那一頁放在一起看
    if (
      ts.isVariableDeclaration(n) &&
      n.name.getText() === 'notes' &&
      n.initializer &&
      ts.isArrayLiteralExpression(n.initializer)
    ) {
      n.initializer.elements.forEach((e, i) => {
        page = `notes#${i + 1}`;
        visit(e);
      });
      page = '';
      return;
    }
    if (ts.isVariableStatement(n) && n.parent === sf) {
      const d = n.declarationList.declarations[0];
      if (/^P[A-Z]?\d+$/.test(d.name.getText())) page = d.name.getText();
    }
    if (ts.isJsxElement(n)) {
      for (const p of n.openingElement.attributes.properties)
        if (ts.isJsxAttribute(p)) visitAttr(p);
      doChildren(n.children);
      return;
    }
    if (ts.isJsxFragment(n)) {
      doChildren(n.children);
      return;
    }
    if (ts.isJsxSelfClosingElement(n)) {
      for (const p of n.attributes.properties)
        if (ts.isJsxAttribute(p)) visitAttr(p);
      return;
    }
    if (ts.isJsxAttribute(n)) return; // 由上面處理
    if (strLit(n) && HAN.test(n.text)) {
      const p = n.parent;
      const isArg = ts.isCallExpression(p) || ts.isNewExpression(p);
      const isCmp =
        ts.isBinaryExpression(p) ||
        ts.isCaseClause(p) ||
        ts.isElementAccessExpression(p);
      const isKey = ts.isPropertyAssignment(p) && p.name === n;
      if (n.getText().length > 3000) return;
      if (isArg || isCmp || isKey) {
        problems.push(
          `（不翻，程式在用）${page || 'top'}：${n.text.slice(0, 30)}`,
        );
        return;
      }
      const t = tr(n.text, { kind: 'string' });
      if (t !== undefined)
        edits.push([n.getStart(), n.getEnd(), JSON.stringify(t)]);
      return;
    }
    if (ts.isTemplateExpression(n) && HAN.test(n.getText())) {
      // 組字串的中文：原稿應該用 LANG 分支，這裡只提醒
      if (!/LANG/.test(n.parent.getText()))
        problems.push(
          `（組字串，需在原稿分支）${page || 'top'}：${n.getText().slice(0, 50)}`,
        );
      return;
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);

  edits.sort((a, b) => b[0] - a[0]);
  let output = src;
  let lastStart = Infinity;
  for (const [a, b, r] of edits) {
    if (b > lastStart)
      throw new Error(`翻譯位置重疊：${src.slice(a, Math.min(b, a + 40))}`);
    output = output.slice(0, a) + r + output.slice(b);
    lastStart = a;
  }
  return { output, units, problems };
};

const LATIN_FONTS = {
  en: {
    serif: 'Source Serif 4',
    sans: 'Source Sans 3',
    href: 'family=Source+Serif+4:ital,opsz,wght@0,8..60,300..900;1,8..60,300..900&family=Source+Sans+3:ital,wght@0,300..700;1,300..700',
  },
};

/**
 * 產生某語言的簡報原稿。
 * @returns {{ file: string, missing: string[], problems: string[] }}
 */
export const generate = ({ deckDir, slideId, lang, cssExtra = '' }) => {
  const srcFile = path.join(deckDir, 'slides', slideId, 'index.tsx');
  const dictFile = path.join(deckDir, 'i18n', `${lang}.json`);
  const dict = JSON.parse(fs.readFileSync(dictFile, 'utf8'));
  const missing = new Set();
  // 頁名 data-label 會翻成英文，但原稿 CSS 有用中文頁名選頁（section[data-label*="化身"]）。
  // 每頁另存一份中文頁名 data-zh，CSS 的 [data-label…] 選擇器改指 data-zh，翻譯後照樣選得到
  let src = fs
    .readFileSync(srcFile, 'utf8')
    .replace(/ data-label="([^"]*)"/g, (m, v) => `${m} data-zh="${v}"`);
  // 站內連結換成該語言的頁面（i18n/<lang>.links.json：原稿片段 → 替換片段）。
  // 在翻譯前換，網址裡的中文才不會被當成畫面文字翻掉；原稿找不到某一條就停，提醒對照表要跟著改
  const linksFile = path.join(deckDir, 'i18n', `${lang}.links.json`);
  if (fs.existsSync(linksFile)) {
    for (const [from, to] of Object.entries(
      JSON.parse(fs.readFileSync(linksFile, 'utf8')),
    )) {
      if (!src.includes(from))
        throw new Error(
          `原稿找不到連結「${from}」，i18n/${lang}.links.json 需要更新`,
        );
      src = src.replaceAll(from, to);
    }
  }
  let { output, problems } = transform(src, (key) => {
    const t = dict[key];
    if (typeof t !== 'string' || !t.trim()) {
      missing.add(key);
      return undefined;
    }
    return t;
  });
  const must = (from, to) => {
    if (!output.includes(from))
      throw new Error(`原稿找不到「${from}」，翻譯層需要更新`);
    output = output.replace(from, to);
  };
  must(`const LANG = 'zh' as`, `const LANG = '${lang}' as`);
  // 跟中文版分開的樣式 id、根節點多一個 class，語言專屬的樣式只作用在這一版
  must(
    `const STYLE_ID = 'osd-styles-taiwan-md-showcase';`,
    `const STYLE_ID = 'osd-styles-taiwan-md-showcase-${lang}';`,
  );
  must(`<div className="tmd-root">`, `<div className="tmd-root tmd-${lang}">`);
  output = output.replace(/\[data-label([*^$|~]?)="/g, '[data-zh$1="');
  // 西文版字型：Noto Serif TC／Noto Sans TC 裡的西文字形本來就是 Source Serif／Source Sans。
  // 排到最前面，英文外觀不變，而 “ ” ’ · — 這些標點不再用中文字型的全形寬度
  const latin = LATIN_FONTS[lang];
  if (latin) {
    must(
      'const FONT_HREF = "https://fonts.googleapis.com/css2?',
      `const FONT_HREF = "https://fonts.googleapis.com/css2?${latin.href}&`,
    );
    output = output.replace(
      /(["'])Noto (Serif|Sans) TC\1/g,
      (m, q, kind) => `${q}${latin[kind.toLowerCase()]}${q}, ${m}`,
    );
  }
  if (cssExtra) {
    const end = output.indexOf('`;', output.indexOf('const css = `'));
    if (end < 0) throw new Error('找不到 css 樣式字串的結尾');
    output =
      output.slice(0, end) +
      '\n' +
      cssExtra
        .replaceAll('\\', '\\\\')
        .replaceAll('`', '\\`')
        .replaceAll('${', '\\${') +
      output.slice(end);
  }
  output = output.replace(/from '\.\/(?!\.)/g, `from '../${slideId}/`);
  output =
    `// ⚠️ 自動產生，不要直接改。來源：slides/${slideId}/index.tsx ＋ i18n/${lang}.json（scripts/i18n.mjs）\n` +
    output;
  const outDir = path.join(deckDir, 'slides', `${slideId}-${lang}`);
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, 'index.tsx');
  fs.writeFileSync(file, output);
  return { file, missing: [...missing], problems };
};

// 指令列：node scripts/i18n.mjs extract <lang>
if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, lang = 'en'] = process.argv.slice(2);
  const deckDir = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    '..',
  );
  if (cmd !== 'extract') {
    console.error('用法：node scripts/i18n.mjs extract <lang>');
    process.exit(1);
  }
  const dictFile = path.join(deckDir, 'i18n', `${lang}.json`);
  const dict = fs.existsSync(dictFile)
    ? JSON.parse(fs.readFileSync(dictFile, 'utf8'))
    : {};
  const src = fs.readFileSync(
    path.join(deckDir, 'slides', 'taiwan-md', 'index.tsx'),
    'utf8',
  );
  const { units, problems } = transform(src, () => undefined);
  const seen = new Set();
  const todo = [];
  for (const u of units) {
    if (seen.has(u.key) || dict[u.key]) continue;
    seen.add(u.key);
    todo.push({ key: u.key, kind: u.kind, page: u.page });
  }
  const out = path.join(deckDir, 'i18n', `${lang}.todo.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(todo, null, 1));
  console.log(
    `${todo.length} 句待翻（共 ${seen.size + Object.keys(dict).length} 句以上）→ ${path.relative(process.cwd(), out)}`,
  );
  for (const p of problems) console.log('  ', p);
}
