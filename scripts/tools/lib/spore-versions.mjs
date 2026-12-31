import { parseVersionArg, versionList } from '../../core/lib/versions.mjs';

// 孢子方圖的版本登記表。新增版本就往下加一個編號；用過的編號不改意思、不重用，
// 這樣紀錄裡寫「v3」永遠指同一種圖。
//   engine  page＝截文章頁首；card＝lib/spore-card.mjs 排版
//   desc    有照片時要不要放說明（沒有照片、也沒有花磚牆時一定會放，不然畫面太空）
//   wall    沒有可用照片時，用花磚牆當畫面
//   theme   lib/card-theme.mjs 的配色
export const VERSIONS = {
  v1: { label: '原版：截文章頁首', engine: 'page' },
  v2: { label: '照片＋標題＋說明', engine: 'card', desc: true, theme: 'dark' },
  v3: { label: '照片＋標題', engine: 'card', desc: false, theme: 'dark' },
  v4: {
    label: '照片＋標題，沒照片用花磚牆',
    engine: 'card',
    desc: false,
    wall: true,
    theme: 'dark',
  },
  v5: {
    label: '照片＋標題，白底',
    engine: 'card',
    desc: false,
    theme: 'paper',
  },
};

/** 哲宇 2026-12-23 看過對照圖後選的：「不要說明好了」。 */
export const DEFAULT_VERSION = 'v3';

export const parseVersions = (arg) =>
  parseVersionArg(VERSIONS, DEFAULT_VERSION, arg);
export const listVersions = () => versionList(VERSIONS, DEFAULT_VERSION);
