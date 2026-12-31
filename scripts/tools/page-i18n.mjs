#!/usr/bin/env node
/**
 * page-i18n.mjs — 專題、工具、資料頁的譯文疊層：收集原句、補譯、檢查缺漏。
 *
 * 疊層怎麼運作見 src/i18n/overlay.ts。譯文住 data/page-i18n/{lang}.json。
 *
 *   # 1. 建置時順便收集用到的句子（一行一個 JSON）
 *   TWMD_I18N_COLLECT=/tmp/collect.jsonl npx astro build
 *   # 2. 併進原句清單
 *   node scripts/tools/page-i18n.mjs collect /tmp/collect.jsonl
 *   # 3. 補譯缺的句子（走 codex CLI；可以中斷再跑，做完的不重做）
 *   node scripts/tools/page-i18n.mjs translate [--langs=de,ar] [--jobs=8]
 *   # 4. 檢查：少譯、佔位符或連結掉了、混進中文
 *   node scripts/tools/page-i18n.mjs check [--langs=de] [--collected=/tmp/collect.jsonl]
 *   # 清掉已經沒有頁面在用的句子（要給一份全站建置收集到的清單）
 *   node scripts/tools/page-i18n.mjs prune /tmp/collect.jsonl
 *
 * check 有錯就 exit 1。加 --ratchet 給 CI 用：已知還沒補的句數記在 _pending.json，
 * 只准變少不准變多；譯文有問題（數字、連結、混中文）一律擋。補完一批後跑
 * check --write-pending 把數字往下調，全部補齊時檔案裡都是 0。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isProse, overlayKey } from '../../src/i18n/overlay.ts';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const DIR = path.join(ROOT, 'data/page-i18n');
const NAMES = {
  en: 'English',
  ja: 'Japanese',
  ko: 'Korean',
  es: 'Spanish (Latin American, neutral)',
  fr: 'French',
  de: 'German',
  pt: 'Brazilian Portuguese',
  id: 'Indonesian',
  vi: 'Vietnamese',
  hi: 'Hindi',
  ar: 'Modern Standard Arabic',
  ru: 'Russian',
};
const ALL = Object.keys(NAMES);
const REST = ALL.filter((l) => l !== 'en');
/** 有英文原句的不必翻英文；只有中文原句的十二語都要。 */
const fullSet = (s) => (s.en ? REST : ALL);
const refOf = (s) => s.en || s.zh;

const [, , cmd, ...rest] = process.argv;
const opt = (k, d) =>
  rest.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const pos = rest.filter((a) => !a.startsWith('--'));
const langs = opt('langs', ALL.join(',')).split(',');

const read = (f, d) =>
  fs.existsSync(path.join(DIR, f))
    ? JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'))
    : d;
/** 鍵排序後寫檔，差異才看得懂；先寫暫存再換名，中斷不會留半個檔。 */
function write(f, obj) {
  fs.mkdirSync(DIR, { recursive: true });
  const sorted = Object.fromEntries(
    Object.entries(obj).sort(([a], [b]) => (a < b ? -1 : 1)),
  );
  const file = path.join(DIR, f);
  fs.writeFileSync(`${file}.tmp`, JSON.stringify(sorted, null, 2) + '\n');
  fs.renameSync(`${file}.tmp`, file);
}
const readCollected = (file) =>
  fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l))
    .filter((r) => NAMES[r.lang] && (r.en ? isProse(r.en) : r.zh));

/**
 * 頁面混著翻好的字與寫死的英文時，收集到的是 maybe。同一句在三種以上語言都出現，
 * 才是寫死的英文；只在一種語言出現的，是那個語言自己的譯文。
 */
function solid(rows) {
  const count = {};
  for (const r of rows) if (r.maybe) (count[r.en] ??= new Set()).add(r.lang);
  return rows.filter((r) => !r.maybe || count[r.en].size >= 3);
}

// ── 單句檢查 ────────────────────────────────────────────────────────
const holders = (s) => (s.match(/\{[\w.$]+\}/g) ?? []).sort().join(' ');
const tags = (s) =>
  (s.match(/<\/?[a-z][a-z0-9]*/gi) ?? [])
    .map((t) => t.toLowerCase())
    .sort()
    .join(' ');
const urls = (s) => (s.match(/https?:\/\/[^\s)"'<>]+/g) ?? []).sort().join(' ');
const HAN = /[\u3400-\u9fff]/g;
const KANA = /[\u3040-\u30ff]/;
export function problem(src, out, lang) {
  const zhOnly = !src.en;
  const en = refOf(src);
  const zh = zhOnly ? '' : (src.zh ?? '');
  if (typeof out !== 'string' || !out.trim()) return 'empty';
  if (holders(en) !== holders(out)) return 'placeholder';
  if (tags(en) !== tags(out)) return 'html';
  if (urls(en) !== urls(out)) return 'url';
  if ((en.match(/\*\*/g) ?? []).length !== (out.match(/\*\*/g) ?? []).length)
    return 'bold';
  if (lang !== 'ja') {
    // 原句沒有的漢字不該出現（原句引用中文名稱時可以照留）
    const allowed = new Set(en.match(HAN) ?? []);
    const han = out.match(HAN) ?? [];
    if (han.some((c) => !allowed.has(c))) return 'chinese';
    // 只有中文原句時，句子在講那個詞本身才可以留幾個漢字；整句沒翻就擋
    if (zhOnly && (han.length > 14 || han.length > allowed.size * 0.5))
      return 'chinese';
  }
  if (lang !== 'ja' && !KANA.test(en) && KANA.test(out)) return 'kana';
  if (out.length > en.length * (zhOnly ? 12 : 4) + 60) return 'too long';
  // 數字：原句或中文對照裡的年份、金額、比率不能不見（日韓文會把 million 換成萬／億，用中文對照比）
  const nums = (s) =>
    new Set(
      (s.match(/\d[\d.,\u00a0\u202f ]*\d|\d/g) ?? []).map((n) =>
        n.replace(/\D/g, ''),
      ),
    );
  const got = nums(out);
  const flat = out.replace(/\D/g, '');
  const missOf = (s) =>
    [...nums(s)].filter(
      (n) => n.length > 1 && !got.has(n) && !flat.includes(n),
    );
  if (missOf(en).length && (!zh || missOf(zh).length)) return 'number';
  return '';
}

// ── 指令 ────────────────────────────────────────────────────────────
function doCollect() {
  const src = read('_source.json', {});
  let added = 0;
  const seen = {};
  for (const r of solid(readCollected(pos[0]))) {
    const k = overlayKey(refOf(r));
    if (!src[k]) added++;
    src[k] ??= r.en ? { en: r.en } : { zh: r.zh };
    if (r.ex) src[k].ex ??= r.ex;
    if (r.zh && r.zh !== r.en) src[k].zh ??= r.zh;
    (seen[k] ??= new Set()).add(r.lang);
  }
  // 有些語言自己就有原文（例如日文、韓文欄位），不需要譯；只在「不是全部語言都要」時記。
  for (const [k, set] of Object.entries(seen)) {
    const all = new Set([...set, ...(src[k].langs ?? [])]);
    const full = fullSet(src[k]);
    if (full.every((l) => all.has(l))) delete src[k].langs;
    else src[k].langs = ALL.filter((l) => all.has(l));
  }
  write('_source.json', src);
  console.log(`原句 ${Object.keys(src).length} 句，這次新增 ${added} 句`);
}

const needs = (s, lang) => (s.langs ?? fullSet(s)).includes(lang);

function guide(lang) {
  const f = path.join(
    ROOT,
    `docs/editorial/per-language/TRANSLATION-${lang}.md`,
  );
  if (!fs.existsSync(f)) return '';
  const block = fs
    .readFileSync(f, 'utf8')
    .split(/\n(?=## )/)
    .find((b) => b.trimStart().startsWith('## TL;DR'));
  return (block ?? '').trim().slice(0, 3500);
}

function codex(prompt, timeoutMs = 420000) {
  return new Promise((resolve, reject) => {
    const p = spawn('codex', ['exec', '--skip-git-repo-check', '-'], {
      cwd: ROOT,
      env: { ...process.env, TERM: 'dumb' },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let out = '';
    let err = '';
    const t = setTimeout(() => p.kill(), timeoutMs);
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    p.on('error', reject);
    p.on('close', (code) => {
      clearTimeout(t);
      code === 0 ? resolve(out) : reject(new Error((err || out).slice(-300)));
    });
    p.stdin.end(prompt);
  });
}
function parseJson(out) {
  const body = out.slice(out.lastIndexOf('\ncodex\n') + 1);
  const a = body.indexOf('{');
  const b = body.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('沒有 JSON');
  return JSON.parse(body.slice(a, b + 1));
}

const GLOSSARY_TERMS = [
  'Taiwan',
  'Executive Yuan',
  'Legislative Yuan',
  'Ministry of the Interior',
  'Ministry of Health and Welfare',
  'National Health Insurance',
  'NHI premium',
  'long-term care',
  'advance care planning',
  'Youth Loan (Qing’an)',
  'social housing',
  'price-to-income ratio',
  'mortgage burden ratio',
  'rent subsidy',
  'land value',
  'gross monthly salary',
  'median wage',
  'minimum wage',
  'labor insurance',
  'labor pension',
  'income tax',
  'standard deduction',
  'household registration',
  'municipality / special municipality',
  'county',
  'township',
  'mayor',
  'county magistrate',
  'councilor',
  'candidate',
  'political donation',
  'Central Election Commission',
  'Democratic Progressive Party',
  'Kuomintang',
  'Taiwan People’s Party',
  'referendum',
  'semiconductor',
  'foundry',
  'supply chain',
  'listed company',
  'market capitalization',
  'fiscal year',
  'budget',
  'execution rate',
  'Indigenous peoples',
  'Hakka',
  'romanization',
  'Hanyu Pinyin',
  'Wade–Giles',
  'given name',
  'surname',
  'convenience store',
  'night market',
  'high-speed rail (THSR)',
  'Taiwan Railway',
  'EasyCard',
  'visa-free entry',
  'typhoon',
  'earthquake',
  'hot spring',
  'Lunar New Year',
  'open data',
  'embed',
  'calculator',
  'source',
  'data as of',
  'Read the article',
];

const rules = (
  lang,
) => `You translate the interface and data captions of Taiwan.md (an open, first-person guide to Taiwan) from English into ${NAMES[lang]}.
The input is JSON: id -> {en, zh}. "zh" is the Traditional Chinese original of the same string; use it to settle meaning, names and numbers. When there is no "en", translate from "zh". "ex", if given, shows the same string with real numbers, for context only. Return ONLY one JSON object: id -> translation, with exactly the same ids. No commentary, no code fence. Do not run any commands or read any files.

Rules
- Natural, plain ${NAMES[lang]} that a local editor would publish. Not word for word. Short labels stay short: they sit in buttons, chart legends and table heads.
- Keep every {placeholder}, HTML or numbered tag (<x1>…</x1>, <x2/>), each exactly once, moved to where the grammar needs it, Markdown link target, **bold** marker, emoji, arrow and line break. In Markdown links translate the label only.
- Keep all numbers, years, dates and units exactly right, digits in Western form (0-9), decimal and thousands separators as in the English. Keep "NT$". Translate million/billion with the correct word of the language${lang === 'ja' || lang === 'ko' ? ' (you may use 万/億 or 만/억, following the figures in "zh")' : ''}.
- People: ${lang === 'ja' ? 'write Taiwanese names in the kanji given in "zh"' : lang === 'ko' ? 'write Taiwanese names in Hangul; if the English adds Chinese characters in parentheses keep them' : 'keep the romanized name as in the English'}. ${lang === 'ja' ? '' : 'Never output Chinese characters unless the same characters are in "en". When there is no "en", keep Chinese characters only if the string is about that Chinese word itself, and add a romanization or gloss.'}
- Titles of laws, agencies and surveys: use the established name in ${NAMES[lang]} if there is one, otherwise translate it. Source names such as journals, URLs, brand and product names stay as they are.
- Taiwan is written as Taiwan. Never add "Province of China", "Chinese Taipei" or similar, and never soften or add political wording.
- A string with leading punctuation or that is a sentence fragment is joined to other text on the page; keep it as a fragment with the same punctuation role.
- If a string is a proper name or code that should not change, return it unchanged.`;

async function glossary(lang) {
  const g = read('_glossary.json', {});
  if (g[lang]) return g[lang];
  const input = Object.fromEntries(GLOSSARY_TERMS.map((t) => [t, '']));
  const out = parseJson(
    await codex(
      `Fill in the standard ${NAMES[lang]} term for each English term, as used in serious journalism about Taiwan. Return ONLY the JSON object with the same keys. Do not run commands.\n${JSON.stringify(input)}`,
    ),
  );
  const again = read('_glossary.json', {});
  again[lang] = out;
  write('_glossary.json', again);
  return out;
}

async function doTranslate() {
  const src = read('_source.json', {});
  const jobs = Number(opt('jobs', 8));
  const size = Number(opt('chunk', 6500));
  const tasks = [];
  for (const lang of langs) {
    const have = read(`${lang}.json`, {});
    let cur = [];
    let n = 0;
    for (const [k, s] of Object.entries(src).sort(
      (a, b) => (a[1].n ?? 0) - (b[1].n ?? 0),
    )) {
      if (!needs(s, lang) || have[k]) continue;
      cur.push(k);
      n += s.en ? s.en.length : s.zh.length * 2.5;
      if (n > size || cur.length >= 140) {
        tasks.push({ lang, keys: cur });
        cur = [];
        n = 0;
      }
    }
    if (cur.length) tasks.push({ lang, keys: cur });
  }
  // 語言輪流，避免一個語言全做完才輪到下一個
  const seq = {};
  for (const t of tasks) t.o = seq[t.lang] = (seq[t.lang] ?? 0) + 1;
  tasks.sort((a, b) => a.o - b.o);
  console.log(`要跑 ${tasks.length} 塊`);
  const gl = {};
  await Promise.all(langs.map(async (l) => (gl[l] = await glossary(l))));
  let done = 0;
  let bad = 0;
  let fails = 0;
  const run = async ({ lang, keys }) => {
    let left = keys;
    for (let round = 0; round < 3 && left.length; round++) {
      const input = Object.fromEntries(
        left.map((k, i) => {
          const { en, zh, ex } = src[k];
          return [
            i + 1,
            { ...(en && { en }), ...(zh && { zh }), ...(ex && { ex }) },
          ];
        }),
      );
      let res = {};
      try {
        res = parseJson(
          await codex(
            `${rules(lang)}\n\nHouse guide for this language (follow it where it applies to short interface text):\n${guide(lang)}\n\nTerms:\n${JSON.stringify(gl[lang])}\n\n${round ? 'Some of these came back with lost placeholders, numbers, links or stray Chinese characters. Take care.\n' : ''}Input:\n${JSON.stringify(input)}`,
          ),
        );
        fails = 0;
      } catch (e) {
        fails++;
        console.log(
          `! ${lang} ${String(e.message).replace(/\s+/g, ' ').slice(0, 200)}`,
        );
        if (fails > 12) throw new Error('連續失敗太多次，停下來');
        await new Promise((r) => setTimeout(r, 5000 * (round + 1)));
        continue;
      }
      const ok = {};
      const next = [];
      left.forEach((k, i) => {
        const v =
          typeof res[i + 1] === 'string' ? res[i + 1].trim() : res[i + 1];
        problem(src[k], v, lang) ? next.push(k) : (ok[k] = v);
      });
      if (Object.keys(ok).length)
        write(`${lang}.json`, { ...read(`${lang}.json`, {}), ...ok });
      left = next;
    }
    bad += left.length;
    done++;
    if (done % 10 === 0 || done === tasks.length)
      console.log(
        `${new Date().toTimeString().slice(0, 8)} ${done}/${tasks.length}，沒過檢查 ${bad} 句`,
      );
  };
  const q = tasks.slice();
  await Promise.all(
    Array.from({ length: jobs }, async () => {
      while (q.length) await run(q.shift());
    }),
  );
}

function doCheck() {
  let errors = 0;
  const src = read('_source.json', {});
  const ratchet = rest.includes('--ratchet');
  const pending = read('_pending.json', {});
  const nowMissing = {};
  // 建置時真的用到、但原句清單沒有的句子：有人加了新文案或改了英文，沒有補譯
  const collected = opt('collected');
  if (collected) {
    const fresh = {};
    for (const r of solid(readCollected(collected))) {
      const k = overlayKey(refOf(r));
      if (!langs.includes(r.lang) || read1(r.lang)[k]) continue;
      if (src[k] && !needs(src[k], r.lang)) src[k].langs.push(r.lang);
      if (!src[k]) (fresh[refOf(r)] ??= []).push(r.lang);
    }
    const list = Object.entries(fresh);
    errors += list.length;
    if (list.length) {
      console.log(`❌ 新增或改過英文、還沒補譯：${list.length} 句`);
      for (const [en, ls] of list.slice(0, 20))
        console.log(`   [${ls.length} 語] ${en.slice(0, 100)}`);
    }
  }
  for (const lang of langs) {
    const t = read1(lang);
    const miss = [];
    const wrong = [];
    for (const [k, s] of Object.entries(src)) {
      if (t[k] === undefined) {
        if (needs(s, lang)) miss.push(refOf(s));
        continue;
      }
      const why = problem(s, t[k], lang);
      if (why && !s.ok?.includes(lang))
        wrong.push(`${why}: ${refOf(s).slice(0, 70)} → ${t[k].slice(0, 70)}`);
    }
    nowMissing[lang] = miss.length;
    const allowed = ratchet ? (pending[lang] ?? 0) : 0;
    errors += Math.max(0, miss.length - allowed) + wrong.length;
    console.log(
      `${miss.length + wrong.length ? '❌' : '✅'} ${lang}：有譯文 ${Object.keys(t).length} 句，少 ${miss.length} 句，有問題 ${wrong.length} 句`,
    );
    for (const m of miss.slice(0, 5)) console.log(`   少：${m.slice(0, 100)}`);
    for (const w of wrong.slice(0, 8)) console.log(`   ${w}`);
  }
  if (rest.includes('--write-pending')) {
    write('_pending.json', { ...pending, ...nowMissing });
    console.log('已更新 _pending.json');
  }
  if (errors) {
    console.log(
      '\n補法：node scripts/tools/page-i18n.mjs collect <收集檔> 再 translate（用法見檔頭）',
    );
    process.exit(1);
  }
}
const memo = {};
const read1 = (l) => (memo[l] ??= read(`${l}.json`, {}));

function doPrune() {
  const used = new Set(
    solid(readCollected(pos[0])).map((r) => overlayKey(refOf(r))),
  );
  let n = 0;
  for (const f of ['_source.json', ...ALL.map((l) => `${l}.json`)]) {
    const o = read(f, {});
    for (const k of Object.keys(o)) if (!used.has(k)) (delete o[k], n++);
    write(f, o);
  }
  console.log(`清掉 ${n} 筆`);
}

const cmds = {
  collect: doCollect,
  translate: doTranslate,
  check: doCheck,
  prune: doPrune,
};
if (!cmds[cmd]) {
  console.log('用法：collect <檔>｜translate｜check｜prune <檔>（見檔頭）');
  process.exit(cmd ? 1 : 0);
}
await cmds[cmd]();
