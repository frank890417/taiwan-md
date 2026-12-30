// 延伸館藏（國家文化記憶庫）：授權解析白名單 + SSOT 每筆都完整、圖都在。
// 跑法：node --test tests/tcmb-collection.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseLicense } from '../scripts/tools/tcmb-collection.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('單筆頁授權字串：白名單內的解出代碼、版本、授權連結', () => {
  const pdm = parseLicense('公眾領域標章(PDM)');
  assert.equal(pdm.ok, true);
  assert.equal(pdm.code, 'PDM');
  assert.equal(pdm.version, '1.0');
  assert.match(pdm.url, /publicdomain\/mark\/1\.0/);

  const cc0 = parseLicense('公眾領域貢獻宣告(CC0)');
  assert.equal(cc0.ok, true);
  assert.match(cc0.url, /publicdomain\/zero\/1\.0/);

  const by = parseLicense('創用CC姓名標示 3.0 台灣及其後版本(CC BY 3.0 TW +)');
  assert.equal(by.ok, true);
  assert.equal(by.code, 'CC BY 3.0 TW');
  assert.equal(by.version, '3.0 台灣（及其後版本）');
  assert.equal(by.url, 'https://creativecommons.org/licenses/by/3.0/tw/');

  const bysa = parseLicense(
    '創用CC姓名標示-相同方式分享 4.0 國際(CC BY-SA 4.0)',
  );
  assert.equal(bysa.ok, true);
  assert.equal(bysa.code, 'CC BY-SA 4.0');
  assert.match(bysa.url, /licenses\/by-sa\/4\.0\//);

  const og = parseLicense('政府資料開放授權條款-第1版(OGDL 1.0)');
  assert.equal(og.ok, true);
  assert.equal(og.code, 'OGDL 1.0');
  assert.equal(og.url, 'https://data.gov.tw/license');
});

test('NC、ND 與不認得的授權一律拒收', () => {
  for (const raw of [
    '創用CC姓名標示-非商業性 3.0 台灣(CC BY-NC 3.0 TW)',
    '創用CC姓名標示-禁止改作 3.0 台灣(CC BY-ND 3.0 TW)',
    '創用CC姓名標示-非商業性-相同方式分享 4.0 國際(CC BY-NC-SA 4.0)',
    '僅限瀏覽(ARR)',
  ]) {
    assert.equal(parseLicense(raw).ok, false, raw);
  }
});

test('SSOT 每筆館藏都有授權版本、授權連結、原頁、署名、改動紀錄，圖檔存在本地', () => {
  const ssot = JSON.parse(
    readFileSync(join(ROOT, 'src/data/tcmb/collections.json'), 'utf8'),
  );
  const keys = Object.keys(ssot.articles);
  assert.ok(keys.length > 0);
  for (const key of keys) {
    const { article, items } = ssot.articles[key];
    assert.ok(existsSync(join(ROOT, article)), `${key} 對應的文章不存在`);
    assert.ok(items.length >= 3 && items.length <= 6, `${key} 應收 3–6 件`);
    for (const it of items) {
      const tag = `${key} ${it.id}`;
      assert.ok(it.title && it.note && it.alt, `${tag} 缺題名／說明／alt`);
      assert.ok(it.createDept, `${tag} 缺建檔單位`);
      assert.match(it.tcmbUrl, /^https:\/\/tcmb\.culture\.tw\/zh-tw\/detail\?/);
      const lic = it.imageLicense;
      assert.ok(lic && lic.code && lic.version && lic.url && lic.raw, tag);
      assert.equal(parseLicense(lic.raw).ok, true, `${tag} 授權不在白名單`);
      assert.doesNotMatch(lic.code, /NC|ND/, tag);
      assert.equal(typeof it.modified, 'boolean', `${tag} 缺 modified`);
      if (it.modified) assert.ok(it.modifications.length > 0, tag);
      assert.ok(
        existsSync(join(ROOT, 'public', it.image.src)),
        `${tag} 圖檔不在 public/`,
      );
    }
  }
});
