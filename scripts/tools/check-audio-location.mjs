#!/usr/bin/env node
/**
 * check-audio-location.mjs — 音檔的檔案資訊裡有沒有錄音位置
 *
 * 手機錄音會把當下的座標寫進檔案，轉成 mp3 也會跟著帶過去，公開之後等於公開投稿者
 * 的行蹤。這支把音檔當位元組讀，找各種格式放位置的欄位與寫成文字的座標，不需要 ffmpeg
 * （CI 與投稿者的電腦不一定有）。
 *
 * 用法：
 *   node scripts/tools/check-audio-location.mjs              掃 public/ 與 assets/ 的全部音檔
 *   node scripts/tools/check-audio-location.mjs <檔或資料夾…>  只掃指定的
 *
 * 結束碼：0＝都沒有位置資訊；1＝有；2＝沒掃到任何音檔或讀不到（不能當成通過）。
 * 只印檔名與欄位種類，不印座標：CI 紀錄也是公開的。
 *
 * 看不到的：壓縮過的 ID3 欄位、只寫地名的標題或註解、錄音內容本身講出來的地點。
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const DEFAULT_TARGETS = ['public', 'assets'];
const AUDIO_EXT = new Set(
  '.mp3 .m4a .mp4 .mov .3gp .aac .wav .aif .aiff .caf .ogg .oga .opus .flac .webm .mka .amr'.split(
    ' '
  )
);

// 比對前先拿掉 NUL，所以 UTF-16 寫的英文數字也認得到。壓縮音訊是近似隨機的位元組，
// 每條規則都要夠長或帶結構，才不會在幾 MB 的音訊裡碰巧命中。
// 這兩條看原始位元組：靠 NUL 分出欄位名與值，標題寫「Location sound」才不會被誤判。
const RAW_RULES = [
  [
    'ID3 位置欄位',
    /TXXX[\s\S]{6}[\0\x03][^\0]{0,80}?(location|geo|gps|coordinates)/i,
  ],
  [
    'ID3 位置欄位（UTF-16）',
    /TXXX[\s\S]{6}[\x01\x02](\xff\xfe|\xfe\xff)?([^\0]\0|\0[^\0]){0,80}?\0?(l\0o\0c\0a\0t\0i\0o\0n|g\0p\0s|g\0e\0o)/i,
  ],
  ['MP4 自訂位置欄位', /name\0{4}[^\0]{0,80}?(location|geo|gps)/i],
];

const TEXT_RULES = [
  ['Apple 位置欄位', /location\.(ISO6709|accuracy|name|body|role|date)/i],
  ['MP4 ©xyz 位置', /\xa9xyz[\s\S]{0,6}[+-]\d/],
  ['3GPP loci 位置', /loci[\s\S]{0,200}earth/i],
  ['Vorbis／Matroska 位置欄位', /(location|geo_?tag)=\S|RECORDING_LOCATION/i],
  ['GPS 欄位', /GPS_?(Latitude|Longitude|Position|Coordinates)/i],
  ['經緯度欄位', /(latitude|longitude)[^a-z]/i],
  ['ISO 6709 座標', /[+-]\d{1,2}\.\d{2,}[+-]\d{1,3}\.\d{2,}/],
  ['文字座標', /\d{1,3}\.\d{3,}°?\s?[NS]?\s?,\s?-?\d{1,3}\.\d{3,}/],
  ['內嵌圖片的 EXIF（可能帶 GPS）', /Exif(MM\*|II\*)/],
];

/** 回傳命中的欄位種類（不含座標值）；空陣列＝沒有位置資訊。 */
export function findLocationTags(buffer) {
  const raw = buffer.toString('latin1');
  const text = raw.replaceAll('\0', '');
  return [
    ...RAW_RULES.filter(([, pattern]) => pattern.test(raw)),
    ...TEXT_RULES.filter(([, pattern]) => pattern.test(text)),
  ].map(([name]) => name);
}

/** 展開成音檔清單；路徑不存在就丟錯，不當成「沒有問題」。 */
export function listAudioFiles(targets) {
  const files = [];
  const visit = (path, explicit) => {
    if (statSync(path).isDirectory()) {
      for (const entry of readdirSync(path, { withFileTypes: true })) {
        if (entry.isDirectory() || entry.isFile()) {
          visit(join(path, entry.name), false);
        }
      }
    } else if (explicit || AUDIO_EXT.has(extname(path).toLowerCase())) {
      files.push(path);
    }
  };
  for (const target of targets) visit(target, true);
  return files.sort();
}

function main(args) {
  const targets = args.length
    ? args.map((a) => resolve(a))
    : DEFAULT_TARGETS.map((d) => join(ROOT, d));
  let files;
  try {
    files = listAudioFiles(targets);
  } catch (error) {
    console.error(`❌ 讀不到：${error.path ?? error.message}`);
    return 2;
  }
  if (files.length === 0) {
    console.error('❌ 沒有掃到任何音檔，不能當成通過');
    return 2;
  }
  let bad = 0;
  for (const file of files) {
    const hits = findLocationTags(readFileSync(file));
    if (hits.length === 0) continue;
    bad += 1;
    console.error(`❌ ${relative(process.cwd(), file)}：${hits.join('、')}`);
  }
  if (bad) {
    console.error(
      `\n${bad} / ${files.length} 個音檔帶位置資訊。清掉的方法（不重新轉檔）：\n` +
        '  ffmpeg -i in.mp3 -map 0:a -map_metadata -1 -c copy out.mp3'
    );
    return 1;
  }
  console.log(`✅ ${files.length} 個音檔都沒有位置資訊`);
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
