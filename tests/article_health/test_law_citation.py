"""law-citation：法條引用檢查的正控制、負控制與「沒有資料」路徑。

全部用手寫的小索引，不打外網、不需要本機法規快取（CI 上沒有快取）。
每一條控制都要真的被判進它該去的桶；全綠的控制等於沒跑（REFLEXES #99 (k)）。
"""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

import pytest

from lib import law_citation as lc

from .law_fixture import ALIASES, FIXTURE

REPO = Path(__file__).resolve().parents[2]


@pytest.fixture()
def idx() -> lc.Index:
    return lc.Index(FIXTURE, aliases=ALIASES)


def _bucket(text: str, idx: lc.Index, which: int = -1) -> str:
    fs = lc.scan_text(text, idx)
    assert fs, f"沒抽到：{text}"
    return fs[which].bucket


# ── 數字與結構 ──────────────────────────────────────────────────────────────
@pytest.mark.parametrize("s,n", [
    ("84", 84), ("三十", 30), ("十一", 11), ("一百", 100), ("一百零一", 101),
    ("二百二十一", 221), ("一○○", 100), ("一〇一", 101), ("八十四", 84),
])
def test_cn2int(s, n):
    assert lc.cn2int(s) == n


def test_parse_structure_paragraphs_and_kuan():
    content = "未符合下列規定者：\r\n一、甲。\r\n二、乙。\r\n前項第二款所定，不包括丙。\r\n違反者無效。"
    assert lc.parse_structure(content) == [2, 0, 0]


def test_parse_structure_joins_indented_wraps():
    content = "一、總統在動員戡亂時期，為避免國家或人民遭遇緊急危難，或應付財政\r\n    經濟上重大變故，得為緊急處分。"
    assert lc.parse_structure(content) == [1]


def test_parse_structure_rejects_unindented_wrap_and_tables():
    assert lc.parse_structure("國策顧問委員會由總統特聘國策顧問三十一人至四\r\n十七人組織之。") is None
    assert lc.parse_structure("附表\r\n┌──┬──┐\r\n│甲│乙│") is None


def test_parse_history_wrapped_numbers_ranges_and_renames():
    hist = (
        "1.中華民國六十九年總統令制定公布全文 113  條\r\n"
        "2.中華民國七十二年總統令修正公布第 3、4、41～43、5\r\n  2 條條文；增訂第 45-1～45-3 條條文\r\n"
        "3.中華民國一百十年總統令修正公布名稱及全文 35 條（原名稱：舊名法；新名稱；新名法）"
    )
    h = lc.parse_history(hist)
    assert h["full_counts"] == [113, 35]
    assert h["full_rev"] is True
    assert h["first_count"] is True
    assert {"3", "4", "41", "42", "43", "52", "45-1", "45-2", "45-3"} <= set(h["mentioned"])
    assert h["renames"] == [("舊名法", "新名法")]


def test_parse_history_first_entry_without_count():
    h = lc.parse_history("1.中華民國八十七年制定公布；並自公布日施行\r\n2.中華民國九十三年修正公布全文 35 條")
    assert h["first_count"] is False


# ── 必須叫 ──────────────────────────────────────────────────────────────────
@pytest.mark.parametrize("text,want", [
    ("依《國葬法》第 99 條辦理", lc.ART_NONEXISTENT),
    ("憲法第 176 條", lc.ART_NONEXISTENT),
    ("《國家語言發展法》第 3 條第 2 項", lc.PARA_NONEXISTENT),
    ("《國家語言發展法》第 3 條第 2 款", lc.KUAN_NONEXISTENT),
    ("《地方制度法》第 83-1 條到第 83-12 條", lc.ART_NONEXISTENT),
    ("地制法 §83-1~83-12", lc.ART_NONEXISTENT),
    ("《地方制度法》第 83-1 至第 83-12 條", lc.ART_NONEXISTENT),
    ("違反懲治叛亂條例第二條第一項", lc.ABOLISHED),
])
def test_must_fire(idx, text, want):
    assert _bucket(text, idx) == want


# ── 只能落「需要人看」，不准判錯 ───────────────────────────────────────────────
@pytest.mark.parametrize("text,want", [
    ("刑法第 239 條規定通姦罪", lc.ART_DELETED),
    ("《國葬法》第 11 條第 3 項", lc.PARA_BEYOND),           # 曾全文修正
    ("勞基法第 30 條第 9 項", lc.PARA_BEYOND),                # 該條修正過
    ("醫療法第 1 條第二款", lc.KUAN_BEYOND),
    ("依《原住民族教育法》第 47 條設立", lc.ART_NOT_CURRENT),  # 第一版條數不明
    ("廣電法（1976）第 21 條之 3", lc.ART_NOT_CURRENT),        # 標了版本年份
    ("兩性工作平等法第 1 條", lc.RENAMED),
])
def test_needs_look_not_definite(idx, text, want):
    assert _bucket(text, idx) == want


# ── 必須認得、判通過 ──────────────────────────────────────────────────────────
@pytest.mark.parametrize("text", [
    "勞動基準法第 84 條之 1",
    "勞動基準法第八十四條之一第一項第三款",
    "勞基法第 84-1 條",
    "中華民國憲法第 175 條",
    "《地方制度法》第 59-61 條",   # 連字號寫的區間
    "依我國刑法第一百條第二項",
    "可透過勞基法第 30 條第 2 項",
])
def test_recognised_and_ok(idx, text):
    assert _bucket(text, idx) == lc.OK


def test_chain_inherits_law_name(idx):
    fs = lc.scan_text("勞基法第 30 條、第 32 條及第 999 條", idx)
    assert [f.bucket for f in fs] == [lc.OK, lc.OK, lc.ART_NONEXISTENT]
    assert all(f.law and f.law.name == "勞動基準法" for f in fs)


# ── 必須落無法判定，不混進錯 ──────────────────────────────────────────────────
@pytest.mark.parametrize("text,want", [
    ("日本民法第 1 條", lc.UNRES_FOREIGN),
    ("日本憲政史上的帝國憲法第 1 條", lc.UNRES_BOUNDARY),
    ("臺北市行道樹管理維護自治條例第 7 條", lc.UNRES_NAME),
    ("中華人民共和國刑法第 102 條", lc.UNRES_FOREIGN),
    ("德國《刑事訴訟法》第 116 條", lc.UNRES_FOREIGN),
    ("性平法第 3 條", lc.UNRES_AMBIG),
    ("《台灣關係法》第 2 條", lc.UNRES_NAME),
    ("《某某結構條例》第 5 條第 2 項", lc.UNRES_STRUCTURE),
])
def test_undetermined(idx, text, want):
    assert _bucket(text, idx) == want


# ── 必須安靜（不是法條引用，或沒有法名） ───────────────────────────────────────
@pytest.mark.parametrize("text,want", [
    ("台灣第一條鐵路從基隆通到新竹", lc.NO_ANCHOR),
    ("三條路的第三條路最難走", lc.NO_ANCHOR),
    ("同法第 5 條", lc.ANAPHORA),
    ("依條例第 9 條", lc.ANAPHORA),
    ("「本法依總統府組織法第十七條規定制定之。」第 1 條", lc.NO_ANCHOR),
])
def test_quiet(idx, text, want):
    assert _bucket(text, idx) == want


# ── CLI：沒有資料時 exit 3，不是 0 ─────────────────────────────────────────────
def test_cli_no_data_exit_code(tmp_path):
    md = tmp_path / "a.md"
    md.write_text("---\ntitle: 'x'\n---\n\n依《國葬法》第 11 條。\n", encoding="utf-8")
    env = {**os.environ, "TAIWANMD_LAW_DB": str(tmp_path / "empty")}
    r = subprocess.run(
        [sys.executable, str(REPO / "scripts/tools/law-citation-check.py"), str(md)],
        capture_output=True, text=True, env=env, cwd=REPO,
    )
    assert r.returncode == 3
    assert "沒有法規資料，沒有檢查" in r.stderr


def test_chain_skips_intervening_paragraphs(idx):
    """「第 173 條第 1 項與第 3 項、第 174 條第 1 項」：中間的「與第 3 項」不能讓後一條失去法名。"""
    fs = lc.scan_text("刑法第 173 條第 1 項與第 3 項、第 174 條第 1 項", idx)
    assert len(fs) == 2
    assert all(f.law and f.law.name == "中華民國刑法" for f in fs)
    assert [f.bucket for f in fs] == [lc.OK, lc.OK]
