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


@pytest.mark.parametrize("keep_body_ref", [False, True])
@pytest.mark.parametrize("source_heading", [
    "## 參考資料",
    "**延伸閱讀**",
    "**延伸閱讀**：",
    "**延伸閱讀**:",
    "**延伸閱讀**：延伸線索[^30]。",
])
def test_source_section_references_do_not_raise_body_footnote_count(repo, keep_body_ref, source_heading):
    draft = article().replace("## 參考資料\n\n", f"{source_heading}\n\n補充來源[^30]。\n\n")
    if not keep_body_ref:
        draft = draft.replace("[^30]\n\n", "\n\n", 1)
    head = repo({PATH: draft, **IMAGES})
    fails, _, _, stats = gate.check_article(head, PATH, False)
    assert stats["腳註"] == (30 if keep_body_ref else 29)
    if keep_body_ref:
        assert fails == {}
    else:
        assert set(fails) == {"腳註"}
        assert any("正文實際引用的腳註 29 個" in message for message in fails["腳註"])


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


def test_missing_images_and_footnotes_fail(repo):
    base = repo({"a.txt": "1"})
    head = repo({PATH: "---\ntitle: 'x'\n---\n\n短文[^1]\n\n[^1]: [a](https://a.tw/) — 說明說明說明\n"})
    fails = gate.check_article(head, PATH, False)[0]
    assert {"腳註", "配圖", "篇幅與結構"} <= set(fails)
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
