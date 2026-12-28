import review from '../../../data/impact/review-2026.json' with { type: 'json' };

// The bilingual year-in-review copy is the editorial handoff in
// data/impact/review-2026.json (checked by scripts/tools/impact-review-copy-check.py).
// The page only renders it. Set `preview` to false to take the cards and the
// share pages off the site without reverting anything else.
export const preview = true;

const annualUrl = 'https://taiwan.md/impact/2026/';
export function check({ cards, timeline }) {
  const problems = [];
  const ids = cards.map((c) => c.id);
  if (new Set(ids).size !== ids.length) problems.push('duplicate card id');
  if (cards.at(-1)?.kind !== 'summary')
    problems.push('last card must be summary');
  for (const card of cards) {
    if (!/^[a-z0-9-]+$/.test(card.id)) problems.push('bad id ' + card.id);
    if (!card.sources?.length) problems.push(card.id + ': sources');
    for (const s of card.sources ?? [])
      if (!s.url?.startsWith('https://')) problems.push(card.id + ': ' + s.url);
    for (const lang of ['zh', 'en']) {
      if (!card.focus?.[lang]?.trim())
        problems.push(card.id + '.focus.' + lang);
      for (const key of ['kicker', 'title', 'body', 'share'])
        if (!card[lang]?.[key]?.trim())
          problems.push(card.id + '.' + lang + '.' + key);
      for (const s of card.sources ?? [])
        if (!s[lang]?.trim()) problems.push(card.id + ' source label ' + lang);
    }
  }
  for (const item of timeline)
    if (
      !item.date ||
      !item.zh?.trim() ||
      !item.en?.trim() ||
      !item.url?.startsWith('https://')
    )
      problems.push('timeline ' + item.date);
  return problems;
}
const problems = check(review);
if (problems.length)
  throw new Error('data/impact/review-2026.json: ' + problems.join('; '));

export const cards = review.cards;
export const timeline = review.timeline;
export const annual = (en) => (en ? '/en' : '') + '/impact/2026/';
export const imagePath = (id, en) =>
  '/images/impact/2026/' + id + '-' + (en ? 'en' : 'zh') + '.png';

// Sources pointing at the annual report become in-page links to the first
// metric the card uses, in the reader's language.
export function sourceHref(card, source, en) {
  if (source.url !== annualUrl) return source.url;
  return (
    annual(en) + (card.metrics?.length ? '#' + card.metrics[0] : '#sources')
  );
}

// Background tones: three alternate, the closing card has its own.
export const palette = [
  { bg: '#064d45', fg: '#f8f5e8' },
  { bg: '#f5dfad', fg: '#442921' },
  { bg: '#19395c', fg: '#f8f5e8' },
  { bg: '#9b382c', fg: '#f8f5e8' },
];
export const tone = (card, i) => (card.kind === 'summary' ? 3 : i % 3);
