"""rewrite-drift-check.py：中文重寫後，譯文要整篇重譯、補譯，還是沒過期。"""
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parents[1] / "scripts/tools/lang-sync/rewrite-drift-check.py"
_s = importlib.util.spec_from_file_location("rewrite_drift_check", HERE)
rdc = importlib.util.module_from_spec(_s)
_s.loader.exec_module(rdc)

FM = "---\ntitle: 'x'\n---\n\n"


def art(heads, defs):
    return FM + "\n\n".join(f"## {h}\n\n1991 年" for h in heads) + "\n\n" + "\n\n".join(defs) + "\n"


def link(i):
    return f"[^{i}]: [來源 {i}](https://a.tw/{i}) — 說明"


def test_every_url_spelling_counts():
    """2026-12-25：只數 [文字](網址)，裸網址的腳註被當成零個共用。"""
    got = rdc.footnote_urls(art(["一"], [
        "[^1]: [字](https://a.tw/1)", "[^2]: 某報（https://a.tw/2）", "[^3]: Some paper (https://a.tw/3).",
        "[^4]: <https://a.tw/4>", "[^5]: 某報 https://a.tw/5。", "[^6]: 續行\n    https://a.tw/6"]))
    assert got == {f"https://a.tw/{i}" for i in range(1, 7)}


def test_bare_url_translation_is_not_stale():
    zh = art(["一", "二"], [f"[^{i}]: 某報：https://a.tw/{i}" for i in range(6)])
    tr = art(["One", "Two"], [f"[^{i}]: Paper (https://a.tw/{i})." for i in range(6)])
    assert rdc.measure(zh, tr, zh)["verdict"] == "ok"


def test_whole_rewrite_vs_partial_update():
    zh = art(["一", "二", "三"], [link(i) for i in range(10)])
    tr = art(["One", "Two"], [link(i) for i in range(3)])
    assert rdc.measure(zh, tr, art(["甲", "乙"], []))["verdict"] == "retrans"
    assert rdc.measure(zh, tr, art(["一", "二"], []))["verdict"] == "patch"      # 小標還在＝不可整篇覆蓋
    assert rdc.measure(zh, tr, None)["verdict"] == "look"      # 查不到依據的版本，不自動叫人重譯


def test_urls_outside_footnotes_do_not_count():
    assert rdc.footnote_urls(FM + "內文 https://a.tw/x\n\n![圖](https://a.tw/y.jpg)\n") == set()


def test_numbers_read_local_digits():
    assert rdc.numbers(FM + "١٩٩١ और १९९२") == {"1991", "1992"}
