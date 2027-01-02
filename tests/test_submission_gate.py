"""submission-gate.py：分類（新／大改／小修／翻譯）、紅綠、輸出消毒、內網封鎖。"""
import importlib.util
import socket
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("submission_gate", ROOT / "scripts/tools/submission-gate.py")
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)


def article(extra: str = "") -> str:
    paras = "".join(f"## 第{i}節\n\n" for i in range(8))
    paras += "".join(("台灣" * 110) + f"[^{i}]\n\n" for i in range(1, 31))
    imgs = "".join(
        f"![圖](/article-images/x/{i}.webp)\n_圖說。Photo: 甲, CC BY 4.0_\n\n" for i in (1, 2)
    )
    defs = "".join(f"[^{i}]: [來源](https://s{i}.example.tw/a) — 這條來源的說明\n" for i in range(1, 31))
    return (
        "---\ntitle: '測試'\nimage: '/article-images/x/0.webp'\nimageCredit: '甲'\n"
        "imageLicense: 'CC0'\nimageSource: 'https://example.tw'\n---\n\n"
        + paras + imgs + extra + "\n## 參考資料\n\n" + defs
    )


@pytest.fixture
def repo(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)

    def run(*a):
        return subprocess.run(["git", *a], check=True, capture_output=True, text=True).stdout.strip()

    def commit(files: dict) -> str:
        for path, text in files.items():
            p = tmp_path / path
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")
        run("add", "-A")
        run("commit", "-qm", "x")
        return run("rev-parse", "HEAD")

    run("init", "-q")
    run("config", "user.email", "t@example.com")
    run("config", "user.name", "t")
    run("config", "core.hooksPath", "/dev/null")
    return commit


IMAGES = {f"public/article-images/x/{i}.webp": "img" for i in range(3)}
PATH = "knowledge/Food/測試.md"


def test_good_new_article_passes(repo):
    base = repo({"a.txt": "1"})
    head = repo({PATH: article(), **IMAGES})
    assert gate.classify(base, head)[0] == [(PATH, "新文章")]
    assert gate.check_article(head, PATH, False)[0] == {}


def short_article(chars=2000, count=5):
    refs = "".join(f"[^{i}]" for i in range(1, count + 1))
    defs = "".join(f"[^{i}]: [來源](https://s{i}.example.tw/a) — 這條來源的說明\n" for i in range(1, count + 1))
    return "---\ntitle: 測試\n---\n\n" + "字" * chars + refs + "\n\n" + defs


@pytest.mark.parametrize("chars", [1999, 2000])
def test_short_rewrite_without_images_passes(repo, chars):
    base = repo({PATH: "原稿"})
    head = repo({PATH: short_article(chars)})
    fails, _, notes, stats = gate.check_article(head, PATH, False)
    assert fails == {}
    assert stats["字"] == chars and stats["腳註"] == stats["來源網站"] == 5
    assert any("中文字數" in x for x in notes) == (chars < 2000)
    for label in ("小節", "段落", "配圖"):
        assert any(label in x for x in notes)
    assert gate.main(["--base", base, "--head", head, "--no-network"]) == 0


def test_four_sources_fail(repo):
    head = repo({PATH: short_article(count=4)})
    fails, _, _, stats = gate.check_article(head, PATH, False)
    assert stats["腳註"] == stats["來源網站"] == 4
    assert len(fails["腳註"]) == 2


def test_appendix_cannot_supply_fifth_site(repo):
    draft = short_article().replace("s5.example.tw", "www.s1.example.tw")
    head = repo({PATH: draft + "\n## 延伸閱讀\n\n補充[^6]\n\n[^6]: [來源](https://s6.example.tw/a) — 這條來源的說明\n"})
    fails, _, _, stats = gate.check_article(head, PATH, False)
    assert stats["腳註"] == 5 and stats["來源網站"] == 4
    assert "來源網站只有 4 個" in fails["腳註"][0]


def test_style_only_warns(repo):
    head = repo({PATH: short_article().replace("字", "不僅如此更是如此——如此；\n\n", 20)})
    fails, _, notes, stats = gate.check_article(head, PATH, False)
    assert not fails and stats["AI腔分數"] > 6
    for label in ("AI 腔分數", "破折號", "全形分號"):
        assert any(label in x for x in notes)


@pytest.mark.parametrize("draft,reason", [
    (article().replace("imageLicense: 'CC0'", ""), "imageLicense"),
    (article().replace("imageSource: 'https://example.tw'", ""), "imageSource"),
    (short_article() + "\n![圖](/article-images/x/1.webp)\n", "沒看到授權"),
    (article().replace("x/1.webp", "x/missing.webp"), "圖檔不存在"),
])
def test_used_images_still_checked(repo, draft, reason):
    head = repo({PATH: draft, **IMAGES})
    fails = gate.check_article(head, PATH, False)[0]
    assert any(reason in x for x in fails["配圖"])


@pytest.mark.parametrize("keep_body_ref", [False, True])
@pytest.mark.parametrize("source_heading", [
    "## 參考資料",
    "**延伸閱讀**",
    "**延伸閱讀**：",
    "**延伸閱讀**:",
    "**延伸閱讀**：延伸線索[^5]。",
])
def test_source_section_references_do_not_raise_body_footnote_count(repo, keep_body_ref, source_heading):
    draft = short_article() + f"\n{source_heading}\n\n補充來源[^5]。\n\n"
    if not keep_body_ref:
        draft = draft.replace("[^5]\n\n", "\n\n", 1)
    head = repo({PATH: draft, **IMAGES})
    fails, _, _, stats = gate.check_article(head, PATH, False)
    assert stats["腳註"] == (5 if keep_body_ref else 4)
    if keep_body_ref:
        assert fails == {}
    else:
        assert set(fails) == {"腳註"}
        assert any("正文實際引用且附來源網址的腳註 4 個" in message for message in fails["腳註"])


@pytest.mark.parametrize("source_heading,body_heading", [
    ("## 延伸閱讀", "## 後續說明"),
    ("### 延伸閱讀", "### 後續說明"),
    ("**延伸閱讀**：", "## 後續說明"),
])
def test_footnote_count_resumes_after_source_section(repo, source_heading, body_heading):
    draft = article().replace("[^30]\n\n", "\n\n", 1)
    extra = f"{source_heading}\n\n補充來源。\n\n{body_heading}\n\n正文補充[^30]。"
    draft = draft.replace("## 參考資料", f"{extra}\n\n## 參考資料")
    head = repo({PATH: draft, **IMAGES})
    fails, _, _, stats = gate.check_article(head, PATH, False)
    assert stats["腳註"] == 30
    assert fails == {}


def test_insufficient_footnotes_fail(repo):
    base = repo({"a.txt": "1"})
    head = repo({PATH: "---\ntitle: 'x'\n---\n\n短文[^1]\n\n[^1]: [a](https://a.tw/) — 說明說明說明\n"})
    fails = gate.check_article(head, PATH, False)[0]
    assert set(fails) == {"腳註"}
    assert gate.main(["--base", base, "--head", head, "--no-network"]) == 1


def test_small_fix_and_translation_skipped(repo):
    old = "---\ntitle: 'x'\n---\n\n" + "台灣的舊文章。\n\n" * 50
    base = repo({PATH: old, "knowledge/en/Food/x.md": "a"})
    head = repo({PATH: old.replace("舊文章", "老文章", 1), "knowledge/en/Food/x.md": "b" * 9000})
    todo, skipped = gate.classify(base, head)
    assert todo == [] and [p for p, _ in skipped] == [PATH]
    assert gate.main(["--base", base, "--head", head, "--no-network"]) == 0


def test_major_rewrite_is_checked(repo):
    base = repo({PATH: "---\ntitle: 'x'\n---\n\n短。\n"})
    head = repo({PATH: "---\ntitle: 'x'\n---\n\n" + "重新寫過的段落。\n\n" * 400})
    assert gate.classify(base, head)[0][0][1].startswith("大改")


def test_report_neutralizes_contributor_text():
    out = gate.safe("`@someone` <img src=x>\n## 假標題")
    assert "@" not in out and "<" not in out and "\n" not in out and out.count("`") == 2


def test_private_addresses_blocked(monkeypatch):
    monkeypatch.setattr(socket, "getaddrinfo", socket.getaddrinfo)
    gate.guard_network()
    for host in ("127.0.0.1", "169.254.169.254", "10.0.0.1"):
        with pytest.raises(OSError):
            socket.getaddrinfo(host, 80)


@pytest.mark.parametrize("again,blocked", [(404, True), (410, True), (403, False), (200, False), (0, False)])
def test_404_needs_two_confirmations(monkeypatch, again, blocked):
    aq = gate.load_audit_quotes()
    monkeypatch.setattr(aq, "fetch_url", lambda u, **k: aq.Source(u, False, "HTTP 404"))
    monkeypatch.setattr(gate, "load_audit_quotes", lambda: aq)
    monkeypatch.setattr(gate, "recheck_status", lambda u: again)
    fails, manual = {}, []
    gate.check_sources("內文[^1]", [(1, "內文[^1]")], {"1": (3, "[a](https://a.example.tw/x) — 說明")}, fails, manual, [])
    assert ("正確性" in fails) is blocked
    assert any("請人工確認" in m for m in manual) is (not blocked)


def test_comment_leads_with_three_things():
    fails = {g: [f"第 {i} 行缺東西。細節" for i in range(30)] for g in gate.TOP_ORDER}
    out = gate.render([("knowledge/Food/a.md", "新文章", fails, [], [], {})], [])
    head = out.split("<details>")[0]
    assert head.count("怎麼補：") == 3 and "4. " not in head
    assert head.index("**腳註**") < head.index("**配圖**") < head.index("**正確性**")
    assert out.count("<details>") == out.count("</details>") == 1


def test_quality_warnings_cover_viz_description_unverified(repo):
    """2027-01-01 元旦新制教訓：無封面、無圖、數據型無 dataviz、待查證都要被提醒（不擋）。"""
    table = "| 項目 | 數字 |\n| --- | --- |\n" + "".join(f"| 項目{i} | {i} |\n" for i in range(5))
    draft = short_article().replace(
        "title: 測試", "title: 測試\ndescription: " + "長" * 200 + "\ncategory: Society\ncurationReason: unverified"
    ) + "\n" + table
    head = repo({PATH: draft})
    fails, manual, notes, stats = gate.check_article(head, PATH, False)
    assert fails == {}
    assert stats["封面"] == "無" and stats["圖表模組"] == 0
    for label in ("沒有封面圖", "OG 預覽會是純文字", "沒有視覺化模組", "description 200 字"):
        assert any(label in x for x in notes), label
    assert any("待查證" in x for x in manual)
    assert any("敘述審核" in x for x in manual)


def test_viz_module_cap_and_data_article_with_viz(repo):
    viz = "".join(f"```tw-stat\n{i} | 數字\n來源：測試，2027\n```\n\n" for i in range(5))
    head = repo({PATH: article(viz), **IMAGES})
    fails, _, notes, stats = gate.check_article(head, PATH, False)
    assert fails == {} and stats["圖表模組"] == 5 and stats["封面"] == "有"
    assert any("超過單篇上限 4 個" in x for x in notes)
    assert not any("沒有封面圖" in x for x in notes)
