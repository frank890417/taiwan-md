# 工程審查七項驗收

以 `c1453a84a6` 為修前版本。指定暫存位置回傳 `No such file or directory`，原審查報告未能保存。以下案例依任務摘要獨立重現。

| 項目 | 修前重現 | 修後結論 |
| --- | --- | --- |
| 1. 多筆推送的比較起點 | 起點不存在時離開碼為 `0`，只印 `knowledge/People/example.md`，漏掉前一筆 `src/component.ts`。 | 起點不可用時回非零。工作流實測 `code=true`，照跑工程檢查。可取回起點時列出兩筆變更，只改文章的 PR 仍輸出 `code=false`。 |
| 2. 舊部署覆蓋新版 | 用本機 Git 倉庫及模擬部署命令，讓新版先跑，舊版隨後通過既有守門。最後生效 `old`。 | 保留串行鎖。取得鎖後查 `main`，有更新的網站提交便跳過舊版建置與部署。重播最後生效 `new`。測到只多 App 改動仍可建，讀不到 `main` 則失敗。 |
| 3. 正文圖片誤判為註釋 | 跳脫、行內程式碼或圍欄程式碼裡的 `<!--` 跟正文裡較晚的 `-->` 誤配，漏掉中間圖片的缺檔。 | 四種字面開頭都不吞正文圖片。真正的 HTML 註釋仍不計圖片，跨行遮罩保留行號。 |
| 4. 後備讀信同批重複編號 | 合成資料 `[fixture-1, fixture-1, fixture-2]` 在第二筆回 `KeyError: 'fixture-1'`。 | 一次新增兩個編號，重跑新增零筆。測到信仍可補既有後台紀錄的來源，保留後台原值。 |
| 5. 來源權重精度 | 驗證接受 `0.625`，評分也讀 `0.625`，表格卻顯示 `0.6`。 | 表格顯示 `0.625`。現行來源名單格式與 `SOURCES.md` 兩張表通過比對。 |
| 6. 右欄測試接入工程 CI | 契約工作沒有執行 `citation-score.test.mjs` 與 `cite-grade.test.mjs`。 | 兩支測試已掛上 `contracts`。用 CI 的 Node 22.23.4 跑該步，`# tests 11`、`# pass 11`、`# fail 0`。 |
| 7. 詞條核准清單觸發工程 CI | PR 與主線推送的路徑篩選都缺 `data/terminology-article-review.json`。 | 兩種事件都納入該檔。既有工程流程會重產詞條資料並跑型別檢查。 |

## 實際輸出

```text
修前回歸案例：13 failed, 64 passed in 2.41s
修後受影響的 Python 測試（Python 3.12.6、pytest 9.1.1）：93 passed in 4.28s
右欄 Node 測試：# tests 11 / # pass 11 / # fail 0
actionlint 1.7.12（兩份工作流）：exit 0，無輸出
bash -n: OK (changed-files.sh, deploy-revision.sh)
✅ data/sources/registry.json：格式通過，網域 160 筆，SOURCES.md 兩張表一致
```

```text
修前 new: mock deploy called
修前 old: mock deploy called
修前：最後生效的版本=old
修後 new: [deploy-revision] main 沒有更新的網站版本，繼續建置
修後 new: mock deploy called
修後 old: [deploy-revision] 這次不是 main 上最新的網站版本，跳過建置與部署
修後：最後生效的版本=new
```

## 遠端驗收

公開 GitHub API 回傳 `main` 為 `c1453a84a6b7c0c301f918a46e1bb31288f2ca15`。最新兩條工作流的紀錄都早於修補。

```text
Engineering contracts: c5c87a099dccf820827a4f43eeadfce968a58f87 completed success
Deploy to Cloudflare: c1453a84a6b7c0c301f918a46e1bb31288f2ca15 completed success
```

[工程檢查紀錄](https://github.com/frank890417/taiwan-md/actions/runs/52995714320) · [部署紀錄](https://github.com/frank890417/taiwan-md/actions/runs/53002129014)

待合併後，比對遠端兩條工作流的 `head_sha` 與合入版本，確認工程檢查的 `contracts` 及 Cloudflare 部署步驟成功。部署守門在建置前查一次主線，讓已開始的工作跑完。使用舊版工作流的重跑不會經過這道守門。

`git diff --exit-code c1453a84a6 -- knowledge/` 回傳 `0`，無輸出。要還原修補，可執行 `git revert 33d532d901`。若合併時改了提交識別碼，請使用合入的修補提交。
