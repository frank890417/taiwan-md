// 部署前把 dist/api 的大 JSON 去掉縮排，並在任何檔案接近單檔上限時出聲。
// Cloudflare Workers 靜態資產單檔上限 25 MiB，超過整次部署會失敗。
// 2026-12-25 實測 /api/articles.json 20.1 MiB。只改 dist/ 的複本，資料內容不變，
// repo 裡追蹤的 public/api/*.json 不動。
import fs from 'node:fs';
import path from 'node:path';

const MiB = 1024 * 1024;
const dist = process.argv[2] ?? 'dist';

for (const name of ['articles.json']) {
  const file = path.join(dist, 'api', name);
  if (!fs.existsSync(file)) continue;
  const before = fs.statSync(file).size;
  fs.writeFileSync(
    file,
    JSON.stringify(JSON.parse(fs.readFileSync(file, 'utf8'))),
  );
  const after = fs.statSync(file).size;
  console.log(
    `[compact-dist-json] api/${name} ${(before / MiB).toFixed(1)} → ${(after / MiB).toFixed(1)} MiB`,
  );
  if (after > 22 * MiB) {
    console.log(
      `::warning::api/${name} 已 ${(after / MiB).toFixed(1)} MiB，單檔上限 25 MiB，需要分檔`,
    );
  }
}
