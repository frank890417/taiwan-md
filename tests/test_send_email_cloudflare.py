"""
test_send_email_cloudflare.py — 週報寄信預設走 Cloudflare Worker（2026-12-07，Resend 帳號被停用後）

用本機假 Worker 驗：payload 形狀、BCC 分批、失敗判紅（含「200 但 ok 不是 true」）、
沒金鑰 exit 2、--dry-run 不連網。舊版（只有 Resend 傳輸）沒有 --transport、
也不會打到假 Worker，這些測試在舊版會紅。
"""
import json
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts/tools/send-email-resend.py"


class FakeWorker(BaseHTTPRequestHandler):
    calls = []
    mode = "ok"

    def do_POST(self):
        n = int(self.headers.get("content-length", 0))
        FakeWorker.calls.append(
            {"path": self.path, "auth": self.headers.get("authorization"), "body": json.loads(self.rfile.read(n))}
        )
        if FakeWorker.mode == "ok":
            code, out = 200, {"ok": True, "id": "mid-1"}
        elif FakeWorker.mode == "fail502":
            code, out = 502, {"ok": False, "error": "E_DAILY_LIMIT_EXCEEDED"}
        else:  # 200 但不是 ok:true（例如中間層回的錯誤頁）
            code, out = 200, {"ok": False}
        data = json.dumps(out).encode()
        self.send_response(code)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *a):
        pass


@pytest.fixture()
def worker():
    FakeWorker.calls, FakeWorker.mode = [], "ok"
    srv = HTTPServer(("127.0.0.1", 0), FakeWorker)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{srv.server_port}"
    srv.shutdown()


def run(tmp_path, url, *extra, key="test-relay-key", home=None):
    md = tmp_path / "r.md"
    md.write_text("# 週報\n\n內文 [連結](/about)\n")
    env = {"PATH": "/usr/bin:/bin", "HOME": str(home or tmp_path), "CF_MAIL_RELAY_URL": url}
    if key:
        env["CF_MAIL_RELAY_KEY"] = key
    return subprocess.run(
        [sys.executable, str(SCRIPT), "--to", "me@example.test", "--subject", "S", "--markdown", str(md), *extra],
        capture_output=True, text=True, env=env,
    )


def test_default_transport_posts_to_worker(tmp_path, worker):
    r = run(tmp_path, worker, "--reply-to", "me@example.test")
    assert r.returncode == 0, r.stderr
    (c,) = FakeWorker.calls
    assert c["path"] == "/send" and c["auth"] == "Bearer test-relay-key"
    assert c["body"]["to"] == ["me@example.test"] and c["body"]["reply_to"] == "me@example.test"
    assert "https://taiwan.md/about" in c["body"]["html"]  # 相對連結仍轉絕對
    assert "bcc" not in c["body"]
    assert "test-relay-key" not in r.stderr + r.stdout  # 金鑰不外洩


def test_bcc_is_chunked_by_40(tmp_path, worker):
    bcc = ",".join(f"u{i}@example.test" for i in range(85))
    r = run(tmp_path, worker, "--bcc", bcc)
    assert r.returncode == 0, r.stderr
    assert [len(c["body"].get("bcc", [])) for c in FakeWorker.calls] == [40, 40, 5]


@pytest.mark.parametrize("mode", ["fail502", "ok_false"])
def test_failure_is_red(tmp_path, worker, mode):
    FakeWorker.mode = mode
    assert run(tmp_path, worker).returncode == 1


def test_missing_key_exits_2(tmp_path, worker):
    r = run(tmp_path, worker, key=None)
    assert r.returncode == 2 and not FakeWorker.calls


def test_dry_run_makes_no_request(tmp_path, worker):
    r = run(tmp_path, worker, "--dry-run", str(tmp_path / "o.html"), key=None)
    assert r.returncode == 0 and not FakeWorker.calls
    assert (tmp_path / "o.html").exists()
