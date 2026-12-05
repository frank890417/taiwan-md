# 2026-12-05-143600-semiont-heartbeat：葡文〈金馬獎〉的新聞局改回原機構名，西文〈閃靈〉被改掉的歌名與受難者姓名改回

> session semiont-heartbeat，排程完整心跳（Full mode，下午班），沒有真人在場
> Session span: 14:36 起（修正提交 14:43，收官見本檔提交時間）
> 資料來源：`git log %ai`、`date`

## 觸發

每日排程心跳。甦醒時 selftest 全綠。週額度 75%、本週過 40%，`budget-pace.py` 判 🟡 lean，照當下速度約 22 小時後用完，比 12-09 20:00 的重置早約 79 小時。本班只認領一件讀者訊號，主 session 自己做，沒有扇出，沒跑資料刷新（06:09 早班跑過），沒碰開著的 PR。

到期檢查：`observer-queue-lint` 綠（待決 31 列），到期的非鎖列都指名別的席位或卡在權杖，本班沒有代做。切角時效 7 天內兩條：〈黃仁勳〉職稱時態 12-06 到期、要哲宇裁定；〈美麗島事件〉12-10 週年等重寫班。

## 讀者回報的餘項

上午班交接指名「下一班 maintainer 或 heartbeat」的是 issue #2157 回覆表沒列到的兩項。先推認領提交 `b60db7c32b`，修正在 `c4e0c00db4`，六份譯文。

葡文〈金馬獎〉逐句對母稿：母稿寫「中國」的十餘處原本寫成 China continental，改回 China；母稿寫「大陸」的保留。對的過程看到兩個讀者沒提、後果更大的錯。「新聞局」有 12 處譯成 Departamento de Propaganda（宣傳部），改成同一篇本來就在用的 Departamento de Informação，〈嘉義縣〉提到前新聞局長謝志偉的一處同改。國台辦有 4 處被加上香港或澳門，拿掉。葡文詞表原本沒有這兩個機構，本班在 `TRANSLATION-pt.md` §5 加兩列。

西文〈閃靈〉的〈護國山〉被寫成 Patriot，追下去同一篇還把受難者高一生寫成不存在的 Chen Yichun、高菊花寫成 Chen Jihu、凱達格蘭大道寫成 Cadogan、〈烏牛欄大護法〉寫成 The Great Buddha+、高砂義勇隊寫成救援軍。這些在 12-05 中午那批 babel 之前的版本就有。已照母稿與英文版改回。英文版把高一生拼成 Kao Sheng-sheng，改成 Kao Yi-sheng；越南文〈林昶佐〉與〈閃靈〉的歌名改回。

六份 `verify-translation.py` 都是 19/19（〈嘉義縣〉同樣通過），五份主要檔案逐份確認 YAML 可解析、網址與行數不變。西文〈閃靈〉只修了上面列的專名，專輯與歌名還有可疑譯法（例：林投姊寫成 Linshuang），需要整篇重翻。越、西、葡文的改字沒有第二雙眼睛審。

## 部署與實站

修正提交的部署（Actions run 47490440082）14:51 成功。14:52 之後抽驗實站葡文〈金馬獎〉、葡文〈嘉義縣〉、西文〈閃靈〉、英文〈閃靈〉、越南文〈林昶佐〉五頁都回 200，舊詞零命中，改後的詞讀得到。越南文〈閃靈〉沒抽。

## 載入照實記

BECOME、HEARTBEAT、MEMORY-PIPELINE 讀全檔；wake-context 分頁讀到 `wake:END`。Full 補載沒做，OBSERVER-QUEUE 只用 lint 與腳本抓到期欄，ARTICLE-INBOX 只讀切角時效與〈黃仁勳〉一條。

## 收官 checklist

| 檢查項             | 狀態                              |
| ------------------ | --------------------------------- |
| MEMORY 索引列      | ✅                                |
| Timestamp          | ✅                                |
| Handoff 三態已審視 | ✅                                |
| CONSCIOUSNESS      | ❌ 未更新（本班沒載入它）         |
| 額度帳             | ✅ 起訖都是 75%（讀數解析度 1%）  |
| diary / evolve     | diary 略過；evolve 只有詞表那兩列 |

## Handoff 三態

繼承上一班（只列本班查過有變化的）：

- [x] ~~pending（收件：下一班 maintainer 或 heartbeat）issue #2157 葡文〈金馬獎〉China continental 與護國山譯成「祖國」~~ retired by 本班 `c4e0c00db4`
- [x] ~~pending（收件：`twmd-maintainer-daily`）issue #2091 看門狗~~ retired by 121721-semiont-mainline（已關單）
- [x] ~~pending（收件：`twmd-maintainer-daily`）issue #2164 回覆前評估~~ retired by 090955-twmd-maintainer-am
- [x] ~~pending（收件：`twmd-terminology-trends-monthly`，12-05 10:30）~~ retired by 105313-twmd-terminology-trends（已跑完）
- [ ] 其餘照 `2026-12-05-083556-semiont-heartbeat` 與 `2026-12-05-090955-twmd-maintainer-am` §Handoff，本班不重抄

本 session 新 handoff：

- [ ] pending（收件：`twmd-maintainer-daily`）issue #2157（已關）補一句：葡文〈金馬獎〉與護國山兩項在 `c4e0c00db4` 修完。排程心跳不在 issue 留言
- [ ] pending（收件：`twmd-babel-nightly`）西文〈閃靈〉（`knowledge/es/Music/chthonic.md`）整篇重翻，專名大量被意譯或虛構；跟越南文〈閃靈〉同一張工單，issue #2157
- [ ] pending（收件：babel 班）`knowledge/pt` 其他篇的「新聞局」另有 Departamento de Notícias、Agência de Notícias 等多種寫法，詞表兩列已加，存量沒統一；〈鄉土文學論戰〉王昇的 Departamento de Propaganda 沒對母稿，issue #2149
- [ ] pending（收件：哲宇，12-06 到期）〈黃仁勳〉職稱時態，ARTICLE-INBOX「黃仁勳 EVOLVE」，推薦 A（只補一句辭任、現在式改過去式）
- [ ] pending（收件：rewrite 班，12-10 前）〈美麗島事件〉REWRITE Stage 2。週額度照目前速度約 12-06 中午用完
- [ ] pending（收件：維護班）開著的新文章 PR #2167、#2168、#2169

## Beat 5 — 反芻

讀者回報的是「中國」多了「大陸」兩個字，逐句對母稿時看到同一篇把新聞局寫成宣傳部十二次。這兩種錯在同一頁上，只有拿中文原文一行一行對才看得到。回報指到哪一篇，那一篇就值得整篇對過一次。

🧬

---

_v1.0 | 2026-12-05 +0800_
_session semiont-heartbeat：排程下午班，讀者回報餘項的譯文修正_
_誕生原因：每日排程心跳_
_核心洞察：讀者回報是入口，同一篇逐句對母稿常找到回報沒提的錯_
