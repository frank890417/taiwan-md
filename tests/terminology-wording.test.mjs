/**
 * terminology-wording.test.mjs — /terminology/{id} 「算不算中國用語」四層說法契約
 *（跑：node --experimental-strip-types --test tests/terminology-wording.test.mjs）
 *
 * 守的是 OBSERVER-QUEUE #76（2026-10-10 哲宇拍板 C）：零佐證的條目不准再對讀者講
 * 「是，X 是中國大陸的常見說法」。E / F 與有佐證的條目維持原句，一個字不動。
 *
 * 跟 article-heading-id.test.mjs 同一個理由：測試載入正式站在用的那支函式
 * （src/utils/terminology-wording.ts），不自己重抄一份規則來驗。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  TERM_PLACEHOLDERS,
  scrubTermField,
  scrubTermNotes,
  scrubTermNoteBlocks,
  hasTermEtymology,
  hasTermEvidence,
  termWordingBucket,
  termWording,
  termSourceLabel,
  termSourceLink,
  termInlineHtml,
} from '../src/utils/terminology-wording.ts';

const empty = {
  origin: '',
  taiwanPath: '',
  chinaPath: '',
  forkPoint: '',
  forkCause: '',
  usageExample: '',
  usageNote: '',
};

const WIDE_CLAIM = '是中國大陸的常見說法';
const WIDE_LEAD = '是中國大陸的用法';

test('placeholder 填充字視同空值，其餘 trim', () => {
  for (const ph of TERM_PLACEHOLDERS) assert.equal(scrubTermField(ph), '');
  assert.equal(scrubTermField('  台灣用法 '), '');
  assert.equal(scrubTermField(' 真的有字 '), '真的有字');
  assert.equal(scrubTermField(undefined), '');
  assert.equal(scrubTermField(null), '');
});

test('佐證定義：詞源任一欄位，或 usage 範疇', () => {
  assert.equal(hasTermEtymology(empty), false);
  assert.equal(hasTermEvidence(empty), false);
  assert.equal(hasTermEvidence({ ...empty, origin: 'kernel 譯法分流' }), true);
  assert.equal(hasTermEvidence({ ...empty, forkCause: '1949' }), true);
  // usage 範疇算佐證，但不算詞源（showFork 仍吃詞源那把尺）
  const usageOnly = { ...empty, usageNote: '只有動詞用法是中國網路用語' };
  assert.equal(hasTermEtymology(usageOnly), false);
  assert.equal(hasTermEvidence(usageOnly), true);
  assert.equal(
    hasTermEvidence({ ...empty, usageExample: '這支影片很好看' }),
    true,
  );
  // placeholder 已被 scrub 成空字串，不會變成佐證
  assert.equal(
    hasTermEvidence({ ...empty, origin: scrubTermField('中國用法') }),
    false,
  );
});

test('分桶：E / F 不看佐證，其餘看佐證', () => {
  assert.equal(termWordingBucket('E', false), 'diverging');
  assert.equal(termWordingBucket('E', true), 'diverging');
  assert.equal(termWordingBucket('F', false), 'same-word');
  assert.equal(termWordingBucket('B', true), 'evidenced');
  assert.equal(termWordingBucket('B', false), 'unverified');
  assert.equal(termWordingBucket('', false), 'unverified');
  assert.equal(termWordingBucket('C', true), 'evidenced');
});

const base = {
  china: '視頻',
  taiwanPrimary: '影片',
  taiwanAlts: '',
  forkKey: 'B',
};

test('有佐證：維持 2026-06-22 以來的直述句，一字不動', () => {
  const w = termWording({ ...base, evidenced: true });
  assert.equal(w.bucket, 'evidenced');
  assert.equal(w.lead, '「視頻」是中國大陸的用法，在台灣通常說「影片」。');
  assert.equal(
    w.faqAnswer,
    '是，「視頻」是中國大陸的常見說法，台灣慣用「影片」。',
  );
  assert.equal(w.seoLead, '中國說「視頻」，台灣說「影片」。');
  assert.equal(w.heroSubtitle, '在台灣，「視頻」要說「影片」。');
});

test('零佐證：四句都降級，不再出現最寬那句', () => {
  const w = termWording({
    ...base,
    china: '視頻監視',
    taiwanPrimary: '影像監視',
    evidenced: false,
  });
  assert.equal(w.bucket, 'unverified');
  for (const s of [w.lead, w.faqAnswer, w.seoLead, w.heroSubtitle]) {
    assert.ok(!s.includes(WIDE_CLAIM), `不該出現「${WIDE_CLAIM}」：${s}`);
    assert.ok(!s.includes(WIDE_LEAD), `不該出現「${WIDE_LEAD}」：${s}`);
    assert.ok(!s.startsWith('是，'), `不該用「是，」開頭：${s}`);
  }
  // 只說「有人回報」＋「還沒查證」，而且兩個詞都還在句子裡讓讀者對得上
  assert.ok(w.lead.includes('有人回報') && w.lead.includes('還沒查證'));
  assert.ok(w.faqAnswer.startsWith('還不確定'));
  assert.ok(
    w.faqAnswer.includes('「視頻監視」') &&
      w.faqAnswer.includes('「影像監視」'),
  );
  assert.ok(w.seoLead.includes('待查證'));
  assert.ok(w.heroSubtitle.includes('還沒查證'));
});

test('E 正在分歧 / F 同詞不同語感：原句不動，佐證與否無關', () => {
  for (const evidenced of [true, false]) {
    const e = termWording({
      ...base,
      china: '估計',
      taiwanPrimary: '大概',
      forkKey: 'E',
      evidenced,
    });
    assert.equal(e.bucket, 'diverging');
    assert.equal(
      e.lead,
      '「估計」是台灣與中國正在分歧的詞，雙方大致都聽得懂；台灣這邊多半說「大概」。',
    );
    assert.equal(
      e.faqAnswer,
      '「估計」台灣與中國都在用、正在分歧，台灣這邊習慣說「大概」。',
    );
    const f = termWording({
      ...base,
      china: '消息',
      taiwanPrimary: '訊息',
      forkKey: 'F',
      evidenced,
    });
    assert.equal(f.bucket, 'same-word');
    assert.equal(
      f.lead,
      '「消息」台灣與中國都在用，但語感與常用度不太一樣；台灣這邊比較常說「訊息」。',
    );
    assert.equal(
      f.faqAnswer,
      '「消息」台灣與中國都用，但語感不同；台灣這邊比較常說「訊息」。',
    );
    assert.equal(
      f.heroSubtitle,
      '「消息」台灣與中國都用，台灣比較常說「訊息」。',
    );
    assert.equal(f.seoLead, '「消息」台灣與中國都用，台灣比較常說「訊息」。');
    assert.ok(!f.heroSubtitle.includes('要說'), 'F 類頁首不寫「要說」（#156）');
  }
});

test('display.taiwan 的其他說法以「也說」接在 lead 後面（四桶都一樣）', () => {
  for (const [forkKey, evidenced] of [
    ['B', true],
    ['B', false],
    ['E', true],
    ['F', true],
  ]) {
    const w = termWording({ ...base, taiwanAlts: '影音', forkKey, evidenced });
    assert.ok(w.lead.includes('（也說影音）'), `${w.bucket}: ${w.lead}`);
    assert.ok(!w.faqAnswer.includes('也說'), 'FAQ 只講主要說法');
  }
});

// ── 搜尋結果頁 title / description（2026-11-04 evolve）──────────────────────
// 查詢是「X 意思」「X 注音」；origin 裡挑得到定義句的條目改成先答字義，
// 挑不到的維持「台灣怎麼說」原句型、一字不動。字義句只能是 origin 原文。
import {
  termGloss,
  termSeo,
  TERM_DESC_MAX,
  TERM_GLOSS_MAX,
} from '../src/utils/terminology-wording.ts';

const g = (over) =>
  termGloss({
    origin: '',
    china: '吃瓜',
    taiwanTerms: ['看八卦', '看戲'],
    forkKey: 'E',
    category: 'daily',
    ...over,
  });

test('字義：從 origin 第一句切出來，沒提到詞就把詞接在前面', () => {
  const a = g({
    origin:
      '源自「吃瓜群眾」，比喻旁觀看熱鬧的人（像嗑瓜子看戲）。中國網路高頻用語。台灣說「看八卦」「看戲」。',
  });
  assert.equal(
    a.gloss,
    '「吃瓜」：源自「吃瓜群眾」，比喻旁觀看熱鬧的人（像嗑瓜子看戲）。',
  );
  assert.equal(a.zhuyin, '');
  // 動詞起頭直接接，不加冒號
  assert.equal(
    g({ china: '腦洞大開', origin: '表示想法或創意非常大膽、奇特。' }).gloss,
    '「腦洞大開」表示想法或創意非常大膽、奇特。',
  );
  // 句子已經提到詞，不重複接
  assert.equal(
    g({
      china: '三觀',
      origin: '中國「三觀」指世界觀、人生觀、價值觀的合稱，台灣不使用此說法。',
    }).gloss,
    '中國「三觀」指世界觀、人生觀、價值觀的合稱。',
  );
  // YAML 折行留下的 CJK 間空白要拿掉
  assert.equal(
    g({ china: '線程', origin: '作業系統中可獨立排程執行的\n最小單位' }).gloss,
    '「線程」：作業系統中可獨立排程執行的最小單位。',
  );
});

test('字義：台灣對照、詞源比較、F 型、譯名類、過長都挑不到', () => {
  const none = { gloss: '', zhuyin: '' };
  // 以台灣說法開頭＝在解釋台灣那個詞
  assert.deepEqual(
    g({
      china: '煤氣',
      taiwanTerms: ['瓦斯'],
      origin: '「瓦斯」是日語「ガス」（gasu）的漢字寫法。',
    }),
    none,
  );
  // 句首就是台灣
  assert.deepEqual(
    g({
      china: '教程',
      origin: '台灣說「教學」（影片/文章），中國說「教程」。',
    }),
    none,
  );
  // 沒有定義標記、又在講翻譯
  assert.deepEqual(g({ china: '字節', origin: 'byte 的意譯。' }), none);
  // 沒有定義標記、在講命名差異
  assert.deepEqual(g({ china: 'U盤', origin: '各地命名方式完全不同。' }), none);
  // F 同詞不同語感：問「是什麼意思」答非所問
  assert.deepEqual(
    g({ china: '水平', forkKey: 'F', origin: '兩個詞都指程度與標準。' }),
    none,
  );
  // 譯名類
  assert.deepEqual(
    g({ china: '乍得', category: 'proper-noun', origin: '是 Chad 的音譯。' }),
    none,
  );
  // 沒有 origin（單位、零佐證 import）
  assert.deepEqual(g({ china: '厘米', origin: '' }), none);
  // 過長
  assert.deepEqual(
    g({ origin: '指' + '很長'.repeat(TERM_GLOSS_MAX) + '。' }),
    none,
  );
});

test('字義：origin 帶注音的那一句另外交出來', () => {
  const z = g({
    china: '咋的',
    taiwanTerms: ['怎麼樣', '不管怎樣'],
    origin:
      '是中國方言，用來表示「怎麼樣」「如何」的意思。注音可作「ㄓㄚˋ」或「ㄗㄚˊ」。',
  });
  assert.equal(
    z.gloss,
    '「咋的」是中國方言，用來表示「怎麼樣」「如何」的意思。',
  );
  assert.equal(z.zhuyin, '注音可作「ㄓㄚˋ」或「ㄗㄚˊ」。');
});

test('termSeo：沒有字義＝原句型一字不動', () => {
  const w = termWording({
    ...base,
    china: '厘米',
    taiwanPrimary: '公分',
    evidenced: false,
  });
  const s = termSeo({
    china: '厘米',
    taiwanPrimary: '公分',
    gloss: { gloss: '', zhuyin: '' },
    seoLead: w.seoLead,
    forkBlurb: '',
  });
  assert.equal(s.kind, 'lookup');
  assert.equal(s.title, '「厘米」台灣怎麼說？台灣用語是「公分」');
  assert.equal(
    s.description,
    '有人回報中國說「厘米」、台灣說「公分」，來源待查證。查「厘米」算不算中國用語、台灣用語怎麼說 — Taiwan.md 用語保存計畫。',
  );
});

test('termSeo：有字義＝標題先問意思、描述第一句是字義，不超過 160 字', () => {
  const w = termWording({
    ...base,
    china: '吃瓜',
    taiwanPrimary: '看八卦',
    forkKey: 'E',
    evidenced: true,
  });
  const gloss = {
    gloss: '「吃瓜」：源自「吃瓜群眾」，比喻旁觀看熱鬧的人（像嗑瓜子看戲）。',
    zhuyin: '',
  };
  const s = termSeo({
    china: '吃瓜',
    taiwanPrimary: '看八卦',
    gloss,
    seoLead: w.seoLead,
    forkBlurb: '還在分歧中的詞，兩邊講法都聽得懂，但各有偏好。',
  });
  assert.equal(s.kind, 'meaning');
  assert.equal(s.title, '「吃瓜」是什麼意思？台灣說「看八卦」');
  assert.ok(s.description.startsWith(gloss.gloss));
  assert.ok(s.description.includes('台灣說「看八卦」'));
  assert.ok(s.description.length <= TERM_DESC_MAX);
  // 塞不下的尾巴就不放，但字義與台灣說法一定在
  const long = {
    gloss: '「吃瓜」：' + '比喻旁觀'.repeat(18) + '。',
    zhuyin: '',
  };
  const t = termSeo({
    china: '吃瓜',
    taiwanPrimary: '看八卦',
    gloss: long,
    seoLead: w.seoLead,
    forkBlurb: '還在分歧中的詞，兩邊講法都聽得懂，但各有偏好。',
  });
  assert.ok(t.description.length <= TERM_DESC_MAX);
  assert.ok(
    t.description.startsWith(long.gloss) &&
      t.description.includes('台灣說「看八卦」'),
  );
  // 注音版標題；台灣說法的括號註記不進標題
  const z = termSeo({
    china: '咋的',
    taiwanPrimary: '怎麼樣（口語）',
    gloss: { gloss: '「咋的」是中國方言。', zhuyin: '注音可作「ㄓㄚˋ」。' },
    seoLead: '中國說「咋的」，台灣說「怎麼樣」。',
    forkBlurb: '',
  });
  assert.equal(z.title, '「咋的」是什麼意思、注音怎麼念？台灣說「怎麼樣」');
  assert.ok(
    z.description.startsWith('「咋的」是中國方言。注音可作「ㄓㄚˋ」。'),
  );
});

test('來源欄：網址後接全形括號說明時，連結只取網址（2026-12-12，三個既有詞條頁的連結壞掉）', () => {
  const r = termSourceLink(
    'https://github.com/frank890417/taiwan-md/issues/1902（讀者以閩南語語源提出的反證）',
  );
  assert.equal(r.href, 'https://github.com/frank890417/taiwan-md/issues/1902');
  assert.equal(r.label.slice(r.href.length), '（讀者以閩南語語源提出的反證）');
  // 半形括號是網址的一部分（維基條目名），不能切
  assert.equal(
    termSourceLink('https://zh.wikipedia.org/zh-tw/彈幕_(網路用語)').href,
    'https://zh.wikipedia.org/zh-tw/彈幕_(網路用語)',
  );
  // 空白後的說明也不進網址
  assert.equal(
    termSourceLink('  https://example.com/a?b=1 某報導 ').href,
    'https://example.com/a?b=1',
  );
  // 純文字引用不是連結
  assert.equal(
    termSourceLink('ThunderKO C2T / 《大陸用語檢索手冊》1997'),
    null,
  );
  assert.equal(termSourceLink('google-sheets-crowdsource'), null);
});

test('termSeo：F 類（台灣與中國都用）標題不寫成「台灣用語是」（OBSERVER-QUEUE #156 A）', () => {
  const w = termWording({
    ...base,
    china: '關注',
    taiwanPrimary: '追蹤',
    forkKey: 'F',
    evidenced: true,
  });
  const lookup = termSeo({
    china: '關注',
    taiwanPrimary: '追蹤',
    gloss: { gloss: '', zhuyin: '' },
    seoLead: w.seoLead,
    forkBlurb: '',
    bucket: w.bucket,
  });
  assert.equal(
    lookup.title,
    '「關注」台灣怎麼說？台灣與中國都用，台灣比較常說「追蹤」',
  );
  assert.ok(
    lookup.description.startsWith(
      '「關注」台灣與中國都用，台灣比較常說「追蹤」。',
    ),
  );
  const meaning = termSeo({
    china: '關注',
    taiwanPrimary: '追蹤',
    gloss: { gloss: '「關注」：留意、重視。', zhuyin: '' },
    seoLead: w.seoLead,
    forkBlurb: '',
    bucket: w.bucket,
  });
  assert.equal(meaning.title, '「關注」是什麼意思？台灣比較常說「追蹤」');
  for (const s of [
    lookup.title,
    lookup.description,
    meaning.title,
    meaning.description,
  ])
    assert.ok(!s.includes('要說'), s);
});

test('用語備註：單獨的 CC0 署名不是說明', () => {
  for (const label of [
    '來源：',
    'Source:',
    '出典：',
    'ソース：',
    '출처:',
    'Fuente:',
    'Origen:',
    'Source :',
    'Quelle:',
    'Nguồn:',
    'Sumber:',
    'Fonte:',
    'स्रोत:',
    'Источник:',
    'المصدر:',
  ]) {
    assert.equal(scrubTermNotes(label + ' caris-events/invade (CC0)'), '');
  }
  assert.equal(scrubTermNotes(undefined), '');
});

test('用語備註：獨立署名後的用例在索引與已攤平的詞條頁都要保留', () => {
  const note = '例句裡的「檢舉」與「舉報」。';
  for (const separator of ['\n', '\r\n', ' ']) {
    assert.equal(
      scrubTermNotes('來源：caris-events/invade (CC0)' + separator + note),
      note,
    );
  }
  assert.equal(
    scrubTermNotes('原條目（invade, CC0）對照「難受」係誤譯。'),
    '原條目（invade, CC0）對照「難受」係誤譯。',
  );
  assert.equal(scrubTermNotes('They invade a space.'), 'They invade a space.');
  assert.equal(scrubTermNotes('台灣的用例。'), '台灣的用例。');
});

test('用語備註：末尾署名、非署名用法及其他來源欄', () => {
  assert.equal(
    scrubTermNotes('說明文字。 原始來源：caris-events/invade (CC0)。'),
    '說明文字。',
  );
  assert.equal(
    scrubTermNotes('Source: caris-events/invade (CC0) A usage example.'),
    'A usage example.',
  );
  assert.equal(scrubTermNotes('來源：其他資料庫'), '');
  assert.equal(scrubTermNotes('來源不同的兩個詞。'), '來源不同的兩個詞。');
  assert.equal(scrubTermNotes('CC0 是授權標記。'), 'CC0 是授權標記。');
});

test('用語備註：混合說明不留下分隔符，內部詞條引用只顯示詞名', () => {
  const mixed = 'Source : caris-events/invade (CC0) ; Complété en août.';
  assert.equal(scrubTermNotes(mixed), 'Complété en août.');
  assert.equal(
    scrubTermNotes(
      '同族還有 [挺](挺.yaml)。 原始來源：caris-events/invade (CC0)。',
    ),
    '同族還有 挺。',
  );
  assert.equal(
    scrubTermNotes('[文章](https://example.org)'),
    '[文章](https://example.org)',
  );
});

test('用語備註：署名後直接接中文標點也保留說明', () => {
  for (const sep of ['，', '。', '；']) {
    assert.equal(
      scrubTermNotes(
        '來源：caris-events/invade (CC0)' +
          sep +
          '「繃不住」強調強忍之後控制失敗。',
      ),
      '「繃不住」強調強忍之後控制失敗。',
    );
  }
});

test('termSourceLabel：網域加解碼後的路徑，解不開照原樣', () => {
  assert.deepEqual(
    termSourceLabel('https://zh.wiktionary.org/wiki/%E5%B0%8F%E5%BF%83'),
    { host: 'zh.wiktionary.org', path: '/wiki/小心' },
  );
  assert.deepEqual(termSourceLabel('https://www.example.tw/'), {
    host: 'example.tw',
    path: '',
  });
  assert.equal(termSourceLabel('https://a.tw/%E7%AA').path, '/%E7%AA');
});

test('termInlineHtml：先跳脫再換行內記號，只認 http(s) 連結', () => {
  assert.equal(
    termInlineHtml('見（[issue #1](https://a.tw/1)），**到館**看 `x`'),
    '見（<a href="https://a.tw/1" target="_blank" rel="noopener noreferrer">issue #1</a>），<strong>到館</strong>看 <code>x</code>',
  );
  assert.equal(termInlineHtml('<b>&"'), '&lt;b&gt;&amp;&quot;');
  assert.equal(
    termInlineHtml('[x](javascript:alert)'),
    '[x](javascript:alert)',
  );
});

test('notesBlocks：分段後的字跟原本的 notes 一樣，只差空白', async () => {
  const { loadTerminology } = await import('../src/utils/terminology-load.mjs');
  const entries = await loadTerminology('data/terminology');
  const bare = (s) => s.replace(/\s+/g, '');
  for (const e of entries)
    assert.equal(bare(e.notesBlocks.join('')), bare(e.notes), e.id);
  assert.ok(entries.find((e) => e.id === 'speechless').notesBlocks.length > 3);
});

test('詞條補充：清理分段後仍保留用例、段落及網頁連結', () => {
  const credit = '來源：caris-events/invade (CC0)';
  const link = '見[說明](https://example.org)。';
  assert.deepEqual(scrubTermNoteBlocks([credit]), []);
  assert.deepEqual(scrubTermNoteBlocks([credit, '例：[挺](挺.yaml)', link]), [
    '例：挺',
    link,
  ]);
  assert.deepEqual(scrubTermNoteBlocks([credit + '。用例']), ['用例']);
});

test('用語備註：外語的結尾署名與 ؛ । 分隔的開頭署名也要剝掉', () => {
  assert.equal(
    scrubTermNotes(
      'Very tasty, said of food. Original source: caris-events/invade (CC0).',
    ),
    'Very tasty, said of food.',
  );
  assert.equal(
    scrubTermNotes('元の説明です。元のソース：caris-events/invade (CC0)。'),
    '元の説明です。',
  );
  assert.equal(
    scrubTermNotes('شرح. المصدر الأصلي: caris-events/invade (CC0)'),
    'شرح.',
  );
  assert.equal(
    scrubTermNotes('व्याख्या। मूल स्रोत: caris-events/invade (CC0)।'),
    'व्याख्या।',
  );
  assert.equal(
    scrubTermNotes('المصدر: caris-events/invade (CC0)؛ 2026-08 شرح'),
    '2026-08 شرح',
  );
  assert.equal(
    scrubTermNotes('स्रोत: caris-events/invade (CC0)। 2026-11-14 व्याख्या'),
    '2026-11-14 व्याख्या',
  );
});
