import importlib.util
from pathlib import Path


spec = importlib.util.spec_from_file_location(
    "fetch_portaly_supporters",
    Path(__file__).resolve().parents[1] / "scripts/tools/fetch-portaly-supporters.py",
)
portaly = importlib.util.module_from_spec(spec)
spec.loader.exec_module(portaly)


def test_duplicate_in_mail_batch_does_not_block_other_support_and_retry():
    first = {"id": "fixture-1", "gmail_message_id": "mail-1", "timestamp": "2026-12-01"}
    duplicate = {**first, "gmail_message_id": "mail-2"}
    other = {"id": "fixture-2", "gmail_message_id": "mail-3", "timestamp": "2026-12-02"}
    doc, added = portaly.merge({"transactions": []}, [first, duplicate, other])
    assert added == 2
    assert doc["transactions"] == [first, other]
    doc, added = portaly.merge(doc, [first, duplicate, other])
    assert added == 0
    assert doc["transactions"] == [first, other]


def test_mail_still_confirms_existing_admin_record_once():
    admin = {"id": "fixture-1", "via": "admin", "amount": 100}
    first = {"id": "fixture-1", "gmail_message_id": "mail-1", "amount": 200}
    duplicate = {**first, "gmail_message_id": "mail-2"}
    doc, added = portaly.merge({"transactions": [admin]}, [first, duplicate])
    assert added == 0
    assert doc["transactions"] == [
        {"id": "fixture-1", "via": "email+admin", "gmail_message_id": "mail-1", "amount": 100},
    ]
