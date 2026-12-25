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

| What                  | Where                                                              |
| --------------------- | ------------------------------------------------------------------ |
| Audio files（音檔）   | [`public/assets/sounds/`](../../public/assets/sounds/)             |
| Sound entries（資料） | [`src/data/soundscape-data.ts`](../../src/data/soundscape-data.ts) |
| The page（頁面）      | <https://taiwan.md/soundscape/>                                    |

## How to Contribute / 如何貢獻

1. Record a sound that represents Taiwan (30 seconds – 2 minutes)
2. Convert to `.mp3` format (128kbps or higher)
3. Name the file `{city}-{location}-{sound}.mp3` (English, kebab-case)
4. Remove the location data before you submit — phones write the GPS position of
   the recording into the file, and it survives conversion to MP3
   （投稿前請先移除檔案裡的位置資訊：手機錄音會寫進當下的座標，轉成 MP3 也還在）.
   With ffmpeg: `ffmpeg -i in.mp3 -map 0:a -map_metadata -1 -c copy out.mp3`.
   We check again when we receive the file（站方收檔時會再查一次）:
   `npm run check:audio-location`
5. Put it in **`public/assets/sounds/`** and open a PR — mention the location,
   what we're hearing, and how you'd like to be credited
6. Maintainers will wire the entry into `src/data/soundscape-data.ts`
   (or add it yourself if you're comfortable with TypeScript — six languages welcome)

Not a GitHub user? Email <taiwanmd@monoame.com> with the audio file and location description.

## Guidelines / 規範

- **Length**: 30 seconds – 2 minutes
- **Format**: MP3, 128kbps+
- **Content**: Natural or cultural sounds (no copyrighted music)
- **License**: By contributing, you agree to release under the project's open license

## Ideas / 想收集的聲音

The live wishlist is on the page itself: <https://taiwan.md/soundscape/> — every category
shows what we're still hoping to collect（各分類的「想收集」清單直接看頁面）。
