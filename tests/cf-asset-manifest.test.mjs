/**
 * cf-asset-manifest.test.mjs — 平行算 Cloudflare 資產指紋的契約
 *（跑：node --test tests/cf-asset-manifest.test.mjs）
 *
 * 這支算錯的後果是：Cloudflare 認不得已經傳過的檔（整站重傳），或把兩個不同的檔
 * 當成同一個。所以標準答案不是自己算的：下面三個指紋是 2026-12-19 用 wrangler
 * 4.175 的 buildAssetManifest 對同樣內容算出來的（同一天另外拿 23,833 個檔的
 * 真實產物整份比對過，零差異）。
 */
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { buildAssetManifest } from '../scripts/ci/lib/cf-asset-manifest.mjs';

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'cf-manifest-'));
  mkdirSync(join(dir, '奇怪 路徑', 'sub'), { recursive: true });
  writeFileSync(join(dir, '奇怪 路徑', 'sub', '無副檔名'), 'x');
  writeFileSync(join(dir, 'empty.txt'), '');
  writeFileSync(join(dir, '.hidden'), 'y');
  writeFileSync(join(dir, '_headers'), '/*\n  X-Test: 1\n');
  writeFileSync(join(dir, '_redirects'), '/a /b 301\n');
  mkdirSync(join(dir, 'sub'));
  writeFileSync(join(dir, 'sub', '_headers'), 'not root');
  return dir;
}

test('指紋與 wrangler 算的一樣（含中文路徑、空白、無副檔名、空檔、隱藏檔）', async () => {
  const dir = fixture();
  try {
    const { manifest } = await buildAssetManifest(dir);
    assert.deepEqual(manifest['/奇怪 路徑/sub/無副檔名'], {
      hash: 'c89c27f28e24f706b72c408fe1d6537a',
      size: 1,
    });
    assert.deepEqual(manifest['/empty.txt'], {
      hash: 'f9bc91770fa5e997cbd47fba833629fc',
      size: 0,
    });
    assert.deepEqual(manifest['/.hidden'], {
      hash: '83a435a409a33e305648b9f1f1dad167',
      size: 1,
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('根目錄的 _headers、_redirects 不算資產，子資料夾裡同名的檔照算', async () => {
  const dir = fixture();
  try {
    const { manifest, files } = await buildAssetManifest(dir);
    assert.equal('/_headers' in manifest, false);
    assert.equal('/_redirects' in manifest, false);
    assert.equal('/sub/_headers' in manifest, true);
    assert.equal(files, 4);
    assert.ok(Object.keys(manifest).every((k) => k.startsWith('/')));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('worker 數不同，結果完全相同', async () => {
  const dir = fixture();
  try {
    for (let i = 0; i < 40; i++)
      writeFileSync(join(dir, `f${i}.html`), `<p>${i}</p>`.repeat(i + 1));
    const one = await buildAssetManifest(dir, { jobs: 1 });
    const many = await buildAssetManifest(dir, { jobs: 5 });
    assert.equal(one.jobs, 1);
    assert.equal(many.jobs, 5);
    assert.deepEqual(many.manifest, one.manifest);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('超過 25 MiB 的檔直接報錯，不默默略過', async () => {
  const dir = fixture();
  try {
    writeFileSync(join(dir, 'big.bin'), Buffer.alloc(25 * 1024 * 1024 + 1));
    await assert.rejects(() => buildAssetManifest(dir), /25 MiB/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('有 .assetsignore 時拒絕（這支沒有實作忽略規則，不能算出跟 wrangler 不同的清單）', async () => {
  const dir = fixture();
  try {
    writeFileSync(join(dir, '.assetsignore'), 'sub\n');
    await assert.rejects(() => buildAssetManifest(dir), /assetsignore/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
