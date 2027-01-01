"""帳號停用的 403 要算權杖問題，才會換下一把權杖。"""
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("routine_host", ROOT / "scripts/tools/routine-host/routine_host.py")
rh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rh)

# 2027-01-02 00:30 翻譯夜班實際收到的欄位
DISABLED = {
    "is_error": True,
    "num_turns": 1,
    "api_error_status": 403,
    "api_error_code": "oauth_not_allowed_for_organization",
    "result": "Your organization has disabled Claude subscription access for Claude Code · "
              "Use an Anthropic API key instead, or ask your admin to enable access",
}


class AuthClassificationTest(unittest.TestCase):
    def test_disabled_subscription_falls_back_to_next_token(self):
        replies = [(1, DISABLED), (0, {"is_error": False, "result": "done", "num_turns": 3})]

        def fake_spawn(cmd, env, left, out_path, err_path):
            rc, payload = replies.pop(0)
            out_path.write_text(json.dumps(payload), encoding="utf-8")
            err_path.write_text("", encoding="utf-8")
            return rc, False

        with tempfile.TemporaryDirectory() as tmp, \
                patch.object(rh, "find_claude", return_value="claude"), \
                patch.object(rh, "read_tokens", return_value=[(Path("a"), "x"), (Path("b"), "y")]), \
                patch.object(rh, "_spawn", side_effect=fake_spawn):
            got = rh._run_claude("p", "sonnet", 60, {}, Path(tmp), "stamp", (), {})

        self.assertEqual(got["token_trail"], "token1:auth token2:ok")
        self.assertEqual(got["status"], "ok")


if __name__ == "__main__":
    unittest.main()
