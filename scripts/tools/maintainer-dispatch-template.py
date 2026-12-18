#!/usr/bin/env python3
"""維護班派工給分身（子代理／審核 session）時用的固定模板。

為什麼（2026-12-19 immune，甦醒審核 D8 第 3 條）：
  派工說明是分身唯一讀到的規則（pr-chief 12-12 memory：「派工說明是審核班唯一讀的規則，
  漏一把尺就會被照著漏」）。2026-12-12 總管的派工說明
  （reports/pr-review-dispatch-2026-12-12.md 第 4、6 條）只寫 `--profile=ci-deploy`，
  但 MAINTAINER-PIPELINE Top 5 第 7 項寫的是兩把尺都要跑（pre-commit 另有一把，
  2026-09-23 九檔在 ci-deploy 全 hard=0、pre-commit 卻 hard=1 被擋）。是審核班自己補跑，
  才沒在合併前漏掉。規則寫在 pipeline 裡，派工時沒有人把它帶過去。

用法：
  python3 scripts/tools/maintainer-dispatch-template.py \\
      --task "審 #2214 #2233 的 ja 字形批次" --result-file /path/to/結果.md   # 印出可貼的派工文
  python3 scripts/tools/maintainer-dispatch-template.py --check 派工草稿.md   # 檢查草稿有沒有漏掉必帶的規則
  python3 scripts/tools/maintainer-dispatch-template.py --check -            # 從 stdin 讀

--check 回 0 全齊、1 有缺。必帶清單（REQUIRED）只放「漏過、而且漏的代價真實」的規則。
"""
import argparse
import sys

# (標籤, 草稿中必須出現的字串之一) ── 漏過的規則才進這張表
REQUIRED = [
    ("兩把 article-health 尺：ci-deploy", ["--profile=ci-deploy"]),
    ("兩把 article-health 尺：pre-commit", ["--profile=pre-commit"]),
    ("commit 帶路徑（git commit -- <路徑>）", [" -- <", "git commit -- ", "git commit -o", "--only"]),
    ("診斷不 checkout PR 分支", ["不 checkout", "禁 checkout", "不要 checkout"]),
    ("結果檔位置", ["結果檔"]),
]

TEMPLATE = """\
【維護班派工】{task}

你是被派來做一件小事的分身。這份派工說明是你唯一會讀到的規則，下面每一條都有人漏過。

{{{{ 最常漏的一條 }}}}
article-health 要跑兩把尺，兩把都 hard=0 才算過：
    python3 scripts/tools/article-health.py <路徑> --profile=ci-deploy
    python3 scripts/tools/article-health.py <路徑> --profile=pre-commit
ci-deploy 是 deploy CI 的尺，pre-commit 是 commit 那一刻 hook 跑的尺，兩者檢查集合不相等
（MAINTAINER-PIPELINE Top 5 第 7 項、REFLEXES #100 規則 (c)）。只跑其中一把，綠燈可能是假的。

【最近一次違反的實例（反例，照著做就是錯的）】
2026-12-12 的審核派工說明（reports/pr-review-dispatch-2026-12-12.md 第 4、6 條）只寫
`--profile=ci-deploy`。七個審核班照字面做的話，會拿到一個 pre-commit 不認的綠燈。
結果是審核班自己想起 pipeline、補跑了第二把，才沒在合併前漏掉。同類更早一次：2026-09-23
九個檔 ci-deploy 全 hard=0，commit 卻被 pre-commit 擋下（hard=1）。

【照做的規則】
1. 開工：先 `git fetch origin && git status -sb`，站在 origin/main 上量。落後就不要在舊底座上下結論。
2. 認領：動手前 `gh pr edit N --add-assignee @me`（Step 3.0），已有他人 assignee 就是別人在做，回報、不重做。
3. 量測在 main 樹上：把檔案帶進 main 樹量；不 checkout PR 分支（診斷用 `contributor-pr-heal.py --from-pr N`）。
4. 品質尺：兩把 article-health 都跑（見上面）。description 字數用 `--check=seo-meta`，不要自己 `len()` 數。
5. commit 一律帶路徑：`git commit -m "…" -- <你自己的檔>`。不 `git add .`／`git add -A`，不 `--no-verify`，
   不用裸 `git stash`（stash 堆疊所有 session 共用）。工作樹有平行寫手時 hook 會擋沒帶路徑的混合 commit。
6. 不 push main，除非派工明說。要推的修正寫進結果檔，由派工的人統一推。
7. 外部來源的查核報告（含你自己的子代）只是線索：關鍵數字與引文自己重抓原文對過再寫（REFLEXES #31）。
8. 政治立場、敏感素材、策展門檻拿不準：不要合併、不要自己決定，寫成「一題＋選項＋建議答案」放進結果檔。
9. 留言口語、少術語，只講這個 PR 的具體亮點與我們補了什麼；共同建議放結果檔，不逐 PR 重複。
10. 時間到就照實寫狀態，不硬合；等 CI 用 Monitor，不要前景 sleep。

【結果檔】{result_file}
每個項目一列：結論（MERGED／OPEN／CLOSED）、一句理由、你推了什麼、兩把尺的結果（分開寫 ci-deploy 與 pre-commit）、
要派工的人決定的題目、LESSONS 候選。最後一則訊息只說結果檔路徑與一句總結。
"""


def render(task: str, result_file: str) -> str:
    body = TEMPLATE.replace("{{{{ 最常漏的一條 }}}}", "【最常漏的一條】")
    return body.format(task=task, result_file=result_file)


def check(text: str):
    missing = []
    for label, needles in REQUIRED:
        if not any(n in text for n in needles):
            missing.append(label)
    return missing


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--task", default="<一句話：要分身做什麼、範圍是哪幾個 PR／檔>")
    ap.add_argument("--result-file", default="<結果檔的絕對路徑>")
    ap.add_argument("--check", metavar="FILE", help="檢查一份派工草稿有沒有漏掉必帶規則（- 讀 stdin）")
    args = ap.parse_args(argv)

    if args.check:
        text = sys.stdin.read() if args.check == "-" else open(args.check, encoding="utf-8").read()
        missing = check(text)
        if missing:
            print("❌ 派工草稿漏了：")
            for m in missing:
                print(f"   - {m}")
            print("   直接用模板：python3 scripts/tools/maintainer-dispatch-template.py --task … --result-file …")
            return 1
        print("✅ 派工草稿含全部必帶規則")
        return 0

    print(render(args.task, args.result_file))
    return 0


if __name__ == "__main__":
    sys.exit(main())
