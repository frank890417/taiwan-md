import subsetFont from 'subset-font';
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync('../fonts/NotoSansTC-Bold.otf');
const text = readFileSync('charset.txt', 'utf8');
for (const fmt of ['sfnt', 'woff2']) {
  const t0 = performance.now();
  const buf = await subsetFont(src, text, { targetFormat: fmt });
  writeFileSync(`NotoSansTC-Bold-sub.${fmt === 'sfnt' ? 'otf' : 'woff2'}`, buf);
  console.log(
    fmt,
    buf.length,
    'bytes',
    Math.round(performance.now() - t0),
    'ms',
  );
}
