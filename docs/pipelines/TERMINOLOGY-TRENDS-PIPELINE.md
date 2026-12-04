---
title: 'TERMINOLOGY-TRENDS-PIPELINE'
description: '用語保存計劃月度趨勢觀察 — SC 需求 → 多切面搜索 → 缺口對照 → 高信心入庫（≤20 條/輪）→ 月度趨勢報告。7 stage + 6 hard gate。'
type: 'pipeline-canonical'
status: 'canonical'
current_version: 'v1.2'
last_updated: 2026-12-04
last_session: '2026-12-04 Threads 讀者貼文進化（Stage 2 先讀 §讀者現場；Stage 4 辭典收錄不等於日常用法）'
sister_docs:
  - 'EVOLVE-PIPELINE.md'
  - 'DATA-REFRESH-PIPELINE.md'
upstream_canonical:
  - '../semiont/MANIFESTO.md'
  - '../../reports/terminology-zhiyu-deep-research-2026-08-04.md'
---

# TERMINOLOGY-TRENDS-PIPELINE — 用語趨勢月度觀察 v1.0

> **第一性原理**：語言滲透是連續過程，詞庫是它的時間序列感測器。每月一輪「需求 → 搜索 →
> 對照 → 入庫 → 報告」，長期累積出台灣視角的語言滲透紀錄——這份資料沒有任何機構在做。
> 姿態站在查證與保存，不站在出征（MANIFESTO §13 立體地愛的語言層）。
>
> 誕生：2026-08-04 支語深度研究（哲宇 goal＋「未來可以定期做這件事情跟趨勢觀察」拍板月度）。
> 首輪完整範本：[reports/terminology-zhiyu-deep-research-2026-08-04.md](../../reports/terminology-zhiyu-deep-research-2026-08-04.md)。

---

## 🗺️ ASCII spine

```
╭──────────────────────────────────────────────────────────────────────╮
│   TERMINOLOGY-TRENDS — 月度 8 stage（每月 5 日，Opus）               │
│                                                                      │
│   Stage 0: BECOME（write mode）+ git pull                            │
│   Stage 1: DEMAND — SC 需求缺口（demand-rank 28d）                   │
│   Stage 1.5: REVISIT — 既有條目的查證欠條逐條處置 🎬                 │
│   Stage 2: SWEEP — 6-8 切面搜索（每切面 10-15 次）                   │
│   Stage 3: GAP — 對照詞庫（雙防線查重）🎬                            │
│   Stage 4: INGEST — 高信心入庫 ≤20 條 🎬（帶肉＋證據＋誠信標註）     │
│   Stage 5: REPORT — reports/terminology-trends/YYYY-MM.md            │
│   Stage 6: QUEUE — 超自主權項進 OBSERVER-QUEUE                       │
│   Stage 7: /twmd-finale（memory 必寫）                               │
╰──────────────────────────────────────────────────────────────────────╯
```

## 🚦 Hard Gate Inventory

| Gate               | Stage | 條件                                                                                            | 不過 = ?             |
| ------------------ | ----- | ----------------------------------------------------------------------------------------------- | -------------------- |
| 查證欠條逐條處置   | 1.5   | `terminology-pending-verification.py` 每條都在報告裡有一句處置（含「這輪沒碰，因為 X」）        | 對讀者的承諾永久空轉 |
| 欠條要有結構化欄位 | 4     | 誠信標註留下真正未決的問題時，同條必補 `pending_verification`（question／needs／issue／opened） | 欠條只活在散文裡     |
| 雙防線查重         | 3     | 檔名 `test -f` ＋ 新詞 china/taiwan 值對全庫值掃描（含簡繁形）兩道都跑                          | 重複條目污染詞庫     |
| 入庫上限           | 4     | 每輪 ≤ 20 條新檔；超出的進 gap 清單留下輪                                                       | 無人審批的規模擴張   |
| 帶肉入庫           | 4     | 每條必有 etymology.origin 詞源敘事＋sources 證據 URL（GA4 實證：薄殼進不了長尾）                | AI Slop 式灌庫       |
| 誤判四型必查       | 4     | 日源／中國方言源／港澳源／台灣本有——四型逐條查，命中即在 notes 誠信標註，不武斷歸類             | 詞庫變黑名單失去公信 |
| QA 四件套          | 4     | 全庫 yaml parse＋`terminology-charcheck.js`＋重複掃＋`scripts/core/extract-china-terms.py`      | 壞檔進 build         |
| 政治敏感／大批刪改 | 6     | 任何刪除、「是支語嗎」類判定徽章、大批重分類 → OBSERVER-QUEUE，不自主施作                       | §自主權邊界違反      |

## Stage 細則

**Stage 1 DEMAND**：`python3 scripts/tools/terminology-demand-rank.py --days 28`＋
`--state MISSING`。MISSING 清單是本輪入庫的第一優先（讀者已在搜）。

**Stage 1.5 REVISIT**：`python3 scripts/tools/terminology-pending-verification.py`。列出既有
條目掛著的查證欠條（結構化欄位 `pending_verification`，不從散文推論），久的排前面，並印出
還在 issue 裡等回覆的讀者。**每條都要在 Stage 5 報告裡有一句處置**——查了寫結果、查不到寫
查到哪裡卡住、要調閱實體書寫「這輪沒碰，因為要調閱 X」。exit 1 代表有欠條，不是工具壞掉。

誕生（2026-09-13 maintainer-am）：本 pipeline 原 7 個 stage 全部在講**新詞入庫**，沒有任何
一步回頭讀既有條目。`無語` 的斷代主張 2026-08-23 被讀者以《郭淑姿日記》挑戰（issue #1609），
維護者兩輪都誠實處理並把出處定位到國家人權博物館那兩冊，兩輪都寫「查證工作排進用語趨勢
routine」——而被指名的這條 routine 沒有任何步驟會讀到那句話。承諾寫在 yaml 註解與 GitHub
留言裡，執行者沒有對應的動作：§神經迴路「承諾的物理位置決定它會不會被實現」。
同時釘一件事：`⚠️ 查證分歧誠信標註` 那串字在詞庫裡**多數代表查證已完成**（標註記錄結論），
拿它當「還沒查」的記號會撈出 6/7 假陽性，所以欠條用自己的結構化欄位（REFLEXES #85）。

**Stage 2 SWEEP**：開搜之前先讀**讀者現場**（v1.1，2026-12-04）：上一輪與本月的
`reports/research/YYYY-MM/terminology-gap.md` §讀者現場。孢子收成班在動態頁看到讀者在自己
帳號提到用語保存計畫時，會把貼文網址和讀者列的詞原樣轉到那裡（SPORE-HARVEST-PIPELINE v3.4
§動態頁）。Threads 搜尋要登入、WebSearch 進不了 threads.com，這一節是 Threads 讀者現場進得來
的唯一入口；單則 permalink 登出視角讀得到主文與頂層留言，拿到網址就回去讀原文，不只讀轉述。
讀者列的詞照 Stage 3 雙防線查重、Stage 4 誤判四型同樣處理，查完在報告裡逐詞寫一句處置
（入庫／已收／判不收的理由），讀者在場的那一輪要看得到結果。
誕生：@66.koreantranslator 11-03 介紹用語保存計畫的貼文，作者留言列了十九個詞；收成班 11-04
在動態頁看到、照「讀者自己帳號不回」沒打開，本 pipeline 11-05 那輪寫「Threads 切面零命中」。
兩班各自照規則，詞沒有傳過來；12-04 主線轉來後才補查入庫。

6-8 個切面、每切面 10-15 次搜索。固定四切面：Threads「支語」搜尋現場
（瀏覽器或 site: 搜索）／PTT 近月新串／中國年度流行語榜單動態（咬文嚼字、百度沸點）／
誤判鑑定案例（「X 是支語嗎」類討論）。機動切面依上輪報告的觀察挑（例：某類詞爆發、
某傳播通道變化）。可用 sub-agent fan-out；工具額度是共享池，dispatch 前留預算
（2026-08-04 首輪教訓：30 agent 撞 WebSearch session 上限，fallback WebFetch 直搜）。
搜到的「台灣怎麼說」寧可引台灣網友／媒體原話，不憑模型語感填（模型預設中國語料基準，
會把台灣名洗向中國名——REFLEXES #16 sovereignty 特化）。

**Stage 3 GAP**：新詞對照 `data/terminology/`（2,383+ 條）。雙防線 hard gate 見上表。
產出：本輪缺口清單（含證據 URL、切面交叉數、爭議標記）。

**Stage 4 INGEST**：從缺口挑高信心 ≤20 條入庫。判準：SC MISSING 交集 > 多切面交叉 >
單一來源高熱。schema 照現有 YAML（id／category／fork_type／display／etymology.origin／
notes／sources／added）。fork_type 務實判：網路時代功能詞 C、流行語感類 E，**不預設 B**
（73% B 無佐證是歷史債，不再擴大）。台灣本有對應詞（推坑／工具人／出包型）在 taiwan 欄
保留為資產。

**辭典是「這個詞有沒有」的證據，不是「怎麼用、多常用」的證據**（v1.2，2026-12-04）：
誤判四型查「台灣本有」時，教育部辭典有收不等於台灣日常這樣說，沒收也不等於台灣不說。
兩個方向同一天各撞一次：「對象」重編本有「戀愛的另一半」義項，被判台灣本有、不收；哲宇
指出台灣講自己的伴原本說男朋友、女朋友，差在「我對象」這種直接當稱呼的用法（改收 `我對象`）。
「受眾」重編本、簡編本都沒收，詞庫就把它當中國用語，但台灣行銷天天說「目標受眾」，讀者在
Threads 拿本站那一頁問這是不是支語（`閱聽人` 條 12-04 更正）。判「台灣本有」或「中國用語」
之前，查到用法層：哪個場合、拿來做什麼（稱呼、複合詞、術語），有台灣原文用例才下判斷；
查不到就寫誠信標註＋`pending_verification`，不靠辭典收錄一刀切。

**誠信標註留下未決問題時，同條必補 `pending_verification`**（hard gate，2026-09-13 新增）：
標註本身是寫給讀者的散文，欠條是寫給儀器的欄位，兩個都要。四個子欄位 `question`（還沒定的
是什麼）／`needs`（要做什麼才分得出來）／`issue`（有讀者在等就填 URL）／`opened`（ISO 日期）。
查證做完之後把欄位移除、結論留在 notes，Stage 1.5 的清單就會自己變短。
**只寫散文不補欄位 = Stage 1.5 看不到它 = 那張欠條不存在。**

**Stage 5 REPORT**：`reports/terminology-trends/YYYY-MM.md` 短報告（1-2 頁）：本月新進詞／
收編動態（哪些詞從抵抗走向接受）／誤判翻案／SC 需求變化。這是時間序列的一格，簡潔勝過全面。

**Stage 6 QUEUE**：超自主權項照 hard gate 表進 OBSERVER-QUEUE；缺口餘量 append 進
`reports/research/` 當月 gap 清單。

---

_v1.0 | 2026-08-04 — 誕生於支語深度研究 session，哲宇拍板月度。首輪（研究版，超出月度
規模）：559 次搜索／913 詞條／49 入庫，之後每輪縮小到 6-8 切面 ≤20 條的常規節奏。_

_v1.1 | 2026-12-04 — Stage 2 開搜前先讀 `terminology-gap.md` §讀者現場（孢子收成班轉來的 Threads 讀者詞單）。觸發：@66.koreantranslator 11-03 列的十九個詞，在收成班與本 pipeline 之間掉了一個月。_

_v1.2 | 2026-12-04 — Stage 4 誤判四型加「辭典收錄不等於日常用法」：對象（有收但台灣不拿來直稱）與受眾（沒收但台灣天天說）同一天各撞一個方向。_
