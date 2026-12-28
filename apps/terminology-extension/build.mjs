import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dictionary } from './dictionary.mjs';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const { total, rules } = await dictionary();
if (!rules.length) throw Error('詞庫沒有偵測規則');
const phrases = rules
  .filter((r) => r.replace && !r.exceptions.length)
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
const manifest = {
  manifest_version: 3,
  name: 'Taiwan.md 用語保存計畫',
  version: '1.0.0',
  description: '在網頁上對照台灣用語，滑過看說明，一鍵切回原文。',
  permissions: ['storage'],
  action: { default_popup: 'popup.html' },
  content_scripts: [
    {
      matches: ['http://*/*', 'https://*/*'],
      js: ['rules.js', 'engine.js', 'reader.js'],
    },
  ],
};
for (const target of ['chromium', 'firefox']) {
  if (target === 'firefox')
    manifest.browser_specific_settings = {
      gecko: {
        id: 'terminology@taiwan.md',
        data_collection_permissions: { required: ['none'] },
      },
    };
  const out = 'build/' + target;
  await mkdir(out, { recursive: true });
  const files = {
    'manifest.json': JSON.stringify(manifest, null, 2),
    'rules.js': 'const terminologyRules = ' + JSON.stringify(rules) + ';',
    'tiles.webp': await readFile('../../public/images/footer-tiles.webp'),
  };
  for (const name of [
    'engine.js',
    'reader.js',
    'popup.html',
    'popup.css',
    'popup.js',
  ])
    files[name] = await readFile(name);
  for (const [name, data] of Object.entries(files))
    await writeFile(out + '/' + name, data);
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
  detected: rules.length,
  replace: rules.filter((r) => r.replace).length,
  shortcuts: phrases.length,
});
