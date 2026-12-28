import {
  LANGUAGE_DISPLAY_NAMES,
  ENABLED_LANGUAGE_CODES,
  DEFAULT_LANGUAGE,
} from '../../config/languages.mjs';
import { isEn } from './shared.js';

// ── Next Steps ──
function renderNextSteps(articles, translations) {
  const grid = document.getElementById('nextsteps-grid');

  // Card 1: Lowest health score article
  const sorted = [...articles].sort(
    (a, b) => (a.healthScore || 0) - (b.healthScore || 0),
  );
  const worst = sorted[0];
  const worstUrl = worst ? `/${worst.category}/${worst.slug}/` : '#';

  // Rank only missing translations that are open for contribution.
  let maxMissing = 0;
  let maxMissingLang;
  for (const language of ENABLED_LANGUAGE_CODES) {
    if (language === DEFAULT_LANGUAGE.code) continue;
    const missing = translations?.summary?.[language]?.missingActionable;
    if (Number.isInteger(missing) && missing > maxMissing) {
      maxMissing = missing;
      maxMissingLang = language;
    }
  }

  // Card 3: Oldest unreviewed article
  const unreviewed = articles
    .filter((a) => !a.lastHumanReview && a.date)
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const oldest = unreviewed[0];
  const oldestUrl = oldest ? `/${oldest.category}/${oldest.slug}/` : '#';
  let daysSince = 0;
  if (oldest && oldest.date) {
    daysSince = Math.floor(
      (Date.now() - new Date(oldest.date)) / (1000 * 60 * 60 * 24),
    );
  }

  const contributeUrl =
    'https://github.com/frank890417/taiwan-md/blob/main/CONTRIBUTING.md';

  grid.innerHTML =
    '<div class="nextstep-card">' +
    '<div class="nextstep-emoji">🔧</div>' +
    '<div class="nextstep-action">' +
    (isEn ? 'Improve' : '改善') +
    '</div>' +
    (worst
      ? '<div class="nextstep-detail"><a href="' +
        worstUrl +
        '">' +
        worst.title +
        '</a></div>' +
        '<div class="nextstep-meta">' +
        (isEn ? 'Health score: ' : '健康分數：') +
        '<strong>' +
        (worst.healthScore || 0) +
        '</strong></div>'
      : '<div class="nextstep-detail">' +
        (isEn ? 'All articles healthy!' : '所有文章都很健康！') +
        '</div>') +
    '<a href="' +
    contributeUrl +
    '" class="nextstep-link" target="_blank" rel="noopener">' +
    (isEn ? 'Contribute →' : '貢獻 →') +
    '</a>' +
    '</div>' +
    (maxMissingLang
      ? '<div class="nextstep-card">' +
        '<div class="nextstep-emoji">🌐</div>' +
        '<div class="nextstep-action">' +
        (isEn ? 'Translate' : '翻譯') +
        '</div><div class="nextstep-detail">' +
        LANGUAGE_DISPLAY_NAMES[maxMissingLang] +
        '</div><div class="nextstep-meta">' +
        maxMissing +
        (isEn
          ? maxMissing === 1
            ? ' article available to translate'
            : ' articles available to translate'
          : ' 篇文章可翻譯') +
        '</div><a href="#translation" class="nextstep-link">' +
        (isEn ? 'See translation coverage →' : '查看翻譯覆蓋 →') +
        '</a></div>'
      : '') +
    '<div class="nextstep-card">' +
    '<div class="nextstep-emoji">📝</div>' +
    '<div class="nextstep-action">' +
    (isEn ? 'Review' : '審閱') +
    '</div>' +
    (oldest
      ? '<div class="nextstep-detail"><a href="' +
        oldestUrl +
        '">' +
        oldest.title +
        '</a></div>' +
        '<div class="nextstep-meta">' +
        daysSince +
        (isEn ? ' days since creation' : ' 天前建立') +
        '</div>'
      : '<div class="nextstep-detail">' +
        (isEn ? 'All articles reviewed!' : '所有文章已審閱！') +
        '</div>') +
    '<a href="' +
    contributeUrl +
    '" class="nextstep-link" target="_blank" rel="noopener">' +
    (isEn ? 'Contribute →' : '貢獻 →') +
    '</a>' +
    '</div>';
}

export { renderNextSteps };
