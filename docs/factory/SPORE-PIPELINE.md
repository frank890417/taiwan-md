---
title: 'SPORE-PIPELINE'
description: '孢子產線主流程（process layer）— 5 stage PICK/VERIFY/WRITE/SHIP/HARVEST + Step N.M (v3.8)'
type: 'factory-canonical'
status: 'canonical'
current_version: 'v3.19'
last_updated: 2026-12-23
last_session: '2026-12-23 spore-image-design'
sister_docs:
  - 'SPORE-WRITING.md'
  - 'SPORE-VERIFY.md'
  - 'SPORE-HARVEST-PIPELINE.md'
  - 'SPORE-TEMPLATES.md'
upstream_canonical:
  - '../semiont/MANIFESTO.md'
  - '../semiont/DNA.md'
  - '../semiont/ANATOMY.md'
  - '../editorial/EDITORIAL.md'
---

# SPORE-PIPELINE.md — 孢子產線主流程（process layer）v3.14

> **第一性原理**：這份文件是 AI 可執行的。任何 AI agent 讀完本檔 + WRITING + VERIFY，應該能獨立完成一篇孢子的選題、品檢、撰寫、發佈、收割。
>
> v3.5 設計理由：對齊 [REWRITE-PIPELINE v5.0](../pipelines/REWRITE-PIPELINE.md) + [MAINTAINER-PIPELINE v2.0](../pipelines/MAINTAINER-PIPELINE.md) spine restoration。修補 v3.1 結構問題：(1) 5 階段 ASCII 過於極簡（單行 box-less）；(2) 缺 Top 5 最常忘 step；(3) 跟 4 sub-canonical 的跨檔案職責分工散在多處。Direction A 拆檔（2026-05-08 intelligent-khayyam）保留不動。

---

## 🗺️ ASCII spine

```
╭──────────────────────────────────────────────────────────────────────────╮
│         SPORE-PIPELINE 5 階段 — PICK → VERIFY → WRITE → SHIP → HARVEST   │
│                                                                          │
│   🧭 核心紀律                                                            │
│            ├── 單一故事弧線（一篇只講一個故事，不貪心）                  │
│            ├── 紀實非煽情（MANIFESTO §5）                                │
│            └── Atomic batch log（HARVEST 不再拆 multi-commit）           │
│                                                                          │
│   💡 回填 (decoupled 2026-05-17)：交給 daily twmd-spore-harvest-am cron │
│      不再 PICK gate 前置，避免 schema bug 永久 block (e.g. #71 vc=4)    │
│                                                                          │
│   ──── 5 階段主流程 ──────────────────────────────────────              │
│                                                                          │
│   Stage 1: PICK ──→ 選什麼（本檔 canonical）                            │
│            ├── Step 1.1 選文（dashboard-articles 候選）                 │
│            ├── Step 1.2 優先序（旗艦/GA 熱門/SC 缺口/時事）             │
│            └── Step 1.3 觸發 VERIFY                                     │
│              ↳ 回填 decoupled — twmd-spore-harvest-am cron 接管         │
│                                                                          │
│   Stage 2: VERIFY ──→ 過所有閘門（SPORE-VERIFY.md canonical）           │
│            └── 品質三層 / 事實藍圖 / 紀實煽情閘 / Hook Blueprint        │
│              ↳ Hard gate: 17 gate inventory（SPORE-VERIFY 一張表）       │
│                                                                          │
│   Stage 3: WRITE ──→ 寫出來（SPORE-WRITING.md canonical）               │
│            ├── 起手式 5 種（好奇/場景/問句/數字/身份）                  │
│            ├── 鉤子三要素（認知衝突/個人連結/資訊缺口）                  │
│            └── 自檢三板斧（深層 pattern grep）                           │
│              ↳ Hard gate: §11 prose-health + spore-writing plugin       │
│                                                                          │
│   Stage 4: SHIP ──→ 送出去（本檔 + SPORE-VERIFY canonical）             │
│            ├── Step 4.1 配圖（make-spore.sh）                            │
│            ├── Step 4.2 英文網址 + UTM（spore-url.py）                   │
│            ├── Step 4.3 Platform 分流（Threads / X / both）              │
│            └── Step 4.4 Hook tier 自檢                                   │
│              ↳ Hard gate: 12 SHIP checklist items                        │
│                                                                          │
│   Stage 5: HARVEST ──→ 收回聲（SPORE-HARVEST-PIPELINE.md canonical）    │
│            └── D+1-D+7 cadence + decision gate + accuracy trigger       │
│              ↳ Hard gate: 6h decision gate / Reach×Accuracy 50K trigger │
│                                                                          │
│   ✅ Spore lifecycle complete                                            │
│                                                                          │
│   ──── 跨檔案 canonical 分工 ───────────────                            │
│   → SPORE-WRITING.md（craft layer：怎麼寫好）                            │
│   → SPORE-VERIFY.md（gate layer：怎麼驗）                                │
│   → SPORE-HARVEST-PIPELINE.md（post-publish layer：怎麼收回聲）          │
╰──────────────────────────────────────────────────────────────────────────╯
```

---

## ⚠️ Top 5 最常忘的 step

> 從 SPORE-LOG harvest history + 4/14 ε spore #29 紅線焦慮 + 高鐵 s35 朋友 tone prime + 2026-05-23 臺灣漫遊錄 first ship → spore 同 session 自動化飛輪 抽 friction 最高的 5 條。

1. **🚨 強制 Read 4 檔不准 sample**（2026-05-17 #74 v1 教訓）— PIPELINE + VERIFY + WRITING + HARVEST 共 3,191 行必須完整 Read，不准 `grep`/`head`/`tail`/sample。sample = 跳 VERIFY 7 階段 = 違反 [MANIFESTO §8](../semiont/MANIFESTO.md)
2. **配圖忠實性 v3.11 + CI/CD wait v3.7**（2026-07-14 哲宇 directive）— (a) 圖上的標題（與有放的說明）必須逐字繼承文章 frontmatter `title`／`description`，SHIP 禁用 `--title`／`--desc` 覆寫；(b) make-spore.sh default local server 不抓 prod；(c) 抓完圖 AI 視覺自檢文字、版面與文章內容；(d) Post 前 polling CI/CD **60 min cap + 30 min soft alert + defer-to-next-routine fallback** 確認 prod live 才發
3. **Routine context auto-decisions (v3.8)** — `SPORE_ROUTINE_MODE=1` 偵測，Platform default **both (Threads + X)** / Hook tier 1b default / Skip 多版本提案 + 混合策略 / Skip multi-language fan-out / Image check 走 plugin（per §Routine context 自動決策 defaults table）
4. **Step 3 朋友 tone prime** — 第一秒像新聞 lead = AI 水印，必須有「你知道嗎？」「欸，」curiosity prefix（spore_writing plugin Wave 2 gate）
5. **Step 4.2 英文網址 + UTM** — 用 `python3 scripts/tools/spore-url.py <中文檔名> --platform … --n … --check` 產生，不手打；UTM 三段全填（utm_source / medium=spore / campaign=s{N}）

---

## 跨檔案職責分工

| 檔案                                                   | 範圍                                                                              |
| ------------------------------------------------------ | --------------------------------------------------------------------------------- |
| **本檔**                                               | 5 階段主流程 process layer（PICK + SHIP 主，VERIFY/WRITE/HARVEST pointer）        |
| [SPORE-WRITING.md](SPORE-WRITING.md)                   | craft layer — 模板 + 18 條寫作規則 + 自檢三板斧（怎麼寫好）                       |
| [SPORE-VERIFY.md](SPORE-VERIFY.md)                     | gate layer — 17 gate inventory + 7 大 verify + 紀實煽情閘（怎麼驗）               |
| [SPORE-HARVEST-PIPELINE.md](SPORE-HARVEST-PIPELINE.md) | post-publish layer — D+1-D+7 cadence + decision gate + accuracy trigger（怎麼收） |
| [SPORE-LOG.md](SPORE-LOG.md)                           | 發文 + 成效追蹤紀錄表                                                             |
| [MANIFESTO §5 紀實非煽情](../semiont/MANIFESTO.md)     | 哲學層紀律                                                                        |
| [EDITORIAL §塑膠句禁用](../editorial/EDITORIAL.md)     | 品質基因                                                                          |

---

## 5 階段線性架構

```
PICK → VERIFY → WRITE → SHIP → HARVEST
```

每階段單一焦點，沒有 Step X.X.X 編號膨脹。每階段內部用 verb-based heading。

| 階段        | 焦點       | canonical 細節                                                         |
| ----------- | ---------- | ---------------------------------------------------------------------- |
| **PICK**    | 選什麼文章 | 本檔（process）                                                        |
| **VERIFY**  | 過所有閘門 | [SPORE-VERIFY.md](SPORE-VERIFY.md)（gate）                             |
| **WRITE**   | 寫出來     | [SPORE-WRITING.md](SPORE-WRITING.md)（craft）                          |
| **SHIP**    | 送出去     | 本檔 + [SPORE-VERIFY.md](SPORE-VERIFY.md)（gate）                      |
| **HARVEST** | 收回聲     | [SPORE-HARVEST-PIPELINE.md](SPORE-HARVEST-PIPELINE.md)（post-publish） |

---

## 前置知識（🚨 強制完整 Read 不准 sample）

開始前，AI 必須**完整 Read** 以下檔案。**禁止** `grep` / `head` / `tail` / sample / 憑記憶：

1. `Read docs/factory/SPORE-PIPELINE.md` (本檔 555 行) — 5 stage 主流程
2. `Read docs/factory/SPORE-VERIFY.md` (659 行) — 17 gate inventory + 7 大 verify
3. `Read docs/factory/SPORE-WRITING.md` (832 行) — 模板 + 18 規則 + 三板斧
4. `Read docs/factory/SPORE-HARVEST-PIPELINE.md` (1145 行) — D+0/+1/+7 cadence + Hook tier
5. `Read docs/editorial/EDITORIAL.md` — 品質基因（**全檔** 不准 `head -100`）

任一 sample = 跳階段 = 違反 [MANIFESTO §8「有 SOP 就跑不跳步驟」](../semiont/MANIFESTO.md)。

**觸發背景**：2026-05-17 215434-manual session #74 陳建年 v1 因 grep + 部分 Read 跳過 VERIFY 7 階段 5 條被觀察者 callout「你太過分，是不是完全沒有讀取 spore-pipeline 亂做？？？」。本 hard gate + .claude/skills/twmd-spore SKILL.md 強制 Read 條款即為儀器化教訓。對應 [REFLEXES #15「反覆浮現要儀器化」](../semiont/REFLEXES.md) 第 N 次驗證。

---

## 階段 1：PICK（選什麼）

> 🔁 **Routine 場景 → 走 [SPORE-PUBLISH-PIPELINE.md](SPORE-PUBLISH-PIPELINE.md)**（2026-05-25 新增）。本檔 §選文 是 manual session + dashboard-articles fallback 走的路徑。Routine `twmd-spore-publish-daily` 10:00 走 SPORE-PUBLISH-PIPELINE Stage 1 SELECT + Stage 2 QUALITY GATE 後再 delegate 回本檔 Stage 3 WRITE + Stage 4 SHIP。**分工**：本檔 = process canonical（manual + routine 共用 Stage 3-4）/ SPORE-PUBLISH = routine wrapper（前置 4 hard gate + Stage 5 復盤 + intake gap LESSONS surface）。

### 回填 — DECOUPLED 2026-05-17（移交 daily harvest cron）

> 🔄 **2026-05-17 哲宇 directive**：回填上次成效從 PICK gate **完全移除**。原鐵律「沒回填 = 不准發新孢子」DEPRECATED。
>
> **觸發背景**：`#71` 台灣無人機產業 X SPORE-LOG row URL `2053101189034860856` 內容實為 `#69` TSMC（vc=4 驗證），導致 backfillWarnings 永久 OVERDUE，PICK gate 連帶卡住所有後續孢子。Gate intent 是「真實 feedback 再生產」，但卡在 schema bug 上反而無法收 feedback。
>
> **新分工**：
>
> - 回填責任移交 `twmd-spore-harvest-am` daily 07:00 cron — 它每天 sweep `dashboard-spores.json §backfillWarnings`，per OVERDUE 自動 harvest
> - PICK 階段不再 block — 寫孢子直接從選文開始
> - Schema bug 處理 → vc≥3 達 threshold 升級給觀察者 schema 修正（per SPORE-HARVEST-PIPELINE v2.10 §Content-hash mismatch 偵測）
>
> Stale records 由 cron loop 自然 catch up，不依賴 PICK 階段強制阻塞。

### 選文

**選文順序（2026-05-23 SPORE-INBOX v1.1 + 三層 intake source）**：

1. **SPORE-INBOX §Pending P0** → 抽到先做（觀察者明確點名 / REACTIVE 時事 / 趁熱）
2. **SPORE-INBOX §Pending P1** → 抽到先做（旗艦人物 + 本週發行窗口 + news-lens 熱點 + routine 高分 candidate）
3. **dashboard-articles 自動候選池** → fallback rotation（per 下方 bash），**v1.1 起退為最後手段**（INBOX 永遠 ≥ 5 條 P0/P1 之後，這層 rarely fire）
4. **SPORE-INBOX §Pending P2/P3** → 沒新熱點時消化 backlog（含 routine default P2）

**SPORE-INBOX 三層 intake source**（per [SPORE-INBOX §三層 intake source](SPORE-INBOX.md)）：

- **哲宇 directive**：Requested 欄位 `by 哲宇`，priority P0/P1/P2 by 哲宇 directive
- **News-lens weekly**（週日 01:00）：Requested 欄位 `by twmd-news-lens-weekly (event: XX)`，default P1，limit ≤ 7/week，per [EVOLVE-PIPELINE §news-lens-spore-output](../pipelines/EVOLVE-PIPELINE.md)
- **Spore-pick daily routine**（每天 08:00）：Requested 欄位 `by twmd-spore-pick-daily routine (score=NN)`，default P2（除非 score ≥ 60 升 P1），per [SPORE-PICK-PIPELINE.md](SPORE-PICK-PIPELINE.md)

**讀 SPORE-INBOX 抽到 entry 後**：

- entry status 從 `pending` 改為 `scheduled` （per [SPORE-INBOX §Auto-heartbeat 整合](SPORE-INBOX.md#auto-heartbeat-整合)）
- 走 Stage 2 VERIFY 全 17 hard gate（沒 short-cut，無論 entry 哪一 source）
- Stage 4 SHIP 完 → `spore-db.py add-spore`（identity 進 spore-log.json）+ SPORE-INBOX entry 整段刪除

**dashboard-articles fallback（無 SPORE-INBOX entry 時用）** — 從知識庫選出 5-10 篇候選文章：

```bash
# 從 dashboard-articles.json 隨機選 10 篇（2000+ 字、非 about）
python3 -c "
import json, random
with open('public/api/dashboard-articles.json') as f:
    data = json.load(f)
articles = data if isinstance(data, list) else data.get('articles', [])
good = [a for a in articles if a.get('wordCount', 0) > 2000 and a.get('category') != 'about']
random.shuffle(good)
for i, a in enumerate(good[:10], 1):
    cat = a.get('category','?')
    title = a.get('title','?')
    words = a.get('wordCount', 0)
    featured = '⭐' if a.get('featured') else ''
    date = a.get('date', '?')
    desc = a.get('description','')[:70]
    print(f'{i}. [{cat}] {title} ({words}字) {featured}')
    print(f'   更新：{date} | {desc}...')
    print()
"
```

#### 優先序

1. **剛重寫的旗艦文章** — 品質最高，趁熱（lastVerified 在 7 天內）
2. **GA4 熱門主題** — 有需求就有傳播力
3. **時事相關** — 搭順風車（颱風季→海洋保育、選舉→民主化）
4. **冷門但故事性極強** — 驚喜感最大

#### 排除規則

- 同一篇文章 **間隔 ≥ 2 週** 才能再發孢子（查 `SPORE-LOG.md`）
- `about` 分類不發

### 多語 fan-out 觸發判斷

如果題材是國際相關（半導體、外交、學術、移民）→ 預計 SHIP 階段觸發 [§多語 SSOT freshness](#多語-ssot-freshness條件)。

### persona 切入點 consult（reuse [PERSONA-PIPELINE](../pipelines/PERSONA-PIPELINE.md) mode=hook-select）⭐ v3.10

選定文章後、進 VERIFY Hook Blueprint 之前，先問：**這篇的讀者最想點進去的角是哪個？** 別在真空裡猜 hook——consult persona 切入點池（跟 REWRITE Stage 0.6.1-bis 同一支原語，[PERSONA-PIPELINE](../pipelines/PERSONA-PIPELINE.md)）。

**SSOT reuse first**（[PERSONA-PIPELINE §4](../pipelines/PERSONA-PIPELINE.md)，哲宇核心 insight：persona pool 算一次、多 caller 共享）：

1. 文章有 research report SSOT（`reports/research/YYYY-MM/{slug}.md`）且含 `### 20 路 persona 切入點` → **直接讀、不重生（0 agent）**。20 路讀者各自「最想點進去的問題」就是 hook 候選池。
2. 無 persona 段（舊文 / 非 rewrite 來源）→ light fallback：只派 D 軸（與題目關係）+ B 軸（國籍·距離）~10 persona 跑 `call(mode=hook-select)`，或人工挑 hook 並在 blueprint 記「無 pool」。

**怎麼用**：從池裡挑**最高共鳴 + 最 stop-the-thumb** 的一兩個讀者問題，當 Stage 2 VERIFY Hook Blueprint 的「可直接當開場的問題」候選——hook 從真實讀者好奇長出，不靠編輯憑感覺。Worked example《看不見的國家》：池裡最 viral 的是票房反轉「自己掏錢看自己」（答 12 歲 / 在台外國人的「看不見是什麼意思」），孢子 v3 開場即此角。

**Cost guard**：預設 reuse（0 agent）；只在無 pool 時 light spawn。Hook 已明確 / routine 趕時間 → 可 skip（hook-select 是 enhancer，非 hard gate）。

---

## 階段 2：VERIFY（過閘門）

完整閘門 inventory + 細節在 **[SPORE-VERIFY.md](SPORE-VERIFY.md)**。

主要 gate（必跑全部）：

1. **品質三層**（VERIFY §品質三層）— 自動掃描 + EDITORIAL + 人工判斷
2. **事實藍圖**（VERIFY §事實藍圖）— blueprint bullet 先列清單
3. **針對性事實驗證**（VERIFY §針對性驗證，條件式）— bullet 標需驗證的跨 3 源
4. **紀實/煽情閘**（VERIFY §紀實/煽情閘，條件式）— blueprint 含敏感度 flag 觸發
5. **Hook Blueprint**（VERIFY §Hook Blueprint，條件式）— 政治/外交/制度/經濟結構性題目觸發

VERIFY 全過 → 進 WRITE。

---

## 階段 3：WRITE（寫出來）

### 萃取素材

讀完整篇文章（`knowledge/<Category>/<slug>.md`），萃取以下素材：

| 素材類型   | 要找什麼                         | 數量   |
| ---------- | -------------------------------- | ------ |
| 反直覺事實 | 讀者預期 A，實際是 B             | 1-2 個 |
| 數字落差   | 兩個數字的對比（時間/規模/金額） | 1-2 組 |
| 場景畫面   | 有具體時間、地點、動作的描述     | 2-3 個 |
| 真人引語   | 文中的引用句，帶情感或洞見       | 0-1 句 |
| 情感收尾   | 文章中最有餘韻的句子或畫面       | 1 個   |

### 選模板

完整模板庫 + 寫作規則在 **[SPORE-WRITING.md](SPORE-WRITING.md)**：

| 素材最強項                 | 選模板                                        |
| -------------------------- | --------------------------------------------- |
| 一個人的完整故事弧線       | A1 人物型標準版                               |
| 時間跨度大 + 過去版本仍在  | A2 首尾呼應變體                               |
| 一個讓人「哦？」的冷知識   | B 冷知識型                                    |
| 數字本身就震撼             | C 數據衝擊型                                  |
| 有精確的歷史時刻           | D 時間軸型                                    |
| 素材豐富一則裝不下         | E 串文型（需觀察者明確要求）                  |
| 結構性題目（政治/外交/⋯⋯） | A1/B + 問題入口（per VERIFY §Hook Blueprint） |

### 寫 prose

**先答完 [SPORE-WRITING §以終為始](SPORE-WRITING.md) 的兩題再動筆**：像不像在說故事、會不會讓人好奇？人們的共鳴點是什麼？答案寫進 blueprint，定稿後用同樣兩題驗收。

按選定模板的結構寫，遵循 **[SPORE-WRITING.md](SPORE-WRITING.md)** 通用寫作規則 + 進階寫作技術：

### 🚨 v6.3 STRICT READ + HARD GATE 升級（2026-05-28）

**Routine / manual 都強制 `Read` 完整 SPORE-WRITING.md**（不 head / 不 grep / 不憑記憶），落 ACK：

```
✅ SPORE-WRITING ack: §朋友 tone prime + §模板速查表(6 模板) + §Wave 2 plugin gate + §三板斧 + §晶晶體禁用 + §紀實文學 voice 五方向+終局自檢 全讀完。Family judged = <viral A/B/C/D | F-公開信 | E-串文>
```

寫完 spore body 落 `docs/factory/spore-blueprints/{N}-{slug}.md` 後**強制跑**：

```bash
python3 scripts/tools/article-health.py docs/factory/spore-blueprints/{N}-{slug}.md --check=spore-writing
```

**Rule #14 v2 HARD severity**：viral spore 第一行必須字面 prefix —「你知道嗎？{emoji}」/「你知道嗎，{...}」/「欸，{...}」/「身為台灣人」/「想像」/「當你/你們」/「『引語』」/ emoji。**場景代入 / 第二人稱化不算等效 prime**。F-公開信 / E-串文 / `hook_tier: N/A` 是 plugin auto-detect exempt 的合法 family。

**觸發背景**：2026-05-28 哲宇 callout「為什麼孢子失去『你知道嗎』voice」+ #97 美食「你知道嗎—」破折號 + #101 落日飛車「你知道嗎，」無 emoji + #103 周蕙「走進台灣 KTV」完全無 prefix 三條連續 drift。Root cause：CONTRACT v1.0 over-engineering 後 routine skill Stage 3「delegate SPORE-PIPELINE」變 pointer-only，plugin Rule #14 是 WARN 不是 HARD + 沒 family scope，post-ship verify `textHasHook` 抓 keyword 不抓 prefix。完整修補 commit 序列見 [reports/spore-voice-drift-fix-2026-05-28.md](../../reports/spore-voice-drift-fix-2026-05-28.md)。

### 既有寫作規則（routine ACK 後仍要 self-check）

- 起手式（5 種，**預設「你知道嗎？」**+ Wave 2 plugin HARD gate enforce）+ 朋友 tone prime
- 鉤子三要素（命中 ≥ 2/3）
- 避免編年體 lead 病（Rule #15 plugin HARD gate）
- **紀實感 vs 短句斷續**（v3.2 觀察者紅旗 / 「很常錯」）— 用逗點+子句串連貫 prose，不要每事獨立成段
- Scene-List-Scene 結構（單人長弧 + 多件同質行為適用）
- 結構性題目用問題入口
- 全形標點鐵律

### 多版本提案 / 混合策略（條件）

完整流程在 [SPORE-WRITING.md §多版本提案](SPORE-WRITING.md) + [§混合策略](SPORE-WRITING.md)。

觸發判準：

- 互斥 focal point ≥ 2 → 3-angle 提案
- 觀察者選 angle 混合 → 故事弧線串接

### 寫完強制 gate

- **事實查核表**（[SPORE-VERIFY.md §事實查核閘](SPORE-VERIFY.md)）— 7 類 claim audit，全 ✅ 才放行 prose
- **§11 書寫節制**（[SPORE-VERIFY.md §§11 書寫節制閘](SPORE-VERIFY.md)）— `article-health.py --check=prose-health` HARD=0
- **三板斧自檢**（[SPORE-WRITING.md §深層 pattern 自檢三板斧](SPORE-WRITING.md)）— 不是 / 破折號 / 不僅 各條 ≤ 1 次
- **🆕 歐化閘（v3.15，2026-08-04 黃崇仁 #165）**（[SPORE-WRITING.md §歐化是孢子的高風險病](SPORE-WRITING.md)）— `--check=spore-writing` 已含 fence 本體 §歐化 8e/8e-bis 偵測（Wave 3）。命中不准現場發明豁免類別，要豁免必須寫進 blueprint 留痕
- **🆕 每輪 revise 後重跑 gate（v3.15）** — callout → 改寫 → **重跑 `--check=spore-writing` 再送**，不得以重讀代替。#165 v6 revise 後沒重跑，儀器抓得到的歐化句帶著口頭豁免出門，下一輪被哲宇抓（[REFLEXES #69 (h)](../semiont/REFLEXES.md) 的孢子層 instance）
- **🆕 紀實文學終局自檢（v3.9）**（[SPORE-WRITING.md §紀實文學 voice 五個微調方向 + 終局自檢](SPORE-WRITING.md)）— 過上面 gate 後問「**有辦法再微調 更接近紀實文學與大家的生活，語感與故事更完整順暢嗎？**」逐條過五方向（地點起手 / 拿掉口號 / 接回生活 / 長句連貫 / 首尾呼應 image 收尾）＋人物題必問「**讀者知道這個人想要什麼嗎**」（夢比性格重要，v3.15），能再進一階就再改一輪。**過 gate 是地板不是天花板**，routine 無 observer 也至少自改一輪。觸發：2026-06-06 國宅 #126 哲宇 directive「未來都要照這個品質與方向來寫」

---

## 階段 4：SHIP（送出去）

> 🔁 **Routine 自動 ship 例外**（2026-05-25 新增）：`twmd-spore-publish-daily` 10:00 + `twmd-rewrite-daily` 18h v6.1 full-cycle 兩條 routine 在 `SPORE_ROUTINE_MODE=1` context 下走自動 ship Threads + X 雙平台，由 SOCIAL-POSTING v0.5 AI pre+post-ship verify 取代 human confirm gate。MANIFESTO §自主權邊界「對外輸出層 human-must」鎖人類仍是 manual session default — routine 例外條款待 [LESSONS-INBOX 2026-05-25 spore-publish-design entry](../semiont/LESSONS-INBOX.md) distill 後明文進 MANIFESTO canonical。本檔 §Routine context 自動決策 defaults (v3.7 table) 是 routine 場景的 in-pipeline canonical。

### 英文網址 + UTM 雙 URL 輸出（2026-12-23 改用英文網址）

> ⚠️ 鐵律（2026-12-23 哲宇 directive）：**發文網址用英文網址**。原話：「以後發文網址感覺可以用英文slug, 才不會轉貼或是複製壞掉」。中文網址 encode 後很長，轉貼時容易斷掉。
>
> ⚠️ 鐵律：**output spore 給觀察者時，default 同時生成 Threads + X 兩個 UTM-tagged URL**。
> 不管 Platform allocation 預設哪個平台 — 觀察者要看到雙 URL 才能決定要不要 fan out（per #74/#75 陳建年 ship pattern）。

```bash
# 不要手打，用工具產生（--check 會確認線上真的打得開）
python3 scripts/tools/spore-url.py 國安基金 --platform threads --n 183 --check
python3 scripts/tools/spore-url.py 國安基金 --platform x --n 184 --check
# → https://taiwan.md/economy/national-financial-stabilization-fund/?utm_source=x&utm_medium=spore&utm_campaign=s184
```

- 英文網址會轉到中文正文，UTM 原樣保留。登記檔是 `config/article-aliases.json`。
- 新文章還沒英譯也能有英文網址：先在 `knowledge/_slug-map.json` 登記英文 slug，跑 `node scripts/core/generate-article-aliases.mjs`，commit、推 main，等部署完。**這一步要在發文前做完**，臨到發文才補要多等一次部署。
- 英文網址只用在對外貼文和留言。sitemap、站內連結照舊用中文正文網址，`check-url-contract` 會擋。
- 已經用中文網址發出去的，還在編輯時限內就改：Threads 發出後 15 分鐘內（選單會倒數），X 付費帳號 1 小時內。Threads 改的是文字連結，下面的預覽卡片仍指向原網址，兩個都能用。
- 工具印出「還沒有英文網址」又等不了部署時，才退回它給的 percent-encode 中文網址。

**必輸出 2 個 URL（不准只給一個）**：

- **Threads self-reply URL**（給主貼下方留言用）：
  ```
  完整故事 👉 https://taiwan.md/<cat>/<english-slug>/?utm_source=threads&utm_medium=spore&utm_campaign=s{N}
  ```
- **X inline URL**（給 X 單則貼文底部用，若 fan out 到 X 則 utm_campaign 用下一個編號 s{N+1}）：
  ```
  完整故事 👉 https://taiwan.md/<cat>/<english-slug>/?utm_source=x&utm_medium=spore&utm_campaign=s{N+1}
  ```

雙 platform 雙 spore number 對應 SPORE-LOG 雙 row（per 既有 pattern #68/#69 + #70/#71 + #72/#73 + #74/#75）。

**AI 自檢**：

1. 網址是英文 slug、沒有中文字元；看到一長串 `%E5` 就回頭用 `spore-url.py` 重產
2. 確認兩個 URL 都有 `utm_source` + `utm_medium=spore` + `utm_campaign=s{N}`（三段缺一不可）
3. 確認 utm_source 對應平台（threads / x），不是 typo（如 utm_medium=x 是錯誤）

### 配圖

> ⚠️ **v3.12 發布圖 production-origin 鐵律（2026-07-14 哲宇 directive）**：實際上傳到社群的 SHIP 圖必須由 **production site** 產生（`make-spore.sh ... --prod`），確保截圖載入正式站部署的字型與樣式。local server 只可用於開發、除錯與版型迭代；local 產物不得直接發布。若文章尚未在 production 上線，先等 CI/CD wait gate 通過再產圖，不得以 local 圖繞過等待。
>
> **字型實載 HARD gate**：若文章標題指定日星鑄字行 `rixingsong-semibold`，不能只以 `getComputedStyle().fontFamily` 含有該名稱判定成功；產圖器必須用 `document.fonts.load()` + `document.fonts.check()` 驗證完整標題字元確實由該 webfont 提供。timeout／缺字／CDN 失敗即拒絕產圖，不得截 fallback 字體。

#### 方圖版面（v3.18，2026-12-23）

方圖由 `generate-spore-image.mjs` 自己排版：開正式站文章頁拿字型，再把文字和主圖放進版面。平常不用指定版本，用預設的就好。

| 版本           | 長相                                                       |
| -------------- | ---------------------------------------------------------- |
| v1             | 原版：截文章頁首                                           |
| v2             | 照片＋標題＋說明                                           |
| **v3（預設）** | 照片＋標題，不放說明；沒有可用照片時才放說明，不然畫面太空 |
| v4             | 同 v3，沒有照片時改用花磚牆，只放標題                      |
| v5             | 同 v3，白底                                                |

- v3 當預設是哲宇看過對照圖後決定的（2026-12-23：「不要說明好了」）。說明的內容由貼文文字講。
- 要比較就加 `--version v2`、`--version 2,4` 或 `--version all`，檔名會帶編號（`國安基金-square-v2.png`）；不指定時檔名照舊。`--versions` 列出全部。
- 新版本登記在 `scripts/tools/lib/spore-versions.mjs`，往下加編號；用過的編號不改意思。

每個版本再依照片自動選版面：

| 版面     | 什麼時候用                                 | 長相                               |
| -------- | ------------------------------------------ | ---------------------------------- |
| 照片在上 | 主圖寬 ≥ 700 且不是直式（v2 要 ≥ 1000）    | 照片滿版在上，文字在下面的素色底上 |
| 照片在旁 | 直式或小圖（短邊 ≥ 380）                   | 照片在右上，標題在左               |
| 純文字   | 沒有主圖、圖太小，或授權不能改作／沒寫清楚 | 標題放大，整塊往畫面中間放         |

- **標題拆兩層**：冒號前後較長的那半用大字，較短的那半用識別色小字；冒號保留，字一個不少。
- **換行只在詞界**，優先在逗號、頓號處換行；說明的第一句最亮。
- **照片授權由工具判斷**：讀 `imageLicense` 與 `imageCredit`，可以改作的才用，作者與授權印在右下角，CC BY 類的會加「經裁切」。合理使用（fair use）的照片不上圖。想讓文章有照片，就去補一張授權清楚的主圖。
- **裁切位置不對**時加 `--focus 50,30`（左右、上下的百分比）；整張不用照片加 `--no-photo`。
- **放不下會直接失敗**，不截字；頁面不是 200、線上標題或說明和 `knowledge/` 不同，也會失敗。
- **本機伺服器產不出方圖**：標題字型只授權給 taiwan.md，本機等不到字型就會明確失敗（新舊版都一樣，2026-12-23 實測）。直接用 `--prod`。
- 橫式與直式仍是舊版面，沒有版本編號。

```bash
node scripts/tools/generate-spore-image.mjs --prod --size square --path /society/中華台北/ --focus 50,30
```

設計理由與前後對照：[reports/spore-image-design-2026-12-23.md](../../reports/spore-image-design-2026-12-23.md)。

#### 圖卡缺陷分級（v3.14）

「版面不完美」不等於「內容不忠實」。SHIP 前把圖卡問題分兩級，避免為了視覺潔癖改寫 SSOT，也避免把真正的資訊遺失誤判成小瑕疵：

| 級別               | 例子                                                         | Gate                                                                                          |
| ------------------ | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| **HARD：資訊受損** | 圖上的字少字、被裁切、溢出畫布、404、fallback 字體、舊 cache | 拒發；修 CSS／部署 production／重生。禁止用 `--title`／`--desc` 改字規避                      |
| **SOFT：排版瑕疵** | 末字孤行、行長不均、留白不理想                               | 預設回呈現層修；觀察者明確拍板可直接發。拍板與瑕疵逐字記入 blueprint Ship log，不冒充「無瑕」 |

**關鍵辨識**：瀏覽器預設 wrap 只是「塞不下就換行」，不會自動平衡行長；`text-wrap: balance` 或方形 breakpoint 字級是呈現層改善，不是內容 gate。若修正尚未部署，local 預覽即使漂亮也不能取代 production 圖。台北吸菸室 #155/#156 實例：production 方形圖完整保留原標題與日星字體，僅末字「子」孤行；哲宇明確接受後發布。

> ⚠️ **v3.6 歷史規則（2026-05-23；已由 v3.12 限縮）**：工具 default 仍跑 local server，供開發預覽；**SHIP 一律依 v3.12 改跑 production site**。
>
> **觸發背景**：臺灣漫遊錄 first ship → spore 同 session 內做圖。Prod 文章 CI/CD 還在 build（10-15 分鐘），抓 prod 截圖一定拿到舊 cache or 404。臺灣漫遊錄 ship 後立即發 spore = 100% 抓錯圖。
>
> **新鐵律三條（HARD gate，違反 = 整則 spore 拒發）**：
>
> 1. **`make-spore.sh` default 啟用 local dev server**，但這只是開發預覽。文章通過 production URL 與內容 wait gate 後，發布圖必須再以 `--prod` 重生；未重生即拒發。
> 2. **抓完圖 AI 自檢方形圖內容對應**：preview_eval / Read / open 截圖確認 (a) 標題對 (b) hero 圖對 (c) 沒 404 / loading skeleton (d) 沒 stale cache 殘留。任一錯 → 重抓不發。
> 3. **Post 前必過 CI/CD wait gate**：social post 前 `curl -sf "https://taiwan.md/<encoded-slug>/" | grep "<title-keyword>"` 確認 prod 上線。沒上線 → wait + retry（每 60s 一次，cap 20 min），確認後才 post。

#### 發布圖文字忠實性（v3.11 HARD gate）

發布用孢子圖是文章的視覺投影，不是另一張廣告文案。標題一定要放，逐字繼承文章 frontmatter 的 `title`；說明可以依版本不放，有放就逐字繼承 `description`，不能只放一部分：

1. **SHIP 禁止用 `--title` 或 `--desc` 改寫發布圖**。`make-spore.sh`／`generate-spore-image.mjs` 的 override flags 僅供版型 debug 與測試，不得產出實際上傳到 Threads、X 或其他平台的檔案。
2. **版面不理想時不准改文字遷就版型**。遇到孤字、裁切、溢出或換行難看，應修圖卡 CSS／字級／容器寬度，或改用能完整呈現的既有尺寸；修完後重新產圖。不得縮寫標題、另下社群標、刪改 description。
3. **視覺自檢要逐字比對**。除了 hero、404、字體與 loading 狀態，還要確認圖上的標題（與有放的說明）跟文章 frontmatter 完全相同。任一字不同即拒發。
4. **Blueprint 不得把 override 文案標成配圖規格**。若曾用 override 產過草稿圖，SHIP 前必須以無 override 的 canonical 指令重生並覆蓋。

觸發教訓：2026-07-14 台北吸菸室孢子為解決正方形圖卡孤字，曾把文章標題改成「無菸城市先蓋吸菸室？」再產發布圖。哲宇指出發布圖不得變動原始標題與內文。根因是把版型問題錯誤地轉嫁給內容；此 gate 將修復責任留在呈現層。

```bash
# 開發預覽：local server（不可直接發布）
bash scripts/tools/make-spore.sh /art/臺灣漫遊錄/                # local server (default) — landscape + square
bash scripts/tools/make-spore.sh /art/臺灣漫遊錄/ --size square  # 只產 square (post 用)
bash scripts/tools/make-spore.sh /art/臺灣漫遊錄/ --all          # 三張全產 (local server)

# SHIP：production URL 已通過 wait gate 後，必跑此指令重生發布圖
bash scripts/tools/make-spore.sh /art/臺灣漫遊錄/ --prod
```

**底層工具**：[`scripts/tools/generate-spore-image.mjs`](../../scripts/tools/generate-spore-image.mjs)（Playwright headless + justfont wait）。

#### AI 自檢方形圖（v3.6 HARD gate）

抓完圖後 mandatory 3 條視覺自檢：

```bash
# 1. ls 確認檔案 exists + size 合理（square 約 200-800 KB）
ls -lh public/spore-images/{slug}-square.png

# 2. 用 Read tool / open / preview_eval 視覺看圖
# 期待：
#   ✓ 標題（與有放的說明）逐字等於文章 frontmatter（不能只含關鍵字）
#   ✓ 照片主體沒被裁掉（裁掉就加 --focus）；純文字版要確認工具印的理由合理
#   ✓ 沒 loading skeleton 殘留（Astro lazy load 跑完）
#   ✓ 字體 render 完整（justfont 已 load）
#   ✓ 不是「Page not found」/「Site under maintenance」/ blank

# 3. 任一 ❌ → 不發 + 排查（local server crash? slug encode 錯? Astro build 沒同步?）
```

**為什麼 self-check 必須**：v3.5 之前假設 `make-spore.sh` 沒報錯就 = 圖對。實際 generate-spore-image.mjs 對「local server 404」「prod CDN cache 舊版」「slug encode 不一致」都會吐出 looks-valid PNG 但內容錯。**圖示物理生成 ≠ 內容正確**。

#### Make-spore.sh 接觸的 prod / local URL（v3.6 spec）

| Mode                | Base URL                | 觸發條件                                                     | 風險                                                |
| ------------------- | ----------------------- | ------------------------------------------------------------ | --------------------------------------------------- |
| **local (default)** | `http://localhost:4321` | **剛 ship 文章 < 30 min** / `--local` flag / 沒指定 `--prod` | local server 沒跑 → make-spore 失敗（明確 error）   |
| `--prod`            | `https://taiwan.md`     | 舊文章重發 spore / 文章 ship ≥ 30 min + observer 拍板上線    | prod CI/CD 沒跑完 → 抓到 stale cache（silent fail） |

Local server 必須先跑：

```bash
# Terminal 1 (background)
NODE_OPTIONS='--max-old-space-size=8192' npm run dev &
# Wait until ready
until curl -sf http://localhost:4321/ >/dev/null; do sleep 1; done

# Terminal 2 (foreground)
bash scripts/tools/make-spore.sh /art/臺灣漫遊錄/
```

**三種尺寸 preset**：

| preset                  | 尺寸      | 用途                                 |
| ----------------------- | --------- | ------------------------------------ |
| `landscape`（預設之一） | 1600×900  | X / Threads feed 友善                |
| `square`（預設之一）    | 1080×1080 | Threads 預覽不裁切                   |
| `vertical`              | 1080×1350 | 4:5 Instagram / Threads 直立最佳視覺 |

[REFLEXES #26 v2](../semiont/DNA.md) 合規：產圖 = AI 自主；發文 to Threads/X = AI 透過 Chrome MCP 輸入文案 + osascript clipboard paste 貼圖 + **觀察者明確確認後點發佈**。

**非文章頁的配圖（資料頁／專題頁的圖表截圖，v3.16，2026-08-18）**：`make-spore.sh` 只做文章卡；/budget 這類站上頁面要「截某個圖表或區塊當發文圖」用 `scripts/tools/page-shots.mjs square`——吃一份 spec（selector＋viewport＋alt，例：`data/budget/spore-shots.json`），對正式站截圖：隱藏浮動 chrome、等 justfont `jf-active`、只截目標元素的 union bbox（先把 viewport 拉到整頁高再量，量測與截圖同一幾何）、白底補成 1280×1280、每張回報最小實體字高（< 22px 警告），並寫 README（設定＋alt）。同一支的 `sections` 模式給頁面驗收（整頁＋逐 section，desktop／mobile／dark）。production-origin 鐵律與 AI 視覺自檢同樣適用。

**Git 記錄邊界**（v2.7）：

- `public/spore-images/*.png` 是 derived asset，若 `.gitignore` 已忽略**不要 force-add**
- 必須 commit：`SPORE-BLUEPRINTS`（文案 + fact/hook blueprint）+ `SPORE-LOG.md`（發佈紀錄 + URL）+ knowledge SSOT
- 圖像重要但是皮膚；blueprint、log、SSOT 才是骨架

### Platform allocation（發佈前決定）

**不是 mirror，是 allocation**。2026-04-18 ζ Chrome MCP 實測 Threads vs X 平台差：

| 內容類型                 | Threads | X    | 差距 | 建議                                     |
| ------------------------ | ------- | ---- | ---- | ---------------------------------------- |
| zh 人物型（張懸與安溥）  | 190K    | 373  | 510x | **Threads only**（X 浪費精力）           |
| zh 音樂/文化（草東）     | 9,961   | 47   | 212x | **Threads only**                         |
| zh 政治人物（韓國瑜）    | 8,524   | 293  | 29x  | **Threads 主，X 次**（中等明星可兼）     |
| zh 奧運/當下熱度（李洋） | 300K    | 135K | 2.2x | **Threads + X 並行**（熱度突破平台壁壘） |
| en 所有類型              | —       | —    | —    | **X 主**（英文觀眾在 X）                 |
| 技術/開源                | —       | —    | —    | **X + Hacker News**                      |

**規則**：發佈前先問「這則孢子的受眾 primary 在哪？」zh 一般人物 default Threads only。

**Facebook 粉專**：格式不同（開頭與連結要放在第一個空行之前），照 [SPORE-FB-PIPELINE](SPORE-FB-PIPELINE.md) 走。

### 🤖 Routine context 自動決策 defaults（v3.7 新增）

> ⚠️ **2026-05-24 哲宇 directive**：`twmd-rewrite-daily` routine 每日自動跑 article → spore → post 全 cycle，**不可中間問 observer 卡住**。所有需要判斷的點都要有 deterministic default。
>
> 偵測 routine context：env `SPORE_ROUTINE_MODE=1` 或 cron context（無 in-chat observer）。

| 決策點                     | Manual context (有 observer)             | Routine context (無 observer，default)                                                                                                                                                                            |
| -------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Platform allocation**    | Observer 拍板 Threads / X / 雙發         | **both (Threads + X) default (v3.8)** — 一律雙平台 fan out。例外只在 article frontmatter 顯式標 `platformExclude: ['x']` 或 `['threads']` 才單發（罕見場景，e.g. 帳號被鎖、X tier limit、敏感題避免某平台演算法） |
| **Hook tier**              | Observer review draft，Tier 1a/1b/中段選 | **Tier 1b 具體性槓桿 default**（最安全，不依賴知名度 / 不需 reach 預測）                                                                                                                                          |
| **多版本提案**             | 互斥 angle ≥ 2 → 3-angle 提案給 observer | **Skip — single best version**（routine 走最強單版，避免 observer choice gate）                                                                                                                                   |
| **混合策略**               | Observer 選 A+B → 混合                   | **Skip — pick A only**                                                                                                                                                                                            |
| **CI/CD wait timeout**     | abort + report observer                  | **defer to next routine + spore-defer.json**（per §v3.7 CI/CD wait gate）                                                                                                                                         |
| **AI 圖檢方形圖**          | AI 視覺看圖 + observer review            | **Plugin check** (`scripts/tools/article-health.py {png} --check=spore-image-content`) 自動 hard=0 verify（file exists + 1080×1080 dimension + ≥ 100KB size + PNG header valid）。Fail → defer post               |
| **post-ship verify**       | AI verify 5 條 + observer ack            | **AI verify 5 條 + auto-log**，全 PASS 直接結束，FAIL → telegram alert + log 不 retry                                                                                                                             |
| **Multi-language fan-out** | 國際題材 → observer 確認 en/ja/ko/es/fr  | **Skip — zh only**（babel routine 半夜獨立跑翻譯，spore 只發 zh 版本）                                                                                                                                            |
| **觀察者 directive 衝突**  | observer in-chat override                | **Skip — 走 default flow**，下個 routine cycle observer 可 manual `/twmd-spore <slug>` 補發                                                                                                                       |

**Routine 鐵律**：

- 每個 decision point 都有 deterministic default，**0 gate 等 observer**
- 若 default 拿不到答案（如圖檢 fail）→ defer + log，**不 retry，不 abort**
- 整 routine 走通的 success criterion = (article shipped) ∧ (spore committed) — post 上社群是 bonus（成功就成功，失敗就 defer）

**為什麼 both default (v3.8 升級，2026-05-26 哲宇 directive)**：v3.7 default Threads only 的設計理由是「X 觸及率比 Threads 低 100-500x，routine 不做 X 等於不做 niche audience」— 但實戰反向驗證這假設有結構性問題：(1) **X 海外華人/中文 RPG/國際 cluster 是 niche but real audience，少做 X = 整層 audience 結構性缺席**（per SPORE-INBOX 過去 14 條 entries 全部 spore-pick-daily 寫 `both`，沒有單發 Threads 的判斷），(2) **「不發 X」不等於「省力」**，spore 寫作成本主要在 VERIFY+WRITE stage，SHIP 階段 X 多 click 一次幾乎零邊際成本，(3) **routine default 凌駕 SPORE-INBOX entry Platform 建議 P0 signal 是結構性錯誤**（2026-05-26 大宇雙劍 #92 漏發 X 觸發本次 evolution，per LESSONS-INBOX 同日 entry）。新 default：一律雙平台 + 罕見例外用 `platformExclude` 明確標。觀察者要單發某平台就在 article frontmatter explicit 標。

**為什麼 Tier 1b default**：1a 知名度槓桿需要「對象本身知名」判斷 → 主觀；1b 具體性槓桿只需「找具體 anchor + 反差 hook」→ deterministic + 已被 SPORE-WRITING §A2 模板 instrument 化。Tier 1b D+7 reach 10K-65K 範圍對 routine 足夠。

### Hook tier 自檢

完整 4-tier hierarchy 見 [SPORE-HARVEST-PIPELINE §Hook tier hierarchy](SPORE-HARVEST-PIPELINE.md)。簡述（v3.1，從 9 spore batch 數據進化）：

- Tier 1a 知名度槓桿 → D+7 100K-180K viral
- Tier 1b 具體性槓桿（**具體 anchor + 反差 hook**，不限人物題材）→ D+7 10K-65K
- 中段 結構性題目（政治/制度 + 問題入口）→ D+7 2K-17K
- 低段 文化人物 / 冷門 → D+7 0.5K-1.5K（接受 niche reach 但 engagement rate ≥ 10%）
- ~~Tier 3 意境型~~ — 已 deprecated（時空 framing 先行 → d+0 6h <500，永遠不該用）

### 品檢清單（12 項）

發出前逐項檢查：

- [ ] **🚨 事實查核閘已通過**（[SPORE-VERIFY §事實查核閘](SPORE-VERIFY.md)）
- [ ] **拇指測試**：第一句話會讓滑手機的人停下來嗎？
- [ ] **問題入口測試**（結構性題目必做）：有讀者日常物件 + 真矛盾問題嗎？
- [ ] **場景測試**：有沒有至少一個「畫面」（不是描述）？
- [ ] **數字落差**：數字有對比嗎？還是只列了一個數？
- [ ] **塑膠檢測**：有沒有「不僅...更是」「展現了...精神」「值得紀念」？
- [ ] **獨立存活**：不點連結，這篇本身有價值嗎？
- [ ] **情感收尾**：最後一句是讓人「停一下」還是「嗯知道了」？
- [ ] **長度**：150-300 字（Threads 最佳閱讀長度）
- [ ] **URL 可點**：連結完整、用英文網址（不含任何中文字元）、query 前有 `/`、`spore-url.py --check` 過
- [ ] **朋友 tone prime**：第一行符合「你知道嗎？」或等效 prefix？
- [ ] **全形標點**：中文 prose 無半形 `,` `.` `:` `(` `)` `?` `!`（URL 與整句英文除外）
- [ ] **多語 SSOT freshness**（國際題目必做）：英文 knowledge 對齊 zh SSOT 嗎？
- [ ] **不重複**：查 SPORE-LOG.md 確認 ≥ 2 週未發過

### 🚦 v3.7 CI/CD wait gate（HARD — post 前必過 / routine-safe）

> ⚠️ **2026-05-23 哲宇 directive (v3.6)**：social post 前必須確認 prod 版本已上線。否則讀者點 UTM URL 拿到 404 / 舊版 = 整個 spore 效益歸零。
>
> ⚠️ **2026-05-24 哲宇 directive (v3.7)**：cap 從 20 → **60 min**（實戰觀察 parallel session + cron cancel-in-progress cascade 真實需要 50+ min）+ **30 min soft escalation alert**（中央 telegram）+ **defer-to-next-routine fallback**（cap 超時不 abort 整 routine，改寫 spore-defer.json + 完成 article ship + memory append，下次 routine 接續 retry）。
>
> **CI/CD timeline**：commit + push to main → GitHub Actions build + Pages deploy 約 10-50 min（含 parallel session cascade 影響）→ prod 上線（cache invalidate）≈ 15-60 min total。
>
> **強制 gate**（spore post 前 mandatory）：

```bash
# 1. URL probe with title keyword check
SLUG_ENCODED=$(python3 -c "import urllib.parse; print(urllib.parse.quote('臺灣漫遊錄'))")
TITLE_KEYWORD="妹妹翻譯的書"  # 從 frontmatter title 抽 unique substring
URL="https://taiwan.md/art/${SLUG_ENCODED}/"

# 2. Polling loop (60s interval, cap 60 min, 30 min soft alert)
DEADLINE=$(($(date +%s) + 3600))   # 60 min hard cap (v3.7 從 20 升)
SOFT_ALERT=$(($(date +%s) + 1800)) # 30 min soft escalation
ALERTED=0
while [ $(date +%s) -lt $DEADLINE ]; do
  if curl -sf "$URL" | grep -q "$TITLE_KEYWORD"; then
    echo "✅ Prod live with title keyword. Safe to post."
    sleep 60  # Cloudflare edge cache propagation buffer
    break
  fi
  # 30 min soft alert: telegram notify observer (routine context only)
  if [ "$ALERTED" -eq 0 ] && [ $(date +%s) -ge $SOFT_ALERT ]; then
    echo "⏳ 30min still waiting for CI/CD. Soft alert: parallel session push cascade likely."
    # Routine: telegram_alert "spore CI wait >30min, slug=${SLUG_ENCODED}"
    ALERTED=1
  fi
  echo "⏳ Waiting for CI/CD... ($((($DEADLINE - $(date +%s))/60))min remaining)"
  sleep 60
done

# 3. Hard cap 60 min: defer 不 abort (v3.7)
if [ $(date +%s) -ge $DEADLINE ]; then
  echo "❌ CI/CD timeout 60 min. Defer spore post to next routine cycle."
  # 寫 spore-defer.json record，下次 twmd-rewrite-daily / 觀察者 manual 觸發接續 post
  echo "{\"slug\": \"$SLUG\", \"deferred_at\": \"$(date -Iseconds)\", \"reason\": \"ci_cd_timeout\", \"blueprint\": \"$BLUEPRINT_PATH\"}" \
    >> docs/factory/spore-defer.json
  # Routine context: 不 fail 整 routine，return success「article shipped, spore deferred」
  exit 0  # routine 視為部分成功
fi
```

**v3.7 升級理由**：

| 維度            | v3.6 (cap 20min, abort on timeout)  | v3.7 (cap 60min, defer on timeout)                 |
| --------------- | ----------------------------------- | -------------------------------------------------- |
| Cap             | 20 min hard                         | **60 min hard + 30 min soft alert**                |
| Timeout 行為    | abort + report observer             | **defer to next cycle + spore-defer.json 接續**    |
| Routine 友善    | ❌ routine fail = 阻塞 article ship | ✅ routine 部分成功 = article 上線、spore 下次重試 |
| 觀察者 friction | 必看 report 決定下一步              | 0 friction，alert 只通知，cycle 自動接續           |

**Routine context 鐵律**：在 routine 模式下 (`SPORE_ROUTINE_MODE=1` env var 或自動偵測 cron context)：

- 30 min soft alert → telegram observer，不 block routine
- 60 min hard cap → 寫 spore-defer.json + commit log，不 abort
- 下一次 routine 啟動時，先檢查 spore-defer.json，若有 entry → 先 retry deferred spore（用同 blueprint），完成才繼續 PICK 新 article

**Manual context 鐵律**：observer in chat → 30 min 跟 60 min 都 in-chat 通知，observer 可下「先 stop / 換 spore / 繼續等」決定。

**為什麼 polling not single-check**：CI/CD 時間 variance 大（5-50 min）。固定 sleep = 同樣 cancel cascade scenario 不能適應。Polling 60s + 60 min cap = converge on actual live time + bounded wait + escalation alert.

**Cache invalidation 額外考量**：

- 第一次 fetch live 後 wait 額外 60s 再 post（Cloudflare edge cache propagation buffer）
- 多語版本（en/ja/ko/es/fr）有獨立 build path，本 gate 只 check 中文 prod
- 若 spore 含 fan-out 到其他語言文章 link → 個別 check 每個 locale

**驗證 keyword 選擇**：

- ✅ frontmatter title 中**獨特**字串（如「妹妹翻譯的書」「絕食 19 歲」「Cipriani」）— 不可能被其他文章撞
- ✅ 文章首段獨有 phrase
- ❌ 通用詞如「2026」「台灣」「楊」— grep 撞其他文章

### 發佈

**連結處理策略（分平台預設）**：

- **Threads = 主貼 + self-reply 兩則**
  - 主貼：孢子本體（150-300 字，純故事，**不含連結**）
  - 主貼發出後，自己在該貼下 reply 一則：`完整故事 👉 {文章連結}?utm_source=threads&utm_medium=spore&utm_campaign=s{number}`
  - **理由**：Threads 演算法對含外部連結的單則貼文降觸及；拆兩則避開
- **X = 單則 = Threads 主貼內容 + 連結 inline**
  - 直接用 Threads 主貼**同一份文案**，底部加一行 `完整故事 👉 {文章連結}?utm_source=x&utm_medium=spore&utm_campaign=s{number}`
  - **理由**：X 演算法對外部連結不敏感，不用拆兩則

**發文步驟**：

1. 孢子本體（= Threads 主貼 = X 主文）寫好
2. UTM 必加（`utm_source` 對應平台 / `utm_medium=spore` / `utm_campaign=s{number}`）— 不加 UTM = 不記錄的心跳
3. **AI pre-ship self-check 6 條公開報告給觀察者**（[SOCIAL-POSTING-PIPELINE §AI pre-ship self-check](../pipelines/SOCIAL-POSTING-PIPELINE.md)）：prose 跟 blueprint 對齊 / inline UTM URL 三段全填 / image attached / 帳號對 / Post button enabled / 字數安全。全 PASS 立即進 step 4（不等觀察者回覆）。任一 FAIL → stop + report。觀察者仍可 in-chat「先停 / 改 X / 取消」介入
4. **透過 Chrome 自動發文**（[SOCIAL-POSTING-PIPELINE](../pipelines/SOCIAL-POSTING-PIPELINE.md)）：
   - **⚠️ 發文前 zoom pre-flight（v3.11，2026-07-07 柯智棠）**：點任何 submit/發佈 前先跑 `JSON.stringify({dpr:window.devicePixelRatio, innerWidth:window.innerWidth})` 對照 `computer screenshot` 寬度。`innerWidth` ≠ 截圖寬（或 dpr 非整數）= 瀏覽器 zoom ≠ 100% → **pixel-click 全歪、submit 點不到（填字 execCommand/JXA paste 走 DOM 不受影響）**。修：優先 `ref`-based click（`read_page {filter:"interactive"}` → `computer left_click {ref}`）繞過像素座標；完整三修法見 [SPORE-HARVEST §Critical pitfalls Pitfall 7](SPORE-HARVEST-PIPELINE.md)。submit 連 2 次沒反應先驗 zoom、別盲點重試。
   - **圖片先進剪貼簿**：優先用 browser clipboard binary item（`image/png` base64）+ `Meta+V`；Chrome file chooser 不可用時不反覆重試。舊環境才 fallback `osascript -e 'set the clipboard to (read (POSIX file "{square 配圖絕對路徑}") as «class PNGf»)'`
   - **X**：navigate x.com → compose → Cmd+V 貼圖 → 輸入文案 + inline「完整故事 👉 {X UTM URL}」→ AI 自 click Post button
   - **Threads**：navigate threads.net → 新串文 → 第一則 Cmd+V 貼圖 + 輸入文案 → 點「新增到串文」→ 第二則輸入「完整故事 👉 {Threads UTM URL}」→ AI 自 click「發佈」
5. **發文後自行擷取 post URL + post-ship verify**：取得 canonical URL 後 navigate direct post → 讀 5 條 verify（textHasHook / textHasQuote / textHasCloseLine / imageCount ≥ 1 / UTM 留痕，per [SOCIAL-POSTING-PIPELINE §AI post-ship verify](../pipelines/SOCIAL-POSTING-PIPELINE.md)）。任一 FAIL 立即 report observer，不沉默 silent ship。
   - **成功訊號優先序**：平台明示 sent alert + canonical href（最強）→ compose dialog 關閉且 composer 清空 → author-scoped search 找到 exact hook → profile feed。低順位缺席不能推翻高順位成功訊號。
   - **絕不盲目重發**：Profile feed 有 propagation lag（2026-06-25 #150、2026-07-14 #155 再驗）。feed 找不到 ≠ 發布失敗；dialog 正常關閉／sent alert 出現後先等 indexing，**禁止再點一次 Post**。
   - **Threads canonical recovery**：若 profile 首屏被 pinned／舊高互動貼文佔滿，用 `/search?from_author=taiwandotmd` 的可見搜尋 UI 搜文章獨特詞；結果 loading 後再等約 3 秒，以 exact hook 找 `/@taiwandotmd/post/{code}`。拿到主貼 URL後 direct post 驗 self-reply 的 `完整故事` 與 s{N} UTM。
   - **X canonical recovery**：優先讀 `Your post was sent` alert 內的 `/taiwandotmd/status/{id}`；direct post 的外連會顯示 t.co，需跟隨該次貼文實際 t.co href，確認最終 URL 保留 `utm_source=x&utm_medium=spore&utm_campaign=s{N}`。
   - **編輯器換行量測**：Threads `innerText` 可逐字比正文；X rich editor 的空白段可能回讀成 `\n\n\n`。驗證時只把連續 ≥2 個 newline 正規化成 `\n\n` 再比對，不能因此重貼或把正文改成單段。
   - X URL 格式：`https://x.com/taiwandotmd/status/{status_id}`
   - Threads URL 格式：`https://www.threads.com/@taiwandotmd/post/{post_code}`
6. 登錄 identity 到 `spore-log.json`（**URL 必填**；Threads 記主貼 URL）— 2026-06-10 起走 CLI，不寫凍結的 SPORE-LOG.md：

   ```bash
   python3 scripts/tools/spore-db.py add-spore --date 2026-06-DD --platform threads \
     --slug 文章slug --url '<乾淨化 URL>' --template 'A2 ...' --highlight 'ship 一句話'
   # 回傳新 id（每平台各跑一次）；ship 完整敘事寫 blueprint 檔 §Ship log
   ```

   - **URL 乾淨化**：記錄前**必須把 query string 整段剝掉**。從 app share 複製的 URL 常帶 `?xmt=...&slof=1` 這類追蹤參數，統一剝掉
   - ✅ 正確：`https://www.threads.com/@taiwandotmd/post/DXVpBlLk4oE`
   - ❌ 錯誤：`https://www.threads.com/@taiwandotmd/post/DXVpBlLk4oE?xmt=...&slof=1`

7. **寫回源文章 frontmatter `sporeLinks`** — identity pointer（v2 2026-06-10 資料解耦）：

   ```yaml
   sporeLinks:
     - id: 132 # SPORE-LOG 發文紀錄 # 號
       platform: 'threads' # 或 'x'
       date: '2026-04-DD'
       url: '<乾淨化 URL>'
   ```

   - **不寫 views/likes/reposts/comments/shares** — engagement 數字住 `src/data/spores.json`
     （generate-spore-records.py 從 SPORE-HARVESTS 重生），SporeFootprint build-time join。
     數字寫進文章 = 污染 git 時間軸 → /latest 排序 + sitemap lastmod 假更新
     （[reports/spore-data-architecture-2026-06-10.md](../../reports/spore-data-architecture-2026-06-10.md)），
     validate-spore-data.py check 5 會 ERROR
   - step 6 的 add-spore 跑完後執行 `python3 scripts/tools/sync-spore-links.py --apply`，這塊會自動生成，不必手寫
   - **ship commit 紀律**：spore ship commit 只准動 frontmatter sporeLinks + factory 檔；
     內文修正一律另開 `heal:` commit（content-dates 用 commit type 區分真假內容更新）
   - schema canonical：`src/components/SporeFootprint.astro` interface `SporeLink`
   - **不寫入 = 讀者看不到這篇孢子的存在**

8. **Threads 和 X 同時發中文版**。英文版只在 X 發，且僅限國際話題

### 在 Linux 上發（正式條件，v3.19）

**哲宇 2026-12-23：「發文未來也要能在 Linux 跑」。** 改這條產線的任何工具，都要在沒有螢幕的 Linux 上也能跑；只能在 macOS 用的功能（開預覽、剪貼簿、鑰匙圈）要有 Linux 的走法。

上面的 Chrome 步驟要有瀏覽器和登入狀態，Linux 走官方 API：

| 步驟       | Linux 用什麼                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------- |
| 檢查環境   | `python3 scripts/tools/spore-doctor.py`                                                         |
| 產圖       | `make-spore.sh … --prod`；輪播 `generate-carousel-slides.mjs … --no-open`                       |
| 上傳圖     | `spore-media-upload.py --slug <代號> 圖.png`，印出 `media.taiwan.md` 網址                       |
| 發 Threads | `threads-api/threads-post.py plan` 看全文 → 哲宇點頭 → `publish --confirm <雜湊>`，第二則一起發 |
| 發 X、IG   | 雲端發佈器 `workers/publisher/`（還沒部署）；部署前只能用 Chrome                                |
| 核對       | `threads-post.py` 發完自己讀回比對，並用登出狀態開一次                                          |
| 登記、收成 | `spore-db.py add-spore`、`sync-spore-links.py`、`threads-read.py harvest`                       |

Linux 要裝：Node 22、Python 3.10 以上、`npm ci`、`npx playwright install --with-deps chromium`、`npm install -g cf`、中文字型 `fonts-noto-cjk` 和 `fonts-noto-cjk-extra`（沒裝罕用字會變方框）。用 Ubuntu 24.04，26.04 還不支援。權杖放法見 [threads-api README〈Linux 與營運機〉](../../scripts/tools/threads-api/README.md)。

哪一步實測過、哪一步還沒，見[報告 §十三](../../reports/posting-api-research-2026-12-23.md)。

### 發文節奏

- **頻率**：每天 1-2 篇，不貪多
- **時段**：午休 12:00-13:00 或晚間 20:00-22:00（台灣活躍時段）
- **語言**：中文 80% + 英文 20%
- **多平台**：Threads + X 同發中文版。X 可加 hashtag

### 多語 SSOT freshness（條件）

> 觸發：國際題材（半導體 / 外交 / 學術 / 移民）。47% 讀者在 /en/ 路徑（θ session GA4 數據）。

**檢查英文文章狀態**：

```bash
# 檢查英文版是否存在
ls knowledge/en/{Category}/{english-slug}.md 2>/dev/null

# 如果不確定 slug，查映射表
grep "{中文slug}" knowledge/_translations.json
```

**三種情況**：

| 情況                | 處置                                                           |
| ------------------- | -------------------------------------------------------------- |
| 英文版不存在        | **重寫式翻譯**（見 TRANSLATION-PIPELINE）                      |
| 英文版存在但過時    | **更新英文版**：讀中文新版 → 重寫英文版對應段落 → 保留所有腳註 |
| 英文版存在且品質 OK | 直接用                                                         |

**freshness 4 條判斷**（任一即視為過時）：

- `date` 早於中文 SSOT 最近大改日期，且中文文章新增了核心事實 / 敘事段落
- title / description 沒吃進最新主軸或最新數字
- 英文內文仍保留舊口徑（例：邦交國 12 allies / 113 offices / 177 destinations）
- `lastVerified` 早於中文 `lastVerified`，且題目涉及外交、法律、統計、選舉、人物近況等易變事實

**處理原則**：更新英文 knowledge 是必跑的一步，不是「之後有空再翻」。如果這次只發中文孢子，也要完成 freshness check。

### 寫英文孢子（國際題材時）

**素材不用重新萃取** — 中文孢子剛寫完，核心素材還在腦裡。

英文孢子的調整：

- 用同一組素材重新寫給英文讀者，不是逐句翻中文孢子
- 台灣特有概念要加一句解釋（如 "Mazu (媽祖), the sea goddess"）
- 長度可比中文稍長（文化解釋需要空間），但不超過 250 words
- 連結用英文版 URL（slug 通常是英文，不需 encode 但驗證一下）

額外品檢：

- [ ] 台灣專有名詞有中英並列嗎？
- [ ] 英文讀者不需要任何台灣背景知識就能讀懂嗎？
- [ ] 語氣像英文母語者寫的，不像翻譯體？

---

## 階段 5：HARVEST（收回聲）

完整收割流程在 **[SPORE-HARVEST-PIPELINE.md](SPORE-HARVEST-PIPELINE.md)**：

- 前置：Hook tier 自檢 + d+0/+1/+7/+30 cadence + d+0 6h decision gate + re-hook 救援
- Step 1: COLLECT 抓留言（Chrome MCP）
- Step 1.5: 寫 SPORE-LOG / SPORE-HARVESTS（frontmatter 是 identity pointer 不載數字，v2 2026-06-10）
- Step 2: CATEGORIZE 分類（8 類 dimension）
- Step 3: 跨源驗證
- Step 4: 整合入文章本體
- Step 5: Perspectives frontmatter 更新
- Step 6: 回覆讀者留言（human only）
- Step 7: 跟 LESSONS-INBOX 互動
- Step 8: Harvest Log
- Step 9: Pipeline 本身的進化

---

## 完整流程圖（AI 執行用）

```
觀察者觸發 / cron / HEARTBEAT Beat 3 社群沉默警報
│
├─ PICK
│   ├─ 從 dashboard-articles.json 選 5-10 篇候選
│   ├─ 排除 2 週內已發
│   └─ 觀察者選定文章
│   (回填 decoupled — 交 twmd-spore-harvest-am 07:00 cron)
│
├─ VERIFY  → 詳見 SPORE-VERIFY.md
│   ├─ 品質三層
│   ├─ 事實藍圖 → 針對性驗證
│   ├─ 紀實/煽情閘（敏感度觸發）
│   └─ Hook Blueprint（結構性題目觸發）
│
├─ WRITE  → 詳見 SPORE-WRITING.md
│   ├─ 萃取素材
│   ├─ 選模板（A1/A2/B/C/D/E）
│   ├─ 寫 prose（依 18 條規則 + 三板斧）
│   ├─ 多版本 / 混合策略（條件）
│   └─ 寫完跑事實查核 + §11 gate
│
├─ SHIP
│   ├─ 英文網址 + UTM（spore-url.py）
│   ├─ 配圖（make-spore.sh）
│   ├─ Platform allocation + Hook tier 自檢
│   ├─ 品檢清單 12 項
│   ├─ 發佈（Threads 主貼+reply / X 單則）
│   ├─ SPORE-LOG 記錄 + frontmatter sporeLinks 寫回
│   └─ 多語 SSOT freshness（國際題目觸發）
│
└─ HARVEST  → 詳見 SPORE-HARVEST-PIPELINE.md
    ├─ d+0 1h/3h/6h harvest
    ├─ d+0 6h decision gate (views < 500 → re-hook)
    ├─ d+1/+7/+30 milestone
    └─ 回流文章本體 + perspectives + 回覆留言
```

---

## 常見陷阱（process 級）

| 陷阱                  | 症狀                                                   | 解法                                                                                   |
| --------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 原文品質差            | 孢子寫出來也空洞                                       | 先過 VERIFY 品質三層，不合格回爐                                                       |
| URL 被截斷            | `taiwan.md/peopl…`                                     | 改用英文網址（`scripts/tools/spore-url.py`，不要手打）                                 |
| URL 含中文            | `taiwan.md/food/珍珠奶茶/`                             | Threads/X 會斷開，必須 encode 成 `%E7%8F%8D...`                                        |
| Briefing 病           | 政治/外交/制度題目只排數字，沒讀者可抓住的物件         | 回 VERIFY §Hook Blueprint 找日常物件 + 矛盾問題                                        |
| 英文 SSOT 過時        | 中文孢子拿最新數字，英文 knowledge 還停在舊標題/舊日期 | SHIP §多語 SSOT freshness 先同步英文 knowledge                                         |
| 跳過 fact-check gate  | 直接 output prose 給觀察者                             | VERIFY §事實查核閘 是 hard gate，不過不放行                                            |
| 沒跑 add-spore + sync | 讀者看不到這篇孢子的存在                               | SHIP §發佈 step 6 spore-db add-spore + step 7 sync                                     |
| profile 看不到新貼文  | pinned／快取／索引延遲讓最新貼文缺席                   | 不重發；依成功訊號優先序，改用 author-scoped search 或平台 sent alert 取 canonical URL |
| X 回讀只看到 t.co     | snapshot 無法直接看出 UTM                              | 跟隨該貼文實際 t.co 一次，驗最終 canonical URL 的三段 UTM                              |
| 把末字孤行當內容錯誤  | 為了換行另下社群標題或改 description                   | 先分 HARD／SOFT；孤行是 soft，資訊完整且觀察者拍板可發                                 |

寫作層面陷阱（重複專名 / 引語倒裝 / 編年體 lead / 排比過硬等）→ 見 [SPORE-WRITING.md](SPORE-WRITING.md)。

---

## 跟其他檔案的分工

| 檔案                                                   | 職責                            |
| ------------------------------------------------------ | ------------------------------- |
| **本檔（PIPELINE）**                                   | 5 stage 主流程                  |
| [SPORE-WRITING.md](SPORE-WRITING.md)                   | 寫作手藝：模板、文體、規則      |
| [SPORE-VERIFY.md](SPORE-VERIFY.md)                     | 閘門集中地：所有 Hard/Soft gate |
| [SPORE-HARVEST-PIPELINE.md](SPORE-HARVEST-PIPELINE.md) | 發布後收割流程                  |
| [SPORE-LOG.md](SPORE-LOG.md)                           | 發文紀錄（data，非 SOP）        |
| [SPORE-BLUEPRINTS/](SPORE-BLUEPRINTS/)                 | 每孢子 fact + hook blueprint    |
| [SPORE-HARVESTS/](SPORE-HARVESTS/)                     | 收割 log（per-spore + batch）   |

---

_v3.0 | 2026-05-08 intelligent-khayyam — 從第一性原則重組，1334 行 prose dump 拆 4 single-concern canonical（PIPELINE / WRITING / VERIFY / HARVEST）。廢除 Step X.X.X 編號膨脹，改用 5 stage verb-based heading（PICK/VERIFY/WRITE/SHIP/HARVEST）。對應 [reports/spore-pipeline-evolution-plan-2026-05-08.md](../../reports/spore-pipeline-evolution-plan-2026-05-08.md) Direction A 完整實作。_

_設計原則：每個 file 單一焦點 / 每階段 verb-based / cross-file pointer 不複寫 / 歷史 v 累積保留 git log_

_前一版 v2.9（2026-05-03）含 1334 行 prose dump + Step 0/1/2.5/2.6/2.7/3a/3b/3b.5/3c/3c.5/3c.7/3d/3e/3.5/3.6/4/4.5a-e.v/5a-d/6 三層深編號 — 完整 changelog 在 git log + [reports/spore-pipeline-evolution-plan-2026-05-08.md](../../reports/spore-pipeline-evolution-plan-2026-05-08.md) 評估。_

_v3.5 | 2026-05-11 cranky-newton — Spine restoration 對齊 REWRITE v5.0 + MAINTAINER v2.0：頂部加 ASCII spine（5 stage box-frame + Step N.M 顯化）+ Top 5 最常忘 step + 跨檔案職責分工 standalone table（明確跟 WRITING / VERIFY / HARVEST 4 sub-canonical 分工）。觸發：[reports/pipelines-audit-2026-05-11.md](../../reports/pipelines-audit-2026-05-11.md) Tier A.2 SPORE family audit。5 階段 prose body 不動（已健康，Direction A 拆檔保留）。_

_v3.8 | 2026-05-26 twmd-rewrite-daily 18:00 cycle — Platform allocation default 從 Threads only → both (Threads + X) — 哲宇 directive「完整去除所有 Platform 建議避免只發單一的平台」。觸發事件：2026-05-26 18:23 routine 走 v3.7 Threads only default，shipped Threads #92 大宇雙劍 但漏發 X，哲宇 callout「為什麼變 Threads only？」+ 同時 callout 文章 media-richness gate (image 0 < 2 hard) 沒攔 spore-publish。根因分析：(1) SPORE-INBOX entry「Platform 建議: both」是 spore-pick-daily 寫的 P0 observer-explicit signal，被 P1 routine v3.7 default「Threads only」凌駕；(2)「X 觸及低就不發」假設在實戰反向驗證有結構性問題（少做 X = niche audience 結構性缺席 + spore 寫作成本主要在 VERIFY+WRITE，SHIP 多 click 一次幾乎零邊際成本）。修補：(a) Routine context auto-decision table default 改 both，例外條款改用 article frontmatter `platformExclude: ['x']` 或 `['threads']` 顯式標單發；(b) Top 5 最常忘 #3 文字同步；(c)「為什麼 Threads only default」段重寫為「為什麼 both default」+ 文件根因； (d) SPORE-INBOX 全檔 strip `Platform 建議` field（schema + 12 entries 共 14 lines）— 之前的雙建議 noise 已不需要，default 即 both；(e) REWRITE-PIPELINE + ROUTINE.md routine description 同步更新；(f) SPORE-PICK-PIPELINE 無 platform field generation 不需動。對應 [LESSONS-INBOX 同日 entry](../semiont/LESSONS-INBOX.md)：「routine default 不可凌駕 entry-specific signal」+「default 應為 inclusive (both)，exclude 走 explicit flag」。_

_v3.9 | 2026-06-06 國宅與居住正義 #126 — Stage 3 §寫完強制 gate 加第 4 條「紀實文學終局自檢」+ §v6.3 STRICT READ ACK 加「§紀實文學 voice 五方向+終局自檢」。哲宇 directive「把這個 voice 拿回去進化 spore-pipeline，未來都要照這個品質與方向來寫，把原則跟思考寫進去 + 加上自檢『有辦法再微調 更接近紀實文學與大家的生活，語感與故事更完整順暢嗎』」。Meat 在 [SPORE-WRITING v3.5 §紀實文學 voice 五個微調方向 + 終局自檢](SPORE-WRITING.md)（craft canonical），本檔只加 process gate pointer（薄殼 SSOT）。核心：**過 plugin gate 是地板不是天花板，能再進一階就再改一輪**。Worked example #126 跑五輪微調哲宇拍板「很棒」。對應 REFLEXES #15。_

_v3.10 | 2026-06-13 persona-stage0（哲宇 directive）— PICK 加「persona 切入點 consult」step：選文後、進 Hook Blueprint 前，consult [PERSONA-PIPELINE](../pipelines/PERSONA-PIPELINE.md) mode=hook-select 挑最 stop-the-thumb 的讀者問題當開場 hook。**SSOT reuse first**——文章 research report 有 `### 20 路 persona 切入點`（REWRITE Stage 0.6.1-bis 落的）就直接讀、不重生（0 agent，哲宇核心 insight：persona pool 算一次多 caller 共享）；無 pool 才 light fallback（D+B 軸 ~10 persona）。誕生鏈：REWRITE v7.1 inline persona 發散 → 哲宇「spore 也可以加」→「抽象成共用 persona profile/pipeline」→ PERSONA-PIPELINE v1.0 原語 → 本 step 是它 hook-select mode 的 caller。hook-select 是 enhancer 非 hard gate（hook 已明確 / routine 趕時間可 skip）。對應神經迴路造橋三步（工具→整合→門檻）+ REFLEXES #21 SSOT + #56 drift 防護。_

_v3.11 | 2026-07-14 台北吸菸室孢子（哲宇 directive）— Stage 4 配圖新增「發布圖文字忠實性」HARD gate：發布圖 `title`／`description` 必須逐字繼承文章 frontmatter；SHIP 禁用 `--title`／`--desc` override；孤字、裁切、溢出等問題回到 CSS／字級／尺寸修復，不得改寫內容遷就版型；視覺自檢從「含標題關鍵字」升為逐字比對。觸發：為修正正方形圖孤字，曾將台北吸菸室圖卡短標改成「無菸城市先蓋吸菸室？」；哲宇指出發布圖不得變動原始標題與內文。_

_v3.12 | 2026-07-14 台北吸菸室孢子（哲宇 directive）— Stage 4 新增 production-origin HARD gate：實際發布圖一律由 production site 產生，確保載入正式部署字型與樣式；local server 僅限開發預覽，不能直接拿來發布。若 production 尚未更新，必須等待 CI/CD gate，不能用 local 圖繞過。_

_v3.13 | 2026-07-14 台北吸菸室孢子（哲宇 directive）— production-origin gate 加入字型實載驗證：日星鑄字行標題必須以 FontFaceSet 對完整標題字元通過 `load()`／`check()` 才能截圖；修正產圖器錯等 `lanyanghei`、timeout 後仍以 fallback 存檔的漏洞。_

_v3.14 | 2026-07-14 台北吸菸室 #155/#156 finale — 完整吸收本次 ship friction：(1) 圖卡缺陷分 HARD 資訊受損／SOFT 排版瑕疵，末字孤行可由觀察者明確拍板發布但須留痕；(2) binary clipboard 成為 Chrome 圖片上傳首選；(3) post 成功訊號建立優先序，禁止 profile lag 觸發重發；(4) Threads 以 author-scoped search exact hook 回收 canonical URL，X 由 sent alert 回收 status URL並跟隨實際 t.co 驗 UTM；(5) X rich editor 多 newline 僅於驗證層正規化。實戰結果：Threads `DaxYe4Sk52Q`、X `2076992601543327976`，雙平台 direct post + image + UTM 全通過。_

_v3.16 | 2026-08-18 /budget 總預算十年孢子（哲宇 directive「把這次使用來截圖的儀器留起來納入自己的系統」）— §配圖 新增非文章頁配圖工具 `scripts/tools/page-shots.mjs`（square 孢子圖／sections 驗收圖），spec 範例 `data/budget/spore-shots.json`。觸發：預算頁十張配圖前後寫了三支臨時 .mjs 用完刪；bbox 量測與 fullPage 截圖幾何不一致切掉一行的教訓寫進工具註解。_

_v3.17 | 2026-12-23 孢子圖進化（哲宇 directive「用視覺看過，用設計師的眼光深度優化」）— §配圖 新增「方圖版面」：照片在上／照片在旁／純文字三種自動選，標題拆主題與鉤子兩層，斷詞換行，照片授權由工具判斷，404 與過期頁面由工具擋下。_

_v3.18 | 2026-12-23 方圖加版本編號（哲宇：「不要說明好了」「新增不同輸出版本模式～可以做版本編號」）— v1–v5 登記在 `lib/spore-versions.mjs`，預設 v3 有照片就不放說明；逐字規則改成「標題必放且逐字，說明有放就逐字」；`--legacy` 改為 `--version v1`。_

_v3.19 | 2026-12-23 發文要能在 Linux 跑（哲宇：「發文未來也要能在Linux 跑」）— 階段 4 新增〈在 Linux 上發〉：每一步的 Linux 走法與要裝的東西；`make-spore.sh` 在 Linux 不再因為開不了預覽而失敗；新增 `spore-doctor.py` 檢查這台機器缺什麼。_
