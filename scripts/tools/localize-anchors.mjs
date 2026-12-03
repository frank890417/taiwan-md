#!/usr/bin/env node
/**
 * localize-anchors.mjs — 把譯文裡還指著中文母稿標題的頁內錨點，改指譯文自己的標題。
 *
 * 用法：
 *   node --experimental-strip-types scripts/tools/localize-anchors.mjs          # 只列出
 *   node --experimental-strip-types scripts/tools/localize-anchors.mjs --apply  # 寫回
 *
 * 為什麼要有這支（2026-12-03）：翻譯引擎把 `](#…)` 的目的地原樣保留，母稿一改、
 * 譯文一重翻，錨點就退回中文。`tests/article-anchor-integrity.test.mjs` 會紅，
 * 但 10-28、12-02、12-03 三次都是手修。
 *
 * 對映只靠一件事：母稿與譯文的標題層級序列完全相同，第 n 個標題對第 n 個。
 * 序列對不上就不猜，印出來交給人看。
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

import { slugifyHeadingId } from '../../src/utils/article-render.ts';

const HEADING = /^(#{1,6})\s+(.+?)\s*$/;
const IN_PAGE_LINK = /\]\(#([^)\s]+)\)/g;
const FOOTNOTE_ANCHOR = /user|fnref|fn[-_]?\d/;

function split(text) {
  if (!text.startsWith('---')) return ['', text];
  const end = text.indexOf('\n---', 3);
  if (end === -1) return ['', text];
  return [text.slice(0, end + 4), text.slice(end + 4)];
}

function headings(body) {
  const out = [];
  let fence = false;
  for (const line of body.split('\n')) {
    if (line.trimStart().startsWith('```')) {
      fence = !fence;
      continue;
    }
    const m = !fence && HEADING.exec(line);
    if (m) out.push({ level: m[1].length, id: slugifyHeadingId(m[2]) });
  }
  return out;
}

function decode(raw) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/** 回傳 { text, fixed, unresolved }；text 是改好的譯文全文。 */
export function localizeAnchors(target, source) {
  const [front, body] = split(target);
  const mine = headings(body);
  const theirs = headings(split(source)[1]);
  const sameShape =
    mine.length === theirs.length &&
    mine.every((h, i) => h.level === theirs[i].level);
  const ids = new Set(mine.map((h) => h.id));
  const fixed = [];
  const unresolved = [];
  const next = body.replace(IN_PAGE_LINK, (whole, raw) => {
    const anchor = decode(raw);
    if (FOOTNOTE_ANCHOR.test(raw) || ids.has(anchor)) return whole;
    const index = theirs.findIndex((h) => h.id === anchor);
    if (!sameShape || index === -1) {
      unresolved.push(raw);
      return whole;
    }
    fixed.push([raw, mine[index].id]);
    return `](#${mine[index].id})`;
  });
  return { text: front + next, fixed, unresolved };
}

function main() {
  const apply = process.argv.includes('--apply');
  const files = execSync("find knowledge -name '*.md'", { encoding: 'utf8' })
    .trim()
    .split('\n');
  let total = 0;
  let stuck = 0;
  for (const file of files) {
    const target = readFileSync(file, 'utf8');
    const from = /^translatedFrom:\s*['"]?(.+?)['"]?\s*$/m.exec(
      split(target)[0],
    );
    if (!from) continue;
    let source;
    try {
      source = readFileSync(`knowledge/${from[1]}`, 'utf8');
    } catch {
      continue;
    }
    const result = localizeAnchors(target, source);
    for (const [a, b] of result.fixed) console.log(`${file}: #${a} → #${b}`);
    for (const a of result.unresolved) console.log(`${file}: 對不出來 #${a}`);
    if (apply && result.fixed.length) writeFileSync(file, result.text);
    total += result.fixed.length;
    stuck += result.unresolved.length;
  }
  console.log(
    `${apply ? '已改' : '可改'} ${total} 處，對不出來 ${stuck} 處${apply || !total ? '' : '（加 --apply 寫回）'}`,
  );
  process.exitCode = stuck ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
