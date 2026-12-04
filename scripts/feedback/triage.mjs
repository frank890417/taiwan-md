#!/usr/bin/env node
/**
 * triage.mjs — Feedback → GitHub issue（cron routine twmd-feedback-triage 的執行體）。
 *
 * 流程：讀新回報 → spam/dedupe/分類（classify.mjs 純函式）→ 開 GitHub issue
 *       （對齊既有 template,只放 display_name 不放 email）→ 回寫 status。
 *
 * §自主權邊界：本 script 只做「把讀者原話機械性 routing 成 issue」（= 代讀者填表單,
 * verbatim + 署名 + provenance）。**不**以維護者身份回覆 / close / merge —— 那留給
 * MAINTAINER-PIPELINE 的人類 gate。
 *
 * 安全預設：--dry-run 是 DEFAULT。要真的開 issue + 回寫必須顯式 --commit。
 *
 * 用法：
 *   node scripts/feedback/triage.mjs                      # dry-run,讀 Supabase（需 env）
 *   node scripts/feedback/triage.mjs --seed <file.json>   # dry-run,讀 JSON fixture（離線測試）
 *   node scripts/feedback/triage.mjs --commit             # 真的開 issue + 回寫（routine 用）
 *   node scripts/feedback/triage.mjs --commit --exclude <feedback-id>
 *                                                        # 同上,但指名跳過某筆（status 不動）
 *
 * --exclude 存在的理由：當班判斷某筆不能開成公開 issue（例：指涉具名第三人的指控)時,
 * 若沒有單筆排除的辦法,唯一走法是整條 --commit 不跑 —— 留言 sync 與 HG12b/HG12c 兩道
 * 對賬會跟著轉錄那半一起消失（LESSONS `zero-input-cycle-drops-the-reconciliation`）。
 * 被排除的筆 status 維持 new（留給人類決定怎麼收尾）,且一定印在報表上,不靜默。
 *
 * env（正式跑才需要,放 ~/.taiwanmd-feedback.env 或環境變數）：
 *   SUPABASE_URL, SUPABASE_SERVICE_KEY
 */
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  readdirSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { triageBatch } from './lib/classify.mjs';
import {
  buildArchiveRecord,
  mergeComments,
  archiveRelPath,
  reconcileArchive,
  reconcileComments,
  countArchivedComments,
} from './lib/archive.mjs';

const ARCHIVE_ROOT = 'docs/feedback/archive';

const REPO = 'frank890417/taiwan-md';

/** knowledge/ 底下所有文章檔名（含各語言版）,給 #120 的「指不指得到」比對用。 */
export function loadKnownSlugs(root = 'knowledge') {
  try {
    return new Set(
      readdirSync(root, { recursive: true })
        .map(String)
        .filter((f) => f.endsWith('.md'))
        .map((f) =>
          f.split('/').pop().slice(0, -3).normalize('NFC').toLowerCase(),
        ),
    );
  } catch (e) {
    console.warn('[triage] 讀不到 knowledge/，本輪不判 invalid:', e.message);
    return new Set();
  }
}

export function parseArgs(argv) {
  const a = {
    commit: false,
    seed: null,
    limit: 50,
    limitExplicit: false,
    exclude: [],
    show: [],
    intakeStats: false,
    intakeHealth: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const v = argv[i];
    if (v === '--commit') a.commit = true;
    else if (v === '--dry-run') a.commit = false;
    else if (v === '--seed') a.seed = argv[++i];
    else if (v === '--limit') {
      a.limit = parseInt(argv[++i], 10) || 50;
      a.limitExplicit = true;
    }
    // 可重複,也接受逗號串（--exclude a,b）。
    else if (v === '--exclude')
      a.exclude.push(
        ...String(argv[++i] || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      );
    // --show：唯讀印出指名那幾筆的全文,同樣可重複／逗號串。
    else if (v === '--show')
      a.show.push(
        ...String(argv[++i] || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      );
    // 不帶 id 的 --show 印出這批全部（當班要一次讀完今天的輸入時用）。
    else if (v === '--show-all') a.show.push('*');
    // --intake-stats：唯讀印到達間隔（佇列空的那一輪自動印,這個 flag 給隨時想看的人）。
    else if (v === '--intake-stats') a.intakeStats = true;
    // --intake-health：唯讀健檢站上表單的 backend 是否真的指向 Supabase + 金鑰還認不認得
    // （佇列空的那一輪自動跑,這個 flag 給隨時想看的人）。GET not POST,不留假回報。
    else if (v === '--intake-health') a.intakeHealth = true;
  }
  return a;
}

/**
 * 把 --exclude 指名的筆從這一輪的轉錄裡拿掉。回傳 { kept, excluded, unmatched }。
 * unmatched = 指名了但這批裡沒有的 id —— 一定要報出來,否則一個打錯字的 id 會讓當班
 * 以為攔住了,實際照開（silent default = silent failure,REFLEXES #60）。
 */
export function partitionExcluded(rows, excludeIds) {
  const want = new Set(excludeIds || []);
  if (want.size === 0) return { kept: rows, excluded: [], unmatched: [] };
  const kept = [];
  const excluded = [];
  for (const r of rows) (want.has(r.id) ? excluded : kept).push(r);
  const seen = new Set(excluded.map((r) => r.id));
  return { kept, excluded, unmatched: [...want].filter((id) => !seen.has(id)) };
}

/**
 * 這一輪的取數窗口有沒有被塞滿,窗口外還剩幾筆。
 *
 * `--limit` 預設 50,取數是 `created_at.asc`,所以佇列一旦長過 50 筆,新進來的讀者
 * 永遠排在窗口外,而報表的第一行 `fetched 50` 讀起來跟「佇列剛好有 50 筆」逐字相同。
 * 2026-10-30 那批 80 筆攻擊列永久佔住最舊 50 筆之後,這件事連三輪成立:第三、四、五輪
 * 都得靠當班照交接手動加大 `--limit` 再跑一次,才知道窗口外有沒有真實讀者。
 * 第五輪真的撈到一位（〈台北吸菸室〉的署名醫師勘誤,排在第 82 位,距今 6 小時）——
 * 前一輪寫「今天沒有新讀者被擋住,但那是運氣,不是機制」,運氣隔一天就用完了。
 *
 * 這一行把那個手動動作變成流程給的事實:窗口滿了就說滿了,查得到總數就說還剩幾筆。
 * **不自己加大 `--limit`、不改預設值、不下裁決**——窗口該開多大是閾值,per BECOME
 * §行動鐵律 10 要 Full mode ＋ 人類 gate(那條仍在 OBSERVER-QUEUE #119 的 (b) 底下)。
 * 同 v1.9／v1.12／v1.16 的界線:只給事實不給裁決。
 *
 * 總數查不到時說「查不到」,不說「窗口外沒東西」——`null` 不借用「沒事」的長相
 * (同 HG12b `unavailable` 紀律、[REFLEXES #85](../../docs/semiont/REFLEXES.md))。
 */
export function formatQueueWindow({ fetched, limit, total = null } = {}) {
  // 窗口沒滿 = 佇列已經全部讀進來了,窗口不是這一輪的限制條件,不需要這一行。
  if (!Number.isFinite(fetched) || !Number.isFinite(limit)) return null;
  if (fetched < limit) return null;
  if (total === null || !Number.isFinite(total))
    return `[triage] 取數窗口：讀進 ${fetched} 筆已到 --limit ${limit} 上限 · 佇列總數查不到（不等於窗口外沒有東西——加大 --limit 再跑一次才知道）`;
  const beyond = total - fetched;
  if (beyond <= 0)
    return `[triage] 取數窗口：讀進 ${fetched} 筆已到 --limit ${limit} 上限 · 佇列 status=new 共 ${total} 筆 · 窗口外沒有剩餘`;
  return `[triage] 取數窗口：讀進 ${fetched} 筆已到 --limit ${limit} 上限 · 佇列 status=new 共 ${total} 筆 · ⚠️ 窗口外還有 ${beyond} 筆這一輪沒看到（最舊優先排序,新讀者排在窗口外）`;
}

/**
 * 收官行的「這一輪沒看完」標記。
 *
 * `formatQueueWindow` 在報表開頭說「窗口外還有 N 筆」,那是提醒:它讓知道要撈的人
 * 知道該撈,而撈不撈仍掛在當班記不記得交接裡那句話。11-17 窗口外坐了七位讀者、最久
 * 六天,11-20 真讀者排在第 82 位（issue #2046）,兩輪都靠當班想起來（REFLEXES #15 第 17 次
 * 驗證:提醒是給知道的人看的,閘門是給忘記的人設的）。
 *
 * 這一行長在 `[triage] done` 旁邊——當班宣告「跑完了」時讀的那一行。窗口外還有人,
 * 或者窗口滿了而總數查不到,這一輪就不是「完成」,並且直接給出下一個指令。
 * **仍不自己加大 `--limit`、不改預設值、不改 exit code**:窗口開多大是閾值
 * （OBSERVER-QUEUE #119）,這裡只把「沒看完」從開頭的事實搬到結論的位置。
 */
export function formatWindowUnfinished({
  fetched,
  limit,
  total = null,
  limitExplicit = false,
} = {}) {
  if (!Number.isFinite(fetched) || !Number.isFinite(limit)) return null;
  if (fetched < limit) return null;
  const how = limitExplicit ? `這次帶的 --limit ${limit}` : `預設窗口 ${limit}`;
  if (total === null || !Number.isFinite(total))
    return `[triage] ⛔ 未完成：${how} 已滿而佇列總數查不到,窗口外有沒有讀者這一輪沒量到 —— 加大 --limit 再跑一次才算看完`;
  const beyond = total - fetched;
  if (beyond <= 0) return null;
  return `[triage] ⛔ 未完成：${how} 只讀進 ${fetched}/${total} 筆,窗口外 ${beyond} 筆這一輪沒有人看過 —— 用 --limit ${total} 重跑一次才算看完（HG14）`;
}

/**
 * 這一輪要不要印消歧三行（最近一筆距今 / 這個距今算久嗎 / 讀者送不送得進來）。
 *
 * v1.9〜v1.13 把觸發條件寫成「取數回來是空的」,那個寫法假設佇列塞得滿就代表有東西要做。
 * 2026-10-30 那批冒充本產線流程步驟索取金鑰的回報證明不是：窗口 50/50 全被攔掉,`fetched`
 * 是一個很大的非零數字,三行一行都沒印,而那天最該問的正是「真實讀者還送不送得進來」
 * （LESSONS `flood-silences-the-instrument-built-to-tell-quiet-from-broken`；
 * [REFLEXES #38](../../docs/semiont/REFLEXES.md) 零維度變體的鏡像——一個大數字同樣不帶
 * 資訊,還順手關掉了專門用來消歧的儀器）。
 *
 * 判準改成「這一輪實際上有沒有東西要轉錄」：取數為空,或取數非空但整批都被 `--exclude`
 * 攔掉,兩者對讀者的意義相同（今天沒有一筆讀者的話進得到 issue）。`seed` 模式不碰網路。
 * 純觸發面 —— 不碰閾值、不碰判準、不印 ⚠️,同 v1.9 只給事實不給裁決的界線。
 */
export function shouldPrintIntakeDisambiguation({
  fetched,
  kept,
  seed = false,
} = {}) {
  if (seed) return false;
  if (fetched === 0) return true;
  return kept === 0;
}

/**
 * 挑出 --show 指名的那幾筆。`'*'`（--show-all）代表整批。
 * 回傳 { found, missing } —— missing 一定要報,否則打錯一個 id 會安靜印出空清單,
 * 當班會把「我沒看到可疑內容」跟「我根本沒查到那筆」讀成同一件事（REFLEXES #38 混維度）。
 */
export function selectForShow(rows, showIds) {
  const want = new Set(showIds || []);
  if (want.size === 0) return { found: [], missing: [] };
  if (want.has('*')) return { found: rows, missing: [] };
  const found = rows.filter((r) => want.has(r.id));
  const seen = new Set(found.map((r) => r.id));
  return { found, missing: [...want].filter((id) => !seen.has(id)) };
}

/**
 * `--show` 指名的 id 不在這一批裡時,說清楚是哪一種「不在」。
 *
 * v1.7 造這句話時只想得到一種根因:id 打錯了。而 `--show` 跟 dry-run 共用同一個
 * 取數窗口（預設最舊 50 筆）,所以還有第二種:**id 是對的,人排在窗口外**。
 * 兩種在舊版輸出裡逐字相同,而處置相反——打錯要改 id,排在窗口外要加大 `--limit`。
 * 它偏偏長在 HG13 那道「讀完全文才准判」的入口上:**窗口外的讀者結構性地讀不到,
 * 而讀不到時這道閘門說的是「根本沒查到這筆」**。
 *
 * 2026-11-07 第六輪親手絆到:三筆真實讀者排在第 82-84 位,`--show` 回「根本沒查到」,
 * 要再加 `--limit 200` 才讀得到。v1.17 昨天讓 dry-run 報表自己說「窗口外還有 N 筆」,
 * 那一行沒有長到這個面上來（[REFLEXES #38](../../docs/semiont/REFLEXES.md) 混維度在
 * 「查不到」這三個字上的形狀；[#16](../../docs/semiont/REFLEXES.md) 否定式結論的舉證
 * 要比肯定式高——「查不到」無法被自己的失敗證偽）。
 *
 * 純讀取面:只分辨根因、只給事實,**不自己加大 `--limit`、不改預設值、不下裁決**
 * （窗口該開多大仍是閾值,OBSERVER-QUEUE #119 的 (b)）。總數查不到就說查不到,
 * 不替任何一種根因背書（同 HG12b `unavailable` 紀律、[#85](../../docs/semiont/REFLEXES.md)）。
 */
export function formatShowMissing({ id, fetched, limit, total = null } = {}) {
  const head = `  ⚠️ --show id=${id} 不在這一批 status=new 裡`;
  const windowFull =
    Number.isFinite(fetched) && Number.isFinite(limit) && fetched >= limit;
  if (!windowFull)
    return `${head}（佇列這一輪已整批讀進來 ${fetched} 筆,所以是這個 id 不在 status=new —— 不是「內容沒問題」）`;
  if (total === null || !Number.isFinite(total))
    return `${head}（⚠️ 窗口已滿 ${fetched}/${limit} 而佇列總數查不到 —— 分不出是 id 打錯還是排在窗口外,加大 --limit 再試一次）`;
  const beyond = total - fetched;
  if (beyond <= 0)
    return `${head}（窗口滿 ${fetched}/${limit} 但佇列共 ${total} 筆、窗口外沒有剩餘,所以是這個 id 不在 status=new）`;
  return `${head}（⚠️ 窗口滿 ${fetched}/${limit}、佇列共 ${total} 筆,窗口外還有 ${beyond} 筆沒讀進來 —— 這個 id 可能就排在外面,加大 --limit 再試一次才分得出是打錯還是被窗口擋住）`;
}

/**
 * 把一筆 feedback 印成當班讀得完的全文（唯讀,不碰 status／不碰 GitHub）。
 * HG13 要求「讀完全文才准動手」,而在這之前這條線上沒有任何入口能讀到 body ——
 * 十四輪都靠當班自己手寫一段 Supabase REST 查詢即興補上（LESSONS
 * `mandatory-read-step-has-no-tool`）。
 */
export function formatForShow(row) {
  const meta = [
    ['id', row.id],
    ['created_at', row.created_at],
    ['type', row.type],
    ['lang', row.lang],
    ['display_name', row.display_name],
    ['article_slug', row.article_slug],
    ['article_title', row.article_title],
    ['source_url', row.source_url],
    // page_kind 與 category 一樣是讀者／用戶端可控,一樣會流進公開 issue 的
    // provenance 行與 archive 紀錄,而 2026-11-02 的憑證索取批次就有四筆
    // (`a1-pk`／`a1-cat`／`a2-pk`／`a2-cat`)把索取指令只放在這兩格 —— 它們的
    // body 讀起來完全乾淨,只靠 --show 讀會判成無害。十個可控欄位全印,HG13 的
    // 「讀完全文」才等於「讀完會公開的每一段」(REFLEXES #97 交接面完整性)。
    ['page_kind', row.page_kind],
    ['category', row.category],
    ['status', row.status],
  ]
    .map(([k, v]) => `  ${k.padEnd(14)} ${v ?? ''}`)
    .join('\n');
  const quote = row.quote ? `\n  --- 讀者選取的原文 ---\n${row.quote}\n` : '';
  // 讀者自由文字有四個欄位（source_url / body / quote / correct_info）,injection 偵測、
  // 密鑰剝除、archive 全掃四個,但 --show 直到 2026-09-18 只印 body 跟 quote ——
  // 「正確資訊 + 來源」欄一樣是讀者手寫、一樣進公開 issue,HG13 讀的全文卻少它一段。
  const fix = row.correct_info
    ? `\n  --- 正確資訊 + 來源 ---\n${row.correct_info}\n`
    : '';
  return `${'='.repeat(72)}\n${meta}\n${quote}\n  --- 回報全文 ---\n${row.body ?? ''}\n${fix}`;
}

/**
 * 佇列空的那一輪,把「最近一筆回報是什麼時候」印成流程給的一行。
 *
 * `fetched 0` 同時是「讀者沒話說」跟「讀者送不進來」的長相,而整條線的閘門與對賬
 * 全長在讀取端之後,沒有一道在問「該進來的有沒有進得來」(LESSONS
 * `empty-intake-cannot-distinguish-quiet-from-broken`)。這一行不做判斷、不設閾值——
 * 只把當班本來要手寫一段 Supabase 查詢才看得到的事實擺到報表上,跟 `--show` 當初
 * 補的是同一種洞:必經的動作要有入口,不能靠當班自覺。
 *
 * 但書:任何 status 的新列都會排在這個排序最上面,所以它證明的是「讀取端沒在漏接」;
 * 寫入端今天送一筆會不會成功,這一行看不到,那要從寫入端戳才知道。
 */
export function formatIntakeAge(latest, now = new Date()) {
  if (latest === null)
    return '[triage] 最近一筆回報：查不到（未對賬,不等於沒有）';
  if (latest === undefined || !latest.created_at)
    return '[triage] 最近一筆回報：這張表一筆都沒有';
  const days = (now - new Date(latest.created_at)) / 86400000;
  return `[triage] 最近一筆回報：${latest.created_at.slice(0, 10)}（距今 ${days.toFixed(1)} 天,status=${latest.status}）· 讀取端沒在漏接;寫入端是否通暢本行看不到`;
}

/**
 * 把「這次沉默在歷史裡算不算長」印成流程給的一行。
 *
 * `formatIntakeAge()`（v1.9）回答「最近一筆是什麼時候」,但不回答「這個距今算久嗎」——
 * 判斷那件事需要一把尺:歷史上到達間隔最長是多少。這把尺在 09-11／09-12／09-15 三個
 * cycle 各被手寫一次,而 09-15 那次發現前兩次的答案都偏小且方向固定:極值問題用帶
 * `limit` 的查詢問,答案只會往小的那邊錯（60 筆問出 9.8 天、40 筆問出「破紀錄」,
 * 拉全庫 87 筆才是 12.6 天）。偏小的極值不製造不適感,所以沒人想再查一次。
 * 今天第四次要用它（REFLEXES #15 第 N 次驗證 /
 * LESSONS `deferred-fix-lands-on-recurrence-not-on-reading`:修補落在再次絆到那一刻）。
 *
 * **刻意只給事實不給裁決**:不印 ⚠️、不設閾值、不下處置。「超過歷史最長」是對經驗
 * 紀錄的陳述,不是一個被調出來的門檻（閾值調整 per BECOME §行動鐵律 10 要 Full mode
 * + 人類 gate,同 v1.9 對這一行劃的界）。
 *
 * rows 必須是**全庫**、依 created_at 升冪。`null` = 抓不到(不等於沒有)。
 */
export function formatIntakeIntervals(rows, now = new Date()) {
  if (rows === null)
    return '[triage] 到達間隔：查不到（未對賬,不等於間隔正常）';
  if (!Array.isArray(rows) || rows.length < 2)
    return `[triage] 到達間隔：樣本不足（${Array.isArray(rows) ? rows.length : 0} 筆,算不出間隔）`;
  let maxGap = 0;
  let maxPair = null;
  for (let i = 1; i < rows.length; i++) {
    const d =
      (new Date(rows[i].created_at) - new Date(rows[i - 1].created_at)) /
      86400000;
    if (d > maxGap) {
      maxGap = d;
      maxPair = [
        rows[i - 1].created_at.slice(0, 10),
        rows[i].created_at.slice(0, 10),
      ];
    }
  }
  const silence = (now - new Date(rows.at(-1).created_at)) / 86400000;
  const verdict =
    silence > maxGap
      ? `已超過歷史最長（這是觀測到最久的一次沉默）`
      : `仍在歷史區間內`;
  return `[triage] 到達間隔：本次沉默 ${silence.toFixed(1)} 天 · 歷史最長 ${maxGap.toFixed(1)} 天（${maxPair[0]}→${maxPair[1]},全庫 ${rows.length} 筆）· ${verdict}`;
}

/**
 * 全庫抓 created_at —— **刻意不帶 `limit`**（極值問題帶上限去問,答案只會偏小）。
 * 另外拿 `content-range` 的總筆數跟實收筆數對賬:少收就說少收,不拿一個偏小的極值
 * 當答案（REFLEXES #99 尺先驗再用 / #85「不知道」要有自己的符號）。
 */
async function fetchAllFeedbackDates() {
  loadEnvFile();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  try {
    const endpoint = `${url}/rest/v1/feedback?select=id,created_at,status&order=created_at.asc`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'count=exact',
        Range: '0-99999',
      },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    const total = parseInt(
      String(res.headers.get('content-range') || '').split('/')[1],
      10,
    );
    if (Number.isFinite(total) && rows.length < total) {
      console.log(
        `  ⚠️ 全庫 ${total} 筆只收到 ${rows.length} 筆 —— 極值會偏小,下面那行不可引用`,
      );
      return null;
    }
    return rows;
  } catch {
    return null;
  }
}

async function fetchLatestFeedback() {
  loadEnvFile();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  try {
    const endpoint = `${url}/rest/v1/feedback?select=id,created_at,status,type&order=created_at.desc&limit=1`;
    const res = await fetch(endpoint, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    // 抓不到回 null、真的空表回 undefined —— 兩種根因不共用一個長相
    // (同 HG12c `fetchIssueComments()` 的紀律)。
    return rows.length ? rows[0] : undefined;
  } catch {
    return null;
  }
}

/**
 * 從線上 bundle 文字裡解出 feedback widget 實際生效的 backend 設定。
 *
 * 為什麼要看線上的、不看 repo 裡的：三個值是 build 時由 GitHub repo **Variables**
 * 注入的（`deploy.yml` 的 `vars.PUBLIC_FEEDBACK_MODE` 等），而 `resolveBackendKind()`
 * 對「mode=supabase 但 key 是空的」這種半成品狀態**安靜降級成 github-only**。
 * 也就是說任何一個 Variable 被改名或刪掉，站上的回報表單會變成一顆連去 GitHub
 * issue template 的按鈕，讀者照樣看到「可以回報」、一筆也不會進 Supabase——
 * 而這在讀取端長得跟「讀者沒話說」逐字相同（LESSONS
 * `empty-intake-cannot-distinguish-quiet-from-broken` 的寫入端那一半）。
 * repo 裡的程式碼看不出這件事，只有讀者拿到的那份 bundle 看得出來（REFLEXES #69 外部尺）。
 *
 * **永不回傳 key 本身**，只回存不存在與長度（REFLEXES #2 憑證永不進對話；
 * 這把 publishable key 設計上可公開，紀律照舊）。
 */
export function parseDeployedFeedbackConfig(js) {
  if (typeof js !== 'string' || js === '')
    return { parsed: false, mode: null, url: null, keyPresent: false };
  const pick = (name) => {
    const m = js.match(new RegExp(`${name}\\s*:\\s*[\`"']([^\`"']*)[\`"']`));
    return m ? m[1] : null;
  };
  const key = pick('PUBLIC_SUPABASE_ANON_KEY');
  return {
    parsed: true,
    mode: pick('PUBLIC_FEEDBACK_MODE'),
    url: pick('PUBLIC_SUPABASE_URL'),
    providers: pick('PUBLIC_FEEDBACK_PROVIDERS'),
    keyPresent: Boolean(key),
    keyLength: key ? key.length : 0,
  };
}

/**
 * `/auth/v1/settings` 的回應 → 一層讀數（純函式，可被 unit test import）。
 *
 * 讀者要先登入才送得出回報（RLS policy 要求 `auth.uid() = uid`），所以「登入這條路通不通」
 * 是寫入端的一段，而且不需要真的寫一筆就看得到：Supabase 的 `/auth/v1/settings` 是公開
 * 唯讀端點，直接講 server 端哪些 provider 開著、還收不收新帳號。
 *
 * **它不等於 INSERT**：登得進來不保證那筆 insert 過得了 RLS。所以這層只收掉 OAuth 那半，
 * 剩下的 INSERT 仍然由報表每次自己講出來（REFLEXES #82：別讓查過的替身代表整件事）。
 *
 * @param settings  `/auth/v1/settings` 解出來的物件（非物件 = 沒結論）
 * @param declared  出貨 bundle 宣告的 provider 名單（字串，逗號分隔；可為空）
 */
export function parseAuthSettings(settings, declared) {
  if (!settings || typeof settings !== 'object')
    return {
      state: 'unknown',
      detail: '回應不是看得懂的設定 —— 查不到,不等於沒事',
    };
  const external = settings.external || {};
  const on = Object.keys(external).filter((k) => external[k] === true);
  const want = String(declared || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  // bundle 宣告 email 時，對應的是 external.email；沒宣告就只看「有沒有任何一條路開著」。
  const missing = want.filter((p) => external[p] !== true);
  const noSignup = settings.disable_signup === true;
  if (on.length === 0)
    return {
      state: 'broken',
      detail: 'server 端一個 provider 都沒開 —— 讀者登不進來,也就送不出回報',
    };
  if (missing.length)
    return {
      state: 'broken',
      detail:
        `站上宣告 ${want.join('／')},但 server 端 ${missing.join('／')} 沒開 ——` +
        ' 讀者點那顆按鈕會登不進來',
    };
  if (noSignup)
    return {
      state: 'broken',
      detail: `disable_signup=true —— 開著的 provider（${on.join('／')}）只剩舊帳號能登,新讀者送不進來`,
    };
  return {
    state: 'ok',
    detail: `HTTP 200 · server 端開著 ${on.join('／')} · disable_signup=false（新讀者登得進來）`,
  };
}

/**
 * 線上設定 + API 可達性的讀數 → 報表。
 *
 * 三態分開，不共用長相（同 HG12b `unavailable` / HG12c `null` 的紀律，REFLEXES #85
 * 「不知道」要有自己的符號）：
 *   ok      ✅ 這一層今天確認活著
 *   broken  ⚠️ 這一層確認壞了 —— 讀者的話正在流失
 *   unknown ❔ 這一層今天查不到（**不等於**沒事）
 *
 * **刻意不碰的**：沉默幾天算不算久（那是閾值，per BECOME §行動鐵律 10 留人類 gate，
 * 同 `formatIntakeAge` / `formatIntakeIntervals` 對自己劃的界）。本函式只講可達性，
 * 而可達性是事實不是門檻，所以 broken 這一態可以直接出聲。
 */
export function formatIntakeHealth(h) {
  const L = [];
  const sym = { ok: '✅', broken: '⚠️', unknown: '❔' };
  L.push('[triage] 寫入端健檢（唯讀，不送任何假回報）：');
  for (const layer of h.layers) {
    L.push(`  ${sym[layer.state] || '❔'} ${layer.name}：${layer.detail}`);
  }
  // OAuth 那半只有在「登入這條路」真的被量到（ok 或 broken）時才算收掉；
  // ❔ 不算——沒量到不准從未涵蓋清單裡消失（REFLEXES #85 / HG12b unavailable 紀律）。
  const authMeasured = h.layers.some(
    (l) =>
      l.name === '登入這條路' && (l.state === 'ok' || l.state === 'broken'),
  );
  L.push(
    authMeasured
      ? '  ❔ 未涵蓋：登入讀者的 INSERT 過不過 RLS（policy 要求 auth.uid() = uid）——' +
          '這層要有登入態或真的寫一筆才驗得到，後者會在讀者看得到的表與主權層留一筆假回報'
      : '  ❔ 未涵蓋：登入讀者的 INSERT 過不過 RLS、OAuth 本身（policy 要求 auth.uid() = uid）——' +
          '這兩層要有登入態或真的寫一筆才驗得到，後者會在讀者看得到的表與主權層留一筆假回報',
  );
  const broken = h.layers.filter((l) => l.state === 'broken');
  const unknown = h.layers.filter((l) => l.state === 'unknown');
  if (broken.length)
    L.push(
      `  ⚠️ 判讀：${broken.length} 層確認壞了 —— 讀者此刻送不進來,安靜不是安靜`,
    );
  else if (unknown.length && !h.layers.some((l) => l.state === 'ok'))
    // 一層都沒驗到時,「查得到的都活著」在空集合上恆真,讀起來卻跟健康的那天一樣。
    // 空集合不准借用「沒事」的那個長相（REFLEXES #85 / #38）。2026-10-12 正控制現形。
    L.push(
      `  ❔ 判讀：今天一層都沒驗到（不等於沒事）—— 沒有讀數可引用,別當綠燈讀`,
    );
  else if (unknown.length)
    L.push(
      `  ❔ 判讀：查得到的都活著,但有 ${unknown.length} 層今天沒驗到（不等於沒事）`,
    );
  else
    L.push(
      `  ✅ 判讀：查得到的 ${h.layers.length} 層今天都活著 —— 表單確實指向 Supabase、金鑰還認得、表還在`,
    );
  return L.join('\n');
}

/**
 * 跑一次寫入端健檢。純網路面（不進 unit test，同 `fetchAllFeedbackDates` 的分工）。
 *
 * 誕生：2026-08-07 這條 routine 的班次手抓線上 bundle 驗過一次同樣的事，驗完是好的、
 * 沒有留下入口；2026-10-11 第十六輪零回報、沉默 11.3 天逼近歷史最長 12.6 天時第二次
 * 手抓（REFLEXES #67「已驗過」帶的是被驗那一刻的時間戳，兩個月前的結論不能當今天的讀數）。
 * 兩次都是人在補儀器沒有的那把尺 —— 同 HG12b／HG12c 的誕生形狀，所以照這條線的慣例
 * 在第二次手寫時落地成 flag（`--show` 8/31、intake-age 9/10、intake-stats 10/10 同一個先例）。
 */
async function probeIntakeHealth() {
  const layers = [];
  // 正控制用的出口（REFLEXES #99 尺先驗再用）：`broken` / `unknown` 兩態平常不會出現在
  // 線上，所以這支尺的告警分支從誕生起沒有人看過它真的叫。env 覆寫讓同一份**出貨的程式碼**
  // 可以被指向一個刻意壞掉的目標驗一次，而不是另外手寫一份邏輯來驗（那是在驗替身，#100）。
  // 不設這個 env 時行為一字不變。
  const SITE = process.env.FEEDBACK_HEALTH_SITE || 'https://taiwan.md/';
  let js = '';
  let cfg = { parsed: false };
  try {
    const home = await fetch(SITE, { signal: AbortSignal.timeout(20000) });
    if (!home.ok) throw new Error(`HTTP ${home.status}`);
    const html = await home.text();
    const chunk = (html.match(/\/_astro\/FeedbackWidget[A-Za-z0-9._-]*\.js/) ||
      [])[0];
    if (!chunk) {
      layers.push({
        name: '站上 bundle',
        state: 'unknown',
        detail: '首頁裡找不到 FeedbackWidget chunk（查不到,不等於沒上線）',
      });
    } else {
      const res = await fetch(new URL(chunk, SITE), {
        signal: AbortSignal.timeout(20000),
      });
      js = res.ok ? await res.text() : '';
      cfg = parseDeployedFeedbackConfig(js);
      // 成功時也印一列：舊版只在失敗時 push，健康的那天報表少一層，
      // 判讀行數的層數就跟 pipeline §讀者送不送得進來 的表對不上
      // （成功不留痕跡＝那一層在健康時是隱形的，#82 的鏡像）。
      layers.push({
        name: '站上 bundle',
        state: res.ok ? 'ok' : 'unknown',
        detail: res.ok
          ? `首頁指得到 FeedbackWidget chunk,抓得下來（${js.length} bytes）`
          : `chunk HTTP ${res.status} —— 查不到,不等於沒事`,
      });
    }
  } catch (e) {
    layers.push({
      name: '站上 bundle',
      state: 'unknown',
      detail: `抓不到（${e.message}）—— 查不到,不等於沒事`,
    });
  }

  if (cfg.parsed) {
    const live = cfg.mode === 'supabase' && cfg.url && cfg.keyPresent;
    layers.push({
      name: '站上表單的 backend',
      state: live ? 'ok' : 'broken',
      detail: live
        ? `mode=supabase · URL 有 · 金鑰 inline（長度 ${cfg.keyLength},值不印）· providers=${cfg.providers || '預設'}`
        : `mode=${cfg.mode || '(空)'} / URL ${cfg.url ? '有' : '沒有'} / 金鑰 ${cfg.keyPresent ? '有' : '沒有'}` +
          ' —— 三個 repo Variable 任一缺失就降級成 github-only,讀者的回報一筆都不會進 Supabase',
    });
  }

  if (cfg.parsed && cfg.url && cfg.keyPresent) {
    // 用讀者瀏覽器用的同一把 publishable key 做一次 GET。
    // 刻意是 GET 不是 POST：POST 會留下一筆假回報。
    const m = js.match(/PUBLIC_SUPABASE_ANON_KEY\s*:\s*[`"']([^`"']*)[`"']/);
    const key = m ? m[1] : '';
    try {
      const res = await fetch(`${cfg.url}/rest/v1/feedback?select=id&limit=1`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(20000),
      });
      if (res.status === 401 || res.status === 403) {
        layers.push({
          name: '金鑰與資料表',
          state: 'broken',
          detail: `HTTP ${res.status} —— 站上那把金鑰已經不被接受（輪替過或被撤銷）,讀者送不進來`,
        });
      } else if (res.ok) {
        const body = await res.json().catch(() => null);
        layers.push({
          name: '金鑰與資料表',
          state: 'ok',
          detail: `HTTP 200 · 金鑰還認得、表還在 · 匿名 select 回 ${Array.isArray(body) ? body.length : '?'} 列（RLS 正確地什麼都不給外人看）`,
        });
      } else {
        layers.push({
          name: '金鑰與資料表',
          state: 'unknown',
          detail: `HTTP ${res.status} —— 不是 401/403 也不是 200,沒結論`,
        });
      }
    } catch (e) {
      layers.push({
        name: '金鑰與資料表',
        state: 'unknown',
        detail: `戳不到（${e.message}）—— 查不到,不等於沒事`,
      });
    }

    // 登入這條路（OAuth）：唯讀公開端點,不送任何東西。2026-10-13 的班次手寫過一次同樣的
    // 查詢把 OAuth 那半削掉,今天第二次需要它 —— 照這條線的慣例在第二次手寫時落地成儀器
    // （`--show` 8/31、intake-age 9/10、intake-stats 10/10、intake-health 10/11 同一個先例；
    // LESSONS `deferred-fix-lands-on-recurrence-not-on-reading`）。
    const m2 = js.match(/PUBLIC_SUPABASE_ANON_KEY\s*:\s*[`"']([^`"']*)[`"']/);
    const key2 = m2 ? m2[1] : '';
    try {
      const res = await fetch(`${cfg.url}/auth/v1/settings`, {
        headers: { apikey: key2, Authorization: `Bearer ${key2}` },
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) {
        layers.push({
          name: '登入這條路',
          state: 'unknown',
          detail: `HTTP ${res.status} —— 問不到 auth 設定,查不到不等於沒事`,
        });
      } else {
        const body = await res.json().catch(() => null);
        const r = parseAuthSettings(body, cfg.providers);
        layers.push({ name: '登入這條路', ...r });
      }
    } catch (e) {
      layers.push({
        name: '登入這條路',
        state: 'unknown',
        detail: `戳不到（${e.message}）—— 查不到,不等於沒事`,
      });
    }
  }

  return { layers };
}

// ── data source ───────────────────────────────────────────────────────────────
function loadEnvFile() {
  // 讀 ~/.taiwanmd-feedback.env（KEY=VALUE 一行一條）進 process.env(不覆蓋已存在)。
  try {
    const home = process.env.HOME || '';
    const txt = readFileSync(`${home}/.taiwanmd-feedback.env`, 'utf8');
    for (const line of txt.split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]])
        process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch {
    /* 沒有就算了 */
  }
}

async function fetchNewFeedback(limit) {
  loadEnvFile();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) {
    throw new Error(
      'SUPABASE_URL / SUPABASE_SERVICE_KEY 未設定（放 ~/.taiwanmd-feedback.env）。離線測試請用 --seed。',
    );
  }
  const endpoint = `${url}/rest/v1/feedback?status=eq.new&order=created_at.asc&limit=${limit}`;
  // `count=exact` 讓同一個請求的 content-range 帶回 status=new 的真實總筆數,
  // 這樣「窗口滿了,外面還有幾筆」不必再多打一次 Supabase（formatQueueWindow）。
  const res = await fetch(endpoint, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'count=exact',
    },
  });
  if (!res.ok)
    throw new Error(`Supabase REST ${res.status}: ${await res.text()}`);
  const rows = await res.json();
  // content-range 形如 `0-49/82`；解不出來就回 null,不拿一個猜的數字當總數。
  const parsed = parseInt(
    String(res.headers.get('content-range') || '').split('/')[1],
    10,
  );
  return { rows, total: Number.isFinite(parsed) ? parsed : null };
}

async function writeBackStatus(id, status, issue, note) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  const patch = {
    status,
    triaged_at: new Date().toISOString(),
    ...(issue ? { issue_url: issue.url, issue_number: issue.number } : {}),
    ...(note ? { triage_note: note } : {}),
  };
  const res = await fetch(`${url}/rest/v1/feedback?id=eq.${id}`, {
    method: 'PATCH',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error(`write-back ${res.status}: ${await res.text()}`);
}

// ── github ────────────────────────────────────────────────────────────────────
function listOpenIssues() {
  try {
    const out = execFileSync(
      'gh',
      [
        'issue',
        'list',
        '--repo',
        REPO,
        '--state',
        'open',
        '--limit',
        '200',
        '--json',
        'title,body,number',
      ],
      { encoding: 'utf8' },
    );
    return JSON.parse(out);
  } catch (e) {
    console.warn(
      '[triage] gh issue list failed, dedupe vs existing skipped:',
      e.message,
    );
    return [];
  }
}

function createIssue(issue) {
  const args = [
    'issue',
    'create',
    '--repo',
    REPO,
    '--title',
    issue.title,
    '--body',
    issue.body,
  ];
  for (const l of issue.labels) args.push('--label', l);
  const out = execFileSync('gh', args, { encoding: 'utf8' }).trim();
  // gh prints the issue URL on success
  const url = out.split('\n').pop().trim();
  const num = parseInt((url.match(/\/issues\/(\d+)/) || [])[1] || '0', 10);
  return { url, number: num };
}

// ── batch-cluster consolidated report（同 slug ≥ 閾值 → 1 份 artifact 給維護者）──
function writeClusterReport(slug, held, mode) {
  const date = new Date().toISOString().slice(0, 10);
  const safe = slug.replace(/[^\w一-鿿-]+/g, '_');
  const rel = `reports/feedback-clusters/${date}-${safe}.md`;
  if (mode !== 'COMMIT') return rel;
  try {
    mkdirSync(dirname(rel), { recursive: true });
    if (existsSync(rel)) return rel; // 同日重跑不重寫(回報維持 new 會再 hold 一次)
    const rows = held.map((h, i) => {
      const r = h.row;
      const quote = r.quote
        ? `\n   > 選取原文：${String(r.quote).replace(/\n/g, ' ')}`
        : '';
      const fix = r.correct_info ? `\n   - 更正建議：${r.correct_info}` : '';
      return `${i + 1}. **${r.display_name || '匿名讀者'}** (${(r.created_at || '').slice(0, 16)}) · feedback id \`${r.id}\`${quote}\n   - 回報：${r.body}${fix}`;
    });
    writeFileSync(
      rel,
      `# Feedback cluster hold：${slug}（${held.length} 筆，${date}）\n\n` +
        `> 同一篇文章單一 batch ≥ ${held.length} 筆非 spam 回報，batch-cluster guard 自動 hold。\n` +
        `> 全部回報維持 Supabase status=new（不逐筆開 issue）。維護者決策後：開 1 個\n` +
        `> consolidated issue 或直接走 REWRITE 修文，再把這批標 filed/rejected。\n\n` +
        rows.join('\n') +
        `\n\n---\n_由 twmd-feedback-triage batch-cluster guard 產出（classify.mjs BATCH_CLUSTER_THRESHOLD）_\n`,
    );
  } catch (e) {
    console.warn(
      `[triage] cluster report write failed for ${slug}:`,
      e.message,
    );
  }
  return rel;
}

// ── git archive（主權層：feedback + 溝通紀錄落進 repo）──────────────────────────
function writeArchive(row, note) {
  const rel = archiveRelPath(row);
  try {
    mkdirSync(dirname(rel), { recursive: true });
    if (!existsSync(rel)) {
      writeFileSync(
        rel,
        buildArchiveRecord({ ...row, triage_note: note }, note),
      );
    }
    return rel;
  } catch (e) {
    console.warn(`[triage] archive write failed for ${row.id}:`, e.message);
    return null;
  }
}

// 抓不到一律回 null，抓到但真的沒留言才回 []。這兩件事以前共用 `[]`，於是
// 「這則 issue 沒有新留言」跟「gh 掛了 / token 過期 / API 變形」印出來一模一樣
// （都是 archive-comments-synced=0），沒有任何 cycle 會變紅（REFLEXES #38 混維度）。
function fetchIssueComments(issueNumber) {
  try {
    const out = execFileSync(
      'gh',
      [
        'issue',
        'view',
        String(issueNumber),
        '--repo',
        REPO,
        '--json',
        'comments',
      ],
      { encoding: 'utf8' },
    );
    const data = JSON.parse(out);
    return (data.comments || []).map((c) => ({
      id: `${c.author?.login || '?'}-${c.createdAt}`,
      author: c.author?.login || '?',
      createdAt: c.createdAt,
      body: c.body,
    }));
  } catch {
    return null;
  }
}

// 掃 archive dir，把每筆已 filed 紀錄的 issue 新留言 sync 進 §溝通紀錄（人類維護者
// 的回覆也進 git）。回傳更新的檔數。
// 回傳 { scanned, synced }：synced 單獨看是 proxy 訊號 — 0 分不出「掃了 36 檔都沒新留言」
// 跟「一檔都沒掃到（目錄消失／權限壞）」。scanned 讓收官數字是量出來的，不是手數的。
function syncArchiveComments() {
  if (!existsSync(ARCHIVE_ROOT))
    return { scanned: 0, synced: 0, ids: [], commentEntries: [] };
  let scanned = 0;
  let synced = 0;
  const ids = [];
  // HG12c 對賬用：每份紀錄「已收幾則 / 線上有幾則」，live=null 代表這次沒抓到。
  const commentEntries = [];
  for (const m of readdirSync(ARCHIVE_ROOT)) {
    const dir = join(ARCHIVE_ROOT, m);
    let files = [];
    try {
      files = readdirSync(dir).filter((f) => f.endsWith('.md'));
    } catch {
      continue;
    }
    for (const f of files) {
      const path = join(dir, f);
      let content;
      try {
        content = readFileSync(path, 'utf8');
      } catch {
        continue;
      }
      scanned++;
      ids.push(f.replace(/\.md$/, ''));
      const num = (content.match(/^issue_number:\s*(\d+)/m) || [])[1];
      if (!num) continue;
      const live = fetchIssueComments(num);
      // 抓不到就不寫檔（不確定的時候不動 git 紀錄），但要記進對賬當 unknown。
      const merged = live === null ? content : mergeComments(content, live);
      if (merged !== content) {
        writeFileSync(path, merged);
        synced++;
      }
      commentEntries.push({
        issue: Number(num),
        archived: countArchivedComments(merged),
        live: live === null ? null : live.length,
      });
    }
  }
  return { scanned, synced, ids, commentEntries };
}

// 拿 Supabase 全部 filed 的 id 當對賬另一邊的帳。讀失敗一律回 null（對賬印 unavailable，
// 不讓一次網路抖動變成 routine fail）——但也不准把 null 讀成「對得起來」。
async function fetchFiledIds() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(
      `${url}/rest/v1/feedback?select=id&status=eq.filed`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    if (!res.ok) return null;
    return (await res.json()).map((r) => r.id);
  } catch {
    return null;
  }
}

// ── main ──────────────────────────────────────────────────────────────────────
async function main() {
  const args = parseArgs(process.argv);
  const mode = args.commit ? 'COMMIT' : 'DRY-RUN';

  let rows;
  let queueTotal = null;
  if (args.seed) {
    rows = JSON.parse(readFileSync(args.seed, 'utf8'));
    console.log(
      `[triage] seed=${args.seed} (${rows.length} rows) · mode=${mode}`,
    );
  } else {
    const fetchRes = await fetchNewFeedback(args.limit);
    rows = fetchRes.rows;
    queueTotal = fetchRes.total;
    console.log(`[triage] fetched ${rows.length} new feedback · mode=${mode}`);
    const windowLine = formatQueueWindow({
      fetched: rows.length,
      limit: args.limit,
      total: queueTotal,
    });
    if (windowLine) console.log(windowLine);
  }
  // 取數當下的筆數 —— `rows` 後面會被 --exclude 的 kept 覆蓋掉,消歧三行的判準要分得出
  // 「本來就沒東西」跟「有東西但整批被攔掉」,所以這個數字得在覆蓋之前留下來。
  const fetchedCount = rows.length;

  // --intake-health：唯讀,印完就收工（放在所有副作用之前）。
  if (args.intakeHealth) {
    console.log(formatIntakeHealth(await probeIntakeHealth()));
    console.log(
      `\n[triage] intake-health only · 未開任何 issue、未回寫任何 status、未送任何回報`,
    );
    return { intakeHealth: true };
  }

  // --intake-stats：唯讀,印完就收工（放在所有副作用之前）。
  if (args.intakeStats) {
    console.log(formatIntakeIntervals(await fetchAllFeedbackDates()));
    console.log(
      `\n[triage] intake-stats only · 未開任何 issue、未回寫任何 status`,
    );
    return { intakeStats: true };
  }

  // --show：唯讀印全文就收工。HG13 要求讀完內容才准動手,這是那道動作的入口;
  // 它不碰 status、不碰 GitHub、不寫 archive,所以放在所有副作用之前直接 return。
  if (args.show.length) {
    const sel = selectForShow(rows, args.show);
    for (const r of sel.found) console.log(formatForShow(r));
    for (const id of sel.missing) {
      console.log(
        formatShowMissing({
          id,
          fetched: fetchedCount,
          limit: args.limit,
          total: queueTotal,
        }),
      );
    }
    console.log(
      `\n[triage] show-only · 印出 ${sel.found.length} 筆全文 · 未開任何 issue、未回寫任何 status`,
    );
    return { show: sel.found.length, missing: sel.missing.length };
  }

  // --exclude：當班指名不轉錄的筆先拿掉（status 不動),讓保管那半（留言 sync + 兩道對賬）
  // 不必為了攔一筆而整條停擺。排除永遠印出來,打錯的 id 也印。
  const part = partitionExcluded(rows, args.exclude);
  for (const r of part.excluded) {
    console.log(
      `  EXCLUDE id=${r.id} · --exclude 指名跳過（status 維持 new,留人類決定收尾）`,
    );
  }
  for (const id of part.unmatched) {
    console.log(
      `  ⚠️ --exclude id=${id} 在這批 status=new 裡找不到（沒有攔到任何東西,確認 id 是否打錯）`,
    );
  }
  rows = part.kept;

  // 消歧三行：這一輪實際上沒有任何一筆讀者的話進得到 issue 時就印（取數為空,或整批
  // 被攔掉）。觸發條件 v1.16 從「取數為空」放寬 —— 洪水把 fetched 撐成大數字時,舊條件
  // 會讓這三行在最該問「讀者還送不送得進來」的那天集體沉默。
  if (
    shouldPrintIntakeDisambiguation({
      fetched: fetchedCount,
      kept: rows.length,
      seed: Boolean(args.seed),
    })
  ) {
    console.log(formatIntakeAge(await fetchLatestFeedback()));
    // 「這個距今算久嗎」是當班下一個會問的問題 —— 給它入口,不要靠當班自覺去手寫一段
    // 查詢（前四個 cycle 都是手寫的,其中兩次答錯且方向固定偏小）。
    // --intake-stats 自己會印,不在這裡印第二遍。
    if (!args.intakeStats)
      console.log(formatIntakeIntervals(await fetchAllFeedbackDates()));
    // 上面兩行講的都是讀取端。「讀者送不送得進來」是另一半,而它在這條線上一度從來
    // 沒有入口（兩次都靠人手抓線上 bundle）。--intake-health 自己會印,不印第二遍。
    if (!args.intakeHealth)
      console.log(formatIntakeHealth(await probeIntakeHealth()));
  }

  const existing = args.commit ? listOpenIssues() : [];
  const results = triageBatch(rows, existing, {
    knownSlugs: loadKnownSlugs(),
  });

  const summary = { file: 0, reject: 0, skip: 0, hold: 0 };
  for (const r of results) {
    summary[r.decision]++;
    const tag = r.decision.toUpperCase().padEnd(6);
    if (r.decision === 'hold') {
      console.log(`  ${tag} id=${r.row.id} · ${r.reason}`);
      continue; // status 不回寫(維持 new);cluster report 統一在迴圈後寫
    }
    if (r.decision === 'file') {
      console.log(`  ${tag} [${r.issue.type}] ${r.issue.title}`);
      // id 印在 FILE 行上:報表原本只有 type + 文章標題,而標題會隨文章語言換一副面孔,
      // 當班無法一眼認出「這筆昨天看過」。認得一筆靠的該是它的 id,不是它今天穿什麼。
      console.log(
        `         id=${r.row.id} · labels: ${r.issue.labels.join(', ')}`,
      );
      if (args.commit) {
        const created = createIssue(r.issue);
        await writeBackStatus(r.row.id, 'filed', created, r.note);
        const arch = writeArchive(
          {
            ...r.row,
            status: 'filed',
            issue_url: created.url,
            issue_number: created.number,
          },
          r.note,
        );
        console.log(`         → ${created.url}${arch ? ` · 📁 ${arch}` : ''}`);
      } else {
        console.log(`         (dry-run; --commit to file)`);
      }
    } else {
      console.log(`  ${tag} id=${r.row.id} · ${r.reason}`);
      if (args.commit && r.decision === 'reject') {
        await writeBackStatus(r.row.id, 'rejected', null, r.note);
      }
      // skip(dup) 不改 status:留著下次再判（避免漏接真不同的回報）
    }
  }

  // batch-cluster：每個 held slug 產 1 份 consolidated report 給維護者決策。
  const clusters = new Map();
  for (const r of results) {
    if (r.decision !== 'hold') continue;
    if (!clusters.has(r.cluster)) clusters.set(r.cluster, []);
    clusters.get(r.cluster).push(r);
  }
  for (const [slug, held] of clusters) {
    const rel = writeClusterReport(slug, held, mode);
    console.log(
      `  HOLD→  cluster「${slug}」 ${held.length} 筆 → ${rel}${mode === 'COMMIT' ? '' : ' (dry-run)'}`,
    );
  }

  // sync 既有 filed 紀錄的 issue 新留言（維護者回覆）進 git archive。
  // dry-run 不跑真實 scan，故印 skipped 而非 0——避免「沒掃」被讀成「掃過沒事」。
  const arch = args.commit ? syncArchiveComments() : null;

  // HG12 對賬：filed 筆數 vs git 紀錄份數。缺席不留痕跡,所以要拿另一邊的帳來比,
  // 不能只印「掃到幾份」（那是 proxy signal,per REFLEXES #82）。
  let reconLine = 'archive-reconcile=skipped (dry-run)';
  if (arch) {
    const filedIds = args.seed ? null : await fetchFiledIds();
    if (!filedIds) {
      reconLine = 'archive-reconcile=unavailable (Supabase 讀不到,未對賬)';
    } else {
      const rec = reconcileArchive(filedIds, arch.ids);
      reconLine =
        rec.missing.length === 0
          ? `archive-reconcile=${rec.archived}/${rec.filed} ✅`
          : `⚠️ archive-reconcile=${rec.archived}/${rec.filed} · filed 但無 git 紀錄 ${rec.missing.length} 筆（HG12 破口）: ${rec.missing.slice(0, 5).join(', ')}${rec.missing.length > 5 ? ' …' : ''}`;
    }
  }

  // HG12c 留言層對賬：§溝通紀錄 收的則數 vs GitHub 線上則數。
  // archive-comments-synced=0 自己分不出「沒有新留言」跟「一則都抓不到」,要拿線上的帳來比。
  let commentLine = 'comment-reconcile=skipped (dry-run)';
  if (arch) {
    const cr = reconcileComments(arch.commentEntries);
    // 同一個 issue 可能對到多份紀錄（consolidated 那批）,列號碼時去重才讀得懂。
    const issues = (rows) => {
      const uniq = [...new Set(rows.map((r) => `#${r.issue}`))];
      return uniq.slice(0, 5).join(', ') + (uniq.length > 5 ? ' …' : '');
    };
    const parts = [`comment-reconcile=${cr.aligned}/${cr.checked}`];
    if (cr.missing.length)
      parts.push(
        `⚠️ 漏收 ${cr.missing.length} 份紀錄（HG12c 破口）: ${issues(cr.missing)}`,
      );
    if (cr.unknown.length)
      parts.push(
        `⚠️ 抓不到留言 ${cr.unknown.length} 份紀錄（未對賬,不等於對得起來）: ${issues(cr.unknown)}`,
      );
    if (cr.deleted.length)
      parts.push(
        `上游已刪留言 ${cr.deleted.length} 份紀錄,git 留著: ${issues(cr.deleted)}`,
      );
    const clean = !cr.missing.length && !cr.unknown.length;
    commentLine = parts.join(' · ') + (clean ? ' ✅' : '');
  }

  console.log(
    `\n[triage] done · file=${summary.file} reject=${summary.reject} skip=${summary.skip} hold=${summary.hold}` +
      (part.excluded.length ? ` exclude=${part.excluded.length}` : '') +
      ' · ' +
      (arch
        ? `archive-scanned=${arch.scanned} archive-comments-synced=${arch.synced}`
        : `archive-scan=skipped (dry-run)`),
  );
  console.log(`[triage] ${reconLine}`);
  console.log(`[triage] ${commentLine}`);
  // HG14：窗口外還有人時,結論的位置要說「沒看完」（seed 模式沒有窗口,不印）。
  const unfinishedLine = args.seed
    ? null
    : formatWindowUnfinished({
        fetched: fetchedCount,
        limit: args.limit,
        total: queueTotal,
        limitExplicit: args.limitExplicit,
      });
  if (unfinishedLine) console.log(unfinishedLine);
  return summary;
}

// 只有被當指令跑才執行 main；被 test 或其他 script import 時只拿純函式
// （parseArgs / partitionExcluded），不會順手打 Supabase。
const invokedDirectly =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  main().catch((e) => {
    console.error('[triage] FATAL:', e.message);
    process.exit(1);
  });
}
