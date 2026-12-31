## 📝 這個 PR 做了什麼？

<!-- 簡短描述你的改動 -->

## 📁 變更類型

- [ ] 📄 新增文章
- [ ] ✏️ 修改/更新現有文章
- [ ] 🌐 翻譯（zh-TW → 目標語言）
- [ ] 🐛 修復錯誤（事實更正、錯字、連結失效）
- [ ] 💻 技術改動（程式碼、樣式、設定）
- [ ] 📚 文件更新（README、CONTRIBUTING 等）

## ✅ 自我檢查

- [ ] 文章有完整的 frontmatter（title, description, date, tags, category；About 以外的 zh-TW 文章另需 subcategory）
- [ ] `category` 用英文 + 對齊路徑（canonical：About / Art / Culture / Economy / Food / Geography / History / Lifestyle / Music / Nature / People / Politics / Society / Technology — 不要用 `Infrastructure` / `transportation` 這類非 canonical 名稱）
- [ ] 翻譯檔有 `translatedFrom: 'Category/中文檔名.md'`，且指向存在的 zh-TW 原文
- [ ] `author: 'Taiwan.md Contributors'`（不要寫 'Manus AI' / 'ChatGPT' / 'Claude' / 'Semiont' / 'Taiwan.md'）
- [ ] `featured: false`（featured 由維護者統一管理，請勿設為 true）
- [ ] **腳註用 canonical 格式**：`[^N]: [標題](URL) — 至少 10 字描述`（不要用 APA `Author. (date). Title. URL.` 或中文〈〉標點 — 維護者會跑 `bash scripts/tools/footnote-format-fix.sh --apply` 自動轉換，先按 canonical 格式寫可省一輪 polish）
- [ ] 內容有附上可查證的參考資料來源（不要寫「可參考相關文獻」這類 vague 引用）
- [ ] 沒有抄襲或版權問題
- [ ] 在本地 build 測試通過（`npm run build`，非必要但建議）

## 🎨 如果動到樣式（非內容 PR 才需要）

- [ ] 沒有 hardcode 新的 hex color — 用 `var(--token)` 或 Tailwind 任意值（`bg-[#xxxxxx]`）
- [ ] 優先 inline Tailwind 工具類；scoped `<style>` 只在重複 pattern、JS 狀態機、`:global()`、或 CSS 變數 state machine 時使用
- [ ] 沒有新增 `@layer components`、`@apply`、或 `@theme` bridge —— Phase 7 刻意移除它們
- [ ] 如果刪掉 class 的 markup，同一個 commit 也把對應 scoped rule 刪掉
- [ ] 參考 [`docs/refactor/DESIGN.md`](../docs/refactor/DESIGN.md) 的 decision tree 確認策略

## 🔗 相關 Issue

<!-- 如果有相關 issue，請填入 #issue編號 -->

Closes #

## 📸 截圖（如果是視覺改動）

<!-- 可選：貼上前後對比截圖 -->

> 新文章或大幅改寫請先看 [投稿標準](../blob/main/docs/editorial/SUBMISSION-STANDARD.md)。正文須引用至少 5 條有效腳註，涵蓋至少 5 個不同網站。2,000 個中文字、6 節、20 段、含封面 1 張圖與文風分數只作提醒。無圖可投，有圖請附圖檔、出處與授權。
