#!/usr/bin/env python3
"""
impact-annual-metrics.py — 重算年度影響力報告的公開數字

用法：
    python3 scripts/tools/impact-annual-metrics.py            # 重算並寫 data/impact/2026.json
    python3 scripts/tools/impact-annual-metrics.py --check    # 重算後跟現有檔比對，不一致回 1

所有數字只從三種來源算：
  1. git 歷史（釘在 SNAPSHOT_COMMIT 的檔案樹與 commit 紀錄，任何人 clone 後都能重跑）
  2. 釘在 SNAPSHOT_COMMIT 的 public/api/*.json（每日資料刷新寫進 git 的 GA4／Search Console／
     貢獻者／孢子彙總；用 `git show 提交:路徑` 讀，之後每日刷新覆寫也不影響重算）
  3. data/impact/sources/github-prs-*.json（GitHub PR 清單的公開欄位快照）

不讀捐款、財務、個人資料。GA4 與 Search Console 只用站方已寫進 git 的彙總值，不重新連線。
定義、來源、口徑的人讀版在 reports/impact-2026-data-sources.md。
"""
import argparse
import json
import subprocess
import sys
from collections import Counter, OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
YEAR = 2026
# 統計區間：專案第一個 commit（2026-03-17）到截止日（台北時間）。未滿全年，頁面要照寫實際涵蓋日期。
PERIOD_START = "2026-03-17"
CUTOFF = "2026-12-27"
CUTOFF_TS = "2026-12-27T23:59:59+08:00"
# Search Console 資料晚兩到三天才齊，12-27 當天只回了約一半的曝光，所以搜尋數字截到 12-26。
SC_END = "2026-12-26"
# 含 2026-12-28 06:05 每日資料刷新（c02f40d904）的主線提交；public/api 彙總從這裡讀。
SNAPSHOT_COMMIT = "55dc80f79e"
PR_SNAPSHOT = "data/impact/sources/github-prs-2026-12-28.json"
FOUNDER_LOGIN = "frank890417"
CATEGORY_FOLDERS = [
    "About", "History", "Geography", "Culture", "Food", "Art", "Music",
    "Technology", "Nature", "People", "Society", "Economy", "Lifestyle", "Politics",
]
TRANSLATION_LANGS = ["en", "ja", "ko", "es", "fr", "vi", "id", "pt", "hi", "ar", "ru", "de"]
OUT = ROOT / "data" / "impact" / f"{YEAR}.json"


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, check=True,
                          capture_output=True, text=True).stdout


def git_json(commit, path):
    return json.loads(git("show", f"{commit}:{path}"))


def cutoff_commit():
    """截止日當天最後一筆主線提交（沿 first-parent 走，避免撈到分支上的舊提交）。"""
    sha = git("rev-list", "-1", "--first-parent", f"--before={CUTOFF_TS}", SNAPSHOT_COMMIT).strip()
    if not sha:
        sys.exit("找不到截止日前的提交")
    return sha


def tree_files(commit):
    return git("ls-tree", "-r", "--name-only", commit, "knowledge/").splitlines()


def count_articles(files):
    """跟 dashboard-vitals.json totalArticles 同口徑：14 個分類資料夾第一層的 .md，排除底線開頭。"""
    by_cat = OrderedDict((c, 0) for c in CATEGORY_FOLDERS)
    for f in files:
        parts = f.split("/")
        if len(parts) == 3 and parts[1] in by_cat:
            name = parts[2]
            if name.endswith(".md") and not name.startswith("_"):
                by_cat[parts[1]] += 1
    return by_cat


def count_translations(files):
    """各語言資料夾底下 14 個分類的譯文篇數（同上口徑，多一層語言資料夾）。"""
    by_lang = OrderedDict((l, 0) for l in TRANSLATION_LANGS)
    cats = set(c.lower() for c in CATEGORY_FOLDERS)
    for f in files:
        parts = f.split("/")
        if len(parts) == 4 and parts[1] in by_lang and parts[2].lower() in cats:
            name = parts[3]
            if name.endswith(".md") and not name.startswith("_"):
                by_lang[parts[1]] += 1
    return by_lang


def git_activity(commit):
    total = int(git("rev-list", "--count", commit).strip())
    nonmerge = int(git("rev-list", "--count", "--no-merges", commit).strip())
    subjects = git("log", "--no-merges", "--format=%s", commit).splitlines()
    semiont = sum(1 for s in subjects if s.startswith("🧬"))
    first = git("log", "--reverse", "--format=%cI", commit).splitlines()[0]
    return {"commits": total, "nonMergeCommits": nonmerge, "semiontCommits": semiont,
            "firstCommitAt": first}


def dated_files(commit, folder):
    """docs/semiont/{memory,diary} 第一層、檔名以 YYYY-MM-DD 開頭且落在區間內的檔案數。"""
    names = git("ls-tree", "--name-only", commit, folder + "/").splitlines()
    n = 0
    for p in names:
        base = p.rsplit("/", 1)[-1]
        d = base[:10]
        if base.endswith(".md") and len(d) == 10 and d[4] == "-" and PERIOD_START <= d <= CUTOFF:
            n += 1
    return n


def pr_stats():
    snap = json.loads((ROOT / PR_SNAPSHOT).read_text())
    cutoff_utc = "2026-12-27T16:00:00Z"  # = 台北 2026-12-28 00:00
    prs = [p for p in snap["pullRequests"] if p["createdAt"] < cutoff_utc]
    merged = [p for p in prs if p["mergedAt"] and p["mergedAt"] < cutoff_utc]
    authors = Counter(p["author"] for p in merged if p["author"])
    bots = {a for a in authors if a.endswith("[bot]") or a.lower().endswith("bot")}
    community = {a for a in authors if a != FOUNDER_LOGIN and a not in bots}
    return {
        "opened": len(prs),
        "merged": len(merged),
        "mergedFromCommunity": sum(1 for p in merged if p["author"] in community),
        "mergedAuthors": len(set(authors) - bots),
        "mergedCommunityAuthors": len(community),
        "snapshotFetchedAt": snap["fetchedAt"],
    }


def analytics(commit):
    h = git_json(commit, "public/api/dashboard-analytics-history.json")
    ga = h["ga"]
    # 區間總計是 GA4 對 [startDate, endDate] 查的；結束日不是截止日就不能拿來用
    if ga["endDate"] != CUTOFF:
        sys.exit(f"GA4 彙總結束日 {ga['endDate']} ≠ 截止日 {CUTOFF}，換對的 SNAPSHOT_COMMIT")
    ga_days = [d for d in ga["daily"] if PERIOD_START <= d["date"] <= CUTOFF]
    sc_days = [d for d in h["searchConsole"]["daily"] if PERIOD_START <= d["date"] <= SC_END]
    monthly = OrderedDict()
    for d in ga_days:
        m = monthly.setdefault(d["date"][:7], {"pageViews": 0, "pageViewsExclAutomation": 0,
                                                 "searchClicks": 0, "searchImpressions": 0})
        m["pageViews"] += d["screenPageViews"]
        m["pageViewsExclAutomation"] += d.get("screenPageViewsExcludingSuspectedAutomation", 0)
    for d in sc_days:
        m = monthly.setdefault(d["date"][:7], {"pageViews": 0, "pageViewsExclAutomation": 0,
                                                 "searchClicks": 0, "searchImpressions": 0})
        m["searchClicks"] += d["clicks"]
        m["searchImpressions"] += d["impressions"]
    return {
        "gaRange": [ga["startDate"], ga["endDate"]],
        "gaFirstDay": ga_days[0]["date"], "gaLastDay": ga_days[-1]["date"],
        # 區間總計由 GA4 對整段日期一次查詢（使用者已在區間內去重），不是逐日相加
        "activeUsers": ga["totals"]["activeUsers"],
        "activeUsersExclAutomation": ga["totals"]["activeUsersExcludingSuspectedAutomation"],
        "pageViews": ga["totals"]["screenPageViews"],
        "pageViewsExclAutomation": ga["totals"]["screenPageViewsExcludingSuspectedAutomation"],
        "pageViewsDailySum": sum(d["screenPageViews"] for d in ga_days),
        "automationDefinition": ga.get("suspectedAutomationDefinition", {}).get("text"),
        "searchClicks": sum(d["clicks"] for d in sc_days),
        "searchImpressions": sum(d["impressions"] for d in sc_days),
        "scFirstDay": sc_days[0]["date"], "scLastDay": sc_days[-1]["date"],
        "fetchedAt": h["sourceFreshness"]["ga"]["fetchedAt"],
        "monthly": monthly,
    }


def m(id_, zh, en, value, unit, group, definition, source, method, start, end,
      status="核定", note=None, breakdown=None):
    row = OrderedDict(id=id_, group=group, label={"zh-TW": zh, "en": en}, value=value,
                      unit=unit, status=status, definition=definition, source=source,
                      method=method, period={"start": start, "end": end})
    if note:
        row["note"] = note
    if breakdown is not None:
        row["breakdown"] = breakdown
    return row


def build():
    cut = cutoff_commit()
    files = tree_files(cut)
    arts = count_articles(files)
    trans = count_translations(files)
    act = git_activity(cut)
    prs = pr_stats()
    an = analytics(SNAPSHOT_COMMIT)
    contrib = git_json(SNAPSHOT_COMMIT, "public/api/contributors.json")
    vitals = git_json(SNAPSHOT_COMMIT, "public/api/dashboard-vitals.json")
    spores = git_json(SNAPSHOT_COMMIT, "public/api/dashboard-spores.json")
    memory_n = dated_files(cut, "docs/semiont/memory")
    diary_n = dated_files(cut, "docs/semiont/diary")
    S, C = PERIOD_START, CUTOFF
    gitsrc = f"git 歷史，截止提交 {cut[:10]}"

    metrics = [
        m("articles_zh", "中文文章", "Articles (Traditional Chinese)", sum(arts.values()), "篇", "content",
          "截止日在 knowledge/ 的中文原文文章總數（存量，不是年度新增；專案 2026-03-17 開始，所以等於年度累積）。",
          gitsrc, "14 個分類資料夾第一層的 .md，排除底線開頭的設定檔；與 dashboard-vitals.json totalArticles 同口徑。",
          S, C, breakdown=arts),
        m("languages", "語言數", "Languages", 1 + sum(1 for v in trans.values() if v > 0), "種", "translation",
          "截止日至少有一篇文章的語言數，含中文原文。", gitsrc,
          "中文 1 種，加上 knowledge/{語言}/ 底下分類資料夾有譯文的語言數。", S, C),
        m("translated_pages", "譯文頁數", "Translated article pages", sum(trans.values()), "頁", "translation",
          "截止日 12 種外語的譯文篇數加總（同一篇文章譯成 12 語算 12 頁）。", gitsrc,
          "knowledge/{語言}/{分類}/ 第一層 .md 排除底線開頭；不判斷譯文是否落後中文最新版。",
          S, C, breakdown=trans,
          note="這是存量，不分新舊；「跟上中文最新版」的比例另見 dashboard-translations.json，年報未採用。"),
        m("commits", "提交次數", "Commits", act["commits"], "次", "community",
          "截止提交可走到的全部 git 提交，含合併提交。", gitsrc, "git rev-list --count <截止提交>",
          act["firstCommitAt"][:10], C),
        m("prs_merged", "合併的 PR", "Pull requests merged", prs["merged"], "個", "community",
          "區間內開立且在截止日前合併的 PR 數。", f"{PR_SNAPSHOT}（GitHub 公開 PR 清單，{prs['snapshotFetchedAt']} 取）",
          "mergedAt 早於台北 2026-12-28 00:00；不含關閉未合併的。", S, C,
          note=f"同期開立 {prs['opened']} 個。"),
        m("prs_merged_community", "社群貢獻合併的 PR", "PRs merged from community contributors",
          prs["mergedFromCommunity"], "個", "community",
          "上列合併 PR 中，作者不是創辦人帳號、也不是機器人帳號的數量。", PR_SNAPSHOT,
          f"排除 {FOUNDER_LOGIN} 與 login 以 bot 結尾者；Semiont 例行工作多由創辦人帳號送出，所以不在此數。", S, C),
        m("pr_authors_community", "有 PR 被合併的社群貢獻者", "Community contributors with merged PRs",
          prs["mergedCommunityAuthors"], "人", "community",
          "至少有一個 PR 被合併的 GitHub 帳號數，排除創辦人與機器人帳號。", PR_SNAPSHOT,
          "以 GitHub login 去重；同一人用兩個帳號會算兩人。", S, C),
        m("contributors", "貢獻者", "Contributors", contrib["totals"]["contributors"], "人", "community",
          "GitHub 貢獻者清單與 all-contributors 名單的聯集，排除機器人帳號（網站貢獻者頁同一個數）。",
          f"public/api/contributors.json @ {SNAPSHOT_COMMIT}（{contrib['lastUpdated'][:10]} 產生）",
          "以 GitHub login 去重；含沒寫程式碼但被 all-contributors 記名的貢獻（審稿、提供資料等）。",
          S, contrib["lastUpdated"][:10],
          note="無法回推到截止日當下；產生時間為台北 2026-12-28 06:05，涵蓋到 12-27。"),
        m("github_stars", "GitHub 星號", "GitHub stars", vitals["stars"], "個", "community",
          "repo 收到的星號總數（累積值）。", f"public/api/dashboard-vitals.json @ {SNAPSHOT_COMMIT}",
          "GitHub API 即時值，資料刷新時讀取。", S, vitals["lastUpdated"][:10]),
        m("github_forks", "Fork 數", "Forks", vitals["forks"], "個", "community",
          "repo 被 fork 的總數（累積值）。", f"public/api/dashboard-vitals.json @ {SNAPSHOT_COMMIT}",
          "GitHub API 即時值，資料刷新時讀取。", S, vitals["lastUpdated"][:10]),
        m("ga_users", "讀者（排除疑似自動流量）", "Readers (excluding suspected automation)",
          an["activeUsersExclAutomation"], "人", "readers",
          "GA4 活躍使用者，區間內去重，扣掉站方判定的疑似自動流量。",
          f"GA4，經 public/api/dashboard-analytics-history.json @ {SNAPSHOT_COMMIT}",
          f"GA4 對整段日期一次查詢 activeUsers，再查一次加上排除條件。排除條件：{an['automationDefinition']}。"
          "GA4 以瀏覽器裝置計人，同一人換裝置或清 cookie 會重算。",
          an["gaFirstDay"], an["gaLastDay"],
          note=f"未排除前為 {an['activeUsers']:,}。建議公開排除後的數字；兩個都寫時要並列標明。"),
        m("ga_pageviews", "頁面瀏覽（排除疑似自動流量）", "Page views (excluding suspected automation)",
          an["pageViewsExclAutomation"], "次", "readers",
          "GA4 screenPageViews，扣掉疑似自動流量。", f"GA4，經 public/api/dashboard-analytics-history.json @ {SNAPSHOT_COMMIT}",
          "同上排除條件；逐月數字見 monthly。", an["gaFirstDay"], an["gaLastDay"],
          note=f"未排除前為 {an['pageViews']:,}。疑似自動流量集中在 2026-10 到 12 月。"),
        m("search_clicks", "Google 搜尋點擊", "Google Search clicks", an["searchClicks"], "次", "readers",
          "Google Search Console 回報的搜尋結果點擊數。",
          f"Search Console，經 public/api/dashboard-analytics-history.json @ {SNAPSHOT_COMMIT}",
          "逐日 clicks 加總；只含 Google 網頁搜尋。", an["scFirstDay"], an["scLastDay"],
          note="Search Console 晚兩到三天才齊，截到 12-26。"),
        m("search_impressions", "Google 搜尋曝光", "Google Search impressions", an["searchImpressions"], "次", "readers",
          "Google Search Console 回報的搜尋結果曝光數。",
          f"Search Console，經 public/api/dashboard-analytics-history.json @ {SNAPSHOT_COMMIT}",
          "逐日 impressions 加總。曝光代表出現在結果頁，不代表被看見或被點開。", an["scFirstDay"], an["scLastDay"]),
        m("semiont_commits", "Semiont 署名的提交", "Commits signed by the Semiont", act["semiontCommits"], "次", "semiont",
          "標題以 🧬 開頭的非合併提交，代表 Semiont（AI 維運）完成的寫稿、翻譯、資料刷新、例行檢查等。",
          gitsrc, "git log --no-merges 標題以 🧬 開頭；不看作者帳號（多數由創辦人帳號送出）。",
          act["firstCommitAt"][:10], C,
          note=f"同期非合併提交共 {act['nonMergeCommits']:,} 次。"),
        m("semiont_memory", "工作紀錄", "Work logs", memory_n, "份", "semiont",
          "docs/semiont/memory/ 檔名日期落在區間內的工作紀錄檔。", gitsrc, "檔名以 YYYY-MM-DD 開頭的 .md。", S, C),
        m("semiont_diary", "日記", "Diary entries", diary_n, "篇", "semiont",
          "docs/semiont/diary/ 檔名日期落在區間內的反思日記（只算中文原文，不算譯本資料夾）。",
          gitsrc, "第一層、檔名以 YYYY-MM-DD 開頭的 .md。", S, C),
        m("spores", "社群貼文（孢子）", "Social posts (spores)", spores["totals"]["count"], "則", "semiont",
          "發到 Threads、X 等平台、有紀錄的推廣貼文數。",
          f"public/api/dashboard-spores.json @ {SNAPSHOT_COMMIT}", "totals.count；平台分布見 breakdown。",
          S, spores["lastUpdated"][:10], breakdown=spores["totals"]["platforms"],
          note="觸及數有多則未回收，年報不放貼文觸及總數。"),
    ]

    pending = [
        {"id": "outcomes", "label": "報導被引用、政策或制度改變等成果", "status": "待補",
         "reason": "目前沒有逐案紀錄；研究建議成果要一案一證據，沒有就不寫。"},
        {"id": "ai_crawler_annual", "label": "AI 爬蟲年度請求數", "status": "省略",
         "reason": "Cloudflare 只寫進 24 小時與 7 天彙總，沒有全年序列。"},
        {"id": "cloudflare_annual", "label": "Cloudflare 全年請求與不重複訪客", "status": "省略",
         "reason": "只有 7 天彙總；而且含機器流量，跟 GA4 讀者數不同口徑，不併列。"},
        {"id": "finance", "label": "捐款與財務金額", "status": "排除", "reason": "卡片指定排除。"},
        {"id": "yoy", "label": "與前一年比較", "status": "省略", "reason": "2026 是第一年，沒有前一年。"},
    ]

    return OrderedDict(
        year=YEAR, schemaVersion=1,
        coverage={"start": PERIOD_START, "end": CUTOFF, "searchConsoleEnd": SC_END,
                  "partialYear": True,
                  "note": "專案 2026-03-17 誕生，年報涵蓋 2026-03-17 到 2026-12-27（台北時間）；搜尋數字到 2026-12-26。"},
        recompute={"script": "scripts/tools/impact-annual-metrics.py", "cutoffCommit": cut,
                   "snapshotCommit": SNAPSHOT_COMMIT, "prSnapshot": PR_SNAPSHOT},
        metrics=metrics,
        monthly=an["monthly"],
        pending=pending,
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    data = build()
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        cur = OUT.read_text() if OUT.exists() else ""
        if cur != text:
            print(f"✗ {OUT.relative_to(ROOT)} 跟重算結果不一致")
            sys.exit(1)
        print(f"✓ {OUT.relative_to(ROOT)} 跟重算結果一致（{len(data['metrics'])} 項）")
        return
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(text)
    for row in data["metrics"]:
        print(f"{row['id']:24} {row['value']:>12,} {row['unit']}  {row['period']['start']}→{row['period']['end']}")


if __name__ == "__main__":
    main()
