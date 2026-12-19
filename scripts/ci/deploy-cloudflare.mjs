#!/usr/bin/env node
// deploy-cloudflare.mjs — 把建好的 ./dist 部署到 Cloudflare Workers 靜態資產。
//
// 這支腳本裡沒有任何帳號資訊。全部從環境變數來（本機放在 repo 外面的設定檔，
// CI 放在 GitHub Actions 的 secrets），所以 fork 的人填自己的就能用：
//
//   TWMD_CF_WORKER_NAME      必填。Worker 的名字。沒設就直接跳過、結束碼 0。
//   CLOUDFLARE_ACCOUNT_ID    wrangler 自己會讀。
//   CLOUDFLARE_API_TOKEN     CI 上要設；本機用 `wrangler login` 的登入就不用。
//   TWMD_CF_CUSTOM_DOMAIN    選填。設了就把這個網域掛到 Worker（正式站用）。
//                            沒設就只開 workers.dev 的網址（測試用）。
//   TWMD_CF_NOINDEX=1        選填。整站加上「不給搜尋引擎收錄」的標頭。
//                            測試用的複本一定要開，不然會被當成重複內容。
//
// 用法：node scripts/ci/deploy-cloudflare.mjs [distDir]
//       node scripts/ci/deploy-cloudflare.mjs --warm   （只預抓 wrangler）
//
// Cloudflare 只會上傳內容有變的檔（它拿每個檔的雜湊比對），所以改幾篇文章的
// 部署只傳幾百個檔。wrangler 設定檔是每次在暫存目錄現產的，不留在 repo。
// 背景：reports/cloudflare-migration-plan-2026-11-28.md

import { spawn, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const WRANGLER_VERSION = '4.169.0';
const name = process.env.TWMD_CF_WORKER_NAME;
if (!name) {
  console.log(
    '[deploy-cloudflare] 沒有設 TWMD_CF_WORKER_NAME，跳過 Cloudflare 部署。',
  );
  process.exit(0);
}
if (process.env.CI && !process.env.CLOUDFLARE_API_TOKEN) {
  console.log(
    '[deploy-cloudflare] CI 上沒有 CLOUDFLARE_API_TOKEN，跳過 Cloudflare 部署。',
  );
  process.exit(0);
}
// --warm：只把 wrangler 抓進 npx 的快取就結束。deploy.yml 在建置開始前丟到背景跑，
// 之後真的部署時就不用再等下載（2026-12-19 量到每次約 15 秒）。失敗也不擋任何事：
// 部署那一步還是會自己再抓一次。
if (process.argv.includes('--warm')) {
  const t = Date.now();
  const r = spawnSync(
    'npx',
    ['-y', `wrangler@${WRANGLER_VERSION}`, '--version'],
    {
      stdio: 'ignore',
    },
  );
  console.log(
    `[deploy-cloudflare] 預抓 wrangler ${((Date.now() - t) / 1000).toFixed(1)} 秒（結束碼 ${r.status}）`,
  );
  process.exit(0);
}
const dist = resolve(process.argv[2] ?? 'dist');
if (!existsSync(join(dist, 'index.html'))) {
  console.error(`[deploy-cloudflare] ⛔ ${dist} 裡沒有 index.html，先建置。`);
  process.exit(1);
}

// 測試複本：在標頭規則最前面加一條 noindex
const headersPath = join(dist, '_headers');
const baseHeaders = existsSync(headersPath)
  ? readFileSync(headersPath, 'utf8')
  : '';
const NOINDEX_MARK = '# [deploy-cloudflare] noindex';
if (
  process.env.TWMD_CF_NOINDEX === '1' &&
  !baseHeaders.includes(NOINDEX_MARK)
) {
  writeFileSync(
    headersPath,
    `${NOINDEX_MARK}（測試複本，不給搜尋引擎收錄）\n/*\n  X-Robots-Tag: noindex, nofollow\n\n${baseHeaders}`,
  );
}

const customDomain = process.env.TWMD_CF_CUSTOM_DOMAIN;
const config = {
  name,
  compatibility_date: '2026-11-01',
  workers_dev: !customDomain,
  preview_urls: false,
  ...(customDomain
    ? { routes: [{ pattern: customDomain, custom_domain: true }] }
    : {}),
  assets: {
    directory: dist,
    // /foo 轉到 /foo/，跟 GitHub Pages 一樣
    html_handling: 'auto-trailing-slash',
    // 找不到的網址回最近的 404.html、狀態碼 404
    not_found_handling: '404-page',
  },
};
// ── 直接上傳（2026-12-19）─────────────────────────────────────────────
// TWMD_CF_UPLOADER=direct 時不經 wrangler，用 lib/cf-assets-direct.mjs 部署：
// 指紋用多個執行緒算、上傳同時開多條連線。做的事跟 wrangler 一樣，只有比較快
// （同一天在預覽 Worker 上兩種方式各部署一次，19 個網址的狀態碼、標頭、轉址、
// 404 行為逐一比對相同）。
// 任何一步沒成功，或部署後正式網域沒有回 200，就照舊交給下面的 wrangler 再部署
// 一次——wrangler 也會重新套用網域設定。要完全停用：拿掉 TWMD_CF_UPLOADER。
if (
  process.env.TWMD_CF_UPLOADER === 'direct' &&
  process.env.CLOUDFLARE_API_TOKEN &&
  process.env.CLOUDFLARE_ACCOUNT_ID
) {
  const td = Date.now();
  const at = () => `+${((Date.now() - td) / 1000).toFixed(1)}s`;
  try {
    const { deployDirect } = await import('./lib/cf-assets-direct.mjs');
    const r = await deployDirect({
      dist,
      name,
      accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
      token: process.env.CLOUDFLARE_API_TOKEN,
      apiBase: process.env.TWMD_CF_API_BASE,
      assetConfig: {
        html_handling: config.assets.html_handling,
        not_found_handling: config.assets.not_found_handling,
      },
      compatibilityDate: config.compatibility_date,
      concurrency: Number(process.env.TWMD_CF_UPLOAD_CONCURRENCY) || 6,
      log: (msg) => console.log(`${at()} ${msg}`),
    });
    if (process.env.RUNNER_TEMP) {
      writeFileSync(
        join(process.env.RUNNER_TEMP, 'cf-asset-manifest.json'),
        JSON.stringify(r.manifest),
      );
    }
    if (customDomain && !process.env.TWMD_CF_API_BASE) {
      let status = 0;
      for (let i = 0; i < 5 && status !== 200; i++) {
        if (i) await new Promise((res) => setTimeout(res, 2000));
        status = await fetch(`https://${customDomain}/`, {
          redirect: 'follow',
          signal: AbortSignal.timeout(10_000),
        })
          .then((res) => res.status)
          .catch(() => 0);
      }
      if (status !== 200) throw new Error(`部署後正式網域回 ${status}`);
      console.log(`${at()} 正式網域回 200`);
    }
    console.log(
      `[deploy-cloudflare] 完成，${((Date.now() - td) / 1000).toFixed(1)} 秒（直接上傳，傳了 ${r.uploaded} 個檔）`,
    );
    process.exit(0);
  } catch (e) {
    console.log(
      `${at()} ⚠️ 直接上傳沒成功（${e.message}），改用 wrangler 重新部署`,
    );
  }
}

const tmp = mkdtempSync(join(tmpdir(), 'twmd-cf-'));
const configPath = join(tmp, 'wrangler.json');
writeFileSync(configPath, JSON.stringify(config, null, 2));

const t0 = Date.now();
// 先單獨叫一次 --version：npx 沒有這個版本時會在這裡下載，下載花多久就量得出來，
// 後面 deploy 的「開始輸出」剩下的就是純啟動時間。已經抓過的話這一步約一秒。
const warm = spawnSync(
  'npx',
  ['-y', `wrangler@${WRANGLER_VERSION}`, '--version'],
  {
    stdio: ['ignore', 'pipe', 'pipe'],
    encoding: 'utf8',
    cwd: tmp,
  },
);
console.log(
  `+${((Date.now() - t0) / 1000).toFixed(1)}s npx 備妥 wrangler（結束碼 ${warm.status}）`,
);
const elapsed = () => `+${((Date.now() - t0) / 1000).toFixed(1)}s`;
// 只印摘要：逐檔清單太長，而且輸出裡的網址帶有帳號的子網域。
// 每行前面標「從啟動算起第幾秒」，才看得出時間花在哪一段（2026-12-19：
// 上傳 179 個檔只要 12 秒，整步卻要 77 秒，其餘是哪幾段一直沒有量過）：
//   wrangler 第一行輸出  ＝ npx 抓工具＋啟動
//   Found／No updated    ＝ 掃 dist 全部檔案算雜湊、跟 Cloudflare 對清單
//   Success              ＝ 上傳有變的檔
//   Uploaded <worker>    ＝ 建立新版本
//   Version ID           ＝ 生效
const KEEP =
  /Found|Success|No updated|Uploaded|Deployed|ERROR|error|✘|Version ID/;
const redact = (l) => l.replace(/https?:\/\/\S+/g, '<網址略>');
let out = '';
let sawFirstLine = false;
const onLine = (line) => {
  if (!line.trim()) return;
  if (!sawFirstLine) {
    sawFirstLine = true;
    console.log(`${elapsed()} wrangler 開始輸出（之前是 npx 抓工具與啟動）`);
  }
  if (KEEP.test(line) && !/Uploaded \d+ of \d+/.test(line)) {
    console.log(`${elapsed()} ${redact(line)}`);
  }
};
const r = await new Promise((done) => {
  const child = spawn(
    'npx',
    ['-y', `wrangler@${WRANGLER_VERSION}`, 'deploy', '--config', configPath],
    { stdio: ['ignore', 'pipe', 'pipe'], cwd: tmp },
  );
  let pending = '';
  const feed = (chunk) => {
    const text = chunk.toString('utf8');
    out += text;
    pending += text;
    const lines = pending.split('\n');
    pending = lines.pop() ?? '';
    lines.forEach(onLine);
  };
  child.stdout.on('data', feed);
  child.stderr.on('data', feed);
  child.on('error', (err) => {
    out += `\n${err.message}`;
    done({ status: 1 });
  });
  child.on('close', (status) => {
    onLine(pending);
    done({ status });
  });
});
rmSync(tmp, { recursive: true, force: true });
const secs = ((Date.now() - t0) / 1000).toFixed(1);
if (r.status !== 0) {
  console.error(`[deploy-cloudflare] ⛔ 部署失敗（${secs} 秒）`);
  console.error(
    out
      .split('\n')
      .slice(-30)
      .join('\n')
      .replace(/https?:\/\/\S+/g, '<網址略>'),
  );
  process.exit(r.status ?? 1);
}
console.log(`[deploy-cloudflare] 完成，${secs} 秒`);

// ── 影子對賬（2026-12-19）──────────────────────────────────────────────
// 自己的上傳程式要取代 wrangler 之前，先證明它算出來的清單跟 wrangler 一樣：
// 部署完成後，用自己平行算的指紋向 Cloudflare 開一次上傳工作階段。剛剛 wrangler
// 才把同一份 dist 傳完，所以回覆應該是「0 個檔要傳」；只要有一個檔要傳，就代表
// 指紋、路徑或忽略規則有地方跟 wrangler 不同。開工作階段不會改動線上版本
// （要再帶完成憑證建立版本才會生效，這裡不做）。
// 這段在網站已經上線之後才跑，失敗、逾時都不影響部署結果。TWMD_CF_SHADOW=0 可關。
if (
  process.env.TWMD_CF_SHADOW !== '0' &&
  process.env.CLOUDFLARE_API_TOKEN &&
  process.env.CLOUDFLARE_ACCOUNT_ID
) {
  const giveUp = setTimeout(() => {
    console.log('[cf-shadow] 逾時 90 秒，放棄（不影響部署）');
    process.exit(0);
  }, 90_000);
  try {
    const { buildAssetManifest } = await import('./lib/cf-asset-manifest.mjs');
    const t1 = Date.now();
    const m = await buildAssetManifest(dist);
    const hashSecs = ((Date.now() - t1) / 1000).toFixed(1);
    console.log(
      `[cf-shadow] 平行算指紋 ${hashSecs} 秒（${m.files} 檔、${(m.bytes / 2 ** 30).toFixed(2)} GB、${m.jobs} 個 worker）`,
    );
    if (process.env.RUNNER_TEMP) {
      writeFileSync(
        join(process.env.RUNNER_TEMP, 'cf-asset-manifest.json'),
        JSON.stringify(m.manifest),
      );
    }
    const t2 = Date.now();
    const res = await fetch(
      `${process.env.TWMD_CF_API_BASE ?? 'https://api.cloudflare.com/client/v4'}/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/workers/scripts/${name}/assets-upload-session`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ manifest: m.manifest }),
      },
    );
    const body = await res.json().catch(() => null);
    const apiSecs = ((Date.now() - t2) / 1000).toFixed(1);
    if (!res.ok || !body?.success) {
      const codes = (body?.errors ?? []).map((e) => e.code).join(',');
      console.log(
        `[cf-shadow] 開工作階段失敗：HTTP ${res.status}，錯誤碼 ${codes || '無'}（${apiSecs} 秒）`,
      );
    } else {
      const buckets = body.result?.buckets ?? [];
      const need = buckets.reduce((n, b) => n + b.length, 0);
      console.log(
        `[cf-shadow] 對清單 ${apiSecs} 秒：Cloudflare 說還要傳 ${need} 個檔（${buckets.length} 批）。${need === 0 ? '✅ 與 wrangler 的清單一致' : '⚠️ 與 wrangler 的清單不一致'}`,
      );
      if (need > 0) {
        const byHash = new Map(
          Object.entries(m.manifest).map(([k, v]) => [v.hash, k]),
        );
        buckets
          .flat()
          .slice(0, 10)
          .forEach((h) => console.log(`[cf-shadow]   要傳：${byHash.get(h)}`));
      }
    }
  } catch (e) {
    console.log(`[cf-shadow] 沒跑完：${e.message}（不影響部署）`);
  }
  clearTimeout(giveUp);
}
