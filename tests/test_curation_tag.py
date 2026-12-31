"""curation-tag.py：--reason 寫 curationReason、--set verified 拿掉它、featured 互斥。"""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    "curation_tag", Path(__file__).resolve().parents[1] / "scripts/tools/curation-tag.py")
ct = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ct)

FM = "---\ntitle: 't'\nfeatured: true\nlastHumanReview: false\n---\n\n正文。\n"


def _f(tmp_path, text=FM):
    p = tmp_path / "a.md"
    p.write_text(text, encoding="utf-8")
    return p


def test_insert_reason_below_curation(tmp_path):
    p = _f(tmp_path)
    r = ct.process(p, "incubating", True, "thin")
    assert "insert curationReason: thin" in r and "featured true → false" in r
    text = p.read_text(encoding="utf-8")
    assert "curation: incubating\ncurationReason: thin\n---" in text
    assert "featured: false" in text
    assert text.endswith("\n\n正文。\n")  # 正文一個字不動


def test_update_reason_and_noop(tmp_path):
    p = _f(tmp_path, FM.replace("featured: true", "featured: false")
           .replace("---\n\n", "curation: incubating\ncurationReason: thin\n---\n\n"))
    assert ct.process(p, "incubating", True, "unverified") == "update curationReason → unverified"
    assert ct.process(p, "incubating", True, "unverified") == "NOOP"
    # 沒給 --reason → 不動既有的
    assert ct.process(p, "incubating", True, None) == "NOOP"
    assert "curationReason: unverified" in p.read_text(encoding="utf-8")


def test_verified_removes_reason(tmp_path):
    p = _f(tmp_path, FM.replace("---\n\n", "curation: incubating\ncurationReason: thin\n---\n\n"))
    r = ct.process(p, "verified", True, allow_low_citation=True)
    assert "remove curationReason" in r
    text = p.read_text(encoding="utf-8")
    assert "curationReason" not in text and "curation: verified" in text


def test_dry_run_does_not_write(tmp_path):
    p = _f(tmp_path)
    ct.process(p, "incubating", False, "thin")
    assert p.read_text(encoding="utf-8") == FM


def test_keep_featured_leaves_featured_true(tmp_path):
    # 2026-11-17 哲宇拍板：進化中與精選可以並存，--keep-featured 補標舊精選時不動 featured
    p = _f(tmp_path)
    r = ct.process(p, "incubating", True, "unverified", keep_featured=True)
    assert "featured true → false" not in r
    text = p.read_text(encoding="utf-8")
    assert "featured: true" in text and "curation: incubating" in text


def _cited_body(n_high, n_mid):
    refs = "".join(f"[^{i}]" for i in range(1, n_high + n_mid + 1))
    defs = "".join(f"[^{i}]: [國史館](https://www.drnh.gov.tw/p/{i}.html)\n" for i in range(1, n_high + 1))
    defs += "".join(f"[^{i}]: [x](https://site{i}.example.com/a)\n"
                    for i in range(n_high + 1, n_high + n_mid + 1))
    return f"正文{refs}\n\n{defs}"


def test_verified_blocked_below_citation_gate(tmp_path):
    """2026-12-30 A 案：專業引用分是 🔎 門檻之一。沒過不寫入，加旗標才放行。"""
    p = _f(tmp_path, FM.replace("正文。\n", _cited_body(2, 10)))
    before = p.read_text(encoding="utf-8")
    r = ct.process(p, "verified", True)
    assert r.startswith("LOW_CITATION") and "門檻 60" in r
    assert p.read_text(encoding="utf-8") == before
    r2 = ct.process(p, "verified", True, allow_low_citation=True)
    assert "insert curation: verified" in r2


def test_verified_passes_with_strong_sources(tmp_path):
    # 國史館同單位最多計 5 筆，所以拿 .gov.tw 不同機關湊高等級來源
    body = "正文" + "".join(f"[^{i}]" for i in range(1, 13)) + "\n\n" + "".join(
        f"[^{i}]: [機關{i}](https://agency{i}.gov.tw/a)\n" for i in range(1, 13))
    p = _f(tmp_path, FM.replace("正文。\n", body))
    r = ct.process(p, "verified", True)
    assert "insert curation: verified" in r, r
