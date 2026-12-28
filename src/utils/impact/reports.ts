import { cards, preview } from './review.mjs';
import firstReport from '../../../data/impact/2026.json';

// The annual export stays immutable. Editorial context and snapshot times
// belong to the edition, so a refresh of the live dashboard cannot change it.
const editions = [
  {
    data: firstReport,
    updated: '2026-12-28',
    snapshot: '2026-12-28 06:05',
    posts: '2026-12-28 06:42',
    queryStart: '2025-12-28',
    example: {
      title: 'Russia.md',
      url: 'https://github.com/denis-gordeev/russia-md',
      'zh-TW':
        '整理俄羅斯資料的 Russia.md 在專案說明裡寫道，他們沿用 Taiwan.md 按主題分類的方式，重新編寫俄羅斯的內容。這讓我們看見分類方法如何跨國流傳。讀者從中學到什麼，還沒有調查。',
      en: 'Russia.md credits Taiwan.md for the way it organizes knowledge by subject. Its authors kept the structure and wrote new material about Russia. We can trace the reuse of the design. We do not yet know what readers learned from it.',
    },
  },
].sort((a, b) => b.data.year - a.data.year);

export type Edition = (typeof editions)[number];
export function paths() {
  return [
    {
      params: { year: undefined },
      props: { edition: editions[0], archive: true },
    },
    ...(preview
      ? cards.map(({ id }) => ({
          params: { year: '2026/' + id },
          props: {
            edition: editions.find((e) => e.data.year === 2026)!,
            archive: false,
            cardId: id,
          },
        }))
      : []),
    ...editions.map((edition) => ({
      params: { year: String(edition.data.year) },
      props: { edition, archive: false },
    })),
  ];
}
export { editions };

export function metricsFor(
  { data, snapshot, posts }: Edition,
  lang: 'zh-TW' | 'en',
) {
  const repo = 'https://github.com/frank890417/taiwan-md';
  const { cutoffCommit, snapshotCommit, prSnapshot } = data.recompute;
  const api = repo + '/blob/' + snapshotCommit + '/public/api/';
  const sources = {
    git: ['Git', repo + '/tree/' + cutoffCommit],
    pr: ['GitHub PR', repo + '/blob/main/' + prSnapshot],
    people: ['GitHub + all-contributors', api + 'contributors.json'],
    github: ['GitHub', api + 'dashboard-vitals.json'],
    social: ['Taiwan.md', api + 'dashboard-spores.json'],
    ga: ['GA4', api + 'dashboard-analytics-history.json'],
    search: ['Search Console', api + 'dashboard-analytics-history.json'],
  };
  const en = lang === 'en';
  const info: Record<string, [keyof typeof sources, string, string?]> = {
    articles_zh: [
      'git',
      'Chinese originals in the category folders, including About pages.',
    ],
    languages: [
      'git',
      'Languages with at least one page, including Traditional Chinese.',
    ],
    translated_pages: [
      'git',
      'Each language version counts separately, including older translations.',
    ],
    commits: [
      'git',
      'All commits reachable from the cutoff revision, including merges.',
    ],
    prs_merged: ['pr', 'Opened during the period and merged by the cutoff.'],
    prs_merged_community: [
      'pr',
      'Merged submissions excluding the founder and accounts ending in bot.',
    ],
    pr_authors_community: [
      'pr',
      'Distinct accounts behind those community submissions.',
    ],
    contributors: [
      'people',
      'Distinct non-bot accounts including contributors outside the commit history.',
      snapshot,
    ],
    github_stars: ['github', 'Cumulative stars at the snapshot.', snapshot],
    github_forks: [
      'github',
      'Repository copies. A fork alone does not demonstrate use.',
      snapshot,
    ],
    ga_users: [
      'ga',
      'Active users deduplicated across the query window. Devices can be counted separately.',
    ],
    ga_pageviews: [
      'ga',
      'Page views after filtering suspected automated traffic. Repeat views count.',
    ],
    search_clicks: ['search', 'Daily clicks from Google web search, summed.'],
    search_impressions: [
      'search',
      'Appearances in Google web search results. Visibility does not imply a visit.',
    ],
    semiont_commits: [
      'git',
      'Non-merge commits with 🧬 at the start of the title.',
    ],
    semiont_memory: [
      'git',
      'Dated work records in the top-level memory directory.',
    ],
    semiont_diary: [
      'git',
      'Dated diary entries in Chinese, excluding translations.',
    ],
    spores: [
      'social',
      'Recorded social posts across platforms. Reach is incomplete.',
      posts,
    ],
  };
  return Object.fromEntries(
    data.metrics.map((m) => {
      if (
        m.status !== '核定' ||
        !Number.isSafeInteger(m.value) ||
        m.value < 0 ||
        !info[m.id]
      )
        throw Error('Check annual metric ' + m.id);
      const [key, definition, time] = info[m.id];
      const [source, url] = sources[key];
      const stock = [
        'articles_zh',
        'languages',
        'translated_pages',
        'contributors',
        'github_stars',
        'github_forks',
      ].includes(m.id);
      const date = stock
        ? (en ? 'As of ' : '截至 ') + (time ?? m.period.end)
        : m.period.start + ' – ' + m.period.end;
      return [
        m.id,
        {
          ...m,
          source,
          url,
          date,
          definition: en ? definition : m.definition,
          name: m.label[lang],
          unit: en ? '' : m.unit,
        },
      ];
    }),
  );
}
