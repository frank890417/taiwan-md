"""Tier 6 直連 Anthropic backend（backends/anthropic.py）：不打真的 API，urlopen 換成假的。

2026-12-07 改 Haiku 5.5、走 Ultra 方案每月 Console API 額度時加的：
- 回應先有 thinking block 也只收 text；送 effort=low、不送 temperature；max_tokens 有下限（探針給 64）
- 額度用完（HTTP 400 credit balance is too low）→ BackendUnavailable，訊息帶得到 dispatcher 認得的字樣
- stop_reason=refusal → BackendRefusal（不是「空輸出」）
"""
import importlib.util
import inspect
import io
import json
import sys
import urllib.error
from pathlib import Path

import pytest

LANG_SYNC = Path(__file__).resolve().parents[1] / "scripts" / "tools" / "lang-sync"
sys.path.insert(0, str(LANG_SYNC))

from backends import anthropic as A  # noqa: E402
from backends._base import BackendRefusal, BackendUnavailable  # noqa: E402

_spec = importlib.util.spec_from_file_location("babel_dispatch_for_anthropic_test", LANG_SYNC / "babel-dispatch.py")
DISPATCH = importlib.util.module_from_spec(_spec)
sys.modules["babel_dispatch_for_anthropic_test"] = DISPATCH
_spec.loader.exec_module(DISPATCH)

LONG_TEXT = "Taiwan's night markets are part of everyday life. " * 5


class _Resp(io.BytesIO):
    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False


@pytest.fixture
def backend(monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-ant-test-not-real")
    return A.AnthropicBackend()


def _fake_urlopen(monkeypatch, response=None, error=None):
    sent = {}

    def fake(req, timeout=None):
        sent["body"] = json.loads(req.data)
        sent["headers"] = dict(req.headers)
        if error is not None:
            raise error
        return _Resp(json.dumps(response).encode())

    monkeypatch.setattr(A.urllib.request, "urlopen", fake)
    return sent


def test_default_is_haiku_55_with_low_effort_and_no_sampling(backend, monkeypatch):
    sent = _fake_urlopen(monkeypatch, {
        "stop_reason": "end_turn",
        "content": [{"type": "thinking", "thinking": "", "signature": "x"},
                    {"type": "text", "text": LONG_TEXT}],
    })
    assert backend.translate("sys", "user") == LONG_TEXT
    body = sent["body"]
    assert body["model"] == "claude-haiku-5-5"
    assert body["output_config"] == {"effort": "low"}
    assert body["max_tokens"] == 32000
    for k in ("temperature", "top_p", "top_k", "thinking"):
        assert k not in body
    assert body["messages"][-1]["role"] == "user"  # 不 prefill


def test_small_max_tokens_gets_floor(backend, monkeypatch):
    sent = _fake_urlopen(monkeypatch, {"stop_reason": "end_turn", "content": [{"type": "text", "text": LONG_TEXT}]})
    backend.translate("sys", "user", max_tokens=64)  # translate.py --health-check 的探針
    assert sent["body"]["max_tokens"] == 1024


def test_haiku_45_override_gets_no_effort(monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", "sk-ant-test-not-real")
    b = A.AnthropicBackend(model="claude-haiku-4-5-20251001")
    sent = _fake_urlopen(monkeypatch, {"stop_reason": "end_turn", "content": [{"type": "text", "text": LONG_TEXT}]})
    b.translate("sys", "user")
    assert "output_config" not in sent["body"]  # Haiku 4.5 收到 effort 會 400


def test_credit_out_is_unavailable_and_dispatcher_recognises_it(backend, monkeypatch):
    body = ('{"type":"error","error":{"type":"invalid_request_error","message":"Your credit balance is too low '
            'to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits."}}')
    err = urllib.error.HTTPError(A.API_URL, 400, "Bad Request", {}, io.BytesIO(body.encode()))
    _fake_urlopen(monkeypatch, error=err)
    with pytest.raises(BackendUnavailable) as ei:
        backend.translate("sys", "user")
    msg = str(ei.value)
    # dispatcher 只看 translate.py 印出來的字：本 run 停派 Tier 6、而且不記成這篇文章的難篇帳
    assert any(m in msg for m in DISPATCH.CREDIT_OUT_MARKERS)
    assert "credit balance is too low" in inspect.getsource(DISPATCH.process_task)  # CAPACITY_FAIL_MARKERS（函式內）


def test_credit_out_survives_translate_py_stdout_window(backend, monkeypatch):
    """dispatcher 只讀 translate.py 印的那行 `❌ {err[:400]}`（11-18 曾因截 120 字讀不到 402）。
    走真的 TranslationCascade，確認額度用完的字樣落在前 400 字裡。"""
    tspec = importlib.util.spec_from_file_location("translate_for_anthropic_test", LANG_SYNC / "translate.py")
    T = importlib.util.module_from_spec(tspec)
    sys.modules["translate_for_anthropic_test"] = T
    tspec.loader.exec_module(T)
    body = ('{"type":"error","error":{"type":"invalid_request_error","message":"Your credit balance is too low '
            'to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits."}}')
    err = urllib.error.HTTPError(A.API_URL, 400, "Bad Request", {}, io.BytesIO(body.encode()))
    _fake_urlopen(monkeypatch, error=err)
    with pytest.raises(T.CascadeExhausted) as ei:
        T.TranslationCascade([backend]).translate("sys", "user")
    window = str(ei.value)[:400]
    assert any(m in window for m in DISPATCH.CREDIT_OUT_MARKERS), window


def test_refusal_stop_reason(backend, monkeypatch):
    _fake_urlopen(monkeypatch, {"stop_reason": "refusal", "stop_details": {"type": "refusal", "category": "cyber"},
                                "content": []})
    with pytest.raises(BackendRefusal):
        backend.translate("sys", "user")
