// spec-census-fm.mjs — T1：用站上同一顆解析器（gray-matter，內含 js-yaml 3）解析譯文 frontmatter。唯讀。
//
// spec-census.py 呼叫：node spec-census-fm.mjs <repo> <lang>[,<lang>...]
// 輸出一份 JSON 到 stdout：
//   {"ok": true, "parser": {...}, "positive_controls": {...},
//    "langs": {"en": {"scanned": N, "fails": [{"path", "kinds": [...], "reason"}]}}}
// 套件載不起來或正控制沒過：輸出 {"ok": false, "error": "..."}、exit 3。呼叫端要把這一格標「沒量成」，
// 不能當成全部通過。
//
// 判準照 reports/pipeline-overhaul-2026-12-19/notes/02-translation-corpus-census.md D 族：
//   parse      gray-matter 丟例外（重複鍵、未跳脫撇號、冒號……）
//   no-fm      檔頭沒有 --- 區塊
//   title      title 缺、空、或不是字串
//   description 同上
//   date       date 缺或轉不成日期
// 每檔解析前先 clearCache()：gray-matter 在解析「之前」就把輸入放進快取，同一段內容第二次解析
// 不會再丟錯、而是回傳空 data（筆記 02 實測）。
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

function bail(error) {
  process.stdout.write(JSON.stringify({ ok: false, error }) + '\n');
  process.exit(3);
}

const REPO = process.argv[2];
const LANGS = (process.argv[3] || '').split(',').filter(Boolean);
if (!REPO || LANGS.length === 0)
  bail('用法：node spec-census-fm.mjs <repo> <lang>[,<lang>...]');

let matter, gmVersion, yamlVersion;
try {
  const require = createRequire(join(REPO, 'package.json'));
  matter = require('gray-matter');
  gmVersion = require('gray-matter/package.json').version;
  try {
    yamlVersion = require(
      join(REPO, 'node_modules/gray-matter/node_modules/js-yaml/package.json'),
    ).version;
  } catch {
    yamlVersion = require('js-yaml/package.json').version;
  }
} catch (e) {
  bail(`載不到 gray-matter：${e.message}`);
}

function parseOnce(text) {
  if (typeof matter.clearCache === 'function') matter.clearCache();
  return matter(text);
}

function throws(text) {
  try {
    parseOnce(text);
    return false;
  } catch {
    return true;
  }
}

// 正控制：壞的要丟錯、好的不能丟錯。任何一個不如預期，整格沒量成。
const positive = {
  "未跳脫撇號 title: 'L'histoire' 會丟錯": throws(
    "---\ntitle: 'L'histoire de Taïwan'\n---\nbody\n",
  ),
  重複鍵會丟錯: throws(
    "---\ntitle: 'a'\ncuration: 'x'\ncuration: x\n---\nbody\n",
  ),
  "正常 title: 'ok' 不丟錯": !throws(
    "---\ntitle: 'ok'\ndescription: 'x'\n---\nbody\n",
  ),
};
if (Object.values(positive).some((v) => v !== true))
  bail(`正控制沒過：${JSON.stringify(positive)}`);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

const FM_RE = /^---\r?\n([\s\S]*?)\r?\n---/;
const result = {
  ok: true,
  parser: {
    'gray-matter': gmVersion,
    'js-yaml（gray-matter 內含）': yamlVersion,
  },
  positive_controls: positive,
  langs: {},
};

for (const lang of LANGS) {
  const fails = [];
  let files;
  try {
    files = walk(join(REPO, 'knowledge', lang)).sort();
  } catch (e) {
    bail(`讀不到 knowledge/${lang}：${e.message}`);
  }
  for (const f of files) {
    const rel = relative(REPO, f);
    const text = readFileSync(f, 'utf8');
    const kinds = [];
    let reason = null;
    if (!FM_RE.test(text)) kinds.push('no-fm');
    let data = null;
    try {
      data = parseOnce(text).data;
    } catch (e) {
      kinds.push('parse');
      reason = e.reason || e.message;
    }
    if (data && kinds.length === 0) {
      for (const key of ['title', 'description']) {
        const v = data[key];
        if (typeof v !== 'string' || v.trim() === '') kinds.push(key);
      }
      const d = data.date;
      if (d === undefined || d === null || Number.isNaN(new Date(d).getTime()))
        kinds.push('date');
    }
    if (kinds.length) fails.push({ path: rel, kinds, reason });
  }
  result.langs[lang] = { scanned: files.length, fails };
}

process.stdout.write(JSON.stringify(result) + '\n');
