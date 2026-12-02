#!/usr/bin/env node
/**
 * extract-build-perf.mjs — 從 GitHub Actions API 抓 build 效能 trend
 *
 * 為什麼：2026-04-21 → 2026-05-03 這 12 天，per-page render time 從 98ms 漲到
 * 167ms（+70%），沒人發現直到哲宇問「為什麼變慢」。原因：build 效能不在
 * dashboard freshness check 範圍。本腳本把 GitHub Actions deploy 的 build
 * 時間數據抓出來、解析平均 ms/page、寫進 dashboard-build-perf.json。
 *
 * REFLEXES #15 第 N+6 次儀器化：「反覆浮現要儀器化」應用到 build 效能 silent regression。
 *
 * 不阻擋 build：API call 失敗 / token 缺 → soft skip（避免 SSOT freshness
 * verify 因 GH API 暫斷而 fail）。
 *
 * Usage:
 *   node scripts/core/extract-build-perf.mjs                  # default 30 runs
 *   node scripts/core/extract-build-perf.mjs --runs 60        # last 60 deploys
 *   GH_TOKEN=xxx node scripts/core/extract-build-perf.mjs     # auth (5000/hr vs 60/hr)
 *
 * Output: public/api/dashboard-build-perf.json
 */

import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO = join(__dirname, '../..');
const OUT_PATH = join(REPO, 'public/api/dashboard-build-perf.json');

const args = process.argv.slice(2);
const runsIdx = args.indexOf('--runs');
const N_RUNS = runsIdx >= 0 ? parseInt(args[runsIdx + 1], 10) : 30;

// ── Helpers ─────────────────────────────────────────────────────────────────
function ghApi(path) {
  // gh CLI 比 fetch + token 簡單，已經 auth 過。
  // 如果沒 gh，fall back to anonymous fetch（60/hr rate limit）。
  try {
    const out = execSync(`gh api "${path}" 2>/dev/null`, {
      encoding: 'utf-8',
      maxBuffer: 50 * 1024 * 1024,
    });
    return JSON.parse(out);
  } catch (e) {
    return null;
  }
}

function parseDuration(seconds) {
  return Math.round(seconds);
}

// ── Step 1: list recent deploy.yml runs ─────────────────────────────────────
// 2026-09-30 data-refresh-am：帶 status=completed 的查詢偶爾回一頁幾週前的舊 run
// （08-21／09-02／09-18／09-19／09-30 五次，最新一筆停在 08-01～09-08），檔案照寫
// status:ok、mtime 是今天，Step 11 看不出來。最新成功 run 比這個門檻舊就換查詢重抓，
// 仍舊就標 stale-source 讓下游讀得到。deploy 平常一天十幾次，兩天沒有成功才算異常。
const MAX_NEWEST_AGE_DAYS = 2;

function newestAgeDays(runs) {
  const newest = runs[0]?.created_at;
  return newest ? (Date.now() - Date.parse(newest)) / 86400_000 : Infinity;
}

function listSuccessRuns(query) {
  const resp = ghApi(
    `/repos/frank890417/taiwan-md/actions/workflows/deploy.yml/runs?${query}`,
  );
  if (!resp || !resp.workflow_runs) return null;
  return resp.workflow_runs
    .filter((r) => r.conclusion === 'success')
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, N_RUNS);
}

function fetchRuns() {
  // workflow file path: .github/workflows/deploy.yml
  // gh api: /repos/:owner/:repo/actions/workflows/deploy.yml/runs
  // 2026-10-09：用 status=success 直接要成功 run。原本 status=completed 再濾 success，
  // babel 密集推送時 deploy 一直被下一次推送取消（10-08 最近 30 個 completed 裡 24 個
  // cancelled），30 個名額只剩 6 個成功 run、涵蓋 0.8 天，7d avg 實際是不到一天的平均。
  let runs = listSuccessRuns(`per_page=${N_RUNS}&status=success`);
  if (runs && newestAgeDays(runs) > MAX_NEWEST_AGE_DAYS) {
    console.error(
      `⚠️  status=completed 查詢的最新成功 run 是 ${runs[0]?.created_at ?? '無'}，換不帶 status 的查詢重抓`,
    );
    runs = listSuccessRuns(`per_page=${Math.min(N_RUNS * 2, 100)}`);
  }
  if (!runs) {
    console.error('⚠️  無法抓 GitHub Actions runs（gh CLI 失敗或無 auth）');
    return [];
  }
  return runs;
}

// ── Step 2: per run: fetch build job timing log ─────────────────────────────
// 每個 run 有 build、validate、font-gate 三個 job（2026-12-02 拿掉 GitHub Pages 的
// deploy job 之後）。Cloudflare 部署在 build job 裡。我們只看 build。
// 從 jobs API 拿到 build job 的 started_at / completed_at + step 細項。
function fetchJobs(runId) {
  const resp = ghApi(`/repos/frank890417/taiwan-md/actions/runs/${runId}/jobs`);
  if (!resp || !resp.jobs) return null;
  return resp.jobs.find((j) => j.name === 'build') ?? null;
}

// ── Step 3: parse build job → { build_seconds, ms_per_page, page_count } ─────
// page_count 從 build step log 解析（"Pages built: NNNN"）。
// 沒辦法每次都拿到（log 可能被 GitHub 清掉），用 build_seconds 當 fallback。
function jobToMetrics(job) {
  if (!job || !job.started_at || !job.completed_at) return null;
  const startMs = Date.parse(job.started_at);
  const endMs = Date.parse(job.completed_at);
  const totalSeconds = parseDuration((endMs - startMs) / 1000);

  // 只算 "Build" step，比較 fair（其他 step e.g. checkout / OG generate 跟
  // per-page 無關）。
  let buildStepSeconds = null;
  if (job.steps) {
    const buildStep = job.steps.find(
      (s) => s.name === 'Build' || s.name === 'build',
    );
    if (buildStep && buildStep.started_at && buildStep.completed_at) {
      buildStepSeconds = parseDuration(
        (Date.parse(buildStep.completed_at) -
          Date.parse(buildStep.started_at)) /
          1000,
      );
    }
  }

  return {
    run_id: job.run_id,
    started_at: job.started_at,
    total_job_seconds: totalSeconds,
    build_step_seconds: buildStepSeconds,
    conclusion: job.conclusion,
    html_url: job.html_url,
  };
}

// ── Step 4: estimate page count from current build (fallback) ────────────────
// 真正的 page count 在 build log 裡（log 可能 expire）。當無法從 log 拿，用
// 「last successful run sitemap.xml URL count」當近似。
function estimatePageCountFromSitemap() {
  const sitemapPath = join(REPO, 'dist/sitemap-index.xml');
  if (!existsSync(sitemapPath)) return null;
  // sitemap-index 指向多個 sitemap-*.xml，每個有 URL count。簡化：用主 sitemap-0.xml
  try {
    const sitemapMain = join(REPO, 'dist/sitemap-0.xml');
    if (!existsSync(sitemapMain)) return null;
    // grep -c 數的是「行數」— sitemap 是單行 XML，永遠回 1 → ms_per_page
    // 曾長期顯示 1099000 假數據（2026-06-10 audit 熱點 #6）。改數 match 次數。
    const out = execSync(`grep -o '<url>' "${sitemapMain}" | wc -l`, {
      encoding: 'utf-8',
    });
    return parseInt(out.trim(), 10);
  } catch {
    return null;
  }
}

// ── Main ────────────────────────────────────────────────────────────────────
function main() {
  // 2026-06-10 audit #6: CI 上 skip — 31 次 serial gh api ≈ 8s 純網路在 build
  // 關鍵路徑，且 CI 不需要重抓（JSON git tracked，本機 refresh routine 每日刷新）。
  // 需要在 CI 強制跑時設 FORCE_BUILD_PERF=1。
  if (process.env.GITHUB_ACTIONS === 'true' && !process.env.FORCE_BUILD_PERF) {
    console.log(
      '⏭️  CI 環境 skip build-perf scrape（用 repo 內已 tracked 的數據）',
    );
    return 0;
  }
  console.log(`📊 build-perf scrape (last ${N_RUNS} deploy runs)...`);

  const runs = fetchRuns();
  if (runs.length === 0) {
    // Soft fail: write last-known + skip flag, don't break prebuild.
    writeFileSync(
      OUT_PATH,
      JSON.stringify(
        {
          generated_at: new Date().toISOString(),
          status: 'unavailable',
          reason:
            'GitHub Actions API 無 auth 或暫不可用；gh CLI 是否 installed？',
          runs: [],
        },
        null,
        2,
      ),
    );
    console.log('⚠️  GH API 不可用 — soft skip，寫 status:unavailable');
    return 0;
  }

  console.log(`   ✓ ${runs.length} runs fetched`);

  const metrics = [];
  for (const run of runs) {
    const job = fetchJobs(run.id);
    const m = jobToMetrics(job);
    if (m) metrics.push(m);
  }

  console.log(`   ✓ ${metrics.length}/${runs.length} build jobs parsed`);

  // Aggregate
  const buildSecs = metrics
    .map((m) => m.build_step_seconds ?? m.total_job_seconds)
    .filter((s) => s != null);
  // 2026-06-10 audit #6: 原本 slice(0,7/30) 是「最近 7/30 個 run」（每天 ~15 run
  // → 所謂 30d avg 其實 < 1 天）。改成真的用 started_at 時間窗過濾；
  // coverage_days 揭露抓到的 runs 實際涵蓋幾天（N_RUNS 上限內 best-effort）。
  const now = Date.now();
  const secsWithin = (days) =>
    metrics
      .filter(
        (m) =>
          m.started_at && now - Date.parse(m.started_at) <= days * 86400_000,
      )
      .map((m) => m.build_step_seconds ?? m.total_job_seconds)
      .filter((s) => s != null);
  const last7 = secsWithin(7);
  const last30 = secsWithin(30);
  const oldest = metrics[metrics.length - 1]?.started_at;
  const coverageDays = oldest
    ? Math.round(((now - Date.parse(oldest)) / 86400_000) * 10) / 10
    : null;

  const avg = (arr) =>
    arr.length === 0
      ? null
      : Math.round(arr.reduce((s, x) => s + x, 0) / arr.length);

  // Page count estimate (current build only)
  const currentPageCount = estimatePageCountFromSitemap();

  // Per-page estimate: 用最新 build 的 build_step_seconds / page_count
  // (page_count 跨 runs 是動態的，最簡化估法)
  // 標籤跟判斷共用同一個數字——2026-06-13 收緊 200→50 後印出的字樣一直留在 200
  const MS_PER_PAGE_THRESHOLD = 50;
  let msPerPage = null;
  if (currentPageCount && metrics[0]?.build_step_seconds) {
    msPerPage = Math.round(
      (metrics[0].build_step_seconds * 1000) / currentPageCount,
    );
  }

  const sourceStale = newestAgeDays(runs) > MAX_NEWEST_AGE_DAYS;
  const output = {
    generated_at: new Date().toISOString(),
    status: sourceStale ? 'stale-source' : 'ok',
    ...(sourceStale && {
      reason: `最新成功 deploy run 是 ${runs[0]?.created_at}，超過 ${MAX_NEWEST_AGE_DAYS} 天；GitHub API 可能回了舊頁`,
    }),
    summary: {
      latest_build_seconds: buildSecs[0] ?? null,
      avg_build_seconds_7d: avg(last7),
      avg_build_seconds_30d: avg(last30),
      current_page_count: currentPageCount,
      // 抓到的 runs 實際涵蓋天數（< 7 表示 7d/30d avg 其實只蓋到這麼多天）
      coverage_days: coverageDays,
      ms_per_page_latest: msPerPage,
      // Threshold: per-page > 50ms = ⚠️ flag for dashboard alert。
      // 2026-06-13 收緊 200→50：article refactor（git 子程序 ×4,697→6）後
      // 新 baseline 是 Build step 125s / 8,437 頁 ≈ 15ms/頁；50ms = 3.3×
      // headroom，能在「per-render scope 放昂貴操作」這類 bug 重生時第一個
      // build 就翻黃旗（舊閾值 200 要劣化 13× 才會叫）。
      flag_slow: msPerPage != null && msPerPage > MS_PER_PAGE_THRESHOLD,
    },
    trend: metrics.map((m) => ({
      run_id: m.run_id,
      started_at: m.started_at,
      build_seconds: m.build_step_seconds ?? m.total_job_seconds,
      url: m.html_url,
    })),
  };

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(output, null, 2));

  console.log(`   ✓ ${OUT_PATH}`);
  console.log(`   → latest build: ${output.summary.latest_build_seconds}s`);
  console.log(
    `   → 7d avg:       ${output.summary.avg_build_seconds_7d ?? 'n/a '}s (coverage ${coverageDays ?? '?'}d)`,
  );
  console.log(
    `   → 30d avg:      ${output.summary.avg_build_seconds_30d ?? 'n/a '}s`,
  );
  console.log(
    `   → ms/page:      ${output.summary.ms_per_page_latest ?? 'n/a'} ${output.summary.flag_slow ? `⚠️  > ${MS_PER_PAGE_THRESHOLD}ms threshold` : ''}`,
  );
  if (sourceStale) {
    console.log(`⚠️  status=stale-source — ${output.reason}`);
    return 1;
  }

  return 0;
}

process.exit(main());
