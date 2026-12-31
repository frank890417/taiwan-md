/**
 * article-og.test.mjs — 文章分享圖產生器的契約
 *（跑：node --experimental-strip-types --test tests/article-og.test.mjs）
 *
 * 守的是 2026-12-19 哲宇定案（reports/og-image-optimization-2026-12-19.md）：
 *   - 標題拆成主題與副標；有副標就不放摘要；摘要收在句讀，不切半句話。
 *   - 斷行只斷在詞界，標點不會跑到行首。
 *   - 字再長也不會擠到底下的標誌。
 *   - 有封面照就放封面照，不看授權欄（哲宇 2026-12-30）；孢子發文圖才只收允許改作的。
 *   - 指紋只看內容；輸出路徑、語言範圍跟舊版一樣；一個開關就能切回舊版。
 */
import assert from 'node:assert/strict';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import matter from 'gray-matter';

import {
  LEAD,
  OG_LANGS,
  articleOgStrings,
  breakLines,
  clause,
  cleanText,
  coverPhotoPath,
  diaryMeta,
  diaryOgStrings,
  diarySlug,
  fingerprint,
  fitText,
  layout,
  splitTitle,
  stackFor,
  visualLen,
} from '../scripts/core/generate-article-og.mjs';
import { photoAllowed } from '../scripts/tools/lib/card-photo.mjs';
import { plan } from '../scripts/core/generate-og.mjs';
import {
  DEFAULT_OG_VERSION,
  OG_VERSIONS,
} from '../scripts/core/lib/og-versions.mjs';
import { parseVersionArg } from '../scripts/core/lib/versions.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('標題拆成主題與副標：中英文的冒號與破折號都認', () => {
  assert.deepEqual(splitTitle('從張懸到安溥——兩個名字，同一個問題'), [
    '從張懸到安溥',
    '兩個名字，同一個問題',
  ]);
  assert.deepEqual(splitTitle('Ang Lee: Behind Two Oscars'), [
    'Ang Lee',
    'Behind Two Oscars',
  ]);
  assert.deepEqual(splitTitle('李洋'), ['李洋', '']);
});

test('冒號在引號括號裡、或主題太長，就不拆', () => {
  assert.equal(splitTitle('「問：答」的故事')[1], '');
  const long = `${'很'.repeat(30)}：副標`;
  assert.deepEqual(splitTitle(long), [long, '']);
  assert.equal(splitTitle('凌晨 06:00 的事')[1], '');
});

test('有副標就不放摘要；沒有副標才放', () => {
  const a = articleOgStrings({
    lang: 'zh-TW',
    label: '音樂',
    title: '甲：乙',
    description: '丙。',
  });
  assert.equal(a.sub, '乙');
  assert.equal(a.desc, '');
  const b = articleOgStrings({
    lang: 'zh-TW',
    label: '人物',
    title: '李洋',
    description: '丙。',
  });
  assert.equal(b.desc, '丙');
});

test('整句被引號包住的標題不畫那對引號；表情符號與零寬字拿掉', () => {
  const s = articleOgStrings({
    lang: 'ko',
    label: '인물',
    title: "'이안: 두 개의 오스카'",
  });
  assert.deepEqual([s.main, s.sub], ['이안', '두 개의 오스카']);
  assert.equal(cleanText('Taiwan’s「’90」'), "Taiwan's「’90」");
  assert.equal(cleanText('🧬 甲\u200b乙\n丙⚠️'), '甲乙 丙⚠');
});

test('摘要收在句讀，不切半句話', () => {
  const d =
    '三十歲出任首任運動部部長，是史上最年輕的內閣成員；在那之前，他是羽球男雙金牌，與王齊麟組成麟洋配。';
  assert.equal(
    clause(d, 36),
    '三十歲出任首任運動部部長，是史上最年輕的內閣成員',
  );
  assert.ok(visualLen(clause(d, 36)) <= 36);
});

const em = (s) =>
  [...s].reduce((n, c) => n + (c.charCodeAt(0) < 0x1100 ? 0.55 : 1), 0);

test('斷行只斷在詞界，標點不在行首，內容一個字都沒少', () => {
  const s = '煙火、醬油與滿月';
  const l = breakLines(s, 'zh-TW', em, 6, 2);
  assert.deepEqual(l, ['煙火、', '醬油與滿月']);
  const t = '一碗麵線羹，和一個沒有往北走的速食品牌';
  const m = breakLines(t, 'zh-TW', em, 12, 3);
  assert.equal(m.join(''), t);
  for (const x of m) assert.ok(!/^[，。、：」）]/.test(x), x);
  const e = breakLines('Behind Two Oscars, the Son Who Left', 'en', em, 12, 3);
  assert.equal(e.join(' '), 'Behind Two Oscars, the Son Who Left');
});

test('放不進指定行數就回 null，不硬塞', () => {
  assert.equal(breakLines('一二三四五六七八九十', 'zh-TW', em, 3, 2), null);
});

test('字再長也不會擠到標誌：標題加副標不超過可用高度', () => {
  const width = (_k, _l, t) => em(t);
  const long = '這是一個非常長的標題用來測試版面會不會被撐破';
  const combos = Object.values(OG_VERSIONS).flatMap((v) =>
    ['', '/x.jpg']
      .filter((photo) => !(photo && v.photo.textless))
      .map((photo) => [v, photo]),
  );
  for (const [version, photo] of combos)
    for (const lang of OG_LANGS)
      for (const main of ['李洋', 'Ma Ying-jeou', long, long + long])
        for (const sub of ['', '短副標', long + long + long]) {
          const f = fitText(
            { lang, label: '', main, sub, desc: sub ? '' : long },
            photo,
            width,
            version,
          );
          const h =
            f.title.size * LEAD.title * f.title.lines.length +
            (f.body
              ? LEAD.gap + f.body.size * LEAD.body * f.body.lines.length
              : 0);
          assert.ok(
            h <= 630 - 120 - 38 - 44 - 20,
            `${lang} ${photo} ${main} 高 ${h}`,
          );
        }
});

test('短的英文人名排一行，不拆開', () => {
  const f = fitText(
    { lang: 'en', label: '', main: 'Ma Ying-jeou', sub: 'x', desc: '' },
    '/x.jpg',
    (_k, _l, t) => em(t),
  );
  assert.deepEqual(f.title.lines, ['Ma Ying-jeou']);
});

test('孢子發文圖的照片只用授權允許改作的', () => {
  for (const ok of [
    'CC BY-SA 4.0',
    'CC BY 2.0',
    'CC0',
    'Public domain',
    'OGDL-Taiwan-1.0',
    '公有領域 (Public domain)',
  ])
    assert.ok(photoAllowed(ok), ok);
  for (const no of [
    'Fair use editorial commentary',
    '© 天下雜誌（使用授權確認中）',
    'CC BY-ND 4.0',
    'CC BY-NC-ND 2.0',
    'see file page',
    '',
    undefined,
  ])
    assert.ok(!photoAllowed(no), String(no));
});

test('日記：檔名轉網址、標題拿掉日期與代號', () => {
  assert.equal(diarySlug('2026-05-01-γ-late.md'), '2026-05-01-gamma-late');
  assert.equal(diarySlug('README.md'), null);
  const s = diaryOgStrings(
    diaryMeta(
      '# 2026-05-01 γ-late — 騰訊的模型按下沉默鍵\n\n> 這是一段二十個字以上的日記引言，拿來當摘要用。\n',
    ),
  );
  assert.equal(s.main, '騰訊的模型按下沉默鍵');
  assert.equal(s.label, '覺醒日記 ・ 2026-05-01');
  assert.ok(s.desc.startsWith('這是一段'));
});

test('日文用日文字形、韓文用韓文字形，都有後備', () => {
  assert.equal(stackFor('serif', 'ja')[0], 'SerifJP');
  assert.equal(stackFor('serif', 'ko')[0], 'SerifKR');
  assert.equal(stackFor('sans', 'en')[0], 'SansTC');
  assert.ok(stackFor('serif', 'ko').includes('SansTC'));
});

test('版本：每版指紋不同，標題比 v1 小；切版本就全部重畫', () => {
  const s = { main: '國安基金', sub: '乙', desc: '', lang: 'zh-TW' };
  const all = Object.values(OG_VERSIONS);
  assert.equal(new Set(all.map((v) => fingerprint(s, '', v))).size, all.length);
  assert.equal(
    fingerprint(s),
    fingerprint(s, '', OG_VERSIONS[DEFAULT_OG_VERSION]),
  );
  const size = (id, photo) =>
    fitText(s, photo, (_k, _l, t) => em(t), OG_VERSIONS[id]).title.size;
  assert.ok(size('v2', '/x.jpg') <= size('v1', '/x.jpg') * 0.7);
  assert.ok(size('v2', '') <= size('v1', '') * 0.7);
  assert.deepEqual(parseVersionArg(OG_VERSIONS, 'v2', '1,v3'), ['v1', 'v3']);
  assert.throws(() => parseVersionArg(OG_VERSIONS, 'v2', '9'));
});

test('指紋：同一輸入同一指紋；字或封面照一改就變', () => {
  const s = { main: '甲' };
  assert.equal(fingerprint(s, 'a'), fingerprint({ main: '甲' }, 'a'));
  assert.notEqual(fingerprint(s, 'a'), fingerprint(s, 'b'));
  assert.notEqual(fingerprint(s), fingerprint({ main: '乙' }));
});

test('語言範圍跟舊版一樣，還原時不會多一批沒人更新的圖', () => {
  const old = /const LANGUAGES = (\[[^\]]+\])/.exec(
    read('scripts/core/generate-og-images.mjs'),
  )[1];
  assert.deepEqual(OG_LANGS, JSON.parse(old.replaceAll("'", '"')));
});

test('開關：預設新版；切回舊版時看到新版的帳本就全部重畫', () => {
  assert.equal(
    plan({ args: [], hasManifest: true }).script,
    'generate-article-og.mjs',
  );
  const back = plan({ engine: 'browser', args: [], hasManifest: true });
  assert.equal(back.script, 'generate-og-images.mjs');
  assert.deepEqual(back.args, ['--force']);
  assert.ok(back.dropManifest);
  assert.deepEqual(
    plan({ engine: 'browser', args: [], hasManifest: false }).args,
    [],
  );
  assert.throws(() => plan({ engine: 'typo', args: [] }));
});

test('建置走開關，不直接叫某一支引擎', () => {
  const s = JSON.parse(read('package.json')).scripts;
  for (const k of ['prebuild:og', 'og:generate'])
    assert.equal(s[k], 'node scripts/core/generate-og.mjs', k);
});

test('文章分享圖有封面照就用，不看授權欄（哲宇 2026-12-30）', () => {
  const src = read('scripts/core/generate-article-og.mjs');
  assert.ok(!/photoAllowed|OPEN_LICENSE|imageLicense/.test(src));
  const body = src.slice(src.indexOf('async function loadEntries'));
  assert.ok(/coverPhotoPath\(image\)/.test(body));
  assert.ok(/photo: photo\?\.path/.test(body));
});

test('封面照檔案在就用；合理使用、授權確認中、沒寫授權都一樣', () => {
  const root = mkdtempSync(join(tmpdir(), 'article-og-'));
  mkdirSync(join(root, 'public', 'images'), { recursive: true });
  writeFileSync(join(root, 'public', 'images', 'a.jpg'), 'x');
  assert.equal(
    coverPhotoPath('/images/a.jpg', root),
    join(root, 'public', 'images', 'a.jpg'),
  );
  assert.equal(coverPhotoPath('/images/none.jpg', root), '');
  assert.equal(coverPhotoPath(undefined, root), '');
  assert.equal(coverPhotoPath('https://x/a.jpg', root), '');
});

// 全庫掃：有封面照檔案的中文文章，分享圖一律走照片版。有封面卻排成純文字就紅。
const ROOT_URL = new URL('../knowledge/', import.meta.url);
const zhArticles = () => {
  const out = [];
  for (const d of readdirSync(ROOT_URL, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.length <= 2) continue;
    for (const f of readdirSync(new URL(`${d.name}/`, ROOT_URL)))
      if (f.endsWith('.md') && !f.startsWith('_')) out.push(`${d.name}/${f}`);
  }
  return out;
};
const widthOf = (_k, _l, t) => [...t].length;
const A = { tile: 'data:,', wordmark: 'data:,', ratio: 4 };
const photoPanel = OG_VERSIONS[DEFAULT_OG_VERSION].photo.panel[0];

test('有封面照的文章分享圖不會變成純文字版（含合理使用與授權未定）', () => {
  const kinds = { fair: 0, pending: 0, blank: 0, open: 0 };
  let checked = 0;
  for (const f of zhArticles()) {
    const raw = readFileSync(new URL(f, ROOT_URL), 'utf8');
    if (!raw.startsWith('---')) continue;
    let data;
    try {
      ({ data } = matter(raw));
    } catch {
      continue;
    }
    if (typeof data.image !== 'string' || !data.image.startsWith('/')) continue;
    const photo = coverPhotoPath(data.image);
    if (!existsSync(new URL(`../public${data.image}`, import.meta.url)))
      continue;
    const l = String(data.imageLicense ?? '');
    const kind = /fair use|合理使用/i.test(l)
      ? 'fair'
      : /確認中/.test(l)
        ? 'pending'
        : l.trim()
          ? 'open'
          : 'blank';
    kinds[kind]++;
    assert.ok(photo, `${f}：有封面照（${l || '沒寫授權'}）卻沒拿到照片`);
    const strings = articleOgStrings({
      lang: 'zh-TW',
      label: '分類',
      title: typeof data.title === 'string' ? data.title : f,
      description: data.description,
    });
    const tree = layout(strings, photo, A, widthOf);
    assert.equal(
      tree.props.style.width,
      photoPanel,
      `${f}：有封面照（${l || '沒寫授權'}）卻排成純文字版`,
    );
    checked++;
  }
  // 這三類以前會被擋成純文字，現在一定要有樣本被檢查到
  assert.ok(
    kinds.fair > 0 && kinds.pending > 0 && kinds.blank > 0,
    JSON.stringify(kinds),
  );
  assert.ok(checked > 100, String(checked));
});
