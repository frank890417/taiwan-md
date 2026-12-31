/**
 * core.mjs — 聲景頁的規則（純函式，頁面與檢查腳本共用同一份）。
 *
 * 誰在用：
 *   src/utils/soundscape/load.ts          頁面的資料讀取層
 *   scripts/tools/check-soundscape.mjs    資料檢查
 *   tests/soundscape.test.mjs             測試
 *
 * 一筆聲音的欄位見 src/data/soundscape/README.md。
 */

export const CATEGORY_IDS = [
  'urban',
  'mrt-soundscape',
  'sacred',
  'indigenous',
  'nature',
  'vanishing',
];

/** 22 縣市，由北到南、離島在後；名稱跟 taiwan-country.topo.json 一致。英文給譯文表當鍵。 */
export const COUNTIES = [
  ['基隆市', 'Keelung City'],
  ['臺北市', 'Taipei City'],
  ['新北市', 'New Taipei City'],
  ['桃園市', 'Taoyuan City'],
  ['新竹市', 'Hsinchu City'],
  ['新竹縣', 'Hsinchu County'],
  ['苗栗縣', 'Miaoli County'],
  ['臺中市', 'Taichung City'],
  ['彰化縣', 'Changhua County'],
  ['南投縣', 'Nantou County'],
  ['雲林縣', 'Yunlin County'],
  ['嘉義市', 'Chiayi City'],
  ['嘉義縣', 'Chiayi County'],
  ['臺南市', 'Tainan City'],
  ['高雄市', 'Kaohsiung City'],
  ['屏東縣', 'Pingtung County'],
  ['宜蘭縣', 'Yilan County'],
  ['花蓮縣', 'Hualien County'],
  ['臺東縣', 'Taitung County'],
  ['澎湖縣', 'Penghu County'],
  ['金門縣', 'Kinmen County'],
  ['連江縣', 'Lienchiang County'],
];
export const COUNTY_NAMES = COUNTIES.map(([zh]) => zh);

export const PRECISIONS = ['exact', 'approx', 'county', 'unknown'];
export const PEAKS_LENGTH = 96;
/** Cloudflare 靜態資產單檔上限。 */
export const MAX_FILE_BYTES = 25 * 1024 * 1024;

export const UNVERIFIED = 'unverified';
/** 錄音者同意本站使用，不是開放授權：算合格，但不能標成 CC，也沒有條款連結。 */
export const PERMISSION = 'site-permission';

/** 允許的授權：公眾領域、姓名標示、姓名標示—相同方式分享、政府資料開放授權。限非商業（NC）與禁止改作（ND）不收。 */
const LICENSE_FAMILIES = [
  ['CC0', /^(cc0|cc zero)([- ]1\.0)?( universal)?$/],
  ['Public Domain', /^(public domain|pd|pdm|public domain mark)( 1\.0)?$/],
  [
    'CC BY-SA',
    /^cc[ -]by-sa([ -][1-4]\.\d)?( (tw|taiwan|international|unported|generic))?$/,
  ],
  [
    'CC BY',
    /^cc[ -]by([ -][1-4]\.\d)?( (tw|taiwan|international|unported|generic))?$/,
  ],
  [
    'OGDL-Taiwan',
    /^(ogdl[- ]taiwan([- ]1\.0)?|open government data license.*|政府資料開放授權條款.*)$/,
  ],
];

/** 授權條款 → 家族名；不在允許清單回 null。unverified 自成一類，不算合格；site-permission 自成一類，算合格。 */
export function licenseFamily(license) {
  if (typeof license !== 'string') return null;
  const s = license.trim().replace(/\s+/g, ' ').toLowerCase();
  if (s === UNVERIFIED || s === PERMISSION) return s;
  return LICENSE_FAMILIES.find(([, re]) => re.test(s))?.[0] ?? null;
}
export const isVerified = (sound) => {
  const f = licenseFamily(sound?.license);
  return f !== null && f !== UNVERIFIED;
};

/** 顯示用的寫法：`CC-BY-SA-3.0` → `CC BY-SA 3.0`；其他寫法照資料原樣。 */
export const licenseLabel = (license) => {
  const m = /^cc[- ]?(by-sa|by|0)[- ](\d\.\d)(?:[- ](.+))?$/i.exec(
    String(license ?? '').trim(),
  );
  if (!m) return String(license ?? '');
  const kind = m[1] === '0' ? 'CC0' : `CC ${m[1].toUpperCase()}`;
  return [kind, m[2], m[3]].filter(Boolean).join(' ');
};

/** 資料裡的 file 可能寫檔名，也可能帶 public/assets/sounds/ 前綴；一律收成檔名（可含子資料夾）。 */
export const soundFileName = (file) =>
  typeof file === 'string' && file.trim()
    ? file
        .trim()
        .replace(/^\/+/, '')
        .replace(/^public\//, '')
        .replace(/^assets\/sounds\//, '')
    : null;

/**
 * 新格式與舊資料合成一份：id 或檔名重複時留先出現的，所以新格式要排在舊資料前面。
 * 頁面不因為一筆壞資料倒站，缺欄位的交給 check-soundscape.mjs 擋。
 */
export function mergeSounds(fresh, legacy) {
  const ids = new Set();
  const files = new Set();
  const out = [];
  for (const s of [...fresh, ...legacy]) {
    if (!s || typeof s !== 'object' || !s.id || !s.title) continue;
    const file = soundFileName(s.file);
    if ((!file && !s.embedUrl) || !CATEGORY_IDS.includes(s.category)) continue;
    if (ids.has(s.id) || (file && files.has(file))) continue;
    ids.add(s.id);
    if (file) files.add(file);
    out.push({ ...s, file });
  }
  return out;
}

/** 檔案內容可以是陣列，也可以是 { sounds: [...] }。 */
export const batchItems = (json) =>
  Array.isArray(json) ? json : Array.isArray(json?.sounds) ? json.sounds : [];

/** 錄音時刻（HH:MM）→ 0 到 23 的整點；沒有或格式不對回 null，不推測。 */
export function hourOf(recordedTime) {
  const m = /^([01]\d|2[0-3]):[0-5]\d$/.exec(recordedTime ?? '');
  return m ? Number(m[1]) : null;
}

/** 剪輯說明：'edited' 有動過、'original' 原檔、'unknown' 資料沒寫。 */
export function editState(changes) {
  if (changes === undefined || changes === null) return 'unknown';
  const s = typeof changes === 'string' ? changes : (changes['zh-TW'] ?? '');
  // 「沿用原檔，本次未轉檔」這類說明也算原檔
  if (
    /^\s*$|^沿用原檔|^未改動|^(無|沒有|未(裁切|剪輯|更動|修改)|原檔|none|unmodified|no changes?)[。.]?$/i.test(
      s,
    )
  )
    return 'original';
  return 'edited';
}

/** 96 個 0–100 的峰值 → SVG path（viewBox 0 0 96 40，每格一條置中的直線）。 */
export function wavePath(peaks) {
  const list =
    Array.isArray(peaks) && peaks.length === PEAKS_LENGTH
      ? peaks
      : Array(PEAKS_LENGTH).fill(6);
  return list
    .map((p, i) => {
      const h = Math.max(
        2,
        Math.round((Math.min(100, Math.max(0, p)) / 100) * 38),
      );
      return `M${i}.5 ${20 - h / 2}v${h}`;
    })
    .join('');
}
