# 粗體延伸閱讀的連結變動如何影響翻譯狀態

在主線 `6fa0c6f7121a94f651d4a468f7de3dc995589f35`，〈臺灣大百科全書〉以粗體標記延伸閱讀。實測修正兩個連結目的地會改變正文雜湊 `bodyHash`。如果只合併這兩處修改，來源提交向前推進，現有的十二份 `fresh` 譯文會被判成 `stale/body-drift`。編輯慣例接受粗體及 Markdown 標題兩種格式，`status.py` 的延伸閱讀排除規則只辨識標題格式。[案例原文](../../knowledge/Society/臺灣大百科全書.md#挑戰與爭議知識主權的新戰場) · [正文雜湊與狀態判定](../../scripts/tools/lang-sync/status.py) · [編輯慣例](../../docs/semiont/MEMORY.md)

## 量測範圍

讀取同一提交的翻譯狀態索引及其中列出的 1,526 篇母稿。找出單獨一行的粗體「延伸閱讀」及冒號變體，並對照一至四級的 Markdown「延伸閱讀」標題。每次以同一測試值替換該區域內以清單列出的簡單行內連結目的地，重新用現行 `body_hash_pure()` 計算。區域截止於下一個 Markdown 標題、粗體參考資料標記、分隔線或檔尾。每篇每種標記須只出現一次。量測以文字行為單位，未納入跨行、含括號或以引用方式定義的連結。[翻譯狀態索引](../../knowledge/_translation-status.json)

| 標記格式 | 找到標記的母稿 | 有可替換連結的母稿 | 正文雜湊改變的母稿 |
| --- | ---: | ---: | ---: |
| 粗體 | 446 | 445 | 433 |
| Markdown 標題 | 620 | 517 | 0 |

433 篇粗體案例合計替換 2,041 個連結目的地，對應同一快照內的 3,214 筆 `fresh` 譯文狀態。這是測試時會受雜湊變動影響的範圍。實際是否派工還會經過投稿 PR 和人工翻譯保護。粗體其餘 12 篇的連結已落在現行排除範圍內，其中 11 篇位於可辨識的標題區域，1 篇被腳註定義的排除範圍涵蓋。

另將這 433 篇現有的 `stale/body-drift` 記錄按母稿路徑及翻譯所記的來源提交去重。37 組讀得到舊版，30 組無法從本機 Git 讀取該路徑的舊版。37 組中沒有發現整份母稿只差粗體延伸閱讀區域的簡單連結目的地。舊版用各譯文的 `sourceCommitSha` 讀取，兩版分別用下方的連結替換方法處理後再逐字比較。

## 重跑全庫計數

在上述提交的乾淨工作區執行，輸出可與表格比對。

```bash
PYTHONPATH=scripts/tools/lang-sync python3 -B - <<'PY'
from collections import Counter
from pathlib import Path
import json
import re
from status import body_hash_pure

root = Path("knowledge")
index = json.loads((root / "_translation-status.json").read_text(encoding="utf-8"))
markers = {
    "bold": r"^\*\*延伸閱讀(?:[：:]\*\*|\*\*[：:]?)\s*$",
    "heading": r"^#{1,4}[ \t]+延伸閱讀[ \t]*$",
}
end = re.compile(r"^(?:#[#]{0,3} |\*\*參考(?:資料|來源)|---\s*$)", re.M)
link = re.compile(r"^([ \t]*[-*+]\s+\[[^\]\n]+\]\()[^\s()<>]+(\))", re.M)
counts = {label: Counter() for label in markers}

for path, article in index["byArticle"].items():
    text = (root / path).read_text(encoding="utf-8")
    original = body_hash_pure(text)
    for label, marker in markers.items():
        total = counts[label]
        heads = list(re.finditer(marker, text, re.M))
        total["found"] += bool(heads)
        if len(heads) != 1:
            continue
        start = heads[0].end()
        boundary = end.search(text, start)
        stop = boundary.start() if boundary else len(text)
        section, n = link.subn(r"\1/__test_only__/\2", text[start:stop])
        total["tested"] += bool(n)
        if n and body_hash_pure(text[:start] + section + text[stop:]) != original:
            total["changed"] += 1
            total["links"] += n
            total["fresh"] += sum(t["status"] == "fresh" for t in article["translations"].values())

print("sources:", len(index["byArticle"]))
for label, total in counts.items():
    print(label, dict(total))
PY
```

## 重現與對照

在上述提交執行下列讀取測試。固定原文，只在記憶體分別改兩個連結目的地、改用 Markdown 標題，及改一段正文作為正對照。

```bash
PYTHONPATH=scripts/tools/lang-sync python3 -B - <<'PY'
from pathlib import Path
from status import body_hash, body_hash_pure

source = Path("knowledge/Society/臺灣大百科全書.md").read_text(encoding="utf-8")

def fix_links(text):
    for title in ("維基百科", "國家文化記憶庫"):
        old = f"[{title}]({title})"
        assert text.count(old) == 1
        text = text.replace(old, f"[{title}](/technology/{title}/)")
    return text

corrected = fix_links(source)
assert body_hash_pure(source) == "sha256:37186c1b6ac0ce30"
assert body_hash_pure(corrected) == "sha256:7accf087fe88c29e"

label = "**延伸閱讀**："
assert source.count(label) == 1
heading = source.replace(label, "## 延伸閱讀")
assert body_hash(heading) != body_hash(fix_links(heading))
assert body_hash_pure(heading) == body_hash_pure(fix_links(heading))

sentence = "這是一個重要的轉折點"
assert heading.count(sentence) == 1
changed_body = heading.replace(sentence, "這是一個敘事變動測試")
assert body_hash_pure(heading) != body_hash_pure(changed_body)
PY
```
