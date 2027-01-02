import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dictionary, extraExceptions } from './dictionary.mjs';
import { storeArtwork } from './store-artwork.mjs';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const { total, rules, hints } = await dictionary();
if (!rules.length) throw Error('詞庫沒有偵測規則');
const phrases = rules
  .filter(
    (r) =>
      r.replace &&
      r.exceptions.length === (extraExceptions[r.from]?.length ?? 0),
  )
  .map((r) => ['tw' + r.from, r.to]);
await mkdir('packages', { recursive: true });
await writeFile(
  'packages/phrases.tsv',
  phrases.map((pair) => pair.join('\t') + '\n').join(''),
);
execFileSync(
  'python3',
  [
    '-c',
    `
import sys,json,plistlib
pairs=json.load(sys.stdin)
with open('packages/Text Substitutions.plist','wb') as f:
    plistlib.dump([dict(shortcut=s,phrase=p) for s,p in pairs],f)
`,
  ],
  { input: JSON.stringify(phrases) },
);
const listing = JSON.parse(await readFile('store/listing.json', 'utf8'));
const icons = await storeArtwork();
const manifest = {
  manifest_version: 3,
  name: '__MSG_extensionName__',
  version: '1.0.2',
  description: '__MSG_extensionDescription__',
  default_locale: 'zh_TW',
  homepage_url: 'https://taiwan.md/terminology/extension/',
  permissions: ['storage'],
  icons: Object.fromEntries(
    [16, 32, 48, 128].map((size) => [size, `icons/${size}.png`]),
  ),
  action: { default_popup: 'popup.html' },
  content_scripts: [
    {
      matches: ['http://*/*', 'https://*/*'],
      js: ['rules.js', 'engine.js', 'reader.js'],
      css: ['reader.css'],
      // 留言區、嵌入貼文常放在內嵌框架裡；about:blank 與 srcdoc 框架沿用外層網址判斷。
      all_frames: true,
      match_about_blank: true,
      match_origin_as_fallback: true,
    },
  ],
};
const locales = Object.fromEntries(
  Object.entries(listing).map(([locale, { name, summary }]) => [
    `_locales/${locale}/messages.json`,
    JSON.stringify(
      {
        extensionName: { message: name },
        extensionDescription: { message: summary },
      },
      null,
      2,
    ),
  ]),
);

for (const target of ['chromium', 'edge', 'firefox']) {
  const targetManifest =
    target === 'firefox'
      ? {
          ...manifest,
          browser_specific_settings: {
            gecko: {
              id: 'terminology@taiwan.md',
              strict_min_version: '140.0',
              data_collection_permissions: { required: ['none'] },
            },
          },
        }
      : { ...manifest, minimum_chrome_version: '105' };
  const out = 'build/' + target;
  const files = {
    'manifest.json': JSON.stringify(targetManifest, null, 2),
    'rules.js': 'const terminologyRules = ' + JSON.stringify(rules) + ';',
    'tiles.webp': await readFile('../../public/images/footer-tiles.webp'),
    ...locales,
    ...icons,
  };
  for (const name of [
    'engine.js',
    'reader.js',
    'reader.css',
    'popup.html',
    'popup.css',
    'popup.js',
  ])
    files[name] = await readFile(name);
  for (const [name, data] of Object.entries(files)) {
    const path = out + '/' + name;
    await mkdir(path.slice(0, path.lastIndexOf('/')), { recursive: true });
    await writeFile(path, data);
  }
  execFileSync(
    'python3',
    [
      '-c',
      `
import pathlib, sys, zipfile
with zipfile.ZipFile(sys.argv[1],'w') as archive:
    for name in sys.argv[2:]:
        archive.writestr(zipfile.ZipInfo(name),pathlib.Path(name).read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
`,
      '../../packages/' + target + '.zip',
      ...Object.keys(files),
    ],
    { cwd: out },
  );
}
console.log({
  total,
  rules: rules.length,
  detected: rules.length - hints.size,
  replace: rules.filter((r) => r.replace).length,
  hints: hints.size,
  shortcuts: phrases.length,
});
