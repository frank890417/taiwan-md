#!/usr/bin/env python3
"""
fetch-analytics-history.py — 抓 GA4 + Search Console 過去 365 天「逐日」序列

用法:
    python3 scripts/tools/fetch-analytics-history.py [--days 365]

為什麼：dashboard-analytics.json 只有 28 天 GA 總量與 7 天 / 24h SC 總量，
沒有逐日歷史。簡報要畫一整年的折線／面積圖，從這份靜態 JSON 讀。

憑證／屬性：跟 fetch-ga4.py / fetch-search-console.py 共用
    ~/.config/taiwan-md/credentials/.env（GA4_PROPERTY_ID、SC_SITE_URL）
    ~/.config/taiwan-md/credentials/google-service-account.json
不會把屬性 ID、金鑰內容寫進輸出。

輸出: public/api/dashboard-analytics-history.json（原子寫入）

行為:
    - 單一來源失敗 → 保留舊檔該來源區段，sourceFreshness 標 status=error
    - 兩個來源都失敗 → exit 1
    - activeUsers 區間總量另跑一次「無日期維度」報告（去重），不是逐日加總
    - 2026-12-13 起 GA 另附「扣掉疑似自動化」：每日與總量多兩個欄位
      （screenPageViewsExcludingSuspectedAutomation / activeUsersExcludingSuspectedAutomation），
      原本的 screenPageViews / activeUsers 不動。定義見 scripts/tools/lib/suspected_automation.py，
      也寫進輸出的 ga.suspectedAutomationDefinition。這兩份報告失敗只少這兩個欄位。
      2026-12-31 起定義是 ga4-fingerprint-v2+client-signals（指紋 A 或 B，或 client_signals 帶旗標），
      整年逐日都用同一把尺重算；12-13 以前沒有 client_signals，那幾天只靠指紋。
"""
import json
import os
import sys
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

CONFIG_DIR = Path.home() / ".config" / "taiwan-md"
CREDENTIALS_DIR = CONFIG_DIR / "credentials"
VENV_DIR = CONFIG_DIR / "venv"
ENV_FILE = CREDENTIALS_DIR / ".env"
SERVICE_ACCOUNT_FILE = CREDENTIALS_DIR / "google-service-account.json"
OUT_FILE = Path(__file__).resolve().parents[2] / "public" / "api" / "dashboard-analytics-history.json"

sys.path.insert(0, str(Path(__file__).resolve().parent / "lib"))
from suspected_automation import definition as automation_definition, excluding_filter  # noqa: E402


def load_env():
    env = dict(os.environ)
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text().splitlines():
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" in line:
                k, _, v = line.partition("=")
                env[k.strip()] = v.strip().strip("'\"")
    return env


def reexec_in_venv():
    """Re-exec into ~/.config/taiwan-md/venv if available. See fetch-ga4.py."""
    venv_python = VENV_DIR / "bin" / "python3"
    if not venv_python.exists():
        return
    in_venv = sys.prefix != sys.base_prefix
    if in_venv and Path(sys.prefix).resolve() == VENV_DIR.resolve():
        return
    os.execv(str(venv_python), [str(venv_python), *sys.argv])


def cred_file(env):
    p = env.get("GOOGLE_APPLICATION_CREDENTIALS", "").strip()
    path = Path(p).expanduser() if p else SERVICE_ACCOUNT_FILE
    if not path.exists():
        raise RuntimeError("service account key not found")
    if path.resolve().is_relative_to(Path.cwd().resolve()):
        raise RuntimeError("SECURITY: service account key is inside the repo")
    return path


def fmt_ga_date(s):
    return f"{s[0:4]}-{s[4:6]}-{s[6:8]}"


def fetch_ga(env, start, end):
    from google.analytics.data_v1beta import BetaAnalyticsDataClient
    from google.analytics.data_v1beta.types import DateRange, Dimension, Metric, RunReportRequest
    from google.oauth2 import service_account

    prop = env.get("GA4_PROPERTY_ID", "").strip()
    if not prop:
        raise RuntimeError("GA4_PROPERTY_ID not set")
    creds = service_account.Credentials.from_service_account_file(str(cred_file(env)))
    client = BetaAnalyticsDataClient(credentials=creds)
    dr = DateRange(start_date=start, end_date=end)
    metrics = [Metric(name="activeUsers"), Metric(name="screenPageViews")]

    daily_resp = client.run_report(RunReportRequest(
        property=f"properties/{prop}", date_ranges=[dr],
        dimensions=[Dimension(name="date")], metrics=metrics, limit=1000,
    ))
    daily = sorted(
        ({
            "date": fmt_ga_date(r.dimension_values[0].value),
            "activeUsers": int(float(r.metric_values[0].value)),
            "screenPageViews": int(float(r.metric_values[1].value)),
        } for r in daily_resp.rows),
        key=lambda d: d["date"],
    )
    tot_resp = client.run_report(RunReportRequest(
        property=f"properties/{prop}", date_ranges=[dr], metrics=metrics,
    ))
    tr = tot_resp.rows[0].metric_values if tot_resp.rows else None
    totals = {
        "activeUsers": int(float(tr[0].value)) if tr else 0,
        "screenPageViews": int(float(tr[1].value)) if tr else 0,
    }
    section = {"startDate": start, "endDate": end, "totals": totals, "daily": daily}
    try:
        excl = excluding_filter()
        excl_daily = client.run_report(RunReportRequest(
            property=f"properties/{prop}", date_ranges=[dr],
            dimensions=[Dimension(name="date")], metrics=metrics, limit=1000,
            dimension_filter=excl,
        ))
        excl_tot = client.run_report(RunReportRequest(
            property=f"properties/{prop}", date_ranges=[dr], metrics=metrics,
            dimension_filter=excl,
        ))
    except Exception as e:  # noqa: BLE001 — the split is extra; raw history still ships
        print(f"⚠️  ga suspected-automation split failed: {type(e).__name__}: {str(e)[:120]}",
              file=sys.stderr)
        return section
    add_excluding_suspected_automation(
        section,
        {fmt_ga_date(r.dimension_values[0].value): (
            int(float(r.metric_values[0].value)), int(float(r.metric_values[1].value)))
         for r in excl_daily.rows},
        (int(float(excl_tot.rows[0].metric_values[0].value)),
         int(float(excl_tot.rows[0].metric_values[1].value))) if excl_tot.rows else (0, 0),
    )
    return section


def add_excluding_suspected_automation(section, by_date, totals):
    """Put the 'excluding suspected automation' numbers next to the raw ones.

    by_date: {YYYY-MM-DD: (activeUsers, screenPageViews)}; totals: (activeUsers, screenPageViews).
    A day with no rows left after the exclusion is 0, not missing.
    """
    for day in section["daily"]:
        users, views = by_date.get(day["date"], (0, 0))
        day["activeUsersExcludingSuspectedAutomation"] = users
        day["screenPageViewsExcludingSuspectedAutomation"] = views
    section["totals"]["activeUsersExcludingSuspectedAutomation"] = totals[0]
    section["totals"]["screenPageViewsExcludingSuspectedAutomation"] = totals[1]
    section["suspectedAutomationDefinition"] = automation_definition()
    return section


def fetch_sc(env, start, end):
    from googleapiclient.discovery import build
    from google.oauth2 import service_account

    site = env.get("SC_SITE_URL", "").strip()
    if not site:
        raise RuntimeError("SC_SITE_URL not set")
    creds = service_account.Credentials.from_service_account_file(
        str(cred_file(env)), scopes=["https://www.googleapis.com/auth/webmasters.readonly"])
    svc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)

    def q(dims, row_limit):
        body = {"startDate": start, "endDate": end, "dimensions": dims,
                "rowLimit": row_limit, "dataState": "all"}
        return svc.searchanalytics().query(siteUrl=site, body=body).execute().get("rows", [])

    rows = q(["date"], 1000)
    daily = sorted(
        ({
            "date": r["keys"][0],
            "clicks": int(r.get("clicks", 0)),
            "impressions": int(r.get("impressions", 0)),
            "ctr": round(r.get("ctr", 0) * 100, 2),  # 與 dashboard-analytics.json 一致：百分比
            "position": round(r.get("position", 0), 2),
        } for r in rows),
        key=lambda d: d["date"],
    )
    tr = q([], 1)
    totals = {
        "clicks": int(tr[0].get("clicks", 0)) if tr else 0,
        "impressions": int(tr[0].get("impressions", 0)) if tr else 0,
    }
    # SC 落後 2–3 天，endDate 取實際最後一天
    real_end = daily[-1]["date"] if daily else end
    real_start = daily[0]["date"] if daily else start
    return {"startDate": real_start, "endDate": real_end, "totals": totals, "daily": daily}


def main():
    import argparse
    ap = argparse.ArgumentParser(description="Fetch 365-day daily GA4 + SC history")
    ap.add_argument("--days", type=int, default=365)
    args = ap.parse_args()

    reexec_in_venv()
    env = load_env()
    now = datetime.now(timezone.utc)
    end = (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")
    start = (datetime.now() - timedelta(days=args.days)).strftime("%Y-%m-%d")

    prev = {}
    if OUT_FILE.exists():
        try:
            prev = json.loads(OUT_FILE.read_text())
        except Exception:
            prev = {}

    out = {"generatedAt": now.strftime("%Y-%m-%dT%H:%M:%SZ")}
    fresh = {}
    ok = 0
    for key, fn in (("ga", fetch_ga), ("searchConsole", fetch_sc)):
        fetched_at = now.strftime("%Y-%m-%dT%H:%M:%SZ")
        try:
            section = fn(env, start, end)
            out[key] = section
            fresh[key] = {"fetchedAt": fetched_at, "dataThrough": section["endDate"],
                          "status": "fresh", "error": None}
            ok += 1
        except Exception as e:  # noqa: BLE001
            msg = f"{type(e).__name__}: {str(e)[:120]}"
            print(f"⚠️  {key} failed: {msg}", file=sys.stderr)
            old = prev.get(key)
            if old:
                out[key] = old
            old_fresh = (prev.get("sourceFreshness") or {}).get(key) or {}
            fresh[key] = {"fetchedAt": old_fresh.get("fetchedAt", fetched_at),
                          "dataThrough": old_fresh.get("dataThrough") or (old or {}).get("endDate"),
                          "status": "error", "error": msg}
    out["sourceFreshness"] = fresh

    if ok == 0:
        print("❌ both GA4 and Search Console failed; file untouched", file=sys.stderr)
        sys.exit(1)

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=str(OUT_FILE.parent), suffix=".tmp")
    with os.fdopen(fd, "w") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    os.chmod(tmp, 0o644)
    os.replace(tmp, OUT_FILE)
    print(f"✅ {OUT_FILE.name}: GA {len(out.get('ga', {}).get('daily', []))}d / "
          f"SC {len(out.get('searchConsole', {}).get('daily', []))}d")


if __name__ == "__main__":
    main()
