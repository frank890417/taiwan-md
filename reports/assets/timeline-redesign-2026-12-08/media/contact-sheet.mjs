#!/usr/bin/env node
/**
 * contact-sheet.mjs：把候選封面圖排成一張張樣張，給人逐張看圖用。
 *
 * 讀 candidates-<n>.json（找圖子代理的產出），向 Commons API 要 500px 的標準縮圖，
 * 慢慢下載（每張之間停幾秒，被限流就等），然後每 12 張排成一張 1440 寬的樣張。
 * 每格：左邊是原比例的圖，右下角是它被裁成方形小縮圖時的樣子，底下是編號、文章、授權、尺寸。
 *
 * 用法（在 repo 根目錄跑，import 得到 sharp）：
 *   node reports/assets/timeline-redesign-2026-12-08/media/contact-sheet.mjs \
 *     --in reports/assets/timeline-redesign-2026-12-08/media/candidates-1.json \
 *     --out /tmp/sheets/batch-1
 *
 * 只是看圖用的工具，縮圖存在 --out 指定的資料夾，不進 repo。
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const UA = 'Taiwan.md cover-ingest/1.0 (https://taiwan.md)';
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, arr) => {
    if (a.startsWith('--')) acc.push([a.slice(2), arr[i + 1]]);
    return acc;
  }, []),
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exists = (p) =>
  access(p).then(
    () => true,
    () => false,
  );

const batch = JSON.parse(await readFile(args.in, 'utf-8'));
const outDir = args.out;
await mkdir(outDir, { recursive: true });

// 攤平成一張候選清單
const cells = [];
batch.forEach((item, ai) => {
  (item.candidates || []).forEach((c, ci) => {
    cells.push({
      key: `${ai + 1}.${ci + 1}`,
      article: item.article.replace(/^knowledge\//, '').replace(/\.md$/, ''),
      ...c,
    });
  });
});

async function api(titles) {
  const q = new URLSearchParams({
    action: 'query',
    format: 'json',
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    iiurlwidth: '500',
    titles: titles.map((t) => `File:${t}`).join('|'),
  });
  for (let attempt = 0; attempt < 5; attempt++) {
    const r = await fetch(`https://commons.wikimedia.org/w/api.php?${q}`, {
      headers: { 'User-Agent': UA },
    });
    if (r.status === 429) {
      await sleep(60000);
      continue;
    }
    return r.json();
  }
  throw new Error('Commons API 一直回 429');
}

// 查縮圖網址與 API 實際回的授權、尺寸
const info = new Map();
for (let i = 0; i < cells.length; i += 30) {
  const chunk = cells.slice(i, i + 30);
  const j = await api(chunk.map((c) => c.file));
  const norm = new Map(
    (j.query?.normalized || []).map((n) => [
      n.to,
      n.from.replace(/^File:/, ''),
    ]),
  );
  for (const p of Object.values(j.query?.pages || {})) {
    const ii = p.imageinfo?.[0];
    const title = p.title.replace(/^File:/, '');
    const rec = ii
      ? {
          thumb: ii.thumburl,
          w: ii.width,
          h: ii.height,
          lic: ii.extmetadata?.LicenseShortName?.value || '?',
        }
      : { missing: true };
    info.set(title, rec);
    if (norm.has(p.title)) info.set(norm.get(p.title), rec);
  }
  await sleep(1500);
}

const CELL_W = 360;
const IMG_H = 240;
const CELL_H = 310;
const COLS = 4;
const PER = 12;
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const rendered = [];
for (const c of cells) {
  const rec = info.get(c.file) || info.get(c.file.replace(/_/g, ' '));
  let img = null;
  let line2 = '';
  if (!rec || rec.missing) {
    line2 = 'Commons 查無此檔';
  } else {
    const ar = (rec.w / rec.h).toFixed(2);
    const okLic =
      /^(CC BY(-SA)? \d\.\d( [a-z]{2})?|CC0( 1\.0)?|Public domain|OGDL-Taiwan-1\.0)$/i.test(
        rec.lic,
      );
    const flags = [
      okLic ? '' : '授權不收',
      rec.w < 800 ? '太小' : '',
      rec.w / rec.h < 0.75 || rec.w / rec.h > 2.5 ? '比例不合' : '',
    ]
      .filter(Boolean)
      .join(' ');
    line2 = `${rec.lic} · ${rec.w}×${rec.h} · ${ar}${flags ? ' ⛔ ' + flags : ''}`;
    const file = join(outDir, `${c.key.replace('.', '-')}.jpg`);
    if (!(await exists(file))) {
      for (let attempt = 0; attempt < 5; attempt++) {
        const r = await fetch(rec.thumb, {
          headers: { 'User-Agent': UA, Accept: 'image/*' },
        });
        if (r.status === 429) {
          await sleep(45000 * (attempt + 1));
          continue;
        }
        if (r.ok) await writeFile(file, Buffer.from(await r.arrayBuffer()));
        break;
      }
      await sleep(2500);
    }
    if (await exists(file)) img = file;
  }
  rendered.push({ c, img, line2 });
  process.stdout.write('.');
}
console.log('');

for (let s = 0; s * PER < rendered.length; s++) {
  const part = rendered.slice(s * PER, s * PER + PER);
  const rows = Math.ceil(part.length / COLS);
  const comps = [];
  for (let i = 0; i < part.length; i++) {
    const { c, img, line2 } = part[i];
    const x = (i % COLS) * CELL_W;
    const y = Math.floor(i / COLS) * CELL_H;
    if (img) {
      const main = await sharp(img)
        .resize(CELL_W - 12, IMG_H, { fit: 'inside' })
        .toBuffer();
      comps.push({ input: main, left: x + 6, top: y + 6 });
      const sq = await sharp(img)
        .resize(84, 84, { fit: 'cover', position: sharp.strategy.attention })
        .extend({ top: 2, bottom: 2, left: 2, right: 2, background: '#ffffff' })
        .toBuffer();
      comps.push({ input: sq, left: x + CELL_W - 96, top: y + IMG_H - 86 });
    }
    const label = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL_W}" height="62">
        <text x="6" y="16" font-family="Helvetica, 'PingFang TC', sans-serif" font-size="13" font-weight="700" fill="#111">${esc(c.key)}  ${esc(c.article.slice(0, 26))}</text>
        <text x="6" y="33" font-family="Helvetica, 'PingFang TC', sans-serif" font-size="11" fill="#333">${esc(line2.slice(0, 58))}</text>
        <text x="6" y="49" font-family="Helvetica, 'PingFang TC', sans-serif" font-size="10" fill="#666">${esc((c.file || '').slice(0, 62))}</text>
      </svg>`,
    );
    comps.push({ input: label, left: x, top: y + IMG_H + 8 });
  }
  const sheet = join(outDir, `sheet-${String(s + 1).padStart(2, '0')}.jpg`);
  await sharp({
    create: {
      width: CELL_W * COLS,
      height: CELL_H * rows,
      channels: 3,
      background: '#f4f4f2',
    },
  })
    .composite(comps)
    .jpeg({ quality: 82 })
    .toFile(sheet);
  console.log('樣張', sheet);
}
console.log(`候選 ${cells.length} 張`);
