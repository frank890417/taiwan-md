// cf-asset-manifest.mjs — 用多個執行緒算出 Cloudflare 靜態資產的清單（路徑 → 指紋與大小）。
//
// 指紋的算法跟 wrangler 一模一樣，Cloudflare 才認得「這個檔我已經有了」：
//   blake3( base64(檔案內容) + 副檔名（不含點） ) 的十六進位前 32 碼
// 規則同樣照 wrangler：根目錄的 .assetsignore、_headers、_redirects 不算資產；
// 路徑以 / 開頭、用 / 分隔；單檔上限 25 MiB。
// wrangler 是單一執行緒逐檔算（四萬一千個檔在 CI 上約 40 秒），這裡把檔案分給
// 幾個 worker 同時算。出處：wrangler 4.169 的 buildAssetManifest、Cloudflare
// 文件 workers/static-assets/direct-upload。
import { readdir, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { extname, join, sep } from 'node:path';
import {
  Worker,
  isMainThread,
  parentPort,
  workerData,
} from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

export const MAX_ASSET_SIZE = 25 * 1024 * 1024;
const ROOT_IGNORED = new Set(['.assetsignore', '_headers', '_redirects']);

async function makeHasher() {
  const { createBLAKE3 } = await import('hash-wasm');
  const hasher = await createBLAKE3();
  return (filepath) =>
    hasher
      .init()
      .update(readFileSync(filepath).toString('base64'))
      .update(extname(filepath).substring(1))
      .digest('hex')
      .slice(0, 32);
}

if (!isMainThread && workerData?.cfAssetManifest) {
  const hashFile = await makeHasher();
  parentPort.postMessage(workerData.files.map((f) => hashFile(f)));
}

/**
 * @param {string} dir 資產資料夾（絕對路徑）
 * @param {{ jobs?: number }} [opts]
 * @returns {Promise<{ manifest: Record<string, { hash: string, size: number }>, files: number, bytes: number, jobs: number }>}
 */
export async function buildAssetManifest(dir, opts = {}) {
  if (readFileSyncOrNull(join(dir, '.assetsignore')) !== null) {
    // 有自訂忽略規則時這支沒有實作比對，交回給 wrangler 才不會算出不同的清單
    throw new Error('資產資料夾有 .assetsignore，這支不支援');
  }
  const entries = [];
  let bytes = 0;
  for (const rel of await readdir(dir, { recursive: true })) {
    if (ROOT_IGNORED.has(rel)) continue;
    const abs = join(dir, rel);
    const st = await stat(abs);
    if (!st.isFile()) continue;
    if (st.size > MAX_ASSET_SIZE) {
      throw new Error(`資產超過 25 MiB：${rel}（${st.size} bytes）`);
    }
    entries.push({ key: '/' + rel.split(sep).join('/'), abs, size: st.size });
    bytes += st.size;
  }
  const jobs = Math.max(
    1,
    Math.min(
      opts.jobs ?? Math.min(availableParallelism(), 8),
      entries.length || 1,
    ),
  );
  // 大檔先分，各 worker 拿到的位元組數才會接近
  const order = entries
    .map((_, i) => i)
    .sort((a, b) => entries[b].size - entries[a].size);
  const shares = Array.from({ length: jobs }, () => []);
  const load = new Array(jobs).fill(0);
  for (const i of order) {
    let w = 0;
    for (let k = 1; k < jobs; k++) if (load[k] < load[w]) w = k;
    shares[w].push(i);
    load[w] += entries[i].size + 4096;
  }
  const self = fileURLToPath(import.meta.url);
  const results = await Promise.all(
    shares.map(
      (idx) =>
        new Promise((resolve, reject) => {
          const worker = new Worker(self, {
            workerData: {
              cfAssetManifest: true,
              files: idx.map((i) => entries[i].abs),
            },
          });
          worker.once('message', resolve);
          worker.once('error', reject);
          worker.once('exit', (code) => {
            if (code !== 0) reject(new Error(`指紋 worker 結束碼 ${code}`));
          });
        }),
    ),
  );
  const manifest = {};
  shares.forEach((idx, w) =>
    idx.forEach((i, n) => {
      manifest[entries[i].key] = { hash: results[w][n], size: entries[i].size };
    }),
  );
  return { manifest, files: entries.length, bytes, jobs };
}

function readFileSyncOrNull(p) {
  try {
    return readFileSync(p);
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}
