#!/usr/bin/env node
/**
 * timeline-eras-i18n.mjs — 時間軸（/timeline）策展資料的七語補丁：檢查與合併（2026-12-08）
 *
 * 由來：src/data/timeline-eras.json 的文字欄是「多語物件」
 * （{"zh-TW": "…", "en": "…", "ja": "…", "ko": "…", "es": "…", "fr": "…"}），
 * 一開始只有六語；站上共 13 語。時間軸改版時把缺的七語（de、pt、ru、vi、id、hi、ar）
 * 翻成補丁檔，這支負責檢查補丁、把補丁寫進資料檔、確認 13 語齊全。
 *
 * 補丁檔：reports/assets/timeline-redesign-2026-12-08/i18n/eras.<lang>.json
 *   格式 {"lang": "de", "values": {"eras[0].yearsLabel": "…", "eras[3].events[4].title": "…", …}}
 *   path 寫法跟同資料夾 source.json 的 path 欄相同。
 *   同資料夾的 review.<lang>.json（審稿意見）這支不讀、不套用；合併只讀 eras.<lang>.json。
 *
 * 多語物件怎麼認：從資料檔根開始走，遇到「純物件、有 zh-TW 鍵」就是一個多語物件，不再往下走。
 *   不能用「有任何語言代碼鍵」來認：時代物件本身有 `id` 欄，剛好撞到印尼文代碼 id。
 *   有 zh-TW 或 en、卻混了非語言鍵或非字串值的物件會列為資料怪處並中止。
 *   走到的路徑集合（現為 136 個）以資料檔為準；source.json 在的話交叉比對，不一致只警告。
 *
 * 讀取端有三個：網站模板（src/templates/timeline.template.astro）、首頁
 * （src/components/home/home-data.ts）、iOS app（apps/ios/App/Model/Era.swift）。
 * 所以合併只在既有多語物件裡加語言鍵：不改名、不改型別、不動既有六語的值、
 * 不動 id／color／start／end 等其他欄位、不改陣列順序。
 *
 * 用法（在 repo 根目錄執行）：
 *   node scripts/tools/timeline-eras-i18n.mjs --check [--langs de,pt] [--verbose]
 *     只讀。列出每個語言在多語物件裡缺幾筆、空字串幾筆；七個補丁語言另外驗補丁檔
 *     （少 path、多 path、空值）。有任何問題印明細並以 1 結束。
 *     不帶 --langs 時看全部 13 語。補丁檔不存在只註記、不算錯（資料檔齊了就不需要補丁）。
 *     資料檔缺漏的路徑預設每語只列前 8 筆，--verbose 列全部。
 *   node scripts/tools/timeline-eras-i18n.mjs --merge [--langs de,pt] [--dry-run]
 *     把補丁寫進資料檔。不帶 --langs 時合併七語（de pt ru vi id hi ar）。
 *     --dry-run 跑完全部驗證與自檢、印出會改幾筆，但不寫檔。
 *   共用選項：
 *     --file <path>        要讀寫的資料檔（預設 src/data/timeline-eras.json；實測時指到副本）
 *     --patch-dir <dir>    補丁資料夾（預設 reports/assets/timeline-redesign-2026-12-08/i18n）
 *
 * 合併規則：
 *   - zh-TW、en、ja、ko、fr、es 六語絕對不寫：--langs 含這六語、或補丁檔的 lang 是這六語，都直接報錯。
 *   - 補丁檔的 lang 必須等於檔名裡的語言；指定的語言補丁檔不存在就報錯。
 *   - 合併前先驗所有指定語言的補丁：路徑齊全、沒有空值或非字串、沒有資料檔沒有的路徑。
 *     任一語言不過，整批都不寫。
 *   - 鍵順序：既有鍵保持原相對順序（現檔是 zh-TW、en、ja、ko、es、fr，es 在 fr 前，照舊）；
 *     新鍵依 zh-TW、en、ja、ko、fr、es、de、pt、ru、vi、id、hi、ar 的順序，插在「排在它前面的
 *     最後一個既有鍵」之後。所以分批合併（先 vi,id 再其他）跟一次合併的結果逐位元組相同。
 *   - 已有的語言鍵值跟補丁不同：以補丁為準並列出來（修正稿會重跑合併）。
 *   - 寫檔前自檢，任一不過就不寫：
 *       a. 把合併後資料的目標語言還原成合併前（原本沒有就刪掉），必須跟原資料完全相同（含鍵順序）
 *          ——等於證明既有六語、其他欄位、陣列順序都沒動；
 *       b. 多語物件數與路徑合併前後相同；
 *       c. 序列化方式（JSON.stringify 再交給專案既有的 prettier 排版）套在未修改的資料上，
 *          必須逐位元組等於原檔，否則表示原檔格式這支重現不了，拒寫；
 *       d. 沒有改寫既有值時，原檔每一行都要依序出現在新檔（只允許物件尾端那行多一個逗號），
 *          也就是 git diff 只有新增行。
 *   - 寫完跑 `npx prettier --check <資料檔>`，不過就以 1 結束。
 *
 * 結束碼：0 正常／1 檢查或驗證有問題（合併時不寫檔）／2 參數錯誤。
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const DEFAULT_FILE = path.join(ROOT, 'src/data/timeline-eras.json');
const DEFAULT_PATCH_DIR = path.join(
  ROOT,
  'reports/assets/timeline-redesign-2026-12-08/i18n',
);

const ALL_LANGS = [
  'zh-TW',
  'en',
  'ja',
  'ko',
  'fr',
  'es',
  'de',
  'pt',
  'ru',
  'vi',
  'id',
  'hi',
  'ar',
];
const BASE_LANGS = ALL_LANGS.slice(0, 6); // 既有六語：絕不寫入
const TARGET_LANGS = ALL_LANGS.slice(6); // 補丁七語
const RANK = Object.fromEntries(ALL_LANGS.map((l, i) => [l, i]));

const USAGE = `用法：
  node scripts/tools/timeline-eras-i18n.mjs --check [--langs de,pt] [--verbose] [--file <path>] [--patch-dir <dir>]
  node scripts/tools/timeline-eras-i18n.mjs --merge [--langs de,pt] [--dry-run] [--file <path>] [--patch-dir <dir>]`;

function usageError(msg) {
  console.error(`參數錯誤：${msg}\n\n${USAGE}`);
  process.exit(2);
}

function parseArgs(argv) {
  const opts = {
    mode: null,
    langs: null,
    dryRun: false,
    verbose: false,
    file: DEFAULT_FILE,
    patchDir: DEFAULT_PATCH_DIR,
  };
  const takeValue = (name, inline, i) => {
    if (inline !== undefined) return [inline, i];
    const v = argv[i + 1];
    if (v === undefined || v.startsWith('--')) usageError(`${name} 後面要接值`);
    return [v, i + 1];
  };
  for (let i = 0; i < argv.length; i++) {
    const [name, inline] = argv[i].split(/=(.*)/s, 2);
    let v;
    switch (name) {
      case '--check':
      case '--merge':
        if (opts.mode && opts.mode !== name.slice(2))
          usageError('--check 與 --merge 只能擇一');
        opts.mode = name.slice(2);
        break;
      case '--dry-run':
        opts.dryRun = true;
        break;
      case '--verbose':
        opts.verbose = true;
        break;
      case '--langs':
        [v, i] = takeValue(name, inline, i);
        opts.langs = v;
        break;
      case '--file':
        [v, i] = takeValue(name, inline, i);
        opts.file = path.resolve(v);
        break;
      case '--patch-dir':
        [v, i] = takeValue(name, inline, i);
        opts.patchDir = path.resolve(v);
        break;
      case '-h':
      case '--help':
        console.log(USAGE);
        process.exit(0);
        break;
      default:
        usageError(`不認得的參數 ${argv[i]}`);
    }
  }
  if (!opts.mode) usageError('要指定 --check 或 --merge');
  if (opts.dryRun && opts.mode !== 'merge')
    usageError('--dry-run 只能配 --merge');

  if (opts.langs === null) {
    opts.langs = opts.mode === 'merge' ? [...TARGET_LANGS] : [...ALL_LANGS];
  } else {
    const list = [
      ...new Set(
        opts.langs
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    ];
    if (!list.length) usageError('--langs 是空的');
    const unknown = list.filter((l) => !Object.hasOwn(RANK, l));
    if (unknown.length)
      usageError(
        `不認得的語言 ${unknown.join(', ')}（可用：${ALL_LANGS.join(' ')}）`,
      );
    opts.langs = list.sort((a, b) => RANK[a] - RANK[b]);
  }
  if (opts.mode === 'merge') {
    const base = opts.langs.filter((l) => BASE_LANGS.includes(l));
    if (base.length)
      usageError(
        `${base.join(', ')} 是既有六語（${BASE_LANGS.join(' ')}），這支腳本絕不寫入`,
      );
  }
  return opts;
}

const rel = (p) => {
  const r = path.relative(ROOT, p);
  return r.startsWith('..') || path.isAbsolute(r) ? p : r;
};
const clip = (s, n = 100) =>
  s.length > n ? `${s.slice(0, n)}…（共 ${s.length} 字）` : s;
const isPlainObject = (v) =>
  v !== null && typeof v === 'object' && !Array.isArray(v);
const pattern = (p) => p.replace(/\[\d+\]/g, '[]');

/**
 * 從資料檔根走到每個多語物件。
 * 回傳 map（path → 物件參照，依檔案順序）、anomalies（像多語物件但不合格）、
 * strings（每個 pattern 底下的純字串葉節點，給「同欄位有時是字串」的提示用）。
 */
function collect(data) {
  const map = new Map();
  const anomalies = [];
  const strings = new Map();
  (function walk(v, p) {
    if (Array.isArray(v)) {
      v.forEach((x, i) => walk(x, `${p}[${i}]`));
      return;
    }
    if (isPlainObject(v)) {
      if (Object.hasOwn(v, 'zh-TW') || Object.hasOwn(v, 'en')) {
        const badKeys = Object.keys(v).filter((k) => !Object.hasOwn(RANK, k));
        const badVals = Object.keys(v).filter((k) => typeof v[k] !== 'string');
        if (!Object.hasOwn(v, 'zh-TW'))
          anomalies.push(`${p}：有 en 卻沒有 zh-TW`);
        else if (badKeys.length)
          anomalies.push(`${p}：混了非語言鍵 ${badKeys.join(', ')}`);
        else if (badVals.length)
          anomalies.push(`${p}：${badVals.join(', ')} 的值不是字串`);
        else map.set(p, v);
        return;
      }
      for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k);
      return;
    }
    if (typeof v === 'string') {
      const pat = pattern(p);
      if (!strings.has(pat)) strings.set(pat, []);
      strings.get(pat).push(p);
    }
  })(data, '');
  return { map, anomalies, strings };
}

/** source.json 在的話，比對它的 path 欄與資料檔走出來的路徑（只警告）。 */
function crossCheckSource(patchDir, map) {
  const file = path.join(patchDir, 'source.json');
  if (!existsSync(file)) return [`（${rel(file)} 不存在，略過交叉比對）`];
  let src;
  try {
    src = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    return [`警告：${rel(file)} 無法解析：${e.message}`];
  }
  const srcPaths = Array.isArray(src) ? src.map((e) => e?.path) : [];
  const dataPaths = [...map.keys()];
  const onlySrc = srcPaths.filter((p) => !map.has(p));
  const srcSet = new Set(srcPaths);
  const onlyData = dataPaths.filter((p) => !srcSet.has(p));
  if (!onlySrc.length && !onlyData.length) {
    const sameOrder = srcPaths.join('\n') === dataPaths.join('\n');
    return [
      `source.json：${srcPaths.length} 筆，路徑與資料檔一致${sameOrder ? '（順序也相同）' : '（順序不同）'}`,
    ];
  }
  const out = [
    `警告：source.json 與資料檔路徑不一致（source.json 有、資料檔沒有 ${onlySrc.length} 筆；資料檔有、source.json 沒有 ${onlyData.length} 筆）`,
  ];
  for (const p of onlySrc) out.push(`  只在 source.json：${p}`);
  for (const p of onlyData) out.push(`  只在資料檔：${p}`);
  return out;
}

/** 讀一個語言的補丁檔並驗證。missing=true 表示檔案不存在。 */
function loadPatch(patchDir, lang, map) {
  const file = path.join(patchDir, `eras.${lang}.json`);
  const res = { lang, file, missing: false, errors: [], values: null };
  if (!existsSync(file)) {
    res.missing = true;
    return res;
  }
  let j;
  try {
    j = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    res.errors.push(`無法解析 JSON：${e.message}`);
    return res;
  }
  if (!isPlainObject(j)) {
    res.errors.push('最外層不是物件');
    return res;
  }
  if (BASE_LANGS.includes(j.lang))
    res.errors.push(
      `lang 是 ${JSON.stringify(j.lang)}，屬於既有六語，這支腳本絕不寫入`,
    );
  if (j.lang !== lang)
    res.errors.push(
      `檔內 lang 是 ${JSON.stringify(j.lang)}，跟檔名的 ${lang} 不符`,
    );
  if (!isPlainObject(j.values)) {
    res.errors.push('缺 values 物件');
    return res;
  }
  const values = j.values;
  for (const p of map.keys())
    if (!Object.hasOwn(values, p)) res.errors.push(`補丁少了 path：${p}`);
  for (const [p, v] of Object.entries(values)) {
    if (!map.has(p)) res.errors.push(`補丁裡有資料檔沒有的 path：${p}`);
    else if (typeof v !== 'string')
      res.errors.push(`值不是字串：${p}（${typeof v}）`);
    else if (!v.trim()) res.errors.push(`空值：${p}`);
  }
  res.values = values;
  return res;
}

/** 依固定語言順序，把新鍵插在「排在它前面的最後一個既有鍵」之後（就地改物件）。 */
function insertKey(obj, lang, value) {
  const keys = Object.keys(obj);
  let idx = -1;
  keys.forEach((k, i) => {
    if (RANK[k] < RANK[lang]) idx = i;
  });
  keys.splice(idx + 1, 0, lang);
  const entries = keys.map((k) => [k, k === lang ? value : obj[k]]);
  for (const k of Object.keys(obj)) delete obj[k];
  for (const [k, v] of entries) obj[k] = v;
}

/** JSON.stringify 後交給專案既有的 prettier 排版（跟 `npx prettier --write` 同設定）。 */
async function serialize(data, file) {
  const cfg = (await prettier.resolveConfig(file)) ?? {};
  delete cfg.plugins; // astro 外掛跟 JSON 無關
  delete cfg.overrides;
  return prettier.format(`${JSON.stringify(data, null, 2)}\n`, {
    ...cfg,
    filepath: file,
  });
}

/** 原檔每一行是否依序出現在新檔（允許該行在新檔多一個結尾逗號）。回傳對不上的原檔行。 */
function unmatchedOriginalLines(before, after) {
  const a = before.split('\n');
  const b = after.split('\n');
  const missing = [];
  let j = 0;
  for (let i = 0; i < a.length; i++) {
    let k = j;
    while (k < b.length && b[k] !== a[i] && b[k] !== `${a[i]},`) k++;
    if (k === b.length) missing.push({ line: i + 1, text: a[i] });
    else j = k + 1;
  }
  return missing;
}

function readData(file) {
  if (!existsSync(file)) {
    console.error(`找不到資料檔：${file}`);
    process.exit(1);
  }
  const raw = readFileSync(file, 'utf8');
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    console.error(`資料檔無法解析：${e.message}`);
    process.exit(1);
  }
  return { raw, data };
}

// ───────────────────────── --check ─────────────────────────

function runCheck(opts) {
  const { data } = readData(opts.file);
  const { map, anomalies, strings } = collect(data);
  const problems = [];
  const total = map.size;

  console.log(`資料檔：${rel(opts.file)}（多語物件 ${total} 個）`);
  console.log(`補丁資料夾：${rel(opts.patchDir)}`);
  for (const line of crossCheckSource(opts.patchDir, map)) console.log(line);

  if (anomalies.length) {
    problems.push(`資料怪處：${anomalies.length} 個不合格的多語物件`);
    console.log('\n資料怪處（像多語物件但不合格）：');
    for (const a of anomalies) console.log(`  ${a}`);
  }

  console.log(`\n各語言在 ${total} 個多語物件裡的狀況：`);
  const details = [];
  for (const lang of opts.langs) {
    const missing = [];
    const empty = [];
    for (const [p, obj] of map) {
      if (!Object.hasOwn(obj, lang)) missing.push(p);
      else if (!obj[lang].trim()) empty.push(p);
    }
    let line = `  ${lang.padEnd(5)} 缺 ${String(missing.length).padStart(3)}  空字串 ${String(empty.length).padStart(3)}`;
    if (missing.length || empty.length) {
      problems.push(
        `${lang}：資料檔缺 ${missing.length}、空字串 ${empty.length}`,
      );
      details.push({ lang, missing, empty });
    }
    if (TARGET_LANGS.includes(lang)) {
      const patch = loadPatch(opts.patchDir, lang, map);
      const name = path.basename(patch.file);
      if (patch.missing) {
        line += `   補丁 ${name}：不存在（略過補丁檢查）`;
      } else if (patch.errors.length) {
        line += `   補丁 ${name}：有 ${patch.errors.length} 個問題`;
        problems.push(`${lang}：補丁有 ${patch.errors.length} 個問題`);
        details.push({ lang, patchErrors: patch.errors, name });
      } else {
        let differ = 0;
        for (const [p, obj] of map)
          if (Object.hasOwn(obj, lang) && obj[lang] !== patch.values[p])
            differ++;
        line += `   補丁 ${name}：${Object.keys(patch.values).length} 筆，驗證通過（與資料檔既有值不同 ${differ} 筆）`;
      }
    }
    console.log(line);
  }

  // 同一欄位有時是多語物件、有時是純字串（純字串不在翻譯範圍）：提示，不擋
  const hints = [];
  const locPatterns = new Map();
  for (const p of map.keys())
    locPatterns.set(pattern(p), (locPatterns.get(pattern(p)) ?? 0) + 1);
  for (const [pat, n] of locPatterns) {
    const s = strings.get(pat);
    if (s?.length) {
      const sample = s[0];
      const val = sample
        .split(/\.|\[/)
        .reduce(
          (o, k) => (k.endsWith(']') ? o[Number(k.slice(0, -1))] : o[k]),
          data,
        );
      hints.push(
        `  ${pat}：${n} 個多語物件、${s.length} 個純字串（例：${sample} = ${JSON.stringify(val)}）`,
      );
    }
  }
  if (hints.length) {
    console.log('\n提示（不擋）：同一欄位有時是純字串，純字串不在翻譯範圍：');
    for (const h of hints) console.log(h);
  }

  if (details.length) {
    console.log('\n明細：');
    const limit = opts.verbose ? Infinity : 8;
    for (const d of details) {
      if (d.missing?.length) {
        const shown = d.missing.slice(0, limit);
        const rest = d.missing.length - shown.length;
        console.log(
          `  ${d.lang} 資料檔缺 ${d.missing.length} 筆：${shown.join('、')}${rest > 0 ? `…另 ${rest} 筆（--verbose 列全部）` : ''}`,
        );
      }
      if (d.empty?.length)
        console.log(
          `  ${d.lang} 資料檔空字串 ${d.empty.length} 筆：${d.empty.join('、')}`,
        );
      if (d.patchErrors) {
        console.log(`  ${d.lang} 補丁 ${d.name}：`);
        for (const e of d.patchErrors) console.log(`    ${e}`);
      }
    }
  }

  console.log(
    problems.length
      ? `\n結果：有問題（${problems.length} 項），結束碼 1`
      : `\n結果：${opts.langs.join(' ')} 在 ${total} 個多語物件裡全部齊全，沒有問題`,
  );
  return problems.length ? 1 : 0;
}

// ───────────────────────── --merge ─────────────────────────

async function runMerge(opts) {
  const { raw, data: original } = readData(opts.file);
  const before = collect(original);
  console.log(
    `合併目標：${rel(opts.file)}（多語物件 ${before.map.size} 個）${opts.dryRun ? '［dry-run，不寫檔］' : ''}`,
  );
  console.log(`補丁資料夾：${rel(opts.patchDir)}`);
  console.log(`語言：${opts.langs.join(' ')}`);
  for (const line of crossCheckSource(opts.patchDir, before.map))
    console.log(line);

  if (before.anomalies.length) {
    console.error('\n資料怪處（像多語物件但不合格），中止：');
    for (const a of before.anomalies) console.error(`  ${a}`);
    return 1;
  }

  // 1. 先把所有指定語言的補丁驗完；任一不過就整批不寫
  const patches = opts.langs.map((l) =>
    loadPatch(opts.patchDir, l, before.map),
  );
  const bad = patches.filter((p) => p.missing || p.errors.length);
  if (bad.length) {
    console.error('\n補丁驗證沒過，整批不寫：');
    for (const p of bad) {
      if (p.missing) {
        console.error(`  ${p.lang}：補丁檔不存在（${rel(p.file)}）`);
        continue;
      }
      console.error(`  ${p.lang}（${path.basename(p.file)}）：`);
      for (const e of p.errors) console.error(`    ${e}`);
    }
    return 1;
  }
  console.log(
    `補丁驗證：${patches.length} 個語言都通過（每語 ${before.map.size} 個 path 齊全、無空值、無多餘 path）`,
  );

  // 2. 在一份新解析的副本上合併
  const merged = JSON.parse(raw);
  const { map } = collect(merged);
  const report = [];
  for (const patch of patches) {
    const r = { lang: patch.lang, added: 0, changed: [], same: 0 };
    for (const [p, obj] of map) {
      const v = patch.values[p];
      if (!Object.hasOwn(obj, patch.lang)) {
        insertKey(obj, patch.lang, v);
        r.added++;
      } else if (obj[patch.lang] !== v) {
        r.changed.push({ path: p, old: obj[patch.lang], next: v });
        obj[patch.lang] = v;
      } else r.same++;
    }
    report.push(r);
  }

  console.log('\n各語言：');
  for (const r of report)
    console.log(
      `  ${r.lang.padEnd(3)} 新增 ${String(r.added).padStart(3)}  改寫 ${String(r.changed.length).padStart(3)}  相同 ${String(r.same).padStart(3)}`,
    );
  const totalAdded = report.reduce((s, r) => s + r.added, 0);
  const totalChanged = report.reduce((s, r) => s + r.changed.length, 0);
  console.log(
    `合計：新增 ${totalAdded} 筆、改寫 ${totalChanged} 筆（共 ${totalAdded + totalChanged} 筆變更）`,
  );
  if (totalChanged) {
    console.log('\n改寫的既有值（以補丁為準）：');
    for (const r of report)
      for (const c of r.changed) {
        console.log(`  ${r.lang} ${c.path}`);
        console.log(`    舊：${clip(c.old)}`);
        console.log(`    新：${clip(c.next)}`);
      }
  }

  // 3. 寫檔前自檢
  const fail = (msg) => {
    console.error(`\n自檢失敗，不寫檔：${msg}`);
    return 1;
  };
  const after = collect(merged);
  if (
    after.anomalies.length ||
    after.map.size !== before.map.size ||
    [...after.map.keys()].join('\n') !== [...before.map.keys()].join('\n')
  )
    return fail('多語物件數量或路徑在合併前後不同');

  const restored = JSON.parse(JSON.stringify(merged));
  const restoredMap = collect(restored).map;
  for (const [p, obj] of restoredMap) {
    const orig = before.map.get(p);
    for (const l of opts.langs) {
      if (Object.hasOwn(orig, l)) obj[l] = orig[l];
      else delete obj[l];
    }
  }
  if (JSON.stringify(restored) !== JSON.stringify(original))
    return fail(
      '把目標語言還原後跟原資料不同（既有六語、其他欄位或順序被動到了）',
    );

  const reproduced = await serialize(original, opts.file);
  if (reproduced !== raw)
    return fail(
      '用同一套序列化（JSON.stringify＋prettier）重現未修改的原檔，結果跟原檔不是逐位元組相同；原檔可能不是 prettier 格式，這支不敢寫',
    );

  const output = await serialize(merged, opts.file);
  if (JSON.stringify(JSON.parse(output)) !== JSON.stringify(merged))
    return fail('序列化後再解析，跟合併結果不同');

  let lineCheck;
  if (totalChanged === 0) {
    const lost = unmatchedOriginalLines(raw, output);
    if (lost.length)
      return fail(
        `原檔有 ${lost.length} 行在新檔對不上（第一行：第 ${lost[0].line} 行 ${clip(lost[0].text.trim(), 60)}）`,
      );
    lineCheck = '只有新增行（物件尾端那行多一個逗號除外）';
  } else {
    lineCheck = `有 ${totalChanged} 個既有值被改寫，那些行會出現在 diff 的刪除側`;
  }
  const oldLines = raw.split('\n').length;
  const newLines = output.split('\n').length;
  console.log(
    `\n自檢：目標語言還原後與原資料相同（既有六語與其他欄位未動）通過；多語物件 ${before.map.size} → ${after.map.size} 通過；原檔可逐位元組重現 通過；${lineCheck}；行數 ${oldLines - 1} → ${newLines - 1}`,
  );

  if (opts.dryRun) {
    console.log('dry-run：沒有寫檔');
    return 0;
  }
  if (output === raw) {
    console.log('沒有任何變更，不寫檔');
    return 0;
  }

  // 4. 寫檔，再用 prettier --check 驗一次
  writeFileSync(opts.file, output);
  console.log(`已寫入 ${rel(opts.file)}`);
  const pc = spawnSync('npx', ['prettier', '--check', opts.file], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  const pcOut = `${pc.stdout ?? ''}${pc.stderr ?? ''}`.trim();
  console.log(`npx prettier --check：${pcOut.replace(/\n/g, ' ／ ')}`);
  if (pc.status !== 0) {
    console.error('prettier --check 沒過');
    return 1;
  }
  return 0;
}

const opts = parseArgs(process.argv.slice(2));
process.exitCode =
  opts.mode === 'check' ? runCheck(opts) : await runMerge(opts);
