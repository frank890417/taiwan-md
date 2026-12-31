"""citation_score：SOURCES.md §四 4.2 表上沒有的網域記「未列」（網站代碼 u），權重仍照低算。

2026-12-31：PBS NewsHour 在〈豪豬法案與美台軍售〉被顯示成「低」，原因是 pbs.org 沒收進
4.2 表、未列照低算，網站資料又只有 h／m／l／s。這裡鎖住「未列 ≠ 低」但「算分照低」。
"""
import importlib.util
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "tools"))
from lib import citation_score as cs  # noqa: E402

spec = importlib.util.spec_from_file_location("citation_score_cli", ROOT / "scripts/tools/citation-score.py")
cli = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cli)

BODY = (
    "甲[^1]乙[^2]丙[^3]丁[^4]。\n\n"
    "[^1]: [國史館](https://www.drnh.gov.tw/p/a.html)\n"
    "[^2]: [PBS](https://www.pbs.org/newshour/world/x)\n"
    "[^3]: [某站](https://unlisted-example.invalid/a)\n"
    "[^4]: [維基](https://zh.wikipedia.org/wiki/x)\n"
)


def _rows(body=BODY):
    w, d, l = cs.registry()
    return cs.score_file("<t>", False, w, d, l, text=body, quiet=True)


def test_unlisted_is_its_own_grade_but_weighs_as_low():
    res = _rows()
    by = {r["ref"]: r for r in res["rows"]}
    assert by["3"]["grade"] == cs.UNLISTED and by["3"]["unlisted"] is True
    w, _d, _l = cs.registry()
    assert by["3"]["weight"] == w["低"] == 0.2
    assert by["4"]["grade"] == "低"  # 維基是分過級、判定為低，不是未列
    assert res["grades"] == {"高": 1, "中": 1, "低": 1, cs.UNLISTED: 1}
    assert res["unlisted"] == ["unlisted-example.invalid"]


def test_score_formula_unchanged():
    # 1.0 + 0.6 + 0.2 + 0.2 ＝ 2.0；100 × 2.0 ÷（4 + 3）＝ 28.6
    assert _rows()["score"] == 28.6


def test_pbs_is_listed_mid():
    r = {x["ref"]: x for x in _rows()["rows"]}["2"]
    assert r["grade"] == "中" and r["unit_name"] == "PBS NewsHour"


def test_archive_of_unlisted_stays_unlisted():
    body = "甲[^1]。\n\n[^1]: [存檔](https://web.archive.org/web/2020/https://unlisted-example.invalid/a)\n"
    r = _rows(body)["rows"][0]
    assert r["grade"] == cs.UNLISTED and r["weight"] == 0.2


def test_site_code_u_and_four_counts():
    assert cli.GRADE_CODE[cs.UNLISTED] == "u"
    assert cli.GRADE_CODE["低"] == "l"


def test_held_domains_stay_off_the_table():
    # 立場判斷等哲宇決定：不列表（照「未列」計）
    _w, d, _l = cs.registry()
    for host in ("scmp.com", "chinanews.com.cn", "news.cn", "mfa.gov.cn", "csmonitor.com"):
        assert cs.match_domain(host, d) is None, host
