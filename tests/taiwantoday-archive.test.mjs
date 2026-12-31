/**
 * taiwantoday-archive.test.mjs — 消失中的官方來源都要有封存網址
 *（跑：node tests/taiwantoday-archive.test.mjs）
 *
 * 外交部《Taiwan Today》2026-12-31 下架，文化部文化資料開放服務網
 * （opendata.culture.tw）2026-11-16 已關閉。knowledge/ 裡每一個連到這兩個
 * 網站的 Markdown 連結，同一行都要有網際網路檔案館（Wayback Machine）
 * 封存同一個網址的連結；查不到可用快照的，列在 NO_SNAPSHOT，等之後找到
 * 替代來源再處理。
 *
 * 格式（照 2026-12-30 那一輪的寫法）：
 *   腳註：封存連結放在描述最後、句號前面，腳註格式守門
 *     `[^N]: [Title](URL) — 描述` 才不會被打破
 *     zh：[^1]: [標題](原網址) — 描述（[封存](https://web.archive.org/web/時間/原網址)）。
 *   清單與標題：緊接在原連結後面
 *     譯文：[title](原網址) ([archived](https://web.archive.org/web/時間/原網址))
 *
 * 背景：reports/taiwantoday-archive-2026-12-30.md
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const KNOWLEDGE = join(REPO, 'knowledge');

// 2026-12-30 查 availability API 與 CDX 沒有可用快照的網址（不代為送存）。
// 前三個有快照但沒有內文：147829 只存到一行轉址到 /2/147829（那頁沒存），
// 12933 的 AMP 頁只有空框，278281 的內文由 JSON 載入而 JSON 沒存到
// （2026-12-31 下架當天抓下本機副本，放在 reports/taiwantoday-archive/278281/，腳註改連那份副本）。
const NO_SNAPSHOT = new Set([
  'https://taiwantoday.tw/news.php?unit=2&post=147829',
  'https://www.taiwantoday.tw/AMP/Economics/Taiwan-Review/12933/Advert-to-Advertising',
  'https://taiwantoday.tw/Politics/Top-News/278281/President-Lai-announces-NT$1.25-trillion-in-special-defense-spending',
  'https://taiwantoday.tw/AMP/Society/Top-News/18446/Not-a-dry-eye-at-Taipei-premiere-of-%25E2%2580%2598Seediq-Bale%25E2%2580%2599',
  'https://taiwantoday.tw/AMP/society/top-news/16767/taiwan-coffee-shop-chain-set-for-us-expansion',
  'https://taiwantoday.tw/AMP/culture/top-news/24468/taiwan%E2%80%99s-movie-industry-regains-foothold-in-international-film-festivals',
  'https://taiwantoday.tw/Economics/Top-News/8073/The-sweet-sounds-of-success%253B-World-switches-on-to-Taiwan%2527s-high-end-speakers%252C-amps-and-CD-players',
  'https://taiwantoday.tw/AMP/Society/Top-News/20583/%7B%7Burl%7D%7D',
  'https://taiwantoday.tw/AMP/society/top-news/197223/taiwan,-uk-and-japan-honor-william-burton-in-taipei',
  'https://taiwantoday.tw/AMP/culture/top-news/181479/taiwan-architect-makes-her-mark-with-user-focused,-eco-friendly-designs',
]);

const DYING_HOST = /^https?:\/\/(?:www\.)?(?:taiwantoday\.tw|opendata\.culture\.tw)(?:[/?#]|$)/;
const LINK = /\]\((https?:\/\/[^)\s]+)\)/g;
const ARCHIVE = /^https:\/\/web\.archive\.org\/web\/\d{14}\/(https?:\/\/.+)$/;

// 與 scripts/tools/lib/article_health/checks/footnote_format.py 的 _RE_CANONICAL 同一條
const FOOTNOTE_CANONICAL = /^\[\^[0-9a-zA-Z_-]+\]:\s*\[.+?\]\(<?https?:\/\/[^\s>]+>?\)\s+[—-]\s*.{6,}$/u;

const norm = (u) => u.replace(/^https?:\/\/(?:www\.)?/, '').replace(/\/$/, '');

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.md')) yield p;
  }
}

function scan() {
  const missing = [];
  const mismatched = [];
  const bare = [];
  const badFootnote = [];
  const seenNoSnapshot = new Set();
  let archived = 0;
  for (const file of walk(KNOWLEDGE)) {
    const rel = relative(REPO, file);
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      const where = `${rel}:${i + 1}`;
      const links = [...line.matchAll(LINK)];
      let covered = 0;
      links.forEach((m, k) => {
        const url = m[1];
        if (/^https:\/\/web\.archive\.org\//.test(url)) return;
        if (!DYING_HOST.test(url)) return;
        covered += 1;
        if (NO_SNAPSHOT.has(url)) {
          seenNoSnapshot.add(url);
          return;
        }
        const archives = links.map((l) => ARCHIVE.exec(l[1])).filter(Boolean);
        if (archives.some((a) => norm(a[1]) === norm(url))) {
          archived += 1;
          return;
        }
        if (archives.some((a) => DYING_HOST.test(a[1]))) {
          mismatched.push(`${where} ${url}`);
          return;
        }
        missing.push(`${where} ${url}`);
      });
      // 每一次出現網域字串都要是被檢查過的連結（或封存網址本身的一部分）
      const plain = line.replace(/https:\/\/web\.archive\.org\/web\/\d{14}\/\S+?\)/g, '');
      const hits = plain.match(/(?:taiwantoday\.tw|opendata\.culture\.tw)/g) || [];
      if (hits.length > covered) bare.push(where);
      // 加了封存連結的腳註仍要符合 footnote_format 守門的正規式
      if (/^\[\^[0-9a-zA-Z_-]+\]:/.test(line) && /web\.archive\.org/.test(line) && hits.length && !FOOTNOTE_CANONICAL.test(line)) {
        badFootnote.push(where);
      }
    });
  }
  return { missing, mismatched, bare, badFootnote, seenNoSnapshot, archived };
}

const result = scan();

test('每個 taiwantoday.tw / opendata.culture.tw 連結同一行都有封存網址，或列在沒有快照清單', () => {
  assert.deepEqual(result.missing, [], `沒有封存網址：\n${result.missing.join('\n')}`);
});

test('封存網址指向同一個原網址', () => {
  assert.deepEqual(result.mismatched, []);
});

test('加了封存連結的腳註仍是 [^N]: [Title](URL) — 描述 格式', () => {
  assert.deepEqual(result.badFootnote, []);
});

test('沒有裸露（不是 Markdown 連結）的網域字串漏網', () => {
  assert.deepEqual(result.bare, [], `請人工確認：\n${result.bare.join('\n')}`);
});

test('沒有快照清單裡的網址都還在用（清單不留殘項）', () => {
  const stale = [...NO_SNAPSHOT].filter((u) => !result.seenNoSnapshot.has(u));
  assert.deepEqual(stale, []);
});

test('確實有封存連結（掃描本身沒有空轉）', () => {
  assert.ok(result.archived >= 80, `只找到 ${result.archived} 個`);
});
