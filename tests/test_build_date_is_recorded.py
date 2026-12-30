"""版面讀了建置當天的日期，就要呼叫 recordBuildDate()。

不記的話，增量建置把這頁判成「輸入沒變」，沿用昨天的 HTML（已過／下一站、
倒數天數停在舊日期）。2026-12-30 影子對賬因此亮紅燈。
"""

import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1] / "src"
# 建置端常見寫法：top-level 的 const today／nowBuild／thisYear／todayIso = 現在時間
READS_DATE = re.compile(
    r"^\s*const (today\w*|now\w*|thisYear) = "
    r"(new Date\(\)|new Date\(Date\.now|resolveToday\()",
    re.M,
)


def server_code(path: pathlib.Path) -> str:
    text = path.read_text(encoding="utf-8")
    if path.suffix == ".astro":
        parts = text.split("---\n", 2)
        return parts[1] if len(parts) == 3 else ""
    return text


def test_templates_that_read_the_date_record_it():
    missing = []
    files = list((ROOT / "templates").glob("*.astro"))
    files.append(ROOT / "components/home/home-data.ts")
    for f in files:
        code = server_code(f)
        if READS_DATE.search(code) and "recordBuildDate()" not in code:
            missing.append(str(f.relative_to(ROOT)))
    assert not missing, f"讀了建置日期但沒呼叫 recordBuildDate()：{missing}"
