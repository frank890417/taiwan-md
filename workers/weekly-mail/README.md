# taiwanmd-weekly-mail

週報寄信中繼（2026-12-07）。Resend 帳號 2026-11 被停用後，週報改走 Cloudflare Email Service。
做法跟墨雨官網聯絡表單 Worker 相同：Worker 持有 `send_email` binding，呼叫端只需要一把共用密鑰。

- `POST /send`：`{to, bcc?, reply_to?, subject, html, text}`，帶 `Authorization: Bearer <密鑰>`。寄件人固定，收件人合計 ≤ 50。
- `GET /health`：帶密鑰回 200，不寄信。`scripts/tools/outbound-channel-check.py` 每天探一次。
- 呼叫端：`scripts/tools/send-email-resend.py`（預設傳輸）。密鑰在 `~/.config/taiwan-md/credentials/cf-mail-relay.key`。

## 部署與還原

```bash
cd workers/weekly-mail
npx wrangler deploy
# 密鑰（不印出）：
tr -d '\n' < ~/.config/taiwan-md/credentials/cf-mail-relay.key | npx wrangler secret put RELAY_SECRET
node --test test/relay.test.mjs
```

還原成 Resend：`send-email-resend.py --transport resend`（要有可用的 Resend key；目前帳號被停用）。
刪除中繼：`npx wrangler delete taiwanmd-weekly-mail`。首次部署版本 `2133fe7c-6e84-4fda-83bb-e586ab500daf`（2026-12-07）。

## 已知限制（要哲宇決定的）

- **寄件網域借用 `mail.course.monolab.world`**（Cloudflare 帳號上唯一啟用寄件的網域）。收件人看到的寄件人是
  `weekly@mail.course.monolab.world`，不是 `@taiwan.md`。要改成 `@taiwan.md`：在 Cloudflare 對 taiwan.md 執行
  `wrangler email sending enable taiwan.md`（會加 SPF／DKIM 的 DNS 記錄；taiwan.md 目前留有 Resend 的 DKIM／SPF，
  可能要先清），然後改 `wrangler.jsonc` 的 `MAIL_FROM_ADDRESS` 重新部署。
- Cloudflare Email Service 的定位是交易信，不是群發。訂閱者 BCC 約 17–20 人，每週一封，量小；
  但 10/26 Resend 就是在一次 BCC 20 人群發後被停用，同類風險在這裡也存在。
- 對任意收件人寄信是否受方案限制**沒有驗**：Cloudflare 文件寫「Workers Free 只能寄給帳號內驗證過的目的地位址，Workers Paid 才能寄任意收件人」，另對未驗證收件人有每日額度（新帳號保守）。測試信只寄給哲宇本人，沒有對真實訂閱者試過。週日首次真寄若 502，回報裡會帶 `E_*` 原因。
