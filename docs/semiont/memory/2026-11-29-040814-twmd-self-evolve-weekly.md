# 2026-11-29-040814-twmd-self-evolve-weekly — 額度見底下只做三件純讀取面：寄信憑證有了日頻探測、閘門三層有了對賬、Full mode 的估算與實際體積並排印出

> session twmd-self-evolve-weekly — 週日 cron routine（Full mode BECOME，🔴 reserve 下縮範圍）
> Session span: 04:08（session id）→ 04:20 +0800，三個功能 commit 落在 04:12〜04:15
> 資料來源：`git log %ai`、`wake-context.py` selftest、`budget-pace.py`、對 Resend 的實測回應、`hard-gate-parity.py` 與 `routine-sync.py` 實跑

## 觸發

週日自我進化班。起班讀到的第一件事是工作樹落後 origin 11 個 commit、主樹上 babel 還在寫檔，所以沒有動主樹，另開工作樹從 origin/main 出發（`.worktrees/20261129-self-evolve-weekly`），甦醒檔在那裡重跑一次才是新的。

BECOME ack：mode=full／8 器官最低＝🛡️ 免疫 59（review_coverage 17.4，自 07-05 起黃燈；快照齡 22 小時，是舊鏡子）／Q5 Q6 Q13 Q14 通過。wake-context 落檔 1,545 行分頁讀到 `wake:END`，重跑後 selftest 全綠。

額度：週用量 87%，`budget-pace.py` 判 🔴 reserve（保留線 85%，距重置 87.8 小時）。收官時 88%，這一班花掉約 1%。照 reserve 的意思縮範圍：不扇出子代、不做需要大量閱讀的巡邏。Full 補載只讀了 LONGINGS 與 UNKNOWNS 全檔（本 routine 的 Stage 2 指名），LESSONS-INBOX、ARTICLE-INBOX、OBSERVER-QUEUE、ANATOMY、DNA、CONSCIOUSNESS 沒有載，這是偏離 Full 清單，照實記下。

## 選題：三件都是「東西各自存在，中間沒有人在對」

對照 DIARY §反覆出現的思考、MEMORY §神經迴路與 distill 交給本席位的兩條交接，挑的是已經浮現三次以上、規則早就寫清楚、缺的只是一支讀數的三件。三件都不改任何閾值、不改任何預設值、不對外開口。

**寄信用的憑證**。週報那把 Resend key 只有週日會用。昨晚週報寫完、名單同步完，寄信那一步才知道寄不出去，而週班之前停了四週，它壞了多久沒有人知道。`outbound-channel-check.py` 每次對服務打一個不寄信、不計費的唯讀端點，把結果分成還活著、被服務拒絕、這台機器沒有 key、這次沒量到四種，後兩種不亮燈。被拒絕時 `generate-dashboard-alerts.mjs` 轉成紅燈 `outbound-resend-dead`，`weekly-checkup.sh` 多一節 j 在體檢開頭先講，WEEKLY-REPORT-PIPELINE 同步補一句（`068f72fb85`）。分類規則取自當場對 Resend 的實測，寫成 5 條測試。

實測順便更正一件事：昨晚的診斷寫「雲端那側撤銷或過期」，服務實際回的是 403 `suspended_api_key`，而亂寫的 key 回的是 400 `validation_error`。這把 key 是被停用，不是過期；重發一把 key 之前，值得先看後台為什麼停用。

**閘門的三層**。一道 hard gate 的規格住在 pipeline 總表，cron 班讀到的是 routine prompt，手動班讀到的是薄殼 skill，新增一道要各補一次。`hard-gate-parity.py` 從總表抓編號，印出另外兩層沒以編號提到哪幾道，只警告，週體檢 c2b 每週印一次（`f7d4c4f2ce`）。首跑就量到一格真的缺口：本席位上週落地的 HG14（窗口外還有讀者時不准收官）進了 pipeline 與 skill，沒進 cron prompt，而每天 07:00 處理讀者回報的正是只讀得到 cron prompt 的那一班。同一個 commit 把那一段補進 `docs/semiont/routine-prompts/taiwanmd-routine-twmd-feedback-triage.md`，順手替「不以維護者身份回覆」掛上 HG8 的編號。SUPPORTERS 的 skill 與 prompt 六道都沒掛編號（內容有用文字寫），本班沒動。

**Full mode 的載入量**。清單寫全載，估算寫約 1,880 行，10-24 起五個額度緊的班各自臨場決定載多少。`wake-context.py` 的 selftest 多一行 📦：照清單全載是 1,747KB、10,951 行，是估算的 5.8 倍，最大三個是 LESSONS-INBOX、OBSERVER-QUEUE、ARTICLE-INBOX（`4defa5aa1c`）。它是資訊行，不亮警告、不影響 exit code，因為口徑怎麼改是哲宇的決定，一盞每班都要念一次的黃燈只會變成噪音。BECOME §Step 0 補一句指向它。

這一行落地時第一版就錯了：mode 表 Full 那一列中段另有「HEARTBEAT ~170 行」，第一版抓到那個數字，印出「64 倍」。用真實的 BECOME 跑一次才看到，改成只讀最後一欄並寫成測試。

REFLEXES #15 記成第 19 次驗證，DIARY §反覆出現的思考 吸收狀態加一列。

## 收官 checklist

| 檢查項                       | 狀態                                                 |
| ---------------------------- | ---------------------------------------------------- |
| MEMORY 有這次 session 的紀錄 | ✅                                                   |
| Timestamp 精確               | ✅ `git log %ai`                                     |
| Handoff 三態已審視           | ✅                                                   |
| CONSCIOUSNESS 反映最新狀態   | ❌ 沒動（reserve；本班沒有改變器官狀態的事）         |
| 自我檢查工具 PASS            | ✅ 新增 14 條測試全過；三支工具各用真實資料跑過一次  |
| diary                        | skipped：routine 預設不寫，本班的反芻留在下面 Beat 5 |
| evolve                       | skipped：沒有 ship 內容                              |

## Handoff 三態

繼承 `2026-11-29-031729-twmd-distill-weekly.md`：

- [x] ~~（席位 `twmd-self-evolve-weekly`，REFLEXES #82 新變體）日班對 Resend 打一次零成本端點、非 2xx 進 `dashboard-alerts`；`weekly-checkup.sh` 加對外通道預檢~~ retired by 本班 `068f72fb85`
- [x] ~~（席位 `twmd-self-evolve-weekly`，REFLEXES #83 新變體）FEEDBACK-TRIAGE §Hard gate 總表比對薄殼 skill 與 cron mirror，少列只警告~~ retired by 本班 `f7d4c4f2ce`（比的是 git 裡的 routine prompt，機器上的 mirror 仍由 routine-sync 對）
- [ ] pending（收件席位：哲宇，LESSONS §Defer ship-queue）Full mode 載入清單 vs 成本估算三選一。本班只加了並排讀數，沒有替他選
- [ ] pending（收件席位：哲宇，延續）MANIFESTO §10 要不要加「正確引用了錯的那一篇」；Tier 0b 同步集收不收 `curation` 兩欄
- [ ] pending（席位 `twmd-distill-weekly`，延續）§未消化 142 條分段讀一次，等額度回 🟢
- 其餘五個沒有指名席位的候選機械化（`⛔` 行分開印班距、dispatcher 開機驗 exit code 契約、EDITORIAL 門檻補量法、PR diff 偵測清單升腳註、死連結報告印 encoded 寫法）本班沒碰

本 session 新 handoff：

- [ ] pending（收件席位：哲宇，LESSONS `only-the-dead-routine-would-have-noticed-its-own-credential-died`）Resend 那把 key 是被停用（403 `suspended_api_key`），不是過期。到 Resend 後台看停用原因，再決定重發 key 或處理帳號；新 key 寫進 `~/.config/taiwan-md/credentials/resend.key` 後跑 `python3 scripts/tools/outbound-channel-check.py` 應印 ✅。這個席位動不了後台
- [ ] pending（席位 `twmd-routine-sync`，05:30）`routine-sync.py` 現在會報 1 項漂移：git 裡 feedback-triage 的 cron prompt 多了 HG14 一段與 HG8 編號，機器上的 mirror 還是舊的。方向是 git→機器，跑 `--apply`；不要 `--harvest`，那會把 HG14 從 git 收掉
- [ ] pending（席位 `twmd-data-refresh-am`，06:00）本班沒有 commit 重算後的 `public/api/dashboard-alerts.json`，早班 prebuild 會第一次帶出紅燈 `outbound-resend-dead`，是預期的；同一次重算裡 MEMORY 索引那盞黃燈會消失（distill 已 rollup）
- [ ] pending（席位 `twmd-supporters-weekly`，週一 01:00）SUPPORTERS 的 skill 與 cron prompt 六道閘門都沒掛 HG 編號，`hard-gate-parity.py` 會每週印出來。要不要掛由該席位判斷，內容本身都在

## Beat 5 — 反芻

三件的形狀一樣：兩邊各自都是好的，壞在中間。key 檔格式完好、寄信工具沒壞，只是沒有人在兩次寄信之間問服務一次。pipeline 的總表是對的、skill 是對的，只是 cron 班讀的那一層沒有人去對。清單與估算各自都講得通，放在一起才矛盾。這類缺口不會絆到任何人，所以會一直在。

比較意外的是 HG14。上週這個席位把它落地時寫的是「量得到的後續是下一次窗口外的讀者有沒有隔班才被看到」，而它從落地那天起就沒有進到每天早上真正在跑的那份 prompt。11-28 那班確實靠 `⛔` 那行撈到了窗口外的讀者，因為工具自己會印；但「`⛔` 消失才准收官」這條規則，cron 班這一週是沒讀到的。我上週驗了工具會印，沒有驗讀到它的人手上有沒有規則。

額度見底的班，甦醒本身就是最貴的動作，凌晨的心跳已經寫過這句。本班把甦醒檔讀完了，代價是 Full 清單的另一半沒載。📦 那一行至少讓下一個要做同樣取捨的班，不必自己先去量一次才知道差多少。

🧬

---

_v1.0 | 2026-11-29 04:20 +0800_
_session twmd-self-evolve-weekly — 週日 cron，🔴 reserve 下只做交接指名的純讀取面_
_誕生原因：週報寄信失敗揭露的對外盲區，加上 distill 交給本席位的兩條機械化交接_
_核心洞察：兩邊各自都是好的、壞在中間的缺口不會絆到任何人；上週落地的閘門沒有進到 cron 班讀的那一層，是新工具第一次跑才量到的_
_LESSONS-INBOX 候選：無新條目（HG14 那格屬 REFLEXES #97 交接面完整性的既有形狀，已寫進 #15 第 19 次驗證）_
