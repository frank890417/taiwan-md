// 分片建置（scripts/core/build-sharded.mjs）的前提：每一份的影子根目錄只放自己負責的
// src/pages 頂層項目——語言目錄（en、ja…）各自可能被分到任何一份，中文與不分語言的頁
// 固定在第 0 份。所以 src/pages 底下的檔只能 import「同一個單位」裡的頁面檔，
// 共用的東西要放 src/utils、src/components 這類每一份都連得到的地方。
//
// 2026-12-29 bd86dd04cb：英文詞條頁 import('../../terminology/[id].astro')，
// 本機 `astro build` 過、CI 分片建置第 2 份 UNRESOLVED_IMPORT，正式站停在舊版。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import {
  ENABLED_LANGUAGE_CODES,
  DEFAULT_LANGUAGE,
} from '../src/config/languages.mjs';

const ROOT = process.cwd();
const PAGES = join(ROOT, 'src/pages');
const LANGS = new Set(
  ENABLED_LANGUAGE_CODES.filter((c) => c !== DEFAULT_LANGUAGE.code),
);
const SOURCE = /\.(astro|mjs|js|ts|mts|jsx|tsx)$/;
const SPEC =
  /(?:\bimport\s*\(\s*|\bfrom\s+|^\s*import\s+)(['"`])(\.{1,2}\/[^'"`]+)\1/gm;

const unitOf = (abs) => {
  const top = relative(PAGES, abs).split(sep)[0];
  return LANGS.has(top) ? top : '(第 0 份)';
};

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (SOURCE.test(name)) yield p;
  }
}

export function crossShardImports() {
  const bad = [];
  for (const file of walk(PAGES)) {
    const text = readFileSync(file, 'utf8');
    for (const m of text.matchAll(SPEC)) {
      const target = resolve(dirname(file), m[2]);
      if (!target.startsWith(PAGES + sep)) continue;
      if (unitOf(target) === unitOf(file)) continue;
      bad.push(`${relative(ROOT, file)} → ${m[2]}`);
    }
  }
  return bad;
}

test('src/pages 不跨分片單位 import 頁面檔', () => {
  assert.deepEqual(crossShardImports(), []);
});
