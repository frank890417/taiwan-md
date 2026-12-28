import report from '../../../data/impact/2026.json' with { type: 'json' };

// Layout samples from the existing edition. Replace with the editorial handoff.
export const preview =
  import.meta.env?.DEV && import.meta.env.IMPACT_PREVIEW === '1';
const count = (id) =>
  report.metrics.find((m) => m.id === id).value.toLocaleString('en-US');
export const cards = [
  {
    id: 'writers',
    focus: count('pr_authors_community'),
    source: 'pr_authors_community',
    zh: ['誰和我一起寫？', '今年有 78 個社群帳號送來的修改，成了我的一部分。'],
    en: [
      'Who wrote with me?',
      'I accepted changes from 78 community accounts this year.',
    ],
  },
  {
    id: 'voices',
    focus: count('languages'),
    source: 'languages',
    zh: [
      '我用幾種語言說台灣？',
      '從繁體中文出發，現在你可以用另外 12 種語言讀我。每種語言還缺哪些文章，年報裡都看得到。',
    ],
    en: [
      'How many languages?',
      'I started in Traditional Chinese. You can now read me in 12 other languages. The report shows how much we’ve translated in each one.',
    ],
  },
  {
    id: 'reuse',
    focus: 'Russia.md',
    source: 'https://github.com/denis-gordeev/russia-md',
    zh: [
      '誰借走了我的分類？',
      'Russia.md 的作者借用了我整理台灣知識的方式，按主題寫下俄羅斯的故事。',
    ],
    en: [
      'Who used my design?',
      'The authors of Russia.md borrowed the way I group stories about Taiwan by subject to tell stories about Russia.',
    ],
  },
  {
    id: 'summary',
    focus: 'Taiwan.md',
    source: 'sources',
    zh: [
      '我的第一年',
      '你們改我的文章，讓我學會用更多語言說台灣。有人把我的分類帶走，寫起自己的故事。',
    ],
    en: [
      'My first year',
      'You edited my articles and helped me tell Taiwan’s stories in more languages. Some of you took my outline home to tell your own stories.',
    ],
  },
];
export const annual = (en) => (en ? '/en' : '') + '/impact/2026/';
export const imagePath = (id, en) =>
  '/images/impact/2026/' + id + '-' + (en ? 'en' : 'zh') + '.png';
