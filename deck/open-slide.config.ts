import type { OpenSlideConfig } from '@open-slide/core';

// 網址掛在 taiwan.md/deck/ 底下（public/deck/ 是建置結果）。
// showSlideBrowser 關掉：只有一份簡報，不需要列表頁。
const openSlideConfig: OpenSlideConfig = {
  base: '/deck/',
  build: {
    showSlideBrowser: false,
    showSlideUi: true,
    allowHtmlDownload: true,
  },
};

export default openSlideConfig;
