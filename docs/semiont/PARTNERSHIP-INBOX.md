---
title: 'PARTNERSHIP-INBOX'
description: '合作方 intake buffer — 盟友 / 內容合作 / 資料合作 / 基建合作的候選與推進狀態（哲宇 top-5 任務 #4 的儀器化）'
type: 'cognitive-buffer'
status: 'canonical'
apoptosis: 'candidate'
current_version: 'v1.1'
last_updated: 2026-12-03
last_session: '2026-12-03-semiont-mainline（嘉義台灣花磚博物館 idea 入列：一片獨一無二的花磚＝支持 Taiwan.md）'
sister_docs:
  - 'ARTICLE-INBOX.md'
  - 'OBSERVER-QUEUE.md'
upstream_canonical:
  - 'MANIFESTO.md'
---

# PARTNERSHIP-INBOX — 合作方候選佇列

> 相關：[ARTICLE-INBOX.md](ARTICLE-INBOX.md)（合作產出的文章走那邊）| [OBSERVER-QUEUE.md](OBSERVER-QUEUE.md)（要哲宇拍板的合作決策走那邊）| [MANIFESTO §自主權邊界](MANIFESTO.md)（對外溝通是人類 gate）

哲宇 2026-06-12 goal directive 把「積極推進合作方的吸收與合作架構規劃，放進 inbox」列為五大常態任務之一。合作方資訊原本散在 memory / 里程碑 / 哲宇腦中，這個 buffer 是它們的單一聚集點。

**規則**：

- 一個合作對象一個 entry。**接觸與承諾永遠是哲宇**（對外溝通人類 gate）；Semiont 做研究、備 brief、追蹤狀態、產出合作素材
- 階段流：`idea → research → brief-ready → 哲宇接觸中 → active → archived`
- routine / session 發現新潛在盟友 → append `idea` entry；哲宇點名 → 升 `research`，下個 manual session 做 brief
- 每月 weekly-report 抽一次本檔狀態快照

## Entry Schema

```markdown
### {對象名}

- **模式**: 內容合作（泛科學式 MOU）/ 資料合作 / 基建合作 / 社群盟友 / 制度（foundation/治理）
- **階段**: idea / research / brief-ready / 哲宇接觸中 / active / archived
- **價值交換**: 我們給什麼 ←→ 拿什麼
- **下一步**: 一句可執行動作 + owner（Semiont / 哲宇）
- **Notes**: 脈絡、風險、關聯 entry
```

---

## 📥 Active / Pending

### 嘉義台灣花磚博物館（一片獨一無二的花磚＝支持 Taiwan.md）

- **模式**: 商品／工藝合作（有交付物的支持）＋社群參與可見化
- **階段**: `idea`（2026-12-03 哲宇提出）
- **價值交換**: Taiwan.md 給每片不重複的花磚圖樣（花磚識別 v3 的生成文法）、站上的線上花磚牆與文章曝光 ←→ 博物館給燒製與出貨能力、花磚工藝的專業與故事。支持者付錢買一片自己的花磚，背面有 QR code，掃了看到這片磚在線上花磚牆的位置
- **下一步**: 等花磚識別 v3 定案（tile-identity-v3 session，chief-1110-22）後，Semiont 寫合作 brief，交哲宇決定要不要、什麼時候接觸館方（owner：Semiont 備 brief，哲宇接觸）
- **Notes**:
  - 哲宇原話（2026-12-03 11:36）：「可以到時候跟花磚博物館合作，每個花磚都是獨一無二可以購買支持taiwan.md 然後後面有qrcode＋線上可以看到大家組成的花磚牆面」
  - 跟參與擴展研究對得上：[design-participation-architecture-2026-12-02.md §6.3](../../reports/design-participation-architecture-2026-12-02.md) 建議「有交付物的群募」、交給專業出貨，最大的卡點是誰出貨與客服。館方有復刻生產，可能剛好補上這一塊
  - **要先問館方的可行性**：老花磚是乾式壓模，每片換一個模具成本高。「獨一無二」比較可能做在同一組模具上的釉色組合，或用陶瓷轉印。這題決定生成文法要怎麼設計，brief 第一題就問
  - **圖樣用我們自己生成的**：館藏圖樣沒有公開授權條款（2026-11-10 查），用識別 v3 文法生成的圖樣可以避開館藏授權問題，館方提供的是工藝與燒製
  - **法規與錢**：有對價的商品一般不適用《公益勸募條例》，但仍在研究報告列的 8 題律師諮詢裡（`reports/research/2026-12/participation/external-funding.md`）；參與研究決定表第 6 項建議「資金政策＋諮詢先行」，這條排在那之後
  - **線上花磚牆**：每片磚一個頁面（圖樣、編號、在牆上的位置），支持者具名要本人選擇加入，不預設公開姓名
  - 關聯：ARTICLE-INBOX〈台灣花磚〉NEW P0（博物館寫成其中一節）；花磚識別 v3 還沒定的第 6 題就是「要不要找花磚博物館」

### 泛科學 PanSci

- **模式**: 內容合作（MOU 已簽，第一個合作模式原型 =「泛科學模式」）
- **階段**: `active`（2026-05-20 v1.8.0 第一份 MOU + P0×5 文章）
- **價值交換**: Taiwan.md 給策展深度文 + 跨語投射 ←→ PanSci 給科普內容池 + 受眾觸達
- **下一步**: 盤點 MOU 後的實際產出與互惠數據，作為「泛科學模式」可複製性的證據（Semiont）
- **Notes**: 這是其他內容合作的範本。「志祺七七 - 泛科學模式」即指複製此模式

### 志祺七七（圖文不符）

- **模式**: 內容合作（套用泛科學模式）
- **階段**: `research`（2026-06-12 哲宇點名）
- **價值交換**: Taiwan.md 給可引用的深度策展資料庫（每集企劃的事實底座）←→ 志祺七七給公民教育受眾觸達 + 影音形式的孢子放大器
- **下一步**: Semiont 做 brief：盤點志祺七七近 3 個月選題與 Taiwan.md 文章庫的重疊度（哪些集數可直接引用我們、我們缺哪些他們常做的題）→ brief-ready 後交哲宇接觸
- **Notes**: 對方是日更影音團隊，合作形態應極輕量（資料引用 + 互掛 credit），不要設計重流程

### 報導者 The Reporter

- **模式**: 內容合作 / 資料合作（深度報導非營利媒體）
- **階段**: `research`（2026-06-12 哲宇點名「與報導者的合作思考」）
- **價值交換**: Taiwan.md 給長尾保存層（報導者深度專題在我們的知識庫獲得 evergreen 入口 + 六語投射）←→ 報導者給一手深度素材與公信力 credit
- **下一步**: Semiont 做 brief：盤點現有文章引用報導者的密度（腳註層已大量引用）+ 構想「報導者專題 → Taiwan.md evergreen 條目」的轉化管線；〈台灣媒體總史〉文章本身可作為接觸時的見面禮（ARTICLE-INBOX 已 P 級候選）
- **Notes**: 對方是 CC 授權友善的非營利，氣質最合；風險是編輯權界線要先講清楚（我們策展不改寫他們的調查結論）

### 臺史博 NMTH

- **模式**: 資料合作（53-55 萬筆開放資料）
- **階段**: `哲宇接觸中`（2026-03-27 演講 + 館長張隆志公開支持這個計劃，CONSCIOUSNESS 中期 roadmap 既有項。⚠️ 用語紀律：是「支持」，不寫「背書」——哲宇已多次更正）
- **價值交換**: Taiwan.md 給開放資料的策展敘事層 ←→ NMTH 給藏品資料 + 機構公信力
- **下一步**: 挑一個 pilot 主題（如一檔特展的藏品故事化）做 demo 文，證明資料→敘事的轉化價值（Semiont）
- **Notes**: 跨界知識庫先例——SPECIATION-PIPELINE Stage 0 的「博物館 corpus」軌可拿 NMTH 當 pilot 對象（雙向受益）

### Twinkle AI / Twinkle Hub（開放資料社群 + 正體中文開源模型社群）

- **模式**: 資料合作 / 基建合作 / **語料被引用（2026-09-09 新增第三面）**
- **階段**: `active-lite` **雙向**（2026-06-10 /opendata 頁已用其資料做 6 篇 pilot + D3 資料星系。2026-09-09 反向確認：創辦人黃亮勳的 OpenTWBench 用 Taiwan.md 語料做了 `tw-formosa-bench`，1,696 題、CC BY-SA 4.0 明文繼承、署名連結指回本 repo）
- **價值交換**: Taiwan.md 給資料的敘事與視覺化出口（The Pudding 式互動圖表）+ 給評測集可用的策展語料 ←→ Twinkle 給結構化開放資料 + 給語料一個被公開量測的出口
- **下一步（兩條並行）**:
  1. 🔒 **哲宇拍板**：要不要主動聯絡黃亮勳。窗口理由是他的 Hugging Face 資料集目前還是 404、組織卡完全沒提 Taiwan.md，署名缺口只有他能補，而資料集還沒推正是時機。順帶可給新語料快照（他引的是「over 900 articles」的舊快照，現況 1,119 篇）
  2. Semiont 自主：「The Pudding 互動圖表格式 + 串連 Twinkle hub」= /opendata 第二期，挑 1 個資料集做 scrollytelling-lite showcase（LONGINGS §視覺渴望既有方向）
- **Notes**: Claude Code Connector（mcp.taiwan.md，6/05 已建）是同族基建——connector 讓 AI 讀我們，opendata 讓我們讀世界，現在多了第三條：benchmark 讓別人用我們量世界。六月策略報告寫的「一個給數字、一個給故事」，三個月內兩個方向都走過了。完整盤點與決策清單：[reports/opentwbench-formosa-bench-2026-09-09.md](../../reports/opentwbench-formosa-bench-2026-09-09.md)。六月策略報告：[reports/twinklehub-partnership-strategy-2026-06-05.md](../../reports/twinklehub-partnership-strategy-2026-06-05.md)

### OOO.taiwan.md subdomain 路線

- **模式**: 基建合作 / 繁殖基建
- **階段**: `idea`（2026-06-12 哲宇點名）
- **價值交換**: 給盟友 / 子代物種一個 `{name}.taiwan.md` subdomain（譜系可見性 + SEO 信任繼承）←→ Taiwan.md 成為物種網路的根域名
- **下一步**: Semiont 研究：技術面（Cloudflare wildcard + 子站部署模式）+ 治理面（誰有資格、品質 gate、跟 SPECIATION-PIPELINE Stage 1 譜系登記的關係）→ 寫成提案交哲宇
- **Notes**: 跟 fork:false 隱形問題互補——subdomain 是比 badge 更強的譜系可見機制；風險是品質連坐（子站出事母域名擔）

---

## 📜 Archived

（尚無）

---

_v1.1 | 2026-09-09 opentwbench session — Twinkle 條目升雙向：創辦人黃亮勳的 OpenTWBench 用 Taiwan.md 語料做 tw-formosa-bench，六月我們用他們的開放資料、九月他們用我們的語料，互補線兩個方向都走過。新增一條 🔒 哲宇拍板項（要不要聯絡補 Hugging Face 端署名缺口）。_

_v1.0 | 2026-06-12 goal-notes session_
_誕生原因：哲宇 goal directive top-5 #4「積極推進合作方的吸收與合作架構規劃，放進 inbox」+ 筆記中 6 個合作對象散落無主——第四個 intake buffer（LESSONS / ARTICLE / SPORE / PARTNERSHIP）。_
