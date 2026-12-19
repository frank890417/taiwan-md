#!/usr/bin/env node
// 文章分享圖的入口，也是新舊引擎的切換開關（2026-12-19）。
//
//   OG_ENGINE=satori   （預設）generate-article-og.mjs：satori＋resvg，不需要瀏覽器
//   OG_ENGINE=browser  generate-og-images.mjs：舊版，Chromium 截圖
//
// 兩支畫到同一個路徑（public/og-images/…jpg），網址不變。還原只要把 OG_ENGINE 設回 browser：
//   新版會留一份 manifest.json。切回舊版時看到它，代表現有的圖是新版畫的，就刪掉帳本、
//   請舊版全部重畫（舊版只比修改時間，自己看不出圖是誰畫的）。反過來切到新版時沒有帳本，
//   新版本來就會全部重畫。
//
// OG_SKIP=1：PR 閘門用，這次沒動到分享圖的輸入就不畫（判斷寫在 workflow 裡）。
// 其餘參數原樣傳給引擎。
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST = path.resolve(HERE, '../../public/og-images/manifest.json');

/** 決定要跑哪一支、帶什麼參數。 */
export function plan({ engine, args, hasManifest }) {
  if (engine === 'browser')
    return {
      script: 'generate-og-images.mjs',
      args: hasManifest
        ? [...args.filter((a) => a !== '--force'), '--force']
        : args,
      dropManifest: hasManifest,
    };
  if (!engine || engine === 'satori')
    return { script: 'generate-article-og.mjs', args, dropManifest: false };
  throw new Error(`不認得的 OG_ENGINE：${engine}（只有 satori、browser）`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  if (process.env.OG_SKIP === '1') {
    console.log('⏭️  OG_SKIP=1 — 這次沒動到分享圖的輸入，略過產圖');
    process.exit(0);
  }
  const p = plan({
    engine: process.env.OG_ENGINE,
    args: process.argv.slice(2),
    hasManifest: fs.existsSync(MANIFEST),
  });
  const r = spawnSync(
    process.execPath,
    [path.join(HERE, p.script), ...p.args],
    {
      stdio: 'inherit',
    },
  );
  // 舊版跑成功才丟帳本，中途失敗下次還會再全部重畫
  if (p.dropManifest && r.status === 0) fs.rmSync(MANIFEST, { force: true });
  // 新版結束碼 1＝有幾張缺字沒畫（已列出，頁面退回預設圖），不擋建置；2＝真的壞了
  const soft = p.script === 'generate-article-og.mjs' && r.status === 1;
  process.exit(soft ? 0 : (r.status ?? 1));
}
