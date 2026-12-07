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


# ── 2026-12-07：現行通道改成 Cloudflare 寄信中繼 ───────────────────────────
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer


def _serve(code):
    class H(BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_response(code)
            self.send_header("content-length", "2")
            self.end_headers()
            self.wfile.write(b"{}")

        def log_message(self, *a):
            pass

    srv = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def _relay(monkeypatch, code):
    srv = _serve(code)
    monkeypatch.setenv("CF_MAIL_RELAY_URL", f"http://127.0.0.1:{srv.server_port}")
    monkeypatch.setenv("CF_MAIL_RELAY_KEY", "k")
    try:
        return occ.probe_cf_relay()
    finally:
        srv.shutdown()


def test_relay_ok(monkeypatch):
    assert _relay(monkeypatch, 200)["status"] == "ok"


def test_relay_rejecting_key_is_dead(monkeypatch):
    assert _relay(monkeypatch, 401)["status"] == "dead"
    assert _relay(monkeypatch, 404)["status"] == "dead"


def test_relay_5xx_is_unknown(monkeypatch):
    assert _relay(monkeypatch, 503)["status"] == "unknown"


def test_relay_missing_key_is_no_key(monkeypatch, tmp_path):
    monkeypatch.delenv("CF_MAIL_RELAY_KEY", raising=False)
    monkeypatch.setattr(occ, "CF_RELAY_KEY_PATH", tmp_path / "absent.key")
    assert occ.probe_cf_relay()["status"] == "no-key"


def test_resend_is_no_longer_probed_by_default(monkeypatch, capsys):
    # 舊版預設只量 Resend：停用的帳號會讓 dashboard 永遠亮紅燈
    monkeypatch.setenv("CF_MAIL_RELAY_KEY", "k")
    monkeypatch.setenv("CF_MAIL_RELAY_URL", "http://127.0.0.1:9")
    monkeypatch.setattr("sys.argv", ["x", "--json"])
    occ.main()
    chans = [c["channel"] for c in json.loads(capsys.readouterr().out)["channels"]]
    assert chans == ["cf-relay"]
