"""magnitude-conversion-check.py：frontmatter 雜湊欄位不再被當成數字。

2026-12-19 全庫抽樣（reports/pipeline-overhaul-2026-12-19/notes/02-translation-corpus-census.md C 節）
10 筆裡誤報 3 筆，其中 2 筆是工具把 `sourceContentHash`／`sourceBodyHash` 的十六進位字串
（`sha256:bc1981684ea96389` 裡的 1981684）當成數字比量級。
這裡守兩件事：雜湊不再叫（負控制），正文與 title／description／rationale 裡的真量級錯仍然叫（正控制）。
"""
import importlib.util
from pathlib import Path


LANG_SYNC_DIR = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync"
MODULE_PATH = LANG_SYNC_DIR / "magnitude-conversion-check.py"
SPEC = importlib.util.spec_from_file_location("magnitude_conversion_check", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


def run(tmp_path, zh, out, lang):
    zh_path = tmp_path / "zh.md"
    out_path = tmp_path / f"{lang}.md"
    zh_path.write_text(zh, encoding="utf-8")
    out_path.write_text(out, encoding="utf-8")
    return MODULE.check(zh_path, out_path, lang)


# 〈杉林溪〉的真實形狀：中文有「19.8 萬」，ja 譯文的 sourceContentHash 裡剛好有 1981684（≈ 19.8 萬 × 10）
ZH_SHANLINXI = "---\ntitle: '杉林溪'\n---\n\n梅雨後測得 19.8 萬個負離子。\n"
JA_FM_HASH = (
    "---\n"
    "title: '杉林渓'\n"
    "translatedFrom: 'Nature/杉林溪.md'\n"
    "sourceCommitSha: '67c4c72fc4'\n"
    "sourceContentHash: 'sha256:bc1981684ea96389'\n"
    "sourceBodyHash: 'sha256:8fca360e2bf80295'\n"
    "---\n\n"
    "梅雨の後には19.8万個が測定された。\n"
)


def test_frontmatter_hash_is_not_read_as_a_number(tmp_path):
    # 負控制：修之前這裡報「L5「1981684」= 1,981,684，中文是 198,168（大 10 倍）」
    assert run(tmp_path, ZH_SHANLINXI, JA_FM_HASH, "ja") == []


def test_same_digits_in_body_are_still_flagged(tmp_path):
    # 同一串數字放進正文就照樣叫：證明上一個測試的 0 是遮掉雜湊造成的，不是數字本身比不到
    out = JA_FM_HASH.replace("梅雨の後には19.8万個が測定された。", "測定値は 1981684 個だった。")
    hits = run(tmp_path, ZH_SHANLINXI, out, "ja")
    assert len(hits) == 1
    assert "1981684" in hits[0]
    assert "大 10 倍" in hits[0]


def test_nested_rationale_commit_hash_is_masked(tmp_path):
    # rationale.source 底下的 `commit: '67f91673'` 裡有 91673 這段五位數
    zh = "---\ntitle: 'x'\n---\n\n共 9,167 人。\n"
    out = (
        "---\n"
        "title: 'x'\n"
        "rationale:\n"
        "  source:\n"
        "    commit: '67f91673'\n"
        "    commitDate: '2026-04-26'\n"
        "---\n\n"
        "A total of 9,167 people.\n"
    )
    assert run(tmp_path, zh, out, "en") == []


ZH_DELTA = (
    "---\n"
    "title: '台達電'\n"
    "description: '2024 年營收 5,549 億元。'\n"
    "---\n\n"
    "2024 年營收 5,549 億元。\n"
)


def test_real_magnitude_error_in_body_is_still_flagged(tmp_path):
    # 正控制（筆記 02 C 節抽驗 #2 的真錯）：5,549 億譯成 55,490 millones，小 10 倍
    out = (
        "---\n"
        "title: 'Delta'\n"
        "description: 'Ingresos récord.'\n"
        "sourceContentHash: 'sha256:0000000000000000'\n"
        "---\n\n"
        "En 2024 los ingresos fueron de 55,490 millones.\n"
    )
    hits = run(tmp_path, ZH_DELTA, out, "es")
    assert len(hits) == 1
    assert "55,490 millones" in hits[0]
    assert "小 10 倍" in hits[0]
    assert hits[0].startswith("L7「")          # 行號照原檔算（第 4 行雜湊被遮成空行，沒有被刪掉）


def test_real_magnitude_error_in_description_is_still_flagged(tmp_path):
    # 正控制：title／description 是翻過的文字，裡面的真錯不能因為修雜湊而一起漏掉
    out = (
        "---\n"
        "title: 'Delta'\n"
        "description: 'En 2024 facturó 55,490 millones.'\n"
        "sourceContentHash: 'sha256:bc1981684ea96389'\n"
        "---\n\n"
        "Los ingresos crecieron.\n"
    )
    hits = run(tmp_path, ZH_DELTA, out, "es")
    assert len(hits) == 1
    assert hits[0].startswith("L3「55,490 millones」")


def test_real_magnitude_error_in_rationale_is_still_flagged(tmp_path):
    # rationale 底下的翻譯欄位（where_it_hedges 之類）不是雜湊，照樣比
    zh = "---\ntitle: 'x'\n---\n\n經費 2 億元。\n"
    out = (
        "---\n"
        "title: 'x'\n"
        "rationale:\n"
        "  where_it_hedges: 'The budget was 2 billion.'\n"
        "---\n\n"
        "The budget was raised.\n"
    )
    hits = run(tmp_path, zh, out, "en")
    assert len(hits) == 1
    assert "2 billion" in hits[0]


def test_mask_keeps_line_count_and_leaves_body_alone():
    text = "---\ntitle: 'a'\nsourceBodyHash: 'sha256:123456789'\n---\nsourceBodyHash: 12345678 在正文\n"
    masked = MODULE.mask_frontmatter_hashes(text)
    assert masked.count("\n") == text.count("\n")
    assert "123456789" not in masked
    assert "sourceBodyHash: 12345678 在正文" in masked   # 正文不歸 frontmatter 管


def test_text_without_closing_fence_is_untouched():
    text = "---\nsourceBodyHash: 'sha256:123456789'\n沒有收尾的分隔線\n"
    assert MODULE.mask_frontmatter_hashes(text) == text
