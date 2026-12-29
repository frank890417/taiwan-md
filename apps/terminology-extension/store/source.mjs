import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const app = 'apps/terminology-extension';
const versions = JSON.parse(
  await readFile(
    new URL('../../../package-lock.json', import.meta.url),
    'utf8',
  ),
).packages;
const dependencies = Object.fromEntries(
  ['sharp', 'yaml'].map((name) => [
    name,
    versions['node_modules/' + name].version,
  ]),
);
const terms = (
  await readdir(new URL('../../../data/terminology/', import.meta.url))
)
  .filter((file) => file.endsWith('.yaml') && !file.startsWith('_'))
  .sort()
  .map((file) => 'data/terminology/' + file);
const files = [
  'src/utils/terminology-load.mjs',
  'public/images/footer-tiles.webp',
  ...['mark-light-1024.png', 'hero-wall.webp', 'panel-1600.webp'].map(
    (file) => 'public/brand/tile/render/' + file,
  ),
  ...[
    'build.mjs',
    'dictionary.mjs',
    'store-artwork.mjs',
    'engine.js',
    'reader.js',
    'popup.css',
    'popup.html',
    'popup.js',
    'store/listing.json',
    'store/promo-words.json',
  ].map((file) => app + '/' + file),
  ...terms,
];
const text = `Taiwan.md Terminology 1.0.0 — Firefox review source
Use Node.js 22 or newer, npm and Python 3. From this directory run:

    npm install --no-audit --no-fund
    node apps/terminology-extension/build.mjs

The Firefox upload is apps/terminology-extension/packages/firefox.zip.
The extension JavaScript is shipped unminified. The build generates rules.js
from the included Taiwan.md YAML dictionary and produces icons, metadata and ZIPs.
Code: MIT per https://github.com/frank890417/taiwan-md#license
Dictionary: CC BY-SA 4.0 — https://taiwan.md/terminology/
`;

execFileSync(
  'python3',
  [
    '-c',
    `
import json, pathlib, sys, zipfile

inputs = json.load(sys.stdin)
with zipfile.ZipFile(sys.argv[1], 'w', compression=zipfile.ZIP_DEFLATED) as archive:
    def add(name, data):
        archive.writestr(zipfile.ZipInfo(name), data, compress_type=zipfile.ZIP_DEFLATED)
    add('README.txt', inputs['instructions'])
    add('package.json', json.dumps({'private': True, 'dependencies': inputs['dependencies']}, indent=2))
    for path in inputs['files']:
        add(path, pathlib.Path(path).read_bytes())
`,
    app + '/packages/firefox-source.zip',
  ],
  {
    cwd: root,
    input: JSON.stringify({ files, dependencies, instructions: text }),
  },
);
console.log(
  `Firefox review source: ${files.length} files → ${app}/packages/firefox-source.zip`,
);
