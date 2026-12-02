---
title: '把部署從 GitHub Pages 搬到 Cloudflare 的規劃'
date: 2026-11-28
session: '2026-11-28-191052-cicd-speed-eval'
type: 'migration-plan'
status: '結案：2026-11-29 01:03 起正式站由 Cloudflare 送出；2026-12-02 拿掉 GitHub Pages 冷備份（§九）'
related:
  - 'reports/cicd-speed-evaluation-2026-11-28.md（§十一：為什麼要搬）'
  - 'reports/site-health-2026-11-04.md'
---

# 把部署從 GitHub Pages 搬到 Cloudflare 的規劃

哲宇 2026-11-28 深夜拍板：搬過去，先寫完整規劃再執行；帳號相關的私密資料與設定不進 repo，留在本機。

為什麼搬、優缺點與費用在 `reports/cicd-speed-evaluation-2026-11-28.md` §十一。這份只講怎麼搬。

## 一、搬完之後長什麼樣

```text
push main
   │
   ▼
GitHub Actions：prebuild → 分片建置 → URL 契約對賬          （不變）
   │
   ├──▶ Cloudflare Workers 靜態資產：只上傳變了的檔 → 上線     （新的正式站）
   │
   └──▶ GitHub Pages：整包上傳                               （改成每天一次的冷備份）
```

- 讀者看到的網址、憑證、CDN 都不變。DNS 本來就在 Cloudflare，換的只是「檔案放在哪」。
- 目標是純靜態的 Worker：只有檔案，沒有程式介入請求，所以請求不計費。

## 二、什麼放哪裡（哲宇的要求：私密與設定不進 repo）

| 東西                                            | 放哪裡                                                                                               | 進 repo？                                         |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Cloudflare 帳號 ID、Worker 名稱、網域路由       | 本機 `~/.config/taiwan-md/cloudflare/settings.env`（權限 600）；CI 用 GitHub Actions 的 secrets      | 否                                                |
| Cloudflare API 權杖（CI 部署用）                | 只在 GitHub Actions 的 secrets；本機用 `wrangler login` 的登入，不另存權杖                           | 否                                                |
| wrangler 設定檔                                 | 部署時由腳本依環境變數產生到暫存目錄，用完即丟；本機測試用的那份在 `~/.config/taiwan-md/cloudflare/` | 否                                                |
| 部署腳本（讀環境變數、產生設定、呼叫 wrangler） | `scripts/ci/deploy-cloudflare.mjs`                                                                   | 是。裡面沒有任何帳號資訊，fork 的人填自己的就能用 |
| `public/_headers`（回應標頭規則）               | repo                                                                                                 | 是。內容本來就是公開送出去的標頭                  |
| 這份規劃                                        | repo                                                                                                 | 是。不含帳號 ID、權杖、測試網址                   |
| 測試網址、帳號細節、操作紀錄                    | 本機 `~/.config/taiwan-md/cloudflare/NOTES.md`                                                       | 否                                                |

GitHub Actions 的 secrets 是加密存在 GitHub 的設定裡，不在 repo 的檔案或歷史中，fork 也拿不到。CI 要能自動部署，權杖就得放在那裡；如果連這個都不要，就只能從本機手動部署，那會失去「push 就上線」。這一點列在第七節等哲宇確認。

## 三、分階段

每一階段都有「過了才往下」的條件，前三個階段完全不碰正式網域。

### 第 0 階段：準備與第一次試傳（今晚，本機）

- [x] 本機設定目錄建好，wrangler 已登入、有部署權限。
- [x] `sitemap-0.xml` 25MB 超過單檔 25MiB 上限。在 sitemap 設定加 `entryLimit: 10000`，拆成兩份（15.8MB 與 10.5MB）。URL 契約對賬 0 dead。這個改動對 GitHub Pages 也安全。
- [x] 從本機把產物部署到 `workers.dev` 的預覽網址（帶 `X-Robots-Tag: noindex`）。第一次整份上傳 32,181 個檔，744 秒。
- [x] 量「只傳差異」：什麼都沒改再部署 27 秒；改 350 個檔 36 秒。現在 GitHub Pages 那一段約 232 秒。
- [x] 帳號方案：3.2 萬個檔上傳沒有被拒，哲宇確認已訂付費方案。

過關條件：預覽網址打得開；第二次部署的時間明顯短於現在的 230 秒。

### 第 1 階段：行為對齊（本機＋預覽網址）

GitHub Pages 預設幫忙做、Cloudflare 要自己確認的事，逐項拿預覽網址跟正式站比：

| 項目                                     | 正式站現在的行為                    | 在 Cloudflare 上怎麼做                                  |
| ---------------------------------------- | ----------------------------------- | ------------------------------------------------------- |
| `/api/*.json` 跨網域讀取                 | 帶 `access-control-allow-origin: *` | `public/_headers` 加規則                                |
| `raw/*.md`                               | `text/markdown; charset=utf-8`      | 實測；不對就在 `_headers` 指定                          |
| `.well-known/apple-app-site-association` | 回 200                              | 確認隱藏目錄有被上傳、型別正確                          |
| 不帶斜線的網址                           | 301 到帶斜線                        | `html_handling: auto-trailing-slash`，中文路徑實測      |
| 找不到的頁                               | 回自家的 404 頁、狀態碼 404         | `not_found_handling: 404-page`                          |
| 轉址                                     | 幾百個轉址小頁面                    | `_redirects` 生效後變成真的 301；確認兩者不打架         |
| `feed.xml`、`rss.xml`、sitemap           | 型別與內容                          | 實測                                                    |
| HTML 快取                                | `max-age=600`                       | 預設每次確認是否最新；`/_astro/` 這類帶雜湊的檔設長快取 |
| 安全標頭                                 | 全缺（11-04 健檢）                  | 先不加，搬完再另案處理，避免一次改兩件事                |

工具：`scripts/tools/compare-build-styles.mjs`（樣式）、URL 契約對賬、一支新的小腳本抽幾百個網址比狀態碼與關鍵標頭。

另外處理超過單檔上限的那份簡報 PDF（37.7MB，`src/i18n/about.ts` 有連結到它）：壓到 25MiB 以下，或改放別處並更新連結。試傳階段先用 `.assetsignore` 略過。

過關條件：抽樣網址的狀態碼全部一致；有差異的標頭都是預期中的（快取、伺服器名稱）。

### 第 2 階段：接上 CI，兩邊並行

- 哲宇建一把只能部署 Workers 的 API 權杖，連同帳號 ID、Worker 名稱放進 GitHub Actions 的 secrets。
- `deploy.yml` 加一個 job：建置完成後，跟 GitHub Pages 的部署同時把同一份產物部署到 Cloudflare 的預覽 Worker。secrets 沒設時這個 job 自動跳過（fork 不受影響）。
- 這樣跑幾天：每次 push 兩邊都有；正式站仍是 GitHub Pages。蒐集真實的 CI 部署時間，並每天用比對工具對一次。

過關條件：連續幾天、幾十次部署沒有失敗；CI 上的部署時間符合預期。

### 第 3 階段：切換正式網域

挑沒有活動的時段（不是開票夜這種晚上）。

1. 把同一份產物部署到正式的 Worker。
2. 把 `taiwan.md` 的路由掛到這個 Worker，移除原本指向 GitHub Pages 的 DNS 紀錄。
3. 立刻驗證：首頁、文章、阿拉伯文頁、`/api/`、404、一條轉址；跑字型閘門與 URL 契約抽樣。
4. 盯一小時的錯誤率（Cloudflare 後台）。

退回方式：把 DNS 紀錄指回 GitHub Pages（GitHub Pages 那邊一直有最新的一份）。Cloudflare 自己也能退回前 100 個版本。

### 第 4 階段：收尾

- GitHub Pages 的部署從「每次 push」改成「每天一次」當冷備份。這一步之後每次部署才真的省下那 195 秒。
- 字型閘門、`dashboard-build-perf` 這類讀部署步驟時間的儀器改讀新的 job。
- `docs/fork/` 補一段：fork 預設仍用 GitHub Pages，想用 Cloudflare 要設哪幾個 secrets。
- 把「部署後清快取」「縮短 HTML 快取」這兩個待決項關掉（搬完就不存在了）。
- 評估報告裡的佇列建議（部署包超過 1GB）一併結案。

## 四、預期的數字（都還是估計，第 0 階段會換成實測）

|                      | 現在        | 第 2 階段（並行）                 | 第 4 階段之後 |
| -------------------- | ----------- | --------------------------------- | ------------- |
| push 到正式站上線    | 495 秒      | 495 秒（正式站還是 GitHub Pages） | 約 300 秒     |
| 部署後讀者要等的快取 | 最多 600 秒 | 最多 600 秒                       | 幾乎沒有      |

## 五、風險

| 風險                               | 怎麼控制                                                                            |
| ---------------------------------- | ----------------------------------------------------------------------------------- |
| 行為跟 GitHub Pages 不一樣而沒發現 | 第 1 階段逐項比；第 2 階段並行幾天                                                  |
| 切換後出事                         | DNS 指回 GitHub Pages；Cloudflare 版本退回                                          |
| Cloudflare 一家出事整站不見        | GitHub Pages 冷備份                                                                 |
| 檔數長到 10 萬上限（現在 3.2 萬）  | 列入儀表板警示；真的接近時把 OG 圖與 raw 檔搬到 R2                                  |
| 權杖外洩                           | 權杖只給「部署這個帳號的 Workers」的權限，不給 DNS、不給帳單；只放在 GitHub secrets |
| 預覽網址被搜尋引擎當成重複內容     | 預覽部署一律帶 `noindex` 標頭；切換完成後刪掉預覽 Worker                            |
| fork 的人部署不起來                | Cloudflare 那個 job 在 secrets 沒設時跳過；GitHub Pages 路徑保留                    |

## 六、不在這次範圍

- 只重建受影響的頁（另一條線在做準備，見 `reports/incremental-build-prep-2026-11-28.md`，如果已經產出）。
- 站體瘦身（內嵌腳本外移、changelog 分頁）。搬完之後做效果更好，但不綁在一起。
- 安全標頭。

## 七、要哲宇決定或動手的

1. **CI 的權杖放 GitHub Actions secrets，可以嗎？** 它不在 repo 裡，但也不在「本機」。不放的話就沒有自動部署。
2. **訂 Workers Paid（每月 US$5）**，如果第 0 階段確認帳號還是免費方案。
3. **第 2 階段要的 API 權杖**由哲宇在 Cloudflare 後台建。
4. **第 3 階段切換的時間點**由哲宇決定。
5. 那份 37.7MB 的簡報 PDF：壓小留在站上，還是搬到別處。

## 八、進度紀錄

進度寫在這一節，帳號相關的細節寫在本機的 `NOTES.md`。

- 2026-11-28 23:40　第 0 階段開始。sitemap 拆檔完成並驗證。
- 2026-11-28 23:53　第一次整份試傳完成（744 秒）。
- 2026-11-29 00:00　第 0 階段過關：重複部署 27 秒、改 350 個檔 36 秒。
- 2026-11-29 00:10　第 1 階段：拿 26 種網址比正式站與預覽，補上 `public/_headers`（跨網域、UTF-8、長快取、iOS 通用連結）。剩下的已知差異是不帶斜線的網址回 307 而不是 301。簡報 PDF 壓到 8MB。
- 2026-11-29 00:20　第 2 階段的程式開成 PR #2097；repo secrets 已設帳號 ID、預覽 Worker 名稱、noindex 旗標。**等哲宇建 API 權杖**，CI 上才會真的跑。
- 2026-11-29 00:08　哲宇建好 API 權杖並放進 repo secrets（權杖範圍：這個帳號的 Workers 相關編輯權，網域只給 `taiwan.md`）。PR #2097 合併。
- 2026-11-29 00:22　CI 上第一次並行部署（run 46163561283）成功。Cloudflare 那一步補傳了 24,694 個檔、408 秒：本機先前上傳的那份跟 CI 建的不是同一個 commit、也不是同一台機器建的，所以大部分 HTML 的雜湊不同。這一次因此把 GitHub Pages 拖慢約五分鐘（push 到上線 807 秒）。預覽站與正式站的 `stats.json`、sitemap 清單相同。
- 2026-11-29 00:36　CI 第二次並行部署：Cloudflare 那一步補傳 253 個檔、70 秒，跟上傳 GitHub Pages 同時跑。
- 2026-11-29 00:40　抽 300 個網址比正式站與預覽站：狀態碼全同；內容唯一差異是 Cloudflare 在正式站自動插入的分析信標。
- 2026-11-29 00:45　哲宇：「切換啊，一次做到完」。不等並行期，直接進第 3 階段。
- 2026-11-29 00:55　拿掉「不收錄」旗標、設定正式網域後的那次部署：新版本上線了，但掛網域失敗，因為 `taiwan.md` 還有指向 GitHub Pages 的四筆 A 紀錄，Cloudflare 要求先刪。
- **2026-11-29 01:03　切換完成。** 刪掉四筆 A 紀錄、把 `taiwan.md` 掛到 Worker，前後 7 秒，01:03:12 起正式站由 Cloudflare 送出。切換前的 DNS 紀錄存在本機，退回時照著建回去。
- 2026-11-29 01:04　驗證：20 種網址的狀態碼、型別、快取標頭、404、轉址都對；字型閘門 3/3 通過；MCP 子網域不受影響。
- 2026-11-29 01:05　補兩件原本由 GitHub Pages 代勞的事：打開「一律使用 HTTPS」（`http://` 之前切換後會直接回 200）；`www.taiwan.md` 改由 Cloudflare 的轉址規則轉回主網域，不再經過 GitHub。
- 2026-11-29 01:10　`deploy.yml` 改成正式站的規矩：建置一完成就開始部署、先確認 validate job 通過、Cloudflare 部署失敗就是這次部署失敗。

- 2026-11-29 01:17　切換後第一次正式部署（run 46169155135）：push 到上線約 5.7 分；Cloudflare 那一步補傳 177 個檔、72 秒。切換後到上午共 6 次部署，Cloudflare 那一步沒有失敗。
- 2026-11-29 10:27　收尾（PR #2099）上線：GitHub Pages 改成每天台北 04:30 與手動觸發時才更新的冷備份；分析信標寫回版面（token 走 repo 變數 `PUBLIC_CF_BEACON_TOKEN`），正式站頁面已帶信標；字型閘門改掛在 build 後面。

### 要記得的代價

動到版面或共用元件的部署，會讓兩萬一千頁全部變，Cloudflare 要重傳全部。PR #2099 那次 Cloudflare 那一步花了 287 秒（平常約 70 秒），整次部署 9 分鐘。這類部署約佔一成。站體瘦身（把每頁重複的內嵌腳本搬成外部檔）做完之後會好一些，因為每頁要傳的量變小。

### 切換後還沒做的

- Worker 的名字還叫「preview」，純粹是名字，之後可以改。
- `dashboard-build-perf` 讀的是 Build 步驟的時間，不受影響；但「push 到上線」的定義變了（現在是 build job 完成），報表要跟著改。
- Cloudflare 後台是否重新收到信標的資料，還沒進後台看。
- 排程那次備份跟一般 push 共用同一個併發群組，剛好有人 push 時會被取消，當天的備份就不更新。

## 九、結案：拿掉 GitHub Pages 冷備份（2026-12-02）

哲宇 12-02：「GitHub Pages 只剩每天一次的冷備份 -> 這好像也不必要了，如果功能都正常的，那就拿掉這個機制交給 cloudflare 就好」。

**拿掉之前先驗功能**（12-02 上午，對正式站 `https://taiwan.md` 實測）：

- 首頁、中文路徑文章（`/people/黃仁勳/`）、`/history/`、12 語首頁（en ja ko es fr de pt vi id hi ar ru）全部 200。
- 不存在的網址回 404，內容是自家的 404 頁；不帶斜線的網址 307 到帶斜線。`http://` 與 `www.` 都 301 回 `https://taiwan.md/`。
- 轉址兩層都通：meta-refresh 小頁（如 `/food/台灣豆漿與早餐店/`）指到的目標回 200；`public/_redirects` 這次搬家後才開始被讀，268 條規則逐條打過，全部 301 到會回 200 的頁面。
- `sitemap-index.xml`、兩份分檔、`feed.xml`、`rss.xml` 型別是 XML；`/sitemap.xml` 由 `_redirects` 301 到 sitemap-index。
- `/api/*.json` 是 `application/json; charset=utf-8`、帶 `access-control-allow-origin: *`；`llms.txt`、`robots.txt` 是 UTF-8 純文字；iOS 通用連結檔是 JSON。
- 分析信標的 script 標籤在頁面上（`static.cloudflareinsights.com/beacon.min.js`）；Cloudflare 後台有沒有收到資料沒進後台看。
- `deploy.yml` 11-30 以來的 10 次 run：9 次成功（7 次 push、2 次排程），1 次被下一次 push 取代而取消；9 次成功的 log 都有 `[deploy-cloudflare] 完成`（59～87 秒），字型閘門 9 次都過。

**驗出一項不正常、先修掉才拆**：譯文的 raw 檔在語言前綴底下（`/en/raw/`、`/ja/raw/`、`/ko/raw/`），`_headers` 只寫了 `/raw/*`，這些路徑只回 `text/markdown`、沒有 charset（GitHub Pages 原本會帶）。補一條 `/:lang/raw/*`（`191a7d73bc`），部署後重驗。

**拿掉了什麼**：`deploy.yml` 的每日排程、`pages: write` 與 `id-token: write` 權限、打包與上傳 artifact 兩步、整個 `deploy`（GitHub Pages）job。workflow 改名 Deploy to Cloudflare；併發群組名 `"pages"` 刻意不改（改名那一次舊群組的部署不會被取消，較舊的 commit 可能較晚部署完）。現在每次 run 是 build（內含 Cloudflare 部署）、validate、font-gate 三個 job。

**退回的路變了**：

- 小問題：Cloudflare 自己能退回前 100 個版本。
- 整個退回 GitHub Pages：冷備份那一版的 job 在 `191a7d73bc` 的 `deploy.yml` 裡，照抄回來、手動觸發一次讓 Pages 有最新的一份，再把本機存的四筆 A 紀錄建回 DNS。拿掉之後 GitHub Pages 上的內容會停在最後一次排程（12-02 台北 04:40 那次，commit `e4b38eca7c`）並逐漸過時，不能當成「隨時可切」的備援。

**fork 的路徑跟原規劃不同了**：第五節風險表寫「GitHub Pages 路徑保留」、第 4 階段寫「fork 預設仍用 GitHub Pages」，這兩句從 11-29 起其實就已經不成立（GitHub Pages 只在排程時部署，而 fork 預設不跑排程），12-02 之後更是完全沒有。沒設 Cloudflare secrets 的 fork 現在每次 run 都是綠的，但什麼都沒部署出去。要不要替 fork 留一條 GitHub Pages 的路，留給哲宇決定。

**帳號與網域層，沒有動**（要哲宇自己處理）：repo 的 Pages 設定還開著（來源 workflow、自訂網域 `taiwan.md`、強制 HTTPS）、`github-pages` environment 還在、`public/CNAME` 還在。目前 `frank890417.github.io/taiwan-md/` 會 301 到 `taiwan.md`。哲宇 12-02 決定：Pages 設定先留著不關。
