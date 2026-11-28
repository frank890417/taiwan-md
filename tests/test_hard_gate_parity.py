"""
test_hard_gate_parity.py — scripts/tools/hard-gate-parity.py

正控制（REFLEXES #99）：少列一道要被抓到、`HG12b` 不可以算成提到 `HG12`、
薄層提到總表沒有的編號要另外列出。
"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("hgp", ROOT / "scripts/tools/hard-gate-parity.py")
hgp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(hgp)

PIPELINE = """
## Hard gate 總表

| Gate  | 內容 | Stage |
| ----- | ---- | ----- |
| HG1   | a    | 0     |
| HG2   | b    | 3     |
| HG12  | c    | 4.5   |
| HG12b | d    | 4.5   |
| **HG13** | e | 1     |
"""


def test_table_rows_are_parsed_in_order():
    assert hgp.table_gates(PIPELINE) == ["HG1", "HG2", "HG12", "HG12b", "HG13"]


def test_missing_gate_is_reported():
    r = hgp.compare(PIPELINE, "- HG1 x\n- HG2/HG12 y\n- HG12b z\n")
    assert r["missing"] == ["HG13"]
    assert r["extra"] == []


def test_suffix_gate_does_not_count_as_its_parent():
    r = hgp.compare(PIPELINE, "HG1 HG2 HG12b HG13")
    assert r["missing"] == ["HG12"]


def test_unknown_number_in_thin_layer_is_extra():
    r = hgp.compare(PIPELINE, "HG1 HG2 HG12 HG12b HG13 HG99")
    assert r["missing"] == []
    assert r["extra"] == ["HG99"]


def test_every_pipeline_with_a_gate_table_is_registered():
    assert hgp.unregistered_pipelines() == []
