"""model_tag.py — 譯文 frontmatter `translatedBy`／`patchedBy` 的值：`<provider>:<模型全名>`。

不用 backend.name：OpenRouter 那邊的 name 把 `:free` 用 rstrip 剝，會連模型名尾端的字母一起
吃掉；ollama 的 name 只有「ollama」，看不出是哪個模型。讀不到模型就回 None，欄位不寫，不猜。
"""
from __future__ import annotations


def model_tag(backend) -> str | None:
    caps = getattr(backend, "CAPABILITIES", None)
    model = getattr(caps, "model", None)
    if not model:
        return None
    provider = getattr(caps, "provider_kind", None) or getattr(backend, "name", "")
    return f"{provider}:{model}" if provider else str(model)
