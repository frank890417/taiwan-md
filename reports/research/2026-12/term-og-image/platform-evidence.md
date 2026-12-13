# og:image platform research (fetched 2026-12-14)

Bottom line: no platform's official doc says SVG is accepted for og:image. Facebook lists only jpeg/gif/png; Discord lists png/gif/jpg/jpeg/webp/avif; X (legacy, via secondary quote) says SVG not supported. Google Search lists SVG for `<img src>` but that is about image indexing, not the og:image thumbnail. Safest: a 1200x630 PNG or JPG, under 1 MB, absolute https URL, plus og:image:width/height. The new filename or ?v= trick is the universal cache bust.

## Table

| Platform         | (a) SVG as og:image                                                                              | (b) Formats listed                                 | (c) Dimensions                                                                                                                   | (d) Size limit                            | (e) Cache / refresh                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Facebook / Meta  | Undocumented (SVG not mentioned; formats list excludes it)                                       | image/jpeg, image/gif, image/png                   | min 200x200; recommended >=1200x630; 1.91:1; 600x315 for large card                                                              | 8 MB                                      | Cached by image URL. New URL to update. Sharing Debugger triggers a scrape (official "Scrape Again" button text not found on the pages I opened)                         |
| LINE             | No official doc found                                                                            | No official doc found                              | No official doc found (third parties just repeat Facebook's 1200x630)                                                            | No official doc found                     | Page Poker (poker.line.naver.jp) reported by 2022 blog: paste URL, tick Clear Cache. NOT verified by me (DNS lookup failed from my sandbox). No official doc found       |
| Threads          | No official doc found                                                                            | No official doc found                              | No official doc found                                                                                                            | No official doc found                     | Meta's crawler page does not mention Threads. Only a third-party support page says Threads uses the Facebook scraper and Scrape Again refreshes both. Treat as inference |
| X / Twitter      | Secondary sources say NOT supported ("SVG was not supported"); current official page unreachable | JPG, PNG, WEBP, GIF (first frame only for GIF)     | ~2:1; min 300x157 (secondary); max 4096x4096                                                                                     | 5 MB                                      | Cache about 7 days per secondary source; Card Validator preview removed 2022 per blog. No current official doc found                                                     |
| Discord          | Undocumented (SVG not mentioned; list excludes it)                                               | png, gif, jpg, jpeg, webp, avif                    | declare og:image:width/height; no min/ratio given                                                                                | No per-image limit; 50 MB total fetch     | ~30 minutes; add ?v=2 to the shared URL to see changes now                                                                                                               |
| Slack            | Undocumented; third parties say PNG/JPG/GIF only                                                 | No official list found (secondary: PNG/JPG/GIF)    | No official doc found                                                                                                            | No official doc found (secondary: 5 MB)   | Official robots page: responses cached globally ~30 min. Change URL / wait                                                                                               |
| Telegram         | No official doc found                                                                            | No official doc found                              | No official doc found                                                                                                            | No official doc found                     | @WebpageBot refresh (via secondary sources only); changing the image URL is the common fallback; user reports of it failing                                              |
| iMessage / Apple | Undocumented (SVG not mentioned)                                                                 | none listed                                        | images >=900 px wide; <150 px wide may be ignored or shown as icon; icons square >=108 px                                        | main page 1 MB; all resources total 10 MB | No cache doc in TN3156                                                                                                                                                   |
| Google Search    | Mixed: SVG is listed for `<img src>` in Google Images; the og:image section names no formats     | BMP, GIF, JPEG, PNG, WebP, SVG, AVIF (for img src) | og:image section: no min size; avoid extreme aspect ratios; Discover: >=1200 px wide, 16:9, >300,000 px, max-image-preview:large | none stated                               | Recrawl; no forced refresh                                                                                                                                               |

## Per-platform notes with sources and quotes

### 1. Facebook / Meta

- https://developers.facebook.com/docs/sharing/webmasters/images/ : "The minimum allowed image dimension is 200 x 200 pixels." / "Use images that are at least 1200 x 630 pixels for the best display on high resolution devices." / "The size of the image file must not exceed 8 MB." / "Try to keep your images as close to 1.91:1 aspect ratio as possible". SVG not mentioned on that page.
- Same page, cache: "We cache all images referenced based on each image's URL" and "Use a new URL for the new image".
- https://developers.facebook.com/docs/sharing/webmasters/ : "MIME type of the image. One of `image/jpeg`, `image/gif` or `image/png`". Also "Images are cached based on the URL and won't be updated unless the URL changes." Debugger: "The debugger also triggers a scrape of your page". The page did not use the words "Scrape Again"; it links to an "Updating Objects" guide I did not open.
- https://developers.facebook.com/docs/sharing/webmasters/web-crawlers : facebookexternalhit "gathers, caches, and displays information about the app or website". Names Facebook, Instagram, Messenger, not Threads.
- Sources disagree: the images page lists no formats; the /webmasters/ page limits to jpeg/gif/png. Neither mentions SVG.

### 2. LINE

- No official doc found for formats, size, or SVG.
- Page Poker: only third-party. https://israynotarray.com/en/misc/2022/03/04/clear-line-link-preview-cache-with-page-poker/ (2022-03-04) gives http://poker.line.naver.jp/ and: "Paste your URL, pick the locale and region, and check Clear Cache". https://hackmd.io/@A-Min-Design/BJjeU3OuY also lists https://poker.line.naver.jp/ under clearing the LINE cache. My own fetch of poker.line.naver.jp failed with ENOTFOUND, so "exists today" is unverified from here.
- https://israynotarray.com/en/misc/2026/05/14/force-refresh-social-og-cache-with-v-1-query-string/ (2026-05-14): "LINE / Slack / Telegram have never published official numbers" for cache duration; recommends ?v=1 as the workaround.

### 3. Threads

- No Meta doc on Threads link previews found. https://developers.facebook.com/docs/sharing/webmasters/web-crawlers does not mention Threads.
- Third-party only: https://support.trueanthem.com/hc/en-us/articles/47073083161876--Threads-Missing-or-Incorrect-Image (surfaced in search; I did not open the page, so snippet only) says Threads uses the same technology as Facebook and Scrape Again refreshes both. Inference, not a documented fact.

### 4. X / Twitter

- Official pages on docs.x.com / developer.x.com returned 402 or 404 to my fetcher (developer.x.com/en/docs/... 402; docs.x.com/... 404; developer.twitter.com/cards/... returned only a stub). I could NOT open an official page that states image specs.
- Secondary: https://kb.theseoframework.com/kb/twitter-cards-and-x-sharing/ : "JPG, PNG, WEBP, and GIF were supported." / "Images had to be under 5MB." / "SVG was not supported." / "X documented a seven-day cache window." (past tense: the article treats the old docs as retired).
- A search summary of dev.twitter.com legacy docs reports 5 MB, ~2:1, min 300x157 and SVG unsupported. I did not see that page's text myself. Another source said X Help Center lists only GIF/JPEG/PNG while the API lists WEBP (search summary, unverified).
- Card Validator removed 2022 per https://israynotarray.com/en/misc/2026/05/14/force-refresh-social-og-cache-with-v-1-query-string/ ("X's Card Validator pulled the preview function in 2022").
- Disagreement: aspect ratio 2:1 (legacy docs) vs 1.91:1 / 16:9 (guides).

### 5. Discord

- https://docs.discord.com/developers/link-previews/overview.md : "Supported formats are .png, .gif, .jpg, .jpeg, .webp, and .avif." / "Without them, Discord fetches the image to measure it." (about og:image:width/height) / "Discord caches previews for about 30 minutes." / refresh: share the URL "with a new query string, such as ?v=2". Page does not mention SVG.
- No credible official statement that SVG is not rendered; the claim comes from third parties (see below).

### 6. Slack

- https://api.slack.com/robots : "Responses to these requests are cached globally across the service for around 30 minutes." Slackbot-LinkExpanding reads part of each page via HTTP Range headers to collect "oEmbed and Twitter Card/Open Graph tags". Image fetching: "This robot is used to fetch and cache images posted into Slack channels." (Slack-ImgProxy).
- https://docs.slack.dev/messaging/unfurling-links-in-messages/ : classic unfurl "crawls the URL, looks for common OpenGraph and X (formerly known as Twitter) Card metadata". No format/size/cache info on that page.
- The medium.com Slack developer blog ("Everything you ever wanted to know about unfurling") returned 403, so I could not verify it. The "re-unfurl after ~30 min" claim is supported only by the robots page cache line.
- Secondary (dev.to checklist, via search snippet): PNG/JPG/GIF, 5 MB, HTTPS; first 32 KB of page. Not official.

### 7. Telegram

- No official doc found on image types or size. core.telegram.org/api/web-page returned "page not found"; core.telegram.org/bots/webapps does not mention link previews in the portion I read.
- @WebpageBot refresh: third-party only (https://support.wix.com/en/article/updating-your-pages-link-preview-image-in-telegram; Telegram bug tracker threads such as https://bugs.telegram.org/c/61650/26 note the docs do not specify size or format limits). I did not open the bot itself.

### 8. iMessage / Apple

- https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages (TN3156, republished from TN2444 on 2024-04-30; read via Apple's JSON feed): "Images should be at least 900 pixels in width." / "Images less than 150 pixels in width may be ignored or presented as icons." / "The total size of associated resources (icons, images, and videos, etc) is limited to 10 MB." / "The main resource located at the previewed link is limited to 1 MB." / "Icons should be square, at least 108 pixels per side." / "Avoid text in preview images." No format list, no SVG mention, no cache mention. Doc also says "These recommendations are guidelines only."
- Note: the title "Ensure the best experience for rich links" was not found; TN3156 is the doc.

### 9. Google Search

- https://developers.google.com/search/docs/appearance/google-images : section "Specify a preferred image with metadata": "Specify the og:image meta tag." and "Specify the schema.org primaryImageOfPage property with a URL or ImageObject." Also "Avoid using an image with an extreme aspect ratio" and "Use a high resolution, if possible." No min size stated there. Formats: "Google Search supports images referenced in the src attribute of img in the following file formats:" list includes SVG (BMP, GIF, JPEG, PNG, WebP, SVG, AVIF). That list is about `<img>`, so it does not prove SVG works as an og:image/thumbnail. Inference only.
- https://developers.google.com/search/docs/appearance/google-discover : "At least 1200 px wide" / "Enabled by the max-image-preview:large setting" / "Use either schema.org markup or the og:image meta tag to specify a large image". Also 16:9 and more than 300,000 total pixels; avoid logos and text-heavy images (summarised by the fetcher, not quoted).
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag : max-image-preview "large": "A larger image preview, up to the width of the viewport, may be shown." (none / standard also defined). The page does not mention 1200 px.

## Third-party SVG tests (weak evidence)

1. https://meta.discourse.org/t/svg-logo-not-showing-up/177535 (Jan 2021): Dhruvi Butti: "We used svg instead of png so it was not working." Fixed by switching to PNG. Platform not stated beyond Discourse.
2. https://tionosulis.github.io/posts/svg-og-image-social-media/ : appeared in search; claims social platforms do not render SVG og:image and recommends PNG. My direct fetch returned 404 twice, so I only have the search-engine summary. Not verified.
3. Search summaries (not opened) also point to a WordPress.org support thread where Facebook rejected SVG featured images and a meta.discourse.org thread "Open graph image not displaying unsupported media type". Not verified.
   No test found that systematically tried SVG across all nine platforms.

## Points of disagreement or uncertainty

- X: aspect 2:1 vs 1.91:1; formats (WEBP) differ between sources; no live official page opened.
- Google: SVG is in the img-src format list, but the Discover/og:image guidance is silent; the SVG-for-thumbnail question is inference.
- Facebook: images page gives no format list; /webmasters/ page limits to jpeg/gif/png.
- LINE Page Poker: existence supported by 2022 blogs, but not by official doc and not reachable from my sandbox.
