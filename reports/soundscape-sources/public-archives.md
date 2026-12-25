# 聲景來源：公部門與文化典藏，以及原有 28 個聲音的授權查證

查證日期：2026-12-25

## 結論

- **新收的聲音：0 個，離 25 個的目標差 25 個。** 對外查詢的第一步就沒有權限，當時可用空間約 20 GiB，也低於 25G 的下載門檻，所以沒有打開任何典藏頁，也沒有下載。`public-archives.json` 沒有建立。
- **原有的 28 個：9 個查得到授權依據，19 個查不到。** 查不到的在 `community.json` 標成 `unverified`，檔案沒有刪、頁面沒有動，也不算進 100 個。
- 這次只查了 git 紀錄。PR 的討論串、大禾音樂官網和其他公開頁面都還沒看，所以「查不到」的意思是 repo 裡沒有依據，不代表作者沒有同意過。

## 新收部分的統計

| 項目           | 結果                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------ |
| 來源與授權分布 | 無，0 個                                                                                         |
| 新增音檔容量   | 0 MB                                                                                             |
| 不收的清單     | 無，沒有看到任何候選，不能寫成「找過但不合格」                                                   |
| 還沒查的來源   | 國家文化記憶庫、政府資料開放平臺、文化部與各博物館、縣市政府、客委會、原民會、林業與國家公園單位 |

## 授權怎麼判

專案的內容授權是 CC BY-SA 4.0，寫在 `README.md` 的 License 一節。聲景的投稿說明 `assets/sounds/README.md` 從第一筆投稿（460c0bb6fc，2026-03-19）起就有這一句：「By contributing, you agree to release under the project's open license」。逐一打開每筆投稿當時的版本，兩處文字都在。

因此，錄音者自己投稿的標 `CC-BY-SA-4.0`。這是從投稿條款推得的授權，投稿者沒有另外逐檔聲明。由站方代為加入、又沒有留下同意紀錄的，標 `unverified`。

## 查證表

| 檔案                                                            | 地點                     | 頁面署名      | 紀錄                                                                            | 授權         | 依據                                                                         |
| --------------------------------------------------------------- | ------------------------ | ------------- | ------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| `taipei-nangang-garbage-truck-melody-maidens-prayer.mp3`        | 台北南港                 | x1001000      | [PR #138](https://github.com/frank890417/taiwan-md/pull/138)                    | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `new-taipei-banqiao-garbage-truck-melody-fur-elise.mp3`         | 新北板橋                 | yuweichen1008 | [PR #203](https://github.com/frank890417/taiwan-md/pull/203)                    | unverified   | 錄音者對不上：同一筆提交的表格寫 @x1001000，提交者與頁面署名是 yuweichen1008 |
| `taichung-dali-street-and-automobile.mp3`                       | 台中大里                 | iigmir        | [PR #559](https://github.com/frank890417/taiwan-md/pull/559)                    | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `taichung-dali-bin-lorry-melody-fur-elise.mp3`                  | 台中大里                 | iigmir        | [PR #1441](https://github.com/frank890417/taiwan-md/pull/1441)                  | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `taichung-taiping-politician-greeting.mp3`                      | 台中太平                 | iigmir        | [PR #1441](https://github.com/frank890417/taiwan-md/pull/1441)                  | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `taichung-dadu-711-buying-drink.mp3`                            | 台中大肚                 | iigmir        | [PR #1579](https://github.com/frank890417/taiwan-md/pull/1579)                  | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `taichung-north-familymart-buying-drink.mp3`                    | 台中北區                 | iigmir        | [PR #2009](https://github.com/frank890417/taiwan-md/pull/2009)                  | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `taichung-south-taichung-south-hoshinchun-truck.mp3`            | 台中南區                 | iigmir        | [PR #2009](https://github.com/frank890417/taiwan-md/pull/2009)                  | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `taichung-west-changyiantong-truck.mp3`                         | 台中南屯                 | iigmir        | [PR #2009](https://github.com/frank890417/taiwan-md/pull/2009)                  | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `mrt-soundscape-xingtian-temple-worship.mp3`                    | 行天宮                   | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-ximending-tattoo-parlor.mp3`                    | 西門町                   | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-dihua-street-lunar-new-year-shopping.mp3`       | 迪化街                   | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-taipei-101-new-year-countdown.mp3`              | 台北 101                 | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-cks-memorial-hall-pigeons-flying.mp3`           | 中正紀念堂               | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-cks-memorial-hall-camera-shutters.mp3`          | 中正紀念堂               | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-daan-forest-park-ducks.mp3`                     | 大安森林公園             | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-dahu-park-lake-water.mp3`                       | 大湖公園                 | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-xiaobitan-birdsong.mp3`                         | 小碧潭                   | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-tamsui-buying-squid.mp3`                        | 淡水                     | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-miramar-cinema.mp3`                             | 美麗華                   | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-sanmin-bookstore-page-flipping.mp3`             | 三民書局                 | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-beimen-post-office-mailing.mp3`                 | 北門郵局                 | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-zhongshan-station-power-drill.mp3`              | 中山站                   | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `mrt-soundscape-zhongshan-junior-high-station-announcement.mp3` | 中山國中站               | 大禾音樂      | [commit 03c7e7bd67](https://github.com/frank890417/taiwan-md/commit/03c7e7bd67) | unverified   | 只有站方提交紀錄寫「大禾音樂 2018」，沒有來源頁、授權文字或同意紀錄          |
| `taichung-green-museumbrary-crickets.mp3`                       | 台中綠美圖               | bugnimusic    | [PR #41](https://github.com/frank890417/taiwan-md/pull/41)                      | CC-BY-SA-4.0 | 錄音者本人投稿，投稿當時的聲景說明已寫明投稿即同意以專案授權釋出             |
| `fugui-cape-ocean-waves.mp3`                                    | 新北石門・富貴角公園步道 | Perry Su      | [commit b1ec970192](https://github.com/frank890417/taiwan-md/commit/b1ec970192) | unverified   | 站方代為加入，提交紀錄只寫作者是遊戲音效設計師，沒有授權文字或同意紀錄       |
| `fugui-cape-birds-insects.mp3`                                  | 新北石門・富貴角公園步道 | Perry Su      | [commit b1ec970192](https://github.com/frank890417/taiwan-md/commit/b1ec970192) | unverified   | 站方代為加入，提交紀錄只寫作者是遊戲音效設計師，沒有授權文字或同意紀錄       |
| `erpingding-trail-birds-insects.mp3`                            | 新北石門・二坪頂登山步道 | Perry Su      | [commit b1ec970192](https://github.com/frank890417/taiwan-md/commit/b1ec970192) | unverified   | 站方代為加入，提交紀錄只寫作者是遊戲音效設計師，沒有授權文字或同意紀錄       |

## 要由哲宇決定的

1. **大禾音樂的 15 個。** 03c7e7bd67（2026-03-31）只加了檔案和文章段落，沒有說檔案怎麼來。最初署名是 `DaheMusic`，同一天由 e133a7032e 改成「大禾音樂」並連到官網。如果手上有當時的同意訊息，補上日期和授權範圍就能改標；沒有的話，需要向對方確認。
2. **Perry Su 的 3 個。** 情形相同，缺作者同意以哪種授權釋出的紀錄。
3. **板橋〈給愛麗絲〉1 個。** 要確認錄音者是 yuweichen1008 還是 x1001000。表格那格可能是從上一列複製時沒改到，這是推測。

## 使用前要留意的內容

這些不影響錄音本身的授權判斷，但還沒有人逐段聽過：

- 兩個便利商店錄音可能錄到店內播放的音樂或廣播，也可能錄到結帳對話。
- 三個選舉錄音有參選人或宣傳車的聲音。南屯那個還錄到小孩哭和媽媽安撫，屬於可辨識的私人對話，是否續留要一起決定。南區與南屯兩個檔名含人名拼音，和頁面不點名參選人的做法不一致。
- 垃圾車的兩首曲子，詞曲年代已久；垃圾車播放的那個編曲版本由誰製作，沒有查。

## 資料欄位的處理

- 地點、描述和原有各語言文字照搬 `soundscape-data.ts`。北區、南區、南屯三個原本就只有中英文，沒有補譯。
- 錄音日期沿用原資料。捷運計畫的 15 個都寫 2018-03，但跨年倒數和買年貨不會發生在三月，這兩個改填 `null`；其餘 13 個的 2018-03 也沒有找到依據，可能是發布或製作時間。
- 板橋那個的日期與時間取自檔案內的拍攝時間（2026-03-23 19:15，台灣時間）。其他檔案沒有可靠的錄音時間，填 `null`。
- 座標只給得出地標的 15 個，是約略位置，精度填 `approx`，沒有對過線上地圖；已用站內的鄉鎮界線檔核對縣市與行政區。只知道行政區、分店不明或步道位置不確定的，座標填 `null`。
- `peaks` 由 ffmpeg 解成 8 kHz 單聲道後，平均切 96 段取最大振幅，再以該檔最大值為 100 換算。它只能看單一檔案的起伏，不能拿來比較檔案之間的音量。
- `unverified` 的 `licenseUrl` 與 `verifiedAt` 都填 `null`。

## 原有音檔的規格

28 個都能完整解碼，長度與 ffprobe 相符，合計 20.3 MB。五個超過新檔的上限，這次照規定沒有重新轉檔：

| 檔案                                         | 大小    | 長度     |
| -------------------------------------------- | ------- | -------- |
| `fugui-cape-ocean-waves.mp3`                 | 3.14 MB | 78.6 秒  |
| `fugui-cape-birds-insects.mp3`               | 2.62 MB | 65.3 秒  |
| `taichung-north-familymart-buying-drink.mp3` | 2.41 MB | 100.3 秒 |
| `erpingding-trail-birds-insects.mp3`         | 1.99 MB | 49.7 秒  |
| `taichung-dadu-711-buying-drink.mp3`         | 1.70 MB | 70.8 秒  |

## 接下來

要先有對外查詢的權限和 25G 以上的可用空間，才能補新收的部分。補的時候一併看 PR 41、138、203、559、1441、1579、2009 的討論，以及大禾音樂的公開頁面。
