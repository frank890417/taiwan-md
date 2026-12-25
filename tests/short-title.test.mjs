// frontmatter shortTitle（#316／#615）：列表與卡片優先用短標題，沒填照舊。
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  cardDigest,
  cardFields,
  normalizeShortTitle,
} from '../src/utils/article-summary-core.mjs';

const md = (fm) => `---\n${fm}\n---\n\n內文\n`;

test('有填就帶出來，頭尾空白去掉，title 不受影響', () => {
  const c = cardFields(
    md("title: '賴清德：從礦工家庭到總統府'\nshortTitle: ' 賴清德 '"),
  );
  assert.equal(c.shortTitle, '賴清德');
  assert.equal(c.title, '賴清德：從礦工家庭到總統府');
});

test('沒填、空字串、非字串、跟 title 相同 → 視為沒填', () => {
  assert.equal(cardFields(md("title: '甲'")).shortTitle, undefined);
  for (const v of [undefined, null, '', '  ', 3, ['甲'], '甲'])
    assert.equal(normalizeShortTitle(v, '甲'), undefined);
});

test('譯文把中文 shortTitle 抄過來 → 不用；譯文自己的短標題可以用', () => {
  assert.equal(
    normalizeShortTitle('賴清德', 'Lai Ching-te: a life'),
    undefined,
  );
  assert.equal(
    normalizeShortTitle('Lai Ching-te', 'Lai Ching-te: a life'),
    'Lai Ching-te',
  );
  assert.equal(normalizeShortTitle('頼清徳', '頼清徳：炭鉱の家から'), '頼清徳');
});

test('沒填的文章，卡片指紋跟加欄位之前一樣（不會害增量建置整批重產）', () => {
  const raw = md("title: '甲'\ndescription: '乙'");
  assert.ok(!cardDigest(raw).includes('shortTitle'));
  assert.notEqual(
    cardDigest(raw),
    cardDigest(md("title: '甲'\nshortTitle: '丙'\ndescription: '乙'")),
  );
});
