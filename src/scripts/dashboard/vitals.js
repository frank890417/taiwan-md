import { animateValue, setText, formatNumber } from './shared.js';

// ── Vital Signs ──
function renderVitals(v) {
  // Hero stats
  const langCount = Object.keys(v.languageCoverage).length;
  setText('hero-stat-articles', formatNumber(v.totalArticles));
  setText('hero-stat-languages', formatNumber(langCount));
  setText(
    'hero-stat-contributors',
    v.contributors ? formatNumber(v.contributors) : '—',
  );

  // Animate hero stats
  animateValue(
    document.getElementById('hero-stat-articles'),
    0,
    v.totalArticles,
    1200,
    '',
    formatNumber,
  );
  setTimeout(
    () =>
      animateValue(
        document.getElementById('hero-stat-languages'),
        0,
        langCount,
        800,
        '',
        formatNumber,
      ),
    200,
  );
  setTimeout(() => {
    if (typeof v.contributors === 'number') {
      animateValue(
        document.getElementById('hero-stat-contributors'),
        0,
        v.contributors,
        800,
        '',
        formatNumber,
      );
    }
  }, 400);

  // Vital cards with staggered animation.
  // 數字一律經 Intl.NumberFormat（千分位、小數點、百分號都照語系）。
  // DNA 卡原本是「13 語言」：單位詞在 ru／ar 等語言要隨數字變格，卡片的
  // 標籤與副標已經寫了「語言覆蓋」，所以這裡只放數字，跟其他四張卡一致。
  const vitalData = [
    { id: 'vital-heartbeat', value: v.articlesLast7Days },
    { id: 'vital-cells', value: v.totalArticles },
    {
      // 人工審閱：humanReviewedPercent＝有人審閱過的文章 ÷ 全部文章 × 100
      id: 'vital-immunity',
      value: parseFloat(v.humanReviewedPercent),
      format: (n, digits) =>
        formatNumber(n / 100, { style: 'percent', ...digits }),
    },
    { id: 'vital-dna', value: langCount },
    {
      id: 'vital-revision',
      value: parseFloat(v.avgRevision),
      format: (n, digits) => '×' + formatNumber(n, digits),
    },
  ];

  vitalData.forEach((d, i) => {
    const el = document.getElementById(d.id);
    if (!el) return;
    if (typeof d.value !== 'number' || isNaN(d.value)) {
      el.textContent = '—';
      return;
    }
    const isFloat = String(d.value).includes('.');
    // 小數位數跟著目標值固定，動畫途中寬度不跳
    const digits = isFloat
      ? { minimumFractionDigits: 1, maximumFractionDigits: 1 }
      : { maximumFractionDigits: 0 };
    const format = d.format || ((n, fd) => formatNumber(n, fd));
    setTimeout(() => {
      const startTime = performance.now();
      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / 800, 1);
        const eased = 1 - (1 - progress) * (1 - progress);
        const current = d.value * eased;
        el.textContent = format(
          isFloat ? Number(current.toFixed(1)) : Math.round(current),
          digits,
        );
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    }, i * 100);
  });
}

export { renderVitals };
