# ⚙️ scripts/ — 腳本總覽

> AI agent 或開發者讀這一頁，就能找到所有可用腳本。

---

## 目錄結構

```
scripts/
├── core/          Build pipeline（prebuild 必跑）
├── tools/         日常操作工具
├── utils/         偶爾使用的修復/維護工具
└── deprecated/    已棄用
```

---

## 🔴 core/ — Build Pipeline（npm run build 自動觸發）

| 腳本                         | 語言 | 用途                                                                          |
| ---------------------------- | ---- | ----------------------------------------------------------------------------- |
| `sync.sh`                    | bash | 同步 knowledge/ → src/content/（SSOT 複製）                                   |
| `generate-api.js`            | node | 產生 `public/api/*.json`（文章列表、搜尋索引）                                |
| `generate-dashboard-data.js` | node | 產生 Dashboard 4 支 JSON API                                                  |
| `generate-map-markers.js`    | node | 產生地圖標記資料                                                              |
| `build-search-index.mjs`     | node | 建構全文搜尋索引                                                              |
| `post-build-check.mjs`       | node | Build 後煙霧測試（驗證頁面數量、分類健康）                                    |
| `test-frontmatter.mjs`       | node | Pre-commit hook：驗證 frontmatter 格式                                        |
| `generate-og.mjs`            | node | 文章分享圖入口：`OG_ENGINE=satori`（預設，不開瀏覽器）或 `browser`（舊版）    |
| `generate-article-og.mjs`    | node | 文章與日記分享圖：satori＋resvg，看內容指紋增量；版本在 `lib/og-versions.mjs` |
| `generate-og-images.mjs`     | node | 舊版：Chromium 截圖，留著給 `OG_ENGINE=browser` 還原用                        |

**執行順序**：`sync.sh` → `generate-*.js` → `generate-og.mjs` → Astro build → `post-build-check.mjs`

## 🟡 tools/ — 日常操作

| 腳本                        | 語言 | 用途                                                                                                                                       |
| --------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `article-health.py`         | py   | **SSOT 健檢入口** — prose-health / footnote-density / format-structure / wikilink-target / image-health / terminology / cross-reference 等 |
| `review-pr.sh`              | bash | PR 自動初審（frontmatter + 品質 + 安全 4 層檢查）                                                                                          |
| `rewrite-pipeline.sh`       | bash | 文章改寫流程輔助（Stage 1-5 互動引導）                                                                                                     |
| `translate.sh`              | bash | 翻譯文章（呼叫 AI + 品質驗證）                                                                                                             |
| `update-stats.sh`           | bash | 更新 README 統計數字（文章數/語言覆蓋等）                                                                                                  |
| `manage-featured.sh`        | bash | 管理 featured 文章標記                                                                                                                     |
| `assign-subcategory.cjs`    | node | 批次指派子分類（讀 taxonomy → 寫 frontmatter）                                                                                             |
| `check-freshness.js`        | node | 檢查文章新鮮度（lastVerified 過期預警）                                                                                                    |
| `generate-content-stats.js` | node | 統計各分類文章數並產生 `src/data/content-stats.json`                                                                                       |

**常用指令**：

```bash
python3 scripts/tools/article-health.py --all                            # 全量掃描
python3 scripts/tools/article-health.py knowledge/Art/X.md               # 單檔掃描
python3 scripts/tools/article-health.py knowledge/Art/X.md --check=prose-health  # 單一 plugin
python3 scripts/tools/article-health.py --all --profile=release-pr       # release strict mode
bash scripts/tools/review-pr.sh 123                                      # 審核 PR #123
python3 -m pip install -r requirements-test.txt                          # 首次安裝測試依賴
python3 -m pytest tests -q                                               # 完整 Python 測試

# --- 文章分享圖 ---
npm run og:generate                                   # 有變的才畫
npm run og:generate -- --force                        # 強制全部重產
npm run og:generate -- --slug=牛肉麵                  # 產出單一文章 OG 圖
npm run og:generate -- --lang=ko                      # 只看韓文
npm run og:generate -- --versions                     # 列出版本；上線用哪一版在 scripts/core/lib/og-versions.mjs
npm run og:generate -- --version=all --slug=國安基金  # 各版本樣張，畫到 .cache/og-preview/，不碰上線的圖
OG_ENGINE=browser npm run og:generate                 # 用舊版（Chromium 截圖）
```

## 🟢 utils/ — 維護工具（偶爾使用）

| 腳本                             | 語言   | 用途                             |
| -------------------------------- | ------ | -------------------------------- |
| `check-links.sh`                 | bash   | 檢查所有內部連結是否有效         |
| `check-references.mjs`           | node   | 驗證 wikilink 引用完整性         |
| `check-translation-sync.sh`      | bash   | 檢查翻譯版本是否與中文 SSOT 同步 |
| `check-images.mjs`               | node   | 掃描缺失/未使用的圖片            |
| `fix-wikilinks.mjs`              | node   | 批次修復 wikilink 格式           |
| `fix-wikilinks-v2.mjs`           | node   | 進階 wikilink 修復（含 rename）  |
| `fix-all-frontmatter.py`         | python | 批次修復 frontmatter 格式問題    |
| `cache-images.sh`                | bash   | 快取外部圖片到本地               |
| `cache-images-v2.sh`             | bash   | 快取 v2（含 Wikimedia Commons）  |
| `cache-and-replace.py`           | python | 快取圖片 + 替換 markdown 引用    |
| `download-wiki-images.mjs`       | node   | 下載維基百科圖片                 |
| `replace-wiki-urls.py`           | python | 替換維基百科 URL 為本地路徑      |
| `replace-wiki-urls.sh`           | bash   | Shell 版維基 URL 替換            |
| `i18n-status.py`                 | python | 各語言翻譯覆蓋率統計             |
| `translation-sync-report.sh`     | bash   | 翻譯同步報告                     |
| `generate-translation-issues.sh` | bash   | 生成翻譯缺失的 GitHub issues     |
| `publish.sh`                     | bash   | 部署輔助                         |
| `test-wikilinks.mjs`             | node   | Wikilink 渲染測試                |

## ⚫ deprecated/ — 已棄用

| 腳本                     | 原因                         |
| ------------------------ | ---------------------------- |
| `fix-all-frontmatter.py` | 被 test-frontmatter.mjs 取代 |
| `fix-hub-frontmatter.sh` | 一次性修復，已完成           |
| `quick-fix-hubs.py`      | 同上                         |
| `sync-knowledge.sh`      | 被 core/sync.sh 取代         |

## 📄 根目錄檔案

| 文件                | 用途                          |
| ------------------- | ----------------------------- |
| `i18n-mapping.json` | 檔名→語言映射表（翻譯系統用） |

---

_最後更新：2026-08-13_
