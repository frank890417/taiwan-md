// 文章預覽圖（og:image，1200×630）的版本登記表。編號跟孢子方圖的各自獨立。
// 用過的編號不改意思、不重用。上線用哪一版只看 DEFAULT_OG_VERSION：
// 改這一行，下一次部署就會把全部預覽圖換成那一版。
//
//   template  進每張圖的指紋；同一版的版面有改就換掉這個字串，才會全部重畫
//   photo     有封面照時：panel＝文字區（貼左下），image＝照片區 [x, 寬]，
//             pad＝文字區內距，box＝一行字的寬度，title／sub／desc＝字級
//             textless＝不放字，只留標誌
//             portraitY＝直式照片裁切中心的高度（0–1）；沒設就自動找重點
//   plain     沒有封面照時：全寬文字
//   stop      斷行時偏好停在標點後的程度（沒設用 breakLines 的預設）
//   upright   照片不夠橫（寬高比 < 1.25）時改用哪一版的版面
//   title 是三段 [最大, 最小]：排一行、兩行、三行時各自能用的字級
export const OG_VERSIONS = {
  v1: {
    label: '大標題，照片占右邊四成',
    template: 'article-og-r1-2026-12-19',
    chip: { label: 32, tile: 44, wordmark: 38 },
    photo: {
      panel: [690, 630],
      image: [690, 510],
      pad: '60px 0 60px 64px',
      box: 576,
      title: [
        [140, 80],
        [100, 64],
        [72, 52],
      ],
      sub: [40, 36, 32],
      desc: [32, 30],
    },
    plain: {
      panel: [1200, 630],
      pad: '60px 76px',
      box: 1048,
      title: [
        [172, 96],
        [116, 72],
        [80, 60],
      ],
      sub: [52, 46, 40],
      desc: [38, 34, 32],
    },
  },
  v2: {
    label: '標題縮小，照片占右邊一半',
    template: 'article-og-r2-2026-12-23',
    stop: 0.25,
    chip: { label: 28, tile: 44, wordmark: 38 },
    photo: {
      panel: [600, 630],
      image: [600, 600],
      pad: '60px 0 60px 60px',
      portraitY: 0.36,
      box: 492,
      title: [
        [88, 64],
        [72, 54],
        [56, 44],
      ],
      sub: [36, 32, 28],
      desc: [30, 28],
    },
    plain: {
      panel: [1200, 630],
      pad: '60px 76px',
      box: 1000,
      title: [
        [112, 80],
        [88, 64],
        [68, 56],
      ],
      sub: [44, 40, 36],
      desc: [34, 32],
    },
  },
};
OG_VERSIONS.v3 = {
  label: '整張照片，只留小標誌（直照、沒照片的同 v2）',
  template: 'article-og-r3-2026-12-23',
  chip: OG_VERSIONS.v2.chip,
  photo: {
    panel: [292, 92],
    image: [0, 1200],
    pad: '24px 28px',
    textless: true,
  },
  plain: OG_VERSIONS.v2.plain,
  stop: OG_VERSIONS.v2.stop,
  upright: OG_VERSIONS.v2,
};

/** 哲宇 2026-12-23：「文章預覽圖也幫我優化一下這有點太大了」。 */
export const DEFAULT_OG_VERSION = 'v2';
