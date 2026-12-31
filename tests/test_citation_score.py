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


def test_decided_domains_score_at_their_grade():
    # 2026-12-31 哲宇決定給暫定等級：中國官方與官媒「引述官方立場可用、事實查核不採信」
    w, d, l = cs.registry()
    for host, grade in {"csmonitor.com": "中", "scmp.com": "中", "mfa.gov.cn": "中",
                        "news.cn": "低", "chinanews.com.cn": "低"}.items():
        c = cs.classify({"ref": "1", "title": "", "url": f"https://www.{host}/a"}, w, d, l)
        assert c["grade"] == grade, host


# ── CI 模式（--github）：engineering-checks.yml 的 citation job，2026-12-31 ──
import os  # noqa: E402
import subprocess  # noqa: E402
import tempfile  # noqa: E402


def test_site_key_only_zh_articles():
    assert cli.site_key(ROOT / "knowledge/People/伍佰.md") == "People/伍佰"
    assert cli.site_key(ROOT / "knowledge/en/People/wu-bai.md") is None  # 譯文
    assert cli.site_key(ROOT / "knowledge/People/_index.md") is None  # 分類首頁
    assert cli.site_key(ROOT / "README.md") is None
    assert cli.site_key("/tmp/elsewhere/knowledge/People/x.md") is None  # 不在 repo 裡


def test_gh_escape():
    assert cli._gh("a%b\nc") == "a%25b%0Ac"
    assert cli._gh("x:y,z", prop=True) == "x%3Ay%2Cz"


def test_footnote_lines():
    assert cli.footnote_lines(BODY) == {"1": 3, "2": 4, "3": 5, "4": 6}


def _report(rel, body):
    """在 knowledge/ 底下放一篇暫時的文章跑 github_report，跑完就移走。"""
    p = ROOT / rel
    assert not p.exists()
    p.write_text(body, encoding="utf-8")
    try:
        return cli.github_report([str(p), str(ROOT / "README.md")], *cs.registry())
    finally:
        p.unlink()


def test_github_report_warns_once_per_host_on_its_line():
    body = BODY + "[^5]: [某站二](https://unlisted-example.invalid/b)\n"
    body = body.replace("丁[^4]", "丁[^4]戊[^5]")
    n_art, n_warn, lines = _report("knowledge/People/zz-ci-test-tmp.md", body)
    assert (n_art, n_warn) == (1, 1)  # README 不算；同網域兩筆合成一則
    warn = [ln for ln in lines if ln.startswith("::warning ")]
    assert len(warn) == 1
    assert "file=knowledge/People/zz-ci-test-tmp.md,line=5," in warn[0]
    assert "[^3]、[^5]" in warn[0] and "unlisted-example.invalid" in warn[0]
    assert lines[-1].startswith("查了 1 篇，未列網域 1 則")


def test_github_report_caps_annotations():
    refs = "".join(f"[^{i}]" for i in range(1, 13))
    defs = "".join(f"[^{i}]: [站{i}](https://u{i}.unlisted-example.invalid/a)\n" for i in range(1, 13))
    _n, n_warn, lines = _report("knowledge/People/zz-ci-test-tmp.md", f"甲{refs}。\n\n{defs}")
    assert n_warn == 12
    assert sum(ln.startswith("::warning ") for ln in lines) == cli.GH_WARN_CAP
    assert sum(ln.startswith("⚠️ ") for ln in lines) == 2


def test_github_report_no_articles():
    n_art, n_warn, lines = cli.github_report([str(ROOT / "README.md")], *cs.registry())
    assert (n_art, n_warn) == (0, 0) and "不查分" in lines[-1]


def _git(cwd, *args):
    return subprocess.run(["git", *args], cwd=cwd, check=True, capture_output=True, text=True).stdout


def test_changed_files_script():
    """scripts/ci/changed-files.sh：中文路徑不轉義；push 用 before..HEAD，before 全零時退回 HEAD^1。"""
    script = ROOT / "scripts/ci/changed-files.sh"
    with tempfile.TemporaryDirectory() as d:
        _git(d, "init", "-q")
        _git(d, "config", "user.email", "t@example.invalid")
        _git(d, "config", "user.name", "t")
        for i, name in enumerate(["a.txt", "b.txt", "伍佰.md"]):
            Path(d, name).write_text(str(i), encoding="utf-8")
            _git(d, "add", name)
            _git(d, "commit", "-qm", name)
        first = _git(d, "rev-list", "--max-parents=0", "HEAD").strip()

        def run(**env):
            out = subprocess.run(["bash", str(script)], cwd=d, check=True, capture_output=True, text=True,
                                 env={**os.environ, **env})
            return out.stdout.split()

        assert run(GITHUB_EVENT_NAME="pull_request") == ["伍佰.md"]
        assert run(GITHUB_EVENT_NAME="push", EVENT_BEFORE=first) == ["b.txt", "伍佰.md"]
        assert run(GITHUB_EVENT_NAME="push", EVENT_BEFORE="0" * 40) == ["伍佰.md"]
