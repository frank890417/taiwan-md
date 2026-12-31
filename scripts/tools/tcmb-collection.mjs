#!/usr/bin/env node
/**
 * tcmb-collection.mjs — 文章「延伸館藏」的國家文化記憶庫資料抓取器
 *
 * SSOT：src/data/tcmb/collections.json
 *   每篇文章一個 key（`{category}/{slug}`，與網址同形），底下 items 陣列。
 *   每筆分兩層：
 *     - 策展欄（人填、腳本不動）：id / indexCode / subject / imageIndex / imageName / alt / note
 *     - 抓取欄（腳本每次重寫）：title / createDept / creator / image / imageLicense /
 *       contentLicense / tcmbUrl / originalUrl / modified / modifications / checkedAt
 *
 * 資料來源（全部免金鑰、免申請）：
 *   1. 開放資料集 JSON：https://tcmbdata.culture.tw/opendata/dataSet/culture?subject=…&page=…&size=…
 *      欄位有 imageLicense / contentLicense，但授權字串沒有版本號（只寫「CC BY」）。
 *   2. 單筆頁 https://tcmb.culture.tw/zh-tw/detail?indexCode=…&id=… （伺服器端渲染）
 *      這裡才有完整授權名稱與版本（例：創用CC姓名標示 3.0 台灣及其後版本(CC BY 3.0 TW +)），
 *      以及「數位物件授權引用資訊」裡的創作者。授權以單筆頁為準，兩邊類別對不上就報錯。
 *   不使用申請制的 OpenAPI（tcmbdata.culture.tw/opendata/openapi/*，要 API Key 與固定 IP）。
 *
 * 授權白名單：CC0、PDM、CC BY、CC BY-SA、政府資料開放授權條款（OGDL）。
 * 含 NC（非商業）或 ND（禁止改作）一律拒收，腳本 exit 1，不寫檔。
 *
 * 圖片：照站上慣例存本地，不熱連結。原圖下載到暫存，再交給 image-ingest.mjs
 * （縮到 inline 寬度上限、轉 WebP、清 EXIF），存到 public/article-images/{cat}/。
 * 每筆記下本站做了哪些改動（modifications），元件照實顯示。
 *
 * Usage:
 *   node scripts/tools/tcmb-collection.mjs                  # 重抓全部文章
 *   node scripts/tools/tcmb-collection.mjs culture/中元節    # 只抓一篇
 *   node scripts/tools/tcmb-collection.mjs --check          # 只對授權，不下載、不寫檔
 */
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..', '..');
const SSOT = join(REPO_ROOT, 'src', 'data', 'tcmb', 'collections.json');
const INGEST = join(__dirname, 'image-ingest.mjs');

const DATASET = 'https://tcmbdata.culture.tw/opendata/dataSet/culture';
const DETAIL = 'https://tcmb.culture.tw/zh-tw/detail';
const PAGE_SIZE = 1000;
const MAX_PAGES = 15; // 最大主題約 9,400 筆
const UA = 'Mozilla/5.0 (compatible; Taiwan.md tcmb-collection/1.0)';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getText(url, attempt = 1) {
  try {
    const resp = await fetch(url, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(120_000),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.text();
  } catch (e) {
    if (attempt >= 3) throw new Error(`${url} → ${e.message}`);
    await sleep(2000 * attempt);
    return getText(url, attempt + 1);
  }
}

async function getBuffer(url) {
  const resp = await fetch(url, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(120_000),
  });
  if (!resp.ok) throw new Error(`${url} → HTTP ${resp.status}`);
  return Buffer.from(await resp.arrayBuffer());
}

const toList = (v) => {
  if (Array.isArray(v)) return v;
  if (typeof v !== 'string' || !v.trim()) return [];
  // 早期資料把陣列存成 Python 風格字串 "['a', 'b']"
  return [...v.matchAll(/'([^']*)'/g)].map((m) => m[1]);
};

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

// ── 授權解析 ─────────────────────────────────────────────────────────────
// 單筆頁的授權字串長這樣：
//   公眾領域標章(PDM)
//   公眾領域貢獻宣告(CC0)
//   創用CC姓名標示 3.0 台灣及其後版本(CC BY 3.0 TW +)
//   政府資料開放授權條款-第1版(OGDL 1.0)
export function parseLicense(raw) {
  const m = raw.match(/^(.*)\(([^()]*)\)\s*$/);
  const label = (m ? m[1] : raw).trim();
  const code = (m ? m[2] : raw).trim();
  if (/NC|ND|非商業|禁止改作/.test(code + label)) {
    return { ok: false, raw, reason: '含非商業（NC）或禁止改作（ND）條款' };
  }
  if (code === 'PDM') {
    return {
      ok: true,
      raw,
      code: 'PDM',
      name: '公眾領域標章',
      version: '1.0',
      versionNote: '單筆頁未寫版本；公眾領域標章只有 1.0 版',
      url: 'https://creativecommons.org/publicdomain/mark/1.0/deed.zh-hant',
    };
  }
  if (code === 'CC0') {
    return {
      ok: true,
      raw,
      code: 'CC0',
      name: '公眾領域貢獻宣告',
      version: '1.0',
      versionNote: '單筆頁未寫版本；CC0 只有 1.0 版',
      url: 'https://creativecommons.org/publicdomain/zero/1.0/deed.zh-hant',
    };
  }
  const og = code.match(/^OGDL\s*([\d.]+)$/);
  if (og) {
    return {
      ok: true,
      raw,
      code: `OGDL ${og[1]}`,
      name: label,
      version: og[1],
      url: 'https://data.gov.tw/license',
    };
  }
  const cc = code.match(/^CC (BY(?:-SA)?)\s+([\d.]+)(?:\s+(TW))?\s*(\+)?$/);
  if (cc) {
    const [, kind, ver, tw, plus] = cc;
    const slug = kind.toLowerCase();
    const url = tw
      ? `https://creativecommons.org/licenses/${slug}/${ver}/tw/`
      : `https://creativecommons.org/licenses/${slug}/${ver}/deed.zh-hant`;
    return {
      ok: true,
      raw,
      code: `CC ${kind} ${ver}${tw ? ' TW' : ''}`,
      name: label,
      version: `${ver}${tw ? ' 台灣' : ''}${plus ? '（及其後版本）' : ''}`,
      url,
    };
  }
  return { ok: false, raw, reason: '不在白名單內的授權字串' };
}

// 開放資料集只給類別（CC BY / PDM / OGDL…），拿來跟單筆頁交叉比對
function datasetKind(s) {
  return (s || '').trim();
}
function licenseKind(lic) {
  return lic.code.startsWith('OGDL')
    ? 'OGDL'
    : lic.code.replace(/\s[\d.].*$/, '');
}

// ── 單筆頁 ───────────────────────────────────────────────────────────────
function parseDetail(html) {
  const imageLic = [
    ...html.matchAll(/title="數位物件授權：([^"]*?)\[另開新視窗\]"/g),
  ].map((m) => decode(m[1]));
  const textLic = [
    ...html.matchAll(/title="描述文字授權：([^"]*?)\[另開新視窗\]"/g),
  ].map((m) => decode(m[1]));
  const cite = html.match(
    /aria-label="數位物件授權引用資訊"[^>]*>([^<]*)<\/textarea>/,
  );
  const citeText = cite ? decode(cite[1]).trim() : '';
  const creator = (citeText.match(/創作者：([^/]+?)\s*\//) || [])[1] || '';
  const h2 = (html.match(/<h2[^>]*>([^<]+)<\/h2>/) || [])[1] || '';
  return {
    imageLic,
    textLic,
    citeText,
    creator: creator.trim(),
    title: decode(h2).trim(),
  };
}

// ── 開放資料集：依主題翻頁找指定 id ─────────────────────────────────────
async function findRows(subject, wanted) {
  const found = new Map();
  for (let page = 0; page < MAX_PAGES && found.size < wanted.size; page++) {
    const url = `${DATASET}?subject=${subject}&page=${page}&size=${PAGE_SIZE}`;
    const data = JSON.parse(await getText(url));
    for (const r of data.rows || []) {
      const key = `${r.indexCode}:${r.identifier}`;
      if (wanted.has(key)) found.set(key, r);
    }
    if (!data.rows || data.rows.length < PAGE_SIZE) break;
    await sleep(800);
  }
  return found;
}

// ── 主流程 ───────────────────────────────────────────────────────────────
async function processArticle(key, entry, { check }) {
  const problems = [];
  const bySubject = new Map();
  for (const it of entry.items) {
    if (!bySubject.has(it.subject)) bySubject.set(it.subject, new Set());
    bySubject.get(it.subject).add(`${it.indexCode}:${it.id}`);
  }
  const rows = new Map();
  for (const [subject, wanted] of bySubject) {
    const got = await findRows(subject, wanted);
    for (const [k, v] of got) rows.set(k, v);
  }

  const tmp = check ? null : await mkdtemp(join(tmpdir(), 'tcmb-'));
  const today = new Date().toISOString().slice(0, 10);
  const [cat] = key.split('/');

  for (const it of entry.items) {
    const tag = `${it.indexCode}:${it.id}`;
    const row = rows.get(tag);
    if (!row) {
      problems.push(`${tag} 在開放資料集主題 ${it.subject} 裡找不到`);
      continue;
    }
    const tcmbUrl = `${DETAIL}?indexCode=${it.indexCode}&id=${it.id}`;
    const d = parseDetail(await getText(tcmbUrl));
    await sleep(800);

    // 單筆頁所有圖片的授權要一致；不一致就不收（無法確定哪張是哪個授權）
    const uniqImg = [...new Set(d.imageLic)];
    if (uniqImg.length !== 1) {
      problems.push(
        `${tag} 單筆頁圖片授權有 ${uniqImg.length} 種：${uniqImg.join('、') || '（無）'}`,
      );
      continue;
    }
    const imgLic = parseLicense(uniqImg[0]);
    const txtLic = d.textLic[0] ? parseLicense(d.textLic[0]) : null;
    if (!imgLic.ok) {
      problems.push(`${tag} 圖片授權拒收：${imgLic.raw}（${imgLic.reason}）`);
      continue;
    }
    if (datasetKind(row.imageLicense) !== licenseKind(imgLic)) {
      problems.push(
        `${tag} 開放資料集寫 ${row.imageLicense}，單筆頁寫 ${imgLic.raw}，兩邊對不上`,
      );
      continue;
    }

    const images = toList(row.images);
    const srcUrl = images[it.imageIndex ?? 0];
    if (!srcUrl) {
      problems.push(`${tag} 沒有第 ${it.imageIndex ?? 0} 張圖`);
      continue;
    }

    const fetched = {
      title: row.title,
      createDept: row.createDept,
      creator: d.creator,
      tcmbUrl,
      originalUrl: row.originalUrl || '',
      originalImageUrl: srcUrl,
      imageLicense: stripOk(imgLic),
      contentLicense: txtLic && txtLic.ok ? stripOk(txtLic) : null,
      citation: d.citeText,
      checkedAt: today,
    };
    if (d.title && d.title !== row.title) {
      problems.push(`${tag} 標題兩邊不同：「${row.title}」／「${d.title}」`);
    }

    if (check) {
      console.log(`✓ ${tag} ${row.title}｜${imgLic.code}（${imgLic.raw}）`);
      Object.assign(it, fetched, {
        image: it.image,
        modified: it.modified,
        modifications: it.modifications,
      });
      continue;
    }

    // 下載原圖 → image-ingest（縮圖、轉 WebP、清 EXIF、存本地）
    const buf = await getBuffer(srcUrl);
    const origMeta = await sharp(buf).metadata();
    const local = join(tmp, `${it.id}.bin`);
    await writeFile(local, buf);
    const credit = `${d.creator || row.createDept}／國家文化記憶庫`;
    const r = spawnSync(
      process.execPath,
      [
        INGEST,
        'ingest',
        '--src',
        local,
        '--cat',
        cat,
        '--name',
        it.imageName,
        '--role',
        'inline',
        '--alt',
        it.alt || row.title,
        '--credit',
        credit,
        '--license',
        imgLic.code,
        '--source-url',
        tcmbUrl,
      ],
      { encoding: 'utf8' },
    );
    if (r.status !== 0) {
      problems.push(`${tag} image-ingest 失敗：${r.stderr || r.stdout}`);
      continue;
    }
    const webPath = `/article-images/${cat}/${it.imageName}.webp`;
    const outMeta = await sharp(
      join(REPO_ROOT, 'public', webPath.slice(1)),
    ).metadata();
    const mods = [];
    if (outMeta.width !== origMeta.width || outMeta.height !== origMeta.height)
      mods.push(
        `等比例縮小為 ${outMeta.width}×${outMeta.height}（原圖 ${origMeta.width}×${origMeta.height}）`,
      );
    mods.push('轉存為 WebP 並移除 EXIF 中繼資料');
    mods.push('未裁切、未調色');

    Object.assign(it, fetched, {
      image: {
        src: webPath,
        width: outMeta.width,
        height: outMeta.height,
      },
      modified: true,
      modifications: mods,
    });
    console.log(
      `✓ ${tag} ${row.title}｜${imgLic.code}｜${outMeta.width}×${outMeta.height}`,
    );
  }
  if (tmp) await rm(tmp, { recursive: true, force: true });
  return problems;
}

function stripOk(lic) {
  const { ok, ...rest } = lic;
  return rest;
}

async function main() {
  const argv = process.argv.slice(2);
  const check = argv.includes('--check');
  const only = argv.filter((a) => !a.startsWith('--'));
  const ssot = JSON.parse(await readFile(SSOT, 'utf8'));
  const keys = only.length ? only : Object.keys(ssot.articles);
  let problems = [];
  for (const key of keys) {
    const entry = ssot.articles[key];
    if (!entry) {
      problems.push(`SSOT 裡沒有 ${key}`);
      continue;
    }
    console.log(`── ${key}（${entry.items.length} 件）`);
    problems = problems.concat(await processArticle(key, entry, { check }));
  }
  if (problems.length) {
    console.error('\n✗ 有問題，不寫檔：');
    problems.forEach((p) => console.error(`  - ${p}`));
    process.exit(1);
  }
  if (!check) {
    ssot.updatedAt = new Date().toISOString().slice(0, 10);
    await writeFile(SSOT, JSON.stringify(ssot, null, 2) + '\n');
    console.log(`\n✓ 已寫入 ${SSOT.replace(REPO_ROOT + '/', '')}`);
  } else {
    console.log('\n✓ 授權全部對過（--check 不寫檔）');
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
