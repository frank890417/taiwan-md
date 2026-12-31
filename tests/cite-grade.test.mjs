// 來源等級共用元件（src/components/cite-grade/）：色票兩份要一致、色盲也分得開、符號格數不靠顏色。
// 規範在 /brand/#sources（brand.template.astro）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  CITE_GRADES,
  CITE_GRADE_BARS,
  CITE_GRADE_COLORS,
  citeGradeHtml,
} from '../src/components/cite-grade/cite-grade.ts';

const css = readFileSync(
  new URL('../src/components/cite-grade/cite-grade.css', import.meta.url),
  'utf8',
);
const block = (sel) => {
  const i = css.indexOf(`${sel} {`);
  return css.slice(i, css.indexOf('}', i));
};

test('cite-grade.css 的色值跟 CITE_GRADE_COLORS 一致', () => {
  for (const [mode, sel] of [
    ['light', ':root'],
    ['dark', ":root[data-theme='dark']"],
  ]) {
    const b = block(sel);
    for (const [k, hex] of Object.entries(CITE_GRADE_COLORS[mode]))
      assert.match(b, new RegExp(`--cg-${k}: ${hex};`), `${mode} ${k}`);
  }
});

// WCAG 相對亮度
const lin = (c) => {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => {
  const [r, g, b] = rgb(h).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test('高、中、低三色亮度依序拉開（色盲靠明暗也分得出來）', () => {
  for (const [mode, bg] of [
    ['light', '#ffffff'],
    ['dark', '#0f1b1f'],
  ]) {
    const c = CITE_GRADE_COLORS[mode];
    const d = ['h', 'm', 'l'].map((g) => contrast(c[g], bg));
    assert.ok(d[0] > d[1] && d[1] > d[2], `${mode} 對底對比要高>中>低：${d}`);
    // 相鄰兩級彼此的對比至少 1.6（亮度差，不看色相）
    assert.ok(contrast(c.h, c.m) >= 1.6, `${mode} 高/中 ${contrast(c.h, c.m)}`);
    assert.ok(contrast(c.m, c.l) >= 1.6, `${mode} 中/低 ${contrast(c.m, c.l)}`);
  }
});

// 符號要自己看得出格數：亮起的格子對底、對空格都要拉得開。2026-12-31 正式站實測舊的「低」
// 對底只有 2.2／2.8、對空格 1.7，一格實心看起來跟三格空灰一樣，符號等於沒傳出去。
// 底色取兩個模式裡最接近等級色的那一種（淺色的米白頁底、深色的卡片底）。
test('每一級亮起的格子對底至少 3:1（WCAG 非文字對比），對空格至少 2:1', () => {
  for (const [mode, bgs] of [
    ['light', ['#ffffff', '#f7f5f0']],
    ['dark', ['#0f1b1f', '#152429']],
  ]) {
    const c = CITE_GRADE_COLORS[mode];
    for (const g of ['h', 'm', 'l', 'u']) {
      for (const bg of bgs)
        assert.ok(
          contrast(c[g], bg) >= 3,
          `${mode} ${g} 對 ${bg} ${contrast(c[g], bg).toFixed(2)}`,
        );
      assert.ok(
        contrast(c[g], c.track) >= 2,
        `${mode} ${g} 對空格 ${contrast(c[g], c.track).toFixed(2)}`,
      );
    }
  }
});

test('每一級的符號格數不同，未分級三格都是空框', () => {
  assert.deepEqual(
    CITE_GRADES.map((g) => CITE_GRADE_BARS[g]),
    [3, 2, 1, 0],
  );
  for (const g of CITE_GRADES) {
    const h = citeGradeHtml(g, 'X');
    assert.equal((h.match(/class="cg-on"/g) || []).length, CITE_GRADE_BARS[g]);
    assert.match(h, /aria-hidden="true"/);
    assert.match(h, /<span class="cg-label">X<\/span>/, '一定帶文字');
  }
});

test('文字標籤與說明會跳脫 HTML', () => {
  const h = citeGradeHtml('h', '<b>', { title: '"x' });
  assert.match(h, /<span class="cg-label">&lt;b&gt;<\/span>/);
  assert.match(h, /title="&quot;x"/);
});

test('文章狀態小標：外框沿用等級小標，進化中用未分級的虛線框，不帶三格符號', async () => {
  const { citeStatusHtml } =
    await import('../src/components/cite-grade/cite-grade.ts');
  const inc = citeStatusHtml('incubating', '進化中 · 待查證');
  assert.equal(
    inc,
    '<span class="cg cg-chip cg-status cg-u" data-curation="incubating"><span class="cg-label">進化中 · 待查證</span></span>',
  );
  assert.doesNotMatch(inc, /<svg/);
  assert.doesNotMatch(citeStatusHtml('verified', '深度策展'), /cg-u/);
  assert.match(citeStatusHtml('standard', '<b>'), /&lt;b&gt;/);
});
