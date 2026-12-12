import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'src/data/changelog-feed.json');
// 這份追蹤進 git 的快取只在建置環境沒有 git 時才被讀（src/lib/commits.ts 的 cache
// 退路），所以維持 9,999 筆的上限，不讓每天的資料刷新 commit 一份越長越大的檔。
// /changelog 頁面與按月載入的月檔（/api/changelog/{YYYY-MM}.json）直接讀全部
// git 歷史，不受這個數字限制（issue #2174、OBSERVER-QUEUE #142 A）。
const LIMIT = 9999;

function parseCommitMessage(message) {
  return String(message || '')
    .trim()
    .split('\n')[0];
}

// #1143: map changed files → zh-TW source articles (kept in sync with the
// same logic in src/lib/commits.ts). knowledge/{Cap-Category}/{slug}.md →
// /{category-lower}/{slug}; lowercase lang dirs + _*.json excluded by [A-Z].
const ARTICLE_RE = /^knowledge\/([A-Z][A-Za-z]*)\/([^/]+)\.md$/;
// Only link articles that still have a page. History contains deleted and
// renamed files (/food/新港怡) and hub files (_Food Hub.md) that have no page
// at /{cat}/{slug}; with Chinese paths readable now, those became dead links
// on /changelog.
const _existsCache = new Map();
function articleExists(cat, slug) {
  if (slug.startsWith('_')) return false;
  const key = `${cat}/${slug}`;
  if (!_existsCache.has(key)) {
    _existsCache.set(
      key,
      fs.existsSync(path.join(PROJECT_ROOT, 'knowledge', cat, `${slug}.md`)),
    );
  }
  return _existsCache.get(key);
}
function filesToArticles(files) {
  const seen = new Set();
  const out = [];
  for (const file of files) {
    const m = ARTICLE_RE.exec(file);
    if (!m || !articleExists(m[1], m[2])) continue;
    const url = `/${m[1].toLowerCase()}/${m[2]}`;
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({ url, name: m[2] });
    if (out.length >= 4) break;
  }
  return out;
}

function dedupeAndTrim(commits, limit) {
  const seen = new Set();

  return commits
    .map((commit) => ({
      hash: commit.hash,
      date: commit.date,
      author: commit.author || '',
      message: parseCommitMessage(commit.message),
      articles: commit.articles || [],
    }))
    .filter((commit) => {
      if (!commit.hash || !commit.date || !commit.message) return false;
      if (seen.has(commit.hash)) return false;
      seen.add(commit.hash);
      return true;
    })
    .slice(0, limit);
}

function getCommitsFromGit(limit) {
  try {
    // --name-only appends changed files after each %x1e-delimited meta line.
    // core.quotepath=false: with git's default, a Chinese path comes back as
    // "knowledge/People/\347\230\202..." (quoted + octal-escaped), ARTICLE_RE
    // never matches, and the commit loses its article links. Measured on this
    // repo's history with default git config: 67 links instead of 894. The
    // deploy job runs on ubuntu without setting quotepath.
    // execFileSync (no shell) also keeps cmd.exe from reading %...% in the format.
    const raw = execFileSync(
      'git',
      [
        '-c',
        'core.quotepath=false',
        'log',
        '-n',
        String(Math.max(limit, 1)),
        '--date=iso-strict',
        '--name-only',
        '--pretty=format:%x1e%H%x1f%aI%x1f%an%x1f%s',
      ],
      {
        cwd: PROJECT_ROOT,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    ).trim();

    if (!raw) return [];

    return raw
      .split('\x1e')
      .map((block) => {
        const lines = block.split('\n');
        const [hash, date, author, message] = (lines[0] || '').split('\x1f');
        if (!hash || !date || !message) return null;
        const files = lines.slice(1).filter(Boolean);
        return {
          hash,
          date,
          author,
          message,
          articles: filesToArticles(files),
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

async function getCommitsFromGitHub(limit) {
  try {
    const res = await fetch(
      `https://api.github.com/repos/frank890417/taiwan-md/commits?per_page=${Math.max(limit, 1)}`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'taiwan-md-changelog-cache',
        },
      },
    );

    if (!res.ok) return [];

    const data = await res.json();
    if (!Array.isArray(data)) return [];

    return data
      .map((commit) => {
        const hash = commit?.sha;
        const date = commit?.commit?.author?.date;
        const author = commit?.commit?.author?.name;
        const message = commit?.commit?.message;
        if (!hash || !date || !message) return null;
        return { hash, date, author, message };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function readExistingCache() {
  try {
    const raw = fs.readFileSync(OUTPUT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.commits) ? parsed : null;
  } catch {
    return null;
  }
}

async function main() {
  let source = 'git';
  let commits = dedupeAndTrim(getCommitsFromGit(LIMIT), LIMIT);

  if (!commits.length) {
    source = 'github';
    commits = dedupeAndTrim(await getCommitsFromGitHub(LIMIT), LIMIT);
  }

  if (!commits.length) {
    const existing = readExistingCache();
    if (existing?.commits?.length) {
      console.warn(
        `⚠️  changelog-feed: no fresh source available, keeping existing cache with ${existing.commits.length} commits`,
      );
      return;
    }

    source = 'none';
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    source,
    commits,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(
    OUTPUT_PATH,
    `${JSON.stringify(payload, null, 2)}\n`,
    'utf8',
  );
  console.log(
    `📝 generated changelog-feed.json (${commits.length} commits, source: ${source})`,
  );
}

await main();
