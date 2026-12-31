# 🎧 Taiwan Soundscape / 台灣聲景

Field recordings capturing the sounds of Taiwan — because some stories are best told through ears.

台灣的田野錄音——因為有些故事，用耳朵聽比用眼睛看更真實。

> ⚠️ **This folder is a legacy intake point — the live sound library does NOT read from here.**
> **本資料夾是早期的貢獻入口，網站不會讀取這裡的檔案。**
>
> One contribution ([PR #559](https://github.com/frank890417/taiwan-md/pull/559), thank you @iigmir!)
> followed the old instructions here and stayed invisible on the site for three months.
> This note exists so that never happens again.

## Where things actually live / 檔案真正的家

| What                        | Where                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------ |
| Audio files（音檔）         | [`public/assets/sounds/`](../../public/assets/sounds/)                               |
| Sound entries（資料）       | [`src/data/soundscape/batches/`](../../src/data/soundscape/batches/)                 |
| Curated sets（選輯）        | [`src/data/soundscape/collections.json`](../../src/data/soundscape/collections.json) |
| Field reference（欄位說明） | [`src/data/soundscape/README.md`](../../src/data/soundscape/README.md)               |
| The page（頁面）            | <https://taiwan.md/soundscape/>                                                      |

## How to Contribute / 如何貢獻

1. Record a sound you hear in Taiwan. Anything from a few seconds to about 100 seconds is fine
   （錄一段在台灣聽得到的聲音，幾秒到一百秒左右都可以）
2. Convert to `.mp3`, 128 kbps or higher, keep stereo if you recorded in stereo
   （轉成 MP3，128 kbps 以上；錄的是立體聲就保留立體聲）
3. Name the file `{city}-{location}-{sound}.mp3` (English, kebab-case)
4. Remove the location data before you submit — phones write the GPS position of
   the recording into the file, and it survives conversion to MP3
   （投稿前請先移除檔案裡的位置資訊：手機錄音會寫進當下的座標，轉成 MP3 也還在）.
   With ffmpeg: `ffmpeg -i in.mp3 -map 0:a -map_metadata -1 -c copy out.mp3`.
   We check again when we receive the file（站方收檔時會再查一次）:
   `npm run check:audio-location`
5. Put it in **`public/assets/sounds/`** and open a PR. In the PR, tell us（在 PR 裡寫下）:
   - what we are hearing, and at which second（聽到什麼、大約在第幾秒）
   - city or county, and the place name if you are happy to share it（縣市；願意的話再寫地名）
   - recording date and time, or “unknown”（錄音日期與時刻；不記得就寫不記得，不要猜）
   - what you trimmed or changed（剪過、調過什麼；沒有就寫沒有）
   - how you want to be credited, with a link if you like（署名與連結）
   - the license sentence below（下面那句授權聲明）
6. Add the entry to `src/data/soundscape/batches/community.json`, or leave it to the maintainers
   （把資料加進 `community.json`；不會寫也沒關係，維護者會補）.
   Then run `npm run check:soundscape` — it tells you which field is missing.

Not a GitHub user? Email <taiwanmd@monoame.com> with the audio file and the same details.

## License / 授權

Copy this sentence into your PR or email（請把這句話貼進 PR 或信裡）:

> I recorded this myself and release it under CC BY-SA 4.0.
> 這段聲音是我自己錄的，我同意以 CC BY-SA 4.0 釋出。

- **Your own recordings（自己錄的）**: CC BY-SA 4.0, CC BY 4.0 or CC0, your choice
  （CC BY-SA 4.0、CC BY 4.0、CC0 三選一）.
- **Someone else’s recordings（別人錄的）**: only CC0, public domain, CC BY, CC BY-SA or Taiwan’s
  Open Government Data License. Link to the original page, and copy the license and its version
  exactly as written there
  （只收 CC0、公眾領域、CC BY、CC BY-SA、政府資料開放授權；附原始頁面，授權與版本照頁面寫）.
- **We cannot take（不能收）**: anything marked NonCommercial (NC) or NoDerivatives (ND), or with no
  license stated（標示非商業、禁止改作，或沒寫授權的）.
- Entries without a confirmed license are marked “license being confirmed” and stay out of the
  curated sets（授權還沒確認的會標「授權確認中」，不進選輯）.

## Please leave out / 請不要錄進來

- Copyrighted music, broadcasts or performances（有版權的音樂、節目、表演）
- Private conversations, or people who can be identified without their consent
  （私人談話，或沒有同意、卻認得出是誰的人）
- Exact locations of protected species — county only
  （保育類動物的準確地點，寫到縣市就好）
- Ritual songs and ceremonies, unless the community has agreed
  （祭儀歌謠，除非部落或主辦者同意）

## Ideas / 想收集的聲音

The live wishlist is on the page itself: <https://taiwan.md/soundscape/> — every category
shows what we're still hoping to collect（各分類的「想收集」清單直接看頁面）。
