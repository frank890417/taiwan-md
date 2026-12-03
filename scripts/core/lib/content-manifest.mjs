// content-manifest.mjs — 前置腳本共用的「文章內容指紋」與內容定址快取。
//
// 為什麼（2026-12-03 哲宇：「minisearch 未來也可以做 cache 機制（如果文章完全沒變，
// 那就不用重算？」；設計見 reports/cicd-speed-evaluation-2026-11-28.md 第九節後續）：
// 每次部署都從零重算的前置腳本，大部分輸入其實沒變。這支模組給每篇文章一個內容指紋
// （路徑＋內容的 sha256），使用者拿指紋查自己的快取，查得到就沿用，查不到才重算。
//
// 「這次哪些文章變了」＝ 在自己的快取裡查不到的那些。刻意不做「跟上次部署比」的
// 差異清單：部署約四成會被下一筆 push 取消，存快取那步常常沒跑到，還原回來的可能是
// 好幾代以前的快取；用內容當鍵，不管拿到哪一代都不會錯，只是命中少一點。
//
// 鐵則：
//   1. 只用檔案內容算指紋，不用修改時間（CI 每次重新 checkout）。
//   2. 快取讀不出來、版本不符、格式不對，一律當沒有快取，完整重算。
//   3. 鍵要含「會影響結果的一切」：路徑、內容、產生器程式碼、套件版本、node 版本
//      （NFKC 正規化與 \p{L} 跟著 node 內建的 Unicode 版本走）。
//   4. 快取放在 .cache/（不進 git、不進 public/，不會被部署出去）。
//
// 使用者：scripts/core/build-search-index.mjs（2026-12-03 起）。
// 想接上的下一個使用者，先讀報告第十二節的評估（content-dates、全站文章健檢、OG 圖）。

import { createHash } from 'node:crypto';
import {
  readFile,
  writeFile,
  mkdir,
  rename,
  appendFile,
} from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';

const ROOT = process.cwd();

/** 所有內容快取的根目錄（CI 用 actions/cache 存這一整個資料夾）。 */
export const CACHE_ROOT = resolve(ROOT, '.cache', 'build-content');

/**
 * 有任何快取被更新時，在這個檔加一行使用者名稱。它在 CACHE_ROOT 外面，
 * 不會被存進快取：CI 只在這次真的重算過時才存快取（見 deploy.yml）。
 */
export const UPDATED_MARKER = resolve(ROOT, '.cache', 'build-content.updated');

/** 快取強制停用：TWMD_CONTENT_CACHE=0（驗收用，跟完整重算逐位元組比對）。 */
export const CACHE_DISABLED = process.env.TWMD_CONTENT_CACHE === '0';

export function sha256(data) {
  return createHash('sha256').update(data).digest('hex');
}

/** knowledge 檔的相對路徑，一律用正斜線（快取在不同系統之間可攜）。 */
export function relPath(absPath) {
  return relative(ROOT, absPath).split(sep).join('/');
}

/**
 * 一篇文章的指紋：路徑加內容。路徑要算進去，因為產生器常用檔名當預設值
 * （例：沒有 title 時用檔名），同樣內容換了檔名，結果就不同。
 */
export function articleKey(rel, contentHash) {
  return sha256(`${rel}\0${contentHash}`);
}

/**
 * 依序讀一批檔案，同時算指紋。同時開 concurrency 個讀取（CI 有 4 核，
 * 檔案剛 checkout 完多半在頁面快取裡）。回傳順序跟輸入相同；讀不到的那篇
 * 回 { error }，由呼叫端決定怎麼處理（跟原本逐篇 try/catch 的行為一致）。
 */
export async function readWithFingerprints(absPaths, concurrency = 32) {
  const out = new Array(absPaths.length);
  let next = 0;
  async function worker() {
    while (next < absPaths.length) {
      const i = next++;
      const abs = absPaths[i];
      const rel = relPath(abs);
      try {
        const buf = await readFile(abs);
        out[i] = {
          abs,
          rel,
          content: buf.toString('utf-8'),
          key: articleKey(rel, sha256(buf)),
        };
      } catch (error) {
        out[i] = { abs, rel, error };
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, absPaths.length) }, worker),
  );
  return out;
}

/**
 * 產生器的「版本」：把會影響輸出的檔案內容（產生器本身、這支模組、
 * package-lock.json）跟 node 版本一起算 hash。任何一個變了，整份快取作廢。
 */
export async function saltFrom(files, extra = '') {
  const h = createHash('sha256');
  h.update(`node ${process.version}\0${extra}\0`);
  for (const f of files) {
    h.update(`${relPath(f)}\0`);
    h.update(await readFile(f));
    h.update('\0');
  }
  return h.digest('hex');
}

/** 寫到暫存檔再改名，寫到一半被中斷也不會留下半個檔。 */
async function writeAtomic(path, data) {
  await mkdir(dirname(path), { recursive: true });
  const tmp = `${path}.${process.pid}.tmp`;
  await writeFile(tmp, data);
  await rename(tmp, path);
}

/**
 * 一層「指紋 → 值」的快取，整份存成一個 JSON。
 *   get(key)  命中回值、沒命中回 undefined（並記帳）
 *   set(key, value)
 *   save()    只留這次用過的鍵（刪掉的、改過的文章自然淘汰），有變才寫
 * 值必須是純 JSON；呼叫端要保證命中與重算給出同一個形狀（存之前自己過一次
 * JSON 來回），快取只負責原樣存取。
 */
export class ContentStore {
  constructor(name, salt) {
    this.name = name;
    this.salt = salt;
    this.path = join(CACHE_ROOT, `${name}.json`);
    this.entries = new Map();
    this.used = new Map();
    this.hits = 0;
    this.misses = 0;
    this.loadNote = '';
  }

  async load() {
    if (CACHE_DISABLED) {
      this.loadNote = '快取停用（TWMD_CONTENT_CACHE=0）';
      return this;
    }
    let raw;
    try {
      raw = JSON.parse(await readFile(this.path, 'utf-8'));
    } catch (e) {
      this.loadNote =
        e.code === 'ENOENT' ? '沒有快取' : `快取讀不出來：${e.message}`;
      return this;
    }
    if (!raw || raw.version !== 1 || typeof raw.entries !== 'object') {
      this.loadNote = '快取格式不符';
      return this;
    }
    if (raw.salt !== this.salt) {
      this.loadNote = '產生器或套件版本變了，整份重算';
      return this;
    }
    this.entries = new Map(Object.entries(raw.entries));
    this.loadNote = `快取 ${this.entries.size} 筆`;
    return this;
  }

  get(key) {
    if (this.entries.has(key)) {
      const v = this.entries.get(key);
      this.used.set(key, v);
      this.hits++;
      return v;
    }
    this.misses++;
    return undefined;
  }

  set(key, value) {
    this.used.set(key, value);
  }

  /** 有重算或有淘汰才寫檔；回傳有沒有寫。 */
  async save() {
    if (CACHE_DISABLED) return false;
    const changed = this.misses > 0 || this.used.size !== this.entries.size;
    if (!changed) return false;
    const entries = Object.fromEntries(this.used);
    await writeAtomic(
      this.path,
      JSON.stringify({ version: 1, salt: this.salt, entries }),
    );
    await markUpdated(this.name);
    return true;
  }
}

/**
 * 一層「輸入指紋 → 輸出檔」的快取：輸入一樣就沿用上次產出的整個檔案。
 * 命中時還會核對輸出檔本身的 hash，檔案被動過就當沒命中。
 */
export class OutputStore {
  constructor(name, salt) {
    this.name = name;
    this.salt = salt;
    this.dir = join(CACHE_ROOT, name);
    this.indexPath = join(this.dir, 'outputs.json');
    this.files = {};
    this.next = {};
    this.updated = false;
    this.loadNote = '';
  }

  async load() {
    if (CACHE_DISABLED) {
      this.loadNote = '快取停用（TWMD_CONTENT_CACHE=0）';
      return this;
    }
    try {
      const raw = JSON.parse(await readFile(this.indexPath, 'utf-8'));
      if (raw && raw.version === 1 && raw.salt === this.salt && raw.files) {
        this.files = raw.files;
        this.loadNote = `快取 ${Object.keys(this.files).length} 個輸出檔`;
      } else {
        this.loadNote =
          raw && raw.salt !== this.salt
            ? '產生器或套件版本變了，整份重算'
            : '快取格式不符';
      }
    } catch (e) {
      this.loadNote =
        e.code === 'ENOENT' ? '沒有快取' : `快取讀不出來：${e.message}`;
    }
    return this;
  }

  /**
   * 命中回 { data }（輸出檔內容，Buffer）；沒命中回 { reason }。
   */
  async get(fileName, inputHash) {
    if (CACHE_DISABLED) return { reason: '快取停用' };
    const rec = this.files[fileName];
    if (!rec) return { reason: '沒有這個檔的快取' };
    if (rec.input !== inputHash) return { reason: '輸入變了' };
    let data;
    try {
      data = await readFile(join(this.dir, fileName));
    } catch {
      return { reason: '快取的輸出檔不見了' };
    }
    if (sha256(data) !== rec.output) return { reason: '快取的輸出檔被動過' };
    this.next[fileName] = rec;
    return { data };
  }

  async set(fileName, inputHash, data) {
    if (CACHE_DISABLED) return;
    await writeAtomic(join(this.dir, fileName), data);
    this.next[fileName] = { input: inputHash, output: sha256(data) };
    this.updated = true;
  }

  async save() {
    if (CACHE_DISABLED) return false;
    const sameSet =
      Object.keys(this.next).length === Object.keys(this.files).length &&
      Object.keys(this.next).every((k) => this.files[k]);
    if (!this.updated && sameSet) return false;
    await writeAtomic(
      this.indexPath,
      JSON.stringify({ version: 1, salt: this.salt, files: this.next }),
    );
    await markUpdated(`${this.name}/outputs`);
    return true;
  }
}

async function markUpdated(name) {
  await mkdir(dirname(UPDATED_MARKER), { recursive: true });
  await appendFile(UPDATED_MARKER, `${name}\n`);
}
