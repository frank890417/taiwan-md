"""
test_outbound_channel_check.py — scripts/tools/outbound-channel-check.py

四種讀數不可以互相借用符號（REFLEXES #85）：服務拒絕才是 dead；沒有 key 與
連不上是「量不到」，不能亮燈，也不能印成 ok。分類案例取自 2026-11-29 對
Resend 的實測回應（停用的 key 回 403 suspended_api_key，亂寫的 key 回 400
validation_error）。
"""
import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location(
    "outbound_channel_check", ROOT / "scripts/tools/outbound-channel-check.py"
)
occ = importlib.util.module_from_spec(spec)
spec.loader.exec_module(occ)


def test_2xx_is_ok():
    assert occ.classify_resend(200, "") == "ok"


def test_send_only_key_is_alive():
    # 只能寄信的 key 讀不了 /domains，但服務認得它
    assert occ.classify_resend(401, "restricted_api_key") == "ok"


def test_suspended_and_invalid_are_dead():
    assert occ.classify_resend(403, "suspended_api_key") == "dead"
    assert occ.classify_resend(400, "validation_error") == "dead"
    assert occ.classify_resend(401, "") == "dead"


def test_transient_is_unknown_not_dead():
    assert occ.classify_resend(None, "") == "unknown"
    assert occ.classify_resend(503, "") == "unknown"
    assert occ.classify_resend(429, "rate_limit_exceeded") == "unknown"


def test_missing_key_is_no_key(monkeypatch, tmp_path):
    monkeypatch.delenv("RESEND_API_KEY", raising=False)
    monkeypatch.setattr(occ, "RESEND_KEY_PATH", tmp_path / "absent.key")
    r = occ.probe_resend()
    assert r["status"] == "no-key"
    assert r["http"] is None
