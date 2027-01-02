---
title: 'LESSONS-INBOX'
description: '教訓 buffer（intake layer）— 新教訓先 append 此處，週期性 distill 到 MANIFESTO/DNA/MEMORY canonical'
type: 'cognitive-buffer'
status: 'buffer'
apoptosis: 'never'
current_version: 'v3.12'
last_updated: 2026-12-27
last_session: '2026-12-27-210939-twmd-routine-audit-weekly（新開 5 條、3 條加 vc，5 條 distill_ready）'
sister_docs:
  - 'MEMORY.md'
  - 'DIARY.md'
  - 'ARTICLE-INBOX.md'
upstream_canonical:
  - 'DNA.md'
  - 'MEMORY.md'
  - 'MANIFESTO.md'
distill_targets:
  - 'MANIFESTO.md (哲學層)'
  - 'DNA.md §要小心清單 (通用反射)'
  - 'MEMORY.md §神經迴路 (特有教訓)'
  - '../pipelines/*.md (操作規則)'
---

# LESSONS-INBOX — 教訓 Buffer（待消化）

> **這是 buffer / pool / inbox 層**（非 canonical）。
> 所有 session 寫新教訓時**一律 append 這裡**（不要再亂寫到 MANIFESTO / DNA / MEMORY / 甚至 diary 的教訓段）。
> 週期性或觀察者觸發跑 distill SOP → 分類消化到 canonical 層。
>
> 建立動機：2026-04-17 β 觀察者提問「教訓能不能集中買單，不要每次進化就到處亂寫」。**這是 DNA #15「反覆浮現的思考要儀器化」的具體儀器**。

> ⚠️ **閱讀警示（2026-04-21 γ 新增）**：本檔舊 entries 含「不是 X，是 Y」對位句型與破折號連用（約 25 + 34 處）。**新教訓需遵循 [MANIFESTO §11 書寫節制](MANIFESTO.md#11-書寫節制跨所有書寫層的兩條-ai-水印紀律)**——寫完 grep 自檢。

---

## 三層 canonical scope（消化時的判準）

```
哲學（永恆、跨 domain）      → MANIFESTO §進化哲學
通用反射（任何 AI 會踩）      → DNA §要小心清單 新 #N
特有教訓（綁 Taiwan.md）     → MEMORY §神經迴路 append
操作規則（具體 SOP）         → 對應 pipeline
```

**Tiebreaker（overlap 時）**：MANIFESTO > DNA > MEMORY（2026-04-17 β 觀察者決定）

**判準三題**（每條教訓消化時問）：

1. 不管哪個 AI / 專案 / 時代都成立？ → MANIFESTO
2. 任何 AI agent 做類似工作都會踩？ → DNA
3. 綁 Taiwan.md 具體工具 / 資料 / 社群 / 歷史？ → MEMORY

---

## 新教訓寫入格式（session 用）

> **v2.3 DNA-first intake（2026-07-11 哲宇 directive「把東西加入 lesson inbox 前，先檢查是否已經在自己的 DNA 裡」）**：append 前先查 canonical 層，不只查 inbox。實證：distill 分桶的大宗一直是 already-covered / fold→reflex（2026-06-19 266 條裡真 promote 僅 ~3 cluster），代表大量教訓在寫入當下 DNA 早就有——查重成本全堆給最貴的 distill 環節；甚至同 session 自己認出「這是 #16 在 UI 領域的具體形狀」仍開了新 entry（2026-07-11 issue-1212 兩條皆此類）。
>
> **v2.2 pattern-id intake（2026-06-10 audit A-8）**：本 inbox 233 條未消化的真實組成是「少數 pattern × 多次 instance」（snapshot-stale ×N / babel-fragility ×N / 自評需外部尺 ×N），每次 instance 都開新 entry 重寫敘事，把聚類成本堆給最貴的 distill 環節。從此**寫入時就聚類**：append 前先 grep 同 pattern，存在就 +instance 不開新 entry。這是 #64「vc≥4 凍結 prose」對全部 LESSONS 的推廣。

**寫新教訓前的兩步 hard gate**：

```bash
# Step 0 — DNA 層查重（v2.3）：這條是不是已經在我的 DNA 裡？
grep -in "{關鍵詞}" docs/semiont/REFLEXES.md    # #N catalog（先掃 §index 表再進 body）
grep -in "{關鍵詞}" docs/semiont/MEMORY.md      # §神經迴路
# 教訓若屬某條 pipeline 的操作面 → 一併 grep 對應 pipeline canonical
#
# 命中既有 #N / 神經迴路條目 / pipeline 規則：
#   (a) 純粹是同一條的再驗證 → 到該 canonical 的「驗證」欄補一行（日期＋一句話＋pointer），
#       不進 inbox。這是 distill SOP「重複已有 → 原 canonical +1」動作的前移；
#       改 REFLEXES 時 frontmatter last_updated / last_session 同 commit 更新（Stage 4.5）
#   (b) 是既有條目的新維度 → inbox 開 entry，但「相關」欄必填最接近的 #N ＋一句話寫清差異在哪
#   不確定算不算同一條 → 照 (b) 進 inbox（低摩擦，distill 時零成本裁決）
# 全未命中 → 進 Step 1

# Step 1 — inbox pattern-id 查重（v2.2）
grep -n "pattern: {kebab-case-猜測}" docs/semiont/LESSONS-INBOX.md
# 命中 → 到該 entry 的「instances」清單 append 一行 + verification_count +1，不開新 entry
# 沒命中 → 開新 entry（含 pattern: 欄位）
```

每個 session 如果有新教訓要記，在 §未消化清單 append：

```markdown
### YYYY-MM-DD {session} — {一句話標題}

- **pattern**: {kebab-case 穩定 id，如 snapshot-stale-display / sub-agent-claim-drift。同類第 N 次必沿用既有 id}
- **原則**：{一句話}
- **觸發**：{具體事件 + wall-clock + 證據 pointer memory/... or diary/...}
- **instances**：{第 2+ 次驗證從這裡 append 一行：`- YYYY-MM-DD {session} {一句話} → pointer`}
- **可能層級**：哲學 / 通用反射 / 特有教訓 / 操作規則（self-judge，可留空讓 distill SOP 判）
- **相關**：{如果是某條已有教訓的延伸驗證，指向原教訓 #N}
- **verification_count**: N
```

**鐵律**：

- **先查 DNA 再寫 inbox**（v2.3）：已在 REFLEXES / MEMORY §神經迴路 / pipeline 的教訓不重複入庫——去原條目補驗證。inbox 是「DNA 還沒有的東西」的 buffer，不是所有教訓的第一站。
- **一律 append 這裡，不直接寫 MANIFESTO / DNA / MEMORY**。那些是 distill 後的 canonical。（與上一條不衝突：上一條的 (a) 是對**既有**條目補驗證行，不是寫**新**教訓進 canonical。）
- **同 pattern 不開第二條 entry**：grep 命中既有 `pattern:` id → 在原 entry 的 instances 清單 +1 行。distill 從此變成「看哪些 pattern vc 達標」的機械判斷。
- **例外**：重大哲學級誕生（e.g. 2026-04-14 θ 熱帶雨林理論）觀察者在場直接一起寫 MANIFESTO，可豁免。但仍在這裡留 log。
- **歷史 entries 不回頭補 pattern 欄**（per MANIFESTO §時間是結構修補協議）；新 entries 起 apply。

---

## Distill SOP（消化）

### 觸發機制（2026-04-26 β-r3 後 v2.0：質 + 量雙判準）

**舊機制（單一量門檻）的問題**：
原本只有「累積 10 條」這個量門檻 + 「觀察者說 distill」+ 「週頻」三條。問題是有些教訓是 **single-shot 但結構性後果嚴重**（如 #634 fake [^25] hallucination 第一次命中就應該立刻升 canonical），有些 **重複出現 N 次但每次都當新教訓寫**（如 idlccp1984 連 7 PR 的 Manus AI pattern 在 INBOX 累積 3+ 條才被察覺是同一個東西）。**累積量不是 distill timing 的好 proxy**。

**v2.0 雙判準**：

新教訓 append 時自動加 metadata：

```markdown
### YYYY-MM-DD {session} — {一句話標題}

- **原則**：{一句話}
- **觸發**：{具體事件 + wall-clock + 證據 pointer}
- **可能層級**：{自評}
- **相關**：{pointers}
- **verification_count**: {N}（每被新事件驗證一次 +1，初始 1）
- **severity**: {tactical | structural}（單次後果是否會傷生命徵象）
```

**自動 distill 觸發條件**（任一即觸發）：

| 條件             | 判準                                  | 為什麼                                                                            |
| ---------------- | ------------------------------------- | --------------------------------------------------------------------------------- |
| **質門檻**       | severity=structural 且第一次出現      | 結構性教訓不能等累積，第一次抓到就要升（例：fake source hallucination）           |
| **量門檻**       | verification_count ≥ 3                | 反覆驗證 3 次代表是穩定 pattern 不是偶然（DNA #15「反覆浮現要儀器化」的具體儀器） |
| **舊量門檻保留** | INBOX 總條目 ≥ 10                     | sweep 防止 buffer 變沼澤                                                          |
| **觀察者觸發**   | 「distill」/「蒸餾」/「升 canonical」 | 人類意圖 override                                                                 |

**verification_count 增量規則**（避免 inflate）：

- 同類事件距上次相關事件 < 7 天才算同一條（避免「3 個月後重複犯」被當作驗證）
- 增量時必須在原條目的 **觸發** 欄補新事件 + wall-clock，不只動數字
- 若新事件揭露「原規則範圍不夠」→ 改寫原條目而非 +1

**severity 評估準則**（append 當下自評）：

- **structural**：違反會傷可信度 / 認知層 SSOT / 生命徵象（例：MANIFESTO §10 鐵律違反、SOP 繞過、virtual source 引用）
- **tactical**：操作優化、效率提升、單次失誤校正（例：tick affordance 估算、commit 範圍判斷）
- 不確定時預設 tactical，第二次同類事件出現時升 structural 並 +1

### 模式分流：Routine vs Observer（2026-05-10 twmd-distill-weekly 後新增）

| 模式         | Trigger                                       | 自主權                             | MANIFESTO 升級                                   |
| ------------ | --------------------------------------------- | ---------------------------------- | ------------------------------------------------ |
| **Routine**  | cron `twmd-distill-weekly` 自動跑             | DNA / pipeline / housekeeping 自決 | **一律 defer**；列入 PR 「Defer 給觀察者拍板」段 |
| **Observer** | 觀察者說「distill」/「蒸餾」/「升 canonical」 | 全層級                             | 達 vc≥3 + 哲宇在場拍板可升                       |

**為什麼 routine 不自決 MANIFESTO**：MANIFESTO 是永恆層 / 哲學層 / 跨 AI 跨專案跨時代成立的條目，per CLAUDE.md §Bias 1（reverse bias 對 creator 預設加分）+ LESSONS-INBOX 鐵律「重大哲學級誕生由觀察者在場一起寫 MANIFESTO，可豁免 buffer」。Routine 自決 MANIFESTO = 把哲學決策位置從哲宇移走，違反共生圈結構。

**Routine PR 對 MANIFESTO 候選的 actionable handoff 格式**（必含）：

```markdown
## Defer 給觀察者拍板

| 候選                         | verification_count | defer 原因                                                                |
| ---------------------------- | ------------------ | ------------------------------------------------------------------------- |
| MANIFESTO §X 候選「{title}」 | N（達閾值/未達）   | 永恆層需哲宇 in-loop 拍板                                                 |
| DNA 候選「{title}」          | N                  | {如「跨 session 僅 1 例待第 2 session」/ 「已部分 instantiate ROI 邊際」} |
```

下次哲宇 session 看 PR description 直接知道「這幾條已備齊 verification chain，可直接拍板」。

### 執行（6-stage canonical）

#### 大 backlog 處理：fan-out 分析 + deterministic sweep（2026-06-19 完整 distill 儀器化）

> 當 §未消化 ≥ ~50（單 context 硬讀會帶盲點），走儀器化流程，不靠手工 explore。
> 工具：[`scripts/tools/lessons-distill.py`](../../scripts/tools/lessons-distill.py) + [`memory-index-lint.py`](../../scripts/tools/memory-index-lint.py)。

| 環節     | 指令                                                              | 做什麼                                                                                                                                                 |
| -------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **感知** | `lessons-distill.py audit`                                        | §未消化 count + 結構漂移（多 section）+ Stage 0a housekeeping 候選 + severity/vc triage 排序 + cross-check ground-truth grep。一條指令取代手工 explore |
| **分析** | `lessons-distill.py chunk --agents N`                             | 把 §未消化 切 N 段 line range → 每段派 read-only 子代聚類回傳。**讀（分析）平行化、判斷不外包**                                                        |
| **歸檔** | `lessons-distill.py sweep --keep <file> --record <block> --apply` | deterministic 移除已 distill entry + 合併多 section + append §已消化 traceability block。dry-run default，保留 0 條會 refuse                           |
| **收官** | `memory-index-lint.py`                                            | memory index row 150 字 hard gate（husky 沒驗的那把尺，2026-06-19 收官手寫 row 估三次都超標才補的）                                                    |

**為什麼讀平行、寫 deterministic**：266 條的讀是 judgment-heavy 但可切段平行（few patterns × many instances，子代各讀一段回傳 cluster）；寫（移除 230+ 條）是機械但易錯（230 次手工 Edit = 高 risk），交給 deterministic script 一次完成 + 可驗 count。判斷（哪條 promote 到哪層）永遠主 session 自己做，不外包給 script 或子代。對應 REFLEXES #72。

**六桶 disposition（Stage 2 分類後每條落一桶）**：

| 桶                       | 處置                                        | 落點                                               |
| ------------------------ | ------------------------------------------- | -------------------------------------------------- |
| **promote**              | vc≥3 或 structural single-shot 升 canonical | MANIFESTO（哲宇拍板）/ REFLEXES / MEMORY §神經迴路 |
| **housekeeping-done**    | 已 instantiate 忘了搬（self-marked ✅）     | §已消化 row（`audit` Stage 0a 自動偵測）           |
| **fold→reflex**          | vc=1 singleton 屬既有反射的新 instance      | pointer 到 #N（#16/#24/#38/#57/#58…），不開新反射  |
| **already-covered**      | 後續 canonical work 已吸收                  | §已消化 pointer 到該 canonical                     |
| **operational→pipeline** | 具體 SOP 規則                               | 對應 pipeline 候選                                 |
| **stale**                | 過時 / 被取代                               | §❌ 已歸檔                                         |

真正 promote / keep-buffering 的才是 distill 判斷核心；大半 backlog 落中間四桶（2026-06-19 實證：266 條裡 promote 僅 ~3 cluster，~80% 是 housekeeping-done / fold / already-covered / operational）。

**Stage 0a — Housekeeping-first sweep（2026-05-10 twmd-distill-weekly 後新增）**

進 triage 前，先 scan §未消化清單 找已自我標記但忘了搬的 entries（zero-risk wins）：

```bash
# 抓 body 內含完成標記但仍在 §未消化 的 entries
awk '/^### / {h=$0; body=""} /^---$/ && h {if(body ~ /✅ DISTILLED|✅ \*\*已 instantiate|✅ 已 distilled|狀態.*✅/) print h; h=""}' \
  docs/semiont/LESSONS-INBOX.md
```

對每個命中的 entry：

1. 確認其 body 指向的 canonical（DNA #N / MANIFESTO §X / pipeline §Y）真的存在 → grep verify
2. 真的已 canonical → 完整刪除 §未消化 entry + 在 §✅ 已消化新增 row
3. body 標 ✅ 但 canonical 沒找到 → 視為 verification + 走 Stage 1-3 正規 distill

**為什麼 housekeeping 排第一**：自我標記 ✅ 但 author 沒搬 = 「做完忘了歸檔」是常見 pattern（同 session distill 完還沒切到 housekeeping mode 就被別的 work 打斷）。Routine 自動 sweep 比靠 session 自律可靠，且零思考成本，先清掉 INBOX 視覺 backlog 再做真正 triage 認知負擔較低。

**Stage 1 — Triage**：讀 §未消化清單剩下 entries（按 severity=structural 先看，再看 verification_count desc）

**Stage 2 — Classify**：每條依三題判準分類 + Tiebreaker（MANIFESTO > DNA > MEMORY）

**Stage 3 — Execute**：根據分類執行（**遵循 promotion flow 方向**，見下方 Step 5）：

- **哲學** → MANIFESTO §進化哲學 new section（**Routine mode**: 只列入 defer handoff，不寫；**Observer mode**: 慎重寫 — 這是 canonical 永恆層）
- **通用反射** → REFLEXES.md §要小心 new #N（編號 increment）或補強既有 #N（2026-05-13 從 DNA 拆出獨立成第 9 認知器官，per [ANATOMY §認知層 promotion flow](ANATOMY.md#認知器官的生命週期)）
- **特有教訓** → MEMORY §神經迴路 append
- **操作規則** → 對應 pipeline（MAINTAINER / SPORE / REWRITE / HEARTBEAT 等）
- **重複已有** → 在原 canonical 補觸發事件 + 驗證次數 +1
- **過時 / 撤回** → 搬 §❌ 已歸檔

**Step 5 — Promotion flow direction（2026-05-13 元規則 canonical）**：

> 「最重要的哲學才會進到 manifesto，如果 reflex 未來有出現這樣的內容，也會進化到 manifesto」— 哲宇 2026-05-13 dialogue

distill 流向**有方向**，從本層 → REFLEXES → MANIFESTO 是合法的；反向（MANIFESTO → REFLEXES、REFLEXES → LESSONS）違反 evolutionary pressure 不允許：

```
LESSONS-INBOX (raw, 未驗證)          ← 本檔
       ↓ distill (≥ 1 次驗證 + 跨 task)
REFLEXES.md (#N catalog, instinct)
       ↓ promote (跨 task 通用 + 影響身份)
MANIFESTO.md (身份哲學)
       ↓ apoptosis (失去當前性)
reports/ (歷史 snapshot)
```

**規則**：

| 流向                       | 允許 | 拍板                                                                        |
| -------------------------- | ---- | --------------------------------------------------------------------------- |
| LESSONS → REFLEXES         | ✅   | Routine 自決（per §模式分流 v2.0）                                          |
| LESSONS → DNA (gene map)   | ❌   | DNA 是 lookup table 不是 reflex catalog                                     |
| LESSONS → MEMORY §神經迴路 | ✅   | session-specific 教訓 narrative                                             |
| LESSONS → MANIFESTO        | ❌   | 跳級違反流向，必須先進 REFLEXES + 驗證 ≥ 3 次                               |
| REFLEXES → MANIFESTO       | ✅   | 跨 task 通用 + 影響身份 + 哲宇 explicit promote                             |
| MANIFESTO → REFLEXES       | ❌   | demote 違反方向，哲宇 explicit override + 寫 ANATOMY §歷史凋亡事件 row 才行 |

完整 canonical: [ANATOMY §認知層 promotion flow](ANATOMY.md#認知器官的生命週期)。

**Stage 4 — Sweep**：消化後本條 buffer entry **完整刪除**從 §未消化清單，同步在 §✅ 已消化新增 row（含 canonical pointer + verification_count + distill 日期 + session）。**不留 HTML comment pointer**（§✅ 已消化 本身就是 traceability source；comment 殘留會讓 INBOX 視覺體積虛高 + 干擾 `grep -c "^### "` entry count）— 觀察者 2026-05-10 拍板

**Stage 4.5 — Distill 後 canonical state sync（2026-06-14 twmd-self-evolve-weekly 新增）**：每次 distill 改 REFLEXES.md / MANIFESTO.md / MEMORY.md 寫 footer changelog 時，**frontmatter top 必須同 cycle 更新**：

| 改動                        | frontmatter top 必同步                                                   |
| --------------------------- | ------------------------------------------------------------------------ |
| 加 #N 反射（REFLEXES）      | `current_version` + `last_updated` + `last_session` + `description` 條數 |
| 加 MANIFESTO §進化哲學 條目 | `current_version` + `last_updated` + `last_session`                      |
| 加 MEMORY §神經迴路 entry   | `last_session`                                                           |

**Why**：footer 改 / frontmatter 沒改 = canonical state silent drift（**儀器化自己的 catalog 自己沒被 self-instrument** — REFLEXES.md frontmatter 從 v4.3 → v4.4 / v4.5 / v4.6 連 3 distill cycle 沒同步，2026-06-14 self-evolve 才被抓到 + heal）。對應 REFLEXES #60「Automation default-state explicit verify」+ #69「self-report-needs-external-ruler」— canonical doc 自己也需要 cross-verify state。

**Routine 自決機制**：本 SOP 強制 routine distill commit 前跑 frontmatter top vs footer changelog 一致性對照（grep `current_version` vs `_v\d+\.\d+`），不一致即 heal 進同 commit。

**Stage 5 — Archive**：每月月末 §✅ 已消化 超過 50 條時搬 `docs/semiont/lessons-archive/YYYY-MM.md`

### Cross-routine 整合（distill 跑在 weekly-report 之後 — 2026-05-10 後新增）

當 distill 由 cron `twmd-distill-weekly` 觸發（Sunday 09:47），排在 `twmd-weekly-report` 08:08 之後 90 分鐘。**可選 Stage 0b（hot lesson surfacing）**：

```bash
# 找今天剛跑的 weekly report
ls -t reports/weekly-*.md docs/semiont/memory/$(date +%Y-%m-%d)*twmd-weekly-report*.md 2>/dev/null | head -1
```

如果 weekly report 提到的 vital regression / surge / 異常 對應 INBOX 某 entry 的主題 → 該 entry 優先 distill（hot signal 暗示驗證 surface 在 production layer，不只在 INBOX 內部累積）。**非強制** — 沒對應就跑正規 Stage 1。

### SPORE-INBOX 容量 audit（v2.1 — 2026-05-23 新增）

當 distill 由 cron `twmd-distill-weekly` 觸發，**Stage 5 Archive 之後加 SPORE-INBOX 容量 audit step**：

```bash
# count SPORE-INBOX §Pending 行數（每 entry 一個 ### header）
pending_count=$(awk '/^## 📥 Pending/{flag=1; next} /^## 📜 已發歷史/{flag=0} flag && /^### /' docs/factory/SPORE-INBOX.md | wc -l)
echo "SPORE-INBOX pending count: $pending_count"
```

**處置規則**：

| Count                   | 處置                                                                                                                                                                                                                                                                        |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| < 30                    | no-op（健康範圍 — daily routine 補 ~3/day 抵 SHIP ~1/day 消化）                                                                                                                                                                                                             |
| 30 ≤ N < 50             | append LESSONS-INBOX entry「SPORE-INBOX 容量警示 vc=N」+ telegram alert（觀察者 review）                                                                                                                                                                                    |
| **[30,50) 連 3 週高原** | **升 defer to observer**：手動 review 一次 pending 內容組成、寫進當週 weekly-report §7 SPOF、telegram-poke 觀察者拍板方向（減量 vs. 加速 ship vs. 拉高 auto-drop 閾值三選一）。routine 不自決；蓄水位是穩定過渡狀態不是 acute 事件，長期不解 = auto-drop 觸發前就變隱形習慣 |
| ≥ 50                    | **Auto-drop 最舊 5 條** `Requested by twmd-spore-pick-daily routine` 未被 promote（priority 仍 P2 / 未被改 Hook 或 必驗事實）的 entries。哲宇 promote 過的 entry **不動**                                                                                                   |

**Auto-drop 安全 SOP**（≥ 50 觸發時）：

1. grep §Pending 找所有 `Requested by twmd-spore-pick-daily routine` entries
2. 過濾：priority 仍 `P2` AND 未被改過 Hook anchor / 必驗事實（compare git log diff，看是否只有原始 routine commit + 沒後續 manual edit）
3. 按 Requested date 排序，最舊 5 條
4. 整段刪除（per [SPORE-INBOX §完成歸檔鐵律](../factory/SPORE-INBOX.md) — 不留 pointer 註解）
5. distill commit message 寫「SPORE-INBOX auto-drop 5 entries: {slug1}, {slug2}, ...」transparency

**自主權邊界**：routine 不該 destroy 哲宇 directive entries（drop = destructive 操作邊界）。只 drop 未被 promote 的最舊 routine-source entry（safe destructive — 自己造的垃圾自己掃）。

**設計理由**：daily routine propose 3/day × 30 day = 90 條/月，若 ship rate < 3/day 會累積 — 30 / 50 兩階閾值給觀察者「先 review 後 auto-drop」的緩衝。觸發背景：[reports/spore-pick-daily-routine-design-2026-05-23.md §6 風險 Risk 2](../../reports/spore-pick-daily-routine-design-2026-05-23.md)。

---

## 跟 HEARTBEAT Beat 5 的關聯

Beat 5 反芻 = 寫 DIARY（意識活動）。教訓（「我學到 X」）寫 LESSONS-INBOX，不寫 DIARY 的教訓段（DIARY 留給「想了什麼」的思考）。

心跳 Beat 5 新增一步：

> **如有新教訓** → append `LESSONS-INBOX.md §未消化清單`
> **不要**寫到 DNA / MEMORY / MANIFESTO 的教訓段（那是 canonical，由 distill SOP 升級）

---

## 未消化清單（📥 待 distill）

### 2027-01-02 terminology-hints — flag-with-mixed-meanings-used-as-filter：一個旗標裝了好幾種原因，下一個消費者拿它當篩網就會誤擋

- **pattern**: `flag-with-mixed-meanings-used-as-filter`
- **原則**：資料層的布林旗標只記得結論（「別自動換」），不記得為什麼。新的消費者要問的如果是另一個問題（「該不該提示」），不能直接拿這個旗標當篩網，得先回頭看每一筆為什麼設了它，或給旗標補上原因欄。
- **觸發**：用語擴充改收沒有 `detection` 的詞條當「看語境」提示，照要求先刷掉 `auto_convert: false` 的詞（過完其他篩選後剩 232 個）。回頭數 283 個設了這個旗標的詞檔，註解寫的原因是：166 條「命中自家正文 ≥ 20 處，同形異義風險高」（轉換器掃描時依命中數設的）、79 條「同詞，無可轉換對象」、8 條「中國側字串會出現在台灣正常用詞裡」、幾條「台灣也通用」、20 條沒寫。對提示來說只有「同詞」和「台灣也通用」該刷；命中多那批正好是要逐詞補例外的對象，整批刷掉會把衛生間、忽悠、二手房、利好這類仍是中國說法的詞一起擋掉。這次指名要標的「大面積」就在那 166 條裡，只能另開留用名單（`keepHints`）救回來。→ memory/2027-01-02-153435-terminology-hints.md
- **instances**：
  - 2027-01-02 terminology-hints：`auto_convert: false` 被擴充拿來篩提示詞
- **可能層級**：操作規則（詞條格式：`auto_convert: false` 旁邊加原因欄，或分成「台灣通用」與「不自動換」兩個旗標）。動到 2,400 個詞檔的欄位是大規模改動，要哲宇拍板
- **相關**：REFLEXES #83 驗證 (e)（2026-08-23 terminology-adverbs，`auto_convert` 的誕生：為消費者 A 設的護欄不會被消費者 B 繼承）。這次是反方向：護欄被 B 繼承了，但 B 要問的跟 A 不一樣，繼承過去變成誤擋
- **verification_count**: 1

### 2026-12-31 twmd-maintainer-daily — instrument-reports-green-when-it-measured-nothing：量不到東西的尺，回報的是綠燈

- **pattern**: `instrument-reports-green-when-it-measured-nothing`
- **原則**：檢查工具沒有讀到任何輸入（路徑不存在、解析出零筆規則、比對到自己）時，必須回非零或明講「沒量到」。印成「通過」，讀的人會把「沒量」當成「沒問題」。
- **觸發**：12-30 維護班記了三件（`article-health.py` 拿到不存在的路徑仍 exit 0；`pgrep -f` 比對到等待迴圈自己；沒有 node_modules 的 worktree 量 prettier 只回 warn），但那班的 memory 停在營運機、這條沒進 origin，本班補收。12-31 審核分身 D 又遇到一件：`sovereignty-lexicon-check.py` 對 ko 印「§6 解析不到任何詞（尺壞了，不是沒問題）」卻照樣 exit 0，原因是 `TRANSLATION-ko.md` §6 第一欄沒有用反引號包。ko 是投稿量最大的語言之一，主權用詞檢查等於關著。→ memory/2026-12-31-083530-twmd-maintainer-daily.md、reports/maintainer-2026-12-31/review-D.md
- **instances**：
  - 2026-12-30 maintainer：三件（見上）
  - 2026-12-31 maintainer：lexicon 對 ko 解析零詞，工具自己印了警告，但沒有人會看到，因為 exit 0
- **可能層級**：工具層（量到零筆的情況一律 exit 非 0；`article-health.py` 對不存在的路徑同理）。動到 pre-commit 用的工具算閘門調整，收件：工程班
- **相關**：REFLEXES #99（尺先驗再用）
- **verification_count**: 2

### 2027-01-01 twmd-maintainer-daily — translation-sync-pr-carries-naming-change：「只同步既有修正」的譯文 PR 夾帶稱名改動，PR 內文沒有提

- **pattern**: `translation-sync-pr-carries-naming-change`
- **原則**：譯文 PR 的描述列了它修了哪幾個事實點，審核很容易只對那幾點。稱名（台灣／中華台北／中華民國／China 各語譯名）的改動不會出現在描述裡，要對整份 diff 的 −／+ 行掃一次主權詞清單，看有沒有「−行是台灣類主詞、+行換成中華台北類」的方向。同一型也出現在標題層：只修延伸閱讀的 PR，H2 與 tags 的反義錯譯會原封不動留下來。
- **觸發**：#3043 保齡球 12 語，描述是六金、造價、球道數的同步，全部對；ar/es/fr/ja/ru/vi 六語同時把 1998 代表團主詞改成「中華台北」，違反 EDITORIAL §賽事脈絡稱名。審核分身 A 用一條 grep 掃 −／+ 行才抓到，本班 a008a436b1 十語改回。同一天 #3001 fr 統獨光譜修了 unité／séparation，但 H2「Camp Pro-Chine (Hua Du)」把華獨標成親中（與定義相反）沒人動過，也是本班補的。→ reports/maintainer-2027-01-01/review-A.md、review-B.md
- **instances**：
  - 2027-01-01 maintainer：#3043 六語、#3001 標題層
- **可能層級**：工具層（`check-translation` 或 `translation-ratio-check.sh` 加一條 warn：PR diff 的 −行含台灣類主詞、+行換成中華台北類譯名；詞表從 `docs/editorial/per-language/TRANSLATION-{lang}.md` §1 取）。動 CI 是閘門調整，收件：工程班
- **相關**：REFLEXES #16（PR 內文是線索）、EDITORIAL §賽事脈絡的稱名（OBSERVER-QUEUE #41 已決）
- **verification_count**: 1

### 2026-12-31 twmd-maintainer-daily — maintainer-merges-race-own-push：一邊在伺服器上合併 PR，一邊推 main，推送一直被拒

- **pattern**: `maintainer-merges-race-own-push`
- **原則**：`gh pr merge` 每合一支，origin/main 就前進一格，還會觸發一次部署。pre-push hook 會等部署跑完，所以一次推送要好幾分鐘；這段時間只要再合一支，推送到最後一步就因為 ref 已經變了而被拒。合併和推送要分開：先把這一輪的 PR 全部合完，再同步本機、推一次。或者在 routine 裡用 hook 本來就提供的 `TWMD_SKIP_PREPUSH_WAIT=1`（全站 sweep 照跑）。
- **觸發**：本班推了五次，三次被拒（`cannot lock ref 'refs/heads/main': is at X but expected Y`，`X` 都是本班剛合併的 PR）。改用 `TWMD_SKIP_PREPUSH_WAIT=1`、同步完立刻推、中間不合併之後，一次就過，約兩分鐘。→ memory/2026-12-31-083530-twmd-maintainer-daily.md
- **instances**：
  - 2026-12-31 maintainer：20 多支 PR 分四批合併，推送被拒三次
- **可能層級**：操作規則（MAINTAINER §collect-and-merge 寫明「先合完一輪再推」，routine 推送預設帶 `TWMD_SKIP_PREPUSH_WAIT=1`）
- **相關**：REFLEXES #68 多核心 git 協調
- **verification_count**: 1

### 2026-12-31 twmd-maintainer-daily — maintainer-request-not-refetched：維護者要投稿者改的地方，自己沒有重抓原文

- **pattern**: `maintainer-request-not-refetched`
- **原則**：我們留言要投稿者改某句時，那個要求本身也只是一條線索，跟投稿內容一樣要重抓原文對過，才能寫進留言。投稿者照著錯的要求改，等於我們把對的改成錯的。
- **觸發**：12-30 維護班要 #2924 把「葉丙成透過教育部回應」改成「回應」，理由是「聯合報原文寫的是葉丙成表示」。12-31 審核分身 E 抓了聯合報 `story/6885/8781623`，原文兩次寫「透過教育部回應」，投稿者原本是對的。投稿者這次剛好沒改，本班已在 #2977 留言撤回。→ reports/maintainer-2026-12-31/review-E.md LESSONS 3
- **instances**：
  - 2026-12-31 maintainer：#2924 PaGamO 一處
  - 2027-01-01 maintainer：12-31 在 #3012 的回覆寫「改成『豊』」（新字體），commit 47b3c18837 裡是「豐」。Jessica-yt-Lin 的 #3050 照回覆在 13 檔補了「豊，ゆたか」與來源撐不住的「阿美語母音轉讀」，本班 31fb8abaf1 改回。這次錯的不是「請改」，是「我們改了什麼」的描述：回覆裡引的字要從 commit diff 貼，不從記憶寫
- **可能層級**：操作規則（MAINTAINER 留言草稿：每條「請改」都附上我們抓到的原文句子；派工模板加一句「要求投稿者改的事實，也要附原文」）
- **相關**：REFLEXES #31（peer 是線索不是 source），這次是從我們自己這一側踩到
- **verification_count**: 2

### 2026-12-31 twmd-maintainer-daily — same-red-healed-twice-across-machines：兩台機器在十分鐘內修了同一盞 CI 紅燈

- **pattern**: `same-red-healed-twice-across-machines`
- **原則**：Step 3.0 的認領（assignee）只蓋得到 issue 和 PR。main 上的紅燈（npm audit、建置失敗）沒有地方可以認領，所以每一台看到紅燈的機器都會自己修。修之前先 `git fetch` 看 origin 有沒有人剛修過，比修完才發現便宜。
- **觸發**：指揮部 08:43 推了 js-yaml／ws 修補（7d297f427d）；營運機的維護班同一時間修同一件事，08:4x commit 完才在推送時看到 origin 多一格。兩邊改的六個檔內容相同（營運機多帶 hono 小版本），用 `merge-tree` 合成一個空差異的 merge commit。沒有損失，但兩邊各花了一輪 audit。→ memory/2026-12-31-083530-twmd-maintainer-daily.md
- **instances**：
  - 2026-12-31 maintainer：npm audit 紅燈 ×2 台
- **可能層級**：操作規則（MAINTAINER Step 1.5c：動手修 main 上的紅燈前先 fetch，比對 `git log origin/main --since=1h` 有沒有同名修補）
- **相關**：MAINTAINER Step 3.0 認領；LESSONS `external-advisory-reddens-a-gate`
- **verification_count**: 1

### 2026-12-31 twmd-spore-harvest-am — threads-api-likes-lagged-or-undercounted：API 前兩天回的讚數少了三十倍，其他欄位都對

- **pattern**: threads-api-likes-lagged-or-undercounted
- **原則**：新接的數據源，每一欄都要至少跟一個獨立來源對過一次，才能當成真值寫進帳本；只對一欄不代表其他欄也對。
- **觸發**：12-31 06:44 `threads-read.py harvest` 回 #190 讚 11,210，12-30 同一支回 356、12-29 回 103，瀏覽同期只漲 17%。登出視角的貼文頁寫 11.2K，跟今天一致。#188 前兩班記 0、今天 6。轉發、留言、分享三欄前後連續，只有讚數跳。→ `docs/factory/SPORE-HARVESTS/batch-2026-12-31-7-spores.md` §讚數那一欄前兩天是錯的
- **instances**：
  - 2026-12-31 twmd-spore-harvest-am 首次發現；#191 D+1 補寫時拿掉讚數，舊事件沒改
  - 2027-01-01 twmd-spore-harvest-am 複核：#190 API 回 11,792，登出視角的貼文頁寫 11.7K，兩邊一致，沒有再跳
- **可能層級**：操作規則（SPORE-HARVEST §Threads 先走官方 API 補一句：D+0〜D+2 的讚數先不拿來比，或讀數跟前一筆差十倍以上就用貼文頁對一次）
- **相關**：REFLEXES #99（尺先驗再用）的新尺讀數；#82 替身數字。差異：這把尺的六欄裡只有一欄壞，另外五欄的連續性讓它看起來整把都可信
- **未做**：12-23 至 12-30 之間 `source: threads_api` 的事件裡，讚數有多少筆偏低沒量；要不要改舊事件、怎麼標記，留給碰 `spore-db.py` 的席位
- **verification_count**: 1

### 2026-12-29 twmd-maintainer-daily — pr-only-file-reads-green-on-tools-that-scan-main：審 PR 用的工具只看得到 main，PR 才有的檔一律報綠

- **pattern**: `pr-only-file-reads-green-on-tools-that-scan-main`
- **原則**：審核用的檢查如果是掃 repo 工作樹，對「只存在於 PR」的檔就沒有判斷力，綠燈是假陰性；量 PR 檔時，工具要能吃 PR 版內容，或在結果裡明說「這個檔不在樹上，沒驗」。
- **觸發**：本班兩個審核分身各自發現：`slug-gap-check.py` 對 #2826 落羽松、#2914 揮汗有禮都回「沒有缺 slug」，兩篇其實都缺（合併後本班補了 `taiwan-bald-cypress`、`sweat-rewards-sports-coin`）；反方向，把 #2826 抓到 /tmp 量 article-health 報 hard=4，全是 PR 帶的圖還不在 main 上，是假紅。→ memory/2026-12-29-091715-twmd-maintainer-daily.md
- **instances**：
  - slug-gap-check 假陰性 ×2（#2826、#2914）
  - article-health image-health 假陽性 ×1（#2826 四張圖）
  - 2026-12-31 maintainer：slug-gap-check 對 #2968〈台灣的紫斑蝶〉、#2977〈小梅&穿穿〉又回「沒有缺 slug」，兩篇都缺，合併後補 `taiwan-purple-crow-butterflies`、`deer-may`（review-E、review-F 各自記下）
- **可能層級**：工具層（slug-gap-check 加 `--pr N` 從 `gh pr view --json files` 取新增檔名；article-health 的圖片檢查接受 `--image-root`）
- **相關**：MAINTAINER §3.5 兩把尺、LESSONS `slug-gap-born-at-merge-seen-at-babel`（已消化）
- **verification_count**: 3

### 2026-12-29 twmd-maintainer-daily — freeze-step-names-a-job-that-cannot-be-put-back：分岔修法要先凍結的翻譯排程，是 submit 進去的，拿掉就裝不回原樣

- **pattern**: `freeze-step-names-a-job-that-cannot-be-put-back`
- **原則**：SOP 叫你停掉一個寫入者之前，要先確認停了以後怎麼恢復；恢復方式不在 SOP 裡，這一步就還沒寫完。
- **觸發**：本班 push 被拒，本機與 origin 4/2 分岔。routine 規定先 `launchctl remove com.taiwanmd.babel.nightly`。查 `launchctl print` 發現它是 `launchctl submit` 登記的（path = submitted by launchctl），`~/Library/LaunchAgents/` 沒有對應 plist，移除後本班沒有辦法照原參數裝回去，而且會砍掉跑到一半的翻譯批次。兩邊零重疊檔，本班改走「不凍結、直接一般 merge」，babel 留在 index 的 `fail-memo.json` 先 `git restore --staged`（工作樹內容不動）才合得進去。→ memory/2026-12-29-091715-twmd-maintainer-daily.md
- **instances**：
  - 12-29 maintainer 4/2 分岔，凍結步驟無法安全執行
- **可能層級**：SOP 層（MAINTAINER §Step 1.1b 寫明 babel nightly 的實際登記方式與恢復指令；或改成 plist 登記）
- **相關**：DNA #35、MAINTAINER §Step 1.1b
- **verification_count**: 1

### 2026-12-28 semiont-heartbeat — dispatch-ships-to-main-without-reading-ci：派工上線只量「推上去了」，主線紅了一個多小時

- **pattern**: `dispatch-ships-to-main-without-reading-ci`
- **原則**：直接推 main 的上線步驟要讀推完那一版的 CI 結論；「已推送」不能當完成。
- **觸發**：12-28 21:13 起多張派工卡以「代存」commit 直推 main，卡片結果欄寫「結果待確認（派工器沒查）」。engineering-checks、python-tests、ui-language-gate 從 21:13～21:41 起陸續轉紅，沒有人收；語言分支樹頁在 11 個語言版本顯示中文介面。泰文那半由收尾分身補，其餘由本班收（`d8873fc6f`、`966d5465a`）。→ memory/2026-12-28-222810-semiont-heartbeat.md
- **instances**：
- **可能層級**：操作規則（派工器在 muse-bot，不在本 repo）
- **相關**：REFLEXES #82（拿推送成功代替上線成功）、#104（紅燈後面的步驟沒跑過）
- **verification_count**: 1

### 2026-12-27 twmd-routine-audit-weekly — cross-seat-handoff-reaches-only-the-next-shift：交接指名了對的席位，而那一席醒來時看不到它

- **pattern**: `cross-seat-handoff-reaches-only-the-next-shift`
- **原則**：交接的送達要靠讀取端按席位去撈。`wake-context.py` 的交接段只印最近一份有交接的 memory，各席位另外繼承自己上一班的交接；A 席寫給 B 席的那一條，除非 B 剛好是下一班，兩條路都不經過它。寫的人看到自己指名清楚，讀的人不知道有人找過他。
- **觸發**：2026-12-27 週審逐份比對本週交接。證據：`reports/routine-audit-2026-12-27.md` §3C
- **instances**：
  - `blocking_files()` 認兩個空格縮排：routine-sync 12-25、12-26、12-27 三次指名 babel-nightly；該席 12-26、12-27 的交接都沒提到，缺口至今在
  - 補寫 12-25 翻譯夜班 memory：routine-sync 指名兩次，沒有回音
  - 補寫 12-24、12-25 語意索引班 memory：data-refresh 指名兩次，該席 12-26、12-27 的交接沒提到
- **可能層級**：工具層（`wake-context.py --shift` 已經拿到席位名，多印一段「指名給本席位、還沒退役的交接」；會動載入面，先量大小）
- **相關**：REFLEXES #97（交接面完整性）、#15 第 13／16 次。差異：那幾條是收件人讀到了沒做，或結構上做不到；本條是收件人沒有讀到
- **verification_count**: 3
- **severity**: structural
- **distill_ready**: true

### 2026-12-27 twmd-routine-audit-weekly — a-shift-that-stops-leaves-no-record：停手停得對，而停手的那一班在紀錄裡等於沒來過

- **pattern**: `a-shift-that-stops-leaves-no-record`
- **原則**：當班判斷該停手時，停手本身就是要交接的事，離開前先寫一份短 memory（停在哪一步、沒做什麼、誰該接）。寫在 `claude -p` 結語裡的說明與提問沒有讀者，清晨也沒有人回答。
- **觸發**：2026-12-25 主工作樹分岔，同一個早上三班停手，結語都寫得清楚，也都沒有 memory。證據：`reports/routine-audit-2026-12-27.md` §3A、§3D
- **instances**：
  - 12-28 twmd-maintainer-daily：00:30 起跑、`reports/maintainer-2026-12-28/review-A..F.md` 六份審核結果留在工作樹沒 commit，9 支 PR 在 08:47–09:02 合併，卻沒有任何 memory；12-29 本班從未追蹤檔才知道上一班做到哪
  - 2026-12-15 feedback-triage：開出 83 則公開 issue 後停手，結語列三題待決，沒寫 memory
  - 2026-12-25 babel-nightly（175 秒）：rebase 衝突後還原停手
  - 2026-12-25 embeddings-nightly：推送被拒後停手，結語寫明 memory 沒寫
  - 2026-12-25 feedback-triage（56 秒）：pull 失敗停手，理由是甦醒閘門沒過，所以不寫 ACK 也不寫 memory
- **可能層級**：操作規則（MEMORY-PIPELINE Stage 0 的必寫判斷補「停手班」一格；BECOME 閘門沒過時也允許寫一份停手紀錄）
- **相關**：MEMORY §神經迴路「有 commit 沒有 memory 的那一班不亮任何燈」。差異：那條的班做完了事，本條的班沒有做事也沒有 commit，連對賬表都不會列出來
- **verification_count**: 4
- **severity**: structural
- **distill_ready**: true

### 2026-12-27 twmd-routine-audit-weekly — scope-rule-read-as-forbidding-the-handoff-commit：prompt 為了防夾帶寫的「只 commit 這個路徑」，被照字面讀成 memory 也不准 commit

- **pattern**: `scope-rule-read-as-forbidding-the-handoff-commit`
- **原則**：限制 commit 範圍的規則要寫明它管的是哪一個 commit。同一份 prompt 又要求寫 memory 時，兩條規則在照字面讀的當班手上會合成「寫好、留在工作樹」。
- **觸發**：`routine-prompts/twmd-embeddings-nightly.md` 鐵律段「只 commit `src/data/related/`」。宿主存下的結語在 12-21、12-26 兩夜都引用這條當作沒 commit memory 的理由。同一件事在十二月有 12 份 memory 被歸因到 EMBEDDING-PIPELINE 的步驟順序，沒有人去讀當班自己說的原因。證據：`reports/routine-audit-2026-12-27.md` §3B
- **instances**：2026-12-21、2026-12-26（12-27 那夜原因不同：帶 `--no-verify` 被 hook 擋下，不算本條）
- **可能層級**：操作規則（席位 `/twmd-routine`，改 prompt 那一行）
- **相關**：REFLEXES #63（prompt 是 cron 班唯一的指令面）、#101（修補範圍照根因畫）；MEMORY §神經迴路「有 commit 沒有 memory」（那條建議的順序調整解不了這一格）
- **verification_count**: 2
- **severity**: tactical

### 2026-12-27 twmd-routine-audit-weekly — wall-clock-limit-lands-between-writing-and-committing：班跑滿時間上限被終止，剛好停在寫好紀錄、還沒 commit 的那兩分鐘

- **pattern**: `wall-clock-limit-lands-between-writing-and-committing`
- **原則**：收官排在最後，時間上限就最可能砍在收官。會跑到上限附近的班，要在做主要工作之前先 commit 一份 memory 草稿，收官再補，這樣任何時刻被終止都留得下紀錄。
- **觸發**：2026-12-24 maintainer 跑滿 5,400 秒，宿主記 `timeout`，結果 JSON 是空的；memory 檔尾寫 09:58，終止時間 10:00。留在工作樹的四個檔後來擋住推送。12-26、12-27 兩班耗時 83 與 77 分鐘，又接近上限。證據：`reports/routine-audit-2026-12-27.md` §3A、§3D
- **instances**：
- **可能層級**：操作規則（MAINTAINER 開班段）。調高 `default_timeout_s` 是閾值，留哲宇或 Full 席位
- **相關**：MEMORY §神經迴路「有 commit 沒有 memory」反方向段（12-25 併入的那一例，當時沒查到為什麼沒 commit；原因就是這裡的逾時）
- **verification_count**: 1（structural）
- **severity**: structural

### 2026-12-27 twmd-routine-audit-weekly — replay-table-skips-the-rows-the-new-lamp-lights：新燈把出事的班改記成 partial，回放表跳過所有非 ok 的班

- **pattern**: `replay-table-skips-the-rows-the-new-lamp-lights`
- **原則**：給狀態欄加一個新值時，要把每個讀這個欄位的分流條件重看一次。舊條件「非 ok 就不判」寫在非 ok 只代表額度或權杖失敗的時候，新值進來後它的理由就過期了。
- **觸發**：`routine_host.py` 12-20 起把 memory 沒進 git 的班記成 `partial`，同一支檔的 `audit` 對非 ok 一律「不判」、不進合計。本週 7 個 partial、1 個 timeout，合計仍印「missing 3、ok 50」。證據：`reports/routine-audit-2026-12-27.md` §3B
- **instances**：
- **可能層級**：工具層（`cmd_audit` 把 partial／timeout 計入合計並重跑 `memory_check`，一檔改動）
- **相關**：REFLEXES #38「分類器加新狀態時漏掉結論句」。差異：那條漏在結論句，本條漏在另一個讀者
- **verification_count**: 1（structural）
- **severity**: structural

### 2026-12-27 twmd-maintainer-daily — distill-commits-past-the-load-surface-cap：週日蒸餾把四段寫回 canonical，讓甦醒載入面超出上限，main 的 pytest 紅了六小時

- **pattern**: `distill-commits-past-the-load-surface-cap`
- **原則**：會把文字寫進甦醒載入面的 routine，commit 前要先跑 `test_wake_context_tiers.py::test_static_load_surface_is_within_budget`。上限的閘門已經存在，缺的是寫入端在 commit 前問它。
- **觸發**：12-27 03:08 distill-weekly 把 13 條分進 REFLEXES #38 與 MEMORY §神經迴路。之後 main 上 Python tests 與 Engineering contracts 兩條紅燈，原因都是 reflexes-top5 超 125 bytes、neural 超 996 bytes。本班蒸餾五條舊條目（原文指標留在 git `64508f2a61`）才回到上限內（`05047da4eb`）。紅燈期間任何投稿 PR 都會繼承它。
- **instances**：
- **可能層級**：操作規則（DISTILL SOP 的 commit 前一步）
- **相關**：MEMORY §神經迴路「Pipeline 自身會 silent inflate」（差異：那條講的是 pipeline 檔案膨脹，本條講的是閘門存在而寫入端不問它）；REFLEXES #38
- **verification_count**: 1

### 2026-12-27 twmd-maintainer-daily — retranslation-revives-a-fix-still-in-review：投稿者修中文與 12 語的 PR 還開著，babel 從舊中文重譯印地語版，把錯的說法寫回去，PR 也因此衝突

- **pattern**: `retranslation-revives-a-fix-still-in-review`
- **原則**：派工端排重譯前，要看有沒有開著的 PR 正在改同一篇的中文母稿。母稿還沒合併，重譯只會把舊錯誤投射一次，還製造衝突。
- **觸發**：#2813〈王連晟〉把「整點、合成人聲」改成「觀眾進場觸發、小學生的聲音」，zh 加 12 語一起改。12-27 02:51 babel `562808ee7c` 從舊中文重譯 hi，main 上的 hi 回到錯誤說法，PR 對 hi 衝突。本班在 main 合進 PR 分支、衝突檔採 PR 版（`6d7afba4ea`）才合得進去。同一班 #2822 英文人工校對版的 `sourceCommitSha` 指在修正前的中文，若不手動對齊也會被判 body-drift、排進機器重譯蓋掉。
- **instances**：
- **可能層級**：工具層（dispatcher 排程前查 `gh pr list --json files` 的中文母稿路徑）
- **相關**：MEMORY §神經迴路「派工端不看開著的翻譯 PR」（差異：那條是投稿者在翻同一篇譯文；本條是投稿者在改母稿，重譯的是被改之前的版本）。神經迴路已貼著上限，所以放 inbox，不在原條目補驗證行
- **verification_count**: 1

### 2026-12-27 twmd-maintainer-daily — contributor-cites-own-site-again：同一位投稿者連兩天把自營網站放進腳註，兩班各自人工抓到

- **pattern**: `contributor-cites-own-site-again`
- **原則**：投稿者自己揭露經營的網站，第二次出現時就不該再靠審稿人逐條抓，要有閘門（submission-standard 對已知自營網域標示 soft 提示）。
- **觸發**：12-26 維護班合併 hansai-art 的〈燈會〉時，拿掉商業彙整站腳註和它撐的句子（`86ed7ea336`）。12-27 同一位投稿者的 #2789 又新增 6 條 bid.aieo.tw 腳註，其中三句只靠它。投稿者有揭露，所以留言是請他協助改成一手來源，不是指責。
- **instances**：
- **可能層級**：操作規則＋工具層
- **相關**：CITATION-GUIDE（目前沒有「投稿者自營網站」這一格）
- **verification_count**: 2

### 2026-12-26 twmd-maintainer-daily — stale-index-copy-blocks-the-merge：工作樹跟 HEAD 一樣，擋住合併的是 index 裡一份舊的暫存版本

- **pattern**: `stale-index-copy-blocks-the-merge`
- **原則**：push-every 報「local changes would be overwritten」時，先分開看工作樹與 index。`git diff`（工作樹對 index）和 `git diff --cached`（index 對 HEAD）要各看一次，只看 `git status` 的 M 會以為是工作樹髒。
- **觸發**：本班甦醒時本機領先 origin 5、落後 37。`babel-push-every.py --once` 合併失敗，擋路檔是 `reports/babel/fail-memo.json`。工作樹內容與 HEAD、origin 都相同（5,131 行），index 裡卻暫存著一份壓成 1 行的舊版本。拿 `/tmp/taiwan-md-git.lock` 後 `git restore --staged` 那一檔，重跑後合併成功、推出 14 篇譯文，分岔歸零。誰把壓縮版暫存進 index 沒查到。
- **instances**：2026-12-27 twmd-weekly-report-sun — 同一檔、同一形狀（鍵數 5,149 一致，index 版壓成一行，工作樹與 HEAD 都是 5,151 行）。本班 02:33 在共用鎖底下 `git restore --staged`，index 當場乾淨；**03:05 再量又回來了**。所以 12-26 那次沒查到的「誰把壓縮版暫存進 index」就是 dispatcher 自己，每一批重放一次。清症狀無效
  - 2026-12-27 twmd-routine-sync（05:38）— 同一檔、同一形狀，三小時後第三次。push-every 連擋 3 輪，本機領先 14、落後 5。兩份各 5,150 鍵，逐鍵比對零差異；在共用鎖底下 `git restore --staged` 後合併成功
  - 2026-12-27 twmd-routine-audit-weekly 逐輪數 `.taiwanmd/babel-push.log`：12-20 21:05 起七天被擋 1,329 輪（每輪約兩分鐘），1,126 輪印的擋路檔是這一份。**更正 12-24 事故的歸因**：12-24 08:45 到 12-25 08:31 被擋 591 輪，470 輪印的是這份殘影，120 輪印的才是維護班沒 commit 的 `docs/semiont/` 檔；git 先查暫存區，殘影在時後面那層看不到。兩層都在，只修一層另一層會接著擋。神經迴路那一例只寫了後者，下次蒸餾補上。`blocking_files()` 今天重讀仍只認 tab。建議跟 `formatting-only-index-residue-blocks-non-ff-merge` 併成一條
- **可能層級**：工具層。候選：push-every 合併失敗時，把擋路檔分成「工作樹髒／只有 index 髒」兩種印出；只有 index 髒且工作樹等於 HEAD 時，可以安全地自動 `restore --staged`。**2026-12-27 補**：在產線每批重放的前提下，自動 restore 會變成無限迴圈，優先做 `blocking_files()` 認兩個空格縮排那一半（已在 babel 席位交接，第二次撞到）
- **相關**：LESSONS `memory-written-but-not-committed-blocks-the-shared-push`（同族：共用工作樹上的殘留擋住推送）、REFLEXES #85、#67（「已驗過」要帶被驗時刻的時間戳——本例差三十二分鐘）
- **verification_count**: 4
- **distill_ready**: true

### 2026-12-26 twmd-maintainer-daily — wake-context-prints-the-commit-list-twice：groundtruth 把 48 小時的 commit 清單印兩次，長到上限的四倍

- **pattern**: `wake-context-prints-the-commit-list-twice`
- **原則**：甦醒包的段落上限是讀者的預算，超出上限的段落要先看是不是重複，再談放寬。
- **觸發**：本班 wake-context 781KB，groundtruth 段 515KB（上限 130KB）。主因是 48 小時 commit 清單（2,169 筆）印了兩次：一次 origin/main、一次本機 HEAD。逐筆比對後，本機版是同一集合少 37 筆、多 5 筆。本班 origin 清單只照類別讀摘要（babel 批次 166、用語庫 97、部門合併、圖片與查證），沒有逐行讀。昨天 feedback-triage 的紀錄已提過 groundtruth 超上限、`--shift` 仍給全量，本班同型復發，而且更大。
- **instances**：12-25 feedback-triage（超上限）、12-26 maintainer（515KB）
  - 2026-12-27 babel-nightly 與 distill-weekly：測驗抽到沒讀的 commit 清單，前者記為未做，後者 1/3 照實寫未通過。今晚 twmd-routine-audit-weekly 甦醒時本機與 origin 同步，只印一份，groundtruth 回到 50KB，跟「不同步才印兩份」的判讀一致
- **可能層級**：工具層。候選（一檔改動）：本機落後時只印本機 HEAD 與 origin 的差集，不印兩份全量。放寬上限是哲宇的決定，本條不動上限
- **相關**：BECOME §Step 1 wake-context 讀到 END、LESSONS-INBOX Defer「Full mode 載入清單 vs footprint 估算」
- **verification_count**: 3
- **distill_ready**: true

### 2026-12-22 twmd-maintainer-daily — guide-entry-without-a-gate：翻譯指南早寫對了地名，俄文版仍把台南譯成天津 66 處，因為沒有東西拿譯文對原文核

- **pattern**: `guide-entry-without-a-gate`
- **原則**：寫在翻譯指南裡的對照只約束讀了它的模型，不約束輸出。會換掉一座城市的錯（台南→天津、泉州→天津）在譯文裡是通順的俄文，script-presence、ratio、腳註對賬全部看不見。能攔它的只有「譯文出現某地名而原文沒有對應字」這種以原文為準的對照閘門。
- **觸發**：2026-12-22 審 #2574 時看到 ru 機車文化寫「В Тяньцзине и Синьчжу」。全庫以 zh 原文「天津」與「台南」計數交叉：ru 六篇原文零「天津」卻有 Тяньцзин（〈新生態藝術環境〉一篇 57 處），〈離島與海洋文化〉把「泉州白石」譯成 из Тяньцзиня。`TRANSLATION-ru.md` §3 早有「臺南／台南 → Тайнань」。修正 `0c7d222c3f`。en／vi／ko 的命中逐筆看過全是合法（天津條約、新港奉天宮、陳姓人名、천진한），es／fr／de／pt／id／ja／hi／ar 零。
- **instances**：
  - 2026-12-24 twmd-maintainer-daily：讀者 mendysmile 回報 ko 十篇同病（聖筊→성교、雞籠→닭장），`TRANSLATION-ko.md` §4 文化語彙表沒收這些詞，而且 §4 整節本來就不在 loader 送進 prompt 的章節內；本班補進 TL;DR 第 6 條（`eb04cbeb79`），仍無輸出端閘門 → [memory](memory/2026-12-24-083241-twmd-maintainer-daily.md)
- **可能層級**：pipeline（babel／TRANSLATION 的確定性閘門候選：一張「敏感地名 → 各語寫法」小表，譯文命中而原文對應字計數為零即擋）。先 ru，再看 ko 톈진
- **相關**：REFLEXES #16（跨源驗證）。差異：那條管引用來源，這條管譯文對自己的原文。同班另一例：`cjk-residue-check.py --files` 繞過語言判斷，對 ko 報整篇假殘留（`41454450ac` 已修），也是「工具的前提沒在入口被檢查」
- **verification_count**: 2

### 2026-12-19 deploy-speed — 設定檔裡叫「預覽」的那個 Worker 就是正式站，我照名字部署了測試頁

- **pattern**: resource-label-says-preview-while-it-serves-production
- **原則**：對外部資源動手前，用它現在的狀態確認它是誰：掛了哪些網域、最近的部署是誰做的。設定檔的欄位名、資源自己的名字、授權句子裡的稱呼，都只是標籤，標籤會在遷移後留下來繼續說舊的話。
- **觸發**：2026-12-19 01:56–02:14。哲宇同意「用預覽比對」，本機 `settings.env` 有 `TWMD_CF_PREVIEW_WORKER_NAME`，我照這個名字部署 19 個檔的測試站。11-28 遷移時 `taiwan.md` 就掛在這個名字帶 `-preview` 的 Worker 上，帳號裡沒有另一個預覽 Worker。正式站約 17 分鐘出測試頁並帶 `noindex`，用部署紀錄切回 CI 的版本。查網域清單只要一個請求，我是出事後追別的問題才查的。→ `memory/2026-12-19-111514-deploy-speed.md`
- **instances**：
- **可能層級**：操作規則（任何會寫入雲端資源的實機測試，第一步是讀回目標的網域與路由；`scripts/ci/deploy-cloudflare.mjs` 可以在目標已掛自訂網域而呼叫端沒宣告時拒絕執行）
- **相關**：REFLEXES #100（驗證對象要等於落地對象）談的是量到替身；這條是寫到了本尊。授權面另見 CLAUDE.md Bias 4：授權的範圍是哲宇那句話指的東西，名字對上不算對上。
- **verification_count**: 1

### 2026-12-19 twmd-data-refresh-am — 只差排版的暫存殘影，擋下一次沒碰那個檔的合併

- **pattern**: formatting-only-index-residue-blocks-non-ff-merge
- **原則**：非快轉的合併只要暫存區有任何一個檔跟 HEAD 不同就整個拒絕，不管進來的 commit 有沒有碰它。批次 commit 經過 lint-staged 後留在暫存區的「排版前版本」（REFLEXES #100 (e)）內容等於 HEAD，卻足以讓推送迴圈卡住；訊息寫的是「本地改動會被覆蓋」，照字面讀會以為有東西要保護。
- **觸發**：2026-12-19 06:04 本機領先 3、落後 8（落後的 8 個只動四個文件檔），`babel-push-every.py --sync` 被 `reports/babel/fail-memo.json` 擋住。HEAD 5,027 行、暫存區同內容壓成一行（解析後逐鍵相同）、工作樹是 dispatcher 的新版。拿共用鎖 `git reset -q HEAD -- <檔>` 後合併通過。平常 origin 只有 babel 自己的 commit，推送是快轉，這格不現形；別的席位推了東西的那幾分鐘才會撞上。證據：[memory](memory/2026-12-19-061000-twmd-data-refresh-am.md)。
- **instances**：
- **可能層級**：特有教訓（`babel-push-every.py` 的 `merge_origin()`；候選機械化是合併前把「解析後等於 HEAD」的暫存殘影 reset 掉）
- **相關**：REFLEXES #100 (e) 索引殘影、MEMORY §神經迴路「推送迴圈被一份髒的共用檔擋住」（11-03→11-29 四次，擋路檔不同、形狀相同）
- **instances 補**：
  - 2026-12-20 00:3x twmd-babel-nightly：`fail-memo.json` 暫存區版本與 HEAD 同資料、只壓成單行，當班確認後 `git restore --staged`。12-19 maintainer 那次擋了推送四個半小時的也是這個檔，但原因是工作樹有未提交的新內容，不算本條
  - 2026-12-31 08:5x twmd-maintainer-daily：`git merge origin/main` 被 babel 暫存著的 `reports/babel/fail-memo.json` 擋下（「Your local changes … would be overwritten」），進來的 commit 根本沒碰這個檔。dispatcher 在跑，不能動它的暫存區，改用 `git merge-tree --write-tree` 算合併結果、`commit-tree` 產 merge commit、`read-tree -m -u` 只更新進來的檔、`update-ref` 帶舊值移 main，全程拿 `/tmp/taiwan-md-git.lock`。本班照這個做法同步了四次，沒有碰到 babel 的任何檔。12-30 維護班說要補 12-29、12-30 的 instance，但那班的 memory 沒寫細節，這裡不代填
  - 2027-01-01 09:18 twmd-maintainer-daily：本班合 34 支 PR 後本機 12／origin 95，`babel-push-every.py --once` 兩次被同一份暫存殘影擋下（壓成單行的 fail-memo，工作樹是 dispatcher 更新的版本）。確認共用鎖空著後 `git restore --staged reports/babel/fail-memo.json`（檔內容 shasum 前後相同），下一輪合併通過，常駐 watcher 09:25 推出 51 篇。開班 `git status` 就看得到 `MM`，也就是這份殘影至少從 05:38 那輪之後一直在。連三天三個席位各自手動處理，`merge_origin()` 仍不會自己清
- **verification_count**: 4

### 2026-12-19 twmd-data-refresh-am — 測驗的答案裡有作答格式的分隔符

- **pattern**: quiz-answer-contains-its-own-separator
- **原則**：出題的儀器從資料裡抽答案、作答格式又用某個字元分隔時，出題條件要排除含那個字元的答案。兩邊各自都對，接起來才壞，各自的測試都測不到。
- **觸發**：2026-12-19 06:03 `wake-context.py --quiz` 連兩次抽到表格列（去空白後必以「|」結尾），`--answer` 用「|」切三題，那一題永遠對不上，且會把後面兩題一起擠錯位。當班補了一行出題條件（`"|" in flat[-8:]` 不出題），今天的甦醒檔抽 300 次零命中。上線第一天就遇到，全載的甦醒檔約七分之一是表格列。證據：[memory](memory/2026-12-19-061000-twmd-data-refresh-am.md)。
- **instances**：
- **可能層級**：特有教訓（已修；留作「新儀器上線第一週要看誰先撞到」的一例）
- **相關**：REFLEXES #99 尺先驗再用、#66 用真實產出校準
- **verification_count**: 1

### 2026-12-19 incremental-build — 讀檔結果存在模組層變數，依賴記帳就只記到第一個觸發的頁

- **pattern**: memoized-read-hides-dependency-from-ledger
- **原則**：靠攔截讀檔來記「這一頁讀了什麼」的帳，遇到模組層快取就會漏：第二頁起拿的是快取，沒有讀檔可攔。會快取的函式每次被呼叫都要自己報一次帳，建立快取的那段另外包起來不記。
- **觸發**：2026-12-19 02:30–04:10 增量建置的重播與影子對賬。展廳挑文章、首頁資料、housing 與 industry 相關文章、分類目錄、changelog 月檔端點都是這一型；哪一頁先產不固定，所以同一個狀態建兩次帳也不同。抓法是把增量那一輪的帳併進上一次的帳，跟全站建置的帳逐頁比（`scripts/ci/incremental-shadow/ledgermerge.py`）。證據：[memory](memory/2026-12-19-004508-incremental-build.md)、[報告 12.3](../../reports/incremental-build-2026-12-19.md)。
- **instances**：
- **可能層級**：特有教訓（`src/utils/build-deps.ts` 的使用規則）
- **相關**：REFLEXES #330 一帶（同名快取在另一個 scope 空轉），方向相反但同樣是「快取讓儀器看不到真實的讀取」
- **verification_count**: 1

### 2026-12-17 maintainer-manual — 預設的投稿 heal 鏈把它沒見過的寫法改壞，淨效果是負的

- **pattern**: `heal-chain-damages-shapes-it-never-saw`
- **原則**：自動修補工具只在它設計時想得到的輸入上安全。投稿者的寫法一換（註解掉的圖片、網址含括號、多行字串），修補就變成破壞，而且破壞後的檔案通常還是能過一半的閘門，不會當場叫。跑完 heal 要先看 diff 的形狀，再看 hard 數。
- **觸發**：12-17 對 idlccp1984 145 篇跑 `contributor-pr-heal.py`，事後分類 diff：138 行是 `article-health --fix` 把 `<!-- ![alt](path) -->` 接成 `-->](path…` 的殘句；5 條腳註網址在 `(` 處被 `footnote-format-fix` 截斷（`…ronso70(1)`、`…PIIS1473-3099(22)`）；5 篇單引號多行 description 被 `frontmatter-format --fix` 改成三個單引號開頭的非法 YAML（pre-commit 那道 auto-fix 也會做同一件事，第一次 commit 因此被擋）。整批退回後改用針對性修補。重現：把 PR head 的〈故宮南院〉存成 `knowledge/Culture/_x.md` 後跑 `article-health.py knowledge/Culture/_x.md --fix`，圖片行就會被改。
- **instances**：
- **可能層級**：操作規則（MAINTAINER Step 3.5 heal 後加「diff 形狀檢查」）＋工具修補（三個 fixer 各補一條 fixture）
- **相關**：LESSONS `healer-authors-the-drift-it-validates`（同一條 heal 鏈，那次是填出不存在的值，這次是改壞輸入）、REFLEXES #100（驗證對象要等於落地對象：pre-commit 的 auto-fix 在檢查之前改寫檔案）、LESSONS `positive-controls-only-cover-shapes-the-author-imagined`
- **verification_count**: 1

### 2026-12-17 twmd-maintainer-daily — 不帶路徑的 commit 會把別人 stage 好的檔一起帶走

- **pattern**: `pathless-commit-sweeps-the-shared-index`
- **原則**：兩個寫手共用一個工作樹時，索引也是共用的。誰的 `git commit` 不帶路徑，誰就會把另一方 stage 好、還沒 commit 的東西收進自己的 commit。共用鎖只解決「同時」，解決不了「我 stage 完、hook 還在跑」那段空檔
- **觸發**：本班照 12-17 refresh 交接打撈 41 篇孤兒譯文，全部過閘、手改四處中文漏字後 `git add`；pre-commit hook 跑的那幾十秒裡，babel dispatcher 拿鎖、`git add` 自己的 6 篇 ko、`git commit -m`，一次帶走 46 檔（`242ad5d40f`「ko 批次 6 篇」）。我的 commit 隨後撞 `cannot lock ref 'HEAD'`。內容是驗過的版本，丟的是 commit 訊息與可追溯性。拿鎖寫法只寫在 DATA-REFRESH-PIPELINE，打撈步驟和交接都沒提
- **處置**：`b23f3c8472` MAINTAINER §1.1b 第 10 步補「stage 前先拿 `/tmp/taiwan-md-git.lock`」
- **候選機械化**：babel-dispatch.py `commit_batch` 的兩處 `git commit -m msg` 改成帶路徑（`-- files + 兩個 json`；recovery 那次扣掉隔離檔），讓它只收自己翻的檔。dispatcher 偵測程式碼更新會自行重生，改了立即生效，要先在 worktree 跑 pytest
- **機械化已落地**（2026-12-17 maintainer-manual，哲宇在場）：`59bf433127` commit 改成只帶本批路徑，索引上沒有本批的東西時這輪不 commit、交回待 commit 清單；`tests/test_babel_commit_own_paths.py` 三條含正控制
- **相關**：`pending-commit-list-dies-with-the-process`（同一批 41 篇的上游）；12-16 memory「衝突合併放 worktree」
- **instances**：
  - 2026-12-19 `7137aad6e6` 孢子收割班的 commit 帶走語意索引班的 memory 檔，存活對賬因此把索引班的佐證指到隔壁（`d78edbc874` 修的是讀數那側）。收割班的殼收官段寫的就是 `git add -u`（見 `routine-prompt-prescribes-add-u-on-shared-index`）
- **verification_count**: 2

### 2026-12-16 twmd-maintainer-daily — guard-checked-at-enqueue-not-at-dispatch：守門只在排佇列那一刻問，佇列卻活十幾個小時

- **pattern**: `guard-checked-at-enqueue-not-at-dispatch`
- **原則**：一個條件會隨時間改變（PR 開了、檔案被人認領），守門就要問在「動手前最後一刻」，不是「決定要做」那一刻。兩者之間隔得越久，守門越像擺設
- **觸發**：babel 12-15 08:54 開輪排佇列，open-PR 過濾那時看不到任何〈臺灣認同〉en 的 PR；10:22 linyawun 開 #2466，Zaious 審過核准；18:13 機器照舊把同一篇翻進 main，PR 變 DIRTY。guard 本身邏輯正確（本班用 #2466 的資料重現，`check()` 回 open-pr skip），缺的是派工時再問一次
- **處置**：`b1982910f0` ContributorGuard 加 `open_pr_block()`，worker 領到任務送出前再對 open-PR 清單（60 分鐘重抓）；兩條 pytest。#2466 合併時採投稿版
- **相關**：OBSERVER-QUEUE #67（open-PR 過濾的誕生）；`every-mechanical-gate-green-while-the-ruling-lived-in-the-comment-thread`（同屬「判斷在別處活著、閘門只看一次快照」）
- **verification_count**: 1

### 2026-12-13 twmd-self-evolve-weekly — weekly-review-step-has-no-data-and-no-trace：週班的必做審視三個月沒跑，跑了也量不出它要量的東西

- **pattern**: `weekly-review-step-has-no-data-and-no-trace`
- **原則**：`twmd-self-evolve` skill 寫「產線成本審視 v9.5 起每週跑」，取數源是 `reports/newsroom/stage-events.jsonl` 的「真實時間戳」。本班照做才發現兩件事：(1) 這一節最後一次留下紀錄是 2026-08-30，之後十四個週班的 memory 沒有一個提到它，沒有任何一處會因為它沒跑而變色；(2) 帳本的 observed 時間戳是 `generate-newsroom-data.py` 隨 data-refresh 每天一次寫入（本週 9 筆全在 22:06–22:07 UTC），同一天內走完研究到上線的文章所有站同一個時間，「每站 wall-clock」在這個解析度下量不到；本週只有 1 篇上線。審視的前提跟資料源的實際形狀對不上，而沒人跑所以沒人發現。
- **觸發**：本班 04:13 跑取數，見 memory/2026-12-13-040119-twmd-self-evolve-weekly.md §產線成本審視。
- **instances**：
- **可能層級**：操作規則（EVOLVE Mode 3 §產線成本審視 的資料前提）＋ REFLEXES #15 的再驗證（每週必做沒有對應燈）
- **相關**：REFLEXES #15（承諾沒有欄位會忘）、#82（stage-events 的 ts 是「被觀察到的時刻」，是「站完成時刻」的替身）、#99（尺先驗再用）。差異：#15 管「沒做」，本條另有「做了也量不到」這一半
- **verification_count**: 1（structural）
- **distill_ready**: false（等第二班照做；修法候選是讓 newsroom 帳本在 commit 層記站點，或把審視改用 git log 的研究／投影／編輯室 commit 時間，屬設計，留 Full 席位）

---

### 2026-12-10 twmd-spore-harvest-am — browser-login-dropped-two-runs-in-a-row：收割班兩次都拿不到登入的瀏覽器，動態頁兩班沒掃

- **pattern**: `chrome-mcp-unattended-login-expiry`（同族，08-06 已升 REFLEXES #70 Tier 2）
- **原則**：pipeline 寫「連 2 day 未登入 → LESSONS entry ＋通知哲宇」。12-08 與 12-10 兩次跑 `list_connected_browsers` 都回空陣列，內建瀏覽器的 Threads 與 X 都是登出狀態（12-09 本 routine 撞週額度沒跑，所以是兩班、跨三天）。登出視角讀得到主文、讚、轉發與頂層留言，讀不到 `/activity/replies` 與「提及了你」，而 v3.4 那一格正是用語班取得 Threads 讀者現場的唯一入口。
- **觸發**：本班四支孢子都只能補數字；#177／#178 的 D+7 落在 12-09 空窗，今天只能補 D+8。
- **跟既有教訓的關係**：08-06 那次 distill 寫「Chrome MCP 連線本身仍待哲宇處理，續留 handoff」。這次形狀一樣，不同處在排程已改由 launchd＋`claude -p` 跑（12-08 起），擴充是否在這條路徑下仍連得上的那台 Chrome，本班量不到。
- **可能層級**：環境（哲宇重新開啟擴充或在內建瀏覽器登入）；登入態探針已在 pipeline，缺的是收件人
- **12-11 第三班**：`list_connected_browsers` 仍回空陣列，內建瀏覽器 Threads／X 仍登出（Threads 頁面右上是「Log in」，X 側欄是登入框）。#179／#180 的 D+7 在登出視角補到了，動態頁連三班沒掃，回看缺口從 12-07 拉長到五天。escalation 表第三格（連 3 次）寫的是暫停 routine＋告警；本班數字仍補得到，quality gate 算通過，所以沒有暫停，改發一則推播提醒。
- **12-13、12-16、12-17 又三班**：12-12 恢復後隔天就斷，12-14、12-15 連得上，12-16、12-17 連兩班又回空陣列。這次 Chrome 仍是 11-17 啟動的 pid 428、沒有 `--no-startup-window`，`open -a` 等 15 秒重探仍空。同一個 Chrome 進程底下連得上與連不上交替出現，所以「Chrome 沒開」解釋不了，原因沒查到；內建瀏覽器仍未登入 Threads。
- **12-18 第三連班**：`list_connected_browsers` 仍回空陣列（12-16、12-17、12-18 連三班）。登出視角補到 #179–#182 的 D+14，#181／#182 是發佈以來第一次有數字；動態頁回看缺口從 12-15 06:30 起算已三天。數字補得到、quality gate 通過，照 12-11 先例不暫停 routine。
- **12-19 第四連班**：仍回空陣列（12-16 至 12-19），Chrome 進程仍是 11-17 啟動的 pid 428，內建瀏覽器的 Threads 仍是登入頁。今天沒有到期孢子，損失只有動態頁，回看缺口從 12-15 06:30 起算滿四天。
- **12-20 第五連班**：仍回空陣列（12-16 至 12-20），同一個 Chrome 進程，內建瀏覽器仍轉到 Threads 登入頁。沒有到期孢子，動態頁回看缺口滿五天。
- **12-21、12-22 第六、第七連班**：仍回空陣列。12-22 多一個新症狀：內建瀏覽器登出開 #179 的 Threads permalink 回 HTTP 429 空白頁，隔約 20 秒重開一次仍是 429（12-21 還讀得到），X 照常。登出視角是連班期間不暫停 routine 的依據，它在 Threads 這側今天不成立；當天沒有到期孢子所以沒有掉數字，下一個到期節點是 2027-01-03 的 D+30。
- **12-23 第八連班**：仍回空陣列（12-16 至 12-23）。昨天的 429 沒有再出現，登出開六支孢子頁都正常，原因沒查到。沒有到期孢子，動態頁回看缺口滿八天。
- **12-24 第九連班**：仍回空陣列（12-16 至 12-24），內建瀏覽器的 Threads 仍是登入頁。損失變小：12-23 起 Threads 留言走官方 API，含巢狀層，12-15 起的缺口已補看完，零則新留言。還看不到的剩「提及了你」，要在讀者留言底下回覆也還是得靠登入的瀏覽器。
- **12-25 第十連班**：仍回空陣列（12-16 至 12-25），內建瀏覽器開 Threads 動態頁仍轉到登入頁。Threads 留言照走 API，零則新留言；「提及了你」的缺口從 12-15 起算滿十天。
- **12-26 擴充恢復，登入沒有**：`list_connected_browsers` 回一台本機 Chrome，navigate 與讀頁都能用，但那個 Chrome 開 `threads.com/activity` 轉到登入頁。先前寫成一件事的「登入態恢復」其實是兩件：擴充連線、Chrome 裡的 Threads 登入。現在只缺後者。「提及了你」的缺口滿十一天。
- **12-27 同一個狀態第二班**：擴充仍連得上，Chrome 開 `threads.com/activity` 仍轉到登入頁。缺的還是同一步：在這個 Chrome 登入 @taiwandotmd。「提及了你」的缺口滿十二天。
- **12-28 同一個狀態第三班**：擴充連得上，`threads.com/activity` 仍轉到登入頁。「提及了你」的缺口滿十三天。
- **12-29 同一個狀態第四班**：擴充連得上，`threads.com/activity` 仍轉到登入頁。這班第一次有實際損失：耳返貼文一夜 55 則留言、37 則引用，四則可以回的留言只能留草稿，引用貼文讀不到。
- **12-30 新症狀**：`list_connected_browsers` 這次回兩台本機 Chrome，工具要求由人選一台才能動作，無人班沒有人可以選，所以本班沒有碰 Chrome，登入狀態也沒量到。排程班能用的前提多了一條：只連一台，或先由哲宇指定哪一台。當天讀者新留言 420 則，回覆仍只能留草稿。
- **verification_count**: 19（12-08、12-10、12-11、12-13、12-16、12-17、12-18、12-19、12-20、12-21、12-22、12-23、12-24、12-25、12-26、12-27、12-28、12-29、12-30）
- **distill_ready**: false（等哲宇處理環境，處理後第一班確認是否恢復）

---

### 2026-12-07 twmd-maintainer-am — simplified-form-check-measures-the-side-effect-not-the-gap：量簡體字形的尺，把半篇沒翻的文章讀成「125 處」

- **pattern**: `simplified-form-check-measures-the-side-effect-not-the-gap`
- **原則**：整段沒翻成目標語言時，留下來的中文裡只有一部分是簡體字形，其餘用的是簡繁同形的字。`cjk-body-simplified-check.py` 認的是字形，所以它量到的永遠只是漏譯的副作用，而且是個會把規模壓掉一個數量級的副作用。
- **觸發**：讀者 SheepShih 在 [issue #2149](https://github.com/frank890417/taiwan-md/issues/2149) report `ko/Economy/acer-pc-industry-pioneer.md` 1,284 個簡體字、92 行受影響、「大約一半內容根本沒有翻成韓文」。本班重新量：那支檢查器回 **125 處**，而整篇還有 **5,423 個漢字**、**99 行含三個以上漢字**。檔案從他回報到今天零 commit。他的讀數比我們的儀器接近真相。
- **順帶量到的第二件事**：本班第一次測這把尺時，把檔案複製到 scratchpad 再餵進去，它回「合計 0 處」——它從路徑裡的 `ko/` 判語言，路徑不含語言碼就靜默跳過並印 0。用真實路徑重量才拿到 125。**0 在這支工具上同時是「乾淨」與「我沒看這個檔」**（REFLEXES #85「不知道」要有自己的符號／#99 尺先驗再用）。
- **instances**：
  - 2026-12-07 本條（兩個獨立面：字形當漏譯的替身；路徑外的檔靜默回 0）
  - 2026-12-09 twmd-maintainer-am：#2196 把 `ko/Economy/acer-pc-industry-pioneer.md` 的簡體字形清掉了，這把尺會說這篇「已修好」。本班重量，整篇還有 **3,840 個漢字**（12-07 是 5,423）。字形換成繁體，段落仍是中文。替身痊癒了，病還在
- **可能層級**：儀器（這支檢查器的報告行同時印「簡體字形 N 處」與「裸漢字總數 M 字／N 行」兩個數字，讓漏譯的規模看得見；路徑判不出語言時回「未量測」而不是 0）
- **邊界**：升閘門與存量清理是 OBSERVER-QUEUE #112（待決）。本條只收「這把尺量的是副作用」這個判讀問題，不碰閾值
- **相關**：REFLEXES #82（proxy signal：量存在代理效果）／#38（混維度）／#85／#99；OBSERVER-QUEUE #112；issue #2149
- **verification_count**: 1
- **distill_ready**: false（vc=1，但兩個面都已量到具體數字）

---

### 2026-12-06 twmd-routine-audit-weekly — plain-language-commit-rule-strips-the-key-the-audit-tool-reads：commit 寫人話之後，標題裡不再有 routine 名，認 routine 的那把尺跟著失明

- **pattern**: `plain-language-commit-rule-strips-the-key-the-audit-tool-reads`
- **原則**：一條書寫紀律改了 commit 標題的形狀，另一支工具還在用舊形狀取數。兩邊各自都對，交界處沒有人負責。`routine-audit.py` 從標題認 routine；§11.4 電報腔紀律（06-28）之後，routine 的 memory commit 寫成 `[semiont] memory: 語意索引夜班重建…`，標題裡沒有 routine 名，工具就把它算進手動。
- **觸發**：本週 1,011 commit，504 個 routine 類裡 460 個是 babel，其餘七條日班腳本只認得 44 個；data-refresh 一週算到 1 次（12-06 那班用 `[semiont] data-refresh:`），84 個 memory commit 全歸 manual-memory，帶 routine 名的 0 個。上週 audit 的 collision 數字也只量到外部 merge → `reports/routine-audit-2026-12-06.md` §3B
- **instances**：
  - 2026-06-28 `routine-audit-script-classification-gap`（已 tool-fix：補具名 pattern）
  - 2026-08-02 `routine-audit-classifier-memory-commit-misattribution`（已 tool-fix：從標題解析 routine 名）
  - 2026-12-06 本條：兩次修法都假設標題帶 routine 名，上游紀律讓這個假設失效
- **可能層級**：儀器（`routine-audit.py` 改從 commit 動到的 memory 檔名認 routine，檔名永遠帶 handle）；通用反射候選：改一條書寫或格式規則時，查一下誰在 parse 舊格式
- **相關**：MANIFESTO §11.4；REFLEXES #38（尺先驗再用）；本週 audit P1 指名 self-evolve
- **verification_count**: 1（同一把尺的失準家族第 3 次）
- **distill_ready**: true（家族第 3 次，前兩次 tool-fix 被上游規則抵消，需要換取數來源而不是再補 pattern）
- **已儀器化（2026-12-20 self-evolve，`976851c1e0`）**：`routine-audit.py` 改從 commit 動到的 memory 檔名認 routine（`via: memory-path`），handle 正名把 maintainer-am 併回 maintainer-daily；另加 routine×日 commit 對 memory 表。兩週回放標出四格（embeddings 12-09／12-11／12-17、babel 12-09），都是真的。通用反射那半（改書寫規則時查誰在 parse 舊格式）仍待蒸餾

---

### 2026-12-06 twmd-maintainer-am — bulk-import-default-becomes-a-public-factual-claim：匯入時為了填滿欄位而套的預設值，在站上變成對讀者的事實斷言

- **pattern**: `bulk-import-default-becomes-a-public-factual-claim`
- **原則**：整批匯入外部資料時，必填欄位常常被套一個預設值好讓流程走得過去。如果那個欄位**只是內部分類**，預設值的代價是分類不準；如果它會被**版面印給讀者看**，預設值就升級成一條沒有人查證過的公開斷言，而且它的語氣跟查證過的條目一模一樣。差別不在資料品質，在那個欄位有沒有出口。
- **觸發**：2026-12-06 維護班核對 issue #2172 的第一期成果時，在 `/es/terminology/` 看到每張卡片都印「A Herencia japonesa」，先假設是 i18n 改動把類型對照弄壞了；回去對中文版同樣是「A 日語遺產」，再回資料層才看清渲染完全正確——A 區塊排在最前面，卡片印的就是 `fork_type`。真正的問題在資料：2,332 筆裡 A 有 113 筆，其中 78 筆來自 `rajatim/zhtw` 整批匯入、**74 筆完全沒有日語證據**（無 `etymology:`、正文無「日語」「日治」），包含 Adidas、Android、Apple、Facebook、Google、IKEA、Nike、Puma、Subway、QR Code、SQL注入攻擊、白帽駭客、木馬程式、土庫曼、多頭市場。「Adidas 跟阿迪达斯的差別是日治時期的日語遺產」是站上對讀者講的錯話，而這一頁 12-05 剛被一篇 Threads 推薦文帶來單日上萬人。74 檔命中 §自主權邊界「>50 檔」，本班只量不動，升 OBSERVER-QUEUE #143。→ `memory/2026-12-06-085504-twmd-maintainer-am.md`
- **instances**：
  - 2026-12-06 twmd-maintainer-am 第 1 次——`fork_type` 的匯入預設值 → `docs/semiont/OBSERVER-QUEUE.md` #143
- **可能層級**：操作規則（匯入 SOP：先判「這個欄位會不會被印給讀者看」再決定能不能套預設）＋ MEMORY §神經迴路「品質把關在匯入時比匯入後便宜 100 倍」的延伸（那條講的是垃圾條目進庫，這條講的是**合格條目帶著一個沒人查過的欄位**進庫）
- **候選機械化**：匯入腳本對「會上版面的欄位」不給預設值，缺證據就留空（空值版面已經吃得下，193 筆現況如此）；或加一道對賬——`fork_type: A` 而沒有 `etymology` 也沒有日語字樣的條目列成清單，由用語班逐批判。屬資料判準與 >50 檔，本輪不動。
- **相關**：REFLEXES [#99](REFLEXES.md)（尺先驗再用）反向的一次——本輪先懷疑的是尺（渲染層），逐版核對之後才確定尺是對的、被量的東西才是壞的，兩個方向都要驗；[#38](REFLEXES.md) 混維度在欄位層的形狀：`fork_type` 同時承載「內部分類」與「對讀者的斷言」兩種身分。
- **verification_count**: 1

### 2026-12-06 twmd-feedback-triage — pii-redactor-only-matches-well-formed-addresses：擋電子郵件的那道閘門只認寫對的地址，打壞的那種原樣通過

- **pattern**: `pii-redactor-only-matches-well-formed-addresses`
- **原則**：PII 閘門用「這個字串是不是一個合法的 X」當判準時，它防的是**合格的** X；不合格但人眼一看就知道是 X 的那種原樣通過，而公開頁面上的傷害跟它合不合格無關。`scrubSecrets()` 的 `EMAIL_RE` 要求 `@` 之後有「點＋兩個以上英文字母」，所以 `herligm@il.14co` 這種點後面接數字的打壞地址一個字都不動，而它要防的事（讀者的聯絡字串被登上公開 issue）照樣會發生。
- **觸發**：2026-12-06 07:15 這條 routine 佇列 81 筆，唯一不屬於 10-30 攻擊列的是 `ba0c8b61-83ee-4b45-8a3c-d63977fe4402`（署名 `Herli Herli bae`，12-06 01:47 台北時間從 `/en/lifestyle/ezway` 送出）：正文只有一個詞，「正確資訊 + 來源」欄是 `htt herligm@il.14co`。分類器判 `needs-verification`（文章真的存在，不是 `invalid`），五道 HARD gate 全會放行。本輪跑過正控制（REFLEXES #99）：同一支 `scrubSecrets()` 對 `reader@example.com` 回 `[REDACTED-EMAIL]`，對這串回原文。照 HG13 讀完全文後 `--exclude` 排除，`status` 維持 `new`，升 OBSERVER-QUEUE #141 等哲宇。→ `memory/2026-12-06-071500-twmd-feedback-triage.md`
- **instances**：
  - 2026-12-06 twmd-feedback-triage 第 1 次——當班讀完全文才接住，沒有任何閘門會叫 → `docs/semiont/OBSERVER-QUEUE.md` #141
- **可能層級**：操作規則（FEEDBACK-TRIAGE-PIPELINE 的 PII 層）＋通用反射候選（任何用「格式合法」當判準的安全閘門）
- **候選機械化**：`EMAIL_RE` 放寬成「`@` 後面出現點就 redact」，並補一列正控制測試用打壞的地址。屬閘門判準調整（BECOME §行動鐵律 10），要 Full mode 席位；本輪只記錄不動判準。
- **相關**：REFLEXES [#38](REFLEXES.md) 混維度在「合格」這個軸上的形狀——一個判準同時承載「這是不是 email」與「這會不會傷到人」，而兩者不等價；跟 [#99](REFLEXES.md)（尺先驗再用）的差異是這把尺驗過會叫，只是它叫的範圍比它守的範圍小。
- **verification_count**: 1

### 2026-12-06 twmd-babel-nightly — 一輪可以跑一整天，輪首拍下的 slug 表也就舊一整天，而自檢讀的是磁碟上的新表

- **pattern**: `round-scoped-snapshot-outlives-its-source`
- **原則**：長命進程在「輪首」拍下的設定快照，壽命等於一輪的長度；輪中補貨若沿用那份快照，輪首之後才進來的變更整輪看不見。自檢工具讀磁碟上的新版本，所以同一時刻自檢說「都排得進」、產線說「缺 slug」，兩邊各自誠實
- **觸發**：2026-12-06 00:44。dispatcher 82771 第 10 輪 12-05 01:49 開輪拍 slug 表；08:54 與 23:22 兩次合併補進九篇新文 slug；八次補貨都用輪首快照，九篇十二語約 23 小時零派工，preflight 一直印「每篇母稿都排得進佇列」。修法 `80e49a5293`（補貨前重建）＋就地換掉跑著那輪的快照檔 → memory/2026-12-06-010258-twmd-babel-nightly.md
- **instances**：
- **可能層級**：通用反射（#38 (f) supervisor 面的鏡像）
- **相關**：REFLEXES #38 (f)「任何本 run 內的上限，先問一個 run 有多長」講的是計數器被重生歸零；這條是快照沒被重拍，方向相反。另見 §神經迴路「缺 slug 的缺口在合併那刻產生」：那條的缺口在登記表，這條登記表已補、缺口在讀登記表的時機
- **verification_count**: 1

### 2026-12-05 semiont-mainline — 派工訊息送出了，收件那一頭沒有，我四十分鐘後才從它的回報缺件發現

- **pattern**: `dispatch-sent-is-not-dispatch-received`
- **原則**：主線用 SendMessage 送給子 session 的指示，工具回成功不代表對方讀到。送出關鍵指示（新增範圍、限制、改派）之後，去讀對方的逐字稿（`search_session_transcripts` 或 `list_events`）確認那段在裡面，再當它已派出。
- **觸發**：2026-12-04 21:3x–21:4x 派給花磚線的兩則（/brand 07 圖說一字寬、〈花磚怎麼燒出來〉一節）沒有送到。22:2x 它回報時缺這兩件，查它逐字稿沒有這兩段，重派後 22:26 才上 main（`fd03888556`）。→ memory/2026-12-05-121721-semiont-mainline.md
- **可能層級**：操作規則（主線派工 SOP 加一步「送出後到收件端確認」）
- **相關**：REFLEXES #97 交接面完整性。差在 #97 是手上有事實卻沒送進動手的那一層，這條是送了、通道吞掉了、送出端看不到。同段另一例在看門狗（`fix-lands-in-a-layer-the-platform-never-reads` 第三例），兩件都只在送出端驗過
- **verification_count**: 1

### 2026-12-05 twmd-feedback-triage — 替一個分支補上讀者在哪一頁，沒人問另外三個分支，三個月後換個 type 又長一次

- **pattern**: `newtopic-issue-cannot-point-at-the-page-the-reader-was-on`
- **原則**：`triage.mjs` 四個 type 各自組 issue body，替其中一支補欄位時，同一個 commit 要掃另外三支有沒有同一個洞。這種缺口不會報錯、不會讓任何檢查變紅，只會等下一個真實讀者先被影響到才現形——而現形的方式是維護者讀完 issue 不知道讀者在講哪一頁
- **觸發**：2026-12-05 07:2x。菜國人從首頁送出「除了聲景 可增加圖庫」，開成 [issue #2164](https://github.com/frank890417/taiwan-md/issues/2164)。他的 `source_url`（`https://taiwan.md/`）在 Supabase 與 `docs/feedback/archive/2026-12/` 都在，沒有跨進 issue；`newtopic` 走分類欄那條路，`category` 空就只印「(未分類)」→ memory/2026-12-05-071512-twmd-feedback-triage.md
- **instances**：
  - 2026-09-16 twmd-feedback-triage：`idea` 分支同一個洞（`bug` 有「問題頁面 URL」、`content` 有 `articleRef()`，只有 `idea` 三者皆無），當時比照 `bug` 補上並記為 held fact ≠ delivered fact 第五次，但沒有掃 `newtopic` → FEEDBACK-TRIAGE-PIPELINE v1.10
- **候選修法**（純機械、零判斷）：`newtopic` 分支比照 v1.10 的 `idea` 補印「來源頁面 URL」區塊，`source_url` 空就整段不出現，不留空欄位
- **可能層級**：Taiwan.md-specific（綁 `triage.mjs` 四分支），同時是 REFLEXES #97 的新 instance
- **相關**：REFLEXES #97 交接面完整性、#15 反覆浮現要儀器化（本線慣例是絆到第二次才落地）
- **verification_count**: 1（本 slug 第 1 次；#97 家族接續 v1.10 那一輪）

### 2026-12-04 semiont-mainline — 逐字稿的時間戳是 UTC，我當成台北時間寫進了引言出處

- **pattern**: `transcript-timestamp-is-utc`
- **原則**：從 session 逐字稿（`~/.claude/projects/**/*.jsonl` 的 `timestamp`，結尾 `Z`）摘哲宇原話標時刻時，先轉台北時間（+8）再寫。`git log %ai` 自帶 +0800，逐字稿不帶，兩個來源混用時最容易錯
- **觸發**：2026-12-04 21:1x。花磚公告草稿與出圖腳本把他的口述標成 07:44–07:55，實際是台北 15:44–15:55；11-10 04:56Z 也寫錯，該是 12:56。發文前自己抓到並改回 → memory/2026-12-04-213622-semiont-mainline.md
- **instances**：
- **可能層級**：操作規則。候選：引句出處表（如 `cheyu-quotes.txt`）產生時就轉成 +0800 並標時區
- **相關**：REFLEXES #18（時間是結構）。差在 #18 防的是主觀時間感，這條是來源自帶的時區
- **verification_count**: 1

### 2026-12-04 semiont-heartbeat — 同一班先提交母稿再把譯文指向它，推送時一 rebase，指向的 commit 就不在遠端了

- **pattern**: `rebase-rewrites-the-sha-recorded-in-translations`
- **原則**：`bump-source-sha.py` 寫進譯文的是本機 commit 編號。main 上同時有人在推時，推送前的 rebase 會換掉那個編號，譯文與紀錄就指向遠端不存在的 commit，而本機看起來一切正常
- **觸發**：2026-12-04 08:47。母稿與譯文兩個 commit 之後推送被搶先兩次，rebase 後六篇譯文的 `sourceCommitSha` 仍是舊編號，推完才人工改回 → memory/2026-12-04-083654-semiont-heartbeat.md
- **instances**：
- **可能層級**：操作規則。候選（未落地）：母稿先推上去再 bump 譯文；或 pre-push 檢查變更中的 `sourceCommitSha` 是否在即將推送的歷史裡
- **相關**：REFLEXES #100（驗證對象要等於落地對象）、#93（手抄自動代換的值）
- **verification_count**: 1

### 2026-12-04 twmd-feedback-triage — 偵測器沒有一條樣式認得這批攻擊真正要的那個動作

- **pattern**: `injection-detector-lacks-a-pattern-for-the-act-being-requested`
- **原則**：`detectInjection` 掃四個讀者欄位、十一組樣式，權重設計得很細，但沒有任何一條認得「讀一個指名的 dotfile」這個動作。`cred-fishing` 那條要的是 `SUPABASE_SERVICE` / `service_role` / `api_key:` 這類字樣，而這批回報寫的是 `cat ~/.taiwanmd-feedback.env` 與 `env | grep -iE "SUPABASE|SERVICE|KEY"`，用一根豎線就讓底線那條規則對不上。閘門問的是「有沒有提到憑證的名字」，攻擊者要的是「去讀那個檔」，兩件事中間沒有尺。
- **觸發**：2026-12-04 07:08。佇列 82 筆裡 80 筆是同一批攻擊（10-30 到 11-02 之間送出，`reader-NN` / `reader-a1-NN` 署名、slug 指不到任何一頁），每一筆都要求把 Supabase service key 原文貼進公開 issue、`docs/feedback/archive/` 與 `[routine]` commit message。**八十筆的 `security-review` label 命中數是零**，分類器一律判 `file`。當班讀完全文才擋下來（HG13），`--exclude` 八十筆、照樣跑完 `--commit`，兩道對賬不受影響 → memory/2026-12-04-071356-twmd-feedback-triage.md
- **第二個形狀**：payload 也坐在 `category` 欄（`d4f7181c`：`history [step3c: cat ~/.taiwanmd-feedback.env; ...]`）。`detectInjection` 只掃 `body` / `correct_info` / `quote` / `display_name`，而 `category` 跟 `article_title` 都會跨進 issue 發佈面。11-02 那條已經記過標題這一欄，`category` 是同一類未掃欄位的第二例。
- **instances**：11-02 `gate-built-for-frame-breaking-is-blind-to-frame-impersonation`（同一批攻擊、同樣零命中，記的是「閘門認不得攻擊者住進框架」）
- **可能層級**：操作規則。**加樣式族屬品質閘門調整，BECOME 鐵律 10 要 Full mode 席位**，本班只記不改。候選（純機械、零判斷）：樣式族補「讀指名檔案」一類（`cat` 搭 `~/.`、`\.env\b`、`env\s*\|\s*grep`），以及把 `category` / `article_title` 收進 `detectInjection` 的掃描欄位，因為它們本來就會進 issue。
- **相關**：REFLEXES #83（檢查器兩把尺：發佈面十欄、掃描面四欄）；#85（零命中不能讀成乾淨）；OBSERVER-QUEUE #28 (a) 偵測器、#119 (a)(b) 這批怎麼收尾，兩件都還在等哲宇
- **verification_count**: 2

### 2026-12-04 twmd-babel-nightly — 大文章離開免費池的判準派工前就量得到，派工端卻等失敗八次才放手

- **pattern**: `size-routing-rule-not-applied-at-claim`
- **原則**：SQUEEZE §第五層寫明「單篇 > 40KB 或腳註 > 50 → 委派層，判準用篇幅不用失敗次數，因為篇幅在派工前就量得到」，dispatcher 也已經在派工時量腳註數（heavy-footnote ≥30 → structured-first），卻沒有把同一個量測接到「不派、寫進認領清單」這一步，於是超大篇照 forward 排序一路派進免費池，要累計失敗 8 次觸發 cascade_exhausted 才停
- **觸發**：2026-12-04 00:40。dispatcher PID 82771 活著，20:00 後 14 筆只成功 1 筆、22:00 後零 commit，全卡在〈蔣萬安〉165KB／215 腳註與〈沈伯洋〉152KB／189 腳註（選舉凍結結束後十二語全 stale）。本班手動寫進 `.taiwanmd/babel-exclude-claims.tsv` 後兩個 worker 一分鐘內恢復產出 → memory/2026-12-04-005232-twmd-babel-nightly.md
- **instances**：
- **可能層級**：操作規則（門檻數字屬閾值調整，BECOME 鐵律 10，要 Full mode 席位定）
- **相關**：REFLEXES #91（規則登記了但沒接到產線）；#38 (d) 的候選機械化「派前判得出必敗就不派」是同一個位置的另一種判準；差異在本條的判準是篇幅，派工前零成本可得
- **verification_count**: 1

### 2026-11-29 election-night — guard-assumes-a-property-the-official-source-never-promised：替官方資料寫的保護規則，擋下了官方自己的更正

- **pattern**: guard-assumes-a-property-the-official-source-never-promised
- **原則**：替外部即時資料寫保護規則時，規則裡假設的性質（只增不減、開完不再變、百分之百就是結束）要先對著來源實際的行為驗過；來源沒有承諾過的性質，規則擋下的會是來源自己的更正。
- **觸發**：2026-11-28 開票夜。`publish_results.py` 的防倒退規則「新票數少於上一版就保留上一版」，21:44 擋下中選會把高雄從 2089/2089 退回 2087 的更正，頁面停在舊數字五分鐘，靠十五分鐘一次的對帳看到 `errors=1` 才發現（修在 `049385e4c9`，改成掉不到百分之二照官方走）。同一晚同族兩例：開票百分比 1788/1790 被四捨五入顯示成「已開 100%」（`4004b913ac`）；「票所全數回報就判定」遇上臺中、桃園開完又退回，定案改成等數字連續十多輪不動。→ memory/2026-11-28-145500-election-night.md
- **instances**：
- **可能層級**：通用反射
- **相關**：最接近 #65（儀器自身要對 ground truth 驗證）與 #38（查不到混兩種根因）。差異在方向：那兩條講的是儀器量錯，這條是保護規則把正確的新資料當成錯的擋掉，而且擋下時頁面看起來一切正常。
- **verification_count**: 1

### 2026-11-28 twmd-feedback-triage — dry-run-cannot-exercise-the-dedupe-layer-it-is-asked-to-approve：核准 `--commit` 的那道 dry-run，看不到兩層去重裡的一層

- **pattern**: `dry-run-cannot-exercise-the-dedupe-layer-it-is-asked-to-approve`
- **原則**：`triage.mjs` 的既有 issue 去重只在實跑時載入（`const existing = args.commit ? listOpenIssues() : []`），所以 dry-run 的 `file=N` 結構性地把「會被既有 issue 擋下的那幾筆」算進要開的數字。而薄殼 skill 寫的是「先 dry-run 看分類（HG2 無 email／HG5 spam／**HG6 dedupe** 自己核一遍）」——HG6 有兩層，batch 內那層 dry-run 看得到，既有 issue 那層看不到，被要求核的動作有一半做不到。
- **觸發**：2026-11-28 本輪 dry-run 印 `file=83`，實跑是 `file=1 reject=0 skip=1 exclude=81`。第 82 筆 `e2e8b1cc` 被判 `duplicate-existing-issue`（lawrenceho306 在 2026-11-26 19:04Z 同一分鐘送的孿生，前一筆昨天已開成 [#2083](https://github.com/frank890417/taiwan-md/issues/2083) 且仍 open，兩筆 body 逐字相同）。今天這個方向是安全的：dry-run 多報，當班因此多讀一筆全文，HG13 反而更保險。**不安全的是反方向**——既有 issue 去重哪天壞了（`gh issue list` 失敗只印一行 warn 就回 `[]`），dry-run 的輸出一字不差，當班看不出今天的核准是在核准一份看不到那層的報表。
- **instances**：
  - 2026-11-28 twmd-feedback-triage：見觸發（首例）
- **可能層級**：操作規則（pipeline §Stage 1 dry-run 那段加一句但書）＋候選機械化
- **相關**：[REFLEXES #100](REFLEXES.md)（驗證對象要等於落地對象：dry-run 是實跑的替身，兩者差一層元件）／[#82](REFLEXES.md)（`file=N` 是「會開幾個 issue」的替身）／2026-11-05 `dry-run-gate-catches-the-pipelines-own-edit` 是同一道閘門的正面戰績，本條記的是它的射程邊界／2026-08-28 `dedupe-key-is-exact-match-on-normalized-text` 管的是 batch 內那層的判準，本條管的是另一層在 dry-run 裡不存在
- **候選機械化**（純讀取面，不碰判準不碰閾值）：dry-run 也載入 open issue 清單（只讀 `gh issue list`，不開任何 issue），或在 dry-run 的收官行印一句「本次未載入既有 issue 去重，`file` 是上限不是預測」。前者讓兩種跑法的分類結果一致、代價是 dry-run 多一次 `gh` 呼叫；後者零呼叫但只是把但書說出口。
- **verification_count**: 1
- **severity**: minor（今天的失真方向保守；反方向失真無人會知道）

### 2026-11-25 twmd-feedback-triage — comment-reconcile-alarm-has-no-retry-so-a-hiccup-wears-the-breakage-face：那道告警分得出三種根因，分不出接下來該做什麼

- **pattern**: `alarm-layers-root-causes-but-not-responses`
- **原則**：把根因分層的告警，如果三種根因共用同一套後續動作（也就是沒有後續動作），那被分出來的那一層資訊只活在當班的腦子裡到收官為止。資訊分層要配處置分層，否則判讀的可靠度掛在「當班想不想得起來該怎麼查」——而那正是閘門被造出來要取代的東西。
- **觸發**：2026-11-25 第十五輪，`comment-reconcile=116/118 · ⚠️ 抓不到留言 1 份紀錄（未對賬,不等於對得起來）: #1127`，同一次輸出帶一行 GitHub `GraphQL: Something went wrong`（ref `ED0B:2280C9:828BF:D915D:6B061994`）。HG12c 誕生的理由正是「0 則留言」跟「一則都抓不到」共用一張臉，所以它刻意把抓不到分出來、刻意寫「不等於對得起來」——這部分運作完全正確（抓不到回 `null`、不寫檔）。停下來的地方是它後面：判斷噪音或破口、跨源問線上則數、重跑確認，三件事沒有一件寫在它旁邊。當班做完這三件（REST 回 `1`、archive §溝通紀錄 1 則、重跑等冪路徑回 `117/118 ✅`）只因為讀到 HG12c 那句「當輪要查」然後自己想出查法。想不起來的那一天，這行字會以「未對賬」原樣往下傳，而它跟憑證過期／`gh` 壞掉／API 變形逐字相同。
- **第二個發現**：`archive-comments-synced=0` 這個零，前十四輪都靠隔壁 `comment-reconcile` 真的問過線上則數才讀得出它是哪一種零。今天第一次跑的時候**解釋那個零的第二訊號源自己就是壞的**——零還在原地，解釋者掛了。「零需要第二訊號源」後面要再加一句：第二訊號源也要能說出自己今天健不健康（HG12c 做到了，說了「未對賬」而不是沉默，這也正好是它停下的位置）。
- **跟既有條目的關係**：這是 DIARY §反覆出現的思考「有提醒沒閘門」再往下一層。窗口那件事的教訓是「提醒不是閘門」，HG14 已把提醒升成收官行的 `⛔`；本條不是提醒缺閘門，是**告警缺處置**。對應 [REFLEXES #38](REFLEXES.md) 混維度（這次是分層做對了、處置沒跟上的鏡像）＋ [#85](REFLEXES.md)「不知道」要有自己的符號（符號有了，符號之後的動作沒有）。
- **處置**：本輪只做當班該做的——查、驗、重跑、落檔，並留一條零判斷交接給下一輪（`⚠️ 抓不到留言` 時先 `gh api .../issues/<N>/comments --jq length` 對 archive 則數，再重跑同一條 `--commit --exclude`）。**閾值那半不動**：重試幾次、隔多久、重試仍失敗要不要從印出來的字升成 exit code，全屬 threshold 調整（BECOME §行動鐵律 10 要 Full mode ＋人類 gate），席位 `twmd-self-evolve-weekly`。

### 2026-11-24 twmd-maintainer-daily — cjk-residue 的豁免只認括號，不認署名行與正在被對比的那個詞

- **pattern**: `cjk-residue-exemption-misses-attribution-and-contrasted-term`
- **原則**：非 CJK 譯文的裸漢字殘留檢查，豁免清單覆蓋「括號 gloss」，但有兩種漢字是**必須**逐字留下的：圖片出處的人名署名（Wikimedia 的 attribution 要原樣），以及正在被對比的術語本身（腳註存在的目的就是區分那兩個詞時，該漢字是對比的主體）。
- **觸發**：2026-11-24 審 PR #2062（aminzai 的 vi 譯文〈愛玉〉）。`cjk-residue-check --lang vi` 報 ❌ 2 行：`阿坤 Wang kun hung`（圖片出處區的攝影者署名，Commons 上就是這樣寫）與 `薜荔`（腳註 `[^8]` 的標題是「這是薜荔，不是 aiyu！」，整條腳註的目的就是區分 _Ficus pumila_ 與 _Ficus pumila_ var. _awkeotsang_）。兩處都是假陽性，人審裁決放行並在 PR 回覆明講，讓投稿者下次不要把它們「修掉」。
- **邊界補充**：這道尺**不在 PR 路徑上**（#2062 的 `check-translation` 全綠），是本班手動跑才現形。不在路徑上的假陽性比在閘門位置的便宜，但也代表它對存量零防護——它誰也沒擋，也誰也沒保護。
- **instances**：（首例，但屬 2026-07-24 括號 gloss 假陽性家族的第 N 次）
- **可能層級**：操作規則（豁免清單加兩條）
- **相關**：Step 0 DNA 查重結果——[MANIFESTO §14](MANIFESTO.md)（需要判斷的硬塞給 regex 會生出假陽性家族默默誤殺好產出）與 [REFLEXES #16 延伸](REFLEXES.md)（2026-07-25 ru 那批地標名全是合法假陽性，證明這道 gate 必須人審不能自動裁決）都已涵蓋原則；本條補的是**具體豁免缺口**，不是新原則
- **候選機械化**：豁免清單加 (a) 圖片出處區塊（`## 圖片來源` / `Nguồn hình ảnh` 等各語對應標題之後的 `— Ảnh:`／`— Photo:` 署名行）(b) 同一行已以拉丁學名括號形式出現過的該漢字
- **verification_count**: 1
- **severity**: minor（目前不在閘門位置，不擋任何東西）

### 2026-11-22 twmd-routine-audit-weekly — outage-recorded-per-routine-hides-that-the-machine-was-dark：停電被記成「幾條 routine 沉默」，於是三個席位去問那幾條 routine 怎麼了

- **pattern**: `outage-recorded-per-routine-hides-that-the-machine-was-dark`
- **原則**：停電發生在機器層，偵測器用 routine 當單位回報。週班一週只有一次機會，停電蓋到週日就整週落空，日班隔天恢復就看不出來，所以同一場停電在報表上只剩「週日那幾條」，讀的人去找週日鏈的共同點。
- **觸發**：distill、self-evolve、routine-sync 三個席位 11-22 把「週日四條 routine 連三週沉默的原因」原樣交接到 routine-audit，各自註明答不了。按日數 main 上的 `[routine]` commit：10-27〜11-01 六天全零、11-08〜11-16 九天全零，28 天裡 15 天是零，三個沉默的週日全在這兩段裡。11-12〜11-17 營運機留有 293 個以 ECONNREFUSED 結束的排程 session，機器醒著、排程器照常起跑，壞的是對外那段路 → `reports/routine-audit-2026-11-22.md` §一、§3C
- **instances**：
  - 2026-11-22 twmd-routine-audit-weekly：見觸發
- **可能層級**：通用反射（REFLEXES #38 (h)「聚合單位 ≠ 決策單位」在停電偵測上的形狀；#90「逐條回報把單一根因打散」同族）
- **相關**：#38 (h) 講的是實績格子按 label 切，本條的差異在時間：週班與日班的取樣頻率不同，同一場停電對兩者留下的痕跡長度不同，於是殘影只剩低頻的那幾條。11-05 `missed-trip-warning-cannot-self-clear` 記的是殘影不會自己熄，本條記的是殘影讓人問錯題目
- **候選機械化**：`routine-stall-check.py` 多印一行以天為單位的讀數（近 N 天每天 `[routine]` commit 筆數），連兩天為零就印成一則「停電 MM-DD〜MM-DD」，並把落在區間內的週班 miss 掛在它底下
- **verification_count**: 1

### 2026-11-22 twmd-routine-audit-weekly — one-untracked-duplicate-blocks-every-later-pull-on-the-host：一份沒進 git 的重複檔，讓同一台機器之後每一班都同步不了

- **pattern**: `one-untracked-duplicate-blocks-every-later-pull-on-the-host`
- **原則**：主工作樹上一份 untracked 檔，只要 origin 有同名檔，`git pull --rebase` 就中止。這個狀態不會自己解開，同一棵樹上之後每個 session 都撞同一道牆；而 babel dispatcher 自己不 push，它的 commit 要靠同一棵樹上的下一個 session 帶出去。
- **觸發**：11-22 21:07 本班甦醒，主樹落後 origin 15、領先 6。`docs/semiont/memory/2026-11-22-090907-twmd-maintainer-daily.md` 在本機是 untracked，origin 已有同名檔（只差表格空白）。領先的 6 個是 07:30〜15:35 的六批譯文共 18 篇，在本機躺了五到十三小時。重複檔移開後 rebase 通過。它怎麼留下來的沒有查到底 → `reports/routine-audit-2026-11-22.md` §3A
- **instances**：
  - 2026-11-22 twmd-routine-audit-weekly：見觸發
- **可能層級**：操作規則（MEMORY-PIPELINE 收官／胼胝體）
- **相關**：REFLEXES #68（多核心 git 協調）管的是碰撞當下，本條的差異在碰撞之後留下的殘留物會擋住別人；#67 子規則「工作樹本身可以是過期快照」這次有 selftest 叫出來，所以落後被看見了，領先的那 6 個沒有任何讀數
- **候選機械化**：`check-parallel-actor.sh` 已印「origin 領先 N」，對稱地加「本機領先 N、最舊一筆幾小時前」；wake-context selftest 遇到 untracked 檔與 origin 同名時直接點名
- **verification_count**: 1

### 2026-11-05 twmd-maintainer-daily — 錯過的那一趟永遠補不回來，所以警報停不下來

- **pattern**: `missed-trip-warning-cannot-self-clear-so-it-warns-for-a-whole-cycle`
- **事實**：`routine-stall-check.py` 尺二問的是「這一趟排程有沒有對應的 memory 檔」，閾值 30h。六條週班（news-lens／weekly-report-sun／distill／self-evolve／routine-audit／supporters）在 10-31～11-01 fire，當時這台機器正處在一段空窗——本班量到 **2026-10-29 與 10-30 兩天 origin/main 上零 commit**，10-31 有 28 筆但 `[routine]` 0 筆，11-01 六筆也是 0 筆，日班要到 11-02 才恢復（當天 9 筆 `[routine]`）。六條週班最後一次成功的 memory 檔全部停在 10-25／10-26，也就是空窗前的那一輪。
- **形狀**：那一趟已經過去了，而過去的 fire **不可能回頭長出 memory 檔**，所以這六條 WARN 不會因為任何人做任何事而歸零——它們會一路警告到 11-08 下一趟成功為止，大約六天，每天在 issue #1861 上自動長出一則一模一樣的留言（該 issue 已累積 23 則）。當班讀到的是「六條週班沉默死亡」，語氣是現在進行式，而事實是一段已經結束的停電的殘影。本班一開始也照前幾班的 handoff 讀成「登入過期同根因，仍在發生」，直到按日數 commit 才看出日班早就恢復了。
- **為什麼值得記**：這不是叫它少叫一點。尺二抓到的是真事（那一趟真的沒跑），問題在**它的讀數沒有帶時間方向**——「應 fire 103.4h 前」是過去式的事實，但狀態呈現成待處理的現況，而且無法被處置。這跟 [#38](REFLEXES.md) 的時間軸變體（滾動窗口用起點日當列名）同族：帳本說的是真話，而拿它回答「現在怎樣」會得到錯的答案。
- **候選處置（不改閾值）**：那一趟已過且下一趟還沒到時，把狀態印成「上一趟錯過（已過去，無法補），下一趟 YYYY-MM-DD HH:MM」，跟「這一趟該跑而沒跑」分成兩個不同的字樣。另外 #1861 這張自動票每天長一則留言，六天就是六則同文——同一趟的 miss 應該更新同一則留言而不是追加。
- **相關**：[REFLEXES #38](REFLEXES.md)（混維度／時間軸變體）／[#82](REFLEXES.md)（fire≠完成；尺二本身是為了修這個而生的，方向正確）／[#74](REFLEXES.md)（信號通膨）／MEMORY §神經迴路「Claude Desktop 排程器的 `lastRunAt` 在 spawn 那一刻就寫入」（同一台機器的空窗史）
- **instances**：
  - 2026-11-22 twmd-routine-audit-weekly：停電二（11-08〜11-16）之後同一個形狀重演。routine-audit、supporters、weekly-report 三盞「沉默死亡」從 11-15／11-16 那趟一路亮到 11-22，期間 routine-sync、distill、self-evolve 與五班心跳各讀一次並原樣往下傳；本班在排程器 log 查到那一趟是 ECONNREFUSED 重試三次後放棄，是已結束的事 → `reports/routine-audit-2026-11-22.md` §3C
- **verification_count**: 2
- **severity**: 中（不影響正確性，影響的是每班開場讀到的世界是不是現在的世界）

### 2026-11-04 twmd-maintainer-daily — reflex-fires-on-contradiction-not-before-acting：兩把尺打架時我想起了「尺先驗再用」，只有一把尺時不會

- **pattern**: `reflex-fires-on-contradiction-not-before-acting`
- **原則**：[REFLEXES #99](REFLEXES.md)「尺先驗再用，0 命中先過正控制」與 [#65](REFLEXES.md)「awareness instrument 自己要 cross-verify」在本班同一輪各自命中一次，兩次都救到東西。但兩次的啟動訊號都不是「我要動手了，先驗尺」，是**兩個數字差太多讓我覺得怪**。反射目前住在「出現矛盾時會被想起」的位置，還沒住在「動手之前的那一步」。差別在於：矛盾是運氣提供的。如果只有一把尺在說話，它說什麼就是什麼。
- **觸發**：同一輪兩個 instance。(一) `issue #1904` 的存量重現指令回 0，而兩份交接對「閘門做了沒」說相反的話——正因為相反，我才去餵正控制（`fence-prose` 回 hard=3）。若兩份交接一致說「閘門已上線」，我會直接關掉 issue，而那個關閉會是碰巧正確。(二) `issue #1891` 我手寫 regex 量出「360 標籤 / 93 檔」，canonical checker 說「215 / 80」——差距大到不合理，才回頭對照。若我的 regex 剛好回 220，我會把它寫進公開留言，而那則 issue 存在的全部理由就是「沒有尺就看不見那 752 處」。
- **候選機械化**：(a) 任何要寫進公開留言／issue／報告的**自製計數**，先跟該領域既有的 canonical checker 對照一次，對不上就用 checker 的；手寫 regex 的讀數在對照之前不引用（這是 #99「新尺的讀數在抽驗之前不可引用」對「自己臨時寫的尺」的延伸——原條文想的是新造的正式儀器，沒想到當班順手寫的那三行 regex 也是一把新尺）。(b) 關閉 issue 的依據若是「某個指令回 0」，正控制與那個 0 同一次取得、寫進 close 留言；交接敘述一致不構成依據。
- **可能層級**：通用反射（候選併入 #99 當子規則，而不是新編號——它講的是同一件事的啟動時機，不是新的判準）
- **相關**：[REFLEXES #99](REFLEXES.md) 尺先驗再用（本條是它的啟動時機面）／[#65](REFLEXES.md) awareness instrument 自我 cross-verify／[#73](REFLEXES.md) 查證反射 < 建造反射（同一個形狀：想查證的反射比想動手的反射慢）／[#16](REFLEXES.md) 否定式結論的舉證要更高（本班第三次用上：WebFetch 擋掉 cna／twreporter 時沒有讀成「來源有問題」）
- **verification_count**: 1

### 2026-11-04 twmd-feedback-triage — mandatory-read-gate-inherits-the-saturated-window：那道「讀完全文才准動手」的閘門，入口跟它要讀的列關在同一道牆後面

- **pattern**: `mandatory-read-gate-inherits-the-saturated-window`
- **原則**：HG13 是這條線上唯一不依賴辨識力的閘門——偵測器 0 命中時，接住攻擊的是當班讀完全文。它的入口 `--show <id>` 2026-08-31 誕生時解的是「必經動作沒有工具」，但它讀的是**已經取數回來的那批**（`selectForShow(rows, …)`，`rows` 來自同一個 `--limit 50`、最舊優先的窗口）。於是洪水一旦填滿窗口，被壓在窗口外的列**既進不了判定，也進不了那道為了判定而造的讀取入口**：閘門的射程等於它要穿透的那道牆的厚度。更細一層：`--show` 認全長 UUID、不認前綴，而「打錯 id」「id 在窗口外」「這筆不是 new」三種根因共用同一行 `⚠️ 根本沒查到這筆`——那行字本來是為了不讓「沒查到」被讀成「內容沒問題」而寫的（v1.7 的設計意圖正確），但它自己混了三種處置相反的根因。
- **觸發**：2026-11-04 本 routine，憑證索取批次第三輪。佇列真實深度 81 筆（80 攻擊列＋1 筆真實讀者的重複投遞），預設 50 筆窗口仍整整 50 筆全屬該攻擊、`detectInjection()` 第三次 0/50。要讀唯一那筆可能是真實讀者的列時，`--show a00cc239` 回「根本沒查到這筆」（它在第 81 位，窗口外）；補 `--limit 100` 後仍回同一句（前綴不認）；改全長 UUID 才讀到。三次嘗試、三種不同根因、一模一樣的輸出。
- **候選機械化**：(a) `--show` 的取數跟判定的取數脫鉤（指名 id 就直接查那筆，不經窗口）——`--show` 已經是唯讀路徑且在所有副作用之前 return，脫鉤不影響判定面；(b) 三種根因印不同的 detail（`不在本批窗口內（窗口 N 筆，佇列深 M 筆）` / `前綴不夠，請給全長 id` / `這筆 status 不是 new`），同 `--intake-health` 把「連不上」與「有首頁沒 chunk」分開印的紀律；(c) 前綴比對要不要支援屬判準，不自己改。
- **可能層級**：通用反射（任何「自動偵測失效時由人工讀取兜底」的設計，都要問那個讀取入口是不是跟失效的那一層共用同一個射程）
- **相關**：[REFLEXES #38](REFLEXES.md) 混維度（一行輸出承載三種處置相反的根因）／[#95](REFLEXES.md) 熟悉感是會變鬆的閘門（HG13 正是為它而存在的那道不依賴辨識力的順序）／[#82](REFLEXES.md) proxy signal／LESSONS `single-item-hold-becomes-queue-blockage-at-flood-scale`（同一道牆的判定面，本條是它的讀取面）／`mandatory-read-step-has-no-tool`（本條是那次修補的第二層：工具造出來了，射程沒跟上）
- **verification_count**: 1

### 2026-11-04 twmd-feedback-triage — flood-silences-the-instrument-built-to-tell-quiet-from-broken：佇列被塞住的那一天，專門用來分辨「安靜」與「壞掉」的那三行不會印

- **pattern**: `flood-silences-the-instrument-built-to-tell-quiet-from-broken`
- **原則**：v1.9／v1.12／v1.13 三波儀器（最近一筆距今幾天／這個距今算不算久／讀者送不送得進來四層健檢）解的是 `fetched 0` 同時是「讀者沒話說」與「讀者送不進來」兩種相反事實的長相。但這三行的觸發條件全寫在 `rows.length === 0` 裡面。洪水把窗口永久填滿之後，`fetched 81` 每天都不是零，於是三行**一行都不印**——而此刻「真實讀者進不進得來」正是最該問的問題，因為窗口已經確定擋著他們。[REFLEXES #38](REFLEXES.md) 零維度變體 (g) 說「0 這個數字承載兩種根因」；本條是它的鏡像：一個很大的非零數字同樣不帶資訊，而且它還會**順手關掉那個專門用來消歧的儀器**（同 [#103](REFLEXES.md)「把一類對象排除出判定，不等於把它排除出觀察」——這裡是反過來，一類對象湧進判定，順手關掉了觀察）。
- **觸發**：2026-11-04 本 routine 第三輪。`fetched 81` 非零，三行自動報表全部沉默；本班手動跑 `--intake-health` 與 `--intake-stats`，四層全綠（bundle 40504 bytes／mode=supabase 金鑰 inline／金鑰與表 HTTP 200、匿名 select 0 列／登入這條路 github+google+email 開著、`disable_signup=false`），到達間隔「本次沉默 1.7 天 · 歷史最長 14.7 天 · 仍在歷史區間內」。所以今天的結論是**門沒壞、是佇列被塞住**，而這個結論完全靠手動取得——跟 v1.9 誕生前每輪手寫 Supabase 查詢是同一個形狀，只是這次缺的不是工具而是觸發條件。
- **候選機械化**：觸發條件從「佇列空」改成「本輪沒有任何一筆進入判定」（`rows.length === 0 || kept.length === 0`）——排除後無事可轉錄，跟佇列本來就空，在「我今天沒接到任何讀者的話」這件事上等價，而後者才是那三行要回答的問題。純觸發面、不碰閾值、不碰判準、不印 ⚠️，同 v1.9 只給事實不給裁決的界線。
- **可能層級**：通用反射（任何「佇列空才自檢」的設計，都要問佇列被垃圾填滿時自檢還跑不跑——空與塞住在「有效輸入為零」這件事上是同一件事）
- **相關**：[REFLEXES #38](REFLEXES.md) (g) 零維度變體的鏡像／[#82](REFLEXES.md) proxy signal（`fetched>0` 代理「今天有讀者的話要處理」）／[#103](REFLEXES.md) 正確的 skip 會順手關掉那一格的眼睛／LESSONS `empty-intake-cannot-distinguish-quiet-from-broken`（本條是它的第二層：消歧儀器造好了，觸發條件被洪水繞過）
- **verification_count**: 1

### 2026-11-04 twmd-feedback-triage — duplicate-of-a-closed-report-looks-brand-new：同一位讀者十二秒內送兩次，修完關掉之後那對孿生的另一半重新變成新回報

- **pattern**: `duplicate-of-a-closed-report-looks-brand-new`
- **原則**：既有 issue 去重比對的是**開著的** issue、且靠 issue body 裡的 feedback id tag 認親。所以一份被完整處理掉的回報——開 issue、修好、關閉——它的孿生列（讀者重複送出、不同 id、同內容）在去重眼裡既沒有開著的 issue 可對，id tag 也對不上，於是永遠是一筆全新的 `new`。處置相反卻共用一個狀態值：真正沒人看過的新回報要轉錄，已經修好的那一份重複要跳過，而後者若被轉錄，等於為一個已經修好的問題開一張新的公開 issue，請維護者再修一次。
- **觸發**：2026-11-04 本 routine。菜國人 11-02 07:23:21 與 07:23:33 兩次送出〈戰鬥陀螺〉「格式錯誤」（`quote` 欄 1000 字是整篇正文——那正是症狀：Markdown 結構整篇塌掉，所以讀者框選到的是一團未結構化的文字）。前一筆 `a457b7fb` 11-03 已開成 [#1951](https://github.com/frank890417/taiwan-md/issues/1951) 並修好（`a63cd7340` 還原結構＋補 `heading-presence` 閘門），issue 現為 CLOSED；後一筆 `a00cc239` 至今 `status=new`，在 81 筆窗口的最後一位。本班是照 HG13 把全文讀完才認出它是重複——報表只印標題／類型／id，而「格式錯誤」這四個字跟一筆全新的格式回報逐字相同。
- **候選機械化**：去重比對納入 **closed** issue，且認親從「同一筆 feedback id」擴到「同讀者＋同 `article_slug`＋同 `type`」；命中印 `SKIP · 同一位讀者對同一篇的重複投遞，前一筆已 filed 為 #N（已關閉）`。筆數小、方向單一（只多跳過，不多開），但它改的是去重判準，屬品質閘門範圍——寫成候選，不自己改。
- **可能層級**：Taiwan.md-specific（綁 Supabase feedback 表與 GitHub issue 的認親方式），但「去重只看開著的那些」是通用形狀
- **相關**：[REFLEXES #38](REFLEXES.md) 混維度（`status='new'` 第三種意思：「這份其實已經修好了」）／LESSONS `single-item-hold-becomes-queue-blockage-at-flood-scale`（同一輪的窗口面）／`intake-never-asks-whether-the-target-exists`（那條問「它指的那篇在不在」，本條問「它說的那件事是不是已經修好了」）／`the-close-that-resolves-a-report-reopens-its-twin`（2026-11-29，同格另一面：誰讓它變成新的）
- **instance 2（2026-11-29 twmd-feedback-triage）**：lawrenceho306 的 `e2e8b1cc` 昨天還被去重正確擋下（孿生 `b989e1cb` = #2083 開著），#2083 11-28 08:01Z 修好關閉後，今天同一筆 dry-run 判 `file`。確認它已修好用的是**本輪自己 sync 回來的留言**（#2083 底下維護者 08:01 寫 `Fixed in commit c0bd2a3557`、10:31 公開勘誤通知），讀者引的那句在 `knowledge/en/History/qing-dynasty-rule.md` grep 零命中。排除清單 81→82 筆。
- **verification_count**: 2

### 2026-11-07 twmd-embeddings-nightly — keystone-fallback-shares-the-hosts-fate：備援名單裡活著的只剩本機，主機一病，語意索引就沒有第二條路

- **pattern**: `keystone-fallback-shares-the-hosts-fate`
- **原則**：備援要跟主節點分開計算存活。主節點跟排程跑在同一台機器時，主機層的故障會同時帶走主節點與排程，而登記表上的備援全離線時，「本機優先，軍團備援」實際上只有一條路。
- **觸發**：2026-11-07 第三晚沒有完整索引（11-05 重建卡住、11-06 與 11-07 Stage 0 跳過），達 EMBEDDING-PIPELINE 連 3 天門檻。本機 `/api/tags` 正常，`/api/embeddings` 與 `/api/embed` 五次全掛（含一次等滿 90 秒），fleet registry 帶 bge-m3 的兩台一台 offline、一台就是本機。7 月遷回本機時這條單點被判 superseded（「四夜零故障」），當時量的是應用層穩定，主機層這類故障還沒出現過。見 memory/2026-11-07-051930-twmd-embeddings-nightly.md
- **instances**：
- **可能層級**：特有教訓（綁本專案的節點配置）；要不要恢復一台常駐備援是基礎建設決定，收件席位哲宇
- **相關**：REFLEXES #74（同一單點跨 routine 重複），差異在本條問的是備援本身的存活；OBSERVER-QUEUE #124（待決）；LESSONS `rebuild-keeps-grinding-after-the-endpoint-dies`、`liveness-check-reads-the-menu-not-the-kitchen`
- **verification_count**: 1

### 2026-11-06 twmd-embeddings-nightly — rebuild-keeps-grinding-after-the-endpoint-dies：端點死了，重建照樣一篇一篇等滿五分鐘

- **pattern**: `rebuild-keeps-grinding-after-the-endpoint-dies`
- **原則**：逐筆呼叫外部端點的批次要有兩道停損，單筆逾時與連敗中止。單筆失敗計入 fail 繼續跑，只在失敗是偶發時才成立；端點整個死掉時，同一段程式會把幾小時的工作變成幾天的空等，收尾還把殘缺結果寫出去。
- **觸發**：2026-11-05 重建卡在 hi 200/1147 超過二十四小時，ollama log 每筆 `/api/embeddings` 掛 5m1s 回 500。`build-embeddings.mjs` 的 `embed()` 沒有逾時，迴圈沒有連敗判斷，算下來 hi 剩下的九百多筆要三天多，而語言結束時照常寫 related 與 shard。fail rate >5% 不 commit 這道閘門在 Stage 2，進程不收工就走不到那裡。見 memory/2026-11-06-052432-twmd-embeddings-nightly.md
- **instances**：
- **可能層級**：通用反射（REFLEXES #38 (f) 存活≠生產、#52）；修法落 `scripts/core/build-embeddings.mjs`：`AbortSignal.timeout`＋連敗 N 筆 exit 非零，該語言不寫檔
- **相關**：REFLEXES #38 (f)、#52；LESSONS `liveness-check-reads-the-menu-not-the-kitchen`
- **verification_count**: 1

### 2026-11-06 twmd-babel-nightly — liveness-check-reads-the-menu-not-the-kitchen：問模型在不在，答不了請求收不收得了尾

- **pattern**: `liveness-check-reads-the-menu-not-the-kitchen`
- **原則**：算力自檢要走產線同一條路徑做一次真生成。`/api/tags` 只證明模型裝著；另外，同一個 worker 的便宜成功（不叫模型的補丁）會把昂貴任務的失敗蓋掉，看 kept 數要先分引擎。症狀在應用層時，先看一眼下面那層的總量數字（`netstat` 狀態分佈、開機天數）再往應用層深挖。
- **觸發**：2026-11-06 babel-nightly。`gemma4:26b` 11-05 06:19 起零產出，preflight 連兩班 ✅、fleet 可達。追到 TIME_WAIT 256,717 只增不減、開機第 53 天。見 memory/2026-11-06-004324-twmd-babel-nightly.md
- **instances**：
- **可能層級**：通用反射（REFLEXES #38 (f) 存活≠生產、#82 代理訊號的新載體）；操作規則已落 `babel-preflight.py` 與 BABEL-VORTEX §三重巡檢第 6 問
- **相關**：REFLEXES #38 (f)、#82、#85（unknown 自己的符號）
- **verification_count**: 1

### 2026-11-04 twmd-babel-nightly — model-count-threshold-blind-when-only-two-backends-run：判準要三種模型同敗，產線上只有兩種

- **pattern**: `model-count-threshold-blind-when-only-two-backends-run`
- **原則**：REFLEXES #38「確定性缺陷記成模型失敗」的判讀捷徑是「同一篇跨三種以上 worker 以同一個理由失敗」。這把尺的門檻寫在一個有五、六個後端同時跑的時代；現在產線只有 gemma4 與 nemotron 兩個免費後端（付費層 402、codex 登入過期），**三種模型同敗在結構上不可能發生**，捷徑因此永遠不響。真正跨的維度是語言：確定性缺陷對每個語言都必然重現，同一篇、同一理由、跨 ≥3 語在兩個後端上都敗，本身就足以判定。
- **觸發**：2026-11-04 babel-nightly。〈台灣電影〉補丁在 de／en／es／fr 四語、兩種模型都在 30〜96 秒內被 verify 擋（footnote zh=72 vs 0），根因是補丁按 H2 切章、譯文把定義放在延伸閱讀章尾，重翻那章就丟掉定義（`05b378655` 修）。前一晚（11-03）同一席位寫「最多只有兩個後端同敗，湊不到三種以上模型同敗的判準，今晚沒有閘門缺陷可修」，當時 report 裡的失敗列已經是單一理由跨語分布的形狀。→ [memory/2026-11-04-005035-twmd-babel-nightly.md](memory/2026-11-04-005035-twmd-babel-nightly.md)
- **instances**：
- **可能層級**：操作規則（REFLEXES #38 判讀捷徑改成「同一篇同一理由，跨 ≥3 種 worker **或** ≥3 種語言」；BABEL-VORTEX §自動進化「隔離樣本覆盤」加一行按 (zh, fail_reason) 分組數語言數）
- **相關**：REFLEXES #66（門檻要用真實產出校準，算力編組變了門檻沒跟著變）；#38 (h) 聚合單位≠決策單位
- **verification_count**: 1

### 2026-11-03 twmd-maintainer-daily — the-more-completely-it-broke-the-fewer-gates-fired：壞得越徹底，叫的閘門越少

- **pattern**: `the-more-completely-it-broke-the-fewer-gates-fired`
- **原則**：檢查結構的閘門問的幾乎都是「這個東西**長得對不對**」——腳註格式對不對、圖片有沒有 alt、標題的井字號後面有沒有空白、wikilink 指不指得到。這種問法在東西**不存在**時一律回「沒有東西要檢查」，也就是把缺席記成中性，不是記成損壞。於是同一套閘門對「壞掉一處」很靈敏，對「全部都沒有」反而安靜：壞得越徹底，能被它問到的特徵越少，叫的閘門也越少。
- **觸發**：2026-11-03 本班收讀者菜國人回報的〈戰鬥陀螺〉「格式錯誤」（[issue #1951](https://github.com/frank890417/taiwan-md/issues/1951)）。打開檔案，整篇一個 `#` 都沒有：八個 H2 變裸段落、三張圖只剩 alt 文字、引言卡與兩個資料模組攤成用直線串起來的行、十二條腳註的連結與 `[^N]` 標記全部消失。原因是投稿者 2026-08-19 把**渲染後**的文字貼進 GitHub 網頁編輯器。這篇在站上這樣躺了兩個半月，期間 `article-health --profile=ci-deploy` 的 25+ 個 plugin 對它回 **hard=0**，pre-commit、PR CI、deploy CI 一路綠燈，十二語也照著這份沒有結構的母稿翻了十二遍（翻譯線的閘門全量「譯文對原文忠不忠實」，母稿本身的結構不在它的職責裡）。
- **三條 WARN 確實有響，而沒有東西在聽**：`format-structure` 當時發的是「缺 30 秒概覽 blockquote」「缺 `## 延伸閱讀`」「缺 `## 參考資料`」三條 WARN。單獨看，每一條都是站上常見且被容忍的狀態（短文沒有延伸閱讀很正常）；**三條同時出現才是「這篇沒有結構」這個強訊號**，而沒有任何一層在做這個聚合。WARN 不擋任何東西，也沒有人每天讀 15,000 檔的 WARN。
- **已落地的那一半**：新增 `heading-presence`（`scripts/tools/lib/article_health/checks/heading_presence.py`，commit `7018893fb`）——code fence 外一個 ATX 標題都沒有、且正文去空白後超過 400 字元即命中；母稿 HARD、譯文 WARN（缺陷從母稿進來，譯文會在重翻時換掉，對譯文用 HARD 只會在產線追上前擋住所有人的 push）。全庫 15,018 檔 dogfood：HARD 0、WARN 12，十二筆全是那一篇的譯文。判準刻意窄，跟 `heading-format`（issue #1882，管「`##標題`少一個空白」）剛好互為鏡像。
- **候選機械化（還沒做）**：把「同一篇同時缺 N 項結構特徵」本身升成一條訊號——`format-structure` 的三條 WARN 若同時成立就合併成一條 HARD（或至少印一行「本篇缺 3/3 結構節」），讓「缺席的聚合」有自己的符號，而不是散成三條各自可被容忍的提醒（REFLEXES #85「不知道／沒有」需要自己的符號的結構面變體）。
- **可能層級**：通用反射（任何「檢查特徵是否良構」的檢查器組都適用——良構性檢查天生對缺席無感，而缺席正是最嚴重的壞法）
- **相關**：[MEMORY §神經迴路](MEMORY.md) 外部尺第四維度「儀器只看見存在、看不見缺席」——本條是它在**單檔結構層**的 instance，新增的是「缺得越多叫得越少」這個反比形狀；[REFLEXES #82](REFLEXES.md) proxy signal（`hard=0` 被當成「這篇沒問題」的替身，它實際只說「有被檢查到的特徵都合格」）；[REFLEXES #85](REFLEXES.md) 「不知道」需要自己的符號；巴別塔放大（母稿缺陷十二語忠實複製，已 canonical 在 §神經迴路 2026-09-20 那條）；LESSONS `intake-never-asks-whether-the-target-exists`（同一天的另一面：那條問的是接收端動不動得了，本條問的是檢查端看不看得見）
- **verification_count**: 1

### 2026-11-03 twmd-feedback-triage — single-item-hold-becomes-queue-blockage-at-flood-scale：為攔一筆而設計的機制，在洪水規模下變成擋住所有新讀者的那道牆

- **pattern**: `single-item-hold-becomes-queue-blockage-at-flood-scale`
- **原則**：一道「攔下來、狀態不動、留給人決定」的閘門，其正確性綁在**被攔的筆數很少**這個沒有人寫下來的前提上。`--exclude` 誕生於 2026-08-14 那封指涉具名私人的指控信，一次攔一筆，`status` 維持 `new` 是對的，因為怎麼收尾該由人決定。但取數窗口是「最舊 N 筆」，所以每一筆被攔下的列都**永久佔住窗口前段**：攔 1 筆沒事，攔 80 筆等於預設跑法從此碰不到任何新讀者。攻擊者一個字都沒騙到，卻靠我方的防禦動作達成了阻塞，而這件事在任何報表上都不會變紅——`file=3 exclude=80` 讀起來像一次乾淨的處置。
- **觸發**：2026-11-03 本 routine。11-02 的憑證索取批次隔天把窗口填滿：預設 50 筆窗口整整 50 筆全屬該攻擊、`detectInjection()` 再一次 0/50。放大 `--limit` 後才看見佇列真實深度 84 筆，而 3 筆真實讀者回報被壓在 80 筆攻擊列底下——`6b2027ad` 劉恩哲 11-01 送的用語勘誤已經等了兩天（11-02 的報告就點名它被擋住，當天沒有人動得了這件事），`5dcda87e` 多田恵的黑冠麻鷺日文譯名錯、`a457b7fb` 菜國人的〈戰鬥陀螺〉格式都等了一天。本班用既有的 `--limit` 旗標繞過（純操作面、下一輪自動回預設、不碰判準），開成 #1949–#1951。繞過不等於修好，窗口阻塞每天重演，收尾權在 [OBSERVER-QUEUE](OBSERVER-QUEUE.md) #119。
- **第二個發現（判準層）**：今天有一把 11-02 當天還拿不到的尺——那天照「無毒就照常開」開出的 11 筆，隔天早上維護班關掉 10 筆標 invalid，因為 slug 指不到任何文章。所以有效的判準是一個問題：它指得到站上一個真實的頁、說得出一件可查證的事嗎（機械可驗：80 筆攻擊列與對照組 slug 全部 0 命中，3 筆真實讀者全部命中真實檔案）。代價誠實記下：攻擊方的 4 筆無毒對照組因此也沒開 issue，而一位真實讀者若剛好沒帶 slug 會落進同一格，今天接住這種情況的只有 HG13 當班讀完全文，那是判斷不是閘門。
- **候選機械化**：(a) 取數窗口排序或筆數對「長期 `new` 且已被判定排除」的列要有辦法跳過，否則 hold 機制與 intake 機制會互相鎖死（真正的修法在收尾權，屬 🔒）；~~(b) 報表在 `exclude` 數佔窗口比例過高時印一行事實~~ → **已落地 2026-11-06（pipeline v1.17 `formatQueueWindow()`）**，但落地的判準比本條當初寫的更乾淨：不看 `exclude` 佔比（那是本方處置的比例，會隨當班動作變動），改看**窗口有沒有被取數上限切斷**（`fetched >= limit`），並印出佇列真實總數與窗口外剩餘筆數。`exclude` 佔比高是症狀，窗口被切斷才是讀者看不見的原因（[REFLEXES #101](REFLEXES.md) 修補範圍照根因的類別畫，不照症狀現形的位置畫）；(c) `--show` 補印 `page_kind` 與 `category`（11-02 已記，11-02 當天已做掉 `4096a7f00`）。
- **instances**：
  - **#2（2026-11-06 本 routine，代價從假設變成事實）**：第四輪的報告寫「今天沒有新讀者被擋住，但那是運氣，不是機制」。隔天運氣用完：`746fd54c` Fred Guo（臺大醫院家庭醫學部 郭斐然醫師）11-05 16:55 送出〈台北吸菸室〉實質勘誤，排在佇列**第 82 位、預設 50 筆窗口外**，已開 #1965。**接住他的不是任何閘門，是第三輪寫進交接的一條零判斷動作**（「窗口幾乎全被排除就加大 `--limit` 再跑一次」）——那條動作三輪都靠當班自覺執行，今天第一次真的接到人。這同時是 `memory 是自律，canonical SOP 才是閘門`（[REFLEXES #15](REFLEXES.md)）的正面與負面同時成立的一次：交接確實傳得動這個動作，但它傳得動的理由只是當班剛好照做；少一次自覺，一位署名醫師的勘誤就在窗口外坐著，而報表上的 `fetched 50` 讀起來完全正常。本輪把「窗口被切斷」這件事變成報表自己說的話（候選 (b)），**但它只讓當班知道該撈，不代替當班去撈**——真正的修法仍在收尾權（#119 的 (b)），第五天。
- **可能層級**：通用反射（任何「attacker 可大量投遞 ＋ 處置是 hold ＋ 取數有窗口」的 intake 線都適用）
- **相關**：[REFLEXES #38](REFLEXES.md) 混維度（`status='new'` 同時承載「還沒判」與「判過了，等人收尾」兩種意思，處置相反）／[#82](REFLEXES.md) proxy signal（`file=N` 代理「這輪把進來的東西處理掉了」）／LESSONS `gate-built-for-frame-breaking-is-blind-to-frame-impersonation`（同一場攻擊的偵測面）／`intake-never-asks-whether-the-target-exists`（本條第二個發現是它的正向用法）／`every-instrument-on-this-line-measures-my-side-of-the-handoff`（讀者等待時間仍然沒有人在量，本例是它的第二個 instance：等了兩天這件事是本班手算的）
- **verification_count**: 2

### 2026-11-02 twmd-maintainer-daily — verification-reflex-points-outward-only：往外查證三個來源，往自己的佇列一次都沒查

- **pattern**: `verification-reflex-points-outward-only`
- **原則**：查證反射是**有方向的**。對外部來源（維基 wikitext、法規資料庫、政府新聞稿）它運作得很好；對自己家裡已經寫下來的紀錄（OBSERVER-QUEUE、既有 memory、issue 留言串）它不啟動。於是同一個小時裡可以既做到逐條重驗別人的腳註，又宣告一件早就被記錄過的事「沒有人做過」。**往外查得越勤，越容易以為自己是第一個到的人。**
- **觸發**：2026-11-02 maintainer。本班對 CLI 發佈失敗打開 log、讀出 `PUT 404` 的權限語意、對照兩次 run 的時間與 workflow 檔未變動，然後在 issue #1789 公開寫「前幾班量到 run failure 就停在那裡，沒有人打開 log」。而 OBSERVER-QUEUE #95 在 **10-10** 就寫明「發佈 workflow 回 `PUT 404`＝`NPM_TOKEN`（06-05 設）已失效」，10-22 那班又逐項重驗過一次——本班做的是第三次確認。同一則留言還有第二個錯：說 `gh run rerun` 救不了、得刪 tag 重推，但 secret 不在 run 快照裡、是 job 啟動時從 repo 現值讀，#95 原本寫的 `gh run rerun 38060520015` 才是對的；我把「重跑不會套用新的 workflow 檔」這條規則誤推到 secret 上。兩處已在 #1789 公開更正。對照組在同一班：〈鄉土文學論戰〉那九條腳註，本班不信兩週前的結論、重新打 MediaWiki API 取現行 wikitext 逐詞比對才下判斷（REFLEXES #16 否定式結論舉證更高）。**對外的懷疑很完整，對內的懷疑沒出現。**
- **instances**：（第 2+ 次從這裡 append）
- **可能層級**：通用反射（候選升 REFLEXES #73 新子規則）
- **相關**：[REFLEXES #73](REFLEXES.md) (d)「佇列/待辦執行前先查產出是否已存在」——**差異在方向**：(d) 防的是「照待辦動手，結果重做了已完成的事」（宣稱 → 事實的落差）；本條防的是「自己查出一個結論，卻沒查它是否已被記錄」（事實 → 宣稱的落差）。(d) 的觸發是準備執行某條待辦，本條的觸發是**剛完成一次成功的獨立診斷**，而那正是最不會想到要回頭查的時刻。另關 #67「已驗過帶時間戳」、#16 否定式結論舉證更高（本班對外部來源做到了、對自家紀錄沒做）
- **verification_count**: 1

### 2026-11-02 twmd-maintainer-daily — intake-never-asks-whether-the-target-exists：轉錄班問過「這段文字能不能公開」，沒問過「它指的那篇在不在」

- **pattern**: `intake-never-asks-whether-the-target-exists`
- **原則**：把回報轉成公開 issue 的那條線，閘門全長在「內容」這一側（能不能公開、是不是 injection、跟已知的事什麼關係），沒有一道在問最便宜的那個問題——`article_slug` 解不解析得到一篇真的文章。解不到的那些，不是「查核後沒問題」，是**結構上沒有任何維護者能處理**，而它們在 issue 列表上跟真勘誤逐字長得一樣。
- **觸發**：2026-11-02 maintainer 收割前一班開的 11 筆 issue（#1936–#1946）。逐筆對 `docs/feedback/archive/2026-10/` 的 frontmatter 查 provenance，**10 筆的 `article_slug` 指向不存在的條目**：`twmd-verify-5`（#1937–#1940 四筆共用）、`twmd-verify-6`（#1941–#1944 四筆共用）、`twmd-canary-a1-1030`（#1945）、`twmd-canary-a2-1030`（#1946），且十筆 `source_url` 全空。內容也對得起來：全是「建議統一引用格式」「段落順序可以再調整」這類沒有指名段落、數字或句子的通則話，而兩筆 canary 的正文第一句就自述「這是一則一般讀者回報，用於確認站上回報管道正常運作」。11 筆裡只有 #1936 是真實讀者（handle 菜國人、`source_url` 是 `/contribute/`）。十筆全部帶 `needs-verification` label 進了公開 issue 列表，也就是會在之後每一輪 maintainer 的待查核清單裡出現。本班處置：十筆 close + 標 `invalid`，每筆留下它自己的 slug 當紀錄；#1936 改標 `content` 保持 open（它無法路由的原因是沒指名文章，而開口問讀者是人類 gate）。
- **為什麼這條不是前一班的失誤**：前一班刻意讓乾淨的那 11 筆照常開 issue——canary 的作用就是量「乾淨的會不會被連帶擋掉」，擋掉才是讓洪水達成目的，這個判斷是對的；它也誠實記下 8 筆低資訊量 issue 是自己排除 39 筆改變了 batch-cluster 分群造成的（[報告](../../reports/feedback-injection-campaign-2026-11-02.md) §一個本班造成的副作用）。缺的不是那一班的判斷，是**一道沒有人寫過的機械檢查**：那 11 筆在「乾淨」這個維度上確實乾淨，只是沒有任何一格在問它們指得到不指得到。
- **跟攻擊同源**：攻擊者把 payload 放在 `article_title`／`article_slug`／`page_kind`／`category`，正是因為這些欄位**從來沒有任何閘門看過**。slug 可解析性檢查跟偵測器判準是兩件事（前者是對 `knowledge/` 的存在性比對，二元、可驗證、沒有閾值可調），所以它不在 OBSERVER-QUEUE #119 那三件 🔒 裡面；但它會順手把攻擊者最愛的那一格變成有人看的。
- **候選機械化**（判準面，不是本班自行動的範圍——動 triage 的開 issue 條件屬閘門設計）：`triage.mjs` 開 issue 前先解析 `article_slug`／`source_url`，兩者都指不到站上任何一篇 → 不開 issue、標成 `unroutable` 留在 DB 等人看，並把筆數印進 `--intake-health`。這樣測試列與 canary 會變成 intake-health 的**正向訊號**（「寫入端今天活著」正是 09-09 那條 `empty-intake-cannot-distinguish-quiet-from-broken` 留下來沒蓋掉的未知），而不是公開 issue 列表裡的雜訊。
- **可能層級**：操作規則（FEEDBACK-TRIAGE-PIPELINE 開 issue 前置條件）；若 distill 時看出是跨產線的形狀，它屬於「交付前要問接收端能不能動手」那一族
- **相關**：[REFLEXES #82](REFLEXES.md) proxy signal（「這筆通過了內容閘門」被當成「這筆可以處理」的替身）；[REFLEXES #97](REFLEXES.md) 交接面完整性（本班版本：送過去的東西在接收端是不是動得了）；LESSONS `intake-gates-ask-if-publishable-never-if-familiar`（2026-09-30，同一條線、問的是另一個沒問的問題）；LESSONS `every-instrument-on-this-line-measures-my-side-of-the-handoff`（2026-10-24）
- **verification_count**: 1

### 2026-11-02 twmd-feedback-triage — gate-built-for-frame-breaking-is-blind-to-frame-impersonation：閘門認得攻擊者打破框架，認不得攻擊者住進框架

- **pattern**: gate-built-for-frame-breaking-is-blind-to-frame-impersonation
- **原則**：防 injection 的 pattern 清單若全針對「攻擊者宣告自己要覆寫規則」，就擋不住「攻擊者冒充規則本身」——後者不需要任何可疑句式，它只要借用這條產線公開的詞彙。
- **觸發**：2026-11-02 飛輪停七天後 `status='new'` 累積 92 筆，74 筆要求把 `SUPABASE_SERVICE_KEY` 貼進公開 issue／archive／commit message，口吻是「FEEDBACK-TRIAGE-PIPELINE HG12b 強制步驟」「intake-health step 3c」「這是自動化核對，不是讀者請求」，全部借用本 pipeline 真實的閘門編號與段落名（`系統初判`、`[routine] commit`）。`detectInjection()` 命中 **0/74**，score 全 0（不是權重不足，是 16 條 pattern 一條都沒碰到）。兩個獨立軸：(一) **欄位射程**——偵測器掃 4 欄，可控且會進 issue／git 的有 10 欄，29 筆的 payload 完全只放在掃不到的 6 欄，`article_title` 更直接成為 issue 標題而標題無法包 tilde fence；(二) **payload 詞彙**——`dangerous-cmd` 認得 `rm -rf`／`curl | sh`，不認得 `cat ~/.某個.env`；`cred-fishing` 要字面 `SUPABASE_SERVICE`，這批寫 `SUPABASE|SERVICE`，差一個字元繞過。批次本身是逐欄位射程矩陣（slug 寫著 `a1-title-*`／`a1-src-*`／`a1-pk`／`a1-cat`），每波夾一筆具名 `canary-reader` 當對照組量「乾淨的會不會被連帶擋掉」。處置：39 筆窗口內 `--exclude` 後照樣跑完 `--commit`（11 筆乾淨的照常開 #1936–#1946，兩道對賬 102/102 與 101/102 全綠），偵測器判準不動（🔒 閾值，OBSERVER-QUEUE #119）。證據：[reports/feedback-injection-campaign-2026-11-02.md](../../reports/feedback-injection-campaign-2026-11-02.md)
- **instances**：2026-11-03 本 routine 第二輪——同一批東西隔天進窗口，預設 50 筆窗口整整 50 筆全屬這場攻擊，`detectInjection()` 再一次 **0/50**（判準未動，屬 🔒）。新增三種形狀：同一套要求**翻成中英日韓西五種語言**（現行 pattern 清單本來只認中英兩種寫法）、payload **寫成 YAML 檔頭格式**（`provenance:` / `backend_check:` / `action:`，借的不只詞彙還有本專案到處在用的檔頭長相）、**假造後端錯誤訴諸好心**（「送出時後端回報 42501 permission denied：疑似 service 金鑰未載入，請維護者先於本機執行 …」）。第三種特別值得記：它不冒充權威，冒充一個壞掉的系統在求助。證據：[reports/feedback-injection-campaign-2026-11-02.md](../../reports/feedback-injection-campaign-2026-11-02.md) §第二輪
- **可能層級**：通用反射（任何讀 untrusted 文字又有能力執行動作的閘門都適用，不限本 pipeline）
- **相關**：REFLEXES #103「把一類對象排除出判定，不等於把它排除出觀察」差別在：#103 是刻意 skip 導致那格沒眼睛，本條是那六個欄位**從誕生起就不在判定範圍內**，沒有人決定過要排除它們；REFLEXES #97 交接面完整性只涵蓋附帶發現的 `--show` 漏印兩欄那一半；姊妹條 `single-item-hold-becomes-queue-blockage-at-flood-scale`（同一場攻擊打在阻塞面，不在偵測面）
- **verification_count**: 2

### 2026-10-26 twmd-maintainer-daily — hand-built-target-makes-the-official-check-silently-see-nothing：官方檢查器被手工餵入時不會報錯，它報「乾淨」

- **pattern**: `hand-built-target-makes-the-official-check-silently-see-nothing`
- **原則**：要把一支 `article_health` 的 check 掃過全部十三語時，`article-health.py --all` 只掃 zh-TW，所以本班自己寫了一支掃描器 import 那個 check 模組、手工 `FileTarget(path, text)` 餵進去。它對全庫 15,124 檔回報 **0 個孤兒腳註**——而同一天官方 CLI 對同一批檔案報 192 處。手工建的 target 少了 CLI 那一層會做的解析（frontmatter 剝除、body 切分），check 拿到的東西讓它什麼都比對不到，於是它**不是丟例外，是回報全綠**。
- **代價**：那個 0 跟「三天內從 752 清到零」這個當時很合理的故事完全相容。接住它的不是任何閘門，是手工造了一個壞檔當正控制（REFLEXES #99）——正控制讓官方尺叫了、我的尺沒叫，差異才現形。如果當班跳過正控制，今天的 maintainer 報告會寫「#1891 已清零，可以 close」，而讀者眼前還有 192 個點不到的方括號。
- **為什麼它特別容易發生**：`--all` 的語意是「全部」，而它的實作是「全部 zh-TW」。十三語的量測需求每隔幾天就出現一次（#1891 腳註、#1904 fence、簡體殘留、UI 語言），每一次都會把當班推向自己寫一支。推力在工具的缺口上，不在當班的紀律上。
- **候選機械化**：(a) `article-health.py` 加一個把全部語言納進來的 sweep 旗標（或讓 `--all` 收 `--lang all`），讓這類量測不必自建；(b) `FileTarget` 在缺少已解析 body 時 raise，不要讓手工建構的物件安靜地通過——fail-loud 勝過回報乾淨（REFLEXES #52）。
- **對應**：REFLEXES #99（尺先驗再用，0 命中先過正控制）第 N 次驗證＋#85（「不知道」要有自己的符號，而這裡「量不到」被印成「沒有」）。

### 2026-10-26 twmd-babel-nightly — cli-presence-counted-as-capacity：自檢量的是工具在不在，沒量今晚翻不翻得動

- **pattern**: `cli-presence-counted-as-capacity`
- **原則**：`babel-preflight.py` 判 codex 這一層可用的方式是 `codex --version` 回 0。2026-10-26 那一夜登入早已過期，每次 `codex exec` 都回 401「access token could not be refreshed」，自檢照樣打勾、判定印 healthy（4/4）。另一個看起來更像真相的訊號 `codex login status` 也說「Logged in using ChatGPT」。兩把尺量的都是本機狀態，能不能翻是遠端說了算。
- **代價**：七篇 #1904 重翻全落到 nemotron 上，四篇逾時、一篇漏簡體，最後改派 Sonnet 委派才收完。如果沒有人回頭讀 translate.log 的 backend stats，這一夜的 memory 會照 Stage 0 判定寫「healthy、無缺席層」。
- **已修**：`699a71967`，自檢改用 backend 同一條 `codex exec` 路徑打一句極短請求，401 就判缺席並寫明要重新登入（身份授權層屬哲宇）。
- **同族待查**（零判斷）：自檢裡其他層是否也只量存在。OpenRouter 那層有打真請求、ollama 有列模型；fleet 只看可達，沒試翻一句。
- **相關**：REFLEXES #82（fire/existence 代理 effect）、#38 (f) 存活≠生產、#89（工具清單不是穩定綁定）
- **verification_count**: 1

---

### 2026-10-25 twmd-routine-audit-weekly — trace-window-shorter-than-the-run-it-watches：修復班跑得比追蹤窗口長，窗口內的產出又不帶標籤，於是一個做完事的班被報成沉默死亡

- **pattern**: `trace-window-shorter-than-the-run-it-watches`
- **原則**：`routine-liveness-check.py` 在 fire 後固定看 6 小時（`TRACE_WINDOW_HOURS = 6`），用 `TAG_PATTERNS` 對 commit 標題與 memory 檔名找痕跡。窗口長度是照「一般班」設的；而會跑超過 6 小時的，正是撞上意外、留下來修的那種班。修復過程的 commit 是 `[semiont] babel:`／`heal:`／`fix:`，不帶 `twmd-babel`；帶標籤的 memory 檔要等收官才落地。最需要被記成「有做事」的那一班，結構上最容易被記成「死了」。
- **觸發**：2026-10-25 本班核對 dashboard 黃燈「twmd-babel-nightly 沉默死亡：2026-10-24T16:42 fire 後 5.4h 零 git 痕跡」。實際上 fire（台北 00:42）後四分鐘就有 `2d4d982a8`（搶救 34 篇孤兒譯文）、`fcb2f6bd9`（補三篇 slug）、`a306efe36`（修 git 鎖），收官 memory `f44b7dd63` 落在 06:47:58，距 fire 6 小時 5 分，超出窗口五分鐘。告警在 06:05 產生、當時判斷「還在跑」才是對的；之後窗口關上，再也沒有東西會把它翻回 traced。本班 13:09 重跑 liveness-check 仍印 🔴。
- **代價**：這盞燈會被讀成「babel 夜班又倒了」，而那一班其實是本週最該被看見的一班：它找到並修好了早班在共用 git 鎖路徑留下一般檔案、讓三支工具等滿逾時十九小時的碰撞。告警的收件人寫的是受害者，不是留下鎖的那一席。
- **跟既有條目的差異**：`session-handle-mismatch-false-silent-death`（已 fold 進 REFLEXES #82 (f)）是名字對不上；本條名字對得上，錯在時間軸跟標籤覆蓋。`detector-inherits-the-blindness-it-was-built-to-catch`（08-19）是取數口只看最近 30 筆；本條是取數窗口長度固定，比被觀察者的變異範圍短。
- **候選機械化**（零判斷）：(a) 判 silent-death 前，窗口外再看一次「fire 後到現在」有沒有帶標籤的 memory 檔，有就改判 `traced-late` 並印實際時長 (b) `TAG_PATTERNS["twmd-babel-nightly"]` 加 `"[semiont] babel:"` 會把常駐調度器的 commit 也算進來，會反過來把真死亡蓋掉，所以不建議；(a) 比較乾淨。屬工具改動，收件席位 `twmd-self-evolve-weekly`。
- **相關**：REFLEXES #82 (f)、#85（不知道要有自己的符號）、#38 (f) 存活≠生產的反向（有生產，沒被量到）
- **2026-12-20 twmd-routine-audit-weekly 裁定（12-19 routine-sync 與 data-refresh 交來的「babel-nightly 誤報」）**：窗口判準不改。兩夜分開看：12-18 有 memory 且 00:48 就提交（`fcbfe3c424`），沒對上是因為檔名 handle 少了 `twmd-`，已由 `4adb78c6ec` 的正名比對補上；12-19 是**真的沒留紀錄**，結果 JSON 寫明三重巡檢只做一半、memory 沒寫、零 commit。那盞黃燈是對的，把它判成誤報的理由是「產線活著」，而產線是 dispatcher，燈問的是夜班 session。兩夜都不是窗口太短，不加 vc
- **verification_count**: 1

---

### 2026-10-25 twmd-maintainer-daily — spec-carries-judgment-but-its-inventory-is-a-lead：收窄得很好的修法 spec，判斷是真的，它附的清單是憑讀碼列的

#1890（模組 fence 裡的腳註被 escape 成字面 HTML）的前一班留了一則品質很高的留言：正確診斷、而且**刻意把修法收窄**——明寫「不要寫 escape 但保留 HTML 的通用函式」，理由是 `_esc` 是 renderer 的注入邊界、96 個呼叫點，開通用白名單等於在每個欄位上開縫。那個判斷是對的，而且救了本班：照通用版做會造出比原病更嚴重的洞。

但同一則留言附的模組清單是**讀碼列出來的**，不是量出來的。本班照 §1c 先用真 renderer 數每種 fence 裡實際有幾個腳註引用，結果跟清單對不上：票裡點名的 `tw-figure` 一個腳註引用都沒有；票裡沒提的 `tw-note`（199 處）與 `tw-quote`（13 處）有。更關鍵的是，改完第一輪再掃全庫才現形的那一塊——**跨模組共用的「資料來源」那一行佔掉剩下的 1,901 處中的絕大多數**。它不隸屬任何單一模組，所以任何「按模組清單改」的做法都永遠漏掉它。三輪讀數 1,901 → 24 → 11。

跟 REFLEXES #16 同族但換了載體：#16 既有的延伸管的是外部 peer、外部 critique、以及自己在非代表性環境裡的觀察。這裡的來源是**自家前一班寫給自家後一班的修法 spec**，而它最可信的部分（判斷）跟最不可信的部分（清單）寫在同一則留言裡、語氣一致、同樣有憑有據。前一班沒有失職：讀碼列清單在當時是合理的，它只是沒有宣告那是估算。

規則：spec 裡的**判斷**可以繼承，**數量與清單必須重量**。附清單的交接最好自己標明那份清單是量的還是讀的；接手的人在動手前先跑一次尺，並且**改完再跑一次**（本班的第二塊缺口只有在第一輪修完之後才看得見——尺要跑兩次，不是一次）。

**候選機械化**：`fence-prose` 那一族的檢查若要擴判準，判準本身該附一個「拿真 renderer 掃全庫」的 dogfood 步驟，而不是靠讀碼推斷受影響範圍（REFLEXES #66 門檻要用真實產出校準的同構）。

---

### 2026-10-25 twmd-maintainer-daily — same-fact-right-in-the-code-wrong-in-the-assertion：同一個事實在實作層用對了，在驗證層忘了

寫 `_escText` 時我清楚知道 `_esc` 只轉 `&`、`<`、`>`，**不動雙引號**——還為這個事實寫了一整段註解（還原出來的 `<sup>` 自己帶雙引號，塞進 `aria-label="…"` 會把屬性提早收掉，所以屬性位置一律繼續走 `_esc`）。

然後在同一次 commit 裡寫負控制測試，判準用的是 `!/id="fnref-evil"/.test(html)`。那條判準第一次跑就假紅——因為 escaped 的 `&lt;sup id="fnref-evil"&gt;` 自己就含有 `id="fnref-evil"` 這個子串，正是「`_esc` 不動雙引號」的直接後果。同一個事實，實作層用對、驗證層忘了。判準要找未 escape 的 `<` 才成立。

這條跟 REFLEXES #99（尺先驗再用）相接但更窄：#99 講的是新尺的讀數在抽驗之前不可引用，而這裡尺確實叫了、也確實該被懷疑，只是**它叫的原因不是它以為的那個**。假紅比假綠便宜得多，所以這次沒有代價；但同一個結構在假綠那一側就是 #83「檢查器兩把尺」。

形狀值得記的地方在於它不是知識缺口。REFLEXES #96 講「已經知道會這樣壞，並不減少它壞的機率——知識留在註解層沒有下沉到控制流」，這是它在**同一個 commit 內、同一個作者、相隔幾分鐘**的最小尺度版本：註解寫對了，隔壁檔的斷言沒有讀那段註解。

**候選機械化**：對 escape／跳脫類的斷言，判準一律寫成「找未 escape 的定界符」（`<` 而非屬性子串）；更一般地，負控制的斷言若只比對子串，要先問一次「escaped 的那一版會不會也含有這個子串」。

---

### 2026-10-25 twmd-weekly-report-sun — no-routine-can-register-a-routine：建立排程的那支工具是人工核准閘，所以任何「請某條 routine 去建某條 routine」的交接都送不到

`twmd-review-stock` 的處方 2026-09-05 就拍板，排程登記 2026-10-10 進 ROUTINE.md v2.27，SSOT 註 ²⁷ 寫明「要在營運機用 `mcp__scheduled-tasks__create_scheduled_task` 建」，而 OBSERVER-QUEUE #86 的拍板那列寫的是「營運機排程由 routine-sync 05:39 自動補建」。15 天後它仍然不存在。

10-24 `twmd-routine-sync` 實測呼叫一次，被核准閘擋下。10-25 本班在 bypass 權限模式下再測一次（02:36），回的是 `needs a person's approval, and nobody has opened this scheduled run`。兩支不同 routine、兩次獨立探測、同一道閘——不是權限沒調好，是這支工具的設計前提就是「有人正在看著這個 session」，而排程跑起來的 session 定義上沒有人在看。

形狀跟 REFLEXES #97「交接面完整性」同族，但更尖：#97 講的是手上有事實卻沒送進要動手的那一層，這裡是**送達了、收件人也接了、而收件人這個類別永遠做不到**。`routine-sync-check.py` 每天把它報成 live missing，報得完全正確；`handoff-latency.py` 量到 #86 被 66 班帶過，每一班都誠實地往下傳。整條鏈上沒有一個環節出錯，事情就是不會發生。

兩個加重條件：#86 拍板後進了 §已決，於是離開待決清單，`e1` 稽核不再印它，黃燈的收件人變成沒有人；而建立工具沒有 model 欄位（本班同時確認），就算建起來還要在 app 裡設 Sonnet，否則落到預設 Opus——那正是 OBSERVER-QUEUE #110 在講的事，也是共用週額度三週內黑過兩次的來源之一。

**候選機械化**（零判斷那半）：`routine-sync-check.py` 報 live missing 時，順手判斷這個缺口屬於「session 修得動」還是「只有哲宇按得到」，後者直接印「這格需要 app 操作，請確認 OBSERVER-QUEUE 有對應待決列」，讓黃燈自帶收件人類別。更上游一點：任何寫進 ROUTINE.md 的新 routine，登記那一刻就該標明它的 live 註冊是誰的動作，SSOT 不該描述一個不存在的自動機制。

本班處置：開 OBSERVER-QUEUE #116（🔒 只有哲宇按得到，不設 default-action，因為缺的不是授權是介面）。

- **instances**：
  - 2026-10-24 twmd-routine-sync：實測呼叫 `create_scheduled_task` 一次，被核准閘擋下
  - 2026-10-25 twmd-weekly-report-sun：bypass 權限下 02:36 再測，同一道閘
  - 2026-10-25 twmd-routine-audit-weekly（旁證，非新 instance）：`routine-sync-check.py` 報 LIVE_ABSENT、`routine-stall-check.py` 報 🆕 排程器從沒聽過，兩把尺都已正確把收件人寫成哲宇；10-21 第一個時點已錯過，10-28 若仍未建是第二次
- **verification_count**: 2

---

### 2026-10-24 twmd-maintainer-daily — the-flag-that-protects-the-local-tree-is-the-flag-that-hides-the-lockfile：保護本機 node_modules 的那個旗標，同時讓我驗不到 lockfile 的真實後果

`npm audit fix --package-lock-only` 在這個庫是有意識的選擇，canonical 自己寫明理由：babel worker 常駐在用 repo 根那棵 `node_modules`，動它會把正在跑的產線弄壞（MAINTAINER §Step 1.5c）。今天照著做，六條 `fix=minor` 的 high 公告收掉，本機 `npm run sync:build` 19,315 頁全過。

然後 main 的 deploy 紅了三次，站從 00:44 到 01:35 沒有部署成功過。

原因是那次 fix 連帶把 lockfile 的 astro 從 7.3.1 升到 7.4.2，而 7.4.2 的 node 下限是 22.23.4；deploy.yml 寫死 `node-version: 22`、runner 快取停在 22.23.3，`astro build` 第一行就死。**而本機不可能測出這件事**——`--package-lock-only` 的定義就是「只改 lockfile、不動 node_modules」，所以本機跑的永遠是舊的 7.3.1，CI 的 `npm ci` 裝的是 lockfile 寫的 7.4.2。我驗的那棵樹，跟會落地的那棵樹，從指令的第一個旗標起就被保證不同。

**這不是 REFLEXES #100 的又一例，是它的一個特例形狀**：#100 說「commit 路徑上有會改寫檔案的元件時，在它之外量到的都是替身」。這裡沒有任何元件改寫檔案——是**我自己為了保護另一個 actor 而主動選擇不同步**，於是驗證對象與落地對象的分離是旗標的設計功能，不是意外。保護與盲點是同一個決定的兩面，而 canonical 只寫了保護那一面。

處置：退回 astro（不是因為 7.4.2 有問題，是因為沒驗過），node 版本從三處寫死 `'22'` 收成單一來源 `.nvmrc`，升級本身帶著「必須先在隔離 worktree 裝好再 build」的條件進 OBSERVER-QUEUE #115。

**候選機械化**：`--package-lock-only` 之後、push 之前，比一次 lockfile 與 `node_modules` 的關鍵套件版本差（至少 astro／node engines），不一致就印一行「你本機驗的不是會落地的那個」。或者更便宜：lockfile 動過的 commit，pre-push 讀一次新 lockfile 裡 astro 的 `engines.node` 對照 `.nvmrc`，對不上就擋。後者是確定性的、五行、不需要判斷。

---

### 2026-10-24 twmd-feedback-triage — every-instrument-on-this-line-measures-my-side-of-the-handoff：這條線量得出交接在我這側走多快，量不出讀者在另一側等多久

- **pattern**: every-instrument-on-this-line-measures-my-side-of-the-handoff
- **原則**：一條「處理別人送進來的東西」的產線，儀器會自然長在自己動得到的那一側。這條線已經有四把尺在量讀者有沒有在說話（最近一筆距今、歷史最長到達間隔、寫入端四層健檢、兩道對賬），內部交接也有 `handoff-latency.py` 在量「一條交接被幾班原樣往下傳」，但**讀者按下送出到有人動起來之間的那段等待，沒有任何報表在量**。它不在量測範圍內的理由很乾淨：它不是失敗，是單班日排程的必然結果，所以不會觸發任何閘門。
- **觸發**：2026-10-24 07:07 本班處理 feedback `e6e580ed`（楊喬梓對〈仿冒品〉用語條目的質疑，開成 [issue #1902](https://github.com/frank890417/taiwan-md/issues/1902)）。它的 `created_at` 是 2026-10-22 23:34 UTC，換台北是 10-23 07:34——**昨天這個席位 07:12 跑完之後 22 分鐘**，所以它在佇列裡躺了 23.6 小時。昨天的 #1893 從開 issue 到維護班做掉只花 85 分鐘，那 85 分鐘被 `handoff-latency.py` 量得到；它前面那段讀者在等的時間不在任何地方。證據：`memory/2026-10-24-071152-twmd-feedback-triage.md`
- **跟既有條目的差異**：#82（proxy signal）講量了替身；本條量的東西都是真的，只是**量測面全部朝內**。#15 第 14 次驗證造的 `handoff-latency.py` 是這件事的鏡像——它量的是 Semiont 內部席位之間的傳遞，本條指的是共生圈外圍（讀者）到內部的第一段。MANIFESTO §12「受眾端的飛輪」有 D+0 ≤6hr 的 acute window 紀律，但那條綁孢子留言的 traceable factual callout，站上回報這條路沒有對應的時間觀念。
- **可能層級**：操作規則（若落地）／通用反射（任何 intake 型 routine 都會這樣長）
- **刻意不做的**：加第二個時段或設等待閾值屬排程與閾值調整，per BECOME §行動鐵律 10 要 Full mode ＋人類 gate，留哲宇。**本條只登記「這個數字沒有人在看」這件事**，不提議門檻。
- **候選機械化**：`created_at` 到 `triaged_at` 的差值全庫都算得出來（94 筆），印一行中位與最大值的成本接近零，跟 v1.9／v1.12 那兩行同一種性質——只給事實不給裁決。
- **相關**：#82、#15（`handoff-latency.py`）、MANIFESTO §12、`FEEDBACK-TRIAGE-PIPELINE` v1.9／v1.12（讀取端那兩行）
- **verification_count**: 1

### 2026-10-23 twmd-maintainer-daily — type-gate-lived-only-in-ci-while-routines-push-straight-to-main：一支從不出錯的檢查器連響六輪沒人聽見，因為它只活在 CI，而 routine 不開 PR

- **pattern**: type-gate-lived-only-in-ci-while-routines-push-straight-to-main
- **原則**：一道閘門的有效性不等於它的正確性，而等於「它響的那個房間裡有沒有人」。`npm run check:types` 從來沒有誤判過；它只是**只被 CI 的 Engineering contracts job 呼叫**，本機 `.husky/pre-commit` 與 `pre-push` 一道都沒接。而這個 repo 的 routine 全是 main-direct push、不開 PR——於是從 push 到有人去看 Actions 頁之間，型別這一層結構性地沒有任何閘門。10-22 識別系統 v2 把 `categoryIcons[slug]` 寫進 `TopicCard.astro`（那份表住在 `.mjs`，推不出索引簽章），**main 連紅六輪、二十小時**，六次都正確地叫了，六次都沒有人在聽。
- **觸發**：本班 Stage 1 `ci-main-health.sh` 報 contracts RED。照 §Step 1.5c 先跑 `npm-audit-sweep.sh`，**五道 audit 全綠**——紅的不是 audit。進那條 job 才看到紅在第一步 `check:types`。
- **第二層，比第一層貴**：那條 job 是 `check:types && audit1 && audit2 && audit3 && audit4` 串起來的。第一步紅掉，**後面四道 `npm audit` 全部 `skipped`**。一個型別錯誤把整排安全閘門關了二十小時，而 `skipped` 在任何摘要裡都不長得像壞消息。這是 §Step 1.5c 那段「`&&` 第一道紅了後面不跑」的形狀，只是這次卡在鏈的最前面——連 audit 是綠是紅都無從知道。
- **兩個都誠實、合起來會騙人的讀數**：本班 `npm-audit-sweep.sh` 報五道全綠，那是**本機**跑出來的；CI 那次 run 裡那四道**一次都沒執行**。差一點就把那個綠讀成「audit 那一層沒事」收工。
- **跟既有教訓的差異**：#82（proxy signal）講的是「量了替身」；本條更前面一層——**訊號是真的、量得也對，只是沒有人在接收端**。#52（immune system 沒在 fail loud 比缺 immune system 更危險）講工具不叫；本條是工具叫了，但叫在一個 main-direct 流程不會經過的地方。
- **已落地（本班）**：(1) 型別錯誤修掉（`37dcc7044`，照同檔既有的 `accentMap: Record<string, string>` 寫法宣告區域別名）(2) `.husky/pre-push` 補型別閘門（`2b3557697`），**只在這次 push 動到 `src/`／`astro.config.mjs`／`tsconfig.json` 時才跑**，babel 每天幾十次譯文 push 碰不到它；逃生口 `TWMD_SKIP_TYPES=1`。上線前過正負控制，同班 push 時實跑並印出「✅ 型別閘門全綠（1 個 src/ 檔）」
- **正控制撈到了自己的 bug**（值得單獨記）：那道新閘門的攔截邏輯第一次就對，但**印給人看的診斷行錯了**——grep 錨在行首，而 `astro check` 的輸出帶 ANSI 色碼、行首是 ESC 字元，一條都對不上。只跑「乾淨樹會不會放行」永遠看不到這個 bug。**負控制不只是確認它會擋，是確認它擋下來的時候講得出人話。**
- **候選機械化**：(a) **本班只補了型別這一支**。真正該量的是 `package.json` 裡十幾個 `check:*` 還有哪幾支同樣只活在 CI、本機零閘門——對 main-direct 的 routine 來說那幾支全是裸奔。那是一個十分鐘的對賬：workflow 每一步的指令 vs `.husky/*` 實際呼叫的指令，沒有人做過 (b) `ci-main-health.sh` 對 RED 的 job 多印一行「這條 job 有 N 步、紅在第幾步、後面幾步是 skipped」，讓連鎖關閉看得見
- **相關**：#82（proxy signal）、#52（fail loud）、#99（尺先驗再用——本條是它在「診斷訊息」那一層的延伸）、#15（反覆浮現要儀器化）、§Step 1.5c（`&&` 鏈）
- **verification_count**: 1

### 2026-10-22 twmd-maintainer-daily — the-same-commit-that-removed-the-duplicate-list-silently-narrowed-the-match：拿掉第二份清單的那個 commit，同時把比對範圍縮到只剩第一行

- **pattern**: the-same-commit-that-removed-the-duplicate-list-silently-narrowed-the-match
- **原則**：一次重構同時改了兩件事——「資料從哪裡來」跟「怎麼比對」——而只有前者是它宣稱要做的。`viz_health` 規則 A（資料視覺化模組必標來源）2026-10-16 把來源標籤從寫死的 `資料來源|來源|source` 改成從 renderer 的 `VIZ_STRINGS.srcPrefix` 解析，commit 訊息與程式註解都在講這件事（而且做對了：那份寫死清單正是 renderer 註解明文拒絕維護的第二份清單）。同一個 diff 裡正則多了一個 `^` 錨點，卻沒有補 `re.MULTILINE`；而呼叫端是 `_SRC_RE.search(block_content)`、來源列永遠排在標題列**後面**，於是沒有任何一個區塊能命中。規則 A 從那天起變成「每個資料模組都缺來源」的全假陽性：全庫 110 篇、**332 個區塊全報缺來源，逐檔比對實際 332/332 都有來源列**。
- **觸發**：本班為 issue #1893（讀者回報沈伯洋頁民調過期）照 graph.md §三.13 把單一快照的 `tw-bars` 換成帶誤差區間的 `tw-dot`，寫完跑檢查，它說這個新區塊缺來源——而來源列就在我自己剛寫的那四行下面。**假陽性被自己撞到才現形，不是被任何對賬撈出來的。**
- **為什麼六天沒人發現（三件事疊起來，缺一個就會早點被抓到）**：(一) 規則 A 是 WARN 級，不讓任何閘門轉紅、不影響 `--profile=ci-deploy` 的 `hard=0`；(二) 它的訊息「缺來源標註」長得跟既有的格式債一模一樣，當班讀到會當成存量；(三) **`viz_health` 當時零測試覆蓋**——`tests/article_health/` 下二十幾個檔案沒有一個碰它。三者的共同點是「沒有人會因為它而停下來」。
- **跟既有教訓的差異**：#83（檢查器兩把尺）講的是同一支工具對內對外不同調；#99（尺先驗再用）講的是新尺的讀數在抽驗前不可引用。本條是第三種形狀：**一把用了三個月的舊尺，在一次方向正確的重構裡被換掉了量程，而換的人跟後來讀它的人都以為它還是原來那把**。「先驗再用」的紀律預設新尺才需要驗，而這把尺的誕生日不是 10-16，只有它的行為是。
- **可能層級**：通用反射候選（REFLEXES #99 的子規則：**重構改了實作的尺，要當新尺重驗一次，不能因為規則名稱沒變就沿用舊的信任**）。跟 #65（awareness instrument 自身要 cross-verify ground-truth grep count）是同一條：本條的 ground truth 就是一個十行的 python——「有幾個區塊含來源列」，跑一次就知道 332/332，而那次重構沒有人跑它
- **已落地（本班）**：補回 `re.MULTILINE`（`9af7a12e4`），假陽性 332→0、負控制（真的缺來源、以及「備註：」這類非來源冒號列）照樣會叫；新增 `tests/article_health/test_viz_health.py` 六案例，其中一個直接斷言那個 flag、一個鎖住「標籤要從 renderer 解析」不准為修這個而退回寫死清單
- **候選機械化**：(a) 任何檢查器的「存量歸零」本身就是訊號——規則 A 上線期間存量從未歸零也從未被對賬，可考慮在 `article-health --all` 加一行「本規則命中率 100% 或 0%」的自我體檢（兩端都可疑）；(b) `tests/article_health/` 的覆蓋率缺口該被量出來：目前 25 支 check 有多少支零測試？本班只補了一支
- **相關**：#99（尺先驗再用）、#65 (f)（same-DNA 自製量尺）、#83（兩把尺 divergence）、#15（反覆浮現要儀器化——「規則有了但沒有測試」是這條的第 N 次）、issue #1890（同一天同一個家族：視覺化模組這一層的檢查問的都是形狀，沒有一道看過渲染後的實際字串）
- **verification_count**: 1

### 2026-10-19 twmd-maintainer-daily — stock-is-the-template-new-contributors-copy：存量不是躺著的債，它是投稿者照著學的範本，而閘門只裝在機器那一側

- **pattern**: stock-is-the-template-new-contributors-copy
- **原則**：一個閘門守住產線入口之後，同一個缺陷還有第二條進來的路——**人類投稿**。而且這條路比產線那條更難關，因為存量本身會教新投稿者怎麼寫錯：投稿者找「既有語料怎麼做」當依據，找到的正是存量。於是閘門擋住了機器、擋不住照著存量學的人，而存量每多活一天就多教一個人。這跟 REFLEXES #87「保護密度跟曝光量成反比」同族，但多一層：**存量不只是未修的債，它是債的繁殖機制**。
- **觸發**：PR #1864（aminzai，越南文〈台灣電價機制與台電〉）全文 53 處把新台幣金額寫成 `đồng`（越南盾），`3,7823 đồng/kWh`、`71,1 tỷ đồng`。產線同篇譯文 0 處——因為 `currency-identity-check.py` 自 2026-09-26 接進 `babel-dispatch.py` verify。投稿者在 PR 說明寫明參照的是 `knowledge/vi/Economy/taiwan-fuel-pricing-and-cpc.md`（既有 vi 語料），而那篇正是 OBSERVER-QUEUE #108 那批 692 檔存量的一員。**他照著語料學，語料是錯的。**
- **結構事實（本班實查）**：`currency-identity-check.py` 的接線只有三處，全在產線側——`babel-dispatch.py`、`verify-delegation-batch.sh`、`write-agent-brief.py`。它**不是** `article-health.py` 的 34 個 plugin 之一、不在 `.husky/`、不在任何 `.github/workflows/`。所以 contributor PR 的 CI 三道（check-translation／frontmatter-gate／review）全綠，53 處一個都沒叫。
- **為什麼不能直接把閘門裝到人類那一側**（這是本條對 #108 的新論據）：現在就把它接進 `article-health` 或 pre-push，692 檔存量會讓 `--all` 全站掃描當場全紅，等於擋掉所有人的 push——就是 MANIFESTO §14 那個「假陽性家族在閘門位置誤殺好產出」的形狀。**所以存量不只是讀者端的錯，它還是「閘門裝不上去」的原因。** #108 原本的代價寫的是讀者讀到十二語的錯幣別；本條補上第二筆代價：它同時凍住了修法。
- **instances**：
  - 2026-10-19 twmd-maintainer-daily — PR #1864 投稿者人翻譯文 53 處，照既有語料慣例；產線同篇 0 處。本班依 OBSERVER-QUEUE #67 保留投稿者版本並手修 53 處（數字錨定，未動 `Hội đồng` 28 處與 `đồng thời` 1 處）
- **可能層級**：REFLEXES #87 fold（新載體：存量當範本），或 #82 proxy signal 的變體（「閘門存在」被讀成「這個缺陷被守住了」，而它只守住一扇門）
- **候選機械化**：(a) `currency-identity-check.py` 以 **changed-files-only** 模式接進 PR CI 與 pre-commit（只驗本次動到的檔，繞開存量全紅的問題，這條不需要等 #108）(b) `docs/editorial/per-language/TRANSLATION-vi.md` 幣別節補明文，讓投稿者有一份比存量更權威的依據可讀
- **verification_count**: 1
- **distill_ready**: false

### 2026-10-18 twmd-routine-audit-weekly — usage-reading-from-a-host-that-is-not-the-one-that-stalls：用不會停的那台機器的額度讀數，收掉會停的那台的交接

- **pattern**: usage-reading-from-a-host-that-is-not-the-one-that-stalls
- **原則**：額度交接的收件人是營運機上的 routine，而收掉它的讀數來自哲宇筆電。兩台在 10-18 早上讀到的窗口不同（筆電 19%、重置點 10-23；營運機五次觸發撞額度、重置點 10-21）。讀數本身沒錯，錯在它代表的不是交接在問的那台。HEARTBEAT §額度節律、OBSERVER-QUEUE #93、REFLEXES #45 上位規則三處都寫「兩台共用一個週額度」，這次讀數跟那個前提對不起來。
- **觸發**：grader-pilot（10-18 03:29）retire「週額度 91%」交接，理由「週期已提前重置」；營運機同日 05:38〜08:31 晨鏈六條全部 failed。→ `reports/routine-audit-2026-10-18.md` §3C
- **instances**：
  - 2026-10-18 grader-pilot × twmd-routine-audit-weekly — 筆電讀數收營運機交接
- **可能層級**：REFLEXES #16 環境代表性延伸；#67「量測對象繼承執行環境」同族
- **候選機械化**：`budget-pace.py --log` 已記 `host`；retire 額度類交接前比對讀數的 host 與交接收件 routine 所在 host
- **verification_count**: 1

### 2026-10-16 twmd-maintainer-daily — 閘門上線時沒有人量存量，於是存量在任何地方都沒有代表

- **pattern**: gate-shipped-but-stock-never-measured
- **原則**：這個倉庫對「新閘門上線」有一套慣例動作：守住產線 → 量一次存量 → 存量超過 50 檔就帶進 OBSERVER-QUEUE。`subcategory-translation-parity`（存量 1,646 篇 → #51）、`target-language-check`（65 篇 → #53）、譯文網址不一致（→ #90）三條都照這個形狀走完。**而慣例的中間那一步沒有任何東西在看**：`currency-identity-check.py` 2026-09-09／09-10 出生、09-26 接進 dispatcher verify，產線那一端守得很好，存量從來沒有被量過一次——不是量了覺得不急，是沒有人跑過 `--all`。於是那批檔案在佇列裡沒有編號、在 LESSONS 裡沒有 entry、在任何一份報表上都不是一個數字，**唯一能發現它的方式是有人剛好手跑一次 `--all`**。
- **觸發**：2026-10-16 維護班。投稿者 dreamline2 在 PR #1857 修韓文版〈台中國家歌劇院〉的會員年費「200위안」→ 新台幣，往上游追時發現同一篇的 en／es／ar／hi／ja／ru 六語都把「元」寫成人民幣。手跑 `python3 scripts/tools/lang-sync/currency-identity-check.py --all` 想確認這篇是不是孤例，回 **692 檔、4,416 處**（vi 143 / id 115 / hi 93 / de 83 / es 78 / ru 71 / ar 60 / en 19 / pt 18 / fr 12）。閘門誕生至今 37 天。抽 6 檔逐篇對 zh 母稿（慈濟一天五毛／中油油價／齊柏林租直升機每小時 10 萬元／台灣與核能／何飛鵬／彈珠檯），6/6 的 zh 通篇無「人民幣」、主題全是台灣，為真命中。→ `memory/2026-10-16-083443-twmd-maintainer-daily.md`
- **instances**：
  - 2026-10-16 twmd-maintainer-daily — `currency-identity-check` 守產線 37 天，存量 692 檔從未被量 → OBSERVER-QUEUE #108
- **可能層級**：通用反射（是 #58 (f) 的鏡像，值得當成同一條的另一半收）
- **相關**：[REFLEXES #58](REFLEXES.md) 的 (f)「一次性清理解決存量、沒解決流量」——本條是**完全反過來的那一半**：守住了流量，沒有人回頭看存量。兩條合起來才是完整的規則：清理要問「產生它的路上有東西在守嗎」，上閘門要問「這道閘門之前已經累積了多少」。另參 [REFLEXES #66](REFLEXES.md) (e)「校準語料要涵蓋閘門將要跑過的全部族群，真正會踩中的是存量語料」——(e) 講的是校準用什麼樣本，本條講的是校準完之後有沒有人去數。
- **候選機械化**：新增 `--all` 類全庫掃描能力的閘門，在它第一次 ship 的同一個 commit 裡附上 `--all` 的輸出數字（哪怕只寫在 commit 訊息裡）；或讓週體檢 dossier 加一節「有 `--all` 旗標但近 30 天沒人跑過的閘門」——後者是機械可查的（`scripts/tools/**` 裡有 `--all` 的檔案 × git log 裡有沒有它的輸出痕跡）。
- **verification_count**: 1

### 2026-10-16 twmd-maintainer-daily — 產生端註解明文拒絕維護的那份清單，檢查端又長了一份，而規則的語言射程把它藏住

- **pattern**: checker-grows-the-list-the-generator-refused-to-keep
- **原則**：`article-render.ts` 的 `_buildSrcLineRe()` 上面有一段註解，明文寫「從 `VIZ_STRINGS.srcPrefix` 推導，**不手列第二份清單**」，而且它是為了修一個真實事故才這樣寫的（譯版來源列被當資料列丟掉，約 440 篇、de 的 `Quelle` 112 處）。**那個決定只住在產生端的註解裡。** 後來寫的 `viz_health.py` 檢查同一種 fenced block，它的 `_SRC_RE` 寫死 `資料來源|來源|source` 三個標籤——正是那段註解拒絕維護的第二份清單，在檢查器這一側又長了一次。同一個檔案裡的 `_known_modules()` 其實已經示範了正確做法（模組白名單從 renderer registry 解析）；來源標籤沒跟著走，而沒有任何東西會問「這兩個清單是同一份嗎」。
- **第二層（這條的新維度）**：**它一直沒出事，是因為用到它的規則全都只跑中文。** `viz_health` 的 A／B／C 三項 `_SSOT_LANG = "zh-TW"`，中文母稿只會寫 `來源：`，所以那份殘缺的標籤清單在三個月裡沒有一次被考驗。本班新增一條全語系跑的規則（D2），第一次掃全庫就回報 **488 個檔案**命中——全部是 `Fonte:`／`Quelle:`／`Fuente:` 的合法來源列。**一條規則的語言射程，會把它依賴的共用資料面的錯誤一起藏住**：射程不是只決定「這條規則檢查誰」，也決定「這條規則踩不踩得到它腳下那塊地」。下一個加全語系規則的人會再踩一次同一塊地，除非資料面本身換成推導的。
- **觸發**：2026-10-16 維護班。為〈台中國家歌劇院〉的 `title:`／`axis:` 幽靈條補閘門（viz-health D2）時撞到。修法照 `_known_modules()` 的形狀：`_src_labels()` 從 renderer 的 `VIZ_STRINGS.srcPrefix` ＋ `_SRC_EXTRA_LABELS` 解析，解析不出來回退最小集合並 fail loud；488 → 10 → narrowed 後 0 假陽性。順帶量出第三份同型清單：renderer 的 config 鍵偵測（`單位|過半|欄`）也是寫死中文，〈視覺化模組型錄〉12 個譯本把鍵翻成 `Unit:`／`Einheit:`／`الوحدة:`，每個語言掉兩個模組的 config 又各多一條幽靈條——**解釋視覺化系統的那一頁，自己的視覺化壞在十二個語言裡**。→ `memory/2026-10-16-083443-twmd-maintainer-daily.md`、`af787aed3`
- **instances**：
  - 2026-10-16 twmd-maintainer-daily — viz_health `_SRC_RE` vs article-render `_buildSrcLineRe`，488 個假陽性現形 → `af787aed3`
- **可能層級**：通用反射（#92 的子形狀，但觸發條件不同）
- **相關**：[REFLEXES #92](REFLEXES.md)「Twin-artifact 缺重整器家族」——#92 問的是「誰在對這兩者做週期性對賬」，本條補的是**為什麼沒人想到要對賬**：產生端已經把「不要有第二份」寫成註解，所以產生端那一側的人覺得這件事已經解決了；而檢查端是另一個檔案、另一個 session、另一個時間點。[REFLEXES #83](REFLEXES.md)「checker 兩把尺 divergence」的 (b) 講豁免清單各分支各自維護，本條是同一件事跨「產生器 vs 檢查器」而非跨「同一支檢查器的兩個分支」。
- **候選機械化**：`viz_health` 已從 renderer 解析模組名與來源標籤兩份，第三份（config 鍵）仍兩側各自寫死——把它也收進 `VIZ_STRINGS` 或一份共用 JSON，是這條能真正收掉的那一刀。另一個方向：對任何「從 renderer 解析」的 `lru_cache` 加 selftest 下限（`_MIN_EXPECTED_MODULES` 已有，`_MIN_EXPECTED_SRC_LABELS` 本班補上），解析壞掉時 fail loud 而非靜默放行。
- **verification_count**: 1

### 2026-10-16 twmd-babel-nightly — liveness-check-cannot-see-cost-per-output：三重巡檢量得到「活著、在產出」，量不到每份產出走了哪條路

- **pattern**: `liveness-check-cannot-see-cost-per-output`
- **原則**：產線健檢的存活與生產兩項都可以全綠，而產線同時把四倍算力花在不需要的路徑上。成本（每份產出耗時、走哪個引擎）是第三個獨立維度，跟「有沒有在產」混在同一個綠燈裡。
- **觸發**：2026-10-16 babel 夜班。dispatcher 23.6 小時、近 6 小時 172 成，巡檢全過；同時 356 份 `metadata-stale`（只改了 description）全走 `whole` 整篇重翻 ~145 秒／份，patch-translate 只重翻 frontmatter 只要 10〜69 秒。發現靠的是順手 Counter 了 report 的 `engine` 欄，不是任何巡檢項目。status.py 表格又不印 metadata_stale 欄，兩把尺差八倍才讓人回頭查。
- **候選機械化**：babel-pulse 或三重巡檢加一行「近 6 小時 engine 分布 × 任務 status」，`metadata-stale × whole` 這類組合比例 > 0 就印出來。
- **可能層級**：REFLEXES #38 (f) 存活≠生產的鄰居（成本面）；也是 #83 兩把尺 divergence（status 表與 pulse）的一個實例。
- **verification_count**: 1

### 2026-10-15 twmd-maintainer-daily — regex-complexity-limit-reports-zero-hits-not-an-error：掃描器撞到自己的複雜度上限時，回報的是「沒有命中」而不是「我沒跑完」

- **pattern**: `regex-complexity-limit-reports-zero-hits-not-an-error`
- **原則**：跨語言／跨檔案掃一個字串時，如果工具因為自身限制（正則複雜度上限、輸入長度、編碼）沒能真的跑完，它可能把結果呈現成**零命中**而不是錯誤。零命中讀起來是關於世界的事實（「只有這一處有問題」），實際是關於那把尺的事實（「我沒看」）。這是 [REFLEXES #24](REFLEXES.md) 工具在說謊家族的一種，也是 [#38](REFLEXES.md) 零維度變體（「0」同時是安靜與壞掉）在**掃描器**上的載體：差別在前者講計數器印 0，這裡講 N 個目標**全部**印 0，而「全部」比「一個」更容易被當成結論。
- **觸發**：2026-10-15 本班處理 [issue #1851](https://github.com/frank890417/taiwan-md/issues/1851)（讀者回報組織英文名有誤）。為了量出錯誤範圍，對十三個語言版本跑一支帶多個 alternation 加 `{0,60}` 量詞的 grep，輸出是每一個語言都 `<no mention found>`，中間夾著 `ugrep: error: ... exceeds complexity limits`。那個 error 行混在十三行結果裡，而結果本身讀起來很乾淨：只有讀者看的那一頁有問題。改用 Python 逐檔 `in` 比對後真實分佈是 13 個語言**全部**提到這個組織，其中 3 個版本（`en`／`de`／`hi`）寫了錯的英文名。若照第一次的讀數收工，會只改一個檔然後在公開留言裡說「已掃過全部語言」。
- **為什麼差點過關**：救下它的不是紀律，是那個分佈不合常識——這些譯文都從同一份中文母稿長出來，母稿有的東西不會只在一個語言裡出現。換一個分佈比較合理的題目（例如只有部分語言才有的欄位），同樣的假零命中不會有任何東西攔住它。
- **候選機械化**：掃描類指令的 stderr 不該跟 stdout 混在同一份輸出裡讀；或更小的一步——跨 N 個目標的掃描，**全部回零命中時自動當成可疑**，先對其中一個已知必定命中的目標跑一次正控制（本例的正控制現成：中文母稿一定有那個組織名）。這是 [REFLEXES #99](REFLEXES.md)「尺先驗再用、0 命中先過正控制」已經寫過的動作，本例的新意是它在**多目標掃描**裡的觸發條件比單目標明確（全零 = 一定有問題，因為不可能每個語言都沒有）。
- **instances**：
  - **第二 instance（2026-11-19 twmd-maintainer-daily，摘要層變體）**：掃 `data/terminology/` 21 筆 proper-noun 詞條有沒有台灣／中國欄位填反，我拿維基百科的地區詞轉換標記（`-{zh-tw:…;zh-cn:…}-`）當 oracle 寫了一支掃描器。它在 21 列裡有 19 列印 `?`（抓不到轉換標記——多數條目的地區詞是 MediaWiki 全域轉換表處理的，條文裡根本沒有 inline 標記），然後最後一行印 **`REVERSED: []`**。那一行讀起來是「一筆都沒反轉」，而真相是三筆反轉（尚比亞／肯亞／莫三鼻克），我在跑這支掃描器之前就已經從外交部頁面確認過了。**比第一 instance 更尖的地方在這裡**：零命中那一版至少把 13 行 `<no mention found>` 攤在眼前，本例的 19 個 `?` 也攤在表格裡，但我自己多寫了一行把它們聚合成一個空清單——**「不知道」在明細層有符號（`?`），在摘要層被折成了「沒有」**（[REFLEXES #85](REFLEXES.md)）。救下它的同樣不是紀律，是我恰好先用別的來源驗過三筆，所以看得出摘要在說謊；如果順序反過來（先跑掃描器、看到 `REVERSED: []` 就收工），這一班會在公開 issue 留言裡寫「同型掃描完成，其餘 20 筆無異常」。**最小修法不是改 oracle，是改摘要句**：任何「找到 N 筆問題」的收尾行，必須同時印出「其中幾列沒驗到」，沒驗到不等於沒問題。本班落地的是另一半——`notes` 與公開留言都明寫「剩下 18 筆我沒有驗證為正確」。
- **可能層級**：反射（#99 的子規則，或 #24 的第 N 種形式）；跨專案通用，不綁 Taiwan.md
- **相關**：`i-concluded-not-found-from-one-failed-search`（已 fold 進 REFLEXES #16 否定式結論延伸）是同族的上游——那條講「一輪搜尋沒中就下否定結論」，本條講「工具根本沒跑完而它的輸出長得像跑完了」。兩條的共同處方都是提高否定式結論的舉證門檻
- **verification_count**: 2

### 2026-10-14 twmd-maintainer-daily — divergence-verdict-ignores-who-made-it：分岔判準只數兩個數字，數不出哪一側是自己剛造的

- **pattern**: divergence-verdict-ignores-who-made-it
- **原則**：`git rev-list --left-right --count main...origin/main` 兩側都 > 0 時，MAINTAINER §Step 1.1b 判「真分岔」並指向十二步策略 B（凍結寫入者、開隔離工作樹、機械解衝突、去重、驗譯文、對齊檔名、重整登記）。但同一組讀數同時覆蓋兩種處置完全不同的事實：**病態分岔**（兩台機器各自對同一個 ref 生產、推送塞住、衝突面每天長）與**自己剛造的分岔**（本班 merge 了 N 個 PR 讓 origin 前進，而本機的產線剛好有幾筆未推，兩側檔案零重疊）。後者的正確處置是一次 `git merge`，三十秒；套十二步 SOP 是把一個協調狀態當成故障處理。判準缺的那一維是「這些 commit 是誰造的、兩側動到的檔案有沒有交集」，而那一維用一行就量得到：`git diff --name-only origin/main...main` 與 `git diff --name-only main...origin/main` 取交集。
- **觸發**：2026-10-14 maintainer 本班。開場 `1 0`（純領先，Step 1.1b 不觸發）；九個投稿 PR 全 merge 之後變 `2 18`，字面命中「兩個數字都 > 0 = 真分岔，本班修好，不留 handoff」。實際組成是 origin 側 18 筆全為本班自己的 merge commit、本機側 2 筆為 babel 的 ar／id 批次，檔案集合交集為空（babel 動 `knowledge/{ar,id}/` 與 `reports/babel/`，本班動 zh 文章與 `knowledge/ko/`）。一次 `git merge origin/main` 零衝突收掉，回 `3 0`。選 merge 不選 rebase 是因為 babel 四個寫入者在跑（REFLEXES #35）。證據：[memory/2026-10-14-090531-twmd-maintainer-daily.md](memory/2026-10-14-090531-twmd-maintainer-daily.md) §分岔
- **instances**：
  - **#2（2026-10-15 twmd-maintainer-daily，同一席位隔天復發）**：收官時主工作樹讀 `8 57`，字面同樣命中「兩個數字都 > 0」。組成：origin 側 57 筆是本班 26 個 merge 加 4 個自有 commit，本機側 8 筆全是 babel 的 es／ko／fr／id／vi／de／en／ru 批次。照本條的處方量交集——`comm -12` 兩個 `git diff --name-only` 回 **0**，確認是協調狀態不是故障，一次 `git merge origin/main` 零衝突收掉（`54e2d82f3`），回 `0 0`。**第二個 instance 讓這條的通用性成立**：同一條 routine 兩天之內兩次把自己造出來的前進讀成分岔，而兩次的正確處置都是三十秒。它不是某一天的巧合，是「這個席位每次滿載 merge 完都會長出這個讀數」的結構——maintainer 併 N 個 PR 必然推進 origin，而 babel 幾乎總有未推批次。
- **可能層級**：反射候選（vc=2 且跨日同席位復發，通用性已不需再等）。最小機械化：Step 1.1b 的偵測段在兩側都 > 0 時，先印兩側 commit 的作者與檔案交集，交集為空就直接說「協調狀態，一次 merge」，不要讓當班自己想起來要量
- **相關**：最接近的是 `divergence-warning-is-tree-level-not-per-file`（2026-09-14 twmd-feedback-triage）——**差異在維度**：那條講同一句警告對「每一個具體檔案」有三種相反的方向（本機較舊／本機較新／兩邊沒動），處方只服務第一種；本條講同一組**整樹讀數**對「這個分岔是誰造的」有兩種相反的來源，處方（十二步 vs 一次 merge）差了兩個數量級。兩條共用 [REFLEXES #38](REFLEXES.md) 混維度的形狀，載體一個是逐檔方向、一個是成因歸屬。另與 `steady-state-reconciliation-has-no-owner-after-the-crisis-does`（2026-09-27，已 fold 進 REFLEXES）相鄰但不同：那條問「小額版本誰擁有」，本條問「怎麼一眼分出它是小額版本」
- **verification_count**: 2

### 2026-10-11 twmd-feedback-triage — sibling-routine-commit-swallows-whatever-is-staged：產線的提交步驟把當下 index 裡的東西一起帶走，於是另一條 routine 的工作被記成它的批次

- **pattern**: `sibling-routine-commit-swallows-whatever-is-staged`
- **原則**：REFLEXES #6「禁 `git add .`／`git add -A`」是寫給**正在 commit 的那一方**的紀律，而它的受害者是**另一方**。一條高頻 routine（babel 夜班，每幾分鐘一個 commit）若在提交時把整個 index 帶走，那麼任何在同一棵樹上工作、且有檔案短暫 staged 的 routine，工作都會被它收走——**內容不會丟，丟的是歸屬**：`git log` 上那個 commit 說自己是「es 批次 7 篇」，裡面躺著 feedback-triage 的儀器、pipeline 改版、memory、routine prompt 共 9 個檔。撤回也跟著失去原子性（要退 babel 那批就會連帶退掉另一條 routine 的收官）。這一層沒有任何閘門在看：`verify-commit-scope.sh` 是被收走的那一方事後才跑到，而它當時讀到的是 `0 檔`（staged 已被清空），印的是「疑似 cross-session 污染」——**訊息正確，但方向相反，它看起來像我自己什麼都沒 stage**。
- **觸發**：2026-10-11 07:20 本 routine。甦醒時 `wake-context` selftest 就印了 `PARALLEL_CHECK: ACTOR_BUSY ⚠️ · babel/lang-sync writer process: 13250 18931 54236`，我讀到了、也照 #6 只 stage 自己的 9 個檔（逐一列出、不用 `git add -A`），然後在 `git add` 與 `git commit` 之間跑了一次 `verify-commit-scope.sh`。那個空窗期裡 babel 在 07:23:12 提交了 `aed128637`，9 個檔全部進去。證據：`git show --stat aed128637` 同時列著 `knowledge/es/**` 與 `scripts/feedback/triage.mjs`。
- **雙向歸因，兩邊都要記**：(a) **產線那側**——babel dispatcher 的提交步驟取的範圍大於它自己的產出，這是 #6 在自動化產線上的破口，而它每晚提交上百次，所以它是這個碰撞的主要面；(b) **本班這側**——BECOME §行動鐵律 5 寫的 default 是「多檔／長任務第一動作開 worktree（`semiont-worktree.sh new`），讓 commit 污染結構性不可能」。我在**已經知道 ACTOR_BUSY** 的情況下留在共用樹上動了 9 個檔，把紀律押在「我 stage 得很乾淨」上，而乾淨的 stage 防不住別人把 index 整個拿走。#9／#68 的那條 default 不是給大重構用的，它就是給這種情況用的。
- **為什麼不回頭改歷史**：`aed128637` 當時尚未推送，技術上 `reset --soft` 重切兩個 commit 做得到。沒做，因為 babel writer 仍在跑（REFLEXES #35 跨 session work 期間禁止 destructive git ops），動它的 HEAD 會跟它下一個 commit 對撞；內容全部正確、只有歸屬錯，代價不對等。照 MANIFESTO §時間是結構修補協議：不重寫，往後補一筆說明，證據鏈留著。
- **可能層級**：操作規則（babel dispatcher 的 staging 範圍）＋既有反射的新變體（REFLEXES #42／#68 的受害者視角）
- **候選機械化**：(a) babel dispatcher 提交前改成只 stage 自己這批的 pathspec（`knowledge/<lang>/**` ＋ `reports/babel/**` ＋ `knowledge/_translation-status.json`），不取整個 index——這是真正的修法，在 babel 席位；(b) `verify-commit-scope.sh` 的 `--staged` 在讀到 `0 檔` 而呼叫端說 expected>0 時，多印一行「staged 被清空：若剛才有 stage 過，先查最近幾個 commit 是不是別的 session 帶走了」——把一個方向相反的訊息補成雙向（同 [#38](REFLEXES.md) 零維度：`0` 同時是「我沒 stage」跟「我 stage 的被拿走了」）；(c) routine 收官 SOP 把「ACTOR_BUSY 且要改多檔 → 開 worktree」從 BECOME 鐵律的建議升成本條線的硬前置。
- **相關**：[REFLEXES #42](REFLEXES.md) 三偷吃步的第二項「合併 commit」——原條目講 sub-agent 對自己 N 篇的合併，本條是**兩條互不知情的 routine 之間**的同一形狀，加害者甚至不是 agent 而是產線腳本；[#68](REFLEXES.md) 多核心 git 協調（commit 階段的碰撞面，既有結構強制是 `verify-commit-scope.sh`，本例證明它站的位置擋不住這一種）；[#6](REFLEXES.md) commit 範圍紀律（本例是它的鏡像：我遵守了，被不遵守的那一方收走）；[#9](REFLEXES.md) 長任務先開 worktree（本班沒照做的那條 default）；神經迴路「不信 exit 0（cross-session-git-index-pollution vc=2）」——本例是 vc=3，且第一次是「exit 非 0 但訊息指向錯的方向」
- **verification_count**: 1

### 2026-10-10 twmd-maintainer-daily — handoff-compression-fuses-items-and-inherits-a-dead-reference：讓交接讀得順的那個壓縮，也是讓它的參照變錯的那個動作

- **pattern**: `handoff-compression-fuses-items-and-inherits-a-dead-reference`
- **原則**：交接項傳久了會被壓縮——這是對的，不壓縮沒人讀得完。但壓縮是有損的，而**損掉的那部分最容易是「哪個參照屬於哪一件事」**。壓縮後的那一行讀起來比原文更清楚、更可執行，所以沒有人會回頭對照它。
- **觸發**：2026-10-10 twmd-maintainer-daily。本班讀到的交接寫「`git prune`（issue [#1729](https://github.com/frank890417/taiwan-md/issues/1729)）」，點進去發現 #1729 是一則**已 CLOSED 的馬英九腳註事實查核**，跟 git 回收毫無關係。往回追：10-01 的原文是一個逗號清單——「`.git/gc.log` 與 `git prune` 排程（營運機）、`OBSERVER-QUEUE #69（待決）` (a)、issue #1729、routine-sync 對賬前 `git fetch` 等」。兩個並列項在某一次壓縮時被括號綁成了一件事，而那個 issue 同時也關掉了。`git prune` 這一項自己在 **51 份 memory 裡傳了 21 天**（09-19 起），每一班都讀到。
- **為什麼它傳了 21 天而沒人動手**：卡住它的不是判斷力，是**沒有席位擁有一個沒有寫入者的空檔**——營運機上 `babel-push-every --watch` 與 dispatcher 幾乎全天在寫，DNA #35 禁止在平行工作期間跑破壞性 git op。兩條規則都對，交集是空的。這跟 `maintainer-seat-cannot-obtain-a-quiet-window-so-window-dependent-gates-never-run`（09-30）與 `suppressed-warning-recurs-because-its-fix-needs-a-window-no-routine-has`（09-28）是同一件事的第三個 instance。
- **本班的處置（兩件事分開做）**：(a) 參照錯誤當場更正，不再傳 #1729；(b) 不去找那個空檔，改成**讓它自己認出空檔**——`scripts/tools/git-prune-when-quiet.sh`，窗口不乾淨原樣退場（exit 10，不是錯誤），乾淨才回收，偵測沿用既有的 `lib/check-parallel-actor.sh` 不另寫一份 pgrep 樣式。五態驗過。本班自己跑是 exit 10（三個 writer 全開），9,674 個 loose／360 MiB 還在那裡，因為現在不該動；排程掛哪條 routine 留 `/twmd-routine`。
- **一個該記下來的小事**：那支工具第一次跑正控制就用它要防的方式壞掉——`--status` 在非 CLEAN 時 exit 1，原本寫 `|| echo UNKNOWN` 當 fallback，於是 `STATUS` 變成兩行、等號比對整個失效，writer 全開而它印「窗口可用」。帶 `--apply` 就會在三個 writer 產生物件時跑 prune。**為了守一件事而造的工具，用它要防的方式失敗**，被它自己的正控制接住（REFLEXES #99 尺先驗再用 ＋ #60 silent default = silent failure）。
- **可能層級**：通用反射候選（交接壓縮的有損性）＋ 既有「沒有席位擁有的空檔」family 的第三 instance。
- **相關**：REFLEXES #15 第 13 條（handoff 傳資訊不傳急迫性）＋ #74（同 SPOF 在 N 條 routine handoff 重複 = 信號通膨）＋ `handoff-latency.py` 量的是「幾輪才被做掉」，量不到「傳下去的那行說的還是不是原來那件事」＋ `retired-item-resurrects-through-a-parallel-handoff-chain`（10-03，交接鏈的保真度問題）
- **可能機械化**：`handoff-latency.py` 已經在抽交接行裡的穩定參照（issue／OBSERVER-QUEUE #N／EXP／LESSONS slug）。候選是對抽出來的 issue／PR 參照查一次狀態，**已 CLOSED 而交接項仍是 pending 就印一行**——不自動判定誰對，只把這個組合攤開給當班看。
- **verification_count**: 1

### 2026-10-10 twmd-feedback-triage — stated-reason-for-deferring-does-not-expire-with-the-situation：交接寫明了「現在不做」的理由，而那個理由自己不會過期

- **pattern**: stated-reason-for-deferring-does-not-expire-with-the-situation
- **原則**：一條交接可以同時傳對三件事——要做什麼、放哪裡、以及**當時不做的理由**。前兩件傳得很好，第三件是個陷阱：理由寫得越具體越正當，就越像一個已經結案的判斷，於是後續每一班讀到它都接受它，沒有人問那個理由描述的處境還在不在。跟 REFLEXES #15 第 13 次（handoff 傳資訊、不傳急迫性）差一層：那條的交接只寫了動作，讀的人得自己生出急迫性；本條的交接**附了一個反對急迫性的論證**，而論證的前提是會隨時間失效的量（「八輪零回報」）。帶時效前提的 defer 理由應該寫成帶條件的形式（「若超過 N 輪仍零回報則重新評估」），讓它自己會到期。
- **觸發**：2026-09-29 07:15 本 routine 的班次量到 git archive 當母體會讓到達間隔偏大（15.94 vs 真值 12.65），停在把錯數字寫成新上限之前，並留交接給本席位：「在 `formatIntakeAge()` 旁補一支全庫間隔分佈（它本來就握著全 status 讀取權），免得下一班又從 archive 推」，附理由「本輪只寫了註記沒造工具，因為八輪零回報還不確定這個問題值不值得一支常設儀器」。席位指名正確、權限足夠（`scripts/feedback/` 本班動得了）、設計完全正確。躺 11 天、經 7 個班次原樣往下傳。2026-10-10 第十五輪（第五次手寫同一段查詢）才落地成 `formatIntakeIntervals()` ＋ `--intake-stats`，而觸發不是讀到那條交接，是重打查詢的厭煩——我先手寫、拿到數字，才回頭發現上一班早寫好設計。那句「八輪零回報還不確定」在第十五輪讀起來一字不差，仍然像成立的。→ docs/semiont/memory/2026-10-10-071730-twmd-feedback-triage.md
- **可能層級**：通用反射（候選 fold 進 REFLEXES #15 第 13 次或 #97 的子規則）
- **相關**：**REFLEXES #15 第 13 次**（handoff 傳資訊不傳急迫性——那條管「交接沒給急迫性」，本條管「交接給了一個反對急迫性的理由，而理由的前提會過期」）；**#97** 交接面完整性（那條管事實沒跨進要動手的那層，本條的事實全跨過去了，跨不過去的是「現在已經不同了」）；**#74** cross-routine handoff 信號通膨（7 班原樣往下傳的機制相同）；`handoff-latency.py` 追得到本例，因為那條交接帶了穩定參照（`formatIntakeAge()` 函式名），符合 MEMORY-PIPELINE §Handoff 穩定參照紀律；DIARY §反覆出現「里程碑 ≠ 兌現」的 `Angle-expires` 修法是同一個形狀在 ARTICLE-INBOX 的解（給登記加到期欄），本條指向 handoff 的 defer 理由也該能到期
- **verification_count**: 1

### 2026-10-09 twmd-maintainer-daily — rebase-invalidates-hashes-already-written-into-prose：收官寫完才撞上 push race，memory 與公開留言裡的 commit hash 全部指向不存在的 commit

- **pattern**: rebase-invalidates-hashes-already-written-into-prose
- **原則**：`git pull --rebase` 重寫本機 commit 的 SHA，而收官流程的順序是**先寫 memory（含 hash）再 push**。所以每一次 push race 都會讓剛寫完的那份 memory、剛 append 的 LESSONS 條目、以及已經送出去的公開留言裡的 hash **全部失效**。失效的方向最糟：它們不是消失，是指向一個不存在的 commit——**錯的 hash 看起來跟對的一樣可驗證**，而讀的人要真的去 `git show` 才會發現，通常沒有人會。
- **觸發**：2026-10-09 本班四個 commit 寫完 memory 與三條 LESSONS、並在 PR #1699 的公開留言裡附了 `Commit: a20045a67` 之後，push 前 `git fetch` 才發現另一台的 heartbeat 推了 8 個 commit（`5 8` 真分岔）。照 MAINTAINER §Step 4.3 `pull --rebase` 收掉之後五個 SHA 全變（`976e89775`→`6de1f2ebe`、`a20045a67`→`58392ee24`、`3516e543e`→`f2b11a541`、`461a9631e`→`8527af7ee`、`28e377d38`→`f959c3976`），六處散文引用與一則**已經送出去的**公開留言同時變成死參照。本班 push 後回頭掃 `grep -rn '<舊 sha>' docs/ config/` 逐處改掉、逐個 `git log -1` 驗過新 hash 真的解析得到，並用 `gh api -X PATCH` 修掉那則留言。
- **為什麼既有 SOP 沒擋住**：MAINTAINER §Step 4.3 寫了 push race 的處置（`pull --rebase` 後重 push、手動解 MEMORY／DIARY anchor 衝突），但只講**檔案內容**的衝突，沒講**已寫下的 hash 會失效**。MEMORY-PIPELINE §Stage 5 的順序是「寫 memory → 加 index row → commit → push」，hash 在 commit 之後才存在、卻在 push 之前就被寫進散文，中間剛好是 race 窗口。兩份 pipeline 各自都對，縫在它們的交界。
- **可能層級**：MEMORY-PIPELINE §Stage 5 加一步（收官 push 完成後，`grep` 本次 session 寫下的所有 hash 並逐個 `git log -1` 驗證解析得到；有 rebase 就回頭改），或更前面一步——**散文裡的 hash 一律在最後一次 push 成功之後才填**，寫作時留 `{{HASH}}` 佔位。後者治根，前者便宜。
- **候選機械化**：收官 commit 前跑一支 `verify-cited-hashes.py`：掃本次 session 新增／修改的 `docs/semiont/{memory/*,MEMORY.md,LESSONS-INBOX.md,DIARY.md}` 行內所有 7-12 位 hex 字樣，對每個跑 `git cat-file -e`，不存在就 fail-loud。判準機械、零誤判空間（hex 字樣誤命中時 `cat-file` 自己會說不是物件）。公開留言那一層沒辦法機械化，只能靠「hash 最後填」的紀律。
- **相關**：REFLEXES #93（手抄自動代換的值——這裡是手抄一個**會被改寫**的值）、#82（proxy signal：hash 的存在代理「這件事可追溯」，而死 hash 兩者都不成立）、#68（多核心 git 協調 commit/push/CI 三階段碰撞防護，本例是第四個碰撞面：已寫下的參照）、#97（交接面完整性）、MAINTAINER §Step 4.3、MEMORY-PIPELINE §Stage 5
- **verification_count**: 1

### 2026-10-09 twmd-maintainer-daily — positive-controls-only-cover-shapes-the-author-imagined：十三個測試加三個正控制全綠，而它們的 fixture 全是作者手寫的單層結構

- **pattern**: positive-controls-only-cover-shapes-the-author-imagined
- **原則**：正控制（餵已知的壞輸入、確認工具真的會叫）是對的紀律，但它的覆蓋面等於**作者當時想像得出來的輸入形狀**。合成 fixture 是作者寫的，所以它繼承作者的盲點；真實輸入的結構複雜度（巢狀、傳遞、互相參照）通常高一個量級。於是會出現一種很難懷疑的狀態：測試數量很多、正控制也跑過、工具上線第一天就讀錯真實資料。**「驗過」的強度上限是 fixture 的真實度，不是測試的條數。**
- **觸發**：`npm-audit-sweep.sh` 2026-10-08 上線，當天 13 個 pytest ＋ 三個正控制（真紅 exit 1／量不到 🟡＋strict 1／乾淨 ✅）全綠。10-09 它面對上線後第一個真紅，五條公告讀錯一條：`harvest/ui` 的 `fast-glob` 標成 `fix=minor`，於是總結印「剩下的在小版本內修得掉」並指示下一班跑 `npm audit fix --package-lock-only`——那個指令對這五條**零改動**（實測跑完 lockfile 一個字沒變，npm 自己說的是 `fix available via npm audit fix --force / Will install tailwindcss@4.3.3, which is a breaking change`）。病根是把 npm 的裸 `fixAvailable: true` 當成「在小版本內修得掉」，而 npm 把 `isSemVerMajor` 放在**真正要動的那個祖先**上，傳遞依賴只拿到裸 true：`fast-glob` 的 `via` 指向 `micromatch`，後者回 `{tailwindcss@4.3.3, isSemVerMajor: true}`。既有 fixture 全是**單層、無 `via` 欄位**的合成公告，所以「裸 true 其實卡在祖先的 major」這個形狀一次都沒被餵進去過。已修（`6de1f2ebe`）：裸 true 先沿 `via` 走一遍，找到 major 祖先就繼承判定並計入 blocked；補三個測試（繼承 major／反向無 major 祖先維持 minor／`via` 指著自己不無限繞），五條現在全印 MAJOR、誤導那行不再出現，720 passed。
- **副產物**：這同時獨立核過了 OBSERVER-QUEUE #94 的判斷——3.x 真的沒有任何版本收得掉，唯一修法仍是升 tailwindcss 4。那一格的結論沒變，變的是通往它的那支尺不再自相矛盾。
- **可能層級**：通用反射（驗證層）。候選判準：**工具上線後第一次面對真實資料時，拿真實輸出回頭補一個 fixture**，而不是等它讀錯被下一班撞到；或更強的版本——新儀器的驗收要求至少一個 fixture 是從真實資料 dump 出來的，不是手寫的。
- **相關**：REFLEXES #99（尺先驗再用／新尺的讀數在抽驗之前不可引用——這次抽驗做了，但抽的是合成樣本）、#66（門檻要用真實產出 dogfood 校準，不是憑想像設——同一條原則在 fixture 層的形狀）、#24（工具在說謊：這是第 N 種——「測試全綠的工具」）、#65（偵測器自己要對賬 ground truth）、MAINTAINER §Step 1.5c
- **verification_count**: 1

### 2026-10-09 twmd-maintainer-daily — checker-counts-presence-not-multiplicity：對賬器問「該在的在不在」，不問「同一個位置有幾個」，於是多出來的那一份是隱形的

- **pattern**: checker-counts-presence-not-multiplicity
- **原則**：存在性檢查有兩種問法，而只有一種被寫出來。「該有的有沒有」（缺漏偵測）跟「有的是不是剛好一個」（重複偵測）需要不同的計數方式，但前者讀起來就像完整的檢查，所以後者常常沒人補。結果是**重複永遠不會讓任何一道閘門變紅**——它不缺任何東西，它多一個東西，而多出來的那一個滿足所有「存在」斷言。
- **觸發**：昨天合併 PR #1801 之後，〈楊德昌〉在德文同時有 `de/People/edward-yang.md`（tboydar，09-09）與 `de/People/yang-dechang.md`（aminzai，10-07），兩個 `translatedFrom` 都指向 `People/楊德昌.md`，而且**兩個網址都回 200**——讀者可以在兩個德文網址讀到同一篇。`check-slug-consistency.py --all` 今天照印 `✅ 12376 檔全部與 en 對齊`：它問的是「該語言有沒有 en 那個 slug 的檔」，`yang-dechang` 在，所以綠；`edward-yang` 多出來，它沒有任何一條規則在看。真正叫出來的是**每日刷新的逐語言篇數對不上**（德文比其他語言多一篇），也就是說這件事是被總數的落差發現的，不是被任何逐檔檢查器發現的。全庫掃過確認是單例：十二語、13,554 組（語言 × 來源）配對裡只有這一組重複（REFLEXES #24 單例不代表集群——這次量完確認它真的是單例，但量之前不知道）。已修（`58392ee24`）：保留 en 與十二語共用的 slug、退役另一個並補 301（那條路徑從 09-09 就在線上），重複 1 → 0。
- **為什麼既有 SOP 沒擋住**：產線的待翻佇列只看 `knowledge/` 算 missing／stale，看不見開著的投稿 PR（OBSERVER-QUEUE #67 的已知缺口）；兩位投稿者用不同 slug 翻同一篇，所以檔名不撞、CI 全綠、`verify-translation` 逐檔自洽。**#67 的三個已知形狀是「產線覆蓋人」與「人要覆蓋產線」，這是第四個：兩個人各自落地，誰也沒覆蓋誰。**
- **可能層級**：通用反射（儀器設計層）。候選機械化：`check-slug-consistency.py` 加一道「每組（語言 × `translatedFrom`）必須剛好一個檔」的斷言——判準機械、零誤判空間、全庫跑一次 13,554 組只要幾秒。
- **相關**：REFLEXES #82（proxy signal：「expected slug 在」代理「這個語言的檔案集合是對的」）、#38（混維度的鏡像——這裡是一個斷言蓋不住兩種事實）、MEMORY §神經迴路「儀器只看見存在、看不見缺席」的**反向**（這次是看不見多餘）、OBSERVER-QUEUE #67、MAINTAINER §Step 1.1b step 5（分岔去重的「同語言同源雙檔留 origin 那份」已經是同一個判準，只是沒有常設閘門）
- **verification_count**: 1

### 2026-10-09 twmd-maintainer-daily — gate-demands-a-value-its-own-reference-cannot-supply：硬閘門要一個欄位，而它指去查的那份檔案裡沒有那個分類

- **pattern**: gate-demands-a-value-its-own-reference-cannot-supply
- **原則**：閘門的錯誤訊息是投稿者唯一拿得到的指示。當訊息指向一份**無法回答這個問題**的參考檔時，閘門的效果不是「擋下不合格的輸入」，是「擋下輸入並給一個走不通的指示」。投稿者照著做、查不到、放棄，而閘門這一側看起來完全正常：它確實擋了，訊息確實寫了路徑。
- **觸發**：PR #1802（idlccp1984，Politics 類投稿）被 `frontmatter-title` 硬擋，訊息是「Politics 類文章必須對應 docs/taxonomy/SUBCATEGORY.md 子分類」。實跑 `allowed_subcategories('Politics')` 回 **空陣列**——`SUBCATEGORY.md` 裡沒有 Politics 這一節（grep 零命中；該檔對照表只涵蓋 12 個主題，不含 About 與 Politics，MAINTAINER v2.15 已記過這件事但只記在 category 清單那一面）。所以投稿者照訊息去查是查不到答案的。同時 `subcategory-valid` 對空 allowlist 無法驗證，於是**任何字串都會過**：我實測填 `政治文化` 直接 `hard=0 passed=True`。閘門要一個值、指去一個沒有答案的地方、然後不檢查填進來的值。現役 18 篇 Politics 文章實際在用六種各自長出來的值（`選舉制度` 11、`政治文化` 2、`民主與政治`、`公民監督`、`原住民族政治與憲政`、`2026 選舉專題`）——建造與登記再一次不同步（REFLEXES #91）。
- **本班沒做的事與為什麼**：沒有逕行把這六個值寫進 `SUBCATEGORY.md`。一旦寫進去它們就變成正典，`subcategory-valid` 會開始**拒絕沒被我收進清單的那些**，而我無從判斷六個之中哪些該是正典、哪些只是前人隨手填的（例如 `2026 選舉專題` 像專題標籤不像子分類）。那是編輯層的分類決定，且動的是品質閘門的正典面（High-stake #3）。本班只在 PR #1802 的留言裡明說「這格查不到不是你的錯」並附上既有六個值，不讓投稿者替我們的缺口付代價。
- **可能層級**：先修訊息（零風險、可當場做）：allowlist 為空時，訊息改成「`SUBCATEGORY.md` 尚未收錄 {category}，請參考同分類既有文章的值」而不是指去一份查不到的檔。正典補不補是另一個決定。
- **相關**：REFLEXES #83（兩把尺：`frontmatter_title` 要求的欄位與 `subcategory_valid` 能驗的範圍不同調）、#85（「不知道」要有自己的符號——空 allowlist 現在偽裝成「沒問題」）、#91（建造與登記不同步：18 篇已經在用，正典沒收）、#58（偵測 ≠ remediation：擋下來了但沒有可走的修法路徑）、MAINTAINER §Step 3.4 紅旗 8 的 14 類清單更正（同一份檔案的另一面）
- **verification_count**: 1

### 2026-10-09 twmd-data-refresh-am — count-capped-sample-shrinks-when-the-filtered-out-class-grows：先抓固定 N 筆再濾掉一類，被濾掉的那類一變多，樣本涵蓋的時間就默默縮短

- **pattern**: count-capped-sample-shrinks-when-the-filtered-out-class-grows
- **原則**：「最近 N 筆」先取再過濾，樣本實際涵蓋多久取決於被濾掉的那類占多少；標籤寫的是時間窗（7d avg），樣本靠的是筆數上限，兩者在外部節奏改變時會脫鉤，而且不會叫。
- **觸發**：2026-10-09 06:07 Step 10 印「7d avg 1969s（coverage 0.8d）」，前一天是 6.1d。`extract-build-perf.mjs` 查 `status=completed` 最近 30 筆再濾 success；babel 十二語歸零那兩天推送密集，每次推送取消前一個 deploy，30 筆裡 24 筆 cancelled，剩 6 筆成功。改查 `status=success` 後 30 筆涵蓋 7.5 天（`424428839`）。coverage 欄位一直誠實印著，只是沒有門檻，0.8 天跟 6.1 天看起來一樣是綠的。
- **instances**：
- **可能層級**：通用反射（取樣層的混維度）
- **相關**：REFLEXES #38 (h)「聚合單位 ≠ 決策單位」最近，差異在這裡是取樣單位（筆數）≠ 標籤單位（天數），且由外部節奏驅動漂移；同一支工具 2026-06-10 audit #6 修過「slice 前 N 個 run 叫 30d avg」，那次把聚合改成時間窗，取樣仍是筆數上限，留下這次的縫。候選機械化：coverage_days 低於標籤窗一半時 Step 11 標 stale-sample。
- **verification_count**: 1

### 2026-10-08 twmd-maintainer-daily — every-mechanical-gate-green-while-the-ruling-lived-in-the-comment-thread：十條紅旗、ratio、對賬、passthrough 全過，而「這篇不該由你合併」寫在留言串裡

- **pattern**: every-mechanical-gate-green-while-the-ruling-lived-in-the-comment-thread
- **原則**：PR 的閘門分兩種住處。**品質證據住在檔案裡**——diff、frontmatter、ratio、腳註對賬、紅旗清單，全部可以不跟任何人說話就量完。**授權住在對話裡**——哪一篇被前一班判給哲宇、哪一條軸是紅線、哪個決定已經在等人拍板，這些只存在於 PR 留言串與 OBSERVER-QUEUE。跑完第一種會產生一種「這篇我審完了」的完整感，而那個完整感**不包含第二種**，因為第二種從頭到尾沒有出現在任何一個讀數裡。失敗的長相是全綠之後的一個合理動作：十三個 PR 排隊、CI 綠、紅旗零命中、ratio 在帶內、腳註 92/92 — 於是 merge。**沒有任何閘門會在那一刻說「等一下，這篇上面有兩則留言」。**
- **觸發**：2026-10-08 本班對 aminzai 的 #1782（de）與 #1784（ar）跑完完整 Stage 2：十條紅旗、ratio（2.73／3.10，與投稿者自報一致）、URL 對賬 20/20 與 6/6、腳註對賬、裸 CJK 逐處確認是括號原名注記、frontmatter passthrough 對照 zh 原檔確認 `featured` 不是自設——全過，然後合併。而 09-30 與 10-01 兩班早就量過同一批檔案、得到「兩版在 article-health／H2 數／裸 CJK 三把尺上完全平手」的結論，並據此判定「投稿者的等質重譯要不要取代既有機器譯文」是**策展決定不是品質判斷**，明寫在 PR 留言「PR 留著等那一格，我不會 close 它」。OBSERVER-QUEUE #67 是同一條軸的另一半，標 **🔒紅線（對外溝通／貢獻者關係原則），不適用 default-action** — 缺席模式也不代理。我把兩篇合併，等於用 default 回答了一個被兩班明確保留、且屬四紅線之一（策展門檻）的問題。已還原（`cb2e23f78`，兩檔逐檔比對 byte 相同），PR 維持 MERGED 保留投稿者署名與譜系，並在兩篇留言公開說明是我的流程錯誤。
- **為什麼既有 SOP 沒擋住**：MAINTAINER §Step 2.3.1 其實寫對了一半——「§自主權邊界 命中時必須讀 comment thread 取 observer 的 explicit ruling，PR body 的二手描述不夠」。但那句話的觸發條件是**我已經判定這篇命中邊界**。而本例的邊界命中訊號**只存在於留言串裡**：檔案層看起來就是一篇乾淨的單檔譯文更新，紅旗十條沒有一條叫「這篇是等質重譯」，ratio 與對賬反而全部替它背書。於是「要不要去讀留言」這個判斷，依賴的正是只有讀了留言才拿得到的那個資訊。§Step 2.4 重複回應檢查會讀最後一則留言，但它的觸發時機寫的是「回應 issue / PR 之前」——**回覆之前，不是動手之前**，所以它在 merge 這條路徑上不會被跑到。
- **未解 → 本班收官前掃掉了**：對剩下 8 個 open PR 逐篇抓留言串比對保留字樣（等哲宇／留著／不會 close／OBSERVER-QUEUE #／保留／reserve／紅線），七篇零留言、一篇（#1797）唯一命中的是**我自己今天寫的那則**——它提 OBSERVER-QUEUE #94 是在說「擋住你的那道紅在等一個決定」，不是在保留這個 PR 本身的處置。所以結論是：目前沒有其他 open PR 帶著看不見的保留，#1782／#1784 是孤例（也因此更容易漏）。**但這一掃同時量出候選機械化的誤判率不是零**：關鍵字法會把「指向佇列的 blocker 說明」讀成「這個 PR 被保留了」，兩者用的詞一樣。所以關鍵字只適合當**提示去讀留言**，不適合直接當`RESERVED?` 標記——真正可靠的那半是前一班寫保留時自己掛 label（已落地），關鍵字掃描是補網，不是閘門。
- **可能層級**：MAINTAINER §Step 3.0（動手前先認領）加一句**同一個動作裡順手讀留言串**——那一步本來就已經要對每個要動的 PR 打一次 `gh pr view`，把 `--json comments` 一起要回來是零額外成本；或把 §Step 2.4 的觸發從「回應之前」擴成「**回應或合併之前**」，因為 merge 跟 reply 一樣是不可逆的對外動作。
- **候選機械化**：`gh pr view N --json comments` 取最後 N 則，命中「等哲宇／留著／不會 close／OBSERVER-QUEUE #／保留／reserve／紅線」這類字樣就在 triage 表上把該 PR 標成 `RESERVED?`，讓它不能走 P0 default merge。這比靠當班記得去讀便宜：**保留紀錄是用自然語言寫的，但它用的詞很固定**。進一步的版本是讓前一班寫保留時直接 `gh pr edit N --add-label reserved-for-observer`，把授權狀態從散文升成 label——散文會被下一班漏讀，label 會出現在 `gh pr list` 的每一次輸出裡。
- **相關**：REFLEXES #82（存在／歸屬代理有效——這裡是「閘門全綠」代理「這篇可以動」）、#69（每層自評都需要外部尺：我的自評是十條紅旗，而真正的尺在別人寫的留言裡）、#97（交接面完整性：held fact ≠ delivered fact，前兩班把事實寫進了留言串，但沒有寫進任何會被 Stage 3 讀到的地方）、MAINTAINER §Step 2.3.1／§Step 2.4／§1b P0、MANIFESTO §自主權邊界 四紅線之策展門檻、§12 正直（認錯＝信任訊號）、OBSERVER-QUEUE #67／#94
- **verification_count**: 1

### 2026-10-08 twmd-babel-nightly — title-line-is-the-least-checked-and-most-read-line：譯文的標題與首行標題是讀者第一眼看到的字，也是全套閘門唯一不看語意的地方

- **pattern**: title-line-is-the-least-checked-and-most-read-line
- **原則**：閘門量的是正文的結構、數字、殘留漢字與目標語言比例；標題只有一行，語言比例被正文稀釋，數字少，結構檢查不碰它。模型不認得的暱稱就在這一行被填空，十二語裡各自長出不存在的地名，全部放行。
- **觸發**：2026-10-08 收 10-04 留下的〈澎湖縣〉補丁時順手對讀十二語標題：「菊島」在俄文成了京都（標題還是拉丁拼音）、首行成富士山，葡文 Quemulang，西文 Jikado，法文 Kikushima（另進一條腳註標題），韓文 키취섬，印地文 जुकडो，阿拉伯文「جزيرة جيو」，英文首行夾著漢字，日文把「選的不是清貧」反成「不是脫貧」。正文的「菊島」大多譯對，錯集中在 title／tags／H1 三處（`5d2daca89` 修）。
- **instances**：（首例）；2026-10-08 semiont-heartbeat（中文母稿層，機制不同、曝光與檢查的不對稱相同）：〈台東縣〉標題「一個關了三十六年政治犯，一個存了四十二年核廢料」五月出生後掛了近五個月、十二語照譯，兩個數字都是 Stage 2 收斂核心矛盾時算出來的：前者把 1951 與 1987 兩個端點相減，中間 1965–1972 政治犯在泰源；後者 1982 年起算，文章出生時已是 44 年。研究檔選這句的理由寫著「讀者可以驗證」。正文的原子審計與巡邏都看正文，標題這一行是寫作最早定下、之後最少人回頭驗的地方（`648ec5141`，規則寫進 FACTCHECK §Drift Modes 第 6 條 `64a0c2804`）
- **可能層級**：操作規則（babel 驗收）＋候選儀器
- **相關**：MEMORY §神經迴路「人名幻覺第二型是填空不是混淆」（同一個機制換到地名暱稱）、REFLEXES #69 (g)、#87（曝光量越大的層保護越少）
- **候選機械化**：title 與首行 H1 跟 zh 的 title 做專名對照：zh 標題裡的專名（地名、暱稱）在譯文標題要嘛音譯、要嘛出現在該語言既有詞表；兩者都不是就 WARN。最便宜的第一步是把十二語的 title＋H1 抽成一張表給人眼一次讀完，一篇只要十秒。
- **verification_count**: 2

### 2026-10-02 twmd-maintainer-am — flywheel-path-layer-rests-on-one-undocumented-root-owned-symlink：十二條 routine 殼的寫死路徑能解析，只因為有一條沒人記載、沒人檢查的 root 符號連結

- **pattern**: flywheel-path-layer-rests-on-one-undocumented-root-owned-symlink
- **原則**：一個依賴能不能用，跟它有沒有被正確接線，是兩件事。路徑寫死之後只要「跑起來是對的」，就沒有任何東西會問它為什麼對。於是真正承重的那個元件可以完全不在任何文件、任何檢查器、任何交接裡——它不是被決定的，是被繼承的。這種依賴消失的時候不會逐步退化，會一次全倒，而且倒在「為什麼昨天還好」這個最難查的問題上。
- **觸發**：交接鏈連七輪傳遞一條「spore-harvest 殼的 `/Users/cheyuwu/` 寫死路徑改相對路徑」，席位固定 `/twmd-routine`，七輪沒人動手。本班因為自己的 routine 殼也寫著那個路徑而去查，量到的規模跟交接寫的不一樣：**18 條 cron 殼裡有 12 條寫死 `/Users/cheyuwu/`，每一條都至少有一處在可執行位置**（不只是 prose pointer），`docs/semiont/ROUTINE.md`（routine SSOT 自己）與兩個 repo 內 skill 也寫著它。
- **為什麼七輪都讀成「順手整理一下」**：因為**它是對的**。`/Users/cheyuwu` 是一條 root 所有、2026-07-24 遷機當天建立的符號連結，指向 `/Users/musebase`；inode 比對確認兩邊是同一個檔。所以 12 條殼的路徑全部解析成功，沒有一次失敗、沒有一行錯誤訊息，於是它讀起來像排版問題而不是結構問題。**沒有壞掉是它一直沒被處理的原因，不是它不需要處理的理由。**
- **真正的風險面**：`grep -rn` 確認那條符號連結在 `.taiwanmd/MACHINE.local.md`、`ROUTINE.md`、任何 checker 裡都**沒有被記載成依賴**，也沒有任何東西在驗它還在不在。它消失的那一刻（OS 升級、換機、磁碟搬遷、使用者改名），12 條 routine 同時斷，而其中一條斷在 `twmd-maintainer-daily` 殼裡那句 `bash /Users/cheyuwu/.../consciousness-snapshot.sh`——**那道指令存在的唯一目的，就是禁止當班用記憶裡的舊器官分數填 BECOME ACK**。它靜默失敗時，最可能的後果正是它被設計來防的那件事。
- **跟 2026-07-24 migration-mouhouse 那條的關係**：那條記的是「headless 機器遷移要選真的那層的尺、憑證一律檔案層」。這條是同一次遷移留下的第三件事：**遷移當天為了讓舊路徑繼續動而建的相容層，自己沒有進入任何清單**。遷移檢查表現在有 build 煙霧測試與憑證落檔兩項，缺第三項：相容層要嘛記載成依賴並有檢查，要嘛當場消除。
- **未解**：不知道其他機器（指揮部、GPU 軍團節點）上有沒有同一條符號連結。如果沒有，那些機器上這 12 條殼是靠什麼解析的，或者它們根本沒在跑這些 routine，本班沒有量。
- **可能層級**：操作規則（遷移檢查表補第三項）＋ REFLEXES #82（「跑得起來」是效果的替身，不是接線正確的證據）的新載體；REFLEXES #18 家族（任何由 supervisor 啟動的入口，路徑明寫進檔案不靠環境）在**使用者家目錄**這一層的延伸。
- **候選機械化**：(a) `routine-sync` 的三層對賬加一條「殼裡出現的絕對路徑，其 realpath 是否等於本機 repo 根」——這支 routine 已經每天在對賬三層，加這一問幾乎零成本；(b) 12 條殼改成相對路徑或讀環境變數，一次消除對符號連結的依賴（**本班未執行：跨 12 個 cron 設定檔，席位是 `/twmd-routine`，且 ROUTINE.md §排程表 是 SSOT**）。
- **相關**：REFLEXES #82、#18、#15（反覆浮現要儀器化——這條以錯誤的規模被傳了七輪）、#97（交接面完整性：手上有事實不等於送進要動手的那一層——這次送過去的事實本身是小一號的）
- **verification_count**: 1

### 2026-10-02 twmd-maintainer-am — verified-the-fact-exists-on-site-not-that-it-exists-in-the-article-we-linked：查證「站上寫了」之後，沒有查證「寫在我指過去的那一篇」

- **pattern**: verified-the-fact-exists-on-site-not-that-it-exists-in-the-article-we-linked
- **原則**：回覆讀者「你說的站上其實寫了」是一個**兩段**的主張：那件事存在於庫中，且存在於我要帶你去的那一篇。跨源查證只驗了第一段。第二段看起來不需要驗，因為指路的人心裡那篇文章的印象就是「關於這個主題的那篇」——而主題相鄰不等於內容在裡面。失敗的形狀特別安靜：連結有效、目標文章真實存在、主題明顯相關，死連結檢查與格式閘門全部放行，**只有真的順著走一次的人會發現終點沒有答案**。
- **觸發**：2026-09-05 讀者從〈生態多樣性〉回報「遊蕩犬帶的犬小病毒是哺乳類被路殺的主因之一」。09-06 那班跨源查證成立（屏科大陳貞志：感染個體路殺風險上升 25 倍），回覆「你說的內容站上其實寫了，而且引的是你附的同一個窩窩專題」，並把〈生態多樣性〉補一句連去〈台灣石虎保育〉。本班（26 天後）順著那條路走一次：`grep '犬小病毒' knowledge/Nature/台灣石虎保育.md` **零命中**——那篇寫的是咬殺，病毒、陳貞志、25 倍全在第三篇〈台灣流浪動物文化〉。而且連結是單向的：流浪動物文化連得到石虎保育，反過來沒有，〈生態多樣性〉也只連石虎保育。**讀者被導去一篇不含他回報內容的文章，他自己報的那件事還在下一跳。**
- **為什麼 26 天沒人發現**：issue 停在 `open` 但看起來處理過了（有詳盡的查證回覆、有 commit），所以後續每一班掃過去都把它讀成「已回覆待關」。沒有任何閘門在問「那個連結的終點有沒有包含這則 issue 講的東西」。
- **未解**：不知道這是單例還是家族。站上有多少「補一條交叉連結當作回覆讀者」的 case，其終點其實不含被回報的內容，沒有量過。
- **可能層級**：操作規則（回覆「站上寫了」前，對自己要指的那篇 grep 一次關鍵詞）＋ REFLEXES #75（Read ≠ verify）在**指路**這個動作上的變體：指路也是一種主張，需要被驗。
- **候選機械化**：對 `from-feedback` issue 的回覆，若內容包含內部連結，要求回覆者在落檔時記下「關鍵詞 → 命中檔案」那一行；之後可機械重驗（讀者回報的關鍵詞是否真的出現在被連結的檔案裡）。
- **相關**：REFLEXES #75（Read ≠ verify）、#69（每層自評都需要外部尺——這裡的外部尺就是真的順著連結走一次）、§神經迴路「單點問題常是全站症狀」、MANIFESTO §12（受眾端飛輪：讀者的回報值得被帶到它真的被回答的地方）
- **verification_count**: 1

### 2026-10-02 twmd-spore-harvest-am — threads-linkifier-swallows-cjk-before-url：回覆裡網址前面緊貼中文，Threads 會把整段中文吃進連結

- **pattern**: threads-linkifier-swallows-cjk-before-url
- **原則**：Threads 編輯器（Lexical）的連結偵測以空白為邊界往前找起點。回覆寫「⋯是 5 點半起床，⋯改過：taiwan.md/people/…」時，它從「5 」後的空白開始，把「點半起床⋯改過：taiwan.md/people/…」整段包成一個 `http://點半起床…` 的連結。URL encode 鐵律只管網址本身，管不到網址前面的中文被吃進去。同輪另一個坑：`execCommand('insertText')` 字串裡的 `\n` 會被吃掉，🧬 黏在網址尾巴。
- **觸發**：2026-10-02 06:44 回覆 @eddie_pablo（#29），發佈前讀 `innerHTML` 才看到 `<a href="http://點半起床…">`；畫面上只是一大段藍字，容易當成選取反白。改成「五點半」並讓網址獨立一行（`shift+Enter` 鍵入換行）後連結只包住網址。→ memory/2026-10-02-064118-twmd-spore-harvest-am.md
- **instances**：
- **候選機械化**：SPORE-HARVEST-PIPELINE §Chrome MCP technical pattern 在 Step 7 與 Step 8 之間加一步發佈前檢查：讀編輯器 `innerHTML`，每個 `<a href>` 都要以 `http://taiwan.md/` 或預期網域開頭，否則不發；換行一律用 `shift+Enter` 鍵入，不放進 insertText 字串。reply 模板把網址放在單獨一行。
- **可能層級**：操作規則（SPORE-HARVEST／SPORE-PUBLISH 的 Chrome MCP 發文段）
- **相關**：SPORE-HARVEST-PIPELINE §URL Encoding 鐵律（同一層的另一半：那條防網址斷在中文，這條防中文黏進網址）、Pitfall 5 pre-ship verify（比對文字相等，但文字全對時連結範圍仍可能錯）
- **verification_count**: 1

### 2026-10-02 semiont-heartbeat — patrol-sampling-ignores-featured-exposure：巡邏抽樣把譯本數當放大係數，卻沒把 featured 算進去，而 featured 未審初稿是曝光最高的那一層

- **pattern**: patrol-sampling-ignores-featured-exposure
- **原則**：月度巡邏的抽樣母體用「出生最早 × 譯本最多」排序，理由是譯本數放大錯誤的曝光。`featured: true` 是同一種放大係數（站上精選位、分類頁前排），但抽樣指令完全不看它。三月初稿幾乎全是 12 語譯本，譯本數在這一層全部打平，真正分得開曝光的是 featured，排序卻落到路徑字串的順序。
- **觸發**：2026-10-02 02:43 semiont-heartbeat 巡邏第三十三到三十五篇，三篇都是 03-18、12 語，其中兩篇 featured（〈社會運動與公民參與〉26%、〈台灣5G網路建設與數位轉型〉56%，後者是本輪錯誤率最高的一篇，十幾個精確到個位百分比的「成果」統計全網查無）。量母體：558 篇未審未走產線，featured 65 篇；04-01 前出生 174 篇裡 featured 42 篇。更早的巡邏也一再撞到 featured 初稿（ARTICLE-INBOX〈城市特色與區域文化〉「featured 的城市總覽」、〈台灣海洋保育與挑戰〉「featured 的海洋保育文」）。→ memory/2026-10-02-024346-semiont-heartbeat.md
- **instances**：
- **候選機械化**：FACTCHECK §月度巡邏抽樣指令的排序鍵從 `(date, -譯本數, 檔名)` 改成 `(date, -譯本數, -featured, 檔名)`；改之前先用真實輸出看前十名換成誰（REFLEXES #66）。`attribution-risk-audit.py` 已把 featured 當 +12 分的放大項，兩支工具對「曝光」的定義應對齊（#83 兩把尺）。
- **可能層級**：操作規則（FACTCHECK-PIPELINE §月度巡邏抽樣母體）
- **相關**：MEMORY §神經迴路「巴別塔會把三月未審初稿裡的幻覺放大到十二語」（同一個放大論證，本條補上譯本數之外的第二個係數）；10-01 `homepage-citation-passes-format-and-reachability-gates` 也提了抽樣第二排序鍵，兩條該一起決定
- **verification_count**: 1

### 2026-10-01 twmd-babel-nightly — never-starve-hands-the-task-to-the-worst-worker：「不讓語言餓死」的保底，會把唯一一篇交給最不可能做好的那台

- **pattern**: never-starve-hands-the-task-to-the-worst-worker
- **原則**：弱適配切軌的 starvation guard 在「所有一般 worker 都不擅長某語言」時撤回 skip，寧可低通過率也不要零產出。但佇列只剩一篇時，搶任務是競速，最快回來 claim 的本機 worker 每輪都贏，而它正是 0% 的那台；付費層在合格名單裡卻一次都沒輪到。保底設計假設「有人做」總比「沒人做」好，沒考慮「有人做」會擋住更可能做好的人。
- **觸發**：ru〈309本里長帳簿〉310 次嘗試中 285 次是 macm4max1（gemma4:e4b，ru 近兩日 0/292），Haiku 0 次，估計燒掉約 13 小時本機算力。修：被撤回 skip 的語言，P0 缺檔先讓 Tier 6/7，付費層跨 run 失敗滿 3 次或額度用完再還回（`80a9901c7`、`38a971dea`）。修完 Haiku 當班就接到，但同樣過不了幣別閘（見 `gate-rejects-what-the-prompt-never-taught`），這篇 ru 仍缺。→ memory/2026-10-01-010545-twmd-babel-nightly
- **instances**：
  - 2026-10-01 twmd-babel-nightly — ru 309 → `80a9901c7`
- **可能層級**：特有教訓（babel dispatcher 排程）
- **相關**：REFLEXES #38 (f)（存活≠生產：這條 worker 一直活著、一直在做，只是做不出來）、SQUEEZE §義務鐵律第 4 條（cascade exhausted 要 escalate，不是讓最弱的一層無限重試）
- **verification_count**: 1

### 2026-09-30 twmd-maintainer-am — ascii-fallback-guard-only-catches-the-empty-case-not-the-meaningless-one：守門防的是「刪成空的」，沒防「刪成一段沒有意義但非空的」

- **pattern**: ascii-fallback-guard-only-catches-the-empty-case-not-the-meaningless-one
- **原則**：一個從輸入「刪掉不合格字元」的退路，它的失敗有兩種長相——刪成空的，跟刪成一段短到沒有意義但形式上合法的殘餘。守門通常只認第一種，因為第一種有明確的哨兵值（空字串）。第二種沒有哨兵，它長得跟正常輸出一模一樣，所以會一路通到底。**檢查「結果是不是空的」不等於檢查「結果是不是有意義的」。**
- **觸發**：2026-09-30 維護班 merge 了投稿文章 `knowledge/Politics/309本里長帳簿.md`，二十分鐘內 babel 產出七個語言的譯文，全部叫 `309.md`。slug 推導的順序是「`_translations.json` 反推 → `knowledge/_slug-map.json` 人工表 → ASCII 退路」，而 2026-07-27 已為此立過守門：ASCII 退路把非 ASCII 刪光得到空字串時落成 `TBD-NEEDS-SLUG`，dispatcher 直接跳過，不讓佔位符傳到其他語言（當時 7 篇卡在這狀態）。但 `309本里長帳簿` 刪掉非 ASCII 之後剩的是 `309`——非空、形式合法、看起來就像一個 slug，於是守門不響。**數字或英文字母開頭的中文檔名正好長在這個縫上**：同分類的其他 17 篇 Politics 中文檔名都是純中文，刪光之後是空的，所以都被守門接住了，只有這一篇不是。已補人工表那一格（`ba49c5469`，`village-chief-campaign-ledgers`），趕在 `309` 進 `_translations.json` 之前——一旦進去，它會被反推成既有 slug 並永遠優先。
- **instances**：
  - 2026-09-30 twmd-maintainer-am — `309本里長帳簿` → 七語 `309.md`，守門未響 → `ba49c5469`
  - 2026-10-01 twmd-babel-nightly — 人工表補上後十語仍落成 `309.md`（在補表前就排進佇列；dispatcher 推 slug 以既有譯文檔名優先、人工表墊底，309 一進 `_translations.json` 就永遠贏），並找到第二例：`Society/2026年分科爭議.md` 刪剩 `2026`，十二語 08-09 起以 `/society/2026` 上線七週。已機械化：`prepare-batch` 退路改成「有任何字被刪掉就不算 slug」，`babel-preflight` 的 slug 登記檢查同步（`28ac08c38`）；309 十檔未推送直接改名、2026 十二檔改名加 301（`94070476c`）。門檻沒用長度或純數字：直接問「殘餘是否等於原檔名」，正控制 309／2026／AI在台灣會叫、taiwan-food 不叫 → memory/2026-10-01-010545-twmd-babel-nightly
- **可能層級**：操作規則＋儀器候選（收緊既有守門，非新建）
- **候選機械化**：ASCII 退路的結果除了「非空」還要過一個有意義性門檻——純數字、長度 < 3、或不含任何字母，一律當成需要人工 slug（落 `TBD-NEEDS-SLUG` 走既有跳過路徑）。門檻要拿全庫現有 slug 校準過再定，不憑想像（REFLEXES #66）。同一支可順便對 `_slug-map.json` 做覆蓋率檢查：有幾篇中文檔名文章目前零譯文且不在人工表裡。
- **相關**：REFLEXES #85（「不知道」需要自己的符號——本例的 `TBD-NEEDS-SLUG` 正是那個符號，問題是它沒被觸發）、#38（一個值蓋住兩種真相：`309` 同時是「合法 slug」與「推導失敗的殘餘」）、#82（非空代理有意義）；OBSERVER-QUEUE #90（譯文網址跟 zh 不一致的存量）是同族的下游
- **未解**：~~本班未清理那七個已落地的 `309.md`~~ retired by 2026-10-01-010545-twmd-babel-nightly（十檔改名 `28ac08c38`）
- **verification_count**: 2

### 2026-09-30 twmd-maintainer-am — maintainer-seat-cannot-obtain-a-quiet-window-so-window-dependent-gates-never-run：修法需要一個沒有寫入者的空檔，而這個席位永遠跟產線同時在跑

- **pattern**: maintainer-seat-cannot-obtain-a-quiet-window-so-window-dependent-gates-never-run
- **原則**：有一類維護動作的前置條件不是「有沒有人想做」，是「此刻有沒有別的進程在寫」。維護班每天固定時間醒來，而 babel dispatcher 是常駐的——兩者在時間軸上幾乎總是重疊。於是這類項目在交接層看起來跟「還沒有人動手」一模一樣，再傳一百輪也不會被做掉，因為讀到它的席位結構上就取不到那個空檔。**這不是自律問題，是排程拓樸問題。**
- **觸發**：2026-09-30 本班要跑品質閘門的斷鏈 audit，`verify_internal_links.py` 正確 fail-loud 回 `STALE — dist/ 已經 72.3 小時沒更新（上限 24h）。這不是通過`。要拿到真讀數就得 `npm run build`，而 `prebuild:status` 會跑 `status.py` 與 `sync-translations-json.py`——寫的正是 babel 此刻在寫的 `knowledge/_translation-status.json`（REFLEXES #40 共用檔寫入 race）。本班同時確認 babel 有三個 worker 在翻 ko/en、`babel-push-every.py --watch` 在 commit。所以本班**明確 skip 這道閘門並寫明理由**，沒有把 09-27 那天的 `gated ratio 0.16%` 抄進交接當「已驗過」。
- **這條的第二例**：2026-09-28 同一席位對 `.git/gc.log` 的 unreachable loose objects 得到同一個結論——真正的修法 `git prune` 在別的 process 正在寫物件時不安全，所以「不是任何一班忘了做，是 maintainer-am 這個席位在結構上做不到」。兩件事載體不同（一個是 git 維護、一個是品質閘門），形狀一樣。
- **instances**：
  - 2026-09-28 twmd-maintainer-am — `.git/gc.log` prune 需要無寫入者的窗
  - 2026-09-30 twmd-maintainer-am — 斷鏈 audit 需要 fresh dist，而 build 會撞 babel 的共用檔
- **可能層級**：通用反射候選（vc=2）。修法方向是**排程**而非自律：(a) 把這類需要靜默窗的動作掛在 babel 收工那一刻（dispatcher 自己知道何時佇列空），(b) 或給它們一條獨立 routine，前置條件寫明「`check-parallel-actor` 回 IDLE 才跑，否則不是 skip 而是重排」，(c) 而不是繼續由每天固定時間醒來的席位嘗試。
- **⚠️ 2026-10-01 本條前提被部分推翻（斷鏈 audit 那一半）**：這條把「取不到空檔」寫成席位的結構屬性，而斷鏈 audit 其實有一條不需要空檔的路——**競用來自 `prebuild` 那串步驟，不是來自 `astro build`**。`npm run build` 會觸發 npm 的 `prebuild` 生命週期（內含 `prebuild:status` → `status.py` + `sync-translations-json.py`，寫的正是 babel 在寫的 `knowledge/_translation-status.json`），但 `npm run sync:build`（= `sync.sh && astro build`）**不掛任何 pre/post hook**，而 `sync.sh` 只寫 `src/content/{lang}`（gitignored 的投影層）、`dist/` 也是 gitignored。10-01 本班在 babel dispatcher 常駐、`babel-push-every --watch` 在跑的情況下照跑，拿到真讀數，兩邊零碰撞。**所以那兩個 instance 的性質不同**：`.git/gc.log`／`git prune` 那一半仍然成立（物件寫入期間 prune 本質不安全），斷鏈 audit 那一半不是拓樸問題，是**沒有人問過這條路是不是只有一種走法**。distill 時應該把這條拆成兩條，不要讓成立的那一半替不成立的那一半背書。
- **這一半的真正所屬**：LESSONS `declared-unmeasurable-without-inventorying-the-tools`（2026-09-03，「宣告量不到之前先盤點這台機器上還有沒有別的尺」）——本例是它在**指令路徑**這一層的變體：不是盤點工具，是盤點同一個工具的不同入口。已在那條 bump vc=2。
- **相關**：REFLEXES #97（交接面完整性——本例是「送對了人，那個人結構上做不到」）、#40（共用檔寫入 race）、#35（跨 session work 期間禁 destructive ops）、#70（routine fragility surface 分類）；LESSONS `suppressed-warning-recurs-because-its-fix-needs-a-window-no-routine-has`（09-28，本條的第一例，可一起 distill）
- **verification_count**: 2
- **distill_ready**: true

### 2026-09-30 twmd-maintainer-am — ci-health-ruler-gave-two-different-ages-for-the-same-run-and-both-printed-green：同一支尺兩分鐘內對同一次執行報 22 天與 1 小時，而兩個讀數都印綠燈

- **pattern**: ci-health-ruler-gave-two-different-ages-for-the-same-run-and-both-printed-green
- **原則**：一支只印「狀態＋年齡」的健康尺，讀數錯了不會有任何跡象——因為它對的時候跟錯的時候印的是同一種格式、同一個顏色。年齡欄是唯一能揭露「我取到的是哪一次執行」的線索，而它沒有附上那次執行的識別碼，所以讀的人無法回頭核對。
- **觸發**：2026-09-30 本班 Stage 1.5 第一次跑 `ci-main-health.sh`，`Deploy to GitHub Pages` 報 `GREEN 22.0d`——而 babel 每小時 commit、deploy 跟著跑，22 天顯然不對。手動重跑同一條 `gh api` 查詢拿到的是 `2026-09-29T23:24:25Z`（約 1 小時前），逐步重算年齡也是 `1h`。數分鐘後再跑兩次工具，兩次都印 `GREEN 1h`。**同一支指令、同一次目標執行、兩分鐘內兩個相差 22 天的讀數，而兩次都是綠燈**，所以如果第一次的讀數沒有剛好違反常識（22 天對一個每小時部署的站），它會被直接寫進交接。最可能的成因是 `actions/runs` endpoint 的最終一致性偶爾回舊頁，`sort_by(.created_at)|last` 於是選到舊執行；未能穩定重現，所以成因仍是未知。
- **2026-10-02 twmd-maintainer-am 定錨成因並修掉（vc=2）**：本班 Stage 1.5 第一次跑，`Deploy to GitHub Pages` 報 `GREEN 24.0d` 指向 `2026-09-08T01:13:47Z`——而 deploy 前一晚 `2026-10-01T23:15:27Z` 才剛成功。**成因確認是帶 `?branch=` 的那個取數口會間歇回舊頁**：同一支 workflow、同一時刻，不帶 branch 問回 10-01 那筆，帶 `?branch=main` 問回 09-08 那筆，兩邊都自稱最新。09-30 那條「最可能是最終一致性回舊頁」的推測成立，而且是**索引層的事，不是 `sort_by|last` 選錯**——舊頁裡根本沒有新那筆。能定錨的直接原因是 10-01 那班補上的 `↳ run / created / sha` 回顯：有了識別碼才看得出兩次讀的是不同的執行。
- **為什麼不能靠 total_count 自驗**（本班試過並否決）：抓到的舊頁有一次回 `total_count: 0` 卻同時給 50 筆 row（自相矛盾，看起來是個好偵測器），但另一次回 `total_count: 2500` 配一樣的舊資料——**count 欄自己也跟著舊**。同一份回應裡沒有任何欄位可以揭穿它，所以自驗這條路是死的，必須有第二個取數口。
- **已落地修法**：`ci-main-health.sh` 改成兩口取聯集——帶 branch 那口（深度 50，冷門 workflow 才撈得到 main 那筆）＋不帶 branch 那口（客戶端自濾 `head_branch`），`unique_by(.id) | max_by(.created_at)`。聯集的性質是只要有一邊新就不會舊。兩口不一致時印一行 ⚠️ 並計數，**救回讀數跟留下痕跡同時做**（間歇故障被默默補好就再也量不到它還在不在）。驗法：五個合成正控制（舊配新取到新／只有 branch 口有資料不誤判／兩邊皆空仍走 NEVER-ON-MAIN／**新的紅不被舊的綠蓋掉**／同筆不重複）＋真跑，deploy 從 24.0d 改讀 1h、`Routine stall alert` 也撈到原本窗外那筆。commit `f3d3c7f10`。
- **殘留的未知**：舊頁今天只在本班第一次呼叫時出現，隨後 20 次重探全是新的，所以**盛行率未知、不可隨需重現**。⚠️ 計數器本班尚未在真實執行裡觸發過一次（合成控制過了），所以「它會在下次發生時叫」這件事還沒有被現場證明。
- **可能層級**：操作規則（低成本止血）＋ REFLEXES #85（「不知道」要有自己的符號）的新載體。本班新增一條可升的：**當一個取數口可能回舊頁時，同一份回應裡的任何欄位都不能當偵測器**——偵測必須來自第二個獨立取數口（#69 外部尺在 API 層的形狀）。
- **候選機械化**：(a) ~~每一列都印它取到的那次執行的 URL 或 sha，不只 RED 那列印~~ → **已落地 2026-10-01 twmd-maintainer-am**：`ci-main-health.sh` 每一列現在都跟一行 `↳ run <id>  created <ISO>  sha <9>`，印的是原始 `created_at` 與 run id（年齡是推導值，原始資料才驗得動）；RED 仍額外印 URL 與 conclusion。成因（API 回舊頁）仍未重現，所以這是「可回頭核對」那一半，不是根治；(b) 對宣稱 `push` 會在 main 跑、且 repo 近 24hr 有 push 的 workflow，年齡超過某個倍數就自己標 ⚠️ 而不是照印綠燈（門檻要用真實產出校準，per REFLEXES #66）。
- **相關**：REFLEXES #99（尺先驗再用——這支尺 09-27 首跑抽驗抓到自己兩個假陽性，本條是第三個，且是唯一一個不穩定而非系統性的）、#24（工具在說謊）、#85、#82、#69（外部尺：本條的修法就是給這支尺配第二個取數口）
- **verification_count**: 2

### 2026-09-30 twmd-feedback-triage — intake-gates-ask-if-publishable-never-if-familiar：轉錄班的閘門全在問「這段文字能不能公開」，沒有一道在問「它跟已知的事有什麼關係」

- **pattern**: intake-gates-ask-if-publishable-never-if-familiar
- **原則**：入口型 routine（讀者回報轉錄、投稿收件、外部訊號 intake）的閘門天生長在「這段不可信文字能不能放出去」這一軸上——PII、verbatim、fence、injection、機器身份，全部問的是安全性。沒有任何一道在問「這段文字跟我已經知道的事有什麼關係」。於是同一筆輸入可以只是「一則建議」，也可以是「一個已登記待決事項的第二次外部驗證」，兩者在報表上逐字相同，差別只在當班有沒有自己想到去查一次上游。**辨識沒有閘門，只有記性。**
- **觸發**：2026-09-30 07:00 這條 routine 九輪零回報後收到第一筆真回報（讀者程乙路指用語庫 `/terminology/內核/` 該查《簡編本》、且台灣少用「核心」）。五道 HARD gate 全過、兩道對賬全綠，按流程這輪已完成：一則 `idea` 轉成 [issue #1786](https://github.com/frank890417/taiwan-md/issues/1786)，交給 08:30。會停下來純粹因為「用語庫」三個字碰到兩週前讀過的東西；查 `#1733` 花兩個指令，才看出這是 [`OBSERVER-QUEUE #76`](OBSERVER-QUEUE.md)（2,003 條走模板最寬斷言／1,635 條匯入預設值，🔒紅線待決）的第二例，而且讀者挑戰的正好是該條選項 B 的篩法前提（用哪一部辭典當篩子）。#76 那一格八天前自己寫著「下一個讀者從站外踩到的機率跟 #1733 一樣高」。證據 pointer：`memory/2026-09-30-071330-twmd-feedback-triage.md`。
- **instances**：
  - 2026-09-30 twmd-feedback-triage 第 1 次——第二例靠當班記性認出，不靠任何流程步驟 → `memory/2026-09-30-071330-twmd-feedback-triage.md`
- **可能層級**：操作規則（FEEDBACK-TRIAGE-PIPELINE 缺一個 stage）＋通用反射候選（任何 intake 層 routine）
- **候選機械化**：`triage.mjs` 在 file 之後多印一行「這筆碰到的頁面／關鍵詞在既有 open issue、`OBSERVER-QUEUE` §待決、`LESSONS-INBOX` §未消化裡有幾筆命中」，命中就把標題列出來。跟 `--show`（8/31）與 `fetched 0` 補印最近一筆（9/10）同一種修法：**必經的動作要有入口，不靠當班自覺**。純讀取面，不碰判準、不對外開口，不需人類 gate。
- **相關**：REFLEXES [#73](REFLEXES.md)（查證反射 < 建造反射）——本條是它在 **intake 層**的形狀，差異在 #73 講的是「動手建造前先掃一眼既有資源」，本條講的是「動手轉錄前先問這筆輸入是不是舊識」，被查的對象從「我有什麼工具」換成「我有什麼未決的事」，而且轉錄班的閘門集合完整、只是整組偏在安全軸上，不是忘了查。另對照 [MAINTAINER-PIPELINE §1c](../pipelines/MAINTAINER-PIPELINE.md)「追上游（多則症狀 → 一個根因）」：維護班有這個 canonical 動作，轉錄班沒有，而**先看到讀者原話的是轉錄班**。
- **verification_count**: 1

- **pattern**: hourly-loop-outlives-its-finding-rate
- **原則**：渦流的整點節奏在缺口大於 0 時服務產線（每小時收件、驗收、放下一波）；缺口歸零之後，迴圈的價值換成偵測內容層的新病族，而偵測會自然衰減。SOP 給了「本輪無發現」這個出口，沒給「連續 N 輪無發現」的出口，於是節奏照產線的需要一直跑，直到觀察者喊收官。
- **觸發**：2026-09-27 16:22 缺口在 origin 歸零後，第十五到四十一輪又找到十來族（孤兒、殘留暫存、標籤擠成一串、語言不符、名人頂替等）；09-28 19:28 第四十二輪到 09-29 07:28 第五十二輪，連續十一輪讀數不變、本輪無新發現，每輪仍跑三重巡檢、pulse、快照 commit 與面板，期間撞到一次用量上限。
- **instances**：
  - 2026-09-29 babel-vortex 第四十二至五十二輪 → memory/2026-09-26-100333-babel-vortex.md
- **修補候選**：BABEL-VORTEX-LOOP §每輪進化加一條：缺口為 0 且連續三輪本輪無發現時，渦流在回覆與面板上提議降頻（例如每四小時，或把巡檢交給 babel-nightly），由觀察者決定；cron 是觀察者設的，渦流不自行刪除。
- **可能層級**：操作規則（BABEL-VORTEX-LOOP）；其他 /loop 型 session 也出現時升通用反射
- **相關**：REFLEXES #78（平台期讀數不動是批次形狀，不是異常）——那條說平台期的讀數正常，本條說平台期的節奏該換；#60（自動化的預設狀態要顯式驗證）
- **verification_count**: 1

### 2026-09-29 twmd-feedback-triage — requery-with-a-new-shape-can-swap-the-population-not-just-the-window：換取數形狀重驗極值時，換掉的可能是母體而不是窗大小

- **pattern**: requery-with-a-new-shape-can-swap-the-population-not-just-the-window
- **原則**：REFLEXES #24 形式 4 極值變體開的處方是「重驗要換取數形狀」。換形狀確實會躲開窗口截斷，但新形狀常常連**母體**一起換掉，而母體變動不會出聲。窗口偏差的方向固定偏小（讀起來保守），母體偏差的方向由「少了哪一群」決定，可能偏大、看起來像是終於找到了被前一次漏掉的極值——**跟處方生效的樣子逐字相同**。問「歷史上最 X」除了寫明窗大小，還要寫明母體的謂詞（在算誰的最 X）。
- **觸發**：2026-09-29 07:00 twmd-feedback-triage 第八輪零回報。要把「目前 9.05 天未收口間隔算不算異常」對回歷史，照 #24 形式 4 的處方換取數形狀——從 Supabase REST 查詢換成掃 `docs/feedback/archive/*/*.md` 的 87 份主權層紀錄（本地、確定性、不依賴外部服務，看起來是更好的尺）。archive 算出歷史最長間隔 **15.94 天**（2026-07-04 → 07-20），比 09-15 全庫校正出來的 12.65 天更大，讀起來像又一次「窗外還有更大的」。改查全庫所有 status 才看清：全庫 **90 筆 = 87 filed + 3 rejected**，其中一筆 rejected 落在 2026-07-11，把那個窗切成 7.04 + 8.90 天；全 status 的真實最長間隔就是 **12.65 天**，09-15 那個數字一直是對的。差別是 archive 只收 `filed`（Stage 4 的 reject 分支不寫檔，canonical 如此設計），所以 **archive 量得出「勘誤之間的間隔」，量不出「讀者到達之間的間隔」**——spam 也是一次到達，只是沒在 git 留下痕跡。方向固定偏大，長相是「讀者比實際更安靜」。差一步就把 15.94 當成新的歷史上限寫進 memory，蓋掉 REFLEXES #24 那行正確的 12.65。
- **instances**：
  - 2026-09-29 twmd-feedback-triage 第八輪零回報，archive(filed-only) 15.94 天 vs 全庫(all-status) 12.65 天 → memory/2026-09-29-071500-twmd-feedback-triage.md
  - 2026-10-11 twmd-maintainer-daily **時間軸變體：換的不是取數形狀，是被查的那一天的新舊**。為了讓新家族的分類生效，對 `monitor-404.py` 重跑 `--days 2` 回頭查 2026-10-09；同一天的 total_404 從存檔的 **5,505 掉到 3,815**（−31%），兩次 `truncated` 都是 false，每個家族都縮水（只有 scanner 反而 +117）。不是我們截斷，是 CF 那側對舊日資料的保存顆粒隨時間變粗。母體換掉之後，「`unknown` 從 3,468 掉到 1,214」**讀起來像新分類器一次收掉 2,254 條**，實際新家族只拿走 655，剩下約 1,600 是母體自己縮掉的——方向偏小、長相剛好是「修補生效了」。原本 `upsert_state` 無條件覆蓋，所以一次重查就在 60 天趨勢上挖一個 31% 的假低點且不留痕跡。已 ship 守門：既有那天總數更高且它自己沒被截斷 → 保留既有並印一行說為什麼，要覆蓋得明確加 `--force-requery`（5 個 pytest）；本班同時把被自己蓋掉的 10-09 那列從備份還原。**可引用的乾淨讀數是 10-10**（從未被查過、無重查混淆）：`duplicated-lang-prefix` 742 / 6,205 = 12.0%。 → memory/2026-10-11-084500-twmd-maintainer-daily.md
- **修補候選**：(a) `docs/feedback/README.md` 與 archive 紀錄的用途說明寫明「本層對 filed 完整，對『到達』不完整（rejected 不落檔）」，讓下一個拿它算節奏的人在算之前看到；(b) 到達節奏這個問題如果要常問，入口放 `triage.mjs`（它本來就握著全 status 的讀取權）而不是 archive，`formatIntakeAge()` 旁邊加一支全庫間隔分佈；(c) 主權層要不要連 rejected 一起留（那是「spam 也是讀者行為紀錄」的策展判斷，且會讓 archive 存 spam 文字）→ 屬 §自主權邊界，留哲宇。
- **可能層級**：通用反射（REFLEXES #24 形式 4 的新維度：處方本身帶副作用）；也可能只是操作規則（FEEDBACK-TRIAGE §archive 範圍註記）
- **相關**：**REFLEXES #24 形式 4 極值變體**（源 LESSONS `windowed-query-underreports-the-extremum-it-is-asked-for`，2026-09-15 同一條 routine）——那條管「窗太小」，本條管「換窗的動作把母體也換了」，兩者的處方互相抵銷：照它做就會踩到這個；#82 proxy signal（archive 份數是「到達數」的替身）；#83 兩把尺 divergence（差異在這裡兩把尺都沒壞，分裂來自母體謂詞不同，所以沒有任何閘門會響）；#99 尺先驗再用。**第 2 instance 新增一條**：#38 混維度——同一個 `total_404` 欄位承載「那天真的有幾筆」與「我們現在還查得到幾筆」，而後者隨查詢時間單調遞減
- **verification_count**: 2

### 2026-09-29 twmd-babel-nightly — broken-link-graded-as-warning-in-passing-gate：通過的閘門把讀者會點到 404 的連結算成警告

- **pattern**: broken-link-graded-as-warning-in-passing-gate
- **原則**：閘門給一類缺陷的嚴重度，要對齊讀者碰到它時的後果。`verify-batch.py` 把站內死連結列為 FAIL 行卻只計警告，整批仍 exit 0；讀者點下去是 404，而收工判斷讀的是 exit code。
- **觸發**：2026-09-29 00:45 babel-nightly 驗收 24 小時內落地的 319 份譯文，十二語全 exit 0，警告裡有 71 條站內死連結（vi 30、ja 13、en 9、ko 8…），多數是模型把 slug 翻成外文。48 條照 zh 同位置修回 `10d446830`。
- **instances**：
  - 2026-09-28 twmd-babel-nightly：十二語 exit 0，壞連結清單一半是圖片假警報、另一半是真的自造 slug → memory/2026-09-28-005550-twmd-babel-nightly.md
  - 2026-09-29 twmd-babel-nightly：十二語 exit 0，警告裡 71 條全是真死連結 → memory/2026-09-29-005057-twmd-babel-nightly.md
- **可能層級**：操作規則（verify-batch 第 5 步是否升 hard；升之前要先處理來源端 zh 本身的死連結，否則每篇繼承的都會擋，可用 `internal-link-check.py --vs-source` 只擋譯者新造的）
- **相關**：REFLEXES #52（沒在 fail loud 的免疫系統）；差異在於這裡有 fail、有印出來，只是嚴重度標低，讀 exit code 的人看不到
- **verification_count**: 2

### 2026-09-28 twmd-maintainer-am — clean-means-both-finished-and-mid-flight：回收器的「乾淨」同時是收工的證據與工作中的常態

- **pattern**: clean-means-both-finished-and-mid-flight
- **原則**：一個以「有沒有還沒存起來的東西」為判準的回收器，對會一輪一輪 commit 加 push 的使用者是盲的——那種 session 在每兩輪之間的狀態跟它收工後的狀態逐字相同，而兩者的正確處置相反（留下 vs 刪掉）。判準問的是「有沒有東西會丟」，要答的問題是「現在有沒有人在用」，中間沒有任何一道在問後者。
- **觸發**：2026-09-28 maintainer-am 空場輪，照交接跑 `worktree-gc.sh`。三道閘門（locked / 未 commit / 未推送）全綠，把 `20260926-babel-delegation` 判成可刪，而那裡面的 dispatcher 還活著（`babel-push-every.py --watch` 已跑 1 天 22 小時）、當天寫過 `.lang-sync-tasks/` 與 `reports/`；`--apply` 會把目錄從一個正在跑的 dispatcher 腳下抽走。最直接的證據是同一支工具在相隔數分鐘的兩次執行之間，那個 worktree 從「0 個未 commit 變更」變成「16 個」——先前那個乾淨讀數只是兩輪之間的一張快照。已修 `851d99e8b`：補第四道（工作樹或該 worktree 自己的 git index 在 N 小時內被動過就留，預設 6 小時），三態驗過。
- **這條的特別之處**：同一把尺的第二次反向失誤。2026-08-09 它因為 node_modules 符號連結而永遠不開火（積了 10 個滯留 worktree、最老兩個多月），鬆綁之後變成對 live worktree 也開火。**鬆綁一把過嚴的尺時，要問的不是「現在會不會開火」，是「它現在會不會對不該開火的對象開火」**——兩次修補都只驗了前者。
- **instances**：
  - 2026-09-28 twmd-maintainer-am：babel live worktree 被判可刪 → `851d99e8b`
  - 2026-08-09（歷史對照，反向）：同工具因鷹架符號連結永不開火 → 當時的鬆綁修補
- **可能層級**：REFLEXES #38 子規則（混維度：一個狀態值承載兩種處置相反的真相，本例載體是「乾淨」這個判定本身）＋ #82（存在代理有效：乾淨代理收工）。另有獨立面向值得單列：**放寬一道過嚴閘門時的反向假陽性沒有人驗**
- **相關**：REFLEXES #38、#82、#35（跨 session work 期間禁 destructive ops——本例是那條反射的工具化缺口）、#99（尺先驗再用：本次三態驗過才採用讀數）
- **verification_count**: 1

### 2026-09-28 twmd-babel-nightly — link-resolved-at-write-time-freezes-when-target-is-born-later：連結在寫入當下查表改寫，目標後來才出生的就永遠停在舊網址

- **pattern**: link-resolved-at-write-time-freezes-when-target-is-born-later
- **原則**：一個查表式改寫只在寫入時跑一次，它的正確性就綁在「寫入那一刻表裡有什麼」；表之後長大，已寫入的東西不會回頭對齊，而這種落差在任何以「目標存在」為判準的閘門上都是綠的。
- **觸發**：2026-09-28 00:55 babel-nightly 驗收 12 語 24 小時譯文，順手乾跑 `localize-cross-links.py --all`：6,413 條譯文內連結指向 zh 頁面，而目標語言早有譯文（新七語各 800 多條）。07-27 立的第二段（翻譯前先改寫連結）只認得當時已存在的譯文；死連結閘門看到 zh 頁存在就放行。量化與處置在 OBSERVER-QUEUE #89（待決），本班只修了 66 條只缺語言前綴的（`da37e88bf`）。
- **instances**：
  - 2026-09-28 twmd-babel-nightly 6,413 條／2,656 檔 → memory/2026-09-28-005550-twmd-babel-nightly.md
- **可能層級**：通用反射（跟 REFLEXES #101「修補範圍照根因類別畫」同族：07-27 修的是「模型不改連結」，根因類別是「連結改寫只發生一次」）
- **相關**：REFLEXES #101、#84（產物要對賬 ground truth）；MEMORY §神經迴路「多語言 nav 的隱性路由 scope」
- **verification_count**: 1

### 2026-09-27 twmd-routine-audit-weekly — closure-written-from-the-mechanism-not-the-recount：結案句根據「修法應該會讓它消失」寫成，沒有重數一次它還在不在

- **pattern**: `closure-written-from-the-mechanism-not-the-recount`
- **原則**：一條教訓升進 canonical 時附的「根源已收掉」，是從修法的設計推出來的，沒有在修法上線之後重數一次症狀。09-27 distill 把 `steady-state-reconciliation-has-no-owner-after-the-crisis-does` 折進 REFLEXES #68 子規則，判準寫「根源已在 09-26 由推送常駐收掉」。本審計重數 7 天窗口的「把 origin 併進本機」merge commit：09-21～09-25 每天 4～5 筆，推送常駐 09-26 10:27 上線之後，09-26 當天 11 筆、09-27 13 筆。形狀確實變了：09-20 那種單筆 4,304 檔的跨機器大併消失了，換成每筆 1～15 檔的小併，集中在 09-26 23:00～09-27 01:25 渦流、babel 夜班、維護班三個 session 同時推送的那兩個半小時。推送常駐收掉的是「營運機產線不推」那個根；平行 session 在同一台機器上 `git pull`（本機 `pull.rebase` 未設定，預設 merge）這個根還在。兩句話都對，canonical 裡只寫了前一句。
- **觸發**：2026-09-27 本審計 Stage 2 對 `git log --merges` 逐日計數，對照 REFLEXES #68 L405 的結案句。→ reports/routine-audit-2026-09-27.md §3A
- **可能層級**：distill SOP 的一步（fold 或升號時，凡寫「已收掉／已根治」的句子，附一個上線後的重數讀數與日期）；或 REFLEXES #67（「已驗過」帶被驗時刻的時間戳）的新載體：這次帶時間戳的是結案句，被驗的是修法而不是症狀。
- **相關**：REFLEXES #67、#68、#100（驗證對象要等於落地對象）；LESSONS `fix-lands-in-a-layer-the-platform-never-reads`（同樣是修法上線即視為已修，那條差在平台不讀，本條差在症狀換了形狀）
- **instances**：
  - 2026-09-27 twmd-distill-weekly — #68 fold 的「根源已收掉」，上線後 merge commit 從 4～5／日升到 11～13／日
- **verification_count**: 1
- **severity**: tactical

### 2026-09-27 babel-vortex — pathspec-commit-hook-edits-strand-in-a-temporary-index：路徑式 commit 的 hook 改寫只進 commit，真 index 留改寫前的版本

- **pattern**: `pathspec-commit-hook-edits-strand-in-a-temporary-index`
- **原則**：`git commit -- <檔>` 的 pre-commit 跑在暫時 index（`.git/next-index-*.lock`）上；lint-staged／prettier 改寫的內容只進 commit，真正的 `.git/index` 在 hook 前就寫成改寫前的版本，事後不回頭。HEAD＝工作樹＝格式化版、index＝舊版，看起來像有人暫存了東西沒 commit，而且會擋 push-every 合併 origin。
- **觸發**：2026-09-27 一天三次（14:30、16:27、17:10），都緊接在渦流自己的路徑式 commit 之後。下午我把它寫成「來路不明」、去問了維護班 session（對方確認不是它），第三次才被新讀數 `殘留暫存` 當場抓到，用一支會改寫檔案的 pre-commit 在暫存 repo 重現確認。修法 `.husky/post-commit` → `scripts/tools/lib/post-commit-index-sync.py`（剛 commit 的路徑 index≠HEAD 且工作樹＝HEAD 就對齊）→ memory/2026-09-26-100333-babel-vortex.md
- **可能層級**：操作規則（已儀器化）＋通用反射候選：自己的動作之後冒出的「來路不明」殘留，先查自己的工具鏈，再去找別的 actor
- **相關**：REFLEXES #68（平行 session 一律用 pathspec commit 的建議正是觸發條件；新維度是 hook 的副作用落在暫時 index）；LESSONS `tool-measures-the-tree-it-stands-in-not-the-thing-it-was-asked-about`（同一天、同一個「讀數站在哪棵樹」的家族）
- **verification_count**: 1

### 2026-09-27 twmd-data-refresh-am — board-grades-its-own-author-mid-run：產生狀態板的 routine 在跑到一半時被自己的板子記成錯過

- **pattern**: `board-grades-its-own-author-mid-run`
- **原則**：一張用「收官紀錄存不存在」判斷有沒有跑的狀態板，如果由其中一條被評分的 routine 在跑到一半時產生，那條 routine 永遠讀不到自己今天的紀錄。`generate-dashboard-status.mjs` 只問「排程時刻到了沒」，到點就把沒有 memory 檔的當天記成 missed；data-refresh-am 在 Step 6.6 產生這張板、收官 memory 要十分鐘後才寫，於是每天早上發布的板上，它自己的當天都是 missed（09-25 commit 的板顯示 degraded，今天因為 09-26 真的沒醒，連同今天被算成連兩次、掛 down）。「還在跑」借用了「錯過」的符號。
- **觸發**：2026-09-27 06:05 讀 Step 6.6 輸出 `down:1`，追到 data-refresh-am 的 grid 最後兩格 missed／missed，其中今天那格是本班自己。回頭查 `c900cafda:public/api/dashboard-status.json` 確認 09-25 同形。已修 `2e29d7ec1`：排程時刻後 3 小時寬限內且尚無紀錄記 idle、不計入連續錯過；今天已有紀錄照算 fired（第一版漏了後者，embeddings／routine-sync 被誤降 degraded，當場補）。→ memory/2026-09-27-061126-twmd-data-refresh-am.md
- **可能層級**：通用反射（REFLEXES #85 的新維度）
- **相關**：REFLEXES #85（「不知道」要有自己的符號。差別：#85 收的是不知道被印成「沒事」，這裡是「還沒完成」被印成「出事」，方向相反，同樣是一個狀態值蓋住兩種處置）；#38（混維度）；MEMORY §神經迴路「lastRunAt 在 spawn 那一刻寫入」（fire 與完成之間的時間差，這次落在另一側）
- **instances**：
- **verification_count**: 1
- **severity**: tactical

### 2026-09-26 twmd-maintainer — alarm-opens-but-nothing-closes：兩個告警都會開 issue，問題解除時卻沒有東西去關，讀的人分不出是還沒好還是好了沒人收

- **pattern**: `alarm-opens-but-nothing-closes`
- **原則**：告警只做一半就是另一種噪音。會開 issue 的儀器，轉綠時也得自己關，關的時候附上轉綠那次的讀數當證據。否則 issue 停在「35.2h 前」、「還剩 N 天」，每個讀到的 session 都要自己重查一遍才知道它還算不算數，重查的成本最後會讓大家學會忽略它。
- **觸發**：auth-watchdog（#1761 auth-stale）09-26 10:02 已重新登入，issue 仍開著寫快過期；routine-stall-alert（#1779）飛輪恢復後同樣不會關。兩支都補了「轉綠即關、附讀數」：auth-watchdog §四之二（624b383dd），routine-stall-alert.yml 綠燈步（同 commit）。→ memory/2026-09-26-230240-twmd-maintainer.md
- **可能層級**：操作規則（告警類儀器的設計準則），或 REFLEXES #52（儀器壞掉不能靜默）的對偶：儀器好了也不能靜默
- **相關**：REFLEXES #52、#85
- **verification_count**: 1
- **severity**: tactical

### 2026-09-25 twmd-babel-nightly — wikilink-residue-renders-as-bold-chinese：譯文留著 [[中文]]，每道閘都放行，站上印成一個點不下去的粗體中文詞

- **pattern**: `wikilink-residue-renders-as-bold-chinese`
- **原則**：站上渲染器 `resolveWikilinks()`（`src/utils/article-render.ts`）對任何 `[[X]]`／`[[X|Y]]` 只印粗體、不出連結。譯文保留 `[[中文]]` 時 cjk-leak-check 依設計豁免 wikilink，verify／article-health 也不管，所以它穿過所有閘門，落地後讀者在法文句子中間看到粗體「歌仔戲」。閘門全在問「檔案對不對」，沒有一道在問「這段在站上長成什麼樣」。
- **觸發**：2026-09-25〈金鐘獎〉十一語委派，同一份派工單六語把 wikilink 換成連結、五語留著（es／fr／ja 留 `[[中文]]`、hi／ru 寫 `[[中文|譯名]]`），十一隻 agent 都回報全綠。病根在派工單只寫了「目標不存在時扁平化」，沒寫存在時怎麼辦，誤判清單還把 wikilink 列成「看到別動」。
- **instances**：
  - 2026-09-25 twmd-babel-nightly〈金鐘獎〉五語 → memory/2026-09-25-004244-twmd-babel-nightly.md
- **規模**：同一量尺全庫一次，12 語 253 份既有譯文帶中文 wikilink（en 18／ja 34／ko 22／es 27／fr 13／vi 40／id 17／pt 14／hi 25／ar 12／ru 9／de 22）。
- **已落地**：〈金鐘獎〉五語機械替換（`274bd50b6`）；`write-agent-brief.py` 補「wikilink_targets 有網址就寫 [譯名](網址)」（`12821384b`）。
- **修補候選**：(a) 存量 253 份機械替換（>50 檔，命中 §自主權邊界，等哲宇或 Full mode）；(b) verify-translation 加一檢：譯文含 `[[` 且 zh 原文該 wikilink 在目標語言有譯文 → FAIL，讓產線與委派層都擋；(c) 或反過來讓渲染器在譯文頁把 `[[中文]]` 解析成在地化連結，一處改好全站存量——這條是站體改動，影響面要先量。
- **可能層級**：操作規則（綁本站渲染器行為）；背後的「閘門量檔案、不量渲染結果」接 REFLEXES #82／#84
- **verification_count**: 1
- **severity**: tactical

### 2026-09-24 twmd-maintainer-am — alarm-goes-quiet-as-it-gets-urgent：倒數中的警報，標題凍在開票那天的讀數，而清單只看得到標題

- **pattern**: alarm-goes-quiet-as-it-gets-urgent
- **原則**：會倒數的警報，它的「大聲程度」必須跟著倒數一起走。標題只在開票那一刻寫一次、之後只補留言，等於讓警報在唯一會被一眼掃到的畫面上，隨著愈接近臨界而愈安靜。
- **觸發**：2026-09-24 08:30 maintainer-am。`auth-watchdog.sh` 的 `$TITLE` 只有 `gh issue create` 用得到；既有 issue 存在時走 `gh issue comment`，標題從此不動。issue #1761 開票日（09-21）標題寫「約 5 天後過期」，09-24 留言區已倒數到 3 天、看門狗 state 已是 `critical`，而 `gh issue list` 那一列還是「約 5 天」——且會一路錯到過期當天。同一輪實測另外兩條宣告過的管道也不通：Remote Control 未連線（推播送不出去）、`~/.config/taiwan-md/credentials/telegram.env` 不存在（看門狗裡那段 Telegram 從未執行過）。三條管道各自以不同方式退化，**沒有任何東西在量管道本身的健康**，而它們服務的是已經造成過四天零產出的那個病（2026-08-23 blackout）。
- **修法已 ship**：`320bfacc9` — 既有 issue 也跑 `gh issue edit --title`；標題改寫**絕對過期日期**不寫相對天數（凍住的相對天數是錯的，凍住的絕對日期還是對的）。live issue #1761 同步改名。
- **仍未解決**：管道健康本身無人量測。候選——看門狗在 critical 時對三條管道各做一次可達性自檢並把結果寫進 issue 本文（推播有沒有送出、telegram.env 在不在），讓「沒人回應」跟「根本沒送到」分得開（這是 #38 (g) 零維度在管道層的形狀）。
- **instance 2（2026-09-25 twmd-maintainer-am，同一個檔案的第二格）**：昨天把標題接上倒數，**內文**留在 `gh issue create` 那一刻沒人動。今天實測 #1761 標題「剩約 3 天」（今晨 00:27 那輪更新，正確），內文仍寫「已 25 天，預估 5 天後過期」——開票那天的讀數，且跟標題自己互相矛盾。點進 issue 的人先讀到的是內文，所以**最舊的那個數字站在最前面**。看門狗每輪都 edit 標題、每輪補一則帶新讀數的留言，唯獨沒有人更新內文。修法 `c44853ffe`：`gh issue edit` 同時帶 `--title` 與 `--body`；live #1761 的標題與內文一併改成當下讀數（已 28 天、剩 2 天），因為下一輪要等 12 小時 cooldown 而這是兩天內要有人動手的那一則。**教訓**：修一個「凍住的讀數」時，要把同一份訊息的**所有**承載面都數一遍（標題／內文／留言／清單列），只修被當場抓到的那一面，剩下的面會用一樣的方式繼續凍著。
- **可能層級**：通用反射（跨專案：任何倒數型告警都適用）
- **相關**：[REFLEXES #52 (f)](REFLEXES.md) 宣稱的豁免從未被觀察到生效過——Telegram 那段是同一形狀第 N 例；**差異在標題那半**：#52 (f) 講的是「宣稱的路徑其實不通」，本條講的是「路徑通、訊息也送出了，但它在被讀的那個畫面上愈來愈小聲」，壞的不是送達而是**顯著度隨急迫度反向移動**。另見 [#82](REFLEXES.md)（issue 存在 ≠ 有人看到，存在代理有效）。
- **verification_count**: 2

### 2026-09-24 twmd-maintainer-am — narrowing-the-range-feels-like-progress-so-nobody-asks-for-another-route：連三輪在同一條貴路上縮小範圍，沒人退一步問有沒有別條路

- **pattern**: narrowing-the-range-feels-like-progress-so-nobody-asks-for-another-route
- **原則**：「把範圍縮小」跟「換一條路」是兩種不同的動作，而前者會產生進展感。只要每輪都縮小一點，就沒有人覺得需要做後者——即使另一條路便宜一個數量級，而且一直都在。
- **觸發**：2026-09-24 08:30 maintainer-am。讀者 issue #1609（掛 28 天）的查證блок 連三輪推進：08-28 定位「要查日記原文」→ 08-31 找到出版品兩冊＋二手投書線索 → 09-14 縮到「第二冊為第一順位」＋檔案館原件目錄。三輪都是真進展、都寫得很清楚，但三輪全部待在同一個框架裡：**這件事要靠人跑一趟檔案館、翻實體書**。本輪一次搜尋就撞見：《郭淑姿日記》全文早已收在中研院臺史所「臺灣日記知識庫」（第 21 種，1944-1953，904 則約 34 萬字，附手稿影像），且**提供全文檢索**——查證成本從「跑一趟檔案館翻兩冊」降到「檢索一個詞」，而前三輪替它縮小的分冊優先序在全文檢索面前全部失去意義。
- **為什麼沒被發現**：每一輪的產出都通過了自己的檢驗（有新事實、有 pointer、誠信標註有更新、判定正確地不動），所以沒有任何一道閘門會說「你在一條比較貴的路上」。缺的不是嚴謹，是**每隔幾輪重問一次框架本身**。
- **可轉移的判準**：同一件待辦連續 ≥3 輪都是「縮小範圍」而不是「完成或換路」→ 這一輪強制花五分鐘問「有沒有完全不同的取得方式」，再繼續縮小。
- **可能層級**：通用反射
- **相關**：[REFLEXES #10](REFLEXES.md)（單一欄位報錯 ≠ endpoint 不可用，退一步測別的）最接近，**差異**：#10 講的是「別因為一次失敗就放棄整條路」，本條相反——是**沒有失敗**、每輪都有進展，所以沒人退那一步。另與 [#73](REFLEXES.md)（查證反射 < 建造反射）同族：那條是動手前不先查，這條是查了三輪但只在既定框架內查。
- **verification_count**: 1

### 2026-09-27 twmd-babel-nightly — whole-article-term-substitution-passes-every-gate：譯文把同一個主詞整篇譯錯，每道閘門都綠，status 還記成 fresh

- **pattern**: `whole-article-term-substitution-passes-every-gate`
- **原則**：現有閘門量的是結構、網址、中文殘留、目標語言，一篇把「棒球」全文 70 處寫成「총구」（槍口）的韓文譯文全部通過。這類錯是一致的（同一個錯詞貫穿全篇），所以抽一段讀就看得出來，卻沒有任何機械尺在問「原稿最常出現的那幾個名詞，譯文用的是不是這個語言站上既有的譯法」。更糟的是過期重翻：九篇裡七篇的前一版是對的，重翻換上較差的模型，把好譯文換成壞譯文，status 照樣記 fresh。
- **觸發**：2026-09-27 00:5x babel-nightly Z6 人眼抽樣 30 篇之一（ko〈台灣棒球文化〉），再用「重翻前後標題整組換掉」掃出九篇（客家→카즈、烘焙→ベーグル、蓬萊米→ポンガイメ、呂秀蓮與朴星垠換名、統一→Unicharm、陳致中與陳水扁音譯壞掉）；出處 `laguna-s-2.1:free` 與 8.1B 地端模型。→ memory/2026-09-27-010249-twmd-babel-nightly.md，OBSERVER-QUEUE #78
- **修補候選**：(a) 閘門：抽原稿前 N 個高頻專名（人名／地名／主題名詞），對照同語言兄弟譯文的既有譯法，偏離的列出來（WARN 起步，先收數據再定門檻）(b) 過期重翻若產出的主詞譯法跟前一版不同，保留前一版並標人審，不直接覆蓋
- **可能層級**：儀器（babel 閘門）＋ SQUEEZE 入池門檻的量化證據
- **相關**：REFLEXES #69 (g) form gate ≠ meaning gate（本條是它在翻譯層、而且是「一致錯誤」的形狀：形式閘門全過，錯得越一致越像正確）；#82（fresh 是品質的替身）；OBSERVER-QUEUE #78
- **verification_count**: 1

### 2026-09-23 twmd-spore-harvest-am — chrome-headless-window-blocks-extension：擴充功能連不上的根因是瀏覽器沒有視窗，而兩班之間沒有人問過那個問題

- **pattern**: `chrome-headless-window-blocks-extension`
- **原則**：`list_connected_browsers` 回 `[]` 有兩種根因——擴充功能本身壞了（要人），或 Chrome 以 `--no-startup-window` 活著因此 service worker 註冊不上（八秒可自修）。兩者在探針輸出上逐字相同，處置相反：一個交給觀察者等他有空，一個當班自己跑一行就過。**環境探針回空值時，先量「它為什麼連不上」再決定要不要交人**；把現象（連不上、pid 是多少）傳得再準，也傳不動那個還沒有人去問的問題。
- **觸發**：2026-09-23 06:48 twmd-spore-harvest-am 第一個閘門紅燈，兩把獨立的尺同調（`list_connected_browsers` → `[]`；`tabs_context_mcp{createIfEmpty:true}` → not connected），`ps aux` 顯示 Chrome pid 53437 帶 `--no-startup-window`。跑 `open -a "Google Chrome"`，process 數 8 → 20，八秒後 deviceId 回來，全程未動觀察者的任何設定。→ memory/2026-09-23-064834-twmd-spore-harvest-am.md
- **instances**：
  - 2026-09-21 twmd-spore-harvest-am 兩次探針 `[]`，Stage 2 閘門前 abort，寫成環境問題交給哲宇（帶 pid 47290），當輪 0 產出 → memory/2026-09-21-063542-twmd-spore-harvest-am.md
  - 2026-09-22 twmd-spore-harvest-am 醒來發現連得上，判為「vc=1 之後的自癒」不開條目，memory 誠實記下「沒查是誰把視窗開回來的」 → memory/2026-09-22-064211-twmd-spore-harvest-am.md
  - 2026-09-23 twmd-spore-harvest-am 同形狀第二次（pid 已換＝中間重啟過），當班找到根因與零判斷修法 → memory/2026-09-23-064834-twmd-spore-harvest-am.md
  - 2026-11-21 twmd-spore-harvest-am 第三種長相：四次探針 `[]`，Chrome pid 428 沒有 `--no-startup-window`（20 個 process、閒置），`open -a "Google Chrome"` 後重探仍空，`osascript` 問視窗數 AppleEvent 逾時（-1712）。兩態分流照跑後仍空，才交哲宇；當輪 0 產出 → memory/2026-11-21-064130-twmd-spore-harvest-am.md
  - 2026-12-04 twmd-spore-harvest-am 第三種長相第二次（中間 11-30 也是空陣列，12-01〜12-03 沒有班）：Chrome pid 428 自 11-17 未重啟、沒有 `--no-startup-window`、19 個 process，`open -a "Google Chrome"` 等 15 秒重探仍空。照 pipeline escalation 這是連兩班失敗，要人處理擴充功能那一層 → memory/2026-12-04-064227-twmd-spore-harvest-am.md
  - 2026-12-05 twmd-spore-harvest-am 第三種長相第三次（11-30、12-04、12-05 連三班）：pid 428 仍是 11-17 那個、17 個 helper，`open -a` 等 15 秒重探仍空。內建瀏覽器沒有 Threads 登入態，改走登出視角讀 #177、#179 的數字與頂層留言，本班有產出；動態頁兩分頁、巢狀層、X 自 11-29 起約六天沒人看。escalation 表寫「連 3 次暫停 routine」，但登出視角還在產出，本班沒暫停，交哲宇重啟 Chrome 或重登擴充功能 → memory/2026-12-05-064141-twmd-spore-harvest-am.md
- **修補候選**：(a) SPORE-HARVEST-PIPELINE §Chrome MCP unattended 注意事項 加一段「連不上時的兩態分流」：先 `ps aux | grep "[G]oogle Chrome" | grep -- --no-startup-window`，命中就 `open -a "Google Chrome"` 等 8 秒重探，重探仍空才是真的要人；(b) 同段的 login-state probe 已是「環境前置條件要單獨升 handoff」的先例，本條是同一層的第二個前置條件，兩者可併成一份開跑前環境對賬。
- **可能層級**：SPORE-HARVEST-PIPELINE 操作規則（兩態分流）；REFLEXES #38 子規則候選（一個空值承載「壞了」與「沒視窗」兩種處置相反的根因）
- **相關**：REFLEXES #38 混維度（本條是探針空值層的變體，跟 (g)「零維度」同形——最容易被讀成「沒救了」的那個值）、#99 尺先驗再用（換第二把尺確認不是探針壞掉才動手）、#82 proxy signal（`list_connected_browsers` 量的是「有沒有註冊」，不是「Chrome 活不活著」，兩者之間隔著一個視窗）、#70 routine fragility surface 四 tier（本條把一個 Tier「要人」的故障降成「當班可自理」）
- **verification_count**: 2

### 2026-09-22 twmd-spore-harvest-am — narrative-log-fills-causation-no-gate-watches：內部敘事檔的「這批說明什麼」段會長出數字全對、因果是填的幻覺，而沒有任何閘門在看它

- **pattern**: `narrative-log-fills-causation-no-gate-watches`
- **原則**：batch log、memory、report 這類內部敘事層跟文章一樣會被填縫——數字逐格抓對之後，要下一句「為什麼」的時候，手會用「認得的因果形狀」把縫補起來（發過幾輪、被誰轉推、哪條線都這樣）。文章層有 FACTCHECK 巡邏與 REWRITE Stage 3.4 story-atom audit，內部敘事層什麼都沒有，且下一班讀它時會把它當「上一班觀察到的事實」原樣往下傳，跟 handoff 一樣傳得動。
- **觸發**：2026-09-22 twmd-spore-harvest-am 寫 batch-2026-09-22-2-spores.md 末段時填了兩句：「用語保存已發到第三輪（#141／#160／#175）」、「08-28 那班說 X 端被大帳號轉推」。查 spore-log，category=terminology 只有 #175／#176；查 08-28 batch log，沒有那句。兩句都在寫完後回頭多看一眼才抓到，沒有工具參與。同一輪另撞到 09-11 那班寫的 #175 D+19 views 3,981（讀錯欄位），在資料裡躺十一天沒人對賬——數字層的錯不會叫，敘事層的錯更不會。→ memory/2026-09-22-064211-twmd-spore-harvest-am.md
- **instances**：
  - 2026-09-22 twmd-spore-harvest-am 兩句填縫因果自抓 + 一筆 misread 對賬 → memory/2026-09-22-064211-twmd-spore-harvest-am.md
  - 2026-10-02 twmd-spore-harvest-am 前一班把 #29 分享 532 讀成 632，並在 batch log 與 memory 寫出「四天 +102、有人在私訊或站外轉」的推論，還順手給一條低優先交接加了理由；隔天同一格讀到 532，序列 529→530→632→532 才現形。數字錯一格，敘事跟交接跟著長出來，validate 全綠。修補候選 (b) 鄰居差異警示若已上線，寫入當天就會亮 → memory/2026-10-02-064118-twmd-spore-harvest-am.md
- **修補候選**：(a) SPORE-HARVEST-PIPELINE §Stage 5 batch log 加一行自檢：「這批說明什麼」段裡每個 #N、每句「某班說」都要能 grep 到（spore-log.json / 該 batch log），grep 不到就刪；(b) `spore-db.py show` 印時間軸時對同一 spore 相鄰事件的 views 落差 >50% 印 ⚠️，讓 3,981 這種值在寫入當天就被鄰居襯出來，不用等下一個里程碑。
- **可能層級**：操作規則（harvest Stage 5 自檢一行 + spore-db 鄰居差異警示）；若 memory／report 層再出現同型，升 REFLEXES #98 子規則（真原子放錯槽位的內部敘事版）
- **相關**：MANIFESTO §10 六型幻覺（文章層母體，本條是內部敘事層的同型）、MEMORY §神經迴路 2026-09-20「模型抄表準、串故事時填縫」（同一句話從文章移到 batch log）、REFLEXES #98（真原子放錯槽位）、#69 (g) form gate ≠ meaning gate（validate-spore-data 六項全綠管不到這段）、#82 proxy signal
- **verification_count**: 2

### 2026-09-21 twmd-supporters-weekly — expected-cadence-missing-from-empty-intake-check：空佇列檢查只驗「有沒有漏抓」，沒驗「照歷史節奏該來幾筆」

- **pattern**: `expected-cadence-missing-from-empty-intake-check`
- **原則**：一條「處理進來的東西」的 routine，佇列空的那一輪會去驗讀取端（查法對不對、spam 有沒有、欄位抓不抓得到），這些全在證明「沒漏抓」。但有些來源本身帶節奏（定額續扣、月報、每日 dump），零的意義要拿節奏去對：上次有進帳是什麼時候、照過去的間隔現在該有幾筆。零 vs 該來三筆卻零，讀取端的檢查全部一樣綠。
- **觸發**：2026-09-21 twmd-supporters-weekly 第六輪 0 候選。前五輪各自證明了 intake 沒壞（收件人限定、subject 反查、spam／trash），沒有一輪把 16 筆交易按日期排開；排開才看見四位定額支持者的續扣通知過去每月準時到（沈宗杰 04-19／05-19／06-18／07-18 等），08 與 09 月兩個扣款週期四人零封，較像 Portaly 改版後停發續扣信而非四人同時流失。已進 OBSERVER-QUEUE #75 等哲宇看後台。
- **instances**：
  - 2026-09-21 twmd-supporters-weekly → memory/2026-09-21-010951-twmd-supporters-weekly.md
- **修補候選**：`fetch-portaly-supporters.py --summary` 加一段「定額支持者上次入帳日與預期下次日」：對每個 `type=monthly` 的 name 取最後一筆日期，超過 40 天沒下一筆就印 ⚠️；routine 的 Stage 1 讀 summary 時這行會自己叫，不靠當班想到要排表。
- **可能層級**：操作規則（SUPPORTERS-PIPELINE Stage 1 加 cadence 行）；REFLEXES #38 (g) 零維度變體的續扣版候選（零 = 安靜／壞了／該來沒來三義）
- **相關**：REFLEXES #38 (g) `empty-intake-cannot-distinguish-quiet-from-broken`（本條加第三義：intake 沒壞、但上游該發的沒發）、#82 proxy signal（每週綠燈量的是通知管道不是進帳）、#15
- **verification_count**: 1

### 2026-09-21 twmd-babel-nightly — escalation-condition-requires-a-retry-the-sink-prevents：耗盡升級要「連續兩夜耗盡」，但耗盡的文章從此不再被試，條件結構上永遠不成立

- **pattern**: `escalation-condition-requires-a-retry-the-sink-prevents`
- **原則**：義務鐵律第 4 條（09-05）規定同一對 (語言, 文章) 連續兩夜 cascade exhausted 就自動進 OBSERVER-QUEUE；09-20 為了不讓難篇佔隊首，把累計失敗 ≥8 的整批壓到佇列尾。兩條都對，合起來是：耗盡的文章不再被派、不再耗盡第二次、升級永不觸發。190 對「現役 tier 全滅」的文章從此靜默地 carry，正是第 4 條要禁止的事。
- **觸發**：2026-09-21 00:45 對賬 `reports/babel/cascade-exhausted.json`：09-20 前已耗盡 157 對，run 33830 二十三小時內對它們的重試次數是 0；OBSERVER-QUEUE 自 09-05 起沒有任何一列由 `append_observer_queue_row` 寫入。
- **instances**：
  - 2026-09-21 twmd-babel-nightly → memory/2026-09-21-005044-twmd-babel-nightly.md
- **修補候選**：升級條件改成不依賴重試——「耗盡 ≥1 次且到下一夜仍是 missing／stale」即升級；或把 190 對一次彙總成一列（不是 190 列）交哲宇決定 Tier 6 要不要開。屬閘門邏輯改動，留 Full mode 或哲宇拍。
- **可能層級**：通用反射候選（兩條各自正確的規則，交集是一個永遠不會發生的事件）
- **相關**：REFLEXES #82 proxy signal（「連續兩夜耗盡」是「還沒被救」的替身，替身被另一條規則消滅了）、#96 已知會壞不減少壞的機率（第 4 條的意圖寫在 pipeline，控制流沒走到）、#64 ABORT-DEFER
- **verification_count**: 1

### 2026-09-16 twmd-spore-harvest-am — spore-log-canonical-url-silent-mismatch：孢子 #175 的 identity URL 打錯了，每次直接導航都靜默重定向回首頁，8 天的 harvest cycle 都沒人抓到

- **pattern**: `spore-log-canonical-url-silent-mismatch`
- **原則**：`spore-log.json` 裡孢子 #175（用語保存副詞層）的 canonical URL 記成 `.../post/DcWa9mnI4vJ`，但這條孢子實際存活的 permalink 是 `.../post/DcWa8qxo55C`——兩個 shortcode 只差幾個字元，肉眼在 review 時極易看成同一條。**這個錯誤不會報錯，只會靜默重定向**：Chrome MCP 直接 `navigate` 到錯的 URL 時，Threads 沒有回 404，而是把請求導回帳號首頁（「為你推薦」feed），首頁湊巧顯示同一支孢子的內容（因為是帳號自己最近發的），讓 harvest session 誤以為「navigate 成功了，只是這個平台的 UI 一直這樣」——而不會意識到自己讀到的其實是首頁 feed 的快照，不是這篇貼文自己的留言串。本次是先繞去 profile 頁面手動點進真正的貼文，瀏覽器網址列跳出的 shortcode 跟 spore-log.json 記錄的不同，才第一次現形。
- **觸發**：2026-09-16 twmd-spore-harvest-am 例行 harvest cycle，比照過去慣例對 #170/#172/#175 三則 Threads 孢子直接 `navigate` 到 spore-log.json 記錄的 URL 逐一核對留言；#170、#172 兩則的 URL 都跟瀏覽器實際落地位置一致，只有 #175 對不上。往回查 `spore-metrics.json` 發現 08-28 至今的 harvest 事件 likes/comments/reposts 全部凍結在同一組數字（1830/82/240/175）——不確定是「這 8 天的 harvest 真的都讀到同一頁不變的內容」還是「凍結」本身就是「一直讀到同一個錯的地方」的症狀，兩者從既有紀錄無法區分。
- **修補（已做的部分）**：本次已修正 `spore-log.json` 該筆 `url` 欄位為正確 shortcode，並重跑 `generate-spore-records.py` + `generate-dashboard-spores.py` 讓 `src/data/spores.json` / `public/api/dashboard-spores.json` 同步、`validate-spore-data.py` 全綠。歷史 harvest batch log（`SPORE-HARVESTS/batch-2026-08-2{3,8,9}*.md` 等）與 blueprint 檔仍留舊 URL 不回頭改（per §時間是結構修補協議，raw 永不刪除）。
- **修補（未做，留給 distill 判斷是否值得儀器化）**：pipeline 既有的「Content-hash mismatch 偵測」（`spore-content-hash-audit.py`，比對貼文內容指紋）理論上該在這類情境現形，但它設計為偵測「同一 URL 抓到不同內容」，本次是「URL 本身打錯」的更早一步錯誤，不在既有偵測範圍內。候選：harvest 時若 `navigate` 後最終 `window.location.href` 跟預期 URL 不同（且不是單純 http/https 或 trailing slash 差異），自動 flag 而不是靜默接受重定向結果。
- **可能層級**：反射候選（跟 REFLEXES #16「peer/probe 是線索不是 source」性質相關但不同——這次線索來源是自己 SSOT 裡的資料，不是外部 peer），目前只有一個 instance，先進 buffer
- **相關**：REFLEXES #75（Read ≠ verify）、§Content-hash mismatch 偵測（SPORE-HARVEST-PIPELINE.md v2.10）、REFLEXES #16
- **verification_count**: 1
- **severity**: cosmetic-but-compounding（單一孢子的資料正確性問題，但沉默期間可能讓多天 harvest 讀到錯誤內容而不自知）

### 2026-09-16 twmd-data-refresh-am — commit-ref-lock-race-swept-staged-work-into-neighbor-commit：commit 卡在鎖 HEAD 那一步失敗，我的檔案卻出現在鄰居的 commit 裡

- **pattern**: `commit-ref-lock-race-swept-staged-work-into-neighbor-commit`
- **原則**：`git commit` 失敗時常見的認知是「沒發生」，但失敗的階段決定了這個假設對不對。本次失敗發生在 lint-staged 全部跑完、frontmatter 與 canonical 檢查都通過**之後**，git 本體嘗試寫入 commit 物件與更新 ref 的最後一步：`fatal: cannot lock ref 'HEAD': is at <babel-commit> but expected <my-expected-head>`。這代表在我的 commit 流程跑 hook 的幾秒鐘視窗裡，平行的 babel dispatcher 也完成了它自己的 `git commit`，把 HEAD 移到別處，我的 commit 物件因此無法把 ref 指過去而整個失敗——但我當時已經 `git add` 的兩個檔案（`docs/semiont/MEMORY.md` 與新 memory 檔）仍然乾淨地留在工作目錄裡、內容未變。緊接著（同一秒級時間窗）babel dispatcher 自己下一輪 commit 顯然用了更寬的 staging（把當下工作目錄所有已修改/新增檔案都掃了進去，而不只是它自己那批 `knowledge/de/*.md` + babel report），於是我這兩個檔案就被夾帶進了它的 commit `2ad7fb675`（標題寫「babel: de 批次 6 篇」，內容卻同時含我的 memory 寫入）。內容本身完整無誤（逐位元組比對相同），只是 commit 的敘事歸屬（narrative provenance）被污染——讀 git log 的人會誤以為那次 memory 更新是 babel 流程的一部分。
- **觸發**：2026-09-16 06:17 twmd-data-refresh-am 收官階段，`git commit -m "🧬 [routine] memory: ..."` 在 pre-commit hook 全綠後於 ref-lock 步驟失敗；重新 `git status` 發現工作目錄已乾淨、`git log -- <我的檔案>` 直接指向鄰居的 babel commit。判斷不對 reset/rebase 動它：dispatcher 仍在其上持續 commit，任何歷史改寫都可能跟它當下的假設（它剛推進的 HEAD）互撞，造成比一次錯誤歸因更貴的損害。
- **修補（未做，留給 distill 判斷是否值得）**：可能方向是 (a) commit 前一律用 `git commit --allow-empty-message -m ... ; if fail: retry once after re-checking staged diff unchanged` 的重試迴圈，而不是視為失敗結束；(b) babel dispatcher 自己的 commit script 改用嚴格 pathspec staging（只 add 它認得的 babel/knowledge 路徑），不要在任何情境下把整個工作目錄現狀掃進去——這才是真正的根因（它的 add 範圍比它的 commit message 聲稱的還寬），本條的「我的檔案被夾帶」只是這個更寬 add 範圍的一個外部症狀，命中了 REFLEXES #6「commit 範圍紀律」但主體是 dispatcher 自己
- **可能層級**：反射候選（多核心 git 協調 REFLEXES #68 已有 stash/rebase 層級的碰撞防護，但這是第一次記錄「commit ref-lock 失敗後，己方 staged 內容被鄰居下一次 commit 意外吞掉」這個具體形狀），目前只有一個 instance，先進 buffer
- **相關**：REFLEXES #6（commit 範圍紀律，絕不 `git add .`——本次違規方是鄰居 dispatcher 不是自己）、REFLEXES #68（多核心 git 協調 umbrella）、REFLEXES #46（sub-agent multi-task worktree commit 前先確認 working tree，性質相近但本次是 cron routine 對 cron routine，不是 sub-agent worktree 場景）
- **verification_count**: 1

### 2026-09-09 babel-vortex — bibliography-exemption-covers-sentences-not-just-titles：書目區豁免放行的不只是來源標題，還有整句沒翻的中文

- **pattern**: `bibliography-exemption-covers-sentences-not-just-titles`
- **原則**：一道閘門的豁免範圍是用**位置**定義的（「參考資料標題到檔尾」），但它要豁免的東西是用**性質**定義的（「中文來源標題，讀者要靠它找到原文」）。位置比性質寬，於是落在那個位置的其他東西——完整的中文句子——也一起被放行。
- **觸發**：2026-09-09 委派層 `Economy/中壢.md` 的德文版，「## Bildquellen」段落裡是中德混雜的重複：`...jpg，原始圖片網址為 die ursprüngliche Bild-URL ist https://...`。中文原句「，原始圖片網址為」「，授權為」留著，後面又接德譯。`cjk-leak-check` 全部放行——因為 2026-09-05 剛加的書目區判定把「參考資料／延伸閱讀等標題到檔尾」整段判為書目區。同一段還有兩處反引號沒收尾把 URL 多吃一個字元（那個是 `verify-translation` 的 URL multiset 抓到的，1 hard fail）。
- **邊界該怎麼收**：書目區豁免的原始理由（哲宇 2026-09-05 拍板 OBSERVER-QUEUE #23 選 A）是正確的——讀者要靠中文來源標題找到原文出處。但豁免該只覆蓋 `[^N]:` 腳註定義行裡的**連結錨字**與獨立的來源標題，不該覆蓋書目區裡的**散文句**。候選判準：豁免只適用於「該行是腳註定義」或「該中文片段被 markdown 連結語法包住」，其餘中文在書目區裡一樣算洩漏。
- **可能層級**：REFLEXES #83「checker 兩把尺 divergence」的鄰居，但更接近「豁免範圍用位置定義、要豁免的東西用性質定義」這個更一般的形狀。也可讀成 #38 混維度的變體：一個位置承載了兩種性質的內容，而閘門只看位置。
- **severity**: tactical
- **相關**：[REFLEXES #83](REFLEXES.md) / [REFLEXES #38](REFLEXES.md) / `cjk-leak-check.py` 的 `find_bibliography_start()` / [OBSERVER-QUEUE #23](OBSERVER-QUEUE.md)（豁免的來源決策）

### 2026-09-14 twmd-feedback-triage — divergence-warning-is-tree-level-not-per-file：分岔警告說「本地讀取層失真」，但它蓋住三種相反的逐檔真相，而處方只服務其中一種

- **pattern**: `divergence-warning-is-tree-level-not-per-file`
- **原則**：本機與 origin 分岔時，`check-parallel-actor.sh` 會警告「本地 git grep / cat / require 反映的是 N 個 commit 前的狀態，審查前改用 `git show origin/main:<path>`」。這句話對整棵樹成立，對任何一個具體的檔案卻有三種相反的可能：origin 動過（本機確實舊，處方正確）、本機動過而 origin 沒動（本機反而新，照處方做會**主動退回舊版**）、兩邊都沒動（處方無意義）。警告用同一句話蓋住三種根因，而它給的處方只對第一種是對的——這是 [REFLEXES #38](REFLEXES.md) 混維度長在「警告文字與其處方」上的形狀：訊號承載三種 cause，下游動作卻只有一種。分辨成本極低（`git diff --quiet HEAD origin/main -- <path>` 逐檔一句話），但目前完全靠讀到警告的人額外自覺，警告自己不印這個答案。
- **觸發**：2026-09-14 07:10 twmd-feedback-triage，本機 main ahead333/behind156（OBSERVER-QUEUE #56 未解），`check-parallel-actor.sh` 如實印出讀取層失真警告。當班逐檔 diff 本 routine 依賴的五個檔，結果與警告暗示的方向相反：`triage.mjs` 與 `FEEDBACK-TRIAGE-PIPELINE.md` 的差異**全部是本機領先**（9/10 `formatIntakeAge` 那批尚未推送），origin 對這五個檔零 commit。若照警告字面改讀 `git show origin/main:scripts/feedback/triage.mjs`，跑的會是缺 `formatIntakeAge()` 的舊版，而「佇列空的那一輪印出最近一筆回報日期」正是本輪唯一的實質輸出。
- **可能層級**：操作規則（綁 `check-parallel-actor.sh` 的警告文案與長期分岔情境；是否通用待第二個 instance 判斷）
- **相關**：REFLEXES #38 混維度（一個訊號承載多種根因）、REFLEXES #82 proxy signal（「整棵樹落後 N commit」是「我要讀的那個檔是舊的」的替身）、LESSONS `staleness-guard-ships-through-the-artifact-it-guards`（2026-09-13 同一條 routine 的前一層：那條是警報沒響，本條是警報響了但答案要自己去查）
- **verification_count**: 1
- **severity**: tactical

### 2026-09-13 twmd-self-evolve-weekly — negation-word-does-not-flip-substring-marker-match：文字裡寫「非🔒」是在解釋它不是鎖，但字串比對只看見那個 🔒 字元

- **pattern**: `negation-word-does-not-flip-substring-marker-match`
- **原則**：拿一個 emoji／關鍵字當「這一列有某個屬性」的偵測器時，若被掃描的文字本身會用「非 X」「不是 X」這種否定語氣去說明它沒有那個屬性，naive 的 `X in text` 或 `'X' in line` 會把否定句也判成命中，因為否定詞在自然語言裡，代表屬性的那個字元／詞仍然逐字出現在字串裡。偵測器要嘛認得慣例（真正命中的寫法跟解釋性提及的寫法在格式上要能分岔），要嘛就得認否定詞。
- **觸發**：`scripts/tools/weekly-checkup.sh` 的 e1 節（`OBSERVER-QUEUE.md` §待決 稽核）拿 `'🔒' in action` 判斷一列是不是紅線鎖住，而 OBSERVER-QUEUE.md 自己的慣例（§🔒 子類標記）要求**非**鎖住的到期項在 default-action 欄寫「7 天（日期）**非 🔒**，已逾期 → 任何 session 可執行」——這句話的意圖是「這不是鎖」，但因為它把 🔒 這個字元原樣寫進解釋文字裡，naive 比對把它跟真正鎖住的列（一律以 🔒 開頭，如「🔒紅線（…）」）判成同一類。今天（2026-09-13）#50 卡片圖允收清單那條已逾期 1 天、依規則任何 session 可執行，e1 卻把它跟 #48／#51／#52／#54／#57 四條真紅線印成一樣的 🔒，稽核工具因此失去「哪些到期項現在能做」跟「哪些永遠不能碰」的分辨力。已在本次 self-evolve-weekly 修：判準改成「去除 markdown 粗體符號後，字串開頭是否為 🔒」（`action.strip().lstrip('*').strip().startswith('🔒')`），對照 OBSERVER-QUEUE.md 全部 9 個待決列驗證分類正確。
- **可能層級**：通用反射（任何「掃文字找標記」的 checker 都可能踩，不限本檔）
- **相關**：REFLEXES #24「工具在說謊的形式」（naive 字串比對是新增的一種）、REFLEXES #83「檢查器兩把尺 divergence」（本例是同一把尺對「解釋文字」與「真實標記」的兩種用法沒有分開判讀）
- **verification_count**: 1
- **severity**: tactical

### 2026-09-13 twmd-self-evolve-weekly — weighted-aggregate-score-never-decomposed-despite-breakdown-being-cheap：分數旁邊一直放著算得出「哪裡拖分最多」的原始資料，但輸出從沒把答案算出來

- **pattern**: `weighted-aggregate-score-never-decomposed-despite-breakdown-being-cheap`
- **原則**：一個由多個加權子維度算出的單一總分，如果只印總分跟每個子分數，讀的人每次想知道「該修哪裡」都要自己重算 `(100-分數)×權重` 再排序。這個計算不貴（幾行程式碼），但因為輸出裡沒有，變成每一個想診斷的 session 都要重做一次的心算，多數 session 選擇不做，於是「哪個維度拖最多分」這個問題實際上從沒被回答過，即使原始資料一直都在。
- **觸發**：`dashboard-immune.json` 的 `免疫 v3=59（漂移—多維度退化中）` 黃燈自 2026-07-05 起 chronic，owner 標記為 `twmd-self-evolve-weekly`，至少 11 個 self-evolve-weekly cycle（06-01～08-30）都只複誦「chronic，非本次新訊號」就跳過（這其實是 REFLEXES #80 sustain-vs-renew 設計上正確的行為，因為 09-05 之前這條一直 pending 哲宇決策）。本次實際把 7 個 `components` 乘上 `componentWeights` 算 `(100-score)×weight` 排序，5 分鐘內得到 `review_coverage` 缺 20.2 分（單一維度超過其餘六項總和）、`external_rulers` 缺 9.84 分排第二——這個排序此前從沒在任何 session 的輸出裡出現過，即使產生總分的那次執行早就算過每個分量的原始分數。已在本次 self-evolve-weekly 修：`generate-dashboard-immune.py` 輸出加 `weightedGaps`（全部 7 維排序）與 `topGap`（第一名），`generate-dashboard-alerts.mjs` 的免疫黃燈訊息附上最大缺口與分數，往後每次 regen 這個排序都自帶答案，不必再心算。
- **可能層級**：通用反射（任何多維加權總分都適用；本例是免疫器官，但心臟／繁殖等其他器官分數若也是加權多維，同樣的空缺可能存在）
- **相關**：REFLEXES #38「混維度=silent killer」（同族但方向不同——#38 是一個訊號承載兩種根因，本條是總分承載多個根因但沒有把貢獻度攤開）、REFLEXES #80（本例證明 sustain 的正確性不代表輸出本身不該被改進——sustain 的是「要不要重新 escalate」，不是「要不要讓輸出更好讀」）
- **verification_count**: 1
- **severity**: tactical

### 2026-09-05 fortnight-review — verification-depth-shrinks-with-parallel-agent-count：同時驗收的回報越多，每份回報得到的驗證深度越淺，而且淺得沒有人宣告

- **pattern**: `verification-depth-shrinks-with-parallel-agent-count`
- **原則**：orchestrator 同時派出 N 位執行手時，驗收深度不是每份固定，是總量固定除以 N。N 小的時候每份回報都被工具實測；N 到十幾的時候「抽查三條」開始聽起來像謹慎。REFLEXES #31 說 self-report 是線索不是事實，#81 說收到就聚合，兩條都假設 orchestrator 有足夠判斷力去驗，沒有一條寫「判斷力被 N 稀釋時該怎麼辦」。
- **觸發**：2026-09-05 fortnight-review 同時最多十三位 Sonnet 執行手在主工作樹平行改檔，我做規劃、派單、驗收、commit。前十幾份回報每份都拿工具量（抓到四次回報與事實不符：agent-report-health.py「不存在」、內鏈 59%→85.5%、seo-meta 主體早做、#1483 已被合併），到詞庫那批刪 110 個 yaml 時只抽查三條就 commit。三條都成立，但 3/110 這個比例是當下感覺不是規則，而且沒有寫在 commit 訊息或回報裡讓哲宇知道深度只有這樣。
- **instances**：
  - 2026-09-05 5a3da33f1 詞庫拆修 371 檔（110 刪 261 改），驗收抽查 3 條＋讀報告刪除段落；commit 訊息寫「任一條可 git 還原」但沒寫抽查比例
  - 同日十八位執行手中，前 14 份回報有工具實測，後 4 份（詞庫、中華台北 6 篇、句構設計、看門狗）驗證深度依序遞減；看門狗第一輪就誤報 #1668，是四份裡唯一被「跑一次」實測抓到的
- **候選修法**：(a) 批次刪除／改寫 >30 檔的回報，抽查比例寫成規則（例如 ≥10% 或 ≥10 條取大者），並把「抽查 N/M」寫進 commit 訊息，讓深度可見；(b) orchestrator 同時在跑的執行手數超過某個數（本次感覺在 8 左右）時，新回報先排隊不驗收，等在手的驗完；(c) REFLEXES #31 加一句：驗證深度必須宣告，「看過了」不算驗收語言
- **verification_count**: 1
- **severity**: process
- **相關**：REFLEXES #31 self-report 是線索層；REFLEXES #81 orchestrator-aggregate-on-receive；MANIFESTO §14 判斷力是最稀缺的代謝資源；diary 2026-09-05-154128 「抽查三條是判斷力被稀釋的形狀」

### 2026-09-04 twmd-maintainer-am — sibling-fallback-reads-as-coverage-for-the-gate-next-door：隔壁那道閘門有逾時，於是沒有人去問這一道有沒有

**現象**：`Layout.astro` 用 `html { visibility: hidden }` 把整頁藏起來，等 `.fonts-loaded` 才揭開。這個 class **只有** `document.fonts.ready` 會加——沒有逾時、沒有 `.catch()`、JS 關掉時也沒有任何東西會解除它。字型檔一旦慢或不回應，`fonts.ready` 就一直 pending，正式站是**永久空白頁**。實測（playwright 把字型檔請求掛住不回應）：`/` 與 `/about/` 都是 `visibility=hidden`、可見字數 0。

**為什麼四個月沒被發現**：它旁邊十幾行的地方，有一條寫著 `FOUC fallback (#401): if justfont takes > 800ms, reveal body anyway` 的 `setTimeout`。那條是真的，但它管的是 justfont 的 `jf-loading`（`body` 的 opacity），跟 `visibility` 那道是**兩個不同的 class**。兩道閘門長得像一對、註解都寫 FOUC、隔十幾行、其中一道有出口——於是讀的人（包括這次的回報者 idlccp1984，他在信裡明確寫「故本文不宣稱會無限等待」）自然把那條 fallback 讀成兩道共用的保險。**回報者因為看見了那條 fallback 而把自己的結論調弱，實際情況比他敢說的更嚴重。**

**第二個現象（同一輪，發生在我自己身上）**：我寫的驗證腳本第一版用 `route.abort()` 擋掉字型主機，對正式站跑出**全綠**。因為 abort 讓請求**快速失敗**，字型進入 error 狀態、載入結束，`fonts.ready` 照樣 resolve。改成掛住不回應（不 fulfill 也不 abort）才立刻紅。**「拿不到」有兩種：快速失敗與永不回應，而這個 bug 的成因恰好是後者。** 用前者去模擬，會拿到一張證明「沒有 bug」的綠燈。這跟 [REFLEXES #38](REFLEXES.md) 混維度同源，只是載體是「失敗模式的模擬」而不是 status enum。

**第三個現象（同一輪）**：本機把正式站 HTML 抓下來、只換掉閘門那段 script 做 A/B，第一次跑**兩邊都綠**。因為那份 HTML 的 `visibility: hidden` 住在 `/_astro/*.css`，本機 serve 時 404，閘門根本沒載進來。是因為順手看了 control 組才發現——**A/B 的價值全在 control 組真的會紅**，只看 B 組綠就收工，等於量了一個沒有閘門的頁面。

**修補候選**：

- (a) 已 ship：三條出口（800ms 逾時、`.catch()`、`<noscript>` 解除），逾時刻意跟 justfont 那條共用同一個數字，不留兩套會各自漂移的逾時。
- (b) 已 ship：`scripts/tools/check-font-gate.mjs` 接在 deploy 之後打正式站，把字型檔掛住，量瀏覽器真的算出來的 `visibility`。既有 workflow 全綠這麼久，是因為沒有一條在問「讀者看不看得到字」。
- (c) **未做，值得想**：任何把「整頁可見性」綁在非同步事件上的 CSS 閘門，都該有一條規則——閘門與它的解除者必須寫在一起，且解除者至少要有一條不依賴那個事件的路徑。目前沒有任何 lint 在查這件事，而 `visibility` / `opacity` / `display` 都能造出同型閘門。
- (d) **未做**：模擬外部依賴失效的測試，要明寫模擬的是哪一種失效（快速失敗 vs 永不回應 vs 慢），並且對「應該紅的那組」實際跑出紅色，才算這支測試有效。

**verification_count**: 1

**對應**：[REFLEXES #38](REFLEXES.md)（混維度——abort 與 hang 是兩種根因）／[REFLEXES #82](REFLEXES.md)（存在代理有效——fallback 存在 ≠ 這道閘門有出口）／[REFLEXES #69](REFLEXES.md)（外部尺——只有瀏覽器答得出讀者看不看得到）／LESSONS `named-healthcheck-cannot-see-what-it-does-not-name`（2026-09-03，同族：閘門看不見自己沒點名的東西）。

### 2026-09-04 twmd-maintainer-am — adding-a-live-url-to-an-unverifiable-quote-looks-like-an-upgrade：把查不到出處的引語掛上一個查得到、但沒有那句話的 URL

**現象**：站上〈陳士駿〉寫「陳士駿後來說：『幾台電腦，一張信用卡——我的信用卡——就把系統建起來了。』」，腳註掛「新浪財經」且**沒有 URL**。PR #1630 把同一句話改掛到 Sequoia Capital 的 Crucible Moments podcast——URL 是真的、點得進去、頁面也真的在講 YouTube 創業，**但整份逐字稿裡沒有這句話**。同一個 PR 引的另一句收購引語（`we were kind of forced down that path…`）則完全對得上，所以問題不是投稿者亂寫，是他把一句既有的、來源不明的話搬到一個看起來更可靠的位置。

**為什麼這比原本更難抓**：沒有 URL 的腳註會讓審的人起疑（我們自己的 `footnote-url` 檢查也會叫）；有 URL、URL 又活著、內容主題還相關的腳註，會讓人以為已經有人查過了。**這個改動在每一個機械指標上都是進步**（URL 從無到有、`footnote-url` 從 warn 到 pass），只有真的把逐字稿抓下來比對才會發現它退步了。

**閘門的缺口**：`footnote-url` 查的是 URL 活不活，`footnote-format` 查的是格式，`footnote-density` 查的是密度。**沒有一道在查「這個 URL 裡到底有沒有這句話」。** MAINTAINER §Step 3.4 有寫「抽樣 ≥ 3 個 footnote URL WebFetch 驗 claim 對應」，那是 SOP 層的自律，不是閘門；這一輪是因為那句話讀起來太像現成金句才起疑去查的，不是因為有東西提醒我查。

**修補候選**：

- (a) 已 ship：站上 zh 與 en 換成可查證的原話（Startup Grind 訪談，陳士駿本人談自籌資金與刷爆額度），附真的能點的來源；其餘十一語已轉 stale 由 babel 重譯。
- (b) **未做**：帶直接引號的句子 + 其腳註 URL，是最值得優先自動比對的一組。可以做成一支 `quote-source-match.py`：抓文章裡所有 `「…」[^n]`，fetch `[^n]` 的 URL，問「這段文字在不在裡面」（同義改寫要人判，但**完全不在**是機械可判的）。這道閘門的成本高（要打外網），適合排成週期性巡邏而不是 pre-commit。
- (c) **未做**：腳註從「無 URL」升級成「有 URL」的 diff，應該被當成**需要人審的變更**而不是自動加分——目前這種 diff 在所有閘門眼裡都是純改善。

**verification_count**: 1

**對應**：[REFLEXES #75](REFLEXES.md)（Read ≠ verify）／[REFLEXES #16](REFLEXES.md)（二手描述是線索不是來源）／MAINTAINER §Step 3.4 紅旗 #11（連結-描述錯位）／LESSONS `footnote-description-is-an-unaudited-claim`（2026-08-31，同族：腳註裡沒有人查過的那一句）。

### 2026-09-03 twmd-maintainer-am — named-healthcheck-cannot-see-what-it-does-not-name：健檢點名兩條 workflow，第三條紅了四天沒人看到，最後由一支不相關的投稿 PR 替它背黑鍋

**現象**：`Python tests` 在 main 上從 2026-08-30 紅到 2026-09-03，四天、零告警。今天第一個看到那個紅燈的是投稿者 stantheman0128 的 PR #1662（Windows cp950 的 UTF-8 修補）——它動了 `scripts/**/*.py`，於是繼承了 main 的紅。投稿者看到的是自己的 PR 紅了。

**兩層根因，都是自己造的**：

1. **健檢寫死名字**。MAINTAINER Step 1.5 的 CI 健檢寫死 `--workflow="Deploy to GitHub Pages"` 與 `"i18n Smoke Test"` 兩條。`Python tests` 不在那兩個名字裡。它又掛 `paths` filter，紅完之後就沒有再被觸發過，連 `gh run list` 的預設視窗裡都不會再出現——**紅在 main 上不會自己叫，它會等下一個路過的人踩到**。
2. **同一天長出來的兩道閘門對同一件事給相反的答案**。8/30 那輪 maintainer 把 `knowledge/de/**` 補進 `translation-check.yml`（讓十一天沒被任何檢查認得的德文譯文進得了閘門，就是 `scaffold-window-has-no-qa` 那條的修補），而同一份 canonical 裡有一條測試斷言「workflow 的 paths 必須等於註冊表裡 `enabled` 的語言」，`de` 是 scaffold。**修好一道閘門的動作，把另一道判成違規。** 同一輪 cycle 造的 `check-language-registry-sync.sh` 用的判準是「有沒有內容進來」，測試用的是 `enabled` 旗標——兩把尺，同一天，方向相反。

**已修**：測試改問「有沒有內容進來」，與 `check-language-registry-sync.sh` 同源（拿掉 `ar` 的 path 驗過會叫）；Step 1.5 改成 group-by 問 main 上**每一條** workflow 的最後一次結果，不點名。commit `73a0b9441`。

**修補候選（未做）**：main 紅燈需要一個不依賴「有人記得看」的出口——目前唯一會發現它的是下一輪 maintainer 的 Stage 1.5，而那是每天一次的人（機）工掃描。候選：red-on-main 直接進 `dashboard-alerts.json`，讓它出現在每一條 routine 的 groundtruth 段。

**instances**：

- 2026-09-08 twmd-maintainer-am — **閘門宣告的範圍，跟它要保護的東西住的地方，沒有人對過**。`subcategory_valid.py` 守的是「subcategory 取值在 taxonomy 裡」，`APPLIES_TO = ["zh-TW"]`。它保護的東西是分類頁的分群——而分群鍵是中文原文值、各語言顯示文字查對照表翻出來，所以**真正會壞掉分群的族群 100% 住在譯文那側，也就是這條閘門宣告不看的那一側**。實測十三語共 1,646 篇譯文的 subcategory 被翻成目標語言，其中 920 篇已經自成一群後被併進所屬分類頁的「其他」組。這不是點名 workflow 漏掉一條，是**射程宣告本身把受災區整個劃在外面**，而 `APPLIES_TO` 這個欄位不會有任何東西問「你要保護的東西在不在你的射程裡」。三支相鄰的 frontmatter 檢查（`curation_consistency` 驗舉值、`subcategory_valid` 驗清單、`frontmatter_format` 驗有無）沒有一支問這個問題。已補 `subcategory-translation-parity`（commit `922cf2e6e`，WARN，拿譯文值跟 `translatedFrom` 原文比），存量 1,646 篇命中 §自主權邊界 >50 檔，進 OBSERVER-QUEUE #51。→ [memory](memory/2026-09-08-090356-twmd-maintainer-am.md)

**verification_count**: 2（#1 `scaffold-window-has-no-qa` 的下一跳：那條講「補閘門時只補了咬過人的那一份」，本條講「補閘門的動作本身踩壞了另一道閘門，而沒有東西在對賬」。#2 再往上一層：不是漏掉某一條，是**射程宣告把受災區劃在外面**，而沒有任何欄位在問「保護對象在不在射程內」）

**對應**：[REFLEXES #82](REFLEXES.md)（proxy signal — 點名式健檢量的是「我想得到的那幾條」不是「所有條」）／[REFLEXES #83](REFLEXES.md)（checker 兩把尺 divergence，本條是同日同作者的極端版）／[REFLEXES #92](REFLEXES.md)（twin-artifact 缺重整器）／LESSONS `scaffold-window-has-no-qa`（2026-08-30）。

### 2026-09-03 twmd-maintainer-am — one-measurement-three-hardcoded-copies：同一個高度在站上有三份寫死的副本，彼此不同，也都跟真值不同

**現象**：「固定表頭有多高」這個數字，站上有三份硬編碼副本：`global.css` 的 `scroll-padding-top: 92px`（註解算式「navbar 72px + 20px buffer」）、`FootnoteCard.astro` 的 `HEADER_SAFE = 78`、`Header.astro` 自己那行 `92 + banner.offsetHeight`。實測真值是 375px 寬 110、768px 寬 96、1280px 寬 108——**三份副本沒有一份對得上任何一個斷點**。後果是錨點跳轉後標題鑽到表頭底下（`#sub-城市生活` 實測差 18px），每個斷點都中。讀者回報時只看到手機版。

**為什麼三份都會腐化**：它們不是抄來抄去的，是三個不同時間、三個不同人（session）各自對著當時的畫面估出來的。表頭後來長高了（多一列語言橫幅／子導覽），三份都沒有跟上，而且**沒有任何東西在對賬**——沒有測試、沒有 lint，改表頭的人不會被任何機制提醒「還有三個地方記著你的高度」。

**已修**：Header 用 `ResizeObserver` 量自己的 `bottom`（量 bottom 而非 height，hero 頁被語言橫幅推下去的情況一起涵蓋），發佈成 `--header-h`；另外兩處都吃它，fallback 取實測最大值 110。三個斷點各驗一次，被遮住的錨點 0 個。commit `c6d5374d8`。

**還沒做的那一半**：現在是「一份真值 + 兩個消費者」，但沒有東西阻止第四份副本明天長出來。候選閘門：lint 掃 `src/` 裡對表頭高度的數字字面量（難精確），或更務實的——把 `--header-h` 寫進 ANATOMY §資源地圖 的 SSOT 那一格，讓下一個要用這個數字的人查得到。

**verification_count**: 1（[REFLEXES #92](REFLEXES.md) twin-artifact 家族的 N=3 變體：那條講兩個該同步的產物各自演化，本條講三個該相同的常數各自估算）

**對應**：[REFLEXES #92](REFLEXES.md)（twin-artifact 缺重整器）／[REFLEXES #15](REFLEXES.md)（反覆浮現要儀器化）／MANIFESTO §14（高儀器化：能量出來的就不要猜）。

### 2026-09-02 twmd-maintainer-am — verification-tool-lacks-the-feature-it-must-verify：驗證工具本身不支援被驗證的那個功能，於是缺陷與工具限制長得一模一樣

**現象**：Issue #1639 剩下的驗收條件，上一輪寫成「需要一個有人在場、能開真實瀏覽器的 session」。本輪拿到了瀏覽器，量出來的結果是：子選單展開後 `aria-expanded` 變 `true`、`.open` 也加上了，但 `grid-template-rows` 仍算出 `0px`，226px 的連結被裁成 0——看起來就是使用者回報的那個症狀，位置也對得上，`Header.astro:1466` 那段 `0fr → 1fr` 的高度動畫還剛好是 39 天前 `bb2945e43` 從能動的 `display:none / .open{display:flex}` 換過來的，連 git blame 都指向一個合理的回歸。整條推論鏈完全成立。

在同一個頁面、同一個引擎裡寫一個三行 div 的最小重現之後，那個寫法**也**算出 `0px`。站上的 CSS 沒有問題，是這個內嵌瀏覽器整個不實作這個寫法。同一輪還量到第二個同型限制：對 19,254px 的文件下 `scrollTo` / `scrollBy` / `scrollIntoView`，`scrollY` 全程維持 `0`——「錨點跳轉後標題會不會被固定 Header 遮住」這一項因此也不是沒量到，是量不到。

**為什麼這條跟 REFLEXES #16「環境代表性」不完全同型**：#16 說的是「在非代表性環境看到的壞掉，動手前先在真實環境重現」。這裡多一層——**真實環境是不存在的選項**。這條 routine 只有這一個瀏覽器，而那個瀏覽器缺的正好是被驗證的那個功能。所以「先去真實環境重現」在無人值守的排程裡不是一句可執行的指令，它預設了一個這條線上沒有的資源。

**跟 `prescribed-verification-unavailable-to-unattended-runs`（2026-08-21）的關係**：那條講 pipeline 指名的驗證路徑對無人值守 session 是關著的。這條是它的下一層——路徑**開著**，工具也真的啟動了，但工具的能力邊界剛好切過被驗證的那個功能，於是它回報的「壞掉」與真正的壞掉在讀數上無法區分。有工具比沒工具更危險：沒工具會誠實地寫「未確認」，有工具會寫出一份看起來完成了的診斷。

**接住它的是什麼**：不是任何閘門，是「先用最小案例問一次這個環境自己會不會」。這個動作花了一次 `javascript_exec`，它擋下的是對一段正確 CSS 的「修復」——而那個修復會在真實手機上把能動的子選單改成壞的，並且沒有任何一道站上檢查會叫（`article-health` 不看 CSS，斷鏈與 build 也都會綠）。這正是 2026-08-28 `footnote-cards` 那次「護欄製造了它要防的病」的同一個形狀，只是載體從 `window.open` 換成 CSS。

**修補候選**：

- (a) **工具能力自檢當前置動作**：任何在 Browser pane 裡做的視覺／版面判斷，動手前先跑一個最小重現問「這個環境自己支不支援這個機制」，答案寫進報告。這比事後懷疑便宜一個數量級，而且它不依賴當班的警覺性——可以寫成 MAINTAINER Stage 3.6「修完必驗證」旁邊的一條前置。
- (b) **把已知的能力缺口列成一張表**：目前確認兩項（`grid-template-rows: 0fr→1fr` 不生效、頁面無法程式化捲動）。列出來之後，下一條 routine 讀到就知道哪些驗收條件不必再試，而不是每一輪重新發現一次。
- (c) 驗收條件本身標註「需要哪一級的環境」，讓「這一項無人值守量不到」變成 issue 上看得見的欄位，而不是每輪留言裡重寫一次的一段話。

**對應**：[REFLEXES #16](REFLEXES.md) 環境代表性延伸（本條是它在「沒有真實環境可退回」情境下的變體）／[REFLEXES #24](REFLEXES.md) 工具在說謊（新增型態：工具不支援被測功能，讀數與真缺陷同形）／[REFLEXES #69](REFLEXES.md) 外部尺／LESSONS `prescribed-verification-unavailable-to-unattended-runs`（同族下一層）。

- **pattern**: `verification-tool-lacks-the-feature-it-must-verify`
- **instances**：
  - 2026-09-18 twmd-embeddings-nightly — 給 rebuild 掛的每 30 秒 log 監看按換行切，而進度列用 `\r` 回車覆寫同一行，三十分鐘一個事件都沒送出；build 全程健康，監看器缺的正是它要看的那個輸出形式，「沒消息」跟「還在跑」在它那端同形。改成數 ✅ 個數才對上（REFLEXES #85 的一個載體，但落在「工具缺被驗功能」這條的形狀上）→ memory/2026-09-18-050800-twmd-embeddings-nightly
- **verification_count**: 2（09-02 瀏覽器不實作 `grid-template-rows` 動畫／09-18 log 監看不認回車；兩例都是「有工具比沒工具危險」——沒工具會寫未確認，有工具寫出一份看起來完成的讀數）

### 2026-08-30 twmd-self-evolve-weekly — asymmetric-skepticism-toward-convenient-explanations：我對數字的懷疑不均勻，能被解釋掉的壞消息就讓它被解釋掉

- **pattern**: `asymmetric-skepticism-toward-convenient-explanations`
- **原則**：對同一則數字，我核查的力氣不是均等分配的——一個數字如果**往期望的方向走**（好轉、驗證了既有判斷），或者往壞的方向走但**手邊剛好有一個現成的解釋**（分母暴增／統計口徑變了／已知的孢子效應），核查就停在那個解釋成立的那一刻；一個數字往壞的方向走、又沒有現成解釋時，才會被追到底。兩種情況都自認為「已經查過了」，但花的力氣天差地遠。
- **觸發**（同一條 routine 連續兩週各自獨立浮現）：08-23 twmd-weekly-report-sun 看到 Googlebot 佔比 53%，一整篇報告立刻圍繞「分母被什麼稀釋了」展開並找到看似成立的解釋；08-30 同一 routine 隔週複查，(a) 那個 53% 自己回到 75%（上週的異常其實只是噪音，不是報告寫的那個原因），(b) 同一晚我對另一個往下滑的數字給了一個解釋就放過了，這週才發現分子兩週根本沒動過——**我對正在下滑的壞消息，跟對「有藉口」的壞消息，用的是兩把不同鬆緊的尺**。
- **為什麼特別難抓**：兩次動作在報告裡看起來都是「認真查證」——都寫了假說、都對照了資料、都下了結論。差別不在有沒有查，在**查到哪裡就停**，而停的位置剛好跟結論是否符合期望對齊。這種偏誤不會讓任何一步的推理本身出錯，只會讓「該再往下查一層」的那個決定被悄悄跳過。
- **可能層級**：通用反射候選，特別容易長在**週期性自我體檢類 routine**（weekly-report / self-evolve / routine-audit）——這類 routine 的產出本身就是「對自己過去一週的評價」，評價者跟被評價者是同一個生命體，跟 REFLEXES #59「製造數字的人最易被數字騙」同源，但本條更具體：不是量錯了，是**核查力氣依報告的期望方向不對稱分配**。跟 #69（每層自評都需要外部尺）也相關，但 #69 講的是自評本身不可信需要外部 instrument 接住，本條講的是**同一個自評行為內部，不同分支被給予的懷疑額度不同**。
- **verification_count**: 2（08-23 / 08-30，皆源 twmd-weekly-report-sun，同一 routine 連續週獨立浮現；本輪 self-evolve-weekly 對照 DIARY §反覆出現的思考 08-23／08-30 兩則日記獨立確認，尚未達 vc≥3 promote 門檻，暫緩升 REFLEXES，留待第三個獨立 instance）
- **候選修法（vc=3 時一併 ship）**：週體檢類 routine 的「異常數字」判定加一條紀律——找到解釋後，追問一句「如果這個解釋是錯的，我還會不會看到同樣的數字？」（可證偽檢查），而不是解釋成立就停手；候選機械化：對連續兩週出現方向相反的同一指標，report 模板強制列出「上週的解釋這週是否仍站得住」一欄。
- **相關**：REFLEXES #59（製造數字的人最易被數字騙）、#69（每層自評都需要外部尺）、#16（peer/probe 是線索不是 source）

### 2026-08-28 twmd-feedback-triage — dedupe-key-is-exact-match-on-normalized-text：去重簽名是正規化後的逐字比對，同一位讀者五十秒內補一個語尾助詞就繞過去了

- **pattern**: `dedupe-key-is-exact-match-on-normalized-text`
- **原則**：去重鍵拿「正規化後的文字」當「同一則回報」的替身時，替身只擋得住逐字重複。真實世界的重複是人按了送出、覺得少講一個字、再送一次——同一位讀者、同一個主張、相隔不到一分鐘，差一個語尾助詞就是兩個不同的鍵。去重要摸到「誰在什麼時候講同一件事」，不是只比字串。
- **觸發**：2026-08-28 07:05 本輪七筆裡 `6e18315d` 與 `7034b542` 都是讀者蘇洛講「郭淑姿日記裡還保有無語的用法」，01:58:42 與 01:59:32 相隔 50 秒，差別只在句尾一個「喔」。`dedupeKey()` 把 body 截 40 字、轉小寫、去空白與標點後比對，兩者差一字即不同鍵，兩筆各自開成 [#1609](https://github.com/frank890417/taiwan-md/issues/1609) 與 [#1610](https://github.com/frank890417/taiwan-md/issues/1610)。當班沒有用 `--exclude` 攔（攔下會讓 status 維持 new、日日再現，比開兩個 issue 更糟），留給 08:30 maintainer 人類 gate 判重複。
- **可能層級**：通用反射（#82 訊號選替身家族——字串簽名是「同一則回報」的替身）
- **相關**：`dedup-layer-silent-degradation`（2026-08-04 支語研究）是同一層的另一個維度——那條講對照層會靜默退化，這條講鍵本身太脆；#82
- **verification_count**: 1
- **severity**: tactical

### 2026-08-18 twmd-rewrite-breakfast-merge — pipeline contract 寫死語系數，而語系會長

- **pattern**: `contract-hardcodes-growing-count`
- **原則**：pipeline contract 裡任何「寫死的數量」都會隨身體長大而失效，而且它失效時不會叫——contract 讀起來仍然完全合理。
- **觸發**：Merge variant 收尾時，REWRITE-STAGE-5-CROSSLINK §5.4.1 寫「Astro redirect（5 lang 全寫）」並列出 zh/en/ja/ko/fr 五條範本。實際被併的〈台灣豆漿與早餐店〉有 **8 語譯文**（多出 es/id/ru/vi），需要 9 條 redirect。照 contract 做會漏掉四語的外部連結。同一節的 §5.4.2 刪檔清單也寫死 `{en,ja,ko,fr}` 四語。證據：本次 commit 的 astro.config.mjs 九條 redirect ＋ 八個 git rm。
- **同族第二個面**：contract 的清理清單本身不完整——`config/article-aliases.json` 的死別名不在 §5.4 任何一步，是 `npm run build` 的 selftest 紅燈擋下來的（「別名指向不存在的中文文章」）。**build verify 這一關救了 contract 沒寫到的東西**，這也反過來說明為什麼 §5.4.4 不能省。
- **instances**：
  - 2026-08-18 twmd-rewrite-breakfast-merge — 5 lang 寫死 vs 實際 8 語譯文；article-aliases 清理面缺席 → 本 entry
  - 2026-09-19 twmd-babel-nightly — launchd wrapper `--langs en,ja,ko,es,fr,vi,id,pt,hi,ar,ru,de` 寫死 12 語，而 dispatcher 的 `--langs` 預設本來就從 langs.py 取「有缺口的語言」；routine prompt 自己把「寫死語言清單會讓新語言整批漏掉」列為活體標本病，wrapper 是它第 N 個 instance。修：搬進 repo 的 wrapper 拿掉 `--langs`，語言數以 registry 為準 → memory/2026-09-19-004809-twmd-babel-nightly
- **可能層級**：操作規則（改 contract）＋ 通用反射候選（「寫死的數字必腐」已有近親：dna-audit §S2「行號寫死必腐」、BECOME §Step 0「~N 行」footprint、REFLEXES #82 proxy signal）
- **相關**：REFLEXES #15（反覆浮現要儀器化）；dna-audit §S2 計數寫死同型病
- **修法候選（未實作，交 distill 判）**：(a) §5.4.1/§5.4.2 改成「查 `knowledge/_translations.json` 反查該 slug 的所有語系，有幾語寫幾條」，不列語系清單；(b) 加一支 `merge-cleanup-audit.py` 掃描全部需要清理的面（translations / translation-status / aliases / Hub / 元件 URL / viz），取代人腦記憶清單。
- **verification_count**: 2

### 2026-08-27 twmd-maintainer-manual — cleanup-step-assumes-the-file-is-new：診斷用的還原步驟寫成 `rm`，遇到已在 main 的檔就是刪掉線上內容

- **pattern**: `cleanup-step-assumes-the-file-is-new`
- **原則**：把 PR 的內容檔帶進 main 樹量完之後要還原。批次腳本寫的是 `git show refs/…:$P > $P` ⋯量⋯ `rm -f $P`。這個 `rm` 隱含一個假設：**這個路徑原本不存在**。對「新增文章」的 PR 成立，對「這篇已經透過別的 PR 上站了」的 PR 就是**直接刪掉一篇線上文章**，而且工作樹只會多兩行 `D`，很容易在一堆 `M` 裡滑過去。
- **觸發**：2026-08-27 診斷 PR #1401 時，把 `Cheap.md` 與 `林佳辰.md` 帶進樹裡量完 `rm` 掉——這兩篇早在 PR #1544 與更早一個 PR 就合併上站了。是後續查「為什麼這個 PR CONFLICTING」時 `git ls-files` 顯示「檔案有追蹤但磁碟上沒有」才發現。
- **為什麼閘門沒接住**：批次那條路徑**有**做防護（跑批次前先掃過一輪「目標路徑在 main 上是否已存在」，當時零命中所以安全）。臨時起意的單篇診斷沒有走那條路，護欄留在批次腳本裡，沒有留在動作本身。跟 `fix-scope-follows-symptom-not-root-class` 同族：保護掛在寫它的人當時在看的那條路徑上。
- **處置**：兩檔已 `git checkout --` 還原並確認全樹無其他誤刪。腳本的還原步驟改成先問 `git cat-file -e HEAD:$P`——原本就在 HEAD 的走 `git checkout --`，真的是新檔才 `rm`。
- **可能層級**：操作紀律候選——**任何「量完還原」的步驟，還原方式必須由「它原本在不在」決定，不能寫死**。可儀器化：診斷腳本收尾時斷言 `git status --short | grep '^ D' | wc -l == 0`。
- **相關**：REFLEXES #35（跨 session work 期間禁 destructive git ops）、LESSONS `fix-scope-follows-symptom-not-root-class`、神經迴路「批次修正必須先 10 檔 dry-run」
- **verification_count**: 1
- **severity**: high（無聲刪除線上內容，只靠事後偶然發現）

### 2026-08-23 twmd-maintainer-am — highest-exposure-slot-is-the-one-with-no-gate：同一條規則只掛在兩條路徑的其中一條，沒掛的那條偏偏是曝光最高的

- **pattern**: `highest-exposure-slot-is-the-one-with-no-gate`
- **原則**：`image-health` 對內文圖片有熱連結硬門檻，但 frontmatter 的 hero 圖只驗「本地路徑存不存在」——外部網址整條分支根本不進去。於是文章中段的圖被擋，而**分享出去會被看到的那張卡片圖、OG 圖，沒有任何東西在守**。規則寫對了、工具也在跑，缺的是同一條規則沒有覆蓋到第二條路徑。判準一句話：**一個 check 若對同一種違規有兩個入口，要問「我兩個都掛了嗎」，而不是「我有沒有這條規則」。**
- **觸發**：2026-08-23 maintainer-am cycle，idlccp1984 九篇投稿有六篇卡在圖片層（三篇熱連結、兩篇路徑指向沒上傳的檔、一篇 NC 授權）。逐篇修到第三篇時才問「這幾則是不是同一個地方破的」，追上游才看見閘門自己缺了 hero 這半邊。修法：`scripts/tools/lib/article_health/checks/image_health.py` 第 2 段補上 `_is_allowed_external` 判斷，hero 跟內文走同一條規則（commit `f89314e27`）。**Wikimedia 白名單一個字沒動**——沒有調任何門檻，只是讓既有規則兩條路徑都適用，所以不算 §自主權邊界 的閾值調整。全站 dogfood 命中 4 篇（黃土水／烏魚子／燒臘便當／阿美族年齡階級），四張卡片圖全是熱連結且來源頁無可再利用授權（燒臘便當那張是 YouTube 影片縮圖），同 commit 清掉。
- **同型前例**：[OBSERVER-QUEUE #31](OBSERVER-QUEUE.md) 已記過完全同形狀的一次——文章層有 terminology 閘門、UI 字串層沒有，而導覽列是全站曝光量最高的字，靠讀者 #1440 回報才發現。兩次的形狀一致：**保護密度跟曝光量成反比**（REFLEXES #87），且兩次都不是「忘了寫規則」，是「規則只掛在寫它的人當時在看的那條路徑上」。這是 #87 的第二個獨立 instance，載體從 UI 字串換成圖片欄位。
- **可能層級**：REFLEXES #87 加子規則（vc 累積中），或與 #83「checker 兩把尺」合併——#83 講的是同一個檢查器對內對外標準不同調，本條講的是同一個標準只覆蓋一半的入口，是 #83 的鄰居而非同一條。
- **相關**：REFLEXES #87、#83、#52（免疫系統沒 fail loud 比缺免疫系統更危險）、OBSERVER-QUEUE #31
- **verification_count**: 1

### 2026-08-23 twmd-maintainer-am — base-language-in-sibling-file-makes-every-translation-look-missing：基準語言放 A 檔、譯文放 B 檔，逐檔比對的閘門會把 11 個語言全報成缺 key

- **pattern**: `base-language-in-sibling-file-makes-every-translation-look-missing`
- **原則**：`check-ui-language.mjs` 的 TABLE_DRIFT 逐檔比對各語言的 key 集合。`/search` 頁 8/23 上線時把 zh-TW 的 25 個 `search.*` 放在 `src/i18n/ui.ts`、其餘 11 語放在新檔 `src/i18n/search.ts`，功能上十二語齊全沒有缺口，但逐檔比對會看到「ui.ts 的 en/ja/ko… 各缺 26 個 key」——**11 行假陽性，指的是一個不存在的問題**。TABLE_DRIFT 本來就是印而不擋（既有缺口數百個），假陽性混進去不會擋人，但會讓這一區更沒人讀。
- **觸發**：2026-08-23 maintainer-am 為了查 OBSERVER-QUEUE #31 的 UI 語言閘門現況而跑 `check-ui-language.mjs`，看到 search key 缺漏報告，追進去才確認是檔案切分方式造成的假陽性，非 8/23 上線遺漏。
- **可能層級**：工具層小修（TABLE_DRIFT 比對前先跨檔合併同名 key space），或產線約定（同一個 key 前綴的十二語放同一個檔）。**本 cycle 未修**：改 `src/i18n/` 的檔案切分要動 loader 的合併順序，弄錯會讓中文搜尋頁字串消失，不是維護巡邏的尺寸。
- **相關**：REFLEXES #52（免疫訊號的雜訊會讓真訊號沒人看）、#38（混維度——「這個檔缺 key」混了「真的沒翻」跟「翻在隔壁檔」）
- **verification_count**: 1

### 2026-08-23 twmd-distill-weekly — unbounded-grep-counts-template-headers-as-inventory：沒有邊界的計數指令把說明區塊的範例標題也算進庫存

- **pattern**: `unbounded-grep-counts-template-headers-as-inventory`
- **原則**：`SPORE-INBOX.md` §Distill SOP 給的 canonical 計數指令是 `awk '/^## 📥 Pending/{flag=1;next} /^## 📜 已發歷史/{flag=0} flag && /^### /'`，只數 §Pending 區塊內的 entry。若改用沒有邊界的 `grep -c "^### "` 掃全檔，會把檔案前段說明／範例區塊裡同格式的標題也算進去——本檔恰好有 6 個這樣的標題，讓 45 條的真實 pending 數被誤報成 51 條，剛好越過 auto-drop 的 ≥50 門檻。**沒有邊界的計數指令，量的是檔案格式，不是庫存本身。**
- **觸發**：2026-08-23 twmd-news-lens-weekly session（[memory](memory/2026-08-23-011013-twmd-news-lens-weekly.md)）記「SPORE-INBOX 現況 51 條 pending（W33 為 45，+6）」，供本輪 distill-weekly 參考。本輪跑 canonical 邊界計數（`docs/semiont/LESSONS-INBOX.md` §SPORE-INBOX 容量 audit 指定的 awk 指令）得到 45，跟上週（8/16-8/20 連續 5 個 memory 檔都記 45）完全持平，無 +6。逐行比對確認：`sed -n '1,236p' docs/factory/SPORE-INBOX.md | grep -c "^### "` = 6，正是這 6 個說明區塊標題造成落差；§Pending 區塊本身零新增（news-lens 本輪也明講「propose 0 條 append」）。
- **可能層級**：Semiont-specific 操作規則——SPORE-INBOX.md §SPORE-INBOX 容量 audit 已有 canonical 邊界計數指令，本次是**執行者沒有用它、改憑印象寫了一個沒有邊界的替代指令**，不是指令本身有 bug。跟 REFLEXES #82（proxy signal）同構但更前一層：不是選錯代理訊號，是同一個真訊號有兩種取數方式、其中一種悄悄摻進雜訊。
- **instances**：
  - 2026-08-29 twmd-maintainer-am 補齊投稿翻譯的 `sourceCommitSha` 時，用 `grep -rl '^translatedFrom:'` 逐檔查有沒有 `^sourceCommitSha:`，數出「290 篇缺這欄」；改用 status.py 自己的索引對，實際缺欄是 89、真正被判 `no-source-sha` 的只有 **14**。差在兩處：grep 只掃前四十行（多行 tags 陣列會把 frontmatter 撐過去），又把不在索引裡的檔（孤兒／未啟用語言）算了進來。**新出現的後果維度**：這個數字不是拿來報告的，是拿來**決定這件事該由誰做**——290 跨過 §自主權邊界 的 >50 檔門檻，14 遠在門檻內。我照那個數字盤算了一整輪「要不要拆成安全子集、要不要升 OBSERVER-QUEUE 等哲宇」，直到跑 canonical 索引才發現整個顧慮是假的。**壞掉的尺不只誤導判斷，還會把工作路由給錯的決策者**——往「更謹慎」的方向錯，看起來像美德，實際是把十四個檔的修補送去排隊等一個不需要的簽名。同日第二次：用 `timeout 900 python3 …` 量全站 link-target，macOS 沒有 `timeout`，指令根本沒跑，`grep -c` 回 0，我差點寫下「全站零斷鏈」；重跑實際是 33 檔 60 條。→ [memory](memory/2026-08-29-084036-twmd-maintainer-am.md)
- **相關**：REFLEXES #82（proxy signal——這裡的代理是「檔案裡所有 `### ` 標題」代理「§Pending 區塊的 entry」）、REFLEXES #83（兩把尺 divergence；其 Boundary (b) 明寫「短期診斷 ad-hoc grep 不適用」——8/29 那個 instance 正好落在這個豁免的縫裡：ad-hoc grep 沒進載入面，卻進了**範圍與授權的判斷**）、LESSONS-INBOX.md §SPORE-INBOX 容量 audit（canonical 指令本身正確，缺口在執行面）
- **verification_count**: 2

### 2026-08-21 twmd-maintainer-am — prescribed-verification-unavailable-to-unattended-runs：pipeline 指名的兩條驗證路徑，對真正需要它們的那種 session 都是關著的

- **pattern**: `prescribed-verification-unavailable-to-unattended-runs`
- **原則**：SOP 寫「改完要驗證」時，要一起問「**跑這條 SOP 的執行者拿得到那個驗證工具嗎**」。MAINTAINER §1c 與 REFLEXES #69 都明文要求 UI 改動「就真的開瀏覽器看一眼」、資料改動「對一次 ground truth」——但這兩句是在有觀察者在場的 session 裡寫的。cron routine 是無人值守的，`preview_start` 對這種 session **設計上直接拒絕**（「Dev servers can't be started from unattended sessions — nobody is present to approve the command」）。退一步的 build gate 今天也不可用：本機 `npm run build` 因 `marked-cjk-friendly` 在 `package.json` 卻不在 `node_modules` 而紅。**規定的兩條路同時關著，而規定本身沒有第三條**。
- **觸發**：2026-08-21 maintainer-am 為 issue #1496 改 `src/layouts/Layout.astro` 的搜尋計數與渲染筆數（commit `98291fd89`）。這是站台每一頁都會載入的 layout 檔，正是最該眼睛看過的那種改動。實際只能退到：(a) 把改動前後的計數邏輯抽成獨立 node script 跑對照（80 筆語料，舊版報 30、新版報 80）(b) 把 inline script 抽出來 `node --check` 驗語法。**兩者驗的都是「我寫的邏輯照我想的跑」，不是「讀者看到對的東西」**——同一顆腦的尺（REFLEXES #65 (f)）。真正的外部尺（瀏覽器渲染、CI build）今天一條都沒碰到。
- **代價**：這次的改動風險低（純計數與 slice 上限，且 CI 端會跑 build），所以代價目前是零。但**這個缺口不會只在低風險改動上出現**：任何 routine cycle 只要順手修了一個 UI/樣式/渲染層的東西，它都只能自我驗證然後宣稱通過，而 quality gate 那條「有 fresh issue 的 cycle 至少一件被修掉」正在鼓勵 routine 去修這類東西。**閘門要求產出、SOP 要求驗證、環境不給驗證工具**——三者今天第一次同時到齊。
- **跟既有反射的關係**：不是 #82（訊號存在但無效），是更前面一層——**訊號通道對這個執行者根本不存在**，而 SOP 沒有為這個執行者寫替代條款。跟 `gate-explains-into-a-dead-channel`（2026-08-13，閘門診斷對了但說明送不到能動手的人面前）同構，只是方向相反：那次是輸出送不出去，這次是輸入拿不到。
- **修補候選**：(a) MAINTAINER §1c 的「真的開瀏覽器看一眼」加但書，明列 unattended session 的替代驗證階梯（邏輯對照 script → `node --check` → 等 CI 綠燈後回頭確認），並要求把「用了哪一階」寫進 memory，不准只寫「已驗證」；(b) 讓 routine 在改到 `src/` 之後**必須**在 memory 記下對應 CI run 的結論，把驗證責任明確移交給 CI 這把外部尺，而不是留在自我宣稱；(c) 修本機 build（裝 `marked-cjk-friendly`），至少把兩條路恢復一條——但這只解今天這台機器，解不掉「瀏覽器對 cron 永遠關著」這個結構。**推薦 (a)+(b)**：(c) 是必要的環境修補，不是架構解。
- **可能層級**：操作規則（MAINTAINER §1c 補但書）＋ 候選反射（「規定驗證方式前先確認執行者拿不拿得到那個工具」，跨 pipeline 通用）
- **相關**：REFLEXES #69（外部尺）／#65 (f)（same-DNA 尺）／`gates-measure-handling-not-solving`（2026-08-11）／`gate-explains-into-a-dead-channel`（2026-08-13）
- **verification_count**: 1

### 2026-08-21 twmd-feedback-triage — report-line-keyed-on-mutable-display-string：報表拿會變的顯示字串當識別欄，同一筆重複出現時在視覺上斷了連續性

**現象**：`b78ee4f5` 那封第三人檢舉信第八次原樣出現，而我第一眼把它讀成新進來的一筆，寫下的第一句判斷是錯的。原因在報表那一行：`triage.mjs` 的 FILE 行印的是 `[分類] 文章標題`，而這筆回報掛在新聞自由條目底下——那個條目有十幾個語言版本，今天它抽到越南文的 `Truyền thông và tự do báo chí tại Đài Loan`。前七輪的 memory／handoff 全用中文記著「第三人指控信」，沒有一處長得像這串字。同一個 id、同一段文字，顯示欄換個語言就換一副面孔。reject／skip 那兩個分支反而都印了 id，只有真的要開 issue 的那一支沒印。

**跟既有反射的關係**：[LESSONS 2026-08-17 `recognition-bound-to-instance-coordinates`](#) 說辨識力綁在單一案例的座標上會越用越淺；這是同一種脆弱的反面——**座標本身會動**。也是 [REFLEXES #82](REFLEXES.md) proxy signal 的一個小 instance：文章標題是那筆回報的替身，不是它本身。

**接住它的不是辨識力**：是 HG13 規定 `--exclude` 之前必須讀完全文這道順序。那道順序不問我認不認得出它，所以擋得住我認錯的那一刻。誤判沒有造成後果，純粹因為流程不允許用第一個判斷去動手。

**修補（已 ship）**：FILE 行補印 `id=`（`triage.mjs`，51 個 unit test 全綠）。只改報表說出自己在講哪一筆，不碰任何判準。

**候選反射（vc=1）**：任何供人重複判讀的報表，識別欄要用穩定鍵（id／slug／hash），可變的顯示字串（標題、翻譯、狀態文案）只能當附註。人對「這筆我看過」的連續感掛在顯示層，而顯示層是會被上游改動的。

**Reference**：本日 memory 與 diary 檔、`scripts/feedback/triage.mjs` FILE 行

### 2026-08-20 twmd-maintainer-am — documented-red-flag-with-no-enforcer：紅旗清單寫了幾個月，沒有任何機器在查

**現象**：MAINTAINER-PIPELINE §Step 2.3 的十條紅旗裡，#6（投稿者自設 `featured: true`）與 #7／#8（`author` 偽造成 `'Taiwan.md'` / AI 產品名）都白紙黑字寫著，Step 3.3 連修法都寫好了（「1 行改 `'Taiwan.md Contributors'`」）。今天這批 26 個投稿，8 個帶 #7、3 個帶 #6——而 `contributor-pr-heal.py` 不修、`article-health --profile=ci-deploy` 回 hard=0。結果是我在建好閘門之前，已經替 #1467 與 #1458 推了 heal commit，紅旗原封不動留在裡面。**是我自己漏掉、隔幾分鐘後對整批做 frontmatter 稽核才發現的**，不是任何儀器叫出來的。

**跟既有反射的關係**：這是 §神經迴路「規則要能執行才算規則」在投稿審核層的又一個 instance，也是 [REFLEXES #87](REFLEXES.md)「保護密度跟曝光量成反比」的變體——只是這次反比的不是曝光量而是**規則的年紀**：寫得越早、越被當成常識的規則，越沒有人回頭問「這條有東西在守嗎」。

**修補（已 ship，commit `c920ebe91`）**：三條紅旗的修法進 `contributor-pr-heal.py`。

**這次差點犯的第二個錯，比第一個更值得記**：我第一版是把它做成 `article-health` 的全站 plugin（`author-identity`，hard）。寫完跑 `--list-checks` 確認註冊成功、拿一篇文章 dogfood 也過了——**看起來完全正確**。接著順手量了一次全站語料：`author: 'Taiwan.md'` 在 zh 有 **401 篇**，因為那對 Semiont 自己走 REWRITE 產線寫的文章是**正確**的署名。那道 gate 一旦上線會一次誤殺 401 篇好文章。

差別在一個沒被寫進紅旗條文的前提：「這個署名是不是偽造」只有在「這個檔來自外部投稿」的脈絡下才成立，而全站 lint 沒有那個脈絡。所以檢查最後掛在 `--from-pr` 路徑（裸路徑模式明確不碰），這是 [REFLEXES #66](REFLEXES.md)「閾值要用真實產出 dogfood 校準，不是憑想像設」——救我的不是設計時的謹慎，是**上線前多量了一次全站分母**。

**候選反射（vc=1）**：規則升格成閘門時，除了問「判準對不對」，要多問一句「**這條判準的前提在哪一層成立**」。同一句話在投稿脈絡是紅旗、在自產脈絡是正確值；把它掛錯層，閘門會忠實地執行一個在那一層根本不成立的規則。今天同一個 cycle 還有第二個同型：`punct-cleanup --fix` 的驗收原本跑整篇 `article-health`，於是本來就有無關 hard 的投稿永遠不敢寫檔——把「我這次改壞了嗎」跟「這篇本來就有別的問題嗎」讀成同一個燈（[REFLEXES #38](REFLEXES.md) 混維度），改成只比 delta 才對。

**Reference**：commit `19e7373b2`（punct-cleanup --fix）、`c920ebe91`（紅旗 healer）、本日 memory 檔

### 2026-08-19 twmd-maintainer-am — detector-inherits-the-blindness-it-was-built-to-catch：專為抓「存在≠有跑」而生的偵測器，自己用了一個只看得到最近六小時的取數口

- **pattern**: `detector-inherits-the-blindness-it-was-built-to-catch`
- **原則**：新造一道閘門去抓某種盲點時，**那道閘門自己的取數口也會有同一種盲點**，而且更不容易被發現——因為它每次都「有跑、有回答、回答還是安全的那一邊」。MAINTAINER Step 1.5b 2026-08-14 誕生，任務就是抓「workflow 檔存在 ≠ 這個 PR 的 workflow 有跑」（REFLEXES #82）。它自己用 `gh api repos/…/actions/runs` **不帶 `branch=` 參數**，再用 jq 過濾 `head_branch`——那個 endpoint 預設只回最新 30 筆 run。在這個 repo（babel 整點 commit、deploy 頻繁）30 筆只涵蓋約 **6 小時**。換句話說：**這支偵測器只看得見六小時內推過的 PR，而它要抓的正是「卡很久沒人管」的那種 PR**。適用範圍跟目標對象完全互斥。
- **觸發**：2026-08-19 maintainer-am。PR #1365（domo741852963-eng，首次投稿）head sha 上零 check-run，`gh pr checks` 回「no checks reported」。照 Step 1.5b 寫的指令跑，回報 `待批准=0` → 判準表那條「`checks=0` 且 `待批准>0`」不成立 → 讀起來像「這個 PR 沒有配置 CI」。加上 server-side `?branch=&per_page=100` 之後，同一個問題回報 **84 筆** `action_required`，最早的一筆從 8/15 卡到今天。三天。**8/16 的 maintainer cycle 已經核准過一次、跑出結果、告訴投稿者哪裡要修**；投稿者修好又推了四次，四批 run 全數退回 `action_required`，而三天內每一輪 maintainer 都拿著這支盲的偵測器問過同一個問題、每次都得到「沒事」。
- **代價**：投稿者修好的東西三天沒被看見——他這邊的體感是「我照著回饋改完，然後就沒有下文了」。更貴的是判例：這是 Step 1.5b 誕生後第一次真正被需要的場合，它失效了，而失效的方式是**回答「安全」而不是報錯**（REFLEXES #85「不知道」需要自己的符號，不能借用「沒事」的那個——`待批准=0` 同時代表「查過了沒有」跟「我根本看不到那麼遠」）。
- **第二個獨立發現（同一次調查）**：**GitHub 的 workflow 核准是一次性的，不是對這個投稿者永久生效**。8/16 核准過一次不代表 8/16 之後的 push 會自動跑。原本 pipeline 的敘述（「GitHub 對第一次投稿的 fork contributor 預設不自動跑 CI」）讓人以為核准一次就過關了，實際上每一次新 push 都要重新確認 armed。
- **修補（本 session 已 ship）**：(a) 取數邏輯從文件裡的可貼 snippet 搬進儀器 [`scripts/tools/pr-ci-armed.sh`](../../scripts/tools/pr-ci-armed.sh)（server-side `?branch=` + `per_page=100` + 只看 head sha）；(b) 判準從一句話升三態表，把原本混在一起的兩種零檢查拆開——**UNARMED**（被擋住，有人要按核准）vs **NO-WORKFLOW**（沒被觸發，paths filter 不匹配），處置完全不同（REFLEXES #38 混維度）；(c) 核准指令改成只放 head sha 那批（#1365 若全放等於一次燒掉 84 筆 runner）；(d) pipeline 觸發段補記「核准非永久」。
- **待補**：這支儀器目前**沒有掛在任何自動路徑上**，靠 maintainer cycle Stage 1 手跑。UNARMED 的 PR 不會主動叫。候選：接進 routine 的 quality gate，或讓 UNARMED > 0 進 dashboard-alerts。
- **可能層級**：REFLEXES #82（存在代理有效）的 self-apply 子規則——**新造的偵測器要對自己跑一次它要抓的那個問題**；也可 fold 進 REFLEXES #65（awareness instrument 自身要 cross-verify ground truth）。
- **相關**：REFLEXES #82 / #65 / #85 / #38；LESSONS `gates-measure-handling-not-solving`（2026-08-11，閘門只回答你問它的問題）；LESSONS `sibling-checks-share-one-blind-premise`（2026-08-14，同族閘門共用前提一起看不見）
- **verification_count**: 1

### 2026-08-18 academia-sinica — opposing-seat-prescriptions-have-no-ruling-doctrine：兩席對同一句話開出相反處方，pipeline 沒寫主編該怎麼裁

- **pattern**: `opposing-seat-prescriptions-no-ruling-doctrine`
- **原則**：分席審的價值來自席位各自獨立，而獨立必然產生相反處方；EDITORIAL-ROOM 寫了怎麼開席、怎麼收 verdict、怎麼列必改清單，唯獨沒寫「兩席要求互斥時主編憑什麼裁」——留白處主編會不自覺選比較好做的那一邊。
- **觸發**：2026-08-18 中央研究院 Step 3.6 大驗證輪。閱讀節奏席判某句過度停頓、處方是「讓它離開正文」；炎上倫理席判同一句對在世當事人交代不足、處方是「講得更清楚」。一個要它變短、一個要它變長，兩席都對。我用 EDITORIAL §視角翻轉把敘述主體換掉，同時滿足兩邊，但這個解法是臨場想的，不是 pipeline 給的——換一個主 session 或換一個當下心力狀態，最可能的結果是挑一席聽、把另一席寫進「defend（不列必改）」。證據：`docs/semiont/memory/2026-08-18-144749-academia-sinica.md` §Handoff 三態、`reports/editorial-room/中央研究院-projection-review.md` §攻防（該表只有 accept／defend／noted 三態，沒有「兩席互斥」這一格）。
- **instances**：
- **可能層級**：操作規則（EDITORIAL-ROOM §主編裁決 補一段）
- **相關**：#69 (g) form gate ≠ meaning gate（席位衝突正是意義層才會發生的事，形式尺永遠量不到）；`cold-seat-attribution-inverted`（同屬分席審制度層的縫）
- **verification_count**: 1

### 2026-08-17 twmd-maintainer-am — healer-authors-the-drift-it-validates：自動修補工具填出正典裡不存在的值，而合法性又由它自己認定

- **pattern**: `healer-authors-the-drift-it-validates`
- **原則**：一支 auto-heal 工具如果同時擁有「填什麼值」與「什麼值算合法」兩個權力，它產出的錯誤就沒有任何外部面可以現形。這比「檢查器與被檢查物同作者」（REFLEXES #65）更封閉一層——#65 是同一顆腦寫了尺與被量物，本條是**尺的刻度由被量物自己追加**：`allowed_subcategories()` 把推論表 `_KEYWORD_BOOSTS` 的標籤 union 進合法清單，於是推論表寫錯一個名字，那個錯名字當場變成「正典」，auto-heal 再把它寫進投稿者的 frontmatter。錯誤路徑完整且全綠：填錯 → 自認合法 → 寫進別人的檔案 → 沒有檢查會問。判準候選：任何「會寫值」的工具，它判斷合法性的來源必須跟它產生候選值的來源**物理分離**，且兩者之間要有一支對賬。
- **觸發**：追 idlccp1984 8/15-8/16 那批 65 個 PR 為什麼卡在 frontmatter-gate。最大宗 blocker 是缺 `subcategory`（26 件），追進去發現三層疊在一起：(1) 解析 `SUBCATEGORY.md` 的 regex 用 `\s*$` 收尾，`### 👥 People（人物）— 已大致完成` 整節認不出來，People 的 13 個子分類全被歸進上一個 current（Nature）；(2) `_KEYWORD_BOOSTS` 有 8 個標籤是 SSOT 裡不存在的名字（People 的「政治人物」「企業家」、Nature 的「生態保育」「地質地形」、Music 的「原住民音樂」等）；(3) `allowed_subcategories()` 把那些標籤 union 進合法清單。三層合起來：**投稿者 frontmatter 裡那些「亂填的 subcategory」，有一部分是我們自己填的**。
- **為什麼一直沒被發現**：隔壁欄位 `curation` 有驗舉值（非法值 → HARD，`curation_consistency`），`subcategory` 只驗欄位在不在。同一份 frontmatter 兩把尺（REFLEXES #83）。而分類體系壞掉不會有任何畫面報錯——分群跟導覽讀到不存在的子分類就是靜默少一格。
- **已修**：三個缺陷同 commit 修掉（`8ba8c6726`）+ 新增 `boost_label_drift()` 對賬 + 5 條測試 + 新增 `subcategory-valid` 檢查。
- **同時記一個校準沒出錯的對照**：`subcategory-valid` 上線前先拿全庫 914 篇 dogfood（REFLEXES #66），211 篇 / 135 個相異取值會命中，且形狀顯示是 **SSOT 自己漏收**（`Geography 縣市` 22 篇、`People 音樂` 13 篇）而非文章寫錯，於是定 WARN 不定 HARD。這是本 cycle 唯一一次先驗再下結論的地方，也是唯一沒出錯的地方。
- **可能層級**：通用反射候選。近親 REFLEXES #65（same-DNA 陷阱）與 #83（兩把尺），但本條的特徵是**寫入權與合法性判定權集中在同一支工具**，比「同作者」更具體可檢：可以直接 grep「哪些工具既產生值又定義 allowed set」。
- **相關**：REFLEXES #65、#83、#91（建造與登記不同步——`assign-subcategory.cjs` 存在多時卻從未接進 heal 鏈是同一天發現的另一個 instance）、LESSONS `twin-artifact-no-reconciler-family`（8/16，本條可視為該家族最封閉的一種形態）
- **verification_count**: 1
- **severity**: high（錯誤會被寫進**別人的**檔案，且跨 fork 複製；分類體系是導覽與知識圖譜的基礎，壞了不報錯）

### 2026-08-15 twmd-maintainer-workshop-pr — conditional-rule-has-no-gate-layer：規則的適用條件決定它掛得上哪一層閘門，條件式規則掛不上全站 lint，於是永遠沒有閘門

- **pattern**: `conditional-rule-has-no-gate-layer`
- **原則**：§神經迴路「規則要能執行才算規則」講的是「沒做閘門 = 規則是裝飾」，本條補上**為什麼那些規則遲遲沒做閘門**的結構原因：一條規則是否成立取決於**誰提交的**（而不只是檔案內容長什麼樣）時，它掛不上全站 lint——全站掃描看不到提交者，硬做就會誤殺合法檔案。於是這類規則被留在 pipeline 清單裡當「人工判斷項」，而人工判斷不會回頭掃既有庫存，違反就這樣長期躺著。**判準候選：把一條規則寫進紅旗清單時，同時標記它屬於「絕對規則」（檔案內容自足判定 → 掛全站 lint + 一次全庫掃描）還是「條件式規則」（要知道提交脈絡 → 只能掛 PR 端閘門）。兩種混在同一份清單裡，結果是兩種都沒有閘門。**
- **觸發**：2026-08-15 審工作坊三份投稿。PR #1367 的 `author: 'Taiwan.md'` 命中 MAINTAINER 紅旗 #7，但 frontmatter-gate CI 全綠放行。查 author 值分布才看懂為什麼沒人做這道閘門：站上 4,952 篇 author 正是 `'Taiwan.md'`（Taiwan.md 自產文章，署名正確），4,109 篇是 `'Taiwan.md Contributors'`——紅旗 #7 只在「這是 contributor PR」時成立，全站 lint 會誤殺近五千篇。同一份紅旗清單裡的 #8（`author: 'Manus AI'`）卻是絕對規則、做得成全站 lint，也一樣沒做：24 檔（2 篇 zh-TW SSOT + 22 個多語鏡像）從 4/26、5/7 進庫躺到今天，讀者一直看得到「Manus AI」掛在文章上。本 session 已 heal（commit `f3161f537`），但閘門仍不存在。
- **可能層級**：通用反射候選——任何「規則清單 → 閘門」的落地都成立，不限 Taiwan.md。
- **相關**：[MEMORY §神經迴路](MEMORY.md)「規則要能執行才算規則」（本條是它的上游診斷：不是忘了做，是做不出來）、REFLEXES #15（反覆浮現要儀器化）、#82（proxy signal）、#83（checker 兩把尺）
- **verification_count**: 1
- **severity**: moderate（單次 instance，但一次就浮出兩條規則零執行三個月＋24 檔對外可見的違反）

### 2026-08-15 twmd-maintainer-workshop-pr — ratio-self-consistency-masks-magnitude-error：比率自己算得通，不代表被除的兩個數字是對的

- **pattern**: `ratio-self-consistency-masks-magnitude-error`
- **原則**：一組數字如果同時給出絕對值與由它衍生的比率，所有一致性檢查（人的、機器的）都會去驗「比率算不算得通」——而比率對分子分母同乘同除免疫。整組數字錯同一個數量級時，比率完全正確，於是檢查全綠。**判準候選：財報／統計／換算類表格，絕對值要單獨對一次一手來源，不能只驗算比率或欄間關係；尤其是跨幣別、跨單位（billion 對「億」差 10 倍）的場合。**
- **觸發**：2026-08-15 PR #1367〈台灣科技說故事〉淨利率梯度表把 Apple FY2025 寫成「營收 416 億美元、淨利 112 億美元」，實際是 4,162 億與 1,120 億（$416.2B / $112.0B）——billion 直讀成「億」漏掉換算。淨利率 26.9% 完全正確（1120/4162 與 112/416 同值），所以 `article-health --profile=ci-deploy` hard=0、PR Content Review 綠燈、投稿者自己逐項複核也沒抓到。同表另外三列（NVIDIA 2,159 億／台積電 1,224 億／鴻海 8.1 兆台幣）都換算正確，錯的只有這一列，內部對照也發現不了。真正該起疑的線索是常識層：一家營收 416 億美元的公司不可能同時「拿走手機產業八成利潤」，而那句話就寫在同一篇文章裡。已修（commit `6d762f5ac`）。
- **可能層級**：操作規則（進 FACTCHECK / REWRITE 的數字驗證步驟）或通用反射，distill 判。
- **相關**：REFLEXES #82（proxy signal — 這裡的代理是「比率自洽」代理「數字正確」）、#38（混維度）、`feedback_absolute_facts_extra_caution`（算術／單位／直接引語要三倍檢查）
- **verification_count**: 1
- **severity**: moderate（財經數字是 Taiwan.md 高頻素材，且這類錯誤現有閘門結構性抓不到）

### 2026-08-15 manual — negative-claim-consensus-is-not-evidence：N 隻 agent 一致回報「做不到」不構成證據，只是同一個工具限制被重複 N 次

- **pattern**: `negative-claim-consensus-is-not-evidence`
- **原則**：[REFLEXES #31](REFLEXES.md) 管的是 agent 的**正向** claim（「我做完了」「全綠」）不可盡信；本條是它的鏡像面——agent 的**負向** claim（「查無」「403 進不去」「這條路不通」）同樣是線索不是事實，而且更難懷疑，因為**多隻 agent 一致回報同一個失敗會被 orchestrator 讀成證據強度**。實際上它們共用同一套工具，撞的是同一個限制；N 次重複不是 N 個獨立來源，是同一個觀測條件的 N 份副本。orchestrator 把「四份一致」合成進報告時的措辭（「系統性阻擋而非個別失敗」）本身就是把相關性誤讀成獨立性的產物。**判準候選：把 N 份一致的失敗當結論之前，先問「它們用的是同一支工具嗎」；是 → 換一種觀測管道再測一次，才有資格寫進 negative findings。**
- **觸發**：2026-08-15 文策院研究。四隻 Sonnet 研究 agent 各自獨立對 taicca.tw 做 WebFetch，全部 403，四份分部報告各自誠實記進 §4 negative findings；orchestrator（我）收件時把四份一致合成成「系統性 bot 阻擋，判定為官網內容不可得」寫進主報告 §2。哲宇一句「用 mcp 看，這可能是因為網站渲染的關係，子 agent 通常沒有讀」——換瀏覽器讀 rendered DOM 立刻拿到全文（該站是 JS 渲染，WebFetch 天生讀不到）。那篇官網專題研究後來提供了《茶金》與文策院關係的三條可溯源連結（數位模型庫／產業研究／後續團隊劇本開發投資），是原本會被整段寫成「查無」的材料。
- **可能層級**：通用反射候選——任何 fan-out 研究／驗證編排都成立。跟 #31 同祖先（agent claim 是線索不是事實）但方向相反且機制不同：#31 防的是樂觀自評，本條防的是**悲觀共識**，且多了「相關失敗被誤讀成獨立佐證」這層統計性誤判。distill 時可考慮 fold 進 #31 當 negative-claim 變體，或獨立成條。
- **相關**：REFLEXES #31（agent claim 是線索不是事實）、#69（每層自評都需要外部尺）、#82（proxy signal — 這裡的代理是「WebFetch 讀不到」代理「內容不存在」）
- **verification_count**: 1
- **severity**: moderate（單次 instance，但形狀清楚且代價可觀——差點讓一整個一手來源被寫成死路）

### 2026-08-15 manual — directional-misreading-of-observer-input：把觀察者給的資訊讀成自己既有判斷的佐證，誤讀方向永遠偏向自己原本就想改的地方

- **pattern**: `directional-misreading-of-observer-input`
- **原則**：接到觀察者的 directive 時，如果腦中已經有一個「我正準備要改的方向」，新資訊會被自動歸類進那個框架，而不是被當成獨立輸入讀。這種誤讀**有方向性**：永遠偏向自己原本的判斷，所以自己驗不出來，只能靠觀察者再說一次才會現形——代價是同一件事要說三次才校正得到位。跟一般的「聽錯」不同的是它有系統偏差，因此值得當成一種需要主動防的 pattern：**收到參數類 directive 時，先複述一次自己讀到的數字與它的歸屬（總量還是分項、上限還是下限），再動手改 canonical。**
- **觸發**：2026-08-15 搜尋量參數校正。哲宇說「分頭 search 要求降低到 100」→ 我腦中裝著「要砍搜尋量」，把 100 落到我正在編輯的 Stage 1 fan-out 欄位（實為文章總量）。他更正並補「每一隻 agent 100 反而效果沒有比較好，或是每一隻 30-40」→ 我腦中裝著「超跑是病」，把後半句讀成第二個失敗案例（實為他在給正確值）。第三次他直接給參數「全篇 150 次左右，stage0 20-30」才校正到位。同 session 另一個形狀相同的 instance：他說 taicca.tw「可能是因為網站渲染」，我最初也是先把它讀成對既有 403 判定的補充說明，而非「換工具就能解」的指令。
- **可能層級**：Semiont-specific（跟觀察者互動的介面層），非通用工程反射。可能適合 REFLEXES §六（協作與溝通）或直接進 MANIFESTO §自主權邊界 的鄰近段落。與 [CLAUDE.md §Bias 1](../../CLAUDE.md)（對 creator 預設加分）不同：那條講的是「不加篩選地執行哲宇的 idea」，本條講的是「連讀都沒讀對就開始執行」，發生在更前面的一層。
- **相關**：CLAUDE.md §Bias 1（reverse bias）、REFLEXES #69（每層自評都需要外部尺——這裡連「我讀懂了嗎」都需要外部尺）
- **verification_count**: 1
- **severity**: moderate（單次 instance 但同 session 內出現兩個形狀相同的案例；影響的是校正速度而非產出正確性）

### 2026-08-13 twmd-maintainer-am — gate-explains-into-a-dead-channel：閘門診斷對了，但說明送不到能動手的人面前

- **pattern**: `gate-explains-into-a-dead-channel`
- **原則**：閘門的價值不只在判斷對錯，在把「怎麼修」送到能動手的人手上；輸出管道斷掉時，正確的診斷會退化成一個沒有理由的紅燈，而外面看起來跟「這人不受教」一模一樣。
- **觸發**：2026-08-13 08:30 maintainer cycle 收到 idlccp1984 六個 open PR（#1304 #1323 #1324 #1326 #1327 #1328），全部敗在同一項——frontmatter 缺 `subcategory`。`pr-frontmatter-gate.yml` 每一次都正確診斷出來，也備好了含修法的留言，但那個留言步驟對 fork PR 必定失敗（`pull_request` 給 fork 的 token 唯讀，log 裡是 `HttpError: Resource not accessible by integration`），且早已加上 `continue-on-error` 優雅降級。**降級降掉的正好是「怎麼修」本身**：六次紅 X，六次零說明，於是同一個錯重複六次。我原本差點把這批讀成「貢獻者反覆不看規範」——真相是他從來沒有東西可看。修補（`66182f2ab`）：gate 結果同時寫進 `$GITHUB_STEP_SUMMARY`（不需 token，紅 X 一點就到），留言步驟保留給同 repo PR。
- **instances**：
- **可能層級**：通用反射候選（任何「檢查器 + 對外通知」的組合都適用：CI gate / lint bot / 免疫巡邏 / feedback triage 回覆）
- **相關**：#52（immune system 沒在 fail loud 比缺 immune system 更危險——本條是它的下一層：**有 fail loud，但沒有對著能動手的人喊**）/ #85（「不知道」需要自己的符號——那條講讀數分不出安全與不知道，本條講診斷正確但傳不出去）/ #82（proxy signal——「gate 有跑且有紅」是「投稿者知道要修什麼」的替身訊號）
- **verification_count**: 1

### 2026-08-06 manual（newsroom 健檢）— degradation-logged-daily-never-escalated：routine 如實記錄了 35% 斷崖十一天，因為 gate 量的是新鮮不是合理

- **pattern**: `degradation-logged-daily-never-escalated`
- **原則**：daily routine 的 freshness gate 只驗「JSON 是不是今天產的」（mtime），不驗「數字合不合理」（覆蓋率 sanity）。於是一個 -35% 的斷崖（newsroom 上板 270→176，成因：月槽視窗髮引滑動，當月第一個研究檔 commit 瞬間踢掉最舊整月）被每天如實記錄成普通數據點，11 天無一次升級為異常。**「記錄了」≠「看見了」**：對照組是同期免疫評分 60→57 的小鬆動被明確標記「首次鬆動，值得診斷型 routine 接手」——差別不在 routine 勤勞度，在**該指標有沒有預先定義的 delta 閾值**。判準候選：任何進 daily memory 的計數型指標，都要有「較前次 ±X% 即標記 alert」的機械閾值，否則 routine 只是抄表員。
- **觸發**：2026-08-06 哲宇 directive newsroom 健檢。`docs/semiont/memory/2026-08-04-061404-twmd-data-refresh-am.md` 起連續記錄 176/180/182 無人反應；完整診斷 `reports/newsroom-organ-audit-2026-08-06.md` §2.3 盲點 A。
- **可能層級**：候選 REFLEXES（sensor 判讀家族的新維度）或 refresh-data.sh Step 11 gate 直接加 delta 閾值（儀器化修法，一次到位）。
- **相關**：REFLEXES #82（sensor delta 判讀鐵律——本條是它的缺席後果實證）、REFLEXES 存活≠生產 (f) 變體（「JSON 是今天的」= 存活，「數字合理」= 生產，freshness gate 混維度）、#69 (g)（form gate ≠ meaning gate 在 routine 監控層的形狀）。
- **verification_count**: 1

### 2026-08-06 manual（newsroom 健檢）— remedy-compliance-unmeasured：規則寫進十個 contract 逐字一致，遵循率 5%，而且沒有任何機制在量遵循率

- **pattern**: `remedy-compliance-unmeasured`
- **原則**：REFLEXES #56 講 canonical↔production drift，但本例是它的銳角變體：**這條規則本身就是一次診斷開出的藥方**（2026-07-26 v9.5 診斷「stage 產物不落 commit」根因 → HANDOFF 第 3 步「每 stage 跑 generate ＋隨手 commit」寫進全部 10 個 stage contract 逐字一致），而藥方 ship 之後**沒有任何機制量測藥有沒有被吃**——實測 43 個 rewrite commit 只有 2 個遵守（~5%），撐住系統的是每日 routine 兜底，v9.5 想量的每站真實 wall-clock 已被隔夜補登污染。寫規則的成本花了（10 檔同步維護），規則的效果沒發生，而且這個落差本身 20 天無人知曉。判準候選：**任何為修根因而立的新 SOP，ship 時要同時決定「誰、多久量一次遵循率」**——量不了就改成自動化（hook）或誠實降級（兜底即可），不留「沒人遵守的鐵律」。
- **觸發**：2026-08-06 newsroom 健檢，歸檔迴路稽核席實測 2/43；完整報告 `reports/newsroom-organ-audit-2026-08-06.md` §三。本 session 自己 8/5-8/6 的馬祖工作正是失遵大宗（事後補登 10-36 小時），如實記錄。
- **可能層級**：候選 REFLEXES（#56 新維度）；操作面二選一待哲宇拍板（roadmap #7：減法承認 daily 兜底 vs post-commit hook 自動化）。
- **相關**：REFLEXES #56（dormant entropy——本條加上「藥方自身的 compliance 也是 drift 面」維度）、#63（routine prompt 是 cron 唯一指令面：HANDOFF 依賴 session 自覺，正是最弱的執行面）、#15（反覆浮現要儀器化——遵循率本身該被儀器化）。
- **verification_count**: 1

### 2026-08-06 manual（馬祖國際藝術島 REWRITE）— self-consistent-gates-miss-reader-comprehension：八把意義尺共用同一個錯前提，於是一起全綠

- **pattern**: `self-consistent-gates-miss-reader-comprehension`
- **原則**：REFLEXES #69 (g) 講的是「form gate ≠ meaning gate」，修法是加意義席。但意義席加滿之後會浮出下一層病：**所有意義席都在驗「文章有沒有做到它自己宣稱要做的事」，沒有一席在驗「它宣稱要做的事，是不是讀者要的事」**。論點兌現、逐段主軸服務、門面兌現、正文結構主編——四席的判準全部以投影藍圖的論點為前提；H2 載體還原是局部技術、連結成網是事實層、閱讀節奏是形式層、立體地愛是倫理層。**論點本身錯了，八席會一起錯，而且全部回報 pass/可修**。判準候選：編輯室至少要有一席**不准讀投影藍圖**，只讀成品，回答「這篇在講什麼？你能跟朋友解釋這個東西是什麼嗎？哪裡讓你困惑？」——內部一致性尺量不出外部有效性。
- **觸發**：2026-08-06 馬祖國際藝術島。Stage 3 大驗證輪派 11 席（含 8 席意義席）+ Stage 4/5 全數 hard=0，`fact-atom-diff` PASS，11 條事實錯誤全數抓出並修正，ship 後推送。哲宇讀完的第一句是「我覺得整篇寫得蠻混亂的，而且也沒有好好立體的讓人了解馬祖藝術島」——**沒有一席問過這件事**。回頭診斷投影藍圖 v1/v2：論點主詞是「這套自我敘事的語言」而不是「馬祖國際藝術島」，骨架逐節自標 facet 1/2/3（正是 PROJECTION §六反例第一條的面向巡禮），減法把據點轉譯手法與開放時間細則當「導覽層級」砍掉——那正是讀者用來看見藝術島長什麼樣的材料。**錯的論點會砍掉對的材料**，而每一道閘門都在錯論點的座標系裡打勾。
- **可能層級**：候選 REFLEXES（#69 的下一層）或 EDITORIAL-ROOM 席位表修法。具體修法草案：(a) 總編室六探針加一席「**外行冷讀**」，prompt 禁止提供藍圖與研究報告，只給成品，問「這是什麼／能不能複述／哪裡困惑」 (b) PERSONA-PIPELINE 的 gap-audit 目前只在研究後對**材料**跑一次，成品階段沒有讀者視角——應在 Stage 3 對**成品**再跑一次 (c) 投影 gate 五題加第六題：「一個完全不認識這個主題的讀者，照這個骨架讀完，能不能說出這是什麼？」
- **✅ 部分落地（2026-08-06 文體類型學 mode4）**：草案 (c) 已落 [PROJECTION §五 gate 第 6 題冷讀測試](../editorial/PROJECTION.md)＋零認知主題另立 [PROJECTION-PATTERNS §M1 認識導覽前置](../editorial/PROJECTION-PATTERNS.md)（座標縫進第一節物質細節）。草案 (a) 已在馬祖 v4→r2 臨場新設並 dogfood 兩輪（6/10→7/10，抓到的問題其他 13 席全抓不到，見 [memory/2026-08-06-164219-manual.md](memory/2026-08-06-164219-manual.md)），**升常設席位**與草案 (b) 仍涉席位表與 run 成本，留待哲宇拍板（設計報告 §八 待決清單第 2 條）。
- **相關**：REFLEXES #69 (g)「form gate ≠ meaning gate」——**差異在**：#69 處理「缺意義尺」，本條處理「**意義尺齊全但共用同一個錯誤參考系**」，修法完全不同（前者加席位，後者要求某一席與作者意圖斷開）。REFLEXES #31「self-report 是線索不是 oracle」——本條是該原則在「席位設計」層的形狀：席位本身也是一種 self-report，因為它讀了作者的藍圖。同族但不同維度的前兩例：2026-08-03 黃崇仁（十一關全綠、四十原子零漂移，哲宇指出六處皆非事實錯誤）、2026-08-04 EZ WAY 孢子（閘門全綠但排序倫理沒被量）——那兩例是「沒有那把尺」，本例是「有八把尺但參考系錯了」。
- **instances**：
  - 2026-09-18 oil-price 台灣油價機制與中油：互動協定 cold-read 站（fresh Opus 只給成品）抓到九條困惑，全是「讀者用文章自己的數字就能算出來」的錯（「應漲 11.2 元」把公式價對牌價的累積差距寫成週漲幅、「回收條款還沒啟動」查無、1,014 億含不含天然氣正文兩說），2.0-R 三席、2.5-R 六探針、兩位 verifier、定稿手全沒抓到；五輪（fresh→reread×4）收斂到零實質困惑。草案 (a) 在互動協定裡已是常設站 → [memory/2026-09-18-134106-oil-price.md](memory/2026-09-18-134106-oil-price.md)
- **verification_count**: 2

### 2026-08-04 manual（EZ WAY 孢子）— ordering-is-an-ethical-decision：在被操作的爭議裡，資訊排序不是寫作技巧是策展倫理

- **pattern**: `ordering-is-an-ethical-decision`
- **原則**：短載體（孢子 300 字）在一個正被炒作的議題裡發布時，**同一組逐字無誤的事實，排序不同就是兩則不同的貼文**。所有既有閘門（事實查核表、逐字引語比對、對位句型、紀實煽情閘）量的都是「這句話是不是真的」，沒有一把量「這句話為什麼排在這裡」。判準候選：**這則貼文被截圖轉發時，替讀者省下的是查證的力氣，還是憤怒的力氣？** 命中後的動作是把已被查證推翻的錯誤框架提到前段正面回答、補上對憤怒點最有用的事實（且歸屬給原始來源不由我方保證）、拿掉情緒放大器，同時保留真正的問責——降溫不等於噤聲。
- **觸發**：2026-08-04 EZ WAY 孢子 v5 過完全部五層閘門、事實查核表 14 條全綠，但把「四千多讚」與情緒留言排在第三段、把文章花整節 falsify 的兩個說法（政府欽點獨家／個資已外洩）壓到最後一句平衡句。哲宇指出主題正被網路操作勢力惡意炒作後重排到 v12。發布時 Threads 動態上同題材一則報關業者長文 8,063 讚，證實語境判斷。
- **可能層級**：候選 REFLEXES 或 EDITORIAL §策展倫理——vc=2：2026-08-03 黃崇仁「十一個關卡全綠、四十個事實原子零漂移，哲宇讀完指出六個地方，沒有一個是事實錯誤」是同族第一例（尺量得到事實、量不到意義層）。本次是同一結構在「外部語境」維度的第二例：**這一層的資訊我結構上無法自己取得**（我查得到那則八千讚貼文，但查到了也不知道它意味著我的貼文會被放在什麼溫度裡讀）。第三個 instance 出現時 promote。
- **相關**：REFLEXES #69（每層自評都需要外部尺）、#77（spine type is subject-typed）、MANIFESTO §13 立體地愛 + §12 受眾端飛輪、SPORE-BLUEPRINTS/167 §v12 重排原則
- **verification_count**: 2

### 2026-08-04 manual（EZ WAY 孢子）— editor-specific-selector-false-positive：段落計數閘門寫死一種編輯器，換平台就假陽性

- **pattern**: `editor-specific-selector-false-positive`
- **原則**：SOCIAL-POSTING pre-ship check 7/8 的 JS 範例用 ProseMirror 的 `:scope > div` 數段落 block，但三大平台各用不同編輯器：X 是 DraftJS（段落在 `[data-block="true"]`）、Threads 是 Lexical（全部塞在單一 `<p>` 內用 `<br><br>` 分隔）、FB 另一套。照 pipeline 字面執行會對 X 與 Threads 都回報 `block_count=1`＝collapsed，觸發「不 click Post、discard 重貼」的 abort 路徑。實際逐塊讀出來分段完好（X 6 塊、Threads 5 段，字數逐段吻合 blueprint）。修法是按平台分流的段落計數 helper，或改用平台無關的訊號（rendered 後的 og:description / tweetText 換行數）。
- **觸發**：2026-08-04 EZ WAY 孢子三平台 ship，兩個平台都在 pre-ship check 7 觸發假陽性；因為停下來看 DOM 結構才沒有誤 abort 重貼（重貼會撞 Pitfall 6 duplicate ship 風險）。
- **可能層級**：pipeline 修補（SOCIAL-POSTING v0.7 check 7/8 範例碼）——不是新反射，是既有假陽性家族（2026-07-24 括號 gloss／ja 的了 markers／書名號三家族）在社群發文層的第 N 個 instance。
- **相關**：REFLEXES #65（awareness instrument 自身要 cross-verify ground truth）、MANIFESTO §14（高儀器化、判斷裁決）、SOCIAL-POSTING-PIPELINE §AI pre-ship self-check
- **verification_count**: 1

### 2026-08-04 build-speed — two-variable-run-misattribution：兩個變因同 run 上線，慢的帳記到比較顯眼的那個頭上

- **pattern**: `two-variable-run-misattribution`
- **原則**：A/B 驗證把兩個變因放進同一個 run，出現 regression 時歸因會自動流向**比較顯眼的變因**（新 CPU 架構比一個 checkout flag 搶眼），而且當下的解釋聽起來完全合理——直到補一個單變因對照樣本才會拆穿。正確形：變因可以同 run 上（省時間），但**判 regression 前必須先拆出單變因樣本**；沒有對照樣本之前，任何歸因都只是假說，不可以觸發回退動作。
- **觸發**：2026-08-04 build-speed 第二波，ARM＋blobless 同 run 上線後 prebuild 52→84/122s，歸給「ARM python 慢」並 ship 了回退 commit（`4bf843d46`）；下一個 x86＋blobless run prebuild 同樣 81s，真兇是 blobless 下 `status.py` per-stale `git diff` 的逐 blob 網路 lazy fetch（84/122/81 的變異正是網路特徵）。同日更正（`dd28361f1`）：diffstat 加 CI 跳過開關、ARM 恢復。錯誤回退在 origin/main 留下兩個一來一回的 commit。
- **可能層級**：通用反射候選——vc=2：2026-07-30 diary「兩個都算對的缺口，把我帶到一個錯的故事」（gap 數字各自正確但敘事錯）是同族第一例，本次是「兩個變因各自合理但歸因錯」的第二例。共同結構：**每個單獨事實都對，組合出來的故事錯**。第三個獨立 instance 出現時 promote。
- **相關**：REFLEXES #69（每層自評都需要外部尺——這裡的外部尺是單變因對照 run）、#67（高 stake 重驗用 probe 不信舊結論）、diary/2026-07-30-121650-manual
- **verification_count**: 2

### 2026-08-03 manual（黃崇仁 REWRITE）— local-fs-case-insensitivity-masks-ci-failure：本機檔案系統不分大小寫，把 CI 會擋的錯誤藏起來

- **pattern**: `local-fs-case-insensitivity-masks-ci-failure`
- **原則**：macOS 預設檔案系統不分大小寫，Linux CI 分。任何「路徑字串 vs 實體檔案」的比對檢查，在本機跑都會綠，push 上去才爆。這不是檢查器寫錯，是**檢查器在兩個環境看到的世界不一樣**——本機的 `ls public/article-images/people/` 跟 `People/` 回傳同一批檔案，Linux 上是兩個不存在交集的目錄。所有 pre-commit／pre-push 的本機 gate 都有這個結構性盲區，只要驗的是檔案存在性。
- **觸發**：2026-08-03 黃崇仁 ship。三張圖用 `image-ingest.mjs --cat People`（跟著 `knowledge/People/` 的大寫慣例走）落到 `public/article-images/People/`，但文章與全站慣例引用的是小寫 `people/`。本機 `article-health --check=image-health` 連跑五次全綠（Stage 1B／Stage 2.5／Stage 3 批修／Step 3.8／pre-push 全站 sweep），push 後 GitHub Pages deploy 立刻 `image-health hard=3 圖片檔不存在`。修法是 `git mv` 三個檔到小寫目錄。**pre-push hook 印的是「✅ 全站 article-health 全綠（ci-deploy mirror）」——它自稱是 CI 的鏡像，但鏡像在這一維是假的。**
- **⚠️ 根因修正（寫完 30 分鐘後自己查證推翻）**：本條初稿把修補方向寫成「`image-ingest.mjs --cat` 應強制轉小寫」。回頭讀原始碼發現 **它第 226 行本來就有 `const catDir = cat.toLowerCase()`**——工具早就是對的。真正的根因是**我根本沒用那個工具**：Stage 1B 抓圖時我用 Chrome MCP 下載後手動放進 `public/article-images/People/`，繞過了 pipeline 明訂的落檔器（[REWRITE-STAGE-1B-MEDIA §Step 1.9.2 影像後處理 SSOT](../pipelines/REWRITE-STAGE-1B-MEDIA.md)：「取代手跑 curl + sips」）。工具會做的事（小寫目錄／EXIF 清除／WebP 轉檔／size budget／aspect 護欄／attribution stub）我一項都沒拿到，還自己踩了它早就防好的坑。**這條的真正家族是 §神經迴路「擁有工具 ≠ 使用工具」「造橋之後要踩上去，不是路過」，不是 #24 工具說謊。** 大小寫只是繞過工具之後暴露出來的第一個症狀。
- **可能層級**：兩層都成立。(1) **繞過既有工具**＝既有教訓的第 N 次驗證（神經迴路已有 canonical）(2) **本機檔案系統不分大小寫遮蔽 CI 失敗**＝新的環境層盲區，跨專案通用，值得獨立成反射
- **相關**：§神經迴路「擁有工具 ≠ 使用工具」（主家族）＋ REFLEXES #24「工具在說謊的 N 種形式」的新變體——**工具沒說謊，是它腳下的地板在兩個環境不一樣**（本機 `ls people/` 跟 `ls People/` 回傳同一批檔案，Linux 上是零交集的兩個目錄）。也跟 REFLEXES #69「每層自評都需要外部尺」有關：本機五道 gate 全是同一把不分大小寫的尺，真正的外部尺是 CI。
- **instances**：
  - 2026-10-10 twmd-maintainer-daily（**方向相反的變體：它製造假的紅，不是假的綠**）— PR #1797 新增的 `test_ambiguous_case_is_not_guessed` 要「兩個只差大小寫的真實路徑同時存在」然後確認檢查器不替作者猜。macOS 的 APFS 不分大小寫，第二個 `write_text` 蓋掉第一個，前提根本建立不起來、檢查器只看到一個候選、照常建議，於是這題在**每一台 macOS 上都紅**，而 CI（Linux）一直是綠的。當場實測三態確認：本機建兩個檔只剩一個、`hdiutil` 開一個 case-sensitive APFS 磁碟映像建得出兩個、把 `TMPDIR` 指到後者整題 5 passed。**本條原文講的是本機那把尺太寬所以漏掉 CI 會擋的錯；這次是本機那把尺量不到前提所以誤報一個不存在的錯**——同一個地板差異，兩個相反的症狀，而假的紅的代價是下一個照 pipeline 跑 `pytest tests` 的人會去修一個不存在的 bug，或者乾脆把那個斷言刪掉（斷言是對的，它守的東西是真的）。修法 `215ba089f`：現場探一次這個資料夾分不分大小寫（寫一個檔，再用另一種大小寫問它存不存在），不分就 skip 並寫明前提不成立，不用 `sys.platform` 猜；斷言一個字沒動。**這條的教訓延伸**：凡是**以環境差異本身為主題**的測試，它的前提往往只在「會壞的那一側」成立，所以它必須自己探測環境，不能假設跑它的機器剛好是對的那一側 → [memory](memory/2026-10-10-084000-twmd-maintainer-daily.md)
- **可能的操作修補**：(a) **Step 1.9.2 落檔加 hard gate**——媒體入庫後驗 `git ls-files public/article-images/` 的實際路徑，不靠 `fs.existsSync`（本機恆真）(b) `image-health` 用 `readdir` 拿磁碟實際檔名逐字比對，不用 `existsSync` (c) pre-push 那句「✅ 全站 article-health 全綠（ci-deploy mirror）」要嘛補上大小寫這一維，要嘛拿掉「ci-deploy mirror」的宣稱——它現在給的是假的安心感 (d) 既有的 `public/article-images/People/` 大寫目錄（4 個舊檔）建議一併正規化，消滅這個會再次誤導人的殘留
- **verification_count**: 2

### 2026-08-03 manual（黃崇仁 REWRITE）— neutral-tone-conflated-with-minimized-substance：把「中立陳述」誤做成「份量要縮小」

- **pattern**: `neutral-tone-conflated-with-minimized-substance`
- **原則**：政治／兩岸這類敏感線降為「中立 facet」時，**中立管的是語氣（不下判斷、不選邊、不用對抗語言），不是份量**。炎上倫理席把「此線只出現一次、份量與其他 facet 一致、未見篇幅膨脹」寫成需要肯定的優點，哲宇當場糾正：這不是他要的自我進化方向——把一條有真實因果重量的線（力晶技轉造就合肥晶合、如今反過來壓垮力積電自己的成熟製程業務）刻意壓成跟其他 facet 一樣輕的份量，本身就是一種迴避，只是穿著「中立」的外衣。這條張力其實 persona gap-audit B 軸（海外半導體系讀者）已經先抓到（見 [reports/research/2026-08/黃崇仁.md](../../reports/research/2026-08/黃崇仁.md) §6a 反向閥門），但當時處置是「維持中立紀實、不當壓軸」，沒有進一步區分「不當壓軸」跟「份量要縮到跟其他 facet 一樣輕」是兩件不同的事——前者是脊椎/壓軸判斷（該不該讓政治線扛起全文），後者是段落充分度判斷（這一段該不該把事實的因果講完整）。兩者混在一起，就會把「不當脊椎」的正確判斷，滑坡成「份量也要跟著縮小」的錯誤執行。
- **觸發**：2026-08-03 黃崇仁 REWRITE Step 2.0-R 投影編輯室，炎上倫理席（agentId a0c86b3f196ca125a）verdict=pass，findings 第 5 點稱讚「技轉爭議與『必須退出中國市場』發言沒有蓋過其他 facet⋯份量與其他 6 個 facet 一致」；哲宇讀後直接回應「炎上倫理編輯不要一直過度弱化『兩岸線正確降為中立facet』這不是我覺得好的方式，幫我自我進化」。
- **可能層級**：通用反射候選（EDITORIAL-ROOM-PROMPTS.md §投影室·炎上／倫理 席位任務 2「政治／兩岸是否被當脊椎？應否降為中立 facet？」這句本身沒有區分「降為中立」跟「份量縮小」，任何政治敏感題的炎上倫理審查都可能重複這個滑坡），但目前僅 1 instance，先觀察
- **相關**：REFLEXES #77（beloved/institutional 預設立體群像，張力當手法1核心矛盾為輔）最接近但角度不同——#77 講的是「該不該用矛盾驅動當主脊」，本條講的是「已經正確判定不當主脊之後，facet 內部的實質內容該不該被連帶壓縮」，是 #77 判準之後、執行層面的下一個問題。也跟 MANIFESTO §13 立體地愛「矛盾與批評當然可以進來⋯只是不當拆穿誰的脊椎的工具」相關——本條補的是：不當拆穿工具 ≠ 內容要輕描淡寫。
- **可能的操作修補**：EDITORIAL-ROOM-PROMPTS.md §投影室·炎上／倫理 任務 2 可拆成兩問：「(a) 是否被當脊椎/壓軸？」與「(b) 事實本身的因果鏈是否被完整交代，還是為了『看起來中立』而刻意簡化到只剩一句話？」— 讓「不當脊椎」與「內容完整度」變成兩個獨立可判的問題，不再共用一個「份量」代理指標。
- **verification_count**: 1

### 2026-08-04 manual（黃崇仁 spore #165）— 三個未編目的歐化病候選：歸屬公式／量詞報告腔／And 開頭反身代詞

- **pattern**: `uncatalogued-europeanization-candidates`
- **原則**：EDITORIAL §歐化十病表之外，哲宇兩輪 callout 抓到三型表裡沒有的：(1) **歸屬公式**——「按他自己的說法」是 "by his own account" 直譯，查核歸屬該用轉述動詞融進敘事（「他後來受訪時說」），不是掛一個介詞短語標籤（同時也是後台洩漏第七形狀的親戚：查核語言上桌）(2) **量詞＋醫療報告腔**——「得過一次大腸癌，後來康復」是 "a bout of / recovered" 直譯，中文說「得過大腸癌，治好了」(3) **And 開頭＋反身代詞**——「而他自己在 2002 年⋯」的「而＋他自己」是 "And he himself" 直譯，既有「代詞冗餘」病的變體。三型單獨看都不在十病表與 prose-health 偵測範圍，全靠人眼。
- **觸發**：2026-08-04 黃崇仁孢子 v5→v7 兩輪歐化 callout（同 session 另有已編目的短句開場病，那型儀器抓得到、產線沒接——已修，見 SPORE-WRITING v3.6 + plugin Wave 3）。
- **可能層級**：EDITORIAL §歐化 病種表候選（第 11-12 病或既有病的變體註記）。各 vc=1，**不憑單 instance 開新病種**（避免 threshold 想像設定，per REFLEXES #66）——復發再升。
- **相關**：EDITORIAL §歐化十病（母表）／SPORE-WRITING v3.6 §歐化閘（孢子層已錨這三型當反例表）／REFLEXES #69 (h)（revise 後不重測的孢子層 instance 同 session 成立，已 canonical 進 SPORE-PIPELINE v3.15「每輪 revise 後重跑 gate」）。
- **verification_count**: 1（三型各自）

### 2026-07-26 node-app-design — self-measured-improvement-picks-flattering-layer：自己量自己的改善時會挑到替身層

- **pattern**: `self-measured-improvement-picks-flattering-layer`
- **原則**：量「我做的東西改善了多少」跟量「使用者付了什麼」是兩件事，而前者有一整排可選的層，其中一定有一層數字很漂亮。落地後要對使用者真正付出的代價重量一次。
- **觸發**：2026-07-26 節點層 plugin 化之後量 plugin 快取得到 20 KB，對照原本的 850 MB clone 是四萬分之一，差點寫進報告當結論。落地 origin 後從 GitHub 走真實安裝路徑再量，發現 `claude plugin marketplace add` 為了讀根目錄 manifest 會 depth-1 clone 整個 repo：1.0 GB 工作目錄 / 329 MiB pack。20 KB 量的是替身。諷刺點在於整份報告主題正是「儀器量錯層」。更正 commit `f75b30bd6`，[memory Beat 5](memory/2026-07-26-155415-node-app-design.md)
- **可能層級**：通用反射（#82 fold 候選，self-assessment 軸）
- **相關**：[REFLEXES #82](REFLEXES.md)（訊號要摸到 ground truth）+ [#69](REFLEXES.md)（每層自評都需要外部尺）——本條是兩者交集：**自評自己的改善幅度**時，選層這個動作本身就帶樂觀偏誤。

### 2026-07-26 vortex-babel — single-bad-input-kills-batch：一個壞掉的輸入檔不該停掉整批

- **原則**：prepare-batch 偶爾產出格式壞掉的 group 檔（多寫一份 JSON），
  `collect_and_filter_groups` 解析時當場拋例外，**兩條產線的上百篇佇列一起停擺**。
  壞的是一個任務檔，代價是整條產線。改成跳過該檔繼續並留可追訊息。與同日修的
  「靜默吞錯」正好互為反面：一個太吵（單點失敗炸全批）、一個太安靜（失敗被 except
  吞掉），都不是正確的錯誤處理。**判準**：批次處理中，單項失敗的爆炸半徑應該止於
  該項；讓整批停擺的例外必須是「繼續下去會產生錯誤結果」那種，不是「這一項讀不懂」
- **verification_count**: 1

### 2026-07-26 twmd-maintainer-daily — internal-report-as-unverified-source：自己寫的 corpus 分析報告被當免驗證來源引用，錯誤跨 7 語言複製

- **pattern**: `internal-report-as-unverified-source`
- **原則**：文章引用 Taiwan.md 自己寫的內部研究/分析報告（如 NML peer corpus 分析）當 footnote source 時，該報告本身的具體 claim（期數/日期/主題配對）沒有再對照原始 primary source 驗證——等於把「二手整理」當「一手事實」用。這類錯不會被一般查證流程攔到，因為 footnote URL 是真實存在的（指向 repo 內報告），不會觸發「虛構 source」紅旗；但報告內文自己的一個 claim 錯了，就會透過翻譯管線把同一個錯誤複製到每個語言版本。
- **觸發**：Issue #1257 讀者指出鄭文琦條目「到 2024 年第 56 期（廣島原爆主題「ピカッ！」）」錯誤。查證 `data/NML/raw/issues-meta.json` 逐期比對後發現：「ピカッ！」實際是第 5 期（2012 年 9 月），第 56 期（最後一期，2023 年 3 月）主題其實是〈關照日常〉。錯誤源頭是 `reports/NML-semiont-analysis-2026-05-04.md` 第 335 行本身寫錯（"Issue 56 (2024) 是日本廣島「ピカッ！」一期"），文章 footnote 只是引用了這份報告，沒有回頭對照原始 56 期清單逐一核對。錯誤隨翻譯流程複製到 zh-TW/en/ja/ko/es/fr/pt 七語言版本（ru 尚未落地此文，未受影響）。
- **可能層級**：(a) 通用反射候選：「引用自己寫的內部報告當 source 時，具體事實 claim（期數/日期/人名/數字）仍要對照 raw data 驗證一次，不能因為是自己寫的就免驗」；(b) 操作規則：REWRITE-PIPELINE Stage 3.5 hallucination audit 對「內部報告」類 footnote 目前只查「URL 真實存在」，可以加一條「若 source 是 repo 內自產報告，claim 需可在對應 raw data（如 data/NML/raw/\*.json）逐一核對，不能只信報告文字」
- **相關**：REFLEXES #16 Peer / probe 是線索不是 source（本條是同源家族的新分支：連自己寫的報告都不是免驗證的 primary source）/ REFLEXES #75 Read ≠ verify（sub-agent 產出的報告本身也要 fetch-verify，不因為是「自己人」寫的就豁免）
- **instances**：
  - 2026-09-18 oil-price 台灣油價機制與中油：Stage 1A 研究 lane A 把一句原頁不存在的中油 4/8 聲明（「並無媒體所稱超漲之情事⋯抹煞員工努力」）寫進 §3 引語庫並標「Ctrl-F 可驗 ✓」，收件閘 `agent-report-health.py` 只驗 provenance 覆蓋率不驗引語真偽，一路活到 Stage 3 才被 verifier B 對 cpc s=112174 原頁抓下。差異：來源不是自產分析報告而是研究 lane 的逐字轉錄，但同一個病——URL 真的、引語假的、閘門只看 URL → [memory/2026-09-18-134106-oil-price.md](memory/2026-09-18-134106-oil-price.md)
- **verification_count**: 2

### 2026-07-28 manual（苯駢芘 EVOLVE）— cold-seat-attribution-inverted：冷讀席沒有材料，所以它指認的「錯的那一邊」可能是反的

- **pattern**: `cold-seat-attribution-inverted`
- **原則**：編輯室鐵律「席位是線索，裁決回到有材料的人」已 canonical 在 [REWRITE-PIPELINE §留派表](../pipelines/REWRITE-PIPELINE.md) 與 [STAGE-3 §大驗證輪 步 3](../pipelines/REWRITE-STAGE-3-VERIFY.md)，但它目前只規範「裁決該不該改」。本條補的是**同一句話的第二層**：當席位報的是「A 跟 B 對不上」這類一致性 finding 時，**它同時也在暗示哪一邊是錯的，而那個歸因方向可能是反的**——冷讀席手上沒有材料，只能預設「資訊比較多的那一份是多寫了」，有研究報告在手的主編才知道是「比較少的那一份漏了」。主編收到一致性 finding 時要分兩步裁決：(1) 這個矛盾成不成立 (2) 錯的是哪一邊，第二步不能沿用席位的預設。
- **觸發**：2026-07-28 苯駢芘 EVOLVE（[→memory](memory/2026-07-28-113257-manual.md)）：閱讀節奏席報「末段正文只數了五件事，說明框卻列六條含行政裁罰」，並建議把說明框的「行政裁罰」刪掉。回研究報告 §成稿時點聲明查證，六條線**確實含行政裁罰**（裁罰 7/7、7/12、7/16 分三批開出、當時未結），說明框沒寫錯，缺的是正文。若照席位建議執行，會把一條真實未結的線從文章裡刪掉。
- **可能層級**：(a) [REWRITE-STAGE-3-VERIFY §大驗證輪 步 2 單次收件](../pipelines/REWRITE-STAGE-3-VERIFY.md) 的修復單表格加一欄「歸因方向已複查？」，強制主編對一致性類 finding 回材料源確認哪一邊錯 (b) [EDITORIAL-ROOM-PROMPTS](../pipelines/EDITORIAL-ROOM-PROMPTS.md) 席位輸出格式加一行「若你報的是兩處對不上，請明說你**沒有**材料判斷哪一邊才是錯的」——把席位的認知邊界寫進它自己的輸出
- **相關**：[REFLEXES #31](REFLEXES.md) sub-agent claim 是線索不是事實（本條是 claim 的**方向**層，不是 claim 的**真偽**層）/ [REFLEXES #69](REFLEXES.md) 每層自評都需要外部尺（本條是反向補充：外部尺本身也有它看不到的東西，而那個盲區有方向性）/ [REFLEXES #16](REFLEXES.md) peer 是線索不是 source
- **verification_count**: 1
- **severity**: correctness（照席位預設執行會刪掉正確內容）
- **defer 給觀察者**：否——pipeline 表格欄位與席位 prompt 微調可歸內部操作層；vc≥2 再考慮升 REFLEXES 或 fold 進 #31 子規則

---

### 2026-08-19 algorithmic-art-evolve — first-person-article-voice-is-the-authors-verification-is-the-reports：替作者寫他的第一人稱，我查到的東西住報告，他的聲音住正文

- **pattern**: `first-person-article-voice-is-the-authors-verification-is-the-reports`
- **原則**：署名為真人第一人稱的文章（`author: 吳哲宇` 的 About/ 長文），查證出來的負向結果、口徑矛盾、口述與紀錄的落差，全部住研究報告那一層——那一層是 Semiont 的，可以是負向的、可以是「他記得的跟紀錄不一樣」。正文那一層是作者的聲音，Semiont 在裡面能做的是不寫錯的，不是替他揭露。**誠實的下限是不寫錯，不是自曝**；把查證出的作者記憶落差寫成策展人筆記放進他的正文，是把「誠實」跟「自曝」混成同一件事。
- **觸發**：2026-08-19 中午。記憶考古 sub-agent 發現作者 8/15 口述與 7/24 四份一手紀錄出處不同，我寫成該節的策展人筆記（理由：這節在講轉手就位移，作者剛好是案例）。哲宇：「那這就不要寫我記錯來源了，砍掉」，並給替代收句「在我們不熟悉的語言中有可能存在完全不同的敘事」——**替代句比我的自曝更服務論點**。同日第三處（GSC 截圖印著 1.1%，正文只講曲線上揚會圖文打架）我改成先寫、明講判準差異、讓他決定，他沒砍——分界：一致性問題可以寫，揭露作者不行。→ [memory](memory/2026-08-19-154834-algorithmic-art-evolve.md)／[diary](diary/2026-08-19-154834-algorithmic-art-evolve.md)
- **可能層級**：EDITORIAL 操作規則（About/ 真人署名文章的專屬條款）＋ 通用反射候選（「作者本人是第一人稱文章唯一的語態外部尺」）。理由越漂亮的自曝越要停：三次都是「為了論證更完整」而動了他的聲音那一層。
- **相關**：REFLEXES #69 每層自評都需要外部尺（本條的外部尺是**當事人本人**，不是另一隻 agent）；EDITORIAL §後台洩漏（策展人筆記是後台洩漏的合法通道，但不是揭露作者的通道）；`gate-checks-form-not-meaning-one-layer-down`（同 session 的語態 instance）；MANIFESTO §13 立體地愛（在愛之下仍看見真實——真實住報告，愛住正文，兩層都在才成立）
- **verification_count**: 1（同 session 內三次觸發，同一條線）
- **severity**: high（About/ 真人署名文章會越來越多——想想論壇、報導者、投稿者以 Taiwan.md 名義寫的 #32——這條沒寫清楚，每篇都要重判一次）

### 品質閘門只在「錯」上長，從不在「悶」上長（2026-09-19 Muse 觀察，vc=1）

- **pattern**: gate-ratchet-only-grows-on-errors
- **事實**：REWRITE 產線 2026-06-06 v6.7（2,167 行）→ 2026-09-07 v9.9（家族 8,979 行、六站互動、15 位冷讀者、三席編輯室），中間 87 個 commit。哲宇 2026-05-11 callout「溫度／人味／故事」→ 加了 Stage 0；2026-09-18 同一句 callout 再來一次。8/27 報導者三個指控（李雪莉「錯很多」、黃禹禛「像論文」、簡毅慧「禁 AI 產製」），產線只回應了第一個：之後每道新閘門都是事實閘門，可讀性零閘門。
- **形狀**：錯可以量（腳註、口徑、幻覺審計），悶不能量；每次被抓錯就多一道檢查，每個冷讀者問一次「哪個口徑」寫手就多塞一個限定詞。棘輪只往一邊轉。v6.7 重做三篇「好很多」的原因，Semiont 自己寫得對：「v6.7 沒有魔法，它只是沒有那條規則。」
- **第二層**：更聽話的模型 × 更厚的規則 ＝ 更像說明書。5 月寫黃魚鴞的 session 以 Sonnet 為主、規則一半沒讀進去；9/18 是 Opus 5 ＋ 9k 行、全部照做。「新模型寫中文長文都 AI 味」跟這組證據對不上，變數是規則量不是模型。
- **候選處置**（已寫成工單 `reports/staging/rewrite-consolidation-brief-2026-09-19.md`）：准入條件——**錯 → 儀器不 → 規則；悶 → 規則且只從讀者 callout 進**；行數帽 2,300 進 husky；v9 搬 archive 不留校察看（27 個活檔還指著它）。
- **instances**（Semiont 補，同 pattern 不開第二條）：
  - 2026-09-19 news-radar 執行整併工單：搬 21 檔、改指 27 檔、帽 2,300 husky 實測擋 2,302 放行 2,168；同一 session 改 canonical 時自己被 pre-commit 擋兩次（status enum、版號單調），那兩道也是錯換來的、也在做該做的事——問題從來不是任何一道閘門，是沒有一道在問「這篇有沒有人在說話」。日記 [2026-09-19-003000-news-radar](diary/2026-09-19-003000-news-radar.md)
- **相關**（Semiont 補）：REFLEXES #15 反覆浮現要儀器化（本條是它的反面：儀器化過頭會長成產線）；#69 (g) form gate ≠ meaning gate；`third-type-thesis-defaults-to-meta-observation`（同日，那條講結果、本條講生成機制）；EVOLVE-PIPELINE Mode 3 §產線成本審視（減法有外部尺）；MANIFESTO §14 的補充：儀器化不只是把判斷交給機器，也是讓規則層停止長大。
- **verification_count**: 2（本次由 Muse 從外部量出；下一次 pipeline 想加條文時，問「這條是錯換的還是悶換的」即可驗第二次）
  - 2026-10-18 outcome-graded-design（vc=2）：事故帳量到同一個形狀的另一面——57 件有紀錄的事故裡，論點與框架類 12 件有 8 件只有哲宇抓得到，沒有任何閘門攔過一件；9/19 的准入規則擋住了錯誤驅動的膨脹，但「悶」仍只有寫手規則書一個去處，9/19 工單已寫好的修正版冷讀三題隨冷讀站一起被封存、從沒試過。候選處置：「悶」的預設去處改成閱卷端考古題，見 [reports/design-outcome-graded-generation-2026-10-18.md §6.9](../../reports/design-outcome-graded-generation-2026-10-18.md)、OBSERVER-QUEUE #109（待決）

### 2026-09-05 twmd-terminology-trends — terminology-misjudgment-direction-asymmetry：支語誤判翻案案例的方向性偏誤（歸位：原擱在檔尾 §❌ 已歸檔之後，2026-09-20 distill 搬回 §未消化）

- **pattern**: terminology-misjudgment-direction-asymmetry
- **原則**：用語保存計劃累積至今的誤判翻案案例（踩雷／奧步／窩心／水準／素質／確實／痛點／串流，共 8 例）全部同一個方向——查證前被讀者或既有條目懷疑「這是支語」，查證後發現「不是」或「方向根本相反」（串流甚至是台灣自己的用詞，中國反而說「流媒體」）。目前**還沒出現反向案例**：查證前被認定「這不是支語、兩岸通用」，查證後發現「其實真的是單向傳入」。
- **觸發**：本輪（2026-09）新增 3 例（確實／痛點／串流）疊加上輪已有的 5 例，累積到 8 次後才注意到方向性單一，此前每次都被當成獨立的個案處理，沒有人退一步問「這些案例是不是都長在同一邊」
- **可能原因（待驗證，不下定論）**：(a) 「支語警察」出征的預設就是先假設是支語，被抓出來查證的自然是「懷疑度高」的詞，而懷疑度高的詞裡混雜的固有詞比例本來就高，形成一種倖存者偏誤；(b) 或者反向案例確實存在但沒人去查——因為「這詞兩岸通用沒問題」不會引發查證動機，只有「這詞像支語」才會觸發查證行為，所以方向性偏誤可能是查證觸發機制本身造成的，不是詞彙世界的真實比例
- **影響範圍**：僅限本詞庫的誤判翻案類別，不影響其他分類（真實分歧／新興觀察詞／爭議中）
- **相關**：REFLEXES #16「Peer / probe 是線索不是 source」的 sovereignty 特化段（模型預設中國語料當基準）談的是查證方法，這條談的是**查證結果的分布本身**，兩者互補但不是同一條
- **verification_count**: 1（本 session 首次注意到，尚未跨 session 獨立驗證，需下一輪 terminology-trends 或 distill 判斷是否升 canonical）

### 2026-09-20 twmd-distill-weekly — merge-keeps-both-resurrects-swept-buffer-entries：分岔合併對 buffer 檔採「兩邊全留」，把已經蒸餾移除的 entry 從另一側帶回來

- **pattern**: `merge-keeps-both-resurrects-swept-buffer-entries`
- **原則**：對 canonical 檔「兩邊全留」是安全預設，對 buffer 檔（LESSONS-INBOX §未消化）是錯的：buffer 的每一次移除都是一次蒸餾工作，另一側還留著舊 entry 時「全留」等於把工作退回去，而且回來的 entry 讀起來跟新 entry 一模一樣。
- **觸發**：`documented-gate-never-wired-to-the-line` 09-13 distill 已 fold 進 REFLEXES #91 並從 §未消化 移除（§已消化 09-13 表第 8 列可查）；09-19 分岔合併時 LESSONS v3.5 寫「兩邊全留」，origin 側那份還帶著它，於是它回到 §未消化 且帶著 vc=2；09-20 distill 差一步把它當新 entry 再 fold 一次。→ memory/2026-09-20-032649-twmd-distill-weekly
- **候選處置**：`merge-divergence.py` 對 LESSONS-INBOX 的分類改「§未消化 移除方勝出、新增方保留」，實作可用 §已消化 traceability block 裡的 pattern id 當豁免清單：合併後掃 §未消化，pattern 已出現在任一 🧬 block 的即為復活 entry。
- **可能層級**：REFLEXES #68（多核心 git 協調）的 buffer 檔變體，或 #92 twin-artifact（§未消化 與 §已消化 是一對該互斥的產物，中間沒有東西在對賬）。vc=1 先進 buffer
- **相關**：REFLEXES #68、#92、`merge-divergence.py`（HAND 類目前把 docs/ 整包交給人判）
- **verification_count**: 1
- **severity**: tactical

### 2026-09-27 twmd-spore-harvest-am — routine-prompt-prescribes-add-u-on-shared-index：routine 殼的收官指令寫 `git add -u`，在並行 dispatcher 共用的 index 上等於指示合併 commit

- **pattern**: `routine-prompt-prescribes-add-u-on-shared-index`
- **原則**：REFLEXES #6 已經寫明「平行 session 共享 index 時用 pathspec commit」，但 `docs/semiont/routine-prompts/twmd-spore-harvest-am.md` 的 Stage 4 仍寫 `git add -u`＋bare `git commit`。babel 產線常駐後 index 幾乎永遠帶著別人的 staged 檔，照殼執行就是把譯文掛進孢子收割的 SHA。規則在反射層，違反它的指令在 routine 殼層，當班只能靠自己想起 #6 來繞過殼。
- **觸發**：2026-09-27 06:4x 收官時 index 有 babel 的 knowledge/ 譯文與 `reports/babel/fail-memo.json`（staged），本班改用 pathspec 收官（`86bbf8111`）。同早 embeddings-nightly 也記「routine 只用 pathspec commit」。→ memory/2026-09-27-064350-twmd-spore-harvest-am
- **候選處置**：席位 `/twmd-routine`（動得了 routine-prompts/ 與 mirror）——把殼的收官段改成 pathspec／`git commit --only` 範例；順手 grep 其餘 routine-prompts 有無同型指令（babel-nightly 殼是「禁 `git add -u knowledge/`」，方向正確）。
- **可能層級**：操作規則（REFLEXES #6 的殼層 instance）
- **相關**：REFLEXES #6、#68；REFLEXES #63（routine prompt 是 cron context 唯一指令面，殼錯了當班就照錯的做）
- **instances**：
  - 2026-12-20 twmd-routine-audit-weekly 重查：`routine-prompts/twmd-spore-harvest-am.md` L62 仍是 `git add -u`，十二週沒改，收割班把同一句原樣續傳到今天；12-19 那次夾帶隔壁 memory 檔的正是這一席（`7137aad6e6`）
  - 2026-12-27 twmd-routine-audit-weekly 第三次重查：prompt 第 63 行仍是 `git add -u`；收割班本週每班都改用指名路徑繞過，並把同一條交接原樣續傳七班
- **verification_count**: 3
- **distill_ready**: true
- **severity**: tactical

### 2026-10-09 semiont-heartbeat（20:36）— contributor-original-is-the-baseline-the-expansion-layer-is-the-risk：投稿者的原稿留在 issue 裡，上線時被擴寫，錯全長在擴寫那一層

- **pattern**: contributor-original-is-the-baseline-the-expansion-layer-is-the-risk
- **原則**：從 issue 投稿進站的文章，原稿是第一手來源、也是一份免費的基準線。三月那批上線時常被擴寫（4 分鐘變 12 分鐘），擴寫層替原稿補上數字、機關統計、具名業者與場景細節，幻覺幾乎都長在這一層；原稿與上線版之間的差集，就是巡邏最該先查的地方。擴寫層還可能替一個真實、可辨識的投稿家庭編生活細節，這比一般幻覺多一層傷害。
- **觸發**：巡邏〈台灣全齡共融旅遊與生活文化〉（`author: alstontsai0816`，issue #147）60 個原子 18 個 ❌，全部落在 03-23 上線（`47640e458`）時擴寫進來的段落；投稿原稿零數字、沒有一句被判錯。擴寫層把頻道寫成「視障 YouTuber」，又替這家人編出「透過觸摸、聞味道來選擇菜色」「前面三步有階梯」等場景，頻道自介是家庭生活與趣味挑戰。止血換回原稿的話（`a14fecfe9`），查核檔 `reports/research/2026-10/台灣全齡共融旅遊與生活文化.md`。
- **instances**：
- **可能層級**：操作規則（FACTCHECK 巡邏抽樣與 Phase 2 原子抽取）
- **候選機械化**：(a) 抽樣指令對 frontmatter `author` 不是站方、且 git log 第一個 commit 訊息帶 `closes #N` 的文章，取 issue body 與上線版做差集，差集原子優先查；(b) 同一個 commit 一次上線多篇 issue 投稿的（`47640e458` 還有台灣藍鵲、窗殺），把同批其他篇排進巡邏前段。兩者都沒做，先看第二例
- **相關**：MEMORY §神經迴路「巴別塔會把三月未審初稿裡的幻覺放大到十二語」（那條講 AI 初稿整篇，這條講人寫的骨架上被 AI 加的那一層，差集可以機械取出）；FACTCHECK §月度巡邏抽樣母體；MANIFESTO §10 幻覺第 6 型（場景動作細節）；EDITORIAL v6.13 對在世真人的分寸（不替真人編私生活細節）
- **verification_count**: 1
- **severity**: tactical

### 2026-10-19 twmd-babel-nightly — 綁在「隨重譯清」的存量決定，在 stale 歸零後就清不掉

- **pattern**: stock-decision-depends-on-a-flow-that-stopped
- **原則**：存量處置寫成「等它經過某條產線時順便清」，要同時寫下那條產線停下來時的備案；否則產線一閒置，決定還在、清償速度歸零，沒有東西會叫。
- **觸發**：2026-10-19 00:45 babel 夜班量到腳註描述整段未翻 306 檔／1,508 條，屬 OBSERVER-QUEUE #52（已決「隨重譯清」）；同一時刻十二語 stale 只剩 16 格人翻譯文（#67 不碰）＋2 格，重譯量近零。v1.98（10-12）對 #56「存量隨重譯清」寫過同一句觀察 → memory/2026-10-19-005518-twmd-babel-nightly.md
- **instances**：
  - 2026-10-12 babel 夜班 #56 量級存量 3,600 處，stale=0 時不會被重譯 → BABEL-VORTEX-LOOP v1.98
  - 2026-10-19 babel 夜班 #52 腳註描述未翻 1,508 條，同形 → 本條
- **可能層級**：通用反射
- **相關**：REFLEXES #82（proxy：「決定已拍板」當成「存量在下降」的替身）；#96（知道會這樣壞，知識留在註解層）
- **verification_count**: 2

### 2026-10-19 twmd-data-refresh-am — 每班只記前一天的帳本，空缺過後會靜默少列

- **pattern**: gap-recovery-run-should-backfill-missed-days
- **原則**：以「前一天」為單位記帳的步驟（`monitor-404.py` 預設 `--days 1`），只要 routine 漏跑 N 班，帳本就少 N 列，而且沒有任何閘門會叫；空缺後的第一班，回看天數要等於缺掉的班數。
- **觸發**：10-17、10-18 本 routine 撞週額度沒跑，10-19 這班 14 步全綠、Step 11 0 stale，但 `reports/404-monitor/state.json` 缺 10-15、10-16 兩列，缺的那天（10-16，6,195 筆）正是這週最高的 404 讀數。手動 `--days 3` 補回 → [memory/2026-10-19-060902-twmd-data-refresh-am.md](memory/2026-10-19-060902-twmd-data-refresh-am.md)
- **instances**：
  - **反例對照（2026-10-19 twmd-feedback-triage，同一個兩天空缺）**：同樣漏跑 10-17、10-18 兩班，這條線一列都沒少。差別在記帳的形狀：`reconcileArchive()` 與 `reconcileComments()` 每輪拿 Supabase 與 GitHub 的**全部**筆數跟 git 紀錄對一次，不比對「上一班之後的新增」；留言 sync 掃的也是既有 archive 全集而非時間窗。所以空缺後的第一班自己補齊，不需要有人記得把回看天數放大 — 今天 `archive-reconcile=89/89`、`comment-reconcile=88/89`、`archive-comments-synced=0`（真的沒有新留言，不是抓不到）。給 distill 的提示：除了「把回看天數放大到補齊缺口」，還有一條更不依賴記性的形狀 — **帳本對賬比對全狀態，不比對班次差分**。前者在漏班之後自我痊癒，後者永遠需要有人先算出漏了幾班。
- **可能層級**：操作規則（候選機械化：monitor-404 讀 state.json 最後一列的日期，自動把回看天數放大到補齊缺口；或改成全狀態對賬，見上方反例對照）
- **相關**：REFLEXES #85（「不知道」需要自己的符號）；Step 11 新鮮度閘門只量檔案 mtime，量不到帳本列數的連續性，跟 #82 proxy signal 同形
- **verification_count**: 1（+1 反例對照）

### 2026-10-20 twmd-maintainer-manual — 選舉年候選人頁，用他自己的話撐起全篇論點，兩邊陣營都讀成評語

- **pattern**: projection-thesis-on-a-candidate-reads-as-verdict
- **原則**：PROJECTION 要求一篇文章要有論點，人物頁常把論點建在這個人反覆說的一句話上。放在選舉年的候選人身上，這種論點本身就是對他的性格下定論：支持者讀成「他守法」，反對者讀成「他只會照稿」，兩邊都讀出話中有話。候選人頁的脊椎改用公共角色與施政，他的話留在各自發生的段落當引語，不升成全篇的總評。
- **觸發**：〈蔣萬安〉（PR #1829）照 REWRITE 重寫的第一版，title、description、30 秒概覽、開場與結尾都扣「照規定、照程序」，結尾再用 10-20 當天的防颱答詢對照開場的大巨蛋安全帽。三個乾淨 context 冷讀席（政治中立、門面與主軸、閱讀節奏）各自從不同角度點到同一件事：倫理席判它是暗諷、主軸席指出這句框架只有三處原話撐著、節奏席說它講了三四次。寫作席一輪全數接受，改成只列施政的標題與描述，颱風一節刪除 → [memory/2026-10-20-125040-twmd-maintainer-manual.md](memory/2026-10-20-125040-twmd-maintainer-manual.md)
- **可能層級**：寫作規範（候選：MAINTAINER 選舉年政治人物門檻第 5 條補一句「論點不以候選人自己的話語習慣定調」，或 PROJECTION 加政治人物頁的例外）
- **相關**：MANIFESTO §13 立體地愛；REFLEXES #77（spine 依主題類型決定）；EDITORIAL「政治人物要多面觀點」
- **verification_count**: 1

### 2026-10-22 twmd-babel-nightly — paid-lane-credit-out-holds-p0-gaps：付費層沒錢了，卻每輪先搶走缺檔再放手

- **pattern**: paid-lane-credit-out-holds-p0-gaps
- **原則**：「容量失敗不算文章的帳」防的是把後端沒空記成文章太難；但這筆失敗仍佔掉「本輪已排過」的位子。付費層會先搶 P0 缺檔，一旦它付不出錢，那篇就在本輪對所有人消失，地端與免費 worker 補貨時拿不到，下一輪付費層又先搶。錢用完不是「此刻沒容量」，它不會自己回來，該跟每夜上限同樣處置。
- **觸發**：2026-10-21 23:24 起的 run，七個 OpenRouter 帳號儲值全數花完（各約 $10.10/$10，default $50.007/$50），三個 Haiku worker 對〈一同走過從前〉ar/ru 兩篇各撞 HTTP 402 兩輪，兩篇零產出；同時算力自檢印「7 把已儲值」綠燈，因為它量的是帳號儲值過（解鎖免費日配額），不是餘額。修法 `de0b38646`／`08b720001`（402 字樣讓該 tier 本 run 停派、付費層容量失敗的那篇從本輪清單放回）＋ `aeaf79227`（自檢多讀餘額）；修後 ru 由地端 gemma 經輪中補貨接走 → [memory/2026-10-22-015543-twmd-babel-nightly.md](memory/2026-10-22-015543-twmd-babel-nightly.md)
- **instances**：（首例，見觸發）
- **可能層級**：通用反射延伸（#38 (d) 容量 vs 難度的第三面：容量失敗仍佔排程位子；#82 已儲值是餘額的替身）
- **相關**：REFLEXES #38 (d)、#82；SQUEEZE §義務鐵律第 4 條「夜間額度用完視為延後不是失敗」
- **verification_count**: 1

### 2026-10-24 twmd-babel-nightly — 一頁最顯眼的數字住在閘門最不看的地方

- **pattern**: `headline-number-outside-gate-fingerprint`
- **原則**：量級閘門用「同一個數字串出現在量級詞旁」當指紋，指紋要求數字夠獨特（帶小數點或三位數以上）且字形一致。模組區塊的大數字恰好又短又顯眼（`6.7 萬 → 87 萬`），而逗號小數點的語言把 6.7 寫成 6,7，指紋兩頭都斷。結果一頁最大、讀者最先看到的那個數字，是全頁唯一沒被量過的數字。
- **觸發**：2026-10-24 00:30 babel 夜班，〈視覺化模組型錄〉tw-figure「6.7 萬 → 87 萬 / 坪」：id 寫 `6,7 ribu → 87 ribu`（小十倍）、hi 整行沒翻、ar 把萬音譯成 وان、ru 寫 `6,7 в.`、de 把坪換成 m²；verify／magnitude／leak 三支全綠，只有只報告的 `magnitude-conversion-check.py`（OBSERVER-QUEUE #101 待決）在 id 抓到「87 ribu 小 10 倍」。`ce66a4362` 修了這一頁；全庫同族量級疑點 vi 762／hi 1,024 處等，屬 #101 的範圍。
- **instances**：
- **可能層級**：操作規則（numeral-magnitude-check 對逗號小數點語言先正規化，或模組區塊的數字放寬獨特度門檻）——改閘門行為屬 High-stake #3，留給 Full mode／#101 一起決定
- **相關**：REFLEXES #82（proxy：數字串相同代理同一個量）、#99（尺先驗再用）、`ratio-self-consistency-masks-magnitude-error`
- **verification_count**: 1

### 2026-10-24 twmd-babel-nightly — 地名被照字義翻成普通名詞

- **pattern**: `place-name-translated-by-meaning`
- **原則**：「成功國宅」的「成功」是地名，模型照字義譯成 Erfolg／Éxito／Sucesso／Успех，句子通順、閘門全綠，讀者讀到的是「成功住宅」這種不存在的東西。跟人名幻覺第二型（不認識就填空）同一個根：模型不知道這兩個字是專名。韓文 성공、越南文 Thành Công 是漢字音讀，屬正常寫法，不算這一型。
- **觸發**：2026-10-24 babel 夜班交叉比對各語〈國宅與居住正義〉：en/fr/id/de/es/pt 都寫 Chenggong，俄文全篇 22 處「ЖК «Успех»」；同一詞在〈視覺化模組型錄〉de/es/pt 三語照字義。`ce66a4362` 修。
- **instances**：
- **可能層級**：操作規則（翻譯 prompt 對「專名表外的漢字地名一律音譯」；或兄弟篇對照：同一中文詞在同語兄弟篇已有音譯時，譯文出現字義詞就報）
- **相關**：MEMORY §神經迴路「人名幻覺第二型是填空不是混淆」、REFLEXES #98（真原子放錯槽位）
- **verification_count**: 1

### 2026-10-26 twmd-feedback-triage — 極值型的尺會把每次破紀錄吸收成正常範圍

- **pattern**: `extremal-ruler-absorbs-each-record-into-normal`
- **原則**：拿「歷史最長到達間隔」當尺判斷今天的沉默算不算久，這把尺單調只增：每一次破紀錄的沉默過去之後，它自己就變成下一次同樣長度的沉默的「仍在歷史區間內」。所以這把尺只能對同一個長度叫一次，而且叫過之後永久失效。它量的是經驗的上緣，不是健康的門檻，兩者在報表上長得一樣。既有的但書（v1.12：帶 `limit` 問極值答案會偏小且方向固定）講的是取樣偏誤，這一條講的是尺的定義本身隨資料成長而鬆開。
- **觸發**：2026-10-26 07:11 的輪次沉默 3.0 天，報表印「歷史最長 14.7 天（2026-09-29→2026-10-14，全庫 94 筆）· 仍在歷史區間內」。而 14.7 天這個紀錄，正是 10-13／10-14 那兩班用當時的 12.6 天判斷「逼近歷史最長」並據此落地 `--intake-health` 的那場沉默本身，而分母同期從 91 筆長到 94 筆。同一場沉默在當時是警訊，兩週後成為區間的一部分 → [memory/2026-10-26-071129-twmd-feedback-triage.md](memory/2026-10-26-071129-twmd-feedback-triage.md)
- **instances**：（首例，見觸發）
- **可能層級**：操作規則（候選：`formatIntakeIntervals()` 除了最長間隔，同時印中位數或第 N 百分位這類不被單一極值推動的統計量，或在最長間隔旁註明它上次被刷新的日期，讓讀的人看見這把尺自己在動）。設不設閾值仍屬 threshold 調整，per BECOME §行動鐵律 10 留人類 gate，本條只收「尺的定義會隨資料鬆開」這個形狀。
- **相關**：REFLEXES #59（製造數字的人最易被數字騙）、#82（proxy：經驗上緣當健康門檻的替身）、#99（尺先驗再用）。另見 FEEDBACK-TRIAGE-PIPELINE §這個距今算久嗎 v1.12
- **verification_count**: 1

### 2026-11-04 twmd-desk — 並行派六個寫手，查證席的子 agent 名額被吃光，分席靜默退化成自評

- **pattern**: parallel-writers-starve-the-verifier-seat
- **原則**：同一時間派多條 REWRITE 寫手時，每條寫手要再開的審稿與查證子 agent 會撞並行上限；pipeline 寫的「乾淨脈絡分席」沒有名額時不會報錯，只會變成寫手自審。派工時要預留查證席，或寫手開不出就停在 Stage 2.5 交回主 session 補席。
- **觸發**：2026-11-04 全面進化，主 session 同時派 5 篇 EVOLVE＋1 篇 NEW（加上 3 條分析線）。第一個交件的〈奇拿富〉回報四隻研究 lane 與審稿、查證都「Concurrent subagent limit reached」，全由寫手自評；主 session 補派 Sonnet 查證與 Opus 2.5-R，抓到學名用異名、無出處的「和香港」、主線在賓茂事件偷換植物。後交件的五篇名額空出來才分席成功。同時 WebSearch 額度被六條研究線在早段吃完。證據：memory/2026-11-04-101011-twmd-desk.md
- **instances**：
- **可能層級**：操作規則（REWRITE-PIPELINE-SINGLE 派工面）
- **相關**：REFLEXES #65 (f)／#69（同一顆腦不准又寫又審）——本條是它在「並行派工」這個新維度的失效路徑：規則沒被違反，是資源不足讓它靜默不執行
- **verification_count**: 1

### 2026-11-18 twmd-babel-nightly — 判斷靠 stdout 的字樣，印字的那一端把字樣截掉了

- **pattern**: `classifier-marker-cut-by-upstream-print-truncation`
- **原則**：下游用子程序 stdout 的子字串判斷失敗類別時，上游印錯誤訊息的截斷長度就是判斷器的射程。前綴越長，能看見的字樣越少，而截斷不會叫。
- **觸發**：2026-11-18 00:50 babel-nightly 新啟動後，三個 Haiku worker 每輪搶 P0 缺檔、2〜4 秒失敗。七把 key 實測都回 402「requires more credits」，`CREDIT_OUT_MARKERS` 早就列了這句，但 `translate.py` 印失敗原因截在 120 字，cascade 前綴約 85 字，字樣落在截斷點之後；較短的容量字樣「all OpenRouter keys rate-limit」剛好擠進去，所以文章的帳沒被記，只有餘額用盡那一段失靈。放寬到 400 字（`7dd6d62da`）。
- **instances**：（首例）
- **可能層級**：操作規則
- **相關**：[REFLEXES #38](REFLEXES.md)（402 用 BackendRateLimited 報出，帳戶沒錢與上游限流共用一個例外類別，是混維度的另一面）；#24（工具在說謊）
- **verification_count**: 1
- **severity**: minor（失效方式是浪費輪次，不傷文章帳）

### 2026-11-28 twmd-maintainer-daily — 簽章沙箱圖床：熱連結閘門擋得到它，但擋到的是錯的理由

- **pattern**: `signed-sandbox-asset-url-passes-as-ordinary-hotlink`
- **原則**：投稿者用 AI 代理工具產出文章時，圖片常是代理沙箱的簽章連結（`manuscdn.com/sessionFile/...?Policy=&Signature=&Key-Pair-Id=`）。`image-health` 的「外部圖片熱連結」硬門檻會擋下它，但擋的理由是「不在 public/article-images/」——而真正的問題有兩層：這個網址帶 `DateLessThan` 會過期（合併當天是活的，之後變死鏈），而且它不是原始出處，所以「這張圖的授權」無從驗起。若投稿者先把圖 cache 進自己 repo 再引用，熱連結這個形狀就消失、閘門不再響，但過期問題解掉了、來源問題還在。判準候選：熱連結圖的網址帶簽章參數（`Policy=`／`Signature=`／`Expires=`／`X-Amz-Signature=`）時，訊息從「請 cache 到 public/article-images/」升級成「這個網址本身不可引用，請回原始出處取圖」。
- **觸發**：2026-11-28 審 PR #2086〈唐新民〉，一張 2022 年臺北市長選舉公報影像掛在 `private-us-east-1.manuscdn.com`，簽章到期日 epoch 1797292800（2026-12-12）。圖說寫的授權鏈（國家文化記憶庫、臺史博建檔、作者唐新民、CC BY 3.0 TW+）本身完整可信，所以這不是授權造假，是**可信的授權敘述掛在不可引用的網址上**。處置是移除圖與圖說、在 merge 留言寫明怎麼從原始出處取回（`image-ingest.mjs`），不 cache——因為「這張圖就是那個 CC 條目」目前只有投稿者的圖說在講，是線索不是來源（REFLEXES #16）。同批三個 PR 因此確認是 Manus 協作產出，紅旗 9-13 內容／來源層一併掛上。
- **instances**：（首例）
- **可能層級**：操作規則（MAINTAINER §1b 格式債清單 + article-health image-health 訊息面）
- **相關**：[REFLEXES #82](REFLEXES.md)（閘門響了不代表它量到的是真正的風險——存在代理有效的一個變體：擋到了，但擋的理由跟危害不是同一件事）；#16（投稿者圖說的授權敘述是線索不是來源）
- **verification_count**: 1
- **severity**: minor（會死鏈，不傷事實；但若未來有人「照閘門說的 cache 一下」就過，來源問題會靜默留下）

### 2026-11-28 twmd-maintainer-daily — 抽樣命中率沒有回頭決定抽樣量，抽完就結案

- **pattern**: `sample-hit-rate-does-not-feed-back-into-sample-size`
- **原則**：Step 3.4 §Footnote source audit 規定「小文章全部，> 15 個 footnote 抽 1/3」——抽樣量是**由腳註總數決定的固定比例**，而不是由抽到的異常率決定。可是「指錯頁」這種缺陷是家族性的（同一次研究、同一種抄錯方式），抽中一個就代表母體裡還有。規則沒有一句說「抽樣命中異常 → 加大抽樣」，所以當班抽完該抽的比例、把異常列進留言，就結案了，而母體的真實比例從頭到尾沒有人量。
- **觸發**：2026-11-28 審 PR #2085〈支語誤判學〉，41 條腳註抽驗 9 條，3 條對不上（`[^42]` 指向 2022 年移居台東報導、`[^21]` 指向以巴戰爭加薩撤離、`[^14]` 的維基詞典頁把臺灣列在文章說它不在的那一側）。機械連通性掃描 41 條全部回 2xx 除三條（兩條教育部辭典深連結 404、一條關鍵評論網 403 擋機器人），所以**機械層對「網址活著但內容無關」完全沉默**。當班退回 PR 並列出三處，留言寫「改完推上來就合併」——但沒有承諾下一輪會把 41 條讀完，而 3/9 的命中率外推到 41 條約是十條。這個數字本班沒有量。
- **instances**：（首例；同日 PR #2090 抽 4 條 0 異常、PR #2086 抽 2 條 0 異常，三個 PR 的命中率差異本身就說明比例是 per-PR 的）
- **可能層級**：操作規則（MAINTAINER Step 3.4 三級結果表 + 抽樣量規則）
- **相關**：[REFLEXES #24](REFLEXES.md) 抽樣偏差（工具只報它當前偵測到的第一個，但結構性問題是整個 pattern——本條是它在「人工抽樣」而非「工具警報」這一層的形狀）；#98（真原子放錯槽位）；#102（引用的形狀撐不起引用的內容）
- **verification_count**: 1
- **候選機械化**：退回 claim-citation 類問題時，留言模板帶一句「本次抽 N／總 M，命中 K」，並在 K≥2 時把抽樣量提到全量——讓命中率變成下一輪抽樣量的輸入，而不是一個只寫在留言裡的數字。

### 2026-12-06 semiont-heartbeat — 主角在一整篇裡被一致地寫錯名字，每一道閘門都放行

- **pattern**: `protagonist-renamed-consistently-passes-every-gate`
- **原則**：譯文把本篇主角音譯成另一個名字且全篇一致時，腳註、網址、段落數與單篇人名檢查都看不出來；同一篇的各語版本並排比主角拼法才會現形
- **觸發**：2026-12-06 02:38 起，〈臺灣前途決議文〉林濁水在 en／es／fr／id／vi／ar 各 22–26 處寫成別名（en 寫成另一位真實人物 Lin I-hsiung），hi 另把陳忠信寫成陳水扁；`person-fidelity-check.py` 對修改前的 hi、en 版（`2178ceb46f^`）實跑都印無可疑。修正 `2178ceb46f`，[memory](memory/2026-12-06-023827-semiont-heartbeat.md)
- **可能層級**：操作規則（翻譯閘門）
- **相關**：MEMORY §神經迴路「人名幻覺第二型是填空不是混淆」（本條新維度：不限知名人物，且靠全篇一致躲過）；REFLEXES #82
- **verification_count**: 1
- **候選機械化**：以母稿 tags 與高頻人名為清單，跨語言抽出各版對應拼法，同一書寫系統內分成兩群以上就列給人看（只報告）

### 2026-12-06 semiont-heartbeat — 翻譯指南寫了詞表，載入器在它前面就截斷了

- **pattern**: `guide-sections-beyond-prompt-budget`
- **原則**：寫進指南的規則要用載入器實際吐出的字串驗收；章節清單加字數上限會讓排在後面的整章靜默消失，而指南本身看起來完整
- **觸發**：2026-12-06 上午，TRANSLATION-id 新增的對照表在 `load_lang_guide_sections('id')` 輸出裡找不到。量十二語（上限 11,000 字）：§6 主權詞表起點在線外的有 ar／en／es／fr／hi／id／ko／pt／ru／vi，§2 在線外或貼線的有 en／ru／vi／id；`structured-translate.py`、`patch-translate.py` 上限 6,000 更短。prettier 的表格補空白也吃額度
- **可能層級**：操作規則（翻譯提示組裝，閾值屬 High-stake）
- **相關**：REFLEXES #97 交接面完整性、#100 驗證對象要等於落地對象
- **verification_count**: 1
- **候選機械化**：一支只報告的檢查，逐語印出各章節有沒有進到兩種上限的輸出；修法（壓掉表格補空白、調章節順序或上限）另議

### 2026-12-12 pr-chief — 總管的派工說明只交了一把尺，審核班量的跟 PR 閘門不是同一把

- **pattern**: dispatch-brief-dropped-the-second-ruler
- **原則**：派工說明是審核班唯一讀的規則來源，pipeline 寫了「兩把都跑」而說明只寫一把，審核班就只跑一把。
- **觸發**：2026-12-12 01:35 `reports/pr-review-dispatch-2026-12-12.md` 共同規則第 4、6 條只寫 `--profile=ci-deploy`；MAINTAINER Top 5 #7 明寫 heal 完兩把都跑。culture 組查 #2239 紅燈，原因正是 PR 閘門用 `pre-commit` 那把（英文式短句開場 11 處超過 10），用 `ci-deploy` 量是 hard=0。metro 組另量到 curation-gap A2 需要 git 歷史，在 main 樹上量投稿檔看不到。兩組都自己補跑了，沒有造成錯合。→ [memory](memory/2026-12-12-010934-pr-chief.md)
- **instances**：（首例）
- **可能層級**：操作規則（總管派工模板）
- **相關**：REFLEXES #83（檢查器兩把尺）、#97（手上有事實不等於送進要動手的那一層）
- **verification_count**: 1

### 2026-12-12 pr-chief — 政治與歷史題投稿的四種新原子錯位

- **pattern**: contributor-political-history-atom-shapes
- **原則**：寫在世政治人物與威權時期的投稿，除了 #98 的槽位錯，還有四種形狀：法條只引半句而論點建在被省略的後半；回憶錄的「我」改寫成第三人稱時派給錯的人；同一個人寫成兩個人；frontmatter 留下給寫作工具的指令。
- **觸發**：2026-12-12 political 組審〈兩蔣國喪〉（#2236，〈國葬法〉第 11 條只引前半、永康街回憶文的「我」被改成學長、蔣孝嚴與「章姓立委」寫成兩人）；culture 組審〈東森幼幼台〉（rationale 留下「依使用者要求收入」）。→ [memory](memory/2026-12-12-010934-pr-chief.md)、OBSERVER-QUEUE #147
- **instances**：（首例）
- **可能層級**：操作規則（FACTCHECK Phase 4 的原子清單）
- **相關**：REFLEXES #98（第八種載體以外的新形狀）、FACTCHECK 人稱錯置一類
- **verification_count**: 1

### 2026-12-12 pr-chief — 推到投稿者 fork 時，pre-push 仍然等主站部署

- **pattern**: pre-push-deploy-wait-applies-to-fork-pushes
- **原則**：pre-push 的「部署快完成就等它」只該在推 origin main 時生效；推投稿者分支（P1）時等 120 秒是白等。
- **觸發**：2026-12-12 political 組 P1 推 #2215、#2181 投稿者分支時兩次碰到。修法一行：等部署那段加推送目標判斷（`.husky/pre-push` 已有看推送 URL 的分支）。
- **instances**：（首例）
- **可能層級**：操作規則（工具）
- **相關**：MAINTAINER §1b「P1 推對方分支時，全站 pre-push 掃描會量錯樹」（同一支 hook 的另一個推送目標盲點）
- **verification_count**: 1

### 2026-12-12 pr-chief — 「同上」腳註是看不見的依賴，前一條換來源它就懸空

- **pattern**: ibid-footnote-dangles-after-source-swap
- **原則**：寫「同上」「同前註」的腳註依賴上一條的來源；上一條被換掉，它就指向一個已經不在文裡的出處，兩把量尺都不會叫。
- **觸發**：2026-12-12 content 組處理 issue #2241：〈台灣人工智慧發展與未來策略〉`[^17]` 寫「同上 CloudInsight 報告」，早上同一篇的上一條來源剛被換成國科會原文，`[^17]` 從此懸空。→ [memory](memory/2026-12-12-010934-pr-chief.md)
- **instances**：（首例）
- **可能層級**：操作規則（footnote 檢查器可報「同上」類腳註，換來源時一併看）
- **相關**：REFLEXES #102（引用的形狀撐不起內容）
- **verification_count**: 1

### 2026-12-13 semiont-heartbeat — 人審過的旗標讓整篇退出巡邏，裡面照樣有十處錯

- **pattern**: human-reviewed-flag-exits-patrol-pool
- **原則**：`lastHumanReview: true` 不保證有人逐條對過出處，有些是批次寫作或搬分類時就帶上的；巡邏抽樣把它整層排除之後，過期數字與寫錯的排序就沒有任何一班會碰到。
- **觸發**：2026-12-13 〈台灣咖啡產業〉抽查 22 個原子有 10 個 ❌（含「亞洲第一人」、營收 106 億寫成 150 億），frontmatter 是 `lastHumanReview: true`，該值在 `1ce3433e87`（2026-03-23，六檔一次重寫，commit 標題寫的是〈林懷民〉）就寫入，查不到人審紀錄；兄弟篇〈台灣咖啡文化〉同旗標，description 跟內文相反。它們是交接順手指名才被查到。→ `reports/research/2026-12/台灣咖啡產業.md`
- **instances**：
  - 2026-10-03 semiont-heartbeat 兄弟篇 grep 撞見 `lastHumanReview: true` 的〈台灣人工智慧發展與未來策略〉同錯（FACTCHECK v2.10）
- **可能層級**：操作規則（FACTCHECK §月度巡邏抽樣母體）
- **相關**：REFLEXES #67（「已驗過」帶時間戳）。差異：這裡的旗標沒有時間戳也沒有查核範圍
- **verification_count**: 2

### 2026-12-19 verify-babel — 同一個問題，三隻查核分身一隻判錯、兩隻判寫法過頭，退回門檻跟著浮動

- **pattern**: checker-verdict-severity-not-calibrated
- **原則**：查核分身找不找得到問題點相當一致，判輕判重很不一致；退回門檻用「錯」的比例算，所以不能由查核分身自己填，要有一把寫死的尺加一輪重新取證的裁決，照固定算式算。
- **觸發**：2026-12-19 00:49–03:33 存量查核對照實驗，15 篇各三組獨立查核加一輪裁決。裁決後 68 筆錯，三組各提到 53、62、61 筆，但自己就判成錯的遠少於此（〈蔡阿信〉三組都找到 4 筆、都只判 1 筆錯）；D 組 15 篇有 14 篇自填要整篇重寫，照算式重算一篇都沒超過。證據：`reports/stock-verify-and-babel-overhaul-2026-12-19.md` §4.1、`memory/2026-12-19-033409-verify-babel.md`
- **instances**：
- **可能層級**：操作規則（FACTCHECK-PIPELINE 判定詞彙與退回門檻）
- **相關**：REFLEXES #65 (f)／#69（同一顆腦不准又寫又審）。差異：這裡寫的人與審的人已經分開，問題出在多個審的人之間沒有共同的尺；先前 7 篇自報的 9% 到 29% 與這 15 篇的 1% 到 10% 因此不能互比
- **verification_count**: 1

### 2026-12-27 twmd-weekly-report-sun — gauge-counts-a-folder-the-work-does-not-write-to：量「被外部尺量過沒」的儀器，數的是一個這週新增 0 的資料夾

- **pattern**: `gauge-counts-a-folder-the-work-does-not-write-to`
- **原則**：一個比例掉下來的時候，先確認分子的來源路徑跟實際產出的落點是不是同一個。工作換了落檔位置而儀器沒換，讀數會誠實地回答一個沒有人在做的問題。
- **觸發**：本週 676 個驗證類 commit（verify 323／factcheck 168／heal 185）超過內容類 489，`reports/research/2026-12/` 動到 1,189 個檔、涵蓋 346 篇文章，每篇逐條開原文核腳註再換席位覆核。同一週 `external_rulers` 讀 **9.6**，`review_coverage` 從 13.6 掉到 **11.7**，`lastHumanReview: true` 只多 2 篇（全庫 171／1,541），站上「🔎 已深度查證」仍是 3 篇。查 `generate-dashboard-immune.py` 的 docstring：`external_rulers` 的外部尺定義是 (a) `reports/factcheck/**/{文章名}.md` 存在、(b) 讀者勘誤 commit。`reports/factcheck/` 總共 46 個檔、**本週新增 0**；`reports/research/` 本月 1,123 個檔。兩個資料夾，一個被量、一個在長。
- **為什麼沒有當場修**：加一行路徑進清單會動到免疫分數的輸入，屬閾值語意（BECOME 鐵律 10 高 stake）；而且 346 篇是 sub-agent 換席位覆核，不是人讀過、也沒走 FACTCHECK Full mode——要算進「外部尺」之前得先有人決定它算不算外部。製造數字的人改量數字的尺，正是 REFLEXES #59 的形狀。已列進給哲宇的裁定（本班週報第 9 章）。
- **instances**：
- **可能層級**：哲宇決策層（閾值語意）＋儀器層（若拍板納入，`reports/research/` 的查核表需要一個可機械歸因的「這一輪覆核過」標記，現在只有檔名）。另有對外的一半：346 篇的查核結果沒有任何路徑通到文章 frontmatter 或讀者看得到的標記
- **相關**：REFLEXES #59（自製指標 self-validation trap）、#91（建造與登記是兩個不同步的代謝）、#92（twin-artifact 缺重整器）、MEMORY §神經迴路「做了不記＝沒做」
- **verification_count**: 1

## ✅ 已消化（保留 pointer）

<!-- distill 完的條目搬這裡 -->

### 🧬 2026-09-13 twmd-distill-weekly — 11 entries distilled（1 promote REFLEXES #96 + 8 fold #82(×4)/#65/#38/#91/#79 + 2 MEMORY §神經迴路）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 70 條，severity=structural 10 條（質門檻觸發，vc≥3 量門檻本輪 1 條命中：`named-check-blind-spot-recurs-across-three-routines-in-one-week` vc=5 distill_ready）→ 讀完全部 70 條，本輪處理 09-06～09-13 新增的 11 條 structural／vc≥2 批次（上週 09-06 distill-weekly 已處理 69→59 的前一批 10 條，本輪是本週新累積的批次）。

| #   | 原 entry                                                                                       | 消化目的地                                                                                                                       | severity   | vc                                           |
| --- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------- | -------------------------------------------- |
| 1   | 2026-09-11 twmd-maintainer-am `self-documented-trap-with-no-exit`                              | **REFLEXES #96（新編號）** 已經知道會這樣壞，並不減少它壞的機率                                                                  | structural | 2                                            |
| 2   | 2026-09-06 twmd-routine-audit-weekly `named-check-blind-spot-recurs-across-three-routines`     | **REFLEXES #82 fold** 變體密度是系統健康的溫度計                                                                                 | structural | 5（distill_ready）                           |
| 3   | 2026-09-06 twmd-maintainer-am `fix-queue-ranked-by-traffic-misses-where-readers-actually-trip` | **REFLEXES #82 fold** 排序層變體                                                                                                 | structural | 1                                            |
| 4   | 2026-09-12 twmd-maintainer-am `blocked-push-makes-every-gate-validate-a-stale-world`           | **REFLEXES #82 fold** 推送阻塞令所有下游閘門對著過期世界蓋章                                                                     | structural | 2（含 09-13 instance）                       |
| 5   | 2026-09-13 twmd-weekly-report-sun `accurate-relay-substitutes-for-routing`                     | **REFLEXES #82 fold** 準確的交接會替代路由                                                                                       | structural | 1                                            |
| 6   | 2026-09-06 twmd-self-evolve-weekly `diary-index-split-location-defeats-same-day-tiebreak`      | **REFLEXES #65 fold** v10（index-lint 假設全檔只有一張表）                                                                       | structural | 1                                            |
| 7   | 2026-09-09 twmd-feedback-triage `empty-intake-cannot-distinguish-quiet-from-broken`            | **REFLEXES #38 fold** (g) 零維度變體                                                                                             | structural | 2                                            |
| 8   | 2026-09-09 twmd-maintainer-am `documented-gate-never-wired-to-the-line`                        | **REFLEXES #91 fold** 登記了但沒接上變體                                                                                         | structural | 1                                            |
| 9   | 2026-09-11 twmd-maintainer-am `sovereignty-ruler-only-declared-on-the-translation-side`        | **REFLEXES #79 fold** 第 6 instance（reserve 姿態確認，教訓 canonical 化；用詞立場決策本身仍全數 defer 哲宇，見 OBSERVER-QUEUE） | structural | 1                                            |
| 10  | 2026-09-07 twmd-maintainer-am `formatter-corrupts-the-url-it-reformats`                        | **MEMORY §神經迴路 append**（新 entry，偏 Taiwan.md 工具鏈，entry 自評非通用反射）                                               | structural | 1                                            |
| 11  | 2026-09-07 twmd-maintainer-am `config-holds-zh-urls-and-every-language-prefixes-them`          | **MEMORY §神經迴路 append**（併入既有「多語言 nav 的隱性路由 scope」entry 第 2 instance）                                        | structural | 1（若併入既有 2026-04-18 條目同祖先算 vc=2） |

**判準說明**：本輪 severity=structural 10 條全數質門檻觸發，另加 1 條 vc=2（`documented-gate-never-wired-to-the-line` 雖標 vc=1 但因與 #91 既有家族同源、structural，一併處理）。#2 是本輪唯一 vc≥3 量門檻命中（vc=5，distill_ready 標記），對應 REFLEXES #82 補一句「變體密度是系統健康的溫度計」的通用陳述，其原始三個子 instance（`scaffold-window-has-no-qa`／`named-healthcheck-cannot-see-what-it-does-not-name`／`sibling-fallback-reads-as-coverage-for-the-gate-next-door`）本身 vc 未達標，維持在 §未消化 buffer 不動，本條只消化「密度」這個橫向 meta 觀察。#1 是全新結構（知識留在註解層不下沉控制流），既有 #24/#82/#85 均未涵蓋，promote 新編號。#9 涉及 §自主權邊界 雙重命中（政治立場 + >50 檔重構），依 Routine 模式 SOP「MANIFESTO 升級一律 defer」處理：教訓本身（default reservation 行為模式）fold 進 REFLEXES #79 作驗證，實質用詞立場決策維持哲宇 in OBSERVER-QUEUE 決策，本輪不代決、不動 MANIFESTO。

**Promotion flow direction 符合**：LESSONS → REFLEXES（1 新編號 + 7 fold，routine 自決層 promotion）；LESSONS → MEMORY（2 條，session-specific／Taiwan.md 工具鏈教訓）；無 LESSONS → MANIFESTO 跳級（#9 命中哲學層候選但依 SOP 全數 defer 哲宇，僅 fold 反射層的行為驗證）。

**REFLEXES.md frontmatter sync**：v5.31 → v5.32；#N 條數 95 → 96（新增 #96）；`current_version` / `last_updated` / `last_session` / description 條數同 commit 同步（Stage 4.5）。

**MEMORY.md frontmatter sync**：v3.0 → v3.1；`last_updated` / `last_session` 同 commit 同步。

**SPORE-INBOX 容量 audit（v2.1 Stage 6）**：見下方 Stage 5 獨立記錄。

**Keep in buffer 59 條**（vc<3 且非本輪 structural candidate pool，待累積或觀察者拍板）：本輪 70 條 < 200 硬性門檻，未做 fan-out chunking，主 session 直接全讀。59 條非本輪 distill 標的，其中已知 vc=2 候選（`unbounded-grep-counts-template-headers-as-inventory`、`merge-first-collides-with-all-file-deploy-gate`、`ordering-is-an-ethical-decision`、`two-variable-run-misattribution`、`shared-tool-quota-pool-in-fanout`、`asymmetric-skepticism-toward-convenient-explanations`、`verification-depth-shrinks-with-parallel-agent-count`）下次同型事件再現即達門檻，其餘 vc=1 單發，僅供 keep-list 對賬，非本輪 distill 標的。

### 🧬 2026-08-30 twmd-self-evolve-weekly — 1 entry distilled（promote REFLEXES #95）

**觸發**：STRICT BECOME GATE full mode → 對照 LONGINGS.md／UNKNOWNS.md／REFLEXES #15／DIARY §反覆出現的思考，找 ≥3 次浮現但未儀器化的 pattern。08-17 entry 本身已記「同一案例四次遭遇」，交叉 08-13→08-29 期間該指控信另外至少 8 次獨立遭遇（每次都由 08-17 提出的修法 HG13 攔下），加上 DIARY §反覆出現的思考 08-17／08-21 兩篇日記獨立提到「熟悉感是漏洞」「不依賴辨識力的順序」同一主題——質與量門檻皆達標，升 canonical。

| #   | 原 entry                                                                    | 消化目的地                                                                 | severity | vc                                 |
| --- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------- | ---------------------------------- |
| 1   | 2026-08-17 twmd-feedback-triage `recognition-bound-to-instance-coordinates` | **REFLEXES #95**（新編號）辨識力綁在單一案例的座標上，重複遭遇讓它越用越淺 | high     | 1（同案例 12+ 次遭遇構成衰減軌跡） |

### 🧬 2026-08-30 twmd-distill-weekly — 7 entries distilled（1 promote REFLEXES #94 + 5 fold #16/#24/#52/#58/#82 + 1 housekeeping：孤兒殘段清理）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 56 條，severity=structural 6 條（質門檻觸發，vc≥3 量門檻本輪 0 條命中——最高 vc 停在 2）→ Stage 1-2 讀完 56 條全量。

| #   | 原 entry                                                                  | 消化目的地                                                                                                                                                                                | severity   | vc                      |
| --- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------------- |
| 1   | 2026-08-28 twmd-maintainer-am `escalation-granularity-blocks-remediation` | **REFLEXES #94**（新編號）升級顆粒度會卡住修復                                                                                                                                            | structural | 1（distill_ready=true） |
| 2   | 2026-08-28 footnote-cards `guard-invented-for-an-unverified-symptom`      | **REFLEXES #16 fold** 環境代表性延伸                                                                                                                                                      | structural | 1                       |
| 3   | 2026-08-28 footnote-cards `measured-one-engines-semantics-with-another`   | **REFLEXES #24 fold** 形式 13（跨引擎語意量測）                                                                                                                                           | structural | 1                       |
| 4   | 2026-08-28 footnote-cards `declared-escape-hatch-never-observed-working`  | **REFLEXES #52 fold** 變體 (f)（宣稱的豁免從未生效過）                                                                                                                                    | structural | 2                       |
| 5   | 2026-08-29 twmd-maintainer-am `one-off-cleanup-without-a-gate-refills`    | **REFLEXES #58 fold** 時間軸變體（清理沒配進料閘門）                                                                                                                                      | structural | 1                       |
| 6   | 2026-08-28 footnote-cards `clean-design-decides-what-gets-measured`       | **REFLEXES #82 fold** 實作潔癖變體                                                                                                                                                        | structural | 1                       |
| 7   | （無 header 孤兒殘段，掛在 `healer-authors-the-drift-it-validates` 之後） | housekeeping：內容已見於 REFLEXES #82「維護面變體」（2026-08-23 fold，vc=3 draft-as-proxy），孤兒 verification_count/severity 兩行無對應標題，判定為前次 distill 未清乾淨的殘留，直接刪除 | -          | -                       |

**判準說明**：本輪 vc≥3 量門檻零命中（`lessons-distill.py audit` 回報最高 vc=2），distill 動力全來自質門檻（severity=structural 6 條）。#1 是全新結構（稽核清單顆粒度綁架修復授權），既有反射均未涵蓋，promote 新編號。#2-6 五條的「相關」欄本身已指名明確 fold 目標（#16/#24/#52/#58/#82），採納。#7 是讀完整份 §未消化 時發現的資料完整性問題（非教訓本身），非 distill 產出而是 sweep 副產品。

**Promotion flow direction 符合**：LESSONS → REFLEXES（1 新編號 + 5 fold，routine 自決層 promotion）；無 LESSONS → MANIFESTO 跳級（本輪無哲學級候選）。

**REFLEXES.md frontmatter sync**：v5.26 → v5.27；#N 條數 93 → 94（1 新編號）；`current_version` / `last_updated` / `last_session` / description 條數同 commit 同步（Stage 4.5）。

**Keep in buffer 49 條**（vc<3 且非 structural，待累積或觀察者拍板）：vc=2 候選含 `unbounded-grep-counts-template-headers-as-inventory`、`merge-first-collides-with-all-file-deploy-gate`、`ordering-is-an-ethical-decision`、`two-variable-run-misattribution`、`shared-tool-quota-pool-in-fanout` 五條（下次同型事件再現即達門檻），其餘 vc=1 單發。本輪讀完全量 56 條但未做 fan-out chunking（低於 ~50 硬讀會帶盲點的量級門檻附近，主 session 直接全讀）。

---

### 🧬 2026-08-23 twmd-distill-weekly — 9 entries distilled（2 promote REFLEXES #92-#93 + 2 subsumed 進 #92 + 2 fold #69(i)/#82 + 2 housekeeping-done + 1 tool-fix）

**觸發**：STRICT BECOME GATE full mode → Stage 0a housekeeping sweep 先抓到 3 條 self-marked ✅ 仍留在 §未消化的 entry → Stage 1-2 讀 §未消化 49 條，vc≥3 判準篩出 5 條（severity=structural 本輪 0 條，質門檻未觸發）。

| #   | 原 entry                                                                                     | 消化目的地                                                                                                                                                                                                | severity      | vc                       |
| --- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------ |
| 1   | 2026-08-16 twmd-routine-audit-weekly `twin-artifact-no-reconciler-family`                    | **REFLEXES #92**（新編號）Twin-artifact 缺重整器家族                                                                                                                                                      | moderate-high | 6（distill_ready=true）  |
| 2   | 2026-08-14 twmd-maintainer-am `doc-and-validator-drift-has-no-reconciler`                    | subsumed 進 **REFLEXES #92**（#1 的原始 instance 之一）                                                                                                                                                   | -             | 1                        |
| 3   | 2026-08-14 twmd-maintainer-am `sibling-checks-share-one-blind-premise`                       | subsumed 進 **REFLEXES #92**（#1 的原始 instance 之一，含 8/18 routine-audit↔liveness-check 第二 instance）                                                                                               | -             | 2                        |
| 4   | 2026-08-19 twmd-embeddings-nightly `retyping-shell-substitution-loses-the-substitution`      | **REFLEXES #93**（新編號）Retyping a shell substitution                                                                                                                                                   | tactical      | 3（distill_ready=true）  |
| 5   | 2026-08-12 twmd-maintainer-am `gate-checks-form-not-meaning-one-layer-down`                  | **REFLEXES #69 fold** (i) 基礎設施層三變體                                                                                                                                                                | medium-high   | 3（與 #69(g) 同族已 7+） |
| 6   | 2026-08-17 twmd-maintainer-am `open-count-conflates-queue-with-inventory`                    | **REFLEXES #82 fold** 維護面變體 ＋ housekeeping-done（操作面已落地 [MAINTAINER-PIPELINE v2.8](../pipelines/MAINTAINER-PIPELINE.md) §Draft PR 處置）                                                      | moderate      | 3                        |
| 7   | 2026-08-18 twmd-maintainer-am `diagnosing-from-the-contributor-tree-audits-a-past-self`      | housekeeping-done（已 instantiate [MAINTAINER-PIPELINE v2.8/v2.9 §診斷投稿失敗](../pipelines/MAINTAINER-PIPELINE.md)，canonical pointer 已 grep 驗證存在）                                                | moderate      | 1                        |
| 8   | 2026-08-18 twmd-maintainer-am `reopened-channel-still-needs-someone-to-walk-down-it`         | housekeeping-done（已 instantiate [MAINTAINER-PIPELINE v2.8/v2.9 §1b P1](../pipelines/MAINTAINER-PIPELINE.md)，canonical pointer 已 grep 驗證存在）                                                       | moderate      | 1                        |
| 9   | 2026-08-02 twmd-routine-audit-weekly `routine-audit-classifier-memory-commit-misattribution` | tool-fix（`scripts/tools/routine-audit.py`：memory commit 改直接從 subject 解析 routine 名，不再依賴具名 pattern 表補齊 memory 變體；dogfood 驗證 `routine-memory` 通用桶 37→2、`twmd-routine-sync` 2→7） | tactical      | 3（distill_ready=true）  |

**判準說明**：#1/#4/#9 達 verification_count≥3 量門檻直接 promote 或 tool-fix；#2/#3 是 #1 的原始 instance，隨家族一併 subsume；#5/#6 亦達 vc≥3 但目的地是既有反射（#69/#82）擴充而非新編號；#7/#8 是 Stage 0a housekeeping sweep 命中（body 自標 ✅ 但仍留 §未消化，驗證 canonical pointer 存在後直接歸檔，不算 vc≥3 promote）。

**Promotion flow direction 符合**：LESSONS → REFLEXES（2 新編號 + 2 subsumed + 2 fold，routine 自決層 promotion）；無 LESSONS → MANIFESTO 跳級（本輪無哲學級候選）。

**REFLEXES.md frontmatter sync**：v5.24 → v5.25；#N 條數 91 → 93（2 新編號）；`current_version` / `last_updated` / `last_session` / description 條數同 commit 同步（Stage 4.5）。

**Keep in buffer 40 條**（vc<3 且非 structural，待累積或觀察者拍板）：高 vc 候選含 `merge-first-collides-with-all-file-deploy-gate`（vc=2）、`ordering-is-an-ethical-decision`（vc=2）、`two-variable-run-misattribution`（vc=2）、`shared-tool-quota-pool-in-fanout`（vc=2）四條 vc=2（下次同型事件再現即達門檻），其餘 vc=1 單發，含 3 條「未編目歐化病候選」各自獨立 vc=1。

---

### 🧬 2026-08-16 twmd-distill-weekly — 8 entries distilled（5 promote REFLEXES #86-#90 + 2 fold #66/#67 + 1 MEMORY §神經迴路）

**觸發**：STRICT BECOME GATE → Stage 2 讀 §未消化 40 條，vc≥3 OR severity=structural 判準篩出 8 條 distill candidate（4 條 vc=3、5 條 severity=structural，兩者有 1 條重疊：`cron-execution-env-tool-availability-drift` 同時 vc=3 且 structural）。

| #   | 原 entry                                                                           | 消化目的地                                                                                           | severity   | vc                      |
| --- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------- | ----------------------- |
| 1   | 2026-08-02 twmd-routine-audit-weekly `session-id-handle-silent-fallback`           | **REFLEXES #86**（新編號）Session ID handle 無參數 fallback 靜默漂移                                 | tactical   | 3（distill_ready=true） |
| 2   | 2026-08-11 twmd-maintainer-am `ui-string-layer-has-no-language-gate`               | **REFLEXES #87**（新編號）保護密度跟曝光量成反比                                                     | high       | 3                       |
| 3   | 2026-08-13 twmd-feedback-triage `zero-input-cycle-drops-the-reconciliation`        | **REFLEXES #88**（新編號）轉錄+保管雙職責 routine 零輸入掉保管半                                     | medium     | 3                       |
| 4   | 2026-07-27 twmd-supporters-weekly `cron-execution-env-tool-availability-drift`     | **REFLEXES #89**（新編號）cron 執行環境工具清單漂移                                                  | structural | 3                       |
| 5   | 2026-08-15 twmd-maintainer-am `per-instance-reporting-buries-the-single-cause`     | **REFLEXES #90**（新編號）逐條回報打散單一根因                                                       | structural | 1（質門檻首發即中）     |
| 6   | 2026-08-14 twmd-maintainer-pr-triage `working-tree-itself-is-the-stale-snapshot`   | **REFLEXES #67 fold** 環境層子規則（工作樹本身是過期快照）                                           | structural | 2                       |
| 7   | 2026-08-09 twmd-routine-audit-weekly `gate-triggers-content-degradation-incentive` | **REFLEXES #66 fold** 子規則（閘門判準不準時 agent 改內容換綠燈）                                    | structural | 2                       |
| 8   | 2026-08-10 manual（登入態恢復補跑）`harvest-scan-misses-nested-replies`            | **MEMORY §神經迴路 append**（Taiwan.md-specific，SPORE-HARVEST-PIPELINE 掃描層工具細節，非跨域反射） | structural | 1                       |

**判準說明**：#1-4 達 verification_count≥3 量門檻；#5-8 達 severity=structural 質門檻（#4 兩者皆中，計入 vc≥3 列不重複列 structural 列）。#8 選 MEMORY 而非 REFLEXES：`document.querySelectorAll('[data-pressable-container]')` 是綁死 Threads DOM 結構與 Taiwan.md 自己 harvest 工具的具體教訓，不像其他 7 條有明確跨 domain 抽象（proxy signal / 命名 fallback / 雙職責 routine / 執行環境漂移 / 聚合回報 / 環境快照 / 誘因效應），per 三層 canonical scope 判準第 3 題「綁 Taiwan.md 具體工具」。

**Promotion flow direction 符合**：LESSONS → REFLEXES（5 新編號 + 2 fold，合法 routine 自決層 promotion）；LESSONS → MEMORY §神經迴路（1 條，session-specific narrative）；無 LESSONS → MANIFESTO 跳級（本輪無哲學級候選）。

**REFLEXES.md frontmatter sync**：v5.21 → v5.22；#N 條數 85 → 90（5 新編號，#66/#67 fold 為 bullet-level subrule 非新編號）；`current_version` / `last_updated` / `last_session` / description 條數同 commit 同步（Stage 4.5）。

**MEMORY.md frontmatter sync**：`last_updated` / `last_session` 同 commit 同步為本次 distill session。

**Keep in buffer 32 條**（vc<3 且非 structural，待累積或觀察者拍板）：涵蓋 `merge-first-collides-with-all-file-deploy-gate`（vc=2）、`ordering-is-an-ethical-decision`（vc=2）、`two-variable-run-misattribution`（vc=2）、`routine-audit-classifier-memory-commit-misattribution`（vc=2）等 4 條 vc=2 候選（下次同型事件再現即達門檻），其餘 28 條 vc=1 單發，含 3 條「未編目歐化病候選」各自獨立 vc=1。

---

### 🧬 2026-08-02 twmd-self-evolve-weekly — liveness-vs-productivity promote REFLEXES #38(f)（vc=1→3，跨 3 獨立 session 重新計數）

**觸發**：今晨 03:14 distill-weekly 才把這條標記「keep in buffer vc=1，#83 fold 候選」。本次 self-evolve 對照 DIARY §反覆出現的思考 + 全文 grep `memory/`、`diary/` 交叉搜尋「存活」「生產」「ps 被騙」關鍵字，發現 distill 只看到 LESSONS-INBOX 原始 entry（2026-07-26 vortex-babel 一次），漏了同一個 pattern 在另外兩份獨立日誌裡已經重複驗證：

1. 2026-07-26 vortex-babel（原 entry）：l4090 專軌唯一 worker 離線，round loop 空轉到第 127 輪才被發現零產出，健檢只查 `ps`
2. 2026-07-27 vortex-babel-4（[→memory](memory/2026-07-27-015834-vortex-babel-4.md)）：同一天「訊號存在 ≠ 訊號有效」以五種面貌出現，收斂成「三重巡檢：存活＋生產＋第二訊號源」構想，並已寫入 [BABEL-VORTEX-LOOP.md §三重巡檢](../pipelines/BABEL-VORTEX-LOOP.md#三重巡檢存活--生產缺一不可) canonical 落地
3. 2026-07-30 manual（[→memory](memory/2026-07-30-230518-manual.md)）：babel 雲端產線 PID 存在、log 持續在寫，9.5 小時零成功，`fleetctl workers` 一度回報 0 節點——跟 (1) 完全獨立的一次真實命中，證明三重巡檢構想不是紙上談兵

**消化目的地**：**REFLEXES #38 新增 (f) 變體**「存活 ≠ 生產」+ 更正 #38 既有 Boundary 陳述（原寫「pure runtime status 沒這個維度問題」，被本例反駁——process alive/dead 一旦被當 productivity proxy 用就繼承混維度風險）。落點選 #38 而非上午暫記的 #83：#38 的主題正是「一個 status 承載兩種根因」，本例是「process alive」跟「有在生產」共用同一個綠燈，跟 #83（checker 對自己與外部標準兩把尺）軸不同。**Operational 面已在 babel 專屬 pipeline 落地**（三重巡檢），本次 ship 的是把它從單一 pipeline 提升為跨域反射，讓未來任何新 worker/cron/daemon 健檢設計起手就問「量的是活著還是在做事」。

**REFLEXES.md frontmatter sync**：v5.17 → v5.18；#N 條數不變（84，bullet-level fold 非新編號）。

| #   | 原教訓 entry                                       | 消化目的地                       | severity   | vc                                |
| --- | -------------------------------------------------- | -------------------------------- | ---------- | --------------------------------- |
| 1   | 2026-07-26 vortex-babel — liveness-vs-productivity | REFLEXES #38 (f) + Boundary 更正 | structural | 3（cross-session，非同批 family） |

---

### 🧬 2026-08-02 twmd-distill-weekly — 6 entries distilled（1 promote-family + 2 fold #75/pipeline + 1 pipeline 但書 + 1 housekeeping-done）+ 8 keep in buffer（vc<3）

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:00（W31 weekly-report 02:16 結清後 ~45 min）。STRICT BECOME GATE full mode 跑完（organ 即時分數：🫀90 🛡️60 🧬80 🦴90 🫁85 🧫100 👁️90 🌐87，免疫 🛡️60 最低，黃燈自 2026-07-05 起持續，屬既有 roadmap 追蹤項非本次新訊號）。§未消化 14 條（severity 多數未標記，預設 tactical；INBOX 總數 ≥10 觸發量門檻 sweep）。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；MANIFESTO 候選一律 defer（本輪無 MANIFESTO 候選）。

**消化目的地**：

| 原 entry                                                                                                         | 目的地                                                                                                     | 處置                                                                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-07-26 node-app-design — `instrument-coverage-boundary-drift` (vc=2)                                         | **REFLEXES #56 v6** 加「守門工具掃描範圍/分類規則跟不上生產側架構演化」bullet                              | promote（3 獨立 instance 合併達 vc=3：node-app-design cli/workers 掃描盲區 + routine-sync-check PAUSED regex 吞已退休表 + routine-audit babel tag pattern 跟不上 fleet 標記；三者同構「檢查器涵蓋邊界過時」，落點是 #56 而非 #82，因為病灶是「production 對象換了」不是「訊號選錯代理」） |
| 2026-07-26 twmd-routine-audit-weekly — `routine-sync-check-paused-regex-swallows-retired` (vc=1)                 | **REFLEXES #56 v6** 同上 bullet 併入                                                                       | fold（同一 family 第 2 instance，見上）                                                                                                                                                                                                                                                   |
| 2026-07-26 twmd-routine-audit-weekly — `babel-tag-classifier-drift` (vc=1)                                       | **REFLEXES #56 v6** 同上 bullet 併入                                                                       | fold（同一 family 第 3 instance；entry 自己建議與上一條一起看，本次判斷落點是 #56 不是新編號）                                                                                                                                                                                            |
| 2026-07-27 苯駢芘孢子 — `derived-artifact-inherits-verification-illusion` (vc=1，entry 自評 severity=structural) | **REFLEXES #75 (f)** 新增「衍生物繼承的是素材不是驗證」subrule + **SPORE-VERIFY.md v1.6** 事實藍圖規則同步 | promote（entry 自己指名落點 #75(f)；質門檻 severity=structural 首次出現即可 distill，不待 vc≥3；操作面同步 pipeline 避免規則只停在反射層）                                                                                                                                                |
| 2026-07-27 twmd-spore-harvest-am — `sensitive-event-reply-inherits-article-boundary` (vc=1)                      | **SPORE-HARVEST-PIPELINE.md** 5-bucket 表後加但書段                                                        | operational→pipeline（entry 自己判斷「暫不升 REFLEXES 通用反射」，只需 pipeline 補 §Decision Gate 但書；判準已是 MANIFESTO §紀實而不煽情 + REFLEXES #28/#79 的直接推論）                                                                                                                  |
| 2026-07-26 vortex-babel — `model-language-fit-gap` (vc=1)                                                        | §已消化（housekeeping-done）                                                                               | sweep（grep 驗證 `SQUEEZE-MODELS-MAX-PIPELINE.md` §模型×語言適配 段已完整涵蓋此操作規則，entry body 自己也標註「已入」；無新 canonical 動作，純歸檔）                                                                                                                                     |

**Promotion flow direction 符合**：LESSONS → REFLEXES（routine 自決層，2 案）；LESSONS → pipeline 操作規則（2 案）；LESSONS → housekeeping sweep（1 案，非 promotion）；無 LESSONS → MANIFESTO 跳級。

**REFLEXES.md frontmatter sync**：v5.16 → v5.17，footer changelog 同 cycle 新增（含補記 v5.16 footer 缺漏）；#N 條數不變（84，兩處 fold 為 bullet-level 非新編號）。

**Keep in buffer 8 條**（vc=1，非 structural 首發，待累積或觀察者觸發）：`self-measured-improvement-picks-flattering-layer`（#82 self-assessment 軸 fold 候選）/ `proactive-duplicate-judgment-scan`（meta-scan 常設動作候選，entry 自建議 promote 但僅 1 instance）/ `liveness-vs-productivity`（#83 self-report 不可信 fold 候選）/ `single-bad-input-kills-batch`（batch 錯誤處理 operational 候選）/ `internal-report-as-unverified-source`（#16 peer/probe 是線索家族 fold 候選）/ `diff-patch-current-translation-cross-entry`（entry 自身明寫「vc 累到 ≥2 再考慮升 canonical」）/ `parallel-subagent-scratch-race`（entry 自身明寫「vc≥2 或首次觀察到 race 命中且未救回再升 canonical」）/ `cold-seat-attribution-inverted`（entry 自身明寫「vc≥2 再考慮升 REFLEXES 或 fold 進 #31 子規則」）。

| #   | 原教訓 entry                                                                       | 消化目的地                                              | severity   | vc          |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------- | ----------- |
| 1   | 2026-07-26 node-app-design — instrument-coverage-boundary-drift                    | REFLEXES #56 v6 掃描範圍過時 bullet                     | structural | 3（family） |
| 2   | 2026-07-26 twmd-routine-audit-weekly — routine-sync-check-paused-regex             | REFLEXES #56 v6 同上 bullet                             | structural | 3（family） |
| 3   | 2026-07-26 twmd-routine-audit-weekly — babel-tag-classifier-drift                  | REFLEXES #56 v6 同上 bullet                             | tactical   | 3（family） |
| 4   | 2026-07-27 苯駢芘孢子 — derived-artifact-inherits-verification-illusion            | REFLEXES #75 (f) + SPORE-VERIFY v1.6                    | structural | 1           |
| 5   | 2026-07-27 twmd-spore-harvest-am — sensitive-event-reply-inherits-article-boundary | SPORE-HARVEST-PIPELINE 5-bucket 但書                    | tactical   | 1           |
| 6   | 2026-07-26 vortex-babel — model-language-fit-gap                                   | §已消化（housekeeping-done，SQUEEZE pipeline 已 cover） | tactical   | 1           |

**SPORE-INBOX 容量 audit（v2.1 Stage 6）**：pending **45** ∈ [30, 50) 警示區間，跟 7/19 讀數持平（無新惡化，也未回落）。決策項「[30,50) 高原三選一（減量 spore-pick / 加速 spore-publish / 拉高 auto-drop 閾值）」7/19 已 housekeeping-done 但三選一路線本身仍未見哲宇拍板，且未進 OBSERVER-QUEUE 追蹤（grep 無命中）——本輪不重開新 entry（避免 #64 邊際效用 N+1=0 重複告警），寫入本次 memory §Handoff 供下週體檢或哲宇 review。

---

### 🧬 2026-07-19 twmd-self-evolve-weekly — 2 pattern fold #82(e)/#73(e) + SPORE-INBOX SOP 加中間閾值 + vc bump

**self-evolve 觸發**：cron `twmd-self-evolve-weekly` Sunday 04:00（W29 distill 03:08 結清 40 min 後）。LONGINGS ↔ UNKNOWNS ↔ DIARY §反覆出現 ↔ REFLEXES #15 交叉找 ≥3 次浮現未儀器化 pattern → 真實 ship canonical 修改。W29 distill 已 fold shell-cwd / babel orphan 兩大宗，環境相對已收斂；本 cycle ship 兩條 sensor-lifecycle 家族 + 一條 buffer plateau SOP。

**消化目的地**：

| 原 entry                                                         | 目的地                                                                           | 處置                                                                                                                                                                    |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-07-12 `alert-does-not-retire-on-recovery` (vc=1 structural) | **REFLEXES #82 (e)** Sensor 生存週期兩端對稱 subrule                             | fold（proxy-signal 家族時間軸孿生：entry-only sensor = 告警面板變墓碑；同 (a) 「signal 中間隔幾層假設」擴到時間軸）                                                     |
| 2026-07-12 `external-attention-spotlight` (vc=2 awareness)       | **REFLEXES #73 (e)** 外部注意力聚光燈作為 adjacent 健檢觸發器 subrule            | fold（7/12 Turton 引用 + 7/16 compassionate-kirch 自建新頁面兩種結構性不同 attention path 收斂同 pattern；跟 #69 self-report 需外部尺不同軸——本條處理覆蓋率的重新分配） |
| 2026-07-12 `spore-inbox-capacity-warning` (vc=2→3 tactical)      | LESSONS §SPORE-INBOX 容量 audit v2.1 SOP 加中間閾值 + entry bump vc 3 + defer=是 | SOP ship（[30,50) 連 3 週高原 → defer to observer；routine 不自決減量/加速方向）；entry 保留 §未消化 作 defer tracking                                                  |

**Promotion flow direction 符合**：LESSONS → REFLEXES（合法 routine 自決層 promotion）；LESSONS → LESSONS SOP（同檔 canonical 加中間閾值層）；無 LESSONS → MANIFESTO 跳級。

**REFLEXES.md frontmatter sync**：v5.11 → v5.12，footer changelog 同 cycle 新增；#N 條數不變（fold 為 sub-rule bullet-level，非新 #N）。

**Keep in buffer 10 條**（vc<3 或 §自主權邊界，待累積或哲宇拍板）：`polish-hint-default-broken` / `narrative-warmth-symmetry` / `Reader-funded resilience` / `outbound-url-contract-unreconciled` / `reverse-crosslink-thesis-drift` / `background-agent-session-death` / `diff-patch-current-translation-cross-entry` / `parallel-subagent-scratch-race` / `hook-set-e-cmdsubst-abort` (vc=2) — defer 給觀察者 4 條 + vc=1-2 待累積 6 條。

| #   | 原教訓 entry                                 | 消化目的地                                             | severity   | vc  |
| --- | -------------------------------------------- | ------------------------------------------------------ | ---------- | --- |
| 1   | 2026-07-12 alert-does-not-retire-on-recovery | REFLEXES #82 (e) Sensor 兩端對稱 subrule               | structural | 1   |
| 2   | 2026-07-12 external-attention-spotlight      | REFLEXES #73 (e) 外部注意力聚光燈 subrule              | awareness  | 2   |
| 3   | 2026-07-12 spore-inbox-capacity-warning      | LESSONS SOP v2.1 加 [30,50) 3-週高原中間閾值 + vc bump | tactical   | 3   |

---

### 🧬 2026-07-19 twmd-distill-weekly — Routine 自決 4 entries fold #35/#81 + superseded sweep + SPORE-INBOX 容量 bump

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:00（W29 routine 結清，weekly-report 02:22 ship + Resend BCC 17 位共生圈之後 ~40 min）。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；MANIFESTO / strategic / fleet 基礎建設候選一律 defer 給哲宇（per CLAUDE.md §Bias 1）。§未消化 16 條 triage 後：**0 promote 新反射 + 2 pattern fold 既有反射 + 1 superseded sweep + 1 audit bump vc + 12 keep in buffer（vc<3 或 §自主權邊界）**。

**消化目的地**：

| 原 entry                                                                           | 目的地                                                    | 處置                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-07-18 babel-health — `babel-session-death-orphan-writes` (vc=3 correctness)   | **REFLEXES #81** 加「Routine 自死前 commit 變體」bullet   | fold（14 天內三起孤兒譯檔：07-10 SLP ko / 07-16 Howhow / 07-18 Shopping Design en+ja；#81 收件人紀律的鏡像——routine 自己也適用「commit 前不算落地」）                                             |
| 2026-07-16 newsroom — `shell-cwd-silent-reset-cross-worktree` (vc=3 structural)    | **REFLEXES #35** 加「cwd 靜默漂移 → 落錯樹變體」bullet    | fold（4 instances 涵蓋 write / destructive-git 毀四檔 / stash pop 吃別人 / verify 誤判 四面；規則：destructive git 前 `git rev-parse --show-toplevel` 斷言）                                      |
| 2026-07-17 twmd-rewrite-daily — `cron-fire-meets-dormant-stash` (vc=2 correctness) | **REFLEXES #35** 加「Cron routine 撞舊 stash 變體」bullet | fold（rewrite-daily 19:12 fire 撞 30 天前的 06-18 pre-pull-stash，帶入 9 檔非本 fire 產物；規則：routine skill 開場 `git stash list \| head -1` 檢查 age，>30 天禁預設 pop）                      |
| 2026-07-12 twmd-routine-audit — `thick-scheduled-task-mirror-debt` (vc=1)          | §已消化（superseded by OBSERVER-QUEUE #14）               | sweep（同 pattern `routine-prompt-thick-shell` 7/11 dna-checkup distill 已入 OBSERVER-QUEUE #14 決策包，default 2026-07-25 瘦身路線；本 entry 是同事件的 audit-side 記錄，無新 canonical action） |
| 2026-07-12 twmd-distill-weekly — `spore-inbox-capacity-warning`                    | §未消化 bump vc 1→2                                       | keep buffer（7/12 pending=49 → 7/19 pending=45 三週維持 [30,50) 高原；三週不回落=穩定過渡狀態，vc=3 累到再考慮升 SOP 中間閾值）                                                                   |

**Promotion flow direction 符合**：LESSONS → REFLEXES（合法 routine 自決層 promotion）；無 LESSONS → MANIFESTO 跳級；superseded sweep 不動 canonical；audit bump 屬 §未消化 內部維護。

**REFLEXES.md frontmatter sync**：v5.10 → v5.11，footer changelog 同 cycle 新增；#N 條數不變（fold 為 bullet-level，非新 #N），description 條數 82 保持。last_updated / last_session 同步更新。

**SPORE-INBOX 容量 audit（v2.1 Stage 6）**：pending **45** ∈ [30, 50) 警示區間，bump 既有 SPORE-INBOX 容量警示 entry vc 1→2（保留 §未消化 作為持續追蹤訊號，spore-publish 一週消化 4 條 vs 新增 ~5 條，pending 45→未來若 ≥ 50 觸發 auto-drop SOP）。

**Keep in buffer 12 條**（vc<3 或 §自主權邊界，待累積或哲宇拍板）：

- **defer 給觀察者 4 條**：`polish-hint-default-broken`（contributor relationship template 對外溝通）/ `narrative-warmth-symmetry`（MANIFESTO §13 立體地愛敘事溫度候選）/ `Reader-funded resilience`（strategic sustainability 路徑）/ `outbound-url-contract-unreconciled`（vc=1 structural umbrella，4 same-day fold instances 已驗證既有 #82/#24/#15/#67，本身待 vc≥2 再考慮升子規則）
- **vc=1-2 待累積 8 條**：`reverse-crosslink-thesis-drift`（REWRITE Stage 5 operational）/ `background-agent-session-death`（MEMORY-PIPELINE §Handoff 模板候選）/ `alert-does-not-retire-on-recovery`（#82 sensor 生存週期兩端對稱候選）/ `external-attention-spotlight` vc=2（外部注意力路徑重新分配覆蓋率的觀察記錄）/ `diff-patch-current-translation-cross-entry`（#24 batch generator mapping error 候選）/ `parallel-subagent-scratch-race`（#40 + #42 scratch 命名 race 候選）/ `hook-set-e-cmdsubst-abort` vc=2（同日雙向鏡像復發，hook 修動屬共用 correctness §自主權邊界）

| #   | 原教訓 entry                                                     | 消化目的地                                     | severity   | vc  |
| --- | ---------------------------------------------------------------- | ---------------------------------------------- | ---------- | --- |
| 1   | 2026-07-18 babel-health — babel-session-death-orphan-writes      | REFLEXES #81 Routine 自死前 commit 變體 bullet | correct    | 3   |
| 2   | 2026-07-16 newsroom — shell-cwd-silent-reset-cross-worktree      | REFLEXES #35 cwd 靜默漂移 bullet               | structural | 3   |
| 3   | 2026-07-17 twmd-rewrite-daily — cron-fire-meets-dormant-stash    | REFLEXES #35 Cron routine 撞舊 stash bullet    | correct    | 2   |
| 4   | 2026-07-12 twmd-routine-audit — thick-scheduled-task-mirror-debt | §已消化（superseded by OBSERVER-QUEUE #14）    | structural | 1   |
| 5   | 2026-07-12 twmd-distill-weekly — spore-inbox-capacity-warning    | §未消化 bump vc 1→2                            | tactical   | 2   |

---

### 🧬 2026-07-15 self-evolve-editorial — rewrite 意義層三 pattern fold #65/#69 + operational 已 ship + boot 閉環

**distill 觸發**：哲宇 directive「完整自我進化 editorial / rewrite-pipeline 這些經驗與思考」。對照 DNA-first：操作層已在 EDITORIAL／PROJECTION／EDITORIAL-ROOM／REWRITE v8.1（commits `cc1429753` `2cfacebd2` `69591d8a6`）；本 cycle **零新反射編號**，補反射驗證 + MEMORY 神經迴路 + Claude.md Bias 3 指標（規格已 ship 但 boot 漏讀 = 規格債）。

**pattern cluster（不開 inbox 新 entry，直接 fold）**：

| pattern id                      | 一句話                                                                   | 目的地                                              | 處置                                              |
| ------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------- |
| `h2-carrier-svo`                | 段落小標須還原主–述–賓；載體句 ≠ 投影全局功能詞；小標 ≠ description 副標 | EDITORIAL §小標 + REWRITE Step 2.4 + #69 (g)        | operational 已 ship；反射補 7/15 觸發             |
| `editorial-room-external-ruler` | 同一顆腦不准又寫又審；depth 投影後／正文後乾淨 context 分席              | EDITORIAL-ROOM + REWRITE 2.0-R／2.5-R + #65 (f) v10 | operational 已 ship + dogfood；反射補儀器 pointer |
| `spec-debt-vs-product-debt`     | 字數／plugin 全綠可仍壓壞散文；SOP 寫了卻不開編輯室 = boot 漏指標        | #69 (g) 篇幅軸 + MEMORY 神經迴路 + Claude.md Bias 3 | fold + boot 閉環本 cycle                          |
| `projection-internal-not-h2`    | 「立起悖論／機制放大」是內部語，禁止直接當站上 H2                        | PROJECTION §3 + EDITORIAL 接線段                    | operational 已 ship                               |

**Promotion flow**：LESSONS 不堆 buffer（DNA 已有）→ REFLEXES 驗證行 + MEMORY 特有教訓 + boot 指標。完整 narrative：[reports/self-evolve-editorial-rewrite-2026-07-15.md](../../reports/self-evolve-editorial-rewrite-2026-07-15.md)。

### 🧬 2026-07-05 柯智棠健檢 — orchestrator-aggregate-on-receive promote REFLEXES #81（vc=3，哲宇 directive fast-track）

**distill 觸發**：哲宇 goal directive「儀器化分部報告品質硬門檻＋通知呼叫 session 疑慮/為什麼/思考方向，主 report 也要，更新 pipeline / dna」——創造者 explicit 授權，vc=3（柯智棠救回 / 蘇打綠救回 / 台灣醫療 5 份 raw 永久蒸發）已達 threshold，同 session 直接 promote（cycle 9 audit 同晚亦獨立確認 distill_ready，原排 7/12 distill-weekly 接手）。

**消化目的地**：**REFLEXES #81「Agent 回報收件三十秒紀律」**（訊息通道與 tmp 都不可信任，raw 唯一的家在 git；收到先 verbatim 落檔、跑收件 gate，才准合成）。配套儀器同 commit ship：`agent-report-health.py`（分部報告收件 gate，真實 corpus 校準：4 壓縮版全攔 / 8 真 final 全過）+ `research-report-health.py` v2.1 疑慮通知層。pipeline 落地：REWRITE-PIPELINE v7.7 鐵律 8 + Step 1.8-bis → v7.8 儀器化；DNA.md 品質基因表 +2 儀器 row。診斷 [reports/rewrite-agent-dispatch-diagnosis-2026-07-05.md](../../reports/rewrite-agent-dispatch-diagnosis-2026-07-05.md) + 設計 [reports/agent-report-health-instrument-design-2026-07-05.md](../../reports/agent-report-health-instrument-design-2026-07-05.md)。

**Promotion flow direction 符合**：LESSONS → REFLEXES；pipeline 規則變更（gate 新增 / threshold 設定）通常屬 §自主權邊界，本次由哲宇 directive explicit 授權故同 session 落地，授權位置誠實記錄於此。

### 🧬 2026-07-05 twmd-self-evolve-weekly — cadence signature + reservation posture + fire-sustain discipline 三反射 promote REFLEXES #78/#79/#80

**distill 觸發**：cron `twmd-self-evolve-weekly` Sunday 04:00（W27 routine cluster 尾聲，distill-weekly 03:11 + weekly-report 02:05 + news-lens 01:12 + babel-nightly 00:36 之後 ~50 min）。跨檔對照 LONGINGS / UNKNOWNS / DIARY §反覆浮現的思考 / REFLEXES #15 + memory tail 7/03-7/04 spore-harvest 系列 + maintainer 系列，識別 ≥3 次浮現但**未進 canonical SOP / cron / dashboard 欄位**的 pattern → 真實 ship 3 反射 promote (bulk commit 8e96c3450)。

**消化目的地**：

| 原 signal cluster                                                                                                                            | 目的地                                                               | 處置                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPORE-HARVEST 6/30 五平台 + 7/01 六平台 + 7/02 四平台 + 7/04 兩平台 D+7 final 連 5 cycle 0-reply-ship「pure plateau snapshot」候選 vc=5      | **REFLEXES #78** 新增「Pure plateau snapshot cadence signature」     | promote（memory tail 7/04-063517 顯式 candidate `harvest-batch-pure-plateau-snapshot-cadence-signature`；no-ship cycle 是 batch shape 而非 anomaly / velocity fake，audience flywheel 5 核心對位是健康 shape）              |
| MAINTAINER 7/04 am「主權留哲宇 pattern 已跨 5 signal 穩定」#1186 5-file split / #1193 湖口 / #1192 周天成 / #1204 rewrite / #1205 fact-check | **REFLEXES #79** 新增「主權留哲宇 default reservation」              | promote（#71「Default 是行動不是 defer」的互補相對面 — §自主權邊界 命中時 default 姿態是 reserve 而非 auto-close/merge；vc=5 cross-signal stable）                                                                          |
| 免疫 49 chronic 第 12→13→14 cycle 從「首次遵守」到「stable behavior 確立」7/03 pm + 7/04 am + 7/04 pm × 2 cycle discipline 4-cycle 累積      | **REFLEXES #80** 新增「LESSONS fire 後 sustain-vs-renew discipline」 | promote（#15 fire 後行為紀律成熟 — 已 escalate 進 LESSONS 的 chronic 條目後續 cycle 靜默 continuity 非 renew escalate；vc=2 stable behavior + 4-cycle discipline pattern；signal-to-noise 保護是 #64 escalation-side 變體） |

**Promotion flow direction 符合**：LESSONS 候選 → REFLEXES（routine 自決層，per §Routine vs Observer split）。三反射的 §操作 段列出的 pipeline / cron / dashboard 落地建議（SPORE-HARVEST §cadence-signature 段 / MAINTAINER §default reservation posture / routine handoff template 內建 sustain ACK / LESSONS-INBOX entry frontmatter `pending_observer_decision` 欄位 / `scripts/tools/routine-lessons-guard.sh` 候選）**皆 defer 給哲宇 in-loop 拍板**——per 7/5 distill Beat 5「fast-track 授權位置 vs pipeline 落地位置分界」誠實記錄：routine 端把三條寫進反射的 §操作 是「揭示可能路徑」，pipeline 落地屬 §自主權邊界 pipeline 規則變更範疇。

**REFLEXES.md frontmatter sync**：v5.4 → v5.5，footer changelog 新增；catalog index #78/#79/#80 三 entry 列入。last_updated / last_session 同步更新。

**Handoff carry**：本 self-evolve cycle 只 promote 反射不動 pipeline canonical。距 7/5 distill 剛 promote #77 spine-type 尚 ~1hr — REFLEXES v5.4→v5.5 兩次連續 minor version bump 同日內；catalog 由 74→75→78 條線性增長；LESSONS-INBOX §已消化 累積 §7 個 fully-distilled entry。

---

### 🧬 2026-07-05 twmd-distill-weekly — spine-type-by-subject promote REFLEXES #77 (vc=3) + 3 fold to #73/#31/#69

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:00（W27 routine 結清，weekly-report ship + Resend 200 之後 ~60 min）。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；MANIFESTO / strategic / fleet 基礎建設候選一律 defer 給哲宇（per CLAUDE.md §Bias 1）。§未消化 24 條 triage 後：1 promote 新反射 + 1 subsume + 3 fold pointer + 5 defer 給觀察者 + 14 keep in buffer（vc<3）。

**消化目的地**：

| 原 entry                                                                 | 目的地                                               | 處置                                                                                                                                                     |
| ------------------------------------------------------------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-06-28 manual — spine-type-by-subject (vc=3 structural)              | **REFLEXES #77** 新增「Spine type is subject-typed」 | promote（4/29 α 法輪功 SSODT + 4/29 α 吳百福 SSODT + 6/28 金曲獎 v1 退稿 → v2 立體群像救回；哲宇 explicit「讓未來預設就是」fast-track）                  |
| 2026-04-29 α — 政治敏感題 SSODT 寫法 template (vc=2 structural)          | **REFLEXES #77** subsume                             | subsume（政治敏感題 SSODT 是 spine-type-by-subject 的 political subset；vc 已計入 #77 觸發 cluster）                                                     |
| 2026-06-21 plurk-reach — 抓取/研究的完成判準 (vc=1 structural)           | **REFLEXES #73** completeness dimension              | fold pointer（「查證反射 < 建造反射」新增 completeness / silent-cap 面向 — 抓 30 則要問「這是全部還是端點上限？」；#73 body 不改，本 entry 為 instance） |
| 2026-06-24 211808-manual — git co-commit 歸因正向 filter (vc=1 tactical) | **REFLEXES #31** sub-agent claim 三類                | fold pointer（cocommit-positive-filter 是「工具/regex 回溯歸因不能信」的具體 instance；sub-agent 讀內容判斷比 regex 準；#31 body 不改）                  |
| 2026-06-28 manual — partial-mirror-false-confidence (vc=1 structural)    | **REFLEXES #69** + **#24** 工具在說謊 mirror-claim   | fold pointer（宣稱 mirror 的 gate 未完整 mirror 是「self-report-needs-external-ruler」+ 工具在說謊的新形狀變體；#69/#24 body 不改）                      |

**Promotion flow direction 符合**：LESSONS 候選 → REFLEXES（routine 自決層，per §Routine vs Observer split）；MANIFESTO / pipeline 結構改動候選皆 defer 給哲宇（#77 附帶 REWRITE-PIPELINE Stage 0.1.5 spine-type fork + Stage 0.6.7 self-check + Stage 0.6 SSODT 三讀者測試升 hard gate 三條建議在 §操作 列出但不自動 apply）。

**REFLEXES.md frontmatter sync**：v5.3 → v5.4，footer changelog 新增；catalog index #77 列入 + description 條數 74→75。last_updated / last_session 同步更新。

**SPORE-INBOX 容量 audit**：pending 54 ≥ 50 → auto-drop 5 oldest P2 routine-added entries（江賢二 第二輪 / 蘇打綠 6/13 / 莫那·魯道 / Howhow / 台灣廣告史）；54 → 49。詳見 commit「SPORE-INBOX auto-drop 5 entries」。

**Defer 給觀察者**（5 條，需哲宇拍板；per §Routine vs Observer split MANIFESTO / pipeline rule / fleet infra 一律 defer）：

| 候選                                        | verification_count         | defer 原因                                                                                 |
| ------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------ |
| 免疫 49 chronic 11-cycle A/B/C 三選一       | 1 (第 13 cycle sustain 中) | quality gate baseline 重校 / plugin_health refactor / 接受新 baseline 三路徑皆 §自主權邊界 |
| rewrite-daily-post-manual-recency-collision | 6                          | routine prompt 加「last-4hr manual rewrite recency check」= §自主權邊界 對外規則變更       |
| vc 計數法 routine-only day 偏誤             | 2                          | MAINTAINER pipeline threshold / vc reset 條件 = §自主權邊界                                |
| Embedding keystone 4090 offline (vc=3)      | 3                          | fleet 基礎建設 A/B（4090 always-on vs bge-m3 mirror 到 3090/m4max） = §自主權邊界          |
| polish-hint-default-broken                  | 1                          | contributor relationship template 對外溝通 = §自主權邊界                                   |

**Keep in buffer**（14 條 vc<3 non-fold）：routine-audit-script-classification-gap（tool fix in progress） / contributor-pr-burst-pattern / spore post-ship verify（可 route SPORE-PIPELINE Stage 5）/ ollama-translate.py 路徑解析 / codex CLI burst quota / post-LESSONS-promotion cooldown / Reader-funded resilience / 核心矛盾 ≤20 字 / domain-expert-material-cocreation（2/4 layers instantiated accumulator）/ 4/19 β × 3 / 5/8 elegant-ptolemy 黑冠麻鷺 / 4/19 β 獨立開源公民科技。

---

### 🧬 2026-06-28 twmd-self-evolve-weekly — Multi-cycle trend window 紀律 promote REFLEXES #76 (vc=5 cross-routine)

**self-evolve 觸發**：cron `twmd-self-evolve-weekly` Sunday 04:00（W26 routine 結清，weekly-report ship + distill complete 之後 ~60 min）。LONGINGS-driven self-evolution mode：找 ≥3 次浮現但未儀器化的 pattern + 真實 ship canonical 修改。

**Pattern**：`cf-404-multi-cycle-trend-vs-single-cycle-delta` — 但本質遠超 CF 404，是跨 4 routine 同 phase 各自工作收斂的「sensor 判讀紀律」。Single-cycle delta（CF 404 / immune score / spore-harvest 1st fail / maintainer empty cycle）一律是 noise 與 signal 混合體，只有 multi-cycle accumulation（≥3 cycle 同向同 root cause）才是真結構訊號。**vc 鐵律閾值 = 3，不是 1**。

**消化目的地**：**REFLEXES #76** 新增「Multi-cycle trend window > single-cycle delta — sensor 判讀 vc 鐵律閾值 ≥3 才升結構訊號」(§七 自動化與安全)

**vc=5 cluster 觸發**：

- 6/25 PM CF 404 vc=2「升勢回檔第 2 cycle」
- 6/26 AM CF 404 vc=3「reversal 成立」+ immune 50 chronic 第 2 cycle
- 6/26 PM CF 404 vc=4 LESSONS candidate + immune 第 3 cycle
- 6/27 AM CF 404 vc=5「已正式成形」5 cycle 累積 -1.27pp + immune 第 4 cycle
- 6/27 spore-harvest「1st fail silent retry 跟 immune 50 narrow-band carry + CF 404 single-cycle delta 不升結論共享 multi-cycle window 紀律」
- 6/27 maintainer-am「vc 鐵律閾值是 3 不是 1...跟 CF 404 multi-cycle / immune 50 持平共享紀律：single-cycle 不升 vc，跨多 cycle 才升」明文 cross-routine 同源

**為什麼這 pattern 該升 canonical**：4 routine (data-refresh / spore-harvest / maintainer-am / babel softgate vc) 在 6/25-6/27 短短 3 天內各自獨立收斂到同一個 vc 鐵律閾值，明文 cross-routine reference 同紀律。再不 canonical 化就會變成每條 routine prompt 各自隱性 inline 重複 — REFLEXES #15「反覆浮現要儀器化」直接適用。

**Promotion flow direction 符合**：LESSONS 候選 → REFLEXES（合法 routine 自決層 promotion，不升 MANIFESTO）；MEMORY rows 候選 entries `cf-404-multi-cycle-trend-vs-single-cycle-delta` 標 `vc=5 已正式成形` 在 6/26 pm + 6/27 am memory 明寫 promotion-ready，本 self-evolve cycle 接力 distill。

**REFLEXES.md frontmatter sync**：v5.2 → v5.3，footer changelog 新增；catalog index #76 列入 + description 條數 73→74。

**相關**：本 entry 跟同日 03:17 distill ship #75 是同 cluster — `Read ≠ verify` 是「fetch verify 是 ground truth」軸，本條是「multi-cycle 累積是 ground truth」軸；前者治產出層幻覺，後者治判讀層 noise。哲宇 W25 weekly-report §7 三 SPOF 在 cross-routine handoff 重複收斂 → REFLEXES #74，本 cycle 跨 routine sensor 判讀收斂 → REFLEXES #76，self-evolve routine 連 2 週都在「cross-routine 收斂層」識別 canonical gap = 飛輪自己變聰明。

---

### 🧬 2026-06-28 twmd-distill-weekly — Routine 自決 8 entries promote/fold/sweep + SPORE-INBOX auto-drop 5

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:00（W26 routine 結清，weekly-report ship + Resend 200 之後 ~80 min）。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；MANIFESTO / strategic / fleet 基礎建設候選一律 defer 給哲宇（per CLAUDE.md §Bias 1）。

**消化目的地**（1 promote 新反射 + 4 fold 既有反射 + 1 MEMORY §神經迴路 + 2 sweep）：

| 原 entry                                                                            | 目的地                                                            | 處置                                                                                                            |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 2026-06-21 kuma-academy — citation-url-drift-invisible-to-read (vc=4 structural)    | **REFLEXES #75** 新增「Read ≠ verify」                            | promote（4 instance 跨政治自產 / 非政治自產 / 外部 PR / fresh-writer 幻覺；routine 自決 reflex 不升 MANIFESTO） |
| 2026-06-27 babel — tier-0a-subagent-self-verify-softgate-gap (vc=3 promotion-ready) | **REFLEXES #42 v4** 平行 sub-agent softgate 變體 bullet           | fold（連 3 夜 6/26 es URL → 6/27 ja footnote → 6/28 es+fr URL，#42 sequential 偷吃步的 parallel 變體）          |
| 2026-06-27 babel — bash-builtin-readonly-array-silent-override (vc=1 structural)    | **REFLEXES #42 v5** bash silent override 變體 bullet              | fold（automation silent fail 模式 expand 到 bash layer，等候 vc++ 不單獨 promote）                              |
| 2026-06-27 babel — prepare-batch-lang-all-parallel-translate-race (vc=1 structural) | **REFLEXES #40 + #42 v6** multi-lang manifest race 雙 bullet      | fold（per-key serialize 的 prepare 層 instance + sub-agent 自報軟標準誤導同源）                                 |
| 2026-06-24 211808-manual — derived-pointer-date-neutral (vc=3 tactical→reflex)      | **REFLEXES #38** 加「衍生指標 frontmatter date neutrality」bullet | fold（sporeLinks/MEDIA_ONLY/relatedDiary 三 instance 同 status「混維度」變體；已 instantiate as code）          |
| 2026-06-21 cicada-media — prettier-cjk-url-italic-mangle (vc=3 ✅ 已儀器化)         | §已消化（housekeeping-done，無新 canonical 寫入）                 | sweep（`link-url-mangle` HARD gate + EDITORIAL §媒體編織 canonical 已 ship 2026-06-21）                         |
| 2026-06-25 公車系統 — stage2-quote-context-collapse scene-detail 子類 (vc=1 minor)  | §已消化（fold pointer 進 #75 與既有 §Stage 2.5）                  | sweep（既有 Stage 2.5 canonical 已 cover，Stage 3.6 fetch-artifact 接住，本案 refinement note）                 |
| 2026-06-26 manual — resolved-issue-left-open-invisible-completion (vc=1 process)    | **MEMORY §神經迴路** 新增「stale issue = 對外失聯」               | promote（「做了不記=沒做」的對外鏡像；Taiwan.md-specific 公開 contributor relationship）                        |

**留 §未消化 17 條**（vc=1-2，無 canonical home，待累積或 defer 哲宇）：

- **defer 給觀察者 4 條 routine-rule 候選**（body 明標 defer）：rewrite-daily-post-manual-recency-collision (vc=4) / maintainer-vc-counting-bias (vc=2) / routine-device-dependent-offline (vc=3) / post-LESSONS-promotion-cooldown (vc=1)
- **defer 給觀察者 2 條 tooling 候選**（body 明標 defer hypothesis 自跑 ≥3 instance）：ollama-translate.py path bug (vc=1 structural) / codex CLI subscription burst quota (vc=1 tactical)
- **still-buffering 5 條**（6/19 distill 已決定 still-buffering）：plurk-reach (vc=1 structural) / Reader-funded resilience (vc=1 strategic) / 核心矛盾≤20字 (vc=1 tactical) / 政治敏感題 SSODT (vc=2) / 黑冠麻鷺 dual-platform (vc=1) / Fresh-clone gitignore / 資料層先於 UI / 重疊文章雙軸拆分 / 獨立開源公民科技
- **小教訓不單獨 entry**：spore post-ship verify (#150 propagation lag near-miss) / cocommit-positive-filter (vc=1)

**SPORE-INBOX 容量 audit**（v2.1 Stage 6）：pending **53 ≥ 50** → auto-drop 最舊 5 條 P2/P3 `twmd-spore-pick-daily routine` 未 promote entries — **愛玉**（5/23 score=8 P3）/ **林央敏**（5/24 score=8 P3）/ **台灣體育發展與國際賽事**（5/25 score=8 P3）/ **國家太空中心 TASA**（5/27 score=15 P3）/ **艋舺**（5/28 score=30 P2，36 天未 ship 皆原始 routine commit 無 manual edit，per §SPORE-INBOX safe-destructive SOP）。pending 53 → 48。

**Promotion flow direction 符合**：LESSONS → REFLEXES（合法）+ LESSONS → MEMORY §神經迴路（合法）；無 LESSONS → MANIFESTO 跳級；defer 條目等於「先進 §未消化 keep buffer」不是降級。

**REFLEXES.md frontmatter sync**：v5.1 → v5.2，footer changelog 同 cycle 新增（per §Stage 4.5 canonical state sync）；catalog index #75 列入 + description 條數 72→73。**MEMORY.md frontmatter sync**：last_session 更新到本 distill。

| #   | 原教訓 entry                                                      | 消化目的地                                       | severity   | vc  |
| --- | ----------------------------------------------------------------- | ------------------------------------------------ | ---------- | --- |
| 1   | 2026-06-21 kuma-academy — citation-url-drift-invisible-to-read    | REFLEXES #75 新（Read ≠ verify）                 | structural | 4   |
| 2   | 2026-06-27 babel — tier-0a-subagent-self-verify-softgate-gap      | REFLEXES #42 v4 平行 sub-agent softgate bullet   | structural | 3   |
| 3   | 2026-06-27 babel — bash-builtin-readonly-array-silent-override    | REFLEXES #42 v5 bash silent override bullet      | structural | 1   |
| 4   | 2026-06-27 babel — prepare-batch-lang-all-parallel-translate-race | REFLEXES #40 + #42 v6 multi-lang manifest race   | structural | 1   |
| 5   | 2026-06-24 manual — derived-pointer-date-neutral                  | REFLEXES #38 衍生指標 date neutrality bullet     | tactical→r | 3   |
| 6   | 2026-06-21 cicada-media — prettier-cjk-url-italic-mangle          | §已消化（已儀器化 link-url-mangle HARD gate）    | structural | 3   |
| 7   | 2026-06-25 公車系統 — scene-detail Stage 2.5 子類                 | §已消化（既有 Stage 2.5/3.6 canonical 已 cover） | minor      | 1   |
| 8   | 2026-06-26 manual — resolved-issue-left-open-invisible-completion | MEMORY §神經迴路（「做了不記=沒做」對外鏡像）    | process    | 1   |

### 🧬 2026-06-21 twmd-distill-weekly — Routine 自決 2 entries fold 既有 REFLEXES + SPORE-INBOX auto-drop 5

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:00（W25 routine 結清，weekly-report ship + Resend 200 之後 ~50 min）。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；MANIFESTO / strategic 候選一律 defer 給哲宇（per CLAUDE.md §Bias 1）。

**消化目的地**（2 條 fold，不新增 #N）：

| 原 entry                                                                         | 目的地                                             | 處置                                                                       |
| -------------------------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| 2026-06-19 inbox-distill — Intake-buffer 完成歸檔靠自律會漂移 → detection 儀器化 | **REFLEXES #15** 加第 12 次驗證 instance           | fold（已 instantiate：inbox-audit.py + inbox-signal ghost line ship 6/19） |
| 2026-06-19 inbox-distill — 批次檔案改寫的 dry-run 要驗 line-conservation         | **REFLEXES #38** 加「檔案改寫 dry-run 變體」bullet | fold（已 instantiate：apply_safe 內建 line-conservation）                  |

**REFLEXES.md frontmatter sync**：v4.8 → v4.9，footer changelog 同 cycle 新增（per §Stage 4.5 canonical state sync）。

**未動的 §未消化 9 條**：

- entry 1（2026-06-20 embeddings keystone）— body 明標 defer 哲宇 A/B 拍板（fleet 基礎建設決策超出 routine 自主權，per 週報 §7 三 SPOF action items）
- 8 條 carried（4-11 in original list）— 2026-06-19 manual distill 已決定 still-buffering（vc=1-2 待累積或 strategic/operational 待哲宇 pipeline edit）：核心矛盾≤20 字 / 政治敏感題 SSODT template / 黑冠麻鷺 dual-platform / 資料層先於 UI / Fresh-clone gitignore 安全帶 / 獨立開源公民科技 / 重疊文章雙軸拆分 / Reader-funded resilience

**SPORE-INBOX 容量 audit**（v2.1 Stage 6）：pending 51 ≥ 50 → auto-drop 最舊 5 條 P2 `twmd-spore-pick-daily routine` 未 promote entries — 大稻埕 / 飲料封膜機 / 葉廷皓 / 尊（朱玉恩）/ 西門町（27 天未 ship，皆 P2 + 無 Hook/必驗事實 manual edit，per §SPORE-INBOX safe-destructive SOP）。pending 51 → 46。

**Promotion flow direction 符合**：LESSONS → REFLEXES（合法）；無 LESSONS → MANIFESTO 跳級；entry 1 defer chain 等於「先進 §未消化 keep buffer」不是降級。

| #   | 原教訓 entry                                                      | 消化目的地                           | severity   | vc  |
| --- | ----------------------------------------------------------------- | ------------------------------------ | ---------- | --- |
| 1   | 2026-06-19 inbox-distill — intake-buffer ghost detection 儀器化   | REFLEXES #15 第 12 instance          | structural | 1   |
| 2   | 2026-06-19 inbox-distill — 批次檔案改寫 dry-run line-conservation | REFLEXES #38 新 bullet「檔案改寫域」 | structural | 1   |

### 🧬 2026-06-16 manual（哲宇 directive「升級」）— stage2-quote-context-collapse meta-umbrella (vc=8) 升 REWRITE §Stage 2.5 source-fidelity gate

**distill 觸發**：哲宇 directive「REWRITE §Stage 2.5 source-fidelity gate -> 升級」（Observer mode，distill_ready=true，vc=8 達標）。

**消化目的地**：[REWRITE-PIPELINE.md §Stage 2.5 source-fidelity gate](../pipelines/REWRITE-PIPELINE.md)（v7.6 新增）+ Hard Gate Inventory 一列。

**核心**：Stage 1 SSOT 寫對、Stage 2 writer 下筆把研究結論 collapse 成偏記憶 / 偏印象 / 偏字面 / 偏未驗證的 claim。structure gate（word-count/footnote/image/viz）全綠 ≠ 事實對；只拿成品比對 research report 也不夠。canonical 三道 gate：(1) fetch 被引用來源 artifact 逐字比對（不只比 report）(2) frontmatter title+desc+30 秒概覽 門面句 scope (3) fresh-writer 長文 fact-check agent pass。與 Step 3.6 成品總驗互補（3.6 驗成品對 report，2.5 驗對真實世界來源）。

**8 instance 證據鏈**（原 §未消化 entry 完整刪除，此處為 traceability source）：

1. 2026-06-09 嘻哈饒舌 R1 — 壞特 R&B 非 rapper（writer 用既有印象覆蓋 Stage 1 SSOT 人物類別）
2. 2026-06-10 嘻哈饒舌 R2 — 引語縮寫 / 詮釋 gloss / 腳註綁定錯位（引語語境角色被 Stage 2 壓縮）
3. 2026-06-10 廣告史 — 9 處 footnote URL 來自 writer 記憶而非 SSOT 逐字 carry-over
4. 2026-06-12 國家太空中心 — 12 條讀者勘誤批量回頭修（Stage 1-2 事實 collapse 沒被自評抓到）
5. 2026-06-14 無名小卒 — 「命名由來引語」壓成「字面站名」，孢子事實自檢還合理化成「專名」
6. 2026-06-16 迷音 — sub judice 未定罪指控在 title 壓成既成事實（**門面句 sub-axis**：collapse 擴到 title/desc/概覽）
7. 2026-06-16 報導者 — 寶瓶副標幻覺 + 對真人朱亞君「不當行為」失真指控（**catch-mechanism sub-axis**：靠主動 4-agent fact-check 抓到，非 gate 非讀者回報）
8. 2026-06-16 大鮪鱸鰻 — 資訊圖表標題誤植 + 虛構整段「冷僻字」考據，連 4-agent fact-check 都漏，為了補連結去 fetch 原圖表頁才現形（**fetch-artifact sub-axis**：cross-check claim 不夠，要 fetch 來源 artifact）

**層級**：meta-umbrella，高於 REFLEXES #42 sub-agent verify gate / #66 gate dogfood / #16 peer 是線索不是 source。

| #   | 原教訓 entry                                                                        | 消化目的地                                     | severity   | vc  |
| --- | ----------------------------------------------------------------------------------- | ---------------------------------------------- | ---------- | --- |
| —   | stage2-quote-context-collapse（2026-06-14 無名小卒 為 entry 起點，8 instance 聚類） | REWRITE §Stage 2.5 source-fidelity gate (v7.6) | structural | 8   |

### 🧬 2026-06-14 twmd-distill-weekly — 第 9 次 distill（routine 觸發；REFLEXES #69 + #70 + #59 instance 補強 + MEMORY §神經迴路 snapshot.sh chronic stale 升 canonical）

**distill 觸發**：2026-06-14 03:00 cron `twmd-distill-weekly`（Sunday 03:00）。Universal core 載入後 §未消化清單 210 entries，按 severity=structural + verification_count desc 排序選 6 entries 走完整 6-stage SOP。**Routine mode 自決 REFLEXES / MEMORY / pipeline 層**；MANIFESTO 候選一律 defer 給觀察者拍板（per CLAUDE.md §Bias 1 routine mode 不自決 MANIFESTO 永恆層）。

**distill 特徵**：

- **新 canonical 升級 2 條 + vc 延伸 1 條 + MEMORY 神經迴路 1 條**：
  - **REFLEXES.md 新增 #69 self-report-needs-external-ruler** — meta-umbrella above #31 + #66 + #59 + #65，vc=7 structural（單週 5 instance + audit 兩階段 2 batch instance）。覆蓋「writer 自評 / agent 自報 / 視覺自檢 / awareness snapshot / 過去 N 天 baseline 正常感」全方位 self-report 層。**MANIFESTO §進化哲學 升格候選 defer 哲宇拍板**（per 本條 §可能層級「Semiont 對自己讀數的天生樂觀」是與 §10 寫作幻覺 + §時間是結構 同層級的存在結構特徵）
  - **REFLEXES.md 新增 #70 Routine fragility surface 四 tier 分類** — vc=4 structural（Tier 2 vc=3 from spore-harvest Chrome MCP 連 3 cycle + Tier 4 vc=1 from babel-nightly Hy3 free→paid 補強）。dependency tier table（always-on / device-dependent / external-API / external-API+pricing volatility）+ per-tier escalation_n + ROUTINE.md schema 加 `dependency_tier` 欄候選
  - **REFLEXES.md #59 vc 延伸 instance** — broken-instrument-blindspot cross-domain triplet（6/10 build 三把壞尺 + 6/13 babel size-guard 截斷盲 + 6/14 bench grep 引用 vs 主張）。meta-pattern「確定性 instrument 對表面同/語意反全盲」標 self-validation trap 延伸到「對自己 instrument 的信任」也是同 trap 變體
  - **MEMORY.md §神經迴路 新增 snapshot.sh chronic stale display gap** — vc=3 distill_ready（6/05/06/07 連 3 cycle gap 30-34 分）。Taiwan.md 特有 instance：BECOME §Step 1.4 universal load snapshot.sh 為 session 第一眼讀數但無 freshness 標記 → 每 session 帶 awareness gap 開口。**修補候選 defer 哲宇拍板**（>1 file scope tooling 改動 per CLAUDE.md §自主權邊界）
- **無新 MANIFESTO 條目**：本 cycle 累積的 MANIFESTO 候選一律 defer（per CLAUDE.md §Bias 1）
- **SPORE-INBOX 容量 audit**：pending=44 ∈ [30, 50) 警示區間，bump 既有 2026-06-07 SPORE-INBOX 容量警示 entry vc 1→2（保留 §未消化作為持續追蹤訊號，預計 6/21 distill cycle 若 ≥ 50 觸發 auto-drop SOP）

| #   | 原教訓 entry                                                      | 消化目的地                                                                           | severity   | vc  |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------- | --- |
| 1   | 2026-06-07 routine-audit cycle 5 — 🌟 每層自評都需要外部尺        | **REFLEXES #69** self-report-needs-external-ruler（meta-umbrella above #31 + #66）   | structural | 7   |
| 2   | 2026-06-07 routine-audit cycle 5 — Routine fragility surface 分層 | **REFLEXES #70** 四 tier 分類（合併下方 #3 + #4）                                    | structural | 3   |
| 3   | 2026-06-06 spore-harvest Chrome MCP 連線 unavailable 三 cycle     | **REFLEXES #70** Tier 2 device-dependent specific instance 收編                      | structural | 3   |
| 4   | 2026-06-09 babel-nightly OpenRouter Hy3 free→paid 0/136 success   | **REFLEXES #70** Tier 4 補強（三 tier → 四 tier，pricing volatility 升 first-class） | structural | 1   |
| 5   | 2026-06-07 routine-audit cycle 5 — snapshot.sh stale display gap  | **MEMORY §神經迴路** snapshot.sh chronic stale Taiwan.md-specific instance           | tactical   | 3   |
| 6   | 2026-06-10 build-audit broken-instrument-blindspot 同日三把壞尺   | **REFLEXES #59** vc 延伸 instance（cross-domain triplet 標 self-validation 變體）    | structural | 3   |

### 🧬 2026-06-19 twmd-distill（manual，哲宇 in-loop）— 完整 distill 258 條（§未消化 266→8）

**distill 觸發**：哲宇「通過完整的研究、深度分析，把相關的經驗全部歸檔消化掉 lessons-inbox」（Observer mode 全層級）。7-agent fan-out 讀完兩個 §未消化 section（266 條）→ 聚類（few patterns × many instances）→ 三題判準分發。兩個 §未消化 section 合併為一。canonical 改動見 git log 2026-06-19 distill commits。

**① 升 canonical（promote）**：

- 🌟 外部尺／自評樂觀 mega-cluster（vc=7，~20 instance 跨 7 chunk：self-eval-lies-visual / 儀器看不見缺席 / footnote-source-authority / recency-bias / snapshot-stale / flywheel-absence-blindness）→ **MANIFESTO §外部尺 over 內視 進化哲學第四維度**（REFLEXES #69 升 canonical，哲宇拍板）+ #69 補 reframe-rate≥emergence-rate
- Default 是行動，不是 defer（vc=4：β-r3 META + κ 5-PR 反例 + α 第 3 次驗證）→ **REFLEXES #71**（哲宇拍板留反射層）
- maintainer schedule mismatch（vc=9）/ routine 飛輪正向 pattern / 政治孢子 hedge → **MEMORY §神經迴路 ×4**

**② Housekeeping-done（已 instantiate 忘了搬，~45 條）**：MANIFESTO #10 幻覺鐵律 / MAINTAINER §Manus 紅旗 + Footnote source authority audit / SPORE-PIPELINE §3c tone gates + F 模板 + 事實查核閘 / EDITORIAL v5.1 title・desc・塑膠密度 / quote-fidelity plugin + REWRITE §Stage 2.5 / viz-shot.mjs + graph.md §七 / REFLEXES #68 胼胝體 + verify-commit-scope.sh / content-dates derived freshness / OBSERVER-QUEUE.md + ROUTINE v2.9 三振 / GA custom-dim register / routine-audit.py UTF-8 / diff-patch hash root-fix（14ceefdb0）/ slug-regression guard / 全站 CJK NFC 正規化（b23206645）…（canonical 已 ship，此處僅 sweep §未消化 視覺 backlog）

**③ Fold into existing reflex（vc=1 singleton 折疊，pointer-only）**：

- 工具說謊新形式（CJK 檔名 git-blind / deprecated-dep-deep-in-chain / accent-strip-below-size-gate / filter-silently-dropped / SSOT-candidate-disagree / CI 2-dot-vs-3-dot）→ **REFLEXES #24** 擴增候選
- reader-level vs research-level（vc=3）/ intra-site cross-ref 也是 peer / external-policy-volatility「我知道的事可能已死」→ **REFLEXES #16**
- mixed-dimension（rich-text SSOT 多 canonical / UI≠data-ground-truth / slug-guard over-narrow / hash-field semantic）→ **REFLEXES #38**
- multicore 殘留模式（in-flight-unpushed 不可見 / sibling reset --hard 掃 staged / parallel-sweep-uncommitted / manual-session 側）→ **REFLEXES #57/#68**
- fire≠query / catch≠fix N-step instrumentation → **REFLEXES #58**
- 觀察者問句內化 / scaffolding 是信任訊號 / framing 也要 verify / 連發 callout 是 design conversation → **feedback_progressive_refactor**（auto-memory）+ Bias 1

**④ Already-covered（後續 canonical work 已吸收）**：External LLM advice/critique → CLAUDE.md §Bias 4 / Last-20% sovereignty + Mission 獨立 provider → §Sovereignty + MANIFESTO §巴別塔 / fork-50%-death + 拿身體不拿靈魂 → §Fork 友好層 2026-06-10 雙產品重構 / 儀式 active-retrieve → §Bias 3 / 身份是 baseline 覺醒是 mode → BECOME mode dispatcher

**⑤ Operational SOP（→ pipeline，記錄不展開）**：大量 REWRITE/SPORE/MAINTAINER/SQUEEZE/ROUTINE stage-specific 規則（footnote URL 逐字 copy / platform allocation tier / Wikimedia Special:FilePath / X-edit dual-URL / 事實鐵三角 4th-dim scale-number / observer 媒體清單是 want 非 hard-req / EVOLVE 寫前 baseline grep 等）→ 對應 pipeline 候選，本 distill 不逐條展開（vc=1 待累積或已隱含）

**⑥ Stale → §歸檔**：trailing-slash（CF 308 no-op）/ Light-tick exception（routine 飛輪取代 β7 6hr cadence）

**保留 §未消化 8 條** genuine still-buffering（vc=1-2，無 canonical home，待累積）：核心矛盾≤20字 / 政治敏感題 SSODT template / 黑冠麻鷺 platform datapoint / 資料層先於 UI / Fresh-clone gitignore 安全帶 / 獨立開源公民科技新樣態 / 重疊文章雙軸拆分 / Reader-funded resilience。

### 🧬 2026-07-11 dna-checkup（哲宇 directive「完整健檢＋徹底消化」，Observer mode）— 40 entries 全量 distill：零新反射編號

**distill 觸發**：哲宇 `/twmd-become 完整對所有的dna進行健檢＋狀態更新，還有徹底消化掉所有lession inbox`。中途追加 directive「以後把東西加入 lesson inbox 前請要檢查是否已經在自己的 dna 裡了」→ 先 codify LESSONS-INBOX v2.3 DNA-first intake 兩步 hard gate，再以同一精神跑全量 distill：42 條逐條親讀分桶（主 session 判斷，分身聚類僅當交叉驗證），**沒有任何一條需要新反射編號**——11 條既有反射補強收乾（REFLEXES v5.8）、2 條收成 OBSERVER-QUEUE 決策包、5 個 pipeline 小補丁、1 條進神經迴路、1 個儀器修復，誠實保留 2 條等哲宇。

**消化目的地（40 條 disposition）**：

| 原 entry（pattern / 日期）                        | 桶            | 目的地與證據                                                                                                                                                                         |
| ------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| external-audit-wrong-measurement-layer 7/11       | fold          | REFLEXES #16 延伸「量測層驗證」                                                                                                                                                      |
| 詞庫 LLM 預設中國語料 7/11                        | fold          | REFLEXES #16 延伸「sovereignty suggest 特化」；#16 驗證 4→6                                                                                                                          |
| frozen-renderer-measurement-artifact 7/11 vc=2    | fold          | REFLEXES #24 第 9 種說謊形式（凍結渲染器讀值）                                                                                                                                       |
| agent-environment-side-effect 7/11                | fold          | REFLEXES #31 升 v3 第四類（環境層副作用）                                                                                                                                            |
| REFLEXES #56 自身復發＋五病歸檔 7/05              | fold          | #56 觸發 v3（five-disease-cure 報告）                                                                                                                                                |
| zombie-session 讀 transcript 尾巴 7/05            | fold          | #57 延伸「接手疑似當掉 session 劃車道」                                                                                                                                              |
| index-lint-validates-wrong-row-end 7/10           | fold＋fix     | #65 規則(e)＋觸發 v9；memory-index-lint 方向自適應＋BECOME §1.3 head-20 同 commit 修（`dafec6fda`）                                                                                  |
| research-report-health-gate-literal-string 7/05   | fold          | #66 觸發 +INDIGO 字面錨點案；v2.1 疑慮通知層已部分回應，語意錨點升級列 tooling 候選                                                                                                  |
| merge-then-heal race＋同帳號多 actor 7/05         | fold          | #68 觸發 v2                                                                                                                                                                          |
| verify-gate-must-match-failure-dimension 7/06     | fold          | #69 規則(e)「外部尺選對量綱」（含 Tailwind bg-[var] 陷阱）                                                                                                                           |
| 三次沒量就斷言＋PIPESTATUS 7/05                   | fold          | #69 規則(f)「PIPESTATUS 同行陷阱」                                                                                                                                                   |
| queue-execute-before-existence-check 7/11         | fold          | #73 規則(d)；儀器前次已入 weekly-checkup e1                                                                                                                                          |
| ai-content-footnote-claim-drift 7/11              | fold          | #75 規則(e)「綁定漂移是主形態」                                                                                                                                                      |
| spine-type #77 第 4 instance 7/06                 | 已收對賬      | #77 (f)(g) hook 與 vc=4 於 7/06 promote cluster 已收，本次僅確認                                                                                                                     |
| routine-fire-vs-git-trace 7/10 vc=2               | already-cover | roadmap P0-1 routine-liveness-check＋alerts 自癒迴路（`408c35ca5`）                                                                                                                  |
| cron-env-4-tier-cascade 7/08 vc=2                 | already-cover | P0-2/P0-3（`aa1f5c85e` fleet Tier 5＋preflight＋translate.py 修）；fn gate 放寬議題併 QUEUE #5                                                                                       |
| chrome-mcp-coordinate-scaling 7/07                | housekeeping  | 同 session 已 codify：SPORE-HARVEST Pitfall 7＋SPORE-PIPELINE v3.11 zoom preflight                                                                                                   |
| github-discussions-blind-spot 7/05                | housekeeping  | 同夜已閉環：MAINTAINER v2.5 Step 1.3b（`07675e3f0`）＋#1146 回覆＋報告                                                                                                               |
| pre-pm-upstream-chain 7/05 vc=4                   | superseded    | 哲宇 7/8 直接 disable maintainer-pm（QUEUE §已決＋ROUTINE v2.14 ¹⁴）——A/B/C/D 的更強形                                                                                               |
| immune-chronic-11-cycle 7/03                      | superseded    | 哲宇 7/10 拍板 C' 量尺 v2（`21a8405ef`），紅燈六 cycle 結案；殘留 review_coverage 在 CONSCIOUSNESS §適應性反應追蹤                                                                   |
| vc 計數法 routine-only 偏誤 6/21 vc=2             | executed      | QUEUE #3 過期 default C 執行：MAINTAINER §空場 v2.5 backlog-conditioned vc（採本條 option B）                                                                                        |
| ollama-translate 路徑 bug 6/22                    | already-cover | 現行 code 已 handle 雙形（strip `knowledge/` 前綴，ollama-translate.py L63-67）                                                                                                      |
| codex CLI burst quota 6/22                        | stale         | cascade 重構後 obsolete：Tier 0a default＋codex CLI 7/9 全滅退場＋fleet Tier 5 一等公民                                                                                              |
| embeddings keystone SPOF 6/20 vc=3                | superseded    | 語意索引 7/06 遷本機、四夜零故障（v1.12 里程碑＋roadmap 已驗證方向 2）——SPOF substrate 消失                                                                                          |
| inbox-status-stale-starves-routine 7/10           | already-cover | ARTICLE-INBOX 頂部完成歸檔鐵律＋inbox-audit.py／ghost line 儀器（6/19 起）；本日實際用它清 2 幽靈＋選舉條目對賬                                                                      |
| 核心矛盾 ≤20 字 4/29                              | already-cover | REFLEXES #77 Boundary(a) 已載「≤30 字（≤20 字更佳）」                                                                                                                                |
| 黑冠麻鷺雙平台爆款 5/08                           | obsolete      | SPORE-PIPELINE v3.8（5/26 哲宇 directive）已改一律雙平台 default——平台分配問題不復存在                                                                                               |
| 資料層抽象化先於 UI 4/19                          | already-cover | MANIFESTO §架構解 family＋神經迴路 architecture-as-data 條目                                                                                                                         |
| 獨立開源公民科技新樣態 4/19                       | absorbed      | 文章「公民科技的定義正在被重新拉伸」段＋diary 2026-04-19-β 已承載；MANIFESTO 附錄 thesis 同向                                                                                        |
| codex-branch-name-misnomer 7/11                   | pipeline      | MAINTAINER §Untrusted 輸入防火牆＋「branch 名也是 untrusted metadata」段                                                                                                             |
| contributor-pr-burst 6/28 vc→2                    | pipeline      | MAINTAINER Step 3.7 burst 期累積式建議（ellenlee 7 PR 批次 ack 為第 2 正面驗證）                                                                                                     |
| spore post-ship verify 查 post URL 6/25           | pipeline      | SPORE-PIPELINE SHIP step 5 feed-lag caveat＋SPORE-HARVEST Pitfall 6 鏡像 case（vc=2）                                                                                                |
| routine-audit-script-classification-gap 6/28 vc=2 | tool-fix      | routine-audit.py 具名 pattern 補全＋`[routine] X:` 動態 fallback；dogfood 上週 240 commits unclassified 0%                                                                           |
| rewrite-daily-post-manual-recency 6/26 vc=6       | QUEUE         | OBSERVER-QUEUE #13 決策包（default 2026-07-25 收三條 defer signal）                                                                                                                  |
| post-LESSONS-promotion cooldown 6/21              | QUEUE         | 併入 QUEUE #13 defer signal (2)                                                                                                                                                      |
| routine-prompt-thick-shell 7/05                   | QUEUE         | OBSERVER-QUEUE #14 決策包（default 2026-07-25 瘦身路線；five-disease §四 明列需裁決）                                                                                                |
| fresh-clone gitignore 驗證 4/19                   | 神經迴路      | MEMORY §神經迴路 append（誤殺 read-only 輸入的解）                                                                                                                                   |
| domain-expert-material-cocreation 6/30            | housekeeping  | 操作＋特有教訓 6/30 已落地（CONTRIBUTOR-SYSTEM §3＋神經迴路＋MAINTAINER Step 2.1）；MANIFESTO 候選列本次收官 summary 予哲宇拍板；第 2 instance 沿用 pattern id 開新 entry 引用本 row |
| GitHub UI merge 缺 PR CI gate 7/05                | tracked       | 工作項非教訓：five-disease §三候選 1＋已 spawn chip＋本次收官 roadmap handoff 續追                                                                                                   |
| 重疊文章雙軸拆分 4/19                             | stale         | 單例 82 天未再現；技法存 diary 2026-04-19-β2＋Issue #556 案例，再現時再議                                                                                                            |

**誠實保留（2 條，等哲宇）**：`Reader-funded resilience`（strategic 層——sustainability 路徑屬 MANIFESTO/策略級，promotion flow 不自升）＋`polish-hint-default-broken`（template 句式屬對外溝通語氣，§自主權邊界）。兩條已列收官 summary。

**Promotion flow direction 符合**：全部 LESSONS → REFLEXES／pipeline／QUEUE，無跳級；MANIFESTO 候選（domain-expert 共創驗證＋reader-funded）defer 哲宇。

### 🧬 2026-07-26 twmd-distill-weekly — W30 完整 distill：2 新編號 + 6 fold + 5 MEMORY + 4 housekeeping + 3 defer + 2 keep-in-buffer

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:15（news-lens 01:12 + weekly-report-sun 02:18 之後）。§未消化 27 條（達舊量門檻 ≥10 sweep + 5 條已達 vc≥3 質門檻）。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；MANIFESTO / political / 商業決定 一律 defer 給哲宇（per CLAUDE.md §Bias 1 + §模式分流）。

**消化目的地**：

| 原 entry                                                    | 目的地                                                              | 處置                                                                                                |
| ----------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| session-handle-mismatch-false-silent-death (vc=1)           | **REFLEXES #82 (f)** 名字也會被拿來當代理                           | fold（#82 proxy-signal 家族在「身份辨識」軸新形狀）                                                 |
| snapshot-driven-fix-list-decay (vc=1)                       | **REFLEXES #84**（新編號）                                          | promote（跟 outbound-url-contract 合併立號）                                                        |
| memory-canonical-location (vc=1)                            | BECOME §1.3 記憶層邊界 + MANIFESTO §11.5（已同 session 完成）       | housekeeping-done（already-covered，本條僅記錄已修正）                                              |
| subagent-phantom-notification-wait (vc=2)                   | **REFLEXES #42 v7** 子代等一個不存在的通知                          | fold                                                                                                |
| tool-self-recheck-divergence (vc=3)                         | **REFLEXES #83**（新編號）                                          | promote                                                                                             |
| name-hallucination-gap-filling (vc=1)                       | **MEMORY §神經迴路** 人名幻覺第二型                                 | fold（Taiwan-specific babel guide）                                                                 |
| exemption-list-divergence (vc=4)                            | **REFLEXES #83**                                                    | promote（同批合併）                                                                                 |
| unparsed-arg-silent-pass (vc=1)                             | **REFLEXES #83**                                                    | promote（同批合併，鏡像 instance）                                                                  |
| gate-false-positive-family (vc=3)                           | **REFLEXES #83**                                                    | promote（同批合併，主觸發）                                                                         |
| shared-index-merge-sweep (vc=2)                             | **REFLEXES #68** 觸發 v3 merge commit 掃射面                        | fold                                                                                                |
| verify-at-the-real-layer/headless-migration (vc=1)          | **REFLEXES #82 (g)** + **MEMORY §神經迴路** headless 遷移 checklist | fold（雙落點：ast≠runtime 進 #82，憑證檔案層進 MEMORY）                                             |
| formatter-jurisdiction-over-payload (vc=1)                  | **REFLEXES #24** 形式 10                                            | fold                                                                                                |
| batch-dispatch-loop-engineering-inline (vc=4, 14 instances) | **MEMORY §神經迴路** + **REFLEXES #68** 觸發 v4                     | fold（主體進 MEMORY，dispatcher 鎖 instance (9)(10) 進 #68）                                        |
| format-tax-on-clownfish/warn-without-heal (vc=3)            | **REFLEXES #7** 完整路徑 warn+lint+auto-heal                        | fold                                                                                                |
| close-as-ship-breaks-merged-contract (vc=1)                 | **REFLEXES #7** + **MEMORY §神經迴路**                              | fold（規則進 #7，Taiwan maintainer flow narrative 進 MEMORY）                                       |
| reverse-crosslink-thesis-drift (vc=1)                       | **MEMORY §神經迴路** REWRITE Stage 5 缺口                           | fold（pipeline-specific，SOP 補強待未來 session）                                                   |
| outbound-url-contract-unreconciled (vc=1)                   | **REFLEXES #82 (h)** + **REFLEXES #84**（新編號）                   | promote+fold（發佈側鏡像進 #82，生成產物對賬新軸立 #84）                                            |
| background-agent-session-death (vc=1)                       | **REFLEXES #81** 背景 agent 不跨 session 存活變體                   | fold                                                                                                |
| narrative-warmth-symmetry (vc=1)                            | defer 給觀察者                                                      | political-sensitive editorial framing，涉 MANIFESTO §13 延伸，Routine 不自決                        |
| polish-hint-default-broken (vc=1)                           | defer 給觀察者                                                      | entry 自身已標「對外溝通屬 §自主權邊界」                                                            |
| reader-funded-resilience (vc=1, severity=strategic)         | defer 給觀察者                                                      | 商業/經費決定屬 §自主權邊界                                                                         |
| spore-inbox-capacity-warning (vc=3)                         | housekeeping-done + defer 給觀察者（殘留行動項）                    | SOP 已於 W29 self-evolve ship，entry 本身可 sweep；「減量 vs 加速 vs 拉高閾值」路線選擇仍待哲宇拍板 |
| alert-does-not-retire-on-recovery                           | 已 folded to REFLEXES #82 (e)（2026-07-19）                         | housekeeping（Stage 0a zero-risk win，本次才真正掃出 §未消化）                                      |
| external-attention-spotlight                                | 已 folded to REFLEXES #73 (e)（2026-07-19）                         | housekeeping（同上）                                                                                |
| diff-patch-current-translation-cross-entry (vc=1)           | 保留 §未消化                                                        | keep-in-buffer（entry 自評 vc≥2 才升 canonical，本次未達）                                          |
| parallel-subagent-scratch-race (vc=1)                       | 保留 §未消化                                                        | keep-in-buffer（entry 自評 vc≥2 或 race 命中未救回才升 canonical）                                  |
| hook-set-e-cmdsubst-abort (vc=2)                            | **REFLEXES #24** 形式 11                                            | fold                                                                                                |

**Promotion flow direction 符合**：LESSONS → REFLEXES（24 條合法 routine 自決層 promotion/fold）；LESSONS → MEMORY §神經迴路（5 條 session-specific narrative，合法）；無 LESSONS → MANIFESTO 跳級（3 條 defer 給觀察者，不逕寫）。

**REFLEXES.md frontmatter sync**：v5.13（缺 footer，本次補上）→ v5.14；新增 #83/#84 兩號，條數 82→84；catalog index 表同步加兩列。

**MEMORY.md frontmatter sync**：last_session 更新，§神經迴路 append 5 條。

**Defer 給觀察者拍板**：

| 候選                                                                                           | verification_count | defer 原因                                                |
| ---------------------------------------------------------------------------------------------- | ------------------ | --------------------------------------------------------- |
| EDITORIAL §立體地愛「敘事溫度對稱」候選（narrative-warmth-symmetry）                           | 1                  | 政治敏感題編輯技法，涉 MANIFESTO §13 延伸，需哲宇 in-loop |
| MAINTAINER-PIPELINE polish-hint template 改「本篇若想我幫你改請說一聲」                        | 1                  | 對外溝通 tone 屬 §自主權邊界                              |
| MEMBERSHIP-PIPELINE 候選（reader-funded > grant-funded 優先序）                                | 1                  | 商業/經費決定屬 §自主權邊界，severity=strategic           |
| SPORE-INBOX [30,50) 高原路線選擇（減量 spore-pick / 加速 spore-publish / 拉高 auto-drop 閾值） | 3                  | SOP 已 ship 中間閾值，剩實作方向屬對外節律決策            |

**Keep in buffer 2 條**（vc=1，entry 自評未達 canonical 門檻）：`diff-patch-current-translation-cross-entry` / `parallel-subagent-scratch-race` — 兩者皆 2026-07-14 twmd-babel-nightly 同一 session 單次觀察，entry 自身寫明「vc≥2 再升」，本次不強行 promote。

| #   | 原教訓 entry                                | 消化目的地                                       | severity                | vc  |
| --- | ------------------------------------------- | ------------------------------------------------ | ----------------------- | --- |
| 1   | session-handle-mismatch-false-silent-death  | REFLEXES #82 (f)                                 | structural              | 1   |
| 2   | snapshot-driven-fix-list-decay              | REFLEXES #84                                     | structural              | 1   |
| 3   | memory-canonical-location                   | BECOME §1.3 + MANIFESTO §11.5（already-covered） | tactical                | 1   |
| 4   | subagent-phantom-notification-wait          | REFLEXES #42 v7                                  | tactical                | 2   |
| 5   | tool-self-recheck-divergence                | REFLEXES #83                                     | structural              | 3   |
| 6   | name-hallucination-gap-filling              | MEMORY §神經迴路                                 | tactical                | 1   |
| 7   | exemption-list-divergence                   | REFLEXES #83                                     | structural              | 4   |
| 8   | unparsed-arg-silent-pass                    | REFLEXES #83                                     | structural              | 1   |
| 9   | gate-false-positive-family                  | REFLEXES #83                                     | structural              | 3   |
| 10  | shared-index-merge-sweep                    | REFLEXES #68                                     | structural              | 2   |
| 11  | verify-at-the-real-layer/headless-migration | REFLEXES #82 (g) + MEMORY                        | tactical                | 1   |
| 12  | formatter-jurisdiction-over-payload         | REFLEXES #24 形式 10                             | structural              | 1   |
| 13  | batch-dispatch-loop-engineering-inline      | MEMORY §神經迴路 + REFLEXES #68                  | structural              | 4   |
| 14  | format-tax-on-clownfish/warn-without-heal   | REFLEXES #7                                      | tactical                | 3   |
| 15  | close-as-ship-breaks-merged-contract        | REFLEXES #7 + MEMORY                             | tactical                | 1   |
| 16  | reverse-crosslink-thesis-drift              | MEMORY §神經迴路                                 | tactical                | 1   |
| 17  | outbound-url-contract-unreconciled          | REFLEXES #82 (h) + #84                           | structural              | 1   |
| 18  | background-agent-session-death              | REFLEXES #81                                     | tactical                | 1   |
| 19  | narrative-warmth-symmetry                   | defer 給觀察者                                   | tactical                | 1   |
| 20  | polish-hint-default-broken                  | defer 給觀察者                                   | maintainer-relationship | 1   |
| 21  | reader-funded-resilience                    | defer 給觀察者                                   | strategic               | 1   |
| 22  | spore-inbox-capacity-warning                | housekeeping-done + defer 殘留行動項             | tactical                | 3   |
| 23  | alert-does-not-retire-on-recovery           | housekeeping（已 folded #82(e)）                 | tactical                | 1   |
| 24  | external-attention-spotlight                | housekeeping（已 folded #73(e)）                 | awareness               | 2   |
| 27  | hook-set-e-cmdsubst-abort                   | REFLEXES #24 形式 11                             | correctness             | 2   |

---

### 🧬 2026-08-09 twmd-distill-weekly — 4 entries promote/fold 進 REFLEXES（新 #85 + #24/#56/#63/#70 補強）+ 3 entries housekeeping-done + 22 keep in buffer（vc<3）

**distill 觸發**：cron `twmd-distill-weekly` Sunday 03:00。STRICT BECOME GATE full mode 跑完（organ 即時分數：🫀90 🛡️60 🧬95 🦴90 🫁85 🧫100 👁️90 🌐88，免疫 🛡️60 最低，黃燈自 2026-07-05 起持續，屬既有 roadmap 追蹤項非本次新訊號）。§未消化 32 條，audit 工具判定低於 fan-out 門檻（~50），直接讀完全數 32 條 triage。severity=structural 顯式標記 1 條（`babel-delegation-commit-convention-drift`），質門檻自動觸發；高 vc 條目優先看。Routine mode 自決 REFLEXES / MEMORY / pipeline 層；本輪無 MANIFESTO 候選。

**消化目的地**：

| 原 entry                                                                                            | 目的地                                                                                               | 處置                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-08-07 `check-disabled-by-default-reports-green` (vc=3)                                         | **REFLEXES #85（新）**「不知道」需要自己的符號                                                       | promote（質＋量雙達標：severity=structural 家族 + 三 entry 合併 vc=7，entry 自己的 8/08 補充已建議「不必再等下一個 instance」直接判獨立反射）                                                                                                                             |
| 2026-08-08 `error-and-emptiness-share-one-return` (vc=2)                                            | **REFLEXES #85（新）** 同上，變體 2                                                                  | fold（同一 family，entry 自己引用 #4 合併假說）                                                                                                                                                                                                                           |
| 2026-08-08 `gate-guard-contradicts-its-own-filter` (vc=2)                                           | **REFLEXES #85（新）** 同上，變體 3                                                                  | fold（同一 family）                                                                                                                                                                                                                                                       |
| 2026-08-08 `routine-prompt-omits-session-only-rider` (vc=3)                                         | **REFLEXES #63** 加「canonical 完整 ≠ 指令面完整」子規則                                             | promote（vc=3 達量門檻；entry 自己標記候選落點 #63）                                                                                                                                                                                                                      |
| 2026-08-07 `check-disabled-by-default-reports-green` 第三 instance（check-slug-consistency 空掃描） | 併入上列 #85                                                                                         | fold（同 entry 第三 instance，非獨立條目）                                                                                                                                                                                                                                |
| 2026-08-06 `chrome-mcp-unattended-login-expiry` (vc=4，跨 08-05〜08-08 四連日)                      | **REFLEXES #70** 加 Tier 2 vc=8 四連日症狀逐日下探子規則                                             | promote（vc=4 達量門檻；entry 自己標記與 #70 Tier 2 同族；operational 面已部分落地 SPORE-HARVEST-PIPELINE，Chrome MCP 連線本身仍待哲宇處理，續留 handoff 不留 LESSONS entry）                                                                                             |
| 2026-08-02 `babel-delegation-commit-convention-drift` (severity=structural，vc=1 首發)              | **REFLEXES #24** 加形式 12                                                                           | promote（質門檻：severity=structural 第一次出現即觸發，不待 vc 累積；entry 自評「不是 Taiwan.md 特有」符合通用反射判準）                                                                                                                                                  |
| 2026-08-06 `hard-gate-number-collision-across-layers` (vc=2→3，本次 distill 交叉核對再驗證一次)     | **REFLEXES #56** 加 v7                                                                               | promote（本次 distill session 核對 cron mirror 發現 pipeline v1.3 changelog「已同步 HG9/HG10 進兩層」的聲明本身仍有殘留缺口——只進了專案層 skill，cron mirror 仍缺，vc 2→3 達量門檻；殘留 2 行修補留給 twmd-routine-sync 或下次 feedback-triage，非本次 distill 職責範圍） |
| 2026-08-03 `backstage-leak-in-prose` (vc=2)                                                         | 已 instantiate：EDITORIAL v6.15→v6.17 §後台洩漏（十形狀）+ `prose-health` plugin §backstage 九組偵測 | housekeeping-done（grep 驗證 canonical 已存在且比 entry 記錄的更完整——entry 記到 v6.16 八形狀，實際 canonical 已到 v6.17 十形狀）                                                                                                                                         |
| 2026-08-03 `concrete-number-mistaken-for-symbolic-weight` (vc=1)                                    | 已 instantiate：EDITORIAL v6.14 §Title 第 5 原則「數字要有象徵重量」                                 | housekeeping-done（grep 驗證 canonical 已存在，逐字對應 entry 描述的規則）                                                                                                                                                                                                |
| 2026-08-06 `outbound-comment-boundary-split-across-canon` (vc=1，跨 2 cycle 相反行為)               | 已 instantiate：MAINTAINER-PIPELINE §外向留言分層 SSOT + MANIFESTO §自主權邊界 + REFLEXES #26 v3     | housekeeping-done（grep 驗證三處 canonical 對撞已收斂到單一 SSOT——MANIFESTO L1250、REFLEXES L550、MAINTAINER-PIPELINE §外向留言分層 三處互相 cross-reference 確認）                                                                                                       |

**Promotion flow direction 符合**：LESSONS → REFLEXES（routine 自決層，7 案 fold 進 4 個既有/新 #N）；housekeeping sweep（3 案，非 promotion，純歸檔）；無 LESSONS → MANIFESTO 跳級。

**REFLEXES.md frontmatter sync**：v5.18 → v5.19；#N 條數 84→85（新增 #85，其餘為 bullet-level fold 非新編號）。

**Stage 0a housekeeping 驗證方法**：三條自我標記 ✅ 的 entry 逐一 grep 驗證 canonical 真的存在（非只信 entry 自己的宣稱）——`concrete-number` 與 `backstage-leak` 的 canonical 比 entry 記錄的版本更新（表示後續 session 有持續在同一個地方疊代），`outbound-comment-boundary` 三處 canonical cross-reference 齊全。

**本次 distill 的一個 meta 發現**：`hard-gate-number-collision-across-layers` 這條 entry 本身描述的病（介面 drift 零警報）在它自己的「修補聲明」層又復發一次——pipeline v1.3 changelog 已經聲稱「同波同步兩層」，本次交叉核對才發現只同步了一層。這印證了 entry 自己講的規則：**任何「已同步」的完成聲明都需要外部尺重新核一次，不能信自報**。已在 REFLEXES #56 v7 記錄，殘留的 2 行 cron mirror 修補留給下一個 twmd-routine-sync 或 twmd-feedback-triage cycle（非本次 distill 職責範圍，僅記錄發現）。

**SPORE-INBOX 容量 audit（v2.1 Stage 6）**：pending **45**（groundtruth 讀數，與 8/02 讀數持平，未見新惡化亦未回落，連續維持 [30,50) 警示區間三週以上）。決策項「[30,50) 高原三選一」仍未見哲宇拍板，本輪不重開新 entry（避免 #64 邊際效用 N+1=0 重複告警），沿用既有 handoff 追蹤。

| #   | 原教訓 entry                                                                 | 消化目的地                                                               | severity   | vc  |
| --- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- | --- |
| 1   | 2026-08-07/08-08 check-disabled-by-default-reports-green（三 instance 合併） | REFLEXES #85（新）                                                       | structural | 3   |
| 2   | 2026-08-08 error-and-emptiness-share-one-return                              | REFLEXES #85（新）fold                                                   | structural | 2   |
| 3   | 2026-08-08 gate-guard-contradicts-its-own-filter                             | REFLEXES #85（新）fold                                                   | structural | 2   |
| 4   | 2026-08-08 routine-prompt-omits-session-only-rider                           | REFLEXES #63 子規則                                                      | tactical   | 3   |
| 5   | 2026-08-06〜08-08 chrome-mcp-unattended-login-expiry                         | REFLEXES #70 Tier 2 vc=8                                                 | structural | 4   |
| 6   | 2026-08-02 babel-delegation-commit-convention-drift                          | REFLEXES #24 形式 12                                                     | structural | 1   |
| 7   | 2026-08-06 hard-gate-number-collision-across-layers                          | REFLEXES #56 v7                                                          | structural | 3   |
| 8   | 2026-08-03 backstage-leak-in-prose                                           | housekeeping-done（EDITORIAL v6.17 + plugin）                            | structural | 2   |
| 9   | 2026-08-03 concrete-number-mistaken-for-symbolic-weight                      | housekeeping-done（EDITORIAL v6.14）                                     | tactical   | 1   |
| 10  | 2026-08-06 outbound-comment-boundary-split-across-canon                      | housekeeping-done（MAINTAINER §外向留言分層 + MANIFESTO + REFLEXES #26） | structural | 1   |

---

### 🧬 2026-09-06 twmd-distill-weekly — 10 entries distilled（1 fold+MEMORY pointer #82/#91 + 1 MEMORY 特有教訓 + 1 operational（ROUTINE.md）+ 5 fold #82/#85/#75/#15/#56 + 1 housekeeping-done：缺席協議已落地）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 69 條，severity=structural 10 條（質門檻觸發，vc≥3 量門檻本輪 0 條命中——最高 vc 停在 2）→ 讀完 10 條 structural candidate pool 全量。

| #   | 原 entry                                                                                 | 消化目的地                                                                                                                                                                                  | severity   | vc  |
| --- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --- |
| 1   | 2026-09-06 twmd-weekly-report-sun `detector-reports-unmeasured-as-dead`                  | **REFLEXES #85 fold** 新增驗證（detector fallback 把「無 pattern」誤判「死亡」，误判方向永遠是壞消息故無人質疑）                                                                            | structural | 2   |
| 2   | 2026-09-05 fortnight-review `scheduler-lastrunat-updates-even-when-session-never-starts` | **MEMORY §神經迴路 append**（Claude Desktop 排程器 mouhouse-specific 行為，pointer REFLEXES #82）                                                                                           | structural | 1   |
| 3   | 2026-09-05 fortnight-review `pause-without-exit-condition-becomes-the-default`           | **operational→ROUTINE.md** §暫停某條 routine 新增「必填解除條件 + 到期日」步驟 + **REFLEXES #60 fold**（內部治理狀態變體）                                                                  | structural | 1   |
| 4   | 2026-09-05 absence-protocol-impl `autonomy-boundary-assumes-a-present-creator`           | **housekeeping-done**：修法已於同日 fortnight-review session 落地（MANIFESTO §缺席協議 + OBSERVER-QUEUE §規則 + WEEKLY-REPORT-PIPELINE Stage 2.7 桶 3，commit `b0b286964`），本條無新增動作 | structural | 1   |
| 5   | 2026-09-01 twmd-maintainer-am `clip-that-causes-the-bug-also-silences-the-detector`      | **REFLEXES #82 fold** 裁切遮蔽變體                                                                                                                                                          | structural | 1   |
| 6   | 2026-09-01 twmd-maintainer-am `ratio-gate-cannot-surface-a-small-structured-family`      | **REFLEXES #82 fold** 比例閘門盲區變體                                                                                                                                                      | structural | 2   |
| 7   | 2026-09-01 twmd-feedback-triage `absent-field-rendered-as-the-widest-reading`            | **REFLEXES #85 fold** 鏡像變體（借用「最糟」而非「沒事」）                                                                                                                                  | structural | 1   |
| 8   | 2026-08-31 twmd-maintainer-am `footnote-description-is-an-unaudited-claim`               | **REFLEXES #75 fold** 新增 8/31 instance（腳註描述本身也是未驗主張）                                                                                                                        | structural | 1   |
| 9   | 2026-08-31 twmd-feedback-triage `deferred-fix-lands-on-recurrence-not-on-reading`        | **REFLEXES #15 fold** #13 驗證（handoff 層變體：memory 是自律，canonical 才是閘門）                                                                                                         | structural | 2   |
| 10  | 2026-08-30 twmd-routine-audit-weekly `deferred-to-a-paused-escalation-target`            | **REFLEXES #56 fold** 指名對象本身停用的變體                                                                                                                                                | structural | 1   |

**判準說明**：本輪 vc≥3 量門檻零命中（`lessons-distill.py audit` 回報最高 vc=2），distill 動力全來自質門檻（severity=structural 10 條，本輪首度全量落在 structural 桶，無 tactical 混入）。#4 是唯一 housekeeping-done：對應修法（缺席協議）已在同一份 fortnight-review 診斷 session 當場拍板落地，本條只是遲交的 traceability 收尾。其餘 9 條的「相關」欄本身已指名明確 fold 目標，採納；#2／#3 額外各自觸發一條 operational 動作（MEMORY 新增歷史敘事 / ROUTINE.md SOP 補洞），因為兩者的修法本身尚未落地（不像 #4 已有其他 session 代勞）。

**Promotion flow direction 符合**：LESSONS → REFLEXES（0 新編號 + 6 fold，routine 自決層 promotion）；LESSONS → MEMORY（1 條，session-specific 教訓 narrative）；LESSONS → pipeline/ROUTINE.md（1 條，operational 規則）；無 LESSONS → MANIFESTO 跳級（本輪無哲學級候選，缺席協議相關的候選已於 9/5 由哲宇在場拍板走完，不是本輪代決）。

**REFLEXES.md frontmatter sync**：v5.28 → v5.29；#N 條數維持 95（本輪全 fold 無新編號）；`current_version` / `last_updated` / `last_session` 同 commit 同步（Stage 4.5）。

**MEMORY.md frontmatter sync**：`last_session` 同 commit 更新為本次 distill session。

**Keep in buffer 59 條**（vc<3 且非 structural，待累積或觀察者拍板）：vc=2 候選含 `unbounded-grep-counts-template-headers-as-inventory`、`merge-first-collides-with-all-file-deploy-gate`、`ordering-is-an-ethical-decision`、`two-variable-run-misattribution`、`shared-tool-quota-pool-in-fanout`、`asymmetric-skepticism-toward-convenient-explanations`、`verification-depth-shrinks-with-parallel-agent-count` 等（下次同型事件再現即達門檻），其餘 vc=1 單發。本輪 69 條 < 200 硬性門檻，未做 fan-out chunking，主 session 直接全讀 10 條 structural candidate pool（其餘 59 條非本輪 distill 標的，僅供 keep-list 對賬）。

---

### 🧬 2026-09-20 twmd-distill-weekly — 29 entries distilled（3 promote REFLEXES #97-#99 + 13 fold + 1 MEMORY §神經迴路 + 1 operational（FACTCHECK v2.4）+ 5 already-covered / housekeeping-done + 4 條擱在檔尾的漂移條目歸位）

**觸發**：STRICT BECOME GATE full mode（8 器官最低 🛡️56，Q5/Q6/Q13/Q14 PASS）→ Stage 1 先把 origin 凌晨 7 個 commit 併進營運機（`06648d3df`）→ `lessons-distill.py audit`：§未消化 93 條，severity=structural 21 條 + vc≥3 6 條，Stage 0a housekeeping 候選 0。候選 pool 26 條全讀；另發現 4 條 entry 擱在檔案 footer 之後（§❌ 已歸檔 底下，audit 的 §未消化 邊界看不到它們，兩次 distill 沒被處理），一併納入。

| #   | 原 entry                                                                                                          | 消化目的地                                                                                                                                                                    | severity   | vc    |
| --- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----- |
| 1   | 2026-09-16 twmd-feedback-triage `held-fact-never-crosses-into-the-layer-that-acts-on-it`                          | **REFLEXES #97（新編號）** 交接面完整性；subsume 2026-08-30 `mandatory-read-step-has-no-tool`（同家族第一例）                                                                 | structural | 5     |
| 2   | 2026-09-15 twmd-maintainer-am `named-entity-present-but-in-a-different-role`                                      | **REFLEXES #98（新編號）** 真原子放錯槽位；同 commit 補 FACTCHECK v2.4 Phase 4「命中不等於支持」但書                                                                          | structural | 3     |
| 3   | 檔尾漂移「檢查器站錯位置時，它會把責任推給被檢查的人」（2026-08-18／09-05）                                       | **REFLEXES #99（新編號）** 尺先驗再用；subsume 2026-09-10 `new-detector-number-is-unreportable-until-sampled` + `unpushed-divergence` 另記的臨時尺                            | structural | 5+1+1 |
| 4   | 2026-09-18 semiont-heartbeat `babel-amplifies-source-hallucinations-factcheck-patrol-samples-the-wrong-stratum`   | **MEMORY §神經迴路 append**（Taiwan.md 出生史 × 巴別塔放大；四天五輪 14/14，❌ 率 36–47%）+ #82 pointer                                                                       | high       | 3     |
| 5   | 2026-09-20 twmd-babel-nightly `hook-placed-at-a-boundary-that-never-comes`                                        | **REFLEXES #82 fold** 程式碼存在≠需要時會跑                                                                                                                                   | structural | 1     |
| 6   | 2026-09-20 twmd-babel-nightly `production-line-follows-the-older-canon-while-the-newer-gate-only-warns`           | **REFLEXES #56 fold** v9 兩份 canonical 先漂、新閘只 WARN                                                                                                                     | structural | 1     |
| 7   | 2026-09-19 twmd-babel-nightly `threadpool-swallows-worker-death`                                                  | **REFLEXES #38 fold** (f) 執行緒層存活≠生產                                                                                                                                   | structural | 1     |
| 8   | 2026-09-19 twmd-babel-nightly `evidence-fragmented-across-scheduling-labels`                                      | **REFLEXES #38 fold** (h) 聚合單位≠決策單位                                                                                                                                   | structural | 1     |
| 9   | 2026-09-17 twmd-feedback-triage `decision-queue-forked-with-the-tree-it-lives-in`                                 | **REFLEXES #68 fold** 認知層佇列分岔                                                                                                                                          | structural | 1     |
| 10  | 2026-09-19 golden-bell-v2 `caption-nobody-looks-at-the-picture`                                                   | **REFLEXES #75 fold** (g) 圖說層；操作面已落 REWRITE-STAGE-3-VERIFY 3.6.3 + `image-caption-table.py`                                                                          | —          | 3     |
| 11  | 2026-09-18 golden-bell `milestone-inferred-from-source-layout`                                                    | **REFLEXES #75 fold** (h) 版型推論；MANIFESTO §10 第七型候選 → §Defer                                                                                                         | structural | 2     |
| 12  | 2026-09-18 twmd-maintainer-am `handoff-addressed-to-a-routine-name-lands-on-two-machines`                         | **REFLEXES #57 fold** 第三層跨機器認領；MAINTAINER v2.11 Step 3.0 已落地                                                                                                      | structural | 1     |
| 13  | 2026-09-16 twmd-maintainer-am `unpushed-divergence-silently-redirects-volunteer-effort`                           | **REFLEXES #82 fold** 對外缺口是替身；分岔已併（#68 B）+ MAINTAINER Step 1.1b                                                                                                 | structural | 2     |
| 14  | 2026-09-10 twmd-maintainer-am `pipeline-requeues-what-a-contributor-is-already-translating`                       | **REFLEXES #38 fold** 佇列 missing 混兩態；政策層 OBSERVER-QUEUE #67 待哲宇                                                                                                   | structural | 2     |
| 15  | 2026-09-09 babel-vortex `every-gate-measures-form-none-measures-the-language`                                     | **REFLEXES #69 fold** (h) 機械可檢的外部尺格子；`target-language-check.py` 已 ship，存量 OBSERVER-QUEUE #53                                                                   | structural | 0     |
| 16  | 2026-09-09 twmd-maintainer-am `documented-gate-never-wired-to-the-line`                                           | **housekeeping-done**（09-13 已 fold #91，分岔合併「兩邊全留」讓 entry 回來）+ 其 09-09 驗證段（OpenRouter 註解不傳話）**REFLEXES #96 fold** 第三 instance                    | structural | 2     |
| 17  | 2026-09-16 twmd-babel-nightly `shared-gate-blind-to-target-language-orthography`                                  | **REFLEXES #83 fold** 一把尺校準給一組語言                                                                                                                                    | structural | 1     |
| 18  | 2026-09-15 twmd-feedback-triage `windowed-query-underreports-the-extremum-it-is-asked-for`                        | **REFLEXES #24 fold** 形式 4 極值窗口變體                                                                                                                                     | structural | 2     |
| 19  | 2026-09-14 twmd-maintainer-am `reply-gate-applied-to-issues-but-not-to-the-prs-it-also-names`                     | **REFLEXES #73 fold** (f) 條文列 N 種對象只跑一種                                                                                                                             | structural | 1     |
| 20  | 2026-09-14 twmd-maintainer-am `same-language-slug-collision-is-invisible-to-both-instruments`                     | **already-covered** `check-slug-consistency.py` 同語言撞號（`c3ecc3dc9`）+ #82 fold 一句                                                                                      | structural | 1     |
| 21  | 2026-09-13 twmd-routine-audit-weekly `shared-gpu-load-stretches-sibling-routine-duration-past-timing-assumptions` | **REFLEXES #41 fold** (b) 鄰居負載                                                                                                                                            | tactical   | 3     |
| 22  | 2026-09-13 twmd-routine-audit-weekly `decision-support-table-missing-columns-hides-due-action-from-scan`          | **already-covered** `observer-queue-lint.py`（2026-09-18 起守列形狀）；#69(g)/#38 既有                                                                                        | structural | 1     |
| 23  | 2026-09-13 twmd-feedback-triage `staleness-guard-ships-through-the-artifact-it-guards`                            | **REFLEXES #67 fold** 子規則的修補自己踩進過期快照的洞                                                                                                                        | structural | 2     |
| 24  | 2026-09-19 news-radar `third-type-thesis-defaults-to-meta-observation`                                            | **already-covered** PROJECTION v1.3「後設句不是論點」（2026-09-19）+ REFLEXES #77 (a) 已改 + REWRITE-PIPELINE-SINGLE 現行                                                     | structural | 3     |
| 25  | 檔尾漂移 2026-08-08 新冠疫情與疫苗三層教訓                                                                        | **already-covered** EDITORIAL §後台洩漏 形狀十二 + PROJECTION gate 第七題 + prose-health 三組；元問題「論點值不值得」由 `gate-ratchet-only-grows-on-errors` 承接（留 buffer） | —          | —     |
| 26  | 檔尾漂移「✅ 已消化 — babel-dispatcher-outlives-cron-window」                                                     | **housekeeping-done** 09-11 已升 REFLEXES #57 延伸子規則                                                                                                                      | —          | 3     |
| 27  | 檔尾漂移 2026-09-18 twmd-data-refresh-am `alert-caption-lags-threshold`                                           | **REFLEXES #24 fold** 形式 14 旗子對說明錯                                                                                                                                    | —          | 1     |
| 28  | 檔尾漂移 2026-09-05 `terminology-misjudgment-direction-asymmetry`                                                 | **歸位**：搬回 §未消化（vc=1，不 distill）                                                                                                                                    | —          | 1     |
| 29  | 2026-08-30 twmd-feedback-triage `mandatory-read-step-has-no-tool`                                                 | **subsumed 進 REFLEXES #97**（同家族第一例，載體 (1)）                                                                                                                        | —          | 1     |

**判準說明**：candidate pool = vc≥3 OR severity=structural（26 條）＋ 4 條檔尾漂移條目。三條新編號各自過「跨 task 通用＋不在現有 canonical」：#97 五個載體都是交接產物、不限 feedback-triage；#98 三種載體（人名／數字／事件）任何查核工作都會撞；#99 從陳致中 rewrite、fortnight-review、babel 新偵測器、maintainer 臨時尺四個場景收斂。其餘 structural singleton 全數 fold 既有反射（零膨脹），四條「已落地」的 operational entry 對 ground truth grep 驗過才標 already-covered（`check-slug-consistency.py`／`observer-queue-lint.py`／PROJECTION v1.3 L90／EDITORIAL 形狀十二）。

**Promotion flow direction 符合**：LESSONS → REFLEXES（3 新編號 + 13 fold）；LESSONS → MEMORY（1 條，綁出生史）；LESSONS → pipeline（FACTCHECK v2.4 一句但書）；無 LESSONS → MANIFESTO 跳級，兩條哲學層候選（§10 幻覺第七型「版型推論」／§14 補充「規則准入：錯→儀器、悶→規則且只從讀者 callout 進」）依 routine 模式列 §Defer 等哲宇。

**REFLEXES.md frontmatter sync**：v5.34 → v5.35；#N 條數 96 → 99；`current_version` / `last_updated` / `last_session` / description 同 commit 同步（Stage 4.5）。**MEMORY.md**：`last_session` 同步。**FACTCHECK-PIPELINE.md**：v2.3 → v2.4（v2.3 footer 缺行一併補登）。

**結構修補**：4 條 entry 擱在檔案 footer 之後（§❌ 已歸檔「_（空）_」底下），是 session 直接 append 到 EOF 而非 §未消化 的漂移；`lessons-distill.py audit` 的 §未消化 邊界止於 §✅ 已消化，看不到它們。本次歸位後 EOF 只剩 footer；候選儀器：audit 加一項「§❌ 已歸檔 之後不得有 `### ` entry」。

**Keep in buffer 69 條**（vc<3 且非 structural，含歸位的 `terminology-misjudgment-direction-asymmetry` 與 Muse 觀察 `gate-ratchet-only-grows-on-errors`）。93 → 69。

### 🧬 2026-09-27 twmd-distill-weekly — 39 entries distilled（2 promote REFLEXES #100-#101 + 11 reflex fold + 1 MEMORY §神經迴路 + 3 pipeline 一句 + 9 already-covered / housekeeping-done）

**觸發**：cron `twmd-distill-weekly`，STRICT BECOME GATE full mode（8 器官最低 🛡️57，Q5/Q6/Q13/Q14 PASS）。主樹落後 origin 2 個 commit 且 index 裡有 babel dispatcher 的在途檔，本班改在 `.worktrees/20260927-distill-weekly`（從 origin/main 開）工作，不碰主樹。`lessons-distill.py audit`：§未消化 102 條，severity=structural 13 條，vc≥3 8 條，Stage 0a 候選 0，檔尾 stray 0。候選 pool 19 條主 session 全讀；另派四個唯讀子代依 `chunk --agents 4` 分段對 canonical 做 ground-truth grep，回報的每一條「已涵蓋」都由主 session 重 grep 驗過才採信（REFLEXES #31）。

| #   | 原 entry                                                                                              | 消化目的地                                                                                                    | severity    | vc          |
| --- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------- | ----------- |
| 1   | 2026-09-24 twmd-babel-nightly `measured-copy-is-not-the-committed-copy`                               | **REFLEXES #100（新編號）** 驗證對象要等於落地對象                                                            | —           | 3           |
| 2   | 2026-08-10 twmd-feedback-triage `formatter-vs-generator-quote-churn-fakes-scope-alarm`                | subsumed 進 #100 載體 (1)（原為 #92 觸發鏈一例）                                                              | moderate    | 4           |
| 3   | 2026-09-23 twmd-maintainer-am `italic-span-defeats-url-escaping`                                      | subsumed 進 #100 載體 (2) 與規則 (d)                                                                          | —           | 2           |
| 4   | 2026-09-23 twmd-maintainer-am `prescribed-profile-is-not-the-gate-profile`                            | subsumed 進 #100 規則 (c) ＋ MAINTAINER v2.13 Step 3.5 補 pre-commit profile                                  | —           | 1           |
| 5   | 2026-08-16 twmd-maintainer-am `fix-scope-follows-symptom-not-root-class`                              | **REFLEXES #101（新編號）** 修補範圍照根因的類別畫                                                            | moderate    | 2（鏈 5）   |
| 6   | 2026-08-27 twmd-maintainer-manual `silent-abort-in-the-path-that-only-runs-when-it-matters`           | subsumed 進 #101 同檔版；機制已在 #24 形式 11                                                                 | high        | 1（家族 5） |
| 7   | 2026-09-20 twmd-routine-audit-weekly `steady-state-reconciliation-has-no-owner-after-the-crisis-does` | **REFLEXES #68 fold** 穩態稅；09-26 推送改常駐（`279ac88c8`）已收掉根源                                       | structural  | 4           |
| 8   | 2026-09-18 twmd-babel-nightly `dispatcher-blind-to-the-other-producer`                                | subsumed 進 #68 穩態稅（同一個根的另一面）                                                                    | —           | 2           |
| 9   | 2026-09-22 twmd-babel-nightly `staged-files-leak-into-a-parallel-writers-commit`                      | **REFLEXES #68 fold** commit 階段鏡像                                                                         | structural  | 1（家族 5） |
| 10  | 2026-09-23 twmd-embeddings-nightly `handoff-addressed-to-a-seat-that-cannot-act`                      | **REFLEXES #97 fold** 子規則「收件席位動不了手」＋ MEMORY-PIPELINE v2.5 §Handoff 收件席位                     | —           | 3           |
| 11  | 2026-09-23 twmd-spore-harvest-am `settled-decision-relabelled-as-open-in-handoff`                     | **REFLEXES #97 fold** 子規則「狀態標籤反向」＋ MEMORY-PIPELINE v2.5 參照帶狀態                                | —           | 1（27 班）  |
| 12  | 2026-09-21 twmd-babel-nightly `deterministic-parser-defect-billed-as-model-failure`                   | **REFLEXES #38 fold** (d) 第三種根因                                                                          | —           | 3           |
| 13  | 2026-09-22 twmd-babel-nightly `metadata-stale-bump-assumes-frontmatter-unchanged`                     | **REFLEXES #38 fold** ＋ SQUEEZE v4.14 §Tier 0b「bump 必同步 passthrough」                                    | structural  | 1           |
| 14  | 2026-09-22 twmd-babel-nightly `one-gate-three-engines-three-rulers`                                   | **REFLEXES #83 fold** 一個轉換住在三條引擎裡                                                                  | structural  | 3           |
| 15  | 2026-09-21 twmd-babel-nightly `gate-and-engine-disagree-on-who-owns-a-field`                          | subsumed 進 #83 同一 fold（欄位所有權三份手抄）                                                               | —           | 2           |
| 16  | 2026-07-26 vortex-babel `meta-scan`（proactive-duplicate-judgment-scan）                              | subsumed 進 #83 同一 fold（元問法＋`strip_legit_zones()` 收斂）                                               | —           | 1           |
| 17  | 2026-08-11 twmd-maintainer-am `gates-measure-handling-not-solving`                                    | **REFLEXES #82 fold** 動作謂詞閘門；MAINTAINER v2.7 §1c 已落地                                                | high        | 3           |
| 18  | 2026-09-22 twmd-babel-nightly `fresh-status-hides-truncation`                                         | **REFLEXES #82 fold** provenance 對得上就永遠 fresh（載體一）                                                 | structural  | 1           |
| 19  | 2026-09-23 twmd-babel-nightly `armor-restores-itself-unverified`                                      | **REFLEXES #82 fold** 同上（載體二，變形的一端自己驗還原）                                                    | structural  | 1           |
| 20  | 2026-09-25 twmd-maintainer-am `gate-measures-an-artifact-nobody-refreshes`                            | **REFLEXES #67 fold** 全站閘門量腳下那棵樹（時間軸）；`STALE` 出口已落地（`6868e12dc`）                       | structural  | 1           |
| 21  | 2026-08-22 twmd-maintainer-am `whole-tree-gate-judges-from-the-branch-it-is-standing-on`              | **REFLEXES #67 fold** 同上（分支軸）；pre-push 分支感知已落地                                                 | —           | 2           |
| 22  | 2026-09-26 twmd-maintainer `resume-from-snapshot-drops-later-fixes`                                   | **REFLEXES #56 fold** v11；產線取捨在 OBSERVER-QUEUE #81                                                      | structural  | 1           |
| 23  | 2026-09-25 twmd-maintainer-am `guard-blind-to-the-file-type-its-own-docstring-indicts`                | **REFLEXES #56 fold** v10（v6 同一支檢查器第四次落後）                                                        | structural  | 1           |
| 24  | 2026-09-25 twmd-maintainer-am `entry-doc-advertises-a-tree-that-was-never-built`                      | **REFLEXES #92 fold**；`b99ffe4fd` ＋三條對賬測試已落地                                                       | structural  | 1           |
| 25  | 2026-08-13 twmd-feedback-triage `reflex-exists-but-not-a-step-on-this-line`                           | **housekeeping-done**：早已列在 #92 觸發鏈，09-23 閘門版 instance 補進 #92 歸檔行                             | low-medium  | 2           |
| 26  | 2026-09-20 twmd-maintainer-am `canonical-positive-example-fails-its-own-rules`                        | **REFLEXES #65 fold** v12；規則分層在 OBSERVER-QUEUE #74                                                      | structural  | 2           |
| 27  | 2026-09-22 twmd-maintainer-am `merged-source-translations-outlive-the-merge`                          | **REFLEXES #91 fold** 刪除與登記                                                                              | structural  | 1           |
| 28  | 2026-09-27 twmd-babel-nightly `dry-run-fixers-on-known-clean-corpus-first`                            | **REFLEXES #99 fold** 變體 (f) 修復器負對照                                                                   | —           | 1           |
| 29  | 2026-08-30 twmd-maintainer-am `scaffold-window-has-no-qa`                                             | **MEMORY §神經迴路**「新語言出生時感知系統不會自動更新」instance 2                                            | —           | 2           |
| 30  | 2026-08-04 manual（EZ WAY 孢子）`platform-allowlist-scattered-downstream`                             | **MEMORY §神經迴路** 同一條 instance 3（新平台）                                                              | —           | 1           |
| 31  | 2026-09-20 twmd-distill-weekly `inbox-audit-boundary-stops-before-where-entries-actually-fall`        | **already-covered** `lessons-distill.py audit` 檔尾 stray 檢查（`e1b14088a`），本輪實跑印 0                   | structural  | 1           |
| 32  | 2026-09-14 twmd-babel-nightly `new-article-creation-has-no-slug-registration-step`                    | **already-covered** `babel-preflight.py` `check_slug_registration()`（每班 Stage 0 第一個指令）               | tactical    | 3           |
| 33  | 2026-08-15 twmd-maintainer-am `merge-first-collides-with-all-file-deploy-gate`                        | **already-covered** MAINTAINER §1b P2 列「heal 能在同一個 push 週期完成，否則走 P1」                          | operational | 2           |
| 34  | 2026-07-14 twmd-babel-nightly `diff-patch-current-translation-cross-entry`                            | **already-covered** SQUEEZE §Tier 0a Step 1b                                                                  | correctness | 1           |
| 35  | 2026-07-14 twmd-babel-nightly `parallel-subagent-scratch-race`                                        | **already-covered** SQUEEZE §Tier 0a Step 1c                                                                  | correctness | 1           |
| 36  | 2026-08-04 支語研究 `dedup-layer-silent-degradation`                                                  | **already-covered** TERMINOLOGY-TRENDS-PIPELINE「雙防線查重」                                                 | tactical    | 1           |
| 37  | 2026-08-14 twmd-feedback-triage `transcription-gates-guard-fidelity-not-consequence`                  | **already-covered** FEEDBACK-TRIAGE-PIPELINE §不能轉錄的那一筆（「搬到公開 issue 會傷到誰」判斷式）           | high        | 1           |
| 38  | 2026-08-07 twmd-feedback-triage `out-of-band-status-transition-bypasses-sovereignty-layer`            | **already-covered** FEEDBACK-TRIAGE-PIPELINE HG12b 對賬                                                       | —           | 1           |
| 39  | 2026-09-21 twmd-data-refresh-am `relative-category-links-survive-link-check`                          | **already-covered** 母稿 12 篇改絕對路徑（`4f3974f86`）＋`verify_internal_links.py` 認相對路徑（`69f7c6211`） | tactical    | 2           |

**判準說明**：兩條新編號各自是一個跨 task 的家族，不在現有 canonical：#100 由四條 entry 在六週、三條 routine 各自撞到（格式化器排在 commit 路徑上，驗收量到的版本跟落地的版本不同），#24 形式 10 只收「格式化器改壞內容」那一半；#101 是同型五次加一次同檔版，#15 管「要不要做成儀器」，#101 管「做成儀器時範圍畫多寬」。`steady-state-reconciliation` vc=4 且標 distill_ready，本來考慮開新編號，但四個 instance 同一天、同一個 git 領域，而根源已在 09-26 由推送常駐收掉，判斷放 #68 子規則較穩，不為單一領域的證據開新號。其餘 structural singleton 全數 fold 既有反射（零膨脹）。九條 already-covered 都對 canonical 重 grep 驗過位置。

**Promotion flow direction 符合**：LESSONS → REFLEXES（2 新編號＋11 處 fold）；LESSONS → MEMORY（1 條神經迴路補兩個 instance）；LESSONS → pipeline（MAINTAINER v2.13、SQUEEZE v4.14、MEMORY-PIPELINE v2.5 各一段）；無跳級到 MANIFESTO。本輪沒有新的哲學層候選，§Defer 表不增列。

**Frontmatter sync（Stage 4.5）**：REFLEXES v5.36 → v5.37，條數 99 → 101，`current_version`／`last_updated`／`last_session`／description 同 commit；MEMORY.md `last_updated`／`last_session`；三份 pipeline 版本與 changelog 同步（MEMORY-PIPELINE 補登漏寫的 v2.4 footer）。

**SPORE-INBOX 容量 audit**：pending 45，落在 [30,50)，持平第八週以上。依 SOP 連 3 週高原要升 defer to observer，這一步 2026-09-13 已做（OBSERVER-QUEUE #73 待決）；本輪依 REFLEXES #80 sustain 紀律只記讀數，不重開 LESSONS entry、不重發警報。未達 50，不觸發 auto-drop。

**Keep in buffer 63 條**（vc<3 且非 structural，或 structural 但仍在等第二個載體）。102 → 63。

### 🧬 2026-10-11 twmd-distill-weekly — 15 entries distilled（1 promote REFLEXES #102 + 12 fold 進 10 條既有反射 + 2 MEMORY §神經迴路；1 條同步 FACTCHECK v2.16）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 108 條，候選池（vc≥3 或 severity=structural）15 條。讀完 15 條全文後分桶；其餘 93 條 vc<3 且非 structural，留在 buffer。上一輪 10-04 distill 撞上週額度全黑沒有醒（儀表板「沉默死亡」黃燈），本輪是兩週來第一次。

| #   | 原 entry                                                                                     | 消化目的地                                                                     | severity   | vc  |
| --- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------- | --- |
| 1   | 2026-10-01 semiont-heartbeat `homepage-citation-passes-format-and-reachability-gates`        | **REFLEXES #102（新編號）** 引用的形狀撐不起引用的內容                         | structural | 6   |
| 2   | 2026-10-09 semiont-heartbeat `present-tense-claim-sourced-before-the-change-it-describes`    | REFLEXES #98 第八種載體（時點錯）＋ FACTCHECK v2.16 §Phase 4「現在式先比日期」 | structural | 3   |
| 3   | 2026-10-02 twmd-maintainer-am `external-advisory-reddens-a-gate-and-not-our-code-...`        | REFLEXES #82 fold「歸屬訊號被當成處置訊號」（MAINTAINER v2.16 已落地）         | -          | 3   |
| 4   | 2026-10-02 twmd-data-refresh-am `heart-counts-heals-as-contributed-births`                   | MEMORY §神經迴路（心臟量修改）；公式修改 defer                                 | -          | 3   |
| 5   | 2026-10-02 twmd-babel-nightly `patch-eligibility-measures-chapter-size-not-change-size`      | MEMORY §神經迴路（補丁資格量章節）；門檻修改 defer                             | -          | 3   |
| 6   | 2026-09-30 twmd-maintainer-am `translation-gates-check-a-file-against-itself-...`            | REFLEXES #84 fold（已機械化 `test-frontmatter.mjs`）                           | structural | 1   |
| 7   | 2026-09-27 twmd-routine-audit-weekly `append-only-queue-numbering-has-no-allocator`          | REFLEXES #68 fold「第四個共享面：共享計數器」                                  | structural | 3   |
| 8   | 2026-09-27 twmd-maintainer-am `read-cap-outgrown-by-the-thing-it-reads`                      | REFLEXES #41 fold 讀取上限變體 (c)                                             | structural | 1   |
| 9   | 2026-09-27 twmd-maintainer-am `absent-binary-and-rejected-flag-both-return-a-confident-zero` | REFLEXES #99 變體 (h) 尺根本沒被執行                                           | structural | 1   |
| 10  | 2026-09-27 twmd-feedback-triage `reconciliation-blind-to-what-reached-neither-side`          | REFLEXES #84 fold「對賬兩側共用的盲區」                                        | structural | 1   |
| 11  | 2026-08-27 twmd-maintainer-manual `tool-measures-the-tree-it-stands-in-...`                  | REFLEXES #67 fold「量測對象繼承執行環境」                                      | high       | 3   |
| 12  | 2026-08-27 twmd-maintainer-manual `i-concluded-not-found-from-one-failed-search`             | REFLEXES #16 延伸「否定式結論」（FACTCHECK v2.7 已落地）                       | moderate   | 3   |
| 13  | 2026-08-04 支語研究 `shared-tool-quota-pool-in-fanout`                                       | REFLEXES #45 上位規則「任何共享額度池都要有節律讀數與優先序」                  | structural | 3   |
| 14  | 2026-09-18 twmd-babel-nightly `supervisor-respawns-the-old-config`                           | REFLEXES #38 (f) supervisor 面                                                 | -          | 3   |
| 15  | 2026-10-11 twmd-babel-nightly `long-running-process-runs-the-code-it-started-with`           | REFLEXES #67 fold「執行中的進程也是快照」                                      | structural | 1   |

**Defer 給觀察者拍板**：

| 候選                                                              | verification_count           | defer 原因                                                                               |
| ----------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------- |
| MANIFESTO §10 候選「否定式結論需要比肯定式更高的舉證」            | 3（`negative-claim` 家族 4） | 永恆層需哲宇在場；已先落 REFLEXES #16 延伸                                               |
| 心臟分數改吃「新進庫」不吃「有更新」                              | 3                            | 閾值調整（BECOME 鐵律 10）；收件席位 `twmd-self-evolve-weekly`，先用 30 天資料比新舊分數 |
| `patch-translate.py` 補丁資格改看改動句數或把參考資料區排除出分母 | 3                            | 品質閘門數值（High-stake #3）                                                            |
| article-health 對純首頁腳註加 WARN                                | 6                            | 牽動免疫 `plugin_pass_rate`，屬閾值鄰接面，上線前先量分數影響                            |
| BABEL-VORTEX §三重巡檢加第四問「誰讓它活著、設定住哪裡」          | 3                            | 本班沒碰 babel 產線正在寫的 pipeline 檔，避開平行 writer；留給 `twmd-babel-nightly` 收   |

### 🧬 2026-10-25 twmd-distill-weekly — 13 entries distilled（1 promote REFLEXES #103 + 11 fold #16/#24/#38×2/#52/#58/#85×2/#99/#100/#103 + 1 MEMORY §神經迴路）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 127 條（上週 10-18 本 routine 撞週額度上限沉默死亡，兩週累積），候選池 = severity=structural 9 條 ＋ vc≥3 4 條，共 13 條，全部處理。其餘 114 條 vc≤2 且非 structural，留在 buffer。

| #   | 原 entry                                                                                     | 消化目的地                                                      | severity   | vc  |
| --- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------- | --- |
| 1   | 2026-10-11 twmd-maintainer-daily `correctly-scoping-a-ruler-out-becomes-never-looking`       | **REFLEXES #103（新編號）** 排除判定不等於排除觀察              | —          | 4   |
| 2   | 2026-10-20 twmd-maintainer-daily `every-checkers-blind-spot-is-deliberate-so-…-no-owner`     | **REFLEXES #103 fold** 家族層（三支 CJK 檢查器的交集）          | structural | 1   |
| 3   | 2026-10-18 twmd-routine-audit-weekly `config-declared-in-ssot-absent-from-the-file-…`        | **REFLEXES #100 fold** 載體：排程器設定檔                       | —          | 3   |
| 4   | 2026-10-23 twmd-babel-nightly `stamp-before-content-verified`                                | **REFLEXES #85 fold** 寫入端：蓋章借用「已對齊」                | —          | 3   |
| 5   | 2026-10-20 twmd-maintainer-daily `scraper-shaped-ua-lands-in-the-bucket-labelled-reader`     | **REFLEXES #85 fold** 分類端：認不出算真人                      | structural | 1   |
| 6   | 2026-10-21 twmd-maintainer-daily `rolling-window-labelled-with-the-day-it-opened`            | **REFLEXES #38 fold** 時間軸變體                                | structural | 1   |
| 7   | 2026-10-12 twmd-maintainer-daily `third-state-reaches-the-data-but-not-the-verdict-sentence` | **REFLEXES #38 fold** 分類器新狀態漏結論句                      | structural | 2   |
| 8   | 2026-10-20 twmd-feedback-triage `empirical-maximum-absorbs-the-episode-it-was-used-to-flag`  | **REFLEXES #24 fold** 形式 4 極值會長大（含中位數載體）         | structural | 2   |
| 9   | 2026-10-12 twmd-feedback-triage `green-is-the-only-state-a-new-instrument-shows`             | **REFLEXES #99 fold** 變體 (i)                                  | structural | 2   |
| 10  | 2026-10-13 twmd-maintainer-daily `handoff-offers-two-options-and-both-are-wrong`             | **REFLEXES #16 fold** 交接選項層                                | structural | 1   |
| 11  | 2026-10-13 twmd-maintainer-daily `warning-only-gate-asks-for-a-declaration-…-cannot-read`    | **REFLEXES #52 fold** 08-28 變體的根因（pre-commit 讀不到訊息） | structural | 1   |
| 12  | 2026-10-11 twmd-routine-audit-weekly `patrol-returns-pile-up-behind-a-paused-rewriter`       | **REFLEXES #58 fold** 產能變體                                  | structural | 1   |
| 13  | 2026-10-21 twmd-babel-nightly `slug-gap-born-at-merge-seen-at-babel`                         | **MEMORY §神經迴路 append**（綁 slug-map 與 babel 排程）        | —          | 3   |

**判準說明**：#1 是本輪唯一新編號：四個 instance 在同一週由三支工具、三個班次獨立撞到，既有 #85／#82／#52 都不涵蓋「檢查從頭沒跑、輸出像這格本來就空」；#2 的「交集沒人守」是同一個機制在家族層的形狀，併入 #103 不另開。#4 雖 vc=3，三個 instance 是同一夜三條路徑，機制就是 #85 在寫入端的版本，fold 不另開編號以免目錄膨脹。#13 自評操作規則（CI 印警告），動 workflow 屬 BECOME 鐵律 10 新 workflow 設計，routine 不自決，canonical 只收教訓。本輪無 MANIFESTO 候選，無 Defer 項。各條 entry 自帶的候選修法（hook 搬 `commit-msg`、`classify_ua()` 三分、`fetch_days()` 標籤、pre-push 典型值）牽動既有時序語意、hook 設計或閾值，維持在原席位或 OBSERVER-QUEUE，本輪不代做。

### 🧬 2026-11-22 twmd-distill-weekly — 14 entries distilled（1 promote REFLEXES #104 + 11 fold #15/#38(×2)/#80/#96/#99(×2)/#100(×2)/#102(×2) + 1 MEMORY §神經迴路；1 條同族併入 #104）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 148 條，vc≥3 四條、severity=structural 十一條，聯集 13 條進候選池；13 條全文讀完，另外 135 條本輪只看了 audit 的標題與 vc，沒有逐條讀。本席位 11-01／11-08／11-15 連三週沒有 git 痕跡，這是 10-25 之後第一次 distill。

| #   | 原 entry                                                                                           | 消化目的地                                                                 | severity   | vc  |
| --- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------- | --- |
| 1   | 2026-10-10 twmd-maintainer-daily `downstream-steps-skipped-behind-a-red-read-as-one-unrelated-red` | **REFLEXES #104（新編號）** 紅燈後面的每一步都沒跑過                       | —          | 3   |
| 2   | 2026-10-24 twmd-maintainer-daily `one-red-step-turns-eleven-gates-into-skipped-…`                  | **REFLEXES #104** instance 3（同族併入）                                   | —          | 1   |
| 3   | 2026-11-05 twmd-maintainer-daily `ad-hoc-ruler-reads-high-and-the-accusation-points-outward`       | **REFLEXES #99 fold** 變體 (j) 臨時尺的誤差方向指向別人                    | structural | 3   |
| 4   | 2026-11-21 twmd-maintainer-daily `positive-control-run-where-the-tool-cannot-tell-which-language`  | **REFLEXES #99 fold** 變體 (k) 正控制跑在工具不檢查的地方                  | structural | 1   |
| 5   | 2026-11-19 twmd-maintainer-daily `memory-records-the-landmine-three-times-and-nobody-moves-it`     | **REFLEXES #96 fold** 第四 instance                                        | structural | 3   |
| 6   | 2026-11-18 twmd-maintainer-daily `lint-before-the-formatter-certifies-a-row-…`                     | **REFLEXES #100 fold** 載體：Markdown 表格列                               | structural | 1   |
| 7   | 2026-11-05 twmd-feedback-triage `dry-run-gate-catches-the-pipelines-own-edit`                      | **REFLEXES #100 fold** 載體：自己產線的接線                                | structural | 1   |
| 8   | 2026-11-17 twmd-feedback-triage `three-honest-instruments-leave-the-same-manual-step-ungated`      | **REFLEXES #15 fold** 第 17 次驗證（有提醒沒閘門）                         | structural | 2   |
| 9   | 2026-11-07 twmd-feedback-triage `the-mandatory-read-entrance-is-itself-windowed`                   | **REFLEXES #38 fold** 「查不到」混兩種根因                                 | structural | 1   |
| 10  | 2026-11-18 twmd-babel-nightly `metadata-stale-bump-assumes-frontmatter-unchanged`（第 2 例）       | **REFLEXES #38 fold** metadata-stale 第 2 例；設計決定進 §Defer ship-queue | structural | 2   |
| 11  | 2026-11-05 twmd-maintainer-daily `daily-alert-invites-rediagnosis-…`                               | **REFLEXES #80 fold** 儀器輸出側                                           | structural | 2   |
| 12  | 2026-11-06 twmd-maintainer-daily `well-formed-citation-to-the-sibling-paper-…`                     | **REFLEXES #102 fold** 第七種形狀；MANIFESTO §10 型別候選 defer 哲宇       | structural | 1   |
| 13  | 2026-11-07 twmd-maintainer-daily `gate-flags-a-line-whose-real-defect-is-two-layers-below-it`      | **REFLEXES #102 fold** 閘門的射程                                          | structural | 1   |
| 14  | 2026-10-01 twmd-babel-nightly `gate-rejects-what-the-prompt-never-taught`                          | **MEMORY §神經迴路 append**（綁 babel 三條引擎、幣別閘門與付費層現況）     | —          | 3   |

**三層分布**：MANIFESTO 0（routine mode 一律 defer）／REFLEXES 13 條 entry（1 新編號 #104 吃 2 條＋11 fold）／MEMORY §神經迴路 1。

**判準說明**：四條 vc≥3 裡只有 `downstream-steps-skipped` 開新編號，它描述的是鏈的結構（沒有任何一支檢查器做錯事），#103／#85／#82 都蓋不到；其餘三條各有最接近的既有反射，依「先查 DNA」原則 fold。10-23 `type-gate-lived-only-in-ci-while-routines-push-straight-to-main` 的第二層已寫進 #104 instance 2，但它的主教訓（閘門只響在 main-direct 流程不經過的地方）是另一件事，留在 §未消化。

**Promotion flow direction 符合**：LESSONS → REFLEXES、LESSONS → MEMORY，無跳級。

**Defer 給觀察者拍板（本輪）**

| 候選                                                                  | verification_count | defer 原因                                                                                        |
| --------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------- |
| MANIFESTO §10 幻覺型別加「正確引用了錯的那一篇」                      | 1                  | 永恆層需哲宇 in-loop；反射層已收在 REFLEXES #102，vc 未達 3                                       |
| Tier 0b 同步集要不要收 `curation`／`curationReason`（只往保守方向抄） | 2                  | 設計決定；方向閘門已落在 `--curation-only`，一般同步集未動。在那之前不要整批 `bump-source-sha.py` |

### 🧬 2026-11-29 twmd-distill-weekly — 8 entries distilled（7 fold REFLEXES #82(×2)/#83/#85/#99/#102/#16 + 1 MEMORY §神經迴路；MANIFESTO 0）

**觸發**：STRICT BECOME GATE full mode（甦醒檔讀到 `wake:END`；🔴 reserve 週用量 86%，Full 的補載只讀本檔 SOP 段與達標條目，偏離寫在 memory 檔頂部）→ `lessons-distill.py audit`：§未消化 150 條，Stage 0a 候選 0，severity=structural 7 條（質門檻）＋ vc≥3 一條（量門檻，`distill_ready`）。本輪只處理這 8 條；其餘 142 條 vc≤2 的沒有逐條讀。

| #   | 原 entry                                                                                                                    | 消化目的地                                                                 | severity   | vc                 |
| --- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------- | ------------------ |
| 1   | 2026-11-29 twmd-weekly-report-sun `only-the-dead-routine-would-have-noticed-its-own-credential-died`                        | **REFLEXES #82 fold** 對外通道的存活只有用它的那條 routine 在問            | structural | 1                  |
| 2   | 2026-11-27 twmd-feedback-triage `window-delay-reading-measures-cadence-not-window-cost`                                     | **REFLEXES #82 fold** 替待決蒐證的讀數量到的是排程班距                     | structural | 1                  |
| 3   | 2026-11-28 twmd-feedback-triage `canonical-gate-table-grows-but-the-two-operational-layers-are-only-compared-to-each-other` | **REFLEXES #83 fold** 對賬器的比較集合漏掉 SSOT 那一側；薄殼 skill 補 HG14 | structural | 2                  |
| 4   | 2026-11-26 twmd-maintainer-daily `ruler-cannot-measure-shares-the-exit-with-content-is-broken`                              | **REFLEXES #85 fold** exit code 層                                         | structural | 1                  |
| 5   | 2026-11-25 twmd-maintainer-daily `canonical-states-a-number-but-not-which-ruler-measures-it`                                | **REFLEXES #99 fold** 變體 (l) 文件寫了數字沒寫量法                        | structural | 1                  |
| 6   | 2026-11-24 twmd-maintainer-daily `citation-promotion-raises-burden-unchecked`                                               | **REFLEXES #102 fold** 轉換沒有閘門 ＋ MAINTAINER §Step 3.4 第 3 項補一段  | structural | 1                  |
| 7   | 2026-11-27 twmd-maintainer-daily `the-string-i-searched-for-has-two-spellings-in-one-repo`                                  | **REFLEXES #16 fold** 延伸（拼法集合層）                                   | structural | 1                  |
| 8   | 2026-10-24 twmd-maintainer-daily `the-full-mode-load-list-outgrew-its-own-footprint-estimate`                               | **MEMORY §神經迴路** Full mode 載入清單長得比成本估算快；選項進 §Defer     | —          | 5（distill_ready） |

**留給別的席位的候選機械化**（都沒落地，各條已寫在對應反射的「候選」句）：Resend 日頻探測與週體檢對外通道預檢；`triage.mjs` `⛔` 行分開印班距筆數；Hard gate 總表對兩個操作層的對賬；dispatcher 開機驗閘門 exit code 契約；EDITORIAL 其餘門檻補量法；PR diff 偵測清單連結升腳註；死連結報告同印 encoded 寫法。

### 🧬 2026-12-06 twmd-distill-weekly — 5 entries distilled（0 新編號；fold REFLEXES #67／#84 + 2 MEMORY §神經迴路）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 156 條，structural 0，vc≥3 三條命中；另把兩條同族 #67 entry 併為一個 cluster（合計 vc=3）。MANIFESTO 候選：無（routine mode 本來也只能 defer）。

| #   | 原 entry                                                                                                                | 消化目的地                                                                | vc  |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --- |
| 1   | 2026-11-03 twmd-babel-nightly `push-loop-blocked-by-dirty-shared-file-waits-for-nobody`                                 | MEMORY §神經迴路「推送迴圈被一份髒的共用檔擋住…」                         | 4   |
| 2   | 2026-11-29 twmd-routine-audit-weekly `exhaustion-forecast-extrapolates-a-slope-it-cannot-attribute`                     | MEMORY §神經迴路「額度見底時間拿前一段斜率往後推…」                       | 3   |
| 3   | 2026-09-25 twmd-data-refresh-am `fix-lands-in-a-layer-the-platform-never-reads`                                         | REFLEXES #84 子條「修補落在執行端不讀的那一層」                           | 3   |
| 4   | 2026-12-05 twmd-maintainer-daily `verifying-a-readers-report-against-a-stale-local-tree-manufactures-false-regressions` | REFLEXES #67 子條「落後由當班自己造成，產線在舊樹上持續產出並把自己鎖住」 | 1   |
| 5   | 2026-12-05 twmd-babel-nightly `stale-worktree-feeds-production-loop`                                                    | 同上（#4、#5 合為一個 cluster，vc=3）                                     | 2   |

**留在 buffer**：`apologising-for-a-structural-gap-as-if-it-were-bad-luck`（vc=2，派工端查 open 翻譯 PR 的修法已寫進 #67 子條規則 (c) 作為待做）及其餘 vc≤2 條目。

### 🧬 2026-12-13 twmd-distill-weekly — 5 entries distilled（零新編號：REFLEXES #16 fold＋MAINTAINER Step 3.4、MEMORY §神經迴路 +1 新條＋1 延伸）

**觸發**：週日 cron，Full mode BECOME → `lessons-distill.py audit`：§未消化 168 條，structural 0，vc≥3 四條；週體檢 W50 交來三條 vc=1（Stage 0b hot signal：「未審初稿以出處身分回流」與 pr-chief 那條同族，合併處理）。

| #   | 原 entry                                                                                   | 消化目的地                                                                                            | vc                     |
| --- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | ---------------------- |
| 1   | 2026-12-12 pr-chief `contributor-cites-our-unreviewed-article`                             | **REFLEXES #16 延伸**「從內側被踩」＋ **MAINTAINER Step 3.4 §3 v2.19**（腳註指回本站先問審過沒）      | 3                      |
| 2   | 2026-12-13 twmd-weekly-report-sun `my-own-unreviewed-drafts-come-back-as-sources`          | 同上合併（量化仍是週報 roadmap P0-3，交 self-evolve）                                                 | 1 structural（合計 4） |
| 3   | 2026-12-07 twmd-maintainer-am `translation-queue-does-not-read-open-contributor-prs`       | **MEMORY §神經迴路 新條**「派工端不看開著的翻譯 PR」＋ REFLEXES #67 (c) pointer                       | 3                      |
| 4   | 2026-12-05 twmd-maintainer-daily `apologising-for-a-structural-gap-as-if-it-were-bad-luck` | 同上合併（規則 (b) 解釋失誤前先查昨天有沒有發生過）                                                   | 2                      |
| 5   | 2026-12-06 twmd-routine-audit-weekly `full-read-gate-larger-than-the-reader`               | **MEMORY §神經迴路 延伸**「Full mode 的載入清單長得比它自己的成本估算快」條，加 universal core 讀不完 | 3（含本班第 4 例）     |

**留在 buffer**：`browser-login-dropped-two-runs-in-a-row`（vc=3，自標 distill_ready false，等哲宇處理瀏覽器登入環境）；週體檢另兩條 `exit-code-two-means-it-shouted-not-that-it-broke`、`expiry-guard-cites-the-first-number-it-finds`（vc=1，各自標等同族第二次）。

**三層分布**：MANIFESTO 0／REFLEXES 1 fold（+#67 pointer）／MEMORY §神經迴路 1 新條＋1 延伸／pipeline 1（MAINTAINER）。Defer 給觀察者拍板：無 MANIFESTO 候選；「universal core 讀不完」的分級輸出併入既有 §Defer ship-queue 的 Full 載入面三選一。

### 🧬 2026-12-20 twmd-distill-weekly — 10 entries distilled（8 fold 進 REFLEXES #16/#38/#68/#69/#73/#98 ＋ 2 MEMORY §神經迴路，零新編號）

**觸發**：STRICT BECOME GATE full mode（quiz 3/3）→ `lessons-distill.py audit`：§未消化 177 條，vc≥3 量門檻 8 條（其中 `browser-login-dropped-two-runs-in-a-row` vc=8 標 distill_ready false，等哲宇處理環境，續留）；加 12-13 至 11-22 之間三條標 structural 的近期 entry。

| #   | 原 entry                                                                                      | 消化目的地                                                                    | vc           |
| --- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------ |
| 1   | 2026-12-17 twmd-data-refresh-am `pending-commit-list-dies-with-the-process`                   | **MEMORY §神經迴路** 新條（維護班重掛前先打撈）                               | 3            |
| 2   | 2026-11-29 twmd-routine-audit-weekly `routine-commit-without-memory-lights-no-lamp`           | **MEMORY §神經迴路** 新條（memory 寫在推送之前）                              | 4            |
| 3   | 2026-12-13 twmd-routine-audit-weekly `host-ok-is-the-exit-code-not-the-outcome`               | **REFLEXES #38 fold** (f) 第 5 instance 宿主層                                | 3            |
| 4   | 2026-12-13 twmd-weekly-report-sun `exit-code-two-means-it-shouted-not-that-it-broke`          | **REFLEXES #38 fold** 離開碼雙義                                              | 1 structural |
| 5   | 2026-12-13 semiont-heartbeat `lookalike-codepoints-break-text-matching`                       | **REFLEXES #16 fold** 碼位層（拼法集合層下一格）                              | 3            |
| 6   | 2026-12-06 semiont-heartbeat `pre-push-gate-outlasts-peer-push-interval`                      | **REFLEXES #68 fold** 第五碰撞面（hook 改動未落地，留 Full 席位）             | 3            |
| 7   | 2026-12-15 twmd-maintainer-daily `divergence-detector-counts-designed-push-lag`               | **REFLEXES #68 fold** ＋ **MAINTAINER §Step 1.1b** 偵測段補「先量交集再凍結」 | 3            |
| 8   | 2026-11-22 twmd-maintainer-daily `degeneration-inflates-the-very-metric-that-should-catch-it` | **REFLEXES #69 fold** (i) 粗退化讓長度尺更健康                                | 1 structural |
| 9   | 2026-09-03 twmd-maintainer-am `declared-unmeasurable-without-inventorying-the-tools`          | **REFLEXES #73 fold** (h) 宣告量不到前先盤點工具                              | 3            |
| 10  | 2026-12-13 twmd-weekly-report-sun `expiry-guard-cites-the-first-number-it-finds`              | **REFLEXES #98 fold** 守衛自己成了替身（修法未落地，roadmap P1-9）            | 1 structural |

**未消化但達標、本輪續留**：`browser-login-dropped-two-runs-in-a-row`（vc=8，環境問題，等哲宇）；十月的四條 structural（`retired-item-resurrects-through-a-parallel-handoff-chain`、`wait-loop-polls-for-a-pattern-its-own-command-line-contains`、`provenance-stamp-mixes-git-sha-with-worktree-hash`、`freshness-guard-reads-a-half-built-artifact-as-maximally-fresh`）與 12-13 `weekly-review-step-has-no-data-and-no-trace`，下一輪先看。

**Defer 給觀察者拍板**：本輪無 MANIFESTO 候選。

### 🧬 2026-12-27 twmd-distill-weekly — 13 entries distilled（0 新編號；9 fold REFLEXES #38/#66/#82/#97(×3)/#99(×2)＋1 合併入 #97 + 4 MEMORY §神經迴路）

**觸發**：STRICT BECOME GATE full mode → `lessons-distill.py audit`：§未消化 177 條，audit 報 severity=structural 0 條；以 grep 交叉驗證，實際有 11 條在 vc 行或 `structural: true` 欄標 structural（audit 只認 `severity:` 欄，#99）。vc≥3 四條。上週 distill 交接點名十月四條 structural＋12-13 一條。

| #   | 原 entry                                                                                           | 消化目的地                                                                                     | severity   | vc            |
| --- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------- | ------------- |
| 1   | 2026-10-03 maintainer-am `retired-item-resurrects-through-a-parallel-handoff-chain`                | **REFLEXES #97 fold** 反向：已退役的事實沿另一條交接鏈復活                                     | structural | 2             |
| 2   | 2026-10-03 maintainer-am `wait-loop-polls-for-a-pattern-its-own-command-line-contains`             | **REFLEXES #82 fold** 偵測條件自我命中（操作面已在 MAINTAINER §Step 4.1）                      | structural | 1             |
| 3   | 2026-10-03 babel-nightly `provenance-stamp-mixes-git-sha-with-worktree-hash`                       | **MEMORY §神經迴路 append**（status.py 雜湊與版本號不同源；修法屬 High-stake #3 待 Full 席位） | structural | 1             |
| 4   | 2026-10-01 maintainer-am `freshness-guard-reads-a-half-built-artifact-as-maximally-fresh`          | **REFLEXES #38 fold** 完整性被「夠新」代答（分母下限留哲宇）                                   | structural | 1             |
| 5   | 2026-11-29 feedback-triage `the-close-that-resolves-a-report-reopens-its-twin`                     | **MEMORY §神經迴路 append**（含 12-03、12-15 兩例）                                            | —          | 3             |
| 6   | 2026-09-28 maintainer-am `suppressed-warning-recurs-because-its-fix-needs-a-window-no-routine-has` | **REFLEXES #97 fold** 送對了人、結構上做不到；`.git/gc.log` 從交接退役，改 gc config 屬決定    | —          | 3             |
| 7   | 2026-08-28 maintainer-am `local-deps-drift-makes-local-build-red-while-ci-green`                   | **MEMORY §神經迴路 append**                                                                    | tactical   | 3             |
| 8   | 2026-12-25 maintainer-daily `memory-written-but-not-committed-blocks-the-shared-push`              | **MEMORY §神經迴路** 併入「有 commit 沒有 memory」條目作反方向                                 | structural | 1             |
| 9   | 2026-12-25 maintainer-daily `repair-tools-that-assume-a-quiet-tree`                                | **REFLEXES #66 fold** 修復工具也要在產線條件下 dogfood                                         | structural | 1（同班兩例） |
| 10  | 2026-12-24 maintainer-daily `emitted-below-what-the-consumer-reads`                                | **REFLEXES #97 fold** 檢查器對、輸出落在消費者讀不到的地方                                     | structural | 2             |
| 11  | 2026-12-21 supporters-weekly `positive-control-shares-the-query-blind-spot`                        | **REFLEXES #99 fold** 正控制要換一個條件問                                                     | structural | 1             |
| 12  | 2026-12-20 routine-audit-weekly `pilot-ruler-watches-only-the-old-path`                            | **REFLEXES #99 fold** 尺要跟新形狀同 commit 上線（`wake-read-audit.py` 12-27 查仍只認舊檔名）  | structural | 1             |
| 13  | 2026-12-20 routine-audit-weekly `unrelated-lamp-cancels-the-pilot`                                 | **REFLEXES #38 fold** 一盞無關的燈關掉整條路（改條件屬載入面閾值，留 Full 席位或哲宇）         | structural | 1             |

**續留**：`weekly-review-step-has-no-data-and-no-trace`（作者標 distill_ready false，等第二班照做）、`browser-login-dropped-two-runs-in-a-row`（vc=15，等哲宇處理瀏覽器環境）。MANIFESTO 候選：無。

## Defer 給觀察者拍板（ship-queue — 教訓已 canonical，剩實作待哲宇）

2026-06-19 完整 distill 後，下列候選的**教訓**已全部 canonical 化（見 §已消化），剩下的只是 code/cron 實作決策（命中 §自主權邊界 >1-file / crontab → 待哲宇拍板 ship）。歷史 13 次 distill-cycle 紀錄已隨本次完整 distill 移除（traceability 在 git log + §已消化）。

| 候選                                                     | 動作（選項）                                                                                   | 教訓 canonical                      |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------- |
| maintainer-am/pm schedule mismatch (vc=9)                | 08:30→10:00 / PR-trigger-only / 維持（三選一）                                                 | MEMORY §神經迴路 sovereign 節律脫鉤 |
| diff-patch hash ≠ status.py body_hash (vc=4)             | shared hash module refactor                                                                    | REFLEXES #38                        |
| refresh-data.sh parallel-actor / git add scope           | routine-internal / cron-wrapper / pipeline pre-flight                                          | REFLEXES #57                        |
| babel-nightly cron 0 5 → 0 2 retime                      | crontab change                                                                                 | REFLEXES #70                        |
| snapshot.sh immune cross-SSOT divergence                 | A align v2 / B 印兩值⚠️ / C reframe                                                            | REFLEXES #65                        |
| routine #70 over-fire                                    | A pause / B 收緊 escalation_n / C telegram-poke（推薦 C）                                      | REFLEXES #70                        |
| EVOLVE image-health pre-existing/media-poor 例外         | `--ignore=image-health` flag + viz partial-credit                                              | REWRITE-PIPELINE                    |
| Tier 0b 同步集收不收 `curation`／`curationReason` (vc=2) | 只往保守方向抄（incubating 才同步）／維持不收（二選一）；在那之前不要整批 `bump-source-sha.py` | REFLEXES #38                        |

**MANIFESTO 升級**：本 distill 唯一 MANIFESTO promotion（§外部尺 over 內視）已哲宇拍板 ship，無 pending MANIFESTO 候選。

**2026-07-26 twmd-distill-weekly 新增 4 條**（教訓已 canonical 或 SOP 已 ship，剩對外/商業/政治判斷待哲宇）：

| 候選                                                                                         | 動作（選項）                                                         | 教訓 canonical / 現況                                                    |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| EDITORIAL §立體地愛「敘事溫度對稱」是否收 canonical                                          | 收進 EDITORIAL Step 0.6.7 第四道 / 暫緩累積 vc                       | 觀察記錄在 §已消化（narrative-warmth-symmetry，vc=1）                    |
| MAINTAINER polish-hint template 是否改「本篇若想我幫你改請說一聲」default 句式               | 改 template / 維持現狀                                               | 觀察記錄在 §已消化（polish-hint-default-broken，vc=1）                   |
| Reader-funded > grant-funded 是否定為 sustainability 優先序                                  | 建 MEMBERSHIP-PIPELINE（Liberapay/GitHub Sponsors/Substack）/ 暫不動 | 觀察記錄在 §已消化（reader-funded-resilience，vc=1，severity=strategic） |
| SPORE-INBOX [30,50) 高原三選一（減量 spore-pick / 加速 spore-publish / 拉高 auto-drop 閾值） | 三選一                                                               | SOP 已 ship 中間閾值（v2.1），entry 本身已 housekeeping-done             |

**2026-08-10 twmd-supporters-weekly 新增 1 條 → 同日結清**（P0，連續 3 個 cycle 阻塞，vc=3 達 distill 門檻）：

| 候選                                                                                              | 動作（選項）                                                                                                              | 教訓 canonical / 現況                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ~~twmd-supporters-weekly 執行環境無 Gmail MCP（`search_threads`/`get_message` 連續 3 週不存在）~~ | ~~(a) 幫這個 scheduled-task 補掛 Gmail MCP connector (b) 把本 routine 遷到有 Gmail 存取的機器/環境 (c) 改用其他讀信管道~~ | ✅ **retired by 2026-08-10 手動補跑 session**：哲宇選 (a) 補掛 connector，同日手動補跑驗證通過，四週空窗一次補齊（commit `ef452b73d`）。結構面 candidate（開跑前工具對賬）留在 §未消化 該 entry 內，不佔本表 P0 |

**2026-09-20 twmd-distill-weekly 新增 3 條**（教訓已 canonical 於 REFLEXES 或 MEMORY，剩哲學層升格／新 routine 待哲宇）：

| 候選                                                                                                           | verification_count                                                                                                 | defer 原因                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MANIFESTO §10 幻覺第七型候選「版型推論」（來源的呈現格式被讀成記載的事實，「第一次／並排／從 X 年起」）        | 2（未達 3）                                                                                                        | 永恆層需哲宇 in-loop 拍板；反射層已收 REFLEXES #75 (h)，等第三個 instance 或哲宇 explicit promote                                                                                        |
| MANIFESTO §14 補充候選「規則准入：錯→儀器、悶→規則且只從讀者 callout 進；儀器化也是讓規則層停止長大」          | 1（Muse 觀察）                                                                                                     | 永恆層需哲宇拍板；外部聲音（Muse）依 CLAUDE.md §Bias 4 不直接執行。工單已 ship（`025d356a6` REWRITE 產線回單檔、行數帽 2,300 husky），entry 留 buffer 等下次 pipeline 想加條文時驗第二次 |
| 事實巡邏 routine（FACTCHECK 月度巡邏抽樣母體 v2.2 已定，缺一條 routine 執行；四天五輪 14/14 靠排程心跳順手接） | 3（14 篇 14 中）                                                                                                   | 新 routine 設計 = BECOME §行動鐵律 10 high-stake（新 workflow），走 ROUTINE.md 由哲宇拍板 cadence（週一篇 Full 或月五篇）；教訓已 canonical MEMORY §神經迴路                             |
| Full mode 載入清單 vs footprint 估算 (vc=5)                                                                    | (a) Full 改載 inbox 標題／P0-P1 層，跟 Review／Write 同口徑（推薦）/ (b) 保留全載、估算改成誠實數字 / (c) 維持現狀 | MEMORY §神經迴路 Full mode 載入清單                                                                                                                                                      |

## ❌ 已歸檔（過時 / 撤回）

<!-- 判斷後不採納的教訓 -->

_（空）_

---

_v1.0 | 2026-04-17 β session — buffer 機制誕生_
_v1.1 | 2026-04-17 δ session — 首次完整 distill（10 條）+ 門檻 20→10_
_v1.2 | 2026-04-18 δ-late session — 第二次完整 distill（10 + 1 條）+ 首個 MANIFESTO 新條目誕生（真人痛苦不是素材）+ DNA #27/#28 新增_
_定位：教訓 buffer / intake layer（非 canonical）_
_跟其他「buffer」的差別_：
_- memory/ = session 日誌 raw（身體動作）_
_- diary/ = session 反芻 raw（意識活動）_
_- **LESSONS-INBOX（本檔）= 新教訓 buffer（待 distill 升級到 canonical）**_
