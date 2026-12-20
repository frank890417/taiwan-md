// shared.js — dashboard-client.js 2026-07-24 modular split：module-level shared
// state + utils used by 2+ sections。
//
// 2026-12-19 dashboard 0-B1：字串改走 t()（讀模板輸出的 #dashboard-i18n），
// 數字與相對時間改用 Intl。isEn 匯出暫留，其餘十幾支 section 腳本還在用，
// 下一輪搬完再拿掉。

const lang = document.documentElement.getAttribute('lang') || 'zh-TW';

const isEn = lang === 'en';

// ── Strings ──
// dashboard.template.astro 只輸出 src/i18n/dashboard.ts dashboardClientKeys
// 這一小組鍵、當前語系的值（建置時已做「當前語系 → en」回退；兩邊都沒有的鍵
// 不輸出）。這裡補最後一層：鍵不在表裡就回鍵名，每個鍵只 console.warn 一次。
// 要新增前端字串：dashboard.ts 13 語系補鍵 → 加進 dashboardClientKeys →
// 這裡 t('key', { n: 3 })；值裡的 {n} 這類佔位會被 vars 取代。
let _strings = null;
const _warned = new Set();
function readStrings() {
  if (_strings) return _strings;
  try {
    const el = document.getElementById('dashboard-i18n');
    _strings = el ? JSON.parse(el.textContent || '{}') : {};
  } catch (e) {
    console.warn('[dashboard-i18n] could not parse #dashboard-i18n', e);
    _strings = {};
  }
  return _strings;
}
function t(key, vars) {
  let s = readStrings()[key];
  if (typeof s !== 'string' || s === '') {
    if (!_warned.has(key)) {
      _warned.add(key);
      console.warn(`[dashboard-i18n] missing string "${key}" for ${lang}`);
    }
    s = key;
  }
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : m,
  );
}

// ── Numbers ──
// 一律拉丁數字（numberingSystem: 'latn'）：ar／hi 的 TRANSLATION 指南都定
// 用 0-9，不用東阿拉伯數字或天城體數字；about/strings.ts 同一做法。
function formatNumber(n, options) {
  try {
    return new Intl.NumberFormat(lang, {
      numberingSystem: 'latn',
      ...options,
    }).format(n);
  } catch {
    return String(n);
  }
}

const CATEGORY_IDS = [
  'about',
  'art',
  'culture',
  'economy',
  'food',
  'geography',
  'history',
  'lifestyle',
  'music',
  'nature',
  'people',
  'politics',
  'society',
  'technology',
];
// 分類名沿用全站的 categoryConfig.*（ui.ts，13 語系齊）。
const categoryLabels = Object.fromEntries(
  CATEGORY_IDS.map((id) => [id, t('categoryConfig.' + id)]),
);

// 文章連結前綴——這是路由，不是字串。dashboard-articles.json 只有中文 slug，
// 各語言譯文的 slug 不一樣、前端算不出來，所以照舊只有 en 加前綴，其他語系
// 連到中文原文。registry／immune／next-steps 也讀這個值，這輪不改語意。
const langPrefix = lang === 'en' ? '/en' : '';

// ── Section timestamp helpers ──
// 每個資料來源的「最後更新時間」顯示在對應 section 標題右邊。
// 資料來源分兩群：(A) prebuild 時生成的 vitals/articles/organism/translations
// 共享同一個 timestamp；(B) analytics（SENSES.md fetch-sense-data.sh 產出）
// 跟 prebuild 不同時間。未來可擴充其他 live 來源。
function relativeTimeText(diffMs) {
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  try {
    const opts = { style: 'short', numberingSystem: 'latn' };
    // 0 才用 'auto'（「現在」「now」「الآن」）。其餘一律 'always'：diffDay 是經過
    // 的小時數換算，不是日曆日，'auto' 會把 -1／-2 天寫成「昨天」「前天」，
    // 跟旁邊的精確時間對不上。
    if (diffMin < 1)
      return new Intl.RelativeTimeFormat(lang, {
        ...opts,
        numeric: 'auto',
      }).format(0, 'second');
    const rtf = new Intl.RelativeTimeFormat(lang, {
      ...opts,
      numeric: 'always',
    });
    if (diffMin < 60) return rtf.format(-diffMin, 'minute');
    if (diffHr < 24) return rtf.format(-diffHr, 'hour');
    return rtf.format(-diffDay, 'day');
  } catch {
    return '';
  }
}
function formatRelativeTime(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return '';
  const relText = relativeTimeText(Date.now() - d.getTime());
  // 精確時間（本地時區）；YYYY-MM-DD HH:mm 不分語系都讀得懂
  const pad = (n) => String(n).padStart(2, '0');
  const abs =
    d.getFullYear() +
    '-' +
    pad(d.getMonth() + 1) +
    '-' +
    pad(d.getDate()) +
    ' ' +
    pad(d.getHours()) +
    ':' +
    pad(d.getMinutes());
  return t('dashboard.timestamp.updated', { time: abs, rel: relText });
}
function renderSectionTimestamps(sourceTimestamps) {
  document.querySelectorAll('.section-timestamp').forEach((el) => {
    const src = el.getAttribute('data-source');
    const iso = sourceTimestamps[src];
    const txt = formatRelativeTime(iso);
    if (txt) {
      el.textContent = txt;
      el.setAttribute('title', iso); // hover 顯示 ISO
    }
  });
}

// ── Number Roll-up Animation ──
// format（選填）：把當下的值轉成顯示字串；不給就照舊輸出原始數字
// （organism.js 沒給，行為不變）。
function animateValue(el, start, end, duration, suffix, format) {
  suffix = suffix || '';
  const startTime = performance.now();
  const isFloat = String(end).includes('.');
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out quad
    const eased = 1 - (1 - progress) * (1 - progress);
    const current = start + (end - start) * eased;
    const shown = isFloat ? Number(current.toFixed(1)) : Math.round(current);
    el.textContent =
      (format ? format(shown) : isFloat ? current.toFixed(1) : shown) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ── Utils ──
function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export {
  lang,
  isEn,
  t,
  formatNumber,
  categoryLabels,
  langPrefix,
  formatRelativeTime,
  renderSectionTimestamps,
  animateValue,
  setText,
  debounce,
};
