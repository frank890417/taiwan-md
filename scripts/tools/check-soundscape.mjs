#!/usr/bin/env node
/**
 * check-soundscape.mjs — 聲景資料檢查。
 *
 * 看 src/data/soundscape/ 的每一筆聲音與選輯：欄位齊全、id 不重複、音檔存在且單檔小於
 * 25 MiB、授權在允許清單、波形長度正確、文章存在；最後印合格數、來源與授權分布、總容量。
 * 有錯就 exit 1；警告只印不擋。規則（授權、分類、波形長度）跟頁面共用
 * src/utils/soundscape/core.mjs，不另外寫一份。
 *
 *   npm run check:soundscape
 *   node scripts/tools/check-soundscape.mjs --root <資料夾>   # 測試用：換一個根目錄
 *
 * 只知道縣市的聲音可以沒有座標，不算錯。原有 28 個（soundscape-data.ts）還沒有新格式
 * 那筆時，用 legacy-extra.json 認檔案，算「授權確認中」。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  batchItems,
  CATEGORY_IDS,
  COUNTY_NAMES,
  licenseFamily,
  licenseLabel,
  MAX_FILE_BYTES,
  PEAKS_LENGTH,
  PERMISSION,
  PRECISIONS,
  soundFileName,
  UNVERIFIED,
} from '../../src/utils/soundscape/core.mjs';

const REQUIRED = [
  'id',
  'file',
  'embedUrl',
  'title',
  'description',
  'category',
  'tags',
  'county',
  'place',
  'lat',
  'lng',
  'locationPrecision',
  'recordedAt',
  'recordedTime',
  'duration',
  'peaks',
  'author',
  'authorUrl',
  'license',
  'licenseUrl',
  'sourceName',
  'sourceUrl',
  'changes',
  'verifiedAt',
  'articles',
];
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const isHttps = (v) => typeof v === 'string' && /^https?:\/\/\S+$/.test(v);
const bilingual = (v) => !!(v?.['zh-TW']?.trim?.() && v?.en?.trim?.());

/** 資料裡的日期要真的存在（2024-02-31 不算） */
function realDate(s) {
  const m = /^(\d{4})(?:-(\d\d)(?:-(\d\d))?)?$/.exec(s);
  if (!m) return false;
  const [y, mo, d] = [+m[1], +(m[2] ?? 1), +(m[3] ?? 1)];
  const t = new Date(Date.UTC(y, mo - 1, d));
  return t.getUTCMonth() === mo - 1 && t.getUTCDate() === d;
}

/** @returns {{errors: string[], warnings: string[], summary: object}} */
export function checkSoundscape(root) {
  const errors = [];
  const warnings = [];
  const dir = path.join(root, 'src/data/soundscape');
  const audioDir = path.join(root, 'public/assets/sounds');
  const read = (file) => {
    try {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
      errors.push(`${path.basename(file)}：讀不到或不是 JSON（${e.message}）`);
      return null;
    }
  };

  const batchDir = path.join(dir, 'batches');
  const batches = fs.existsSync(batchDir)
    ? fs
        .readdirSync(batchDir)
        .filter((f) => f.endsWith('.json'))
        .sort()
    : [];
  const items = batches.flatMap((f) => {
    const json = read(path.join(batchDir, f));
    if (json && !Array.isArray(json) && !Array.isArray(json.sounds))
      errors.push(`${f}：最外層要是陣列`);
    return batchItems(json).map((s) => ({ s, from: f }));
  });

  const articleOk = (a) =>
    typeof a === 'string' &&
    fs.existsSync(path.join(root, 'knowledge', `${a.replace(/\.md$/, '')}.md`));
  const files = new Map();
  let bytes = 0;
  /** 檢查音檔存在、大小、沒有重複登記 */
  const checkFile = (name, say) => {
    const full = path.resolve(audioDir, name);
    if (!full.startsWith(audioDir + path.sep))
      return say(`音檔路徑跑出 public/assets/sounds：${name}`);
    if (files.has(name)) return say(`音檔跟 ${files.get(name)} 重複：${name}`);
    const stat = fs.existsSync(full) ? fs.statSync(full) : null;
    if (!stat?.isFile()) return say(`找不到音檔 public/assets/sounds/${name}`);
    if (stat.size === 0) return say(`音檔是空的：${name}`);
    if (stat.size >= MAX_FILE_BYTES)
      return say(
        `音檔 ${(stat.size / 1048576).toFixed(1)} MiB，要小於 25 MiB：${name}`,
      );
    bytes += stat.size;
    return true;
  };

  const ids = new Map();
  for (const { s, from } of items) {
    const where = `${from}：${s?.id ?? '（沒有 id）'}`;
    const say = (m) => void errors.push(`${where}：${m}`);
    if (!s || typeof s !== 'object') {
      say('不是物件');
      continue;
    }
    const missing = REQUIRED.filter((k) => !(k in s));
    if (missing.length) say(`少了欄位 ${missing.join('、')}`);

    if (typeof s.id !== 'string' || !/^[\w.-]+$/.test(s.id))
      say('id 只能用英數字、點、底線、連字號');
    else if (ids.has(s.id)) say(`id 跟 ${ids.get(s.id).from} 的重複`);
    else ids.set(s.id, { s, from });

    if (!bilingual(s.title)) say('title 至少要有 zh-TW 與 en');
    if (!bilingual(s.description)) say('description 至少要有 zh-TW 與 en');
    if (!CATEGORY_IDS.includes(s.category)) say(`沒有這個分類：${s.category}`);

    const name = soundFileName(s.file);
    if (!name && !s.embedUrl) say('file 與 embedUrl 至少要有一個');
    if (s.embedUrl && !/^https:\/\//.test(s.embedUrl))
      say('embedUrl 要是 https 網址');
    if (name && checkFile(name, say)) files.set(name, s.id);

    // 地點：只知道縣市或不知道地點的，沒有座標也可以
    if (!PRECISIONS.includes(s.locationPrecision))
      say(`locationPrecision 不對：${s.locationPrecision}`);
    if (s.county != null && !COUNTY_NAMES.includes(s.county))
      say(`縣市寫法不對：${s.county}`);
    if (s.locationPrecision === 'county' && !s.county)
      say('locationPrecision 是 county，但沒有 county');
    const hasLat = s.lat != null;
    if (hasLat !== (s.lng != null)) say('lat 與 lng 要一起有或一起沒有');
    else if (hasLat) {
      if (
        !isNum(s.lat) ||
        !isNum(s.lng) ||
        s.lat < 20 ||
        s.lat > 27 ||
        s.lng < 116 ||
        s.lng > 125
      )
        say(`座標不在台灣一帶：${s.lat}, ${s.lng}`);
    } else if (s.locationPrecision === 'exact')
      say('locationPrecision 是 exact，但沒有座標');
    else if (s.locationPrecision === 'approx')
      warnings.push(`${where}：標「大概位置」但沒有座標，地圖上只會歸在縣市`);

    if (s.recordedAt != null && !realDate(s.recordedAt))
      say(`recordedAt 不對：${s.recordedAt}`);
    if (
      s.recordedTime != null &&
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(s.recordedTime)
    )
      say(`recordedTime 要是 HH:MM：${s.recordedTime}`);
    if (s.duration != null && !(isNum(s.duration) && s.duration > 0))
      say(`duration 要是大於 0 的秒數：${s.duration}`);
    if (
      s.peaks != null &&
      !(
        Array.isArray(s.peaks) &&
        s.peaks.length === PEAKS_LENGTH &&
        s.peaks.every((p) => Number.isInteger(p) && p >= 0 && p <= 100)
      )
    )
      say(
        `peaks 要是 ${PEAKS_LENGTH} 個 0 到 100 的整數（現在 ${s.peaks?.length} 個）`,
      );
    if (name && s.peaks == null) warnings.push(`${where}：有音檔但沒有波形`);

    const family = licenseFamily(s.license);
    if (!s.license) say('沒有授權');
    else if (!family) say(`授權不在允許清單：${s.license}`);
    if (family && family !== UNVERIFIED) {
      if (typeof s.author !== 'string' || !s.author.trim()) say('沒有作者');
      if (family === PERMISSION) {
        if (s.licenseUrl) say('site-permission 不該有授權條款連結');
      } else if (!isHttps(s.licenseUrl)) say('沒有授權條款連結');
      if (!isHttps(s.sourceUrl)) say('沒有來源連結');
      if (family === PERMISSION) {
        if (!s.permissionNote)
          say('site-permission 要寫 permissionNote（同意怎麼來的）');
      } else if (!s.verifiedAt) say('沒有查證日期');
    }
    if (!Array.isArray(s.articles)) say('articles 要是陣列');
    else
      for (const a of s.articles)
        if (!articleOk(a)) say(`找不到文章 knowledge/${a}.md`);
  }

  // 原有 28 個：新格式已經有的就不重複算
  const legacyPath = path.join(dir, 'legacy-extra.json');
  const legacy = Object.keys(
    fs.existsSync(legacyPath) ? (read(legacyPath) ?? {}) : {},
  ).filter((f) => !files.has(f) && !ids.has(f.replace(/\.\w+$/, '')));
  for (const f of legacy)
    if (checkFile(f, (m) => void errors.push(`legacy-extra.json：${m}`)))
      files.set(f, f);

  const setsPath = path.join(dir, 'collections.json');
  const sets = fs.existsSync(setsPath) ? read(setsPath) : [];
  if (sets && !Array.isArray(sets))
    errors.push('collections.json：最外層要是陣列');
  const setIds = new Set();
  for (const c of Array.isArray(sets) ? sets : []) {
    const say = (m) =>
      void errors.push(`collections.json：${c?.id ?? '（沒有 id）'}：${m}`);
    if (!c?.id || !/^[\w.-]+$/.test(c.id))
      say('id 只能用英數字、點、底線、連字號');
    if (setIds.has(c?.id)) say('id 重複');
    setIds.add(c?.id);
    if (!bilingual(c?.title) || !bilingual(c?.intro))
      say('title 與 intro 都要有 zh-TW 與 en');
    if (!Array.isArray(c?.sounds) || !c.sounds.length) say('沒有聲音');
    for (const x of Array.isArray(c?.sounds) ? c.sounds : []) {
      const hit = ids.get(x?.id);
      if (!hit) say(`沒有這個聲音：${x?.id}`);
      else if (licenseFamily(hit.s.license) === UNVERIFIED)
        say(`授權還沒確認，不能放進選輯：${x.id}`);
      if (x?.note && !bilingual(x.note))
        say(`${x.id} 的 note 要有 zh-TW 與 en`);
    }
    for (const a of c?.articles ?? [])
      if (!articleOk(a)) say(`找不到文章 knowledge/${a}.md`);
  }

  const good = [...ids.values()]
    .map(({ s }) => s)
    .filter((s) => ![null, UNVERIFIED].includes(licenseFamily(s.license)));
  const tally = (list) => {
    const m = {};
    for (const k of list) m[k] = (m[k] ?? 0) + 1;
    return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]));
  };
  return {
    errors,
    warnings,
    summary: {
      total: items.length + legacy.length,
      verified: good.length,
      verifiedFiles: good.filter((s) => soundFileName(s.file)).length,
      verifiedEmbeds: good.filter((s) => !soundFileName(s.file)).length,
      unverified:
        legacy.length +
        items.filter(({ s }) => licenseFamily(s?.license) === UNVERIFIED)
          .length,
      sources: tally(
        good.map((s) => s.sourceName?.['zh-TW'] ?? s.sourceName ?? '沒寫'),
      ),
      licenses: tally(
        good.map((s) =>
          licenseFamily(s.license) === PERMISSION
            ? '站方已取得同意'
            : licenseLabel(s.license),
        ),
      ),
      authors: tally(good.map((s) => s.author)),
      collections: setIds.size,
      megabytes: Number((bytes / 1048576).toFixed(1)),
    },
  };
}

if (path.resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--root');
  const root =
    i > 0
      ? path.resolve(process.argv[i + 1])
      : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const { errors, warnings, summary: s } = checkSoundscape(root);
  const list = (o) =>
    Object.entries(o)
      .map(([k, n]) => `${k} ${n}`)
      .join('、') || '無';
  console.log(
    `聲音 ${s.total} 個：授權合格 ${s.verified}（站上有檔 ${s.verifiedFiles}、外站嵌入 ${s.verifiedEmbeds}）、授權確認中 ${s.unverified}`,
  );
  console.log(`來源：${list(s.sources)}`);
  console.log(`授權：${list(s.licenses)}`);
  const [top] = Object.entries(s.authors);
  if (top) console.log(`錄最多的人：${top[0]} ${top[1]}`);
  console.log(`選輯：${s.collections} 份；音檔總容量：${s.megabytes} MB`);
  for (const w of warnings) console.log(`⚠️  ${w}`);
  for (const e of errors) console.error(`❌ ${e}`);
  if (errors.length) {
    console.error(`聲景資料有 ${errors.length} 處要修`);
    process.exit(1);
  }
  console.log('✅ 聲景資料檢查通過');
}
