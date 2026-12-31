---
title: "桂綸鎂 — 獨立查核（d-006）"
type: "research"
status: "done"
last_updated: 2026-12-25
---

# 桂綸鎂 — 獨立查核（d-006）

查核者不是作者。原有 58 條腳註都用 WebFetch 打開對過：支持 38 條，改過 20 條，刪除 0 條，打不開 0 條。另新增 1 條（腳註 59）。

WebFetch 是由小模型摘原句，不是整頁原文。沒有跑 `quotecheck.py`：它裡面用 curl 抓網頁，這個環境擋 curl。

| 編號 | 網址                                                                                      | 結果 | 說明                                                                                                                      |
| ---- | ----------------------------------------------------------------------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 1    | <https://www.cna.com.tw/news/amov/202203310325.aspx>                                      | 改過 | 頁面沒有「記者會」，改成「公布入圍名單時」；攔她的是楊雅喆的同事，對                                                      |
| 2    | <https://www.wowlavie.com/article/ae1400331>                                              | 改過 | 頁面只寫《聖誕玫瑰》入圍，沒寫獎項，加掛腳註 21（連三屆入圍最佳女主角）                                                   |
| 3    | <https://www.gvm.com.tw/article/17167>                                                    | 改過 | 「舊的框框、很不適應」頁面沒有，改用原句「又回到被禁錮的環境裡」                                                          |
| 4    | <https://taiwancinema.bamid.gov.tw/Film/FilmContent/?ContentUrl=12080>                    | 支持 | 正文對得到                                                                                                                |
| 5    | <https://n.yam.com/Article/20120731467491>                                                | 支持 | 正文對得到                                                                                                                |
| 6    | <https://www.marieclaire.com.tw/entertainment/news/16115>                                 | 改過 | 頁面沒有「拍攝初期」，改成「拍戲的時候」；其餘五男五女、十二次、超過三分鐘都對                                            |
| 7    | <https://tkutimes.tku.edu.tw/dtl.aspx?no=27316>                                           | 支持 | 正文對得到                                                                                                                |
| 8    | <https://star.ettoday.net/news/1058766>                                                   | 改過 | 「本來就是粉絲」改成她說的「也算是半個歌迷」；延伸閱讀的「電話是他打的」改掉（助理先打來，再換周杰倫講）                  |
| 9    | <https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture%5FObject&id=621917>               | 支持 | 正文對得到                                                                                                                |
| 10   | <https://www.thepaper.cn/newsDetail%5Fforward%5F30160023>                                 | 改過 | 補上說這話的是周杰倫本人、NG 的是四手聯彈那場戲；韓國翻拍版首映日頁面沒寫，只有「截至 2 月 10 日」的人次                  |
| 11   | <https://www.cna.com.tw/news/amov/201503250142.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 12   | <https://www.businesstoday.com.tw/article/category/154685/post/200709130033/>             | 支持 | 正文對得到                                                                                                                |
| 13   | <https://www.taipeitimes.com/News/feat/archives/2007/11/02/2003385956>                    | 支持 | 正文對得到                                                                                                                |
| 14   | <https://www.cna.com.tw/news/firstnews/201809160014.aspx>                                 | 支持 | 正文對得到                                                                                                                |
| 15   | <https://www.taipeitimes.com/News/feat/archives/2010/05/14/2003472940>                    | 支持 | 正文對得到                                                                                                                |
| 16   | <https://www.taipeitimes.com/News/feat/archives/2012/12/31/2003551389>                    | 改過 | 頁面寫的是解嚴前夕的動盪，不是「經過解嚴」，已改；「再到新世紀」刪除                                                      |
| 17   | <https://persona-media.com/interview-director-yang-ya-jhe>                                | 支持 | 正文對得到                                                                                                                |
| 18   | <https://www.marieclaire.com.tw/entertainment/news/8674>                                  | 支持 | 正文對得到                                                                                                                |
| 19   | <https://star.ettoday.net/news/131629>                                                    | 支持 | 正文對得到                                                                                                                |
| 20   | <https://news.pts.org.tw/article/228548>                                                  | 支持 | 正文對得到                                                                                                                |
| 21   | <https://ent.ltn.com.tw/news/breakingnews/1120494>                                        | 支持 | 正文對得到                                                                                                                |
| 22   | <https://www.cna.com.tw/news/firstnews/201411225016.aspx>                                 | 支持 | 正文對得到                                                                                                                |
| 23   | <https://www.berlinale.de/en/2014/programme/20143347.html>                                | 改過 | 頁面寫停職後去當工廠保全、五年後才再發生命案，順序已改；頁面沒寫她演哪個角色，那句改掛腳註 25                             |
| 24   | <https://www.chinatimes.com/realtimenews/20140223000803-260507>                           | 改過 | 「上班」改成「體驗工作」（描述、概覽一起改）；「外套」改成「衣服」                                                        |
| 25   | <https://cciitw.pixnet.net/blog/posts/8193287423>                                         | 支持 | 正文對得到                                                                                                                |
| 26   | <https://www.taipeitimes.com/News/feat/archives/2014/02/19/2003583842>                    | 支持 | 正文對得到                                                                                                                |
| 27   | <https://www.cna.com.tw/news/amov/201506300304.aspx>                                      | 改過 | 頁面沒寫導演是誰，加掛腳註 30（有郭承衢）                                                                                 |
| 28   | <https://www.cna.com.tw/news/amov/201610240167.aspx>                                      | 改過 | 「對中央社形容」改成宣傳這部片時的說法；引語對                                                                            |
| 29   | <https://www.marieclaire.com.tw/entertainment/story/27050>                                | 改過 | 「回去當學生」是作者的評語，刪除；其餘都對                                                                                |
| 30   | <https://www.cna.com.tw/news/amov/201609160091.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 31   | <https://www.mirrormedia.mg/story/amp/20171124ent001>                                     | 改過 | 「2017 年的動畫」頁面沒寫，刪除年份；補上哭著唱的是嫁到國外那段。頁面寫配「少女時期」，腳註 32 寫配女主角，正文只寫林淑琪 |
| 32   | <https://www.cna.com.tw/news/firstnews/201811175010.aspx>                                 | 支持 | 正文對得到                                                                                                                |
| 33   | <https://www.gvm.com.tw/article/69945>                                                    | 支持 | 正文對得到                                                                                                                |
| 34   | <https://www.marieclaire.com.tw/entertainment/story/46720>                                | 支持 | 正文對得到                                                                                                                |
| 35   | <https://screendaily.com/cannes-qanda-diao-yinan-on-the-wild-goose-lake-/5139565.article> | 支持 | 正文對得到                                                                                                                |
| 36   | <https://www.cna.com.tw/news/amov/202012260087.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 37   | <https://www.gvm.com.tw/article/76448>                                                    | 改過 | 「拍不成」頁面沒標是誰說的，原文歸給張耀升，改成遠見雜誌的說法                                                            |
| 38   | <https://www.mirrormedia.mg/story/20201211ent003>                                         | 改過 | 「碰到同樣的問題」改成「被問到同樣的問題」；引語都對                                                                      |
| 39   | <https://www.mirrormedia.mg/story/20200930ent026>                                         | 支持 | 正文對得到                                                                                                                |
| 40   | <https://www.cna.com.tw/news/firstnews/202009305004.aspx>                                 | 支持 | 正文對得到                                                                                                                |
| 41   | <https://www.cna.com.tw/news/amov/202209200285.aspx>                                      | 改過 | 頁面沒有角色名，林怡姍加掛新腳註 59                                                                                       |
| 42   | <https://www.cna.com.tw/news/amov/202210110114.aspx>                                      | 改過 | 報紙是主持人帶來的兩份，一份批評、一份稱讚，已寫清楚                                                                      |
| 43   | <https://www.cna.com.tw/news/amov/202309140387.aspx>                                      | 改過 | 頁面沒有角色名，改成「這個角色」，補上第 58 屆                                                                            |
| 44   | <https://www.chinatimes.com/realtimenews/20151111001011-261101>                           | 支持 | 正文對得到                                                                                                                |
| 45   | <https://www.cna.com.tw/news/amov/202210170133.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 46   | <https://e-info.org.tw/node/78930>                                                        | 支持 | 正文對得到                                                                                                                |
| 47   | <https://www.cna.com.tw/news/firstnews/201611200152.aspx>                                 | 支持 | 正文對得到                                                                                                                |
| 48   | <https://star.ettoday.net/news/636759>                                                    | 支持 | 正文對得到                                                                                                                |
| 49   | <https://www.cna.com.tw/news/amov/202205040366.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 50   | <https://n.yam.com/Article/20240902652518>                                                | 改過 | 「兩部是跨國合作」是作者自己數的，刪除數字；引語都對                                                                      |
| 51   | <https://www.gvm.com.tw/article/115441>                                                   | 支持 | 正文對得到                                                                                                                |
| 52   | <https://star.setn.com/news/1722173>                                                      | 支持 | 正文對得到                                                                                                                |
| 53   | <https://www.cna.com.tw/news/amov/202511200411.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 54   | <https://www.cna.com.tw/news/amov/202601190310.aspx>                                      | 支持 | 正文對得到                                                                                                                |
| 55   | <https://ent.ltn.com.tw/news/breakingnews/5649788>                                        | 支持 | 正文對得到                                                                                                                |
| 56   | <https://stars.udn.com/star/story/10090/8782406>                                          | 支持 | 正文對得到                                                                                                                |
| 57   | <https://www.cna.com.tw/news/amov/202406300190.aspx>                                      | 改過 | 頁面沒寫播出頻道，腳註說明的「公視播出」改成「公視的」                                                                    |
| 58   | <https://www.wowlavie.com/article/260026658>                                              | 支持 | 正文對得到                                                                                                                |
| 59   | <https://www.marieclaire.com.tw/entertainment/tvshow/67439>                               | 新增 | 新增，支持林怡姍與台南北上（網址會轉到 beauty-school 子網域，內容相同）                                                   |

## 配圖候選

五個檔案頁都重開過，作者、日期、授權與研究紀錄相符。前三張（武昌街、羅東文化工場、ELLE 2025）可用；PlayIN 截圖（授權未審查）與《台北追緝令》劇照（權利人不清楚）剔除。
