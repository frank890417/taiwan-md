---
title: 'Doanh nghiệp Đài Loan: MediaTek'
description: 'Khi còn học tại trường trung học ở Cao Hùng, Thái Minh Giới (Tsai Ming-jie) rất thích xem các trận boxing nghiệp dư. Sau này, ông dùng hình ảnh "Nhà vô địch quyền Anh một thời" để nhắc nhở đồng nghiệp rằng: nếu dòng sản phẩm quá đơn điệu, hôm nay có thể thắng nhưng ngày mai sẽ bị thay thế. Năm 1997, ông dẫn dắt đội ngũ đa phương tiện của UMC thành lập MediaTek, trỗi dậy hai lần nhờ chip ổ đĩa quang và điện thoại nhái, nhưng đến năm 2018, thị phần chip di động toàn cầu lại giảm xuống còn 11%. Năm 2020, công ty đã vượt qua Qualcomm và vẫn giữ vị trí số một tính đến quý 3 năm 2026, tuy nhiên mảng điện thoại chỉ chiếm 37% doanh thu; trận đấu tiếp theo sẽ nằm ở chip AI cho trung tâm dữ liệu.'
date: 2026-03-25
image: '/article-images/economy/mediatek-headquarters-hsinchu-2022.webp'
imageCredit: 'CURSKA / Wikimedia Commons'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:MEdiaTek%E6%9C%AC%E7%A4%BE.jpg'
category: 'Economy'
tags:
  [
    'Kinh tế',
    'Doanh nghiệp',
    'Bán dẫn',
    'Thiết kế chip',
    'Thiết kế IC',
    'MediaTek',
  ]
subcategory: '企業列傳'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-25
lastHumanReview: false
researchReport: 'reports/research/2026-12/n-58.md'
readingTime: 12
curation: 'incubating'
translatedFrom: 'Economy/台灣企業：聯發科技.md'
sourceCommitSha: '049076ae9b'
sourceContentHash: 'sha256:3a90e00121c8edc1'
sourceBodyHash: 'sha256:1495be681ba89f7c'
translatedAt: '2026-12-26T12:07:41.626781+00:00'
translatedBy: 'ollama:gemma4:26b'
---

> **Tóm tắt trong 30 giây:** MediaTek tách ra từ UMC vào năm 1997, bắt đầu với chip ổ đĩa quang, sau đó cung cấp gần như trọn bộ công nghệ cho các nhà máy sản xuất điện thoại nhỏ tại Thâm Quyến, đổi lại danh hiệu "Cha đẻ của dòng điện thoại nhái". Trong kỷ nguyên 4G, thị phần toàn cầu của hãng từng giảm xuống còn 11%, nhưng đến quý 3 năm 2020, nhờ phân khúc điện thoại tầm trung, hãng đã vượt qua Qualcomm. Tính đến quý 3 năm 2026, MediaTek vẫn là nhà cung cấp chip điện thoại có lượng xuất xưởng lớn nhất, song mảng điện thoại chỉ chiếm 37% doanh thu. Cùng năm đó, NVIDIA đã chi 3,5 tỷ USD để đăng ký mua trái phiếu chuyển đổi của hãng, và dòng chip AI trung tâm dữ liệu đầu tiên của MediaTek cũng bắt đầu được xuất xưởng.

Khi còn học tại trường Trung học Cao Hùng, Thái Minh Giới (Mark Tsai) rất thích xem các trận đấu quyền anh nghiệp dư thỉnh thoảng được tổ chức tại nhà thi đấu của trường. Vào năm thứ hai đại học khi chuyển sang khoa Điện tử tại Đại học Quốc gia Đài Loan, ông còn tham gia đội bóng bầu dục với lý do: "Dáng người tôi gầy yếu, nên muốn tăng cường thể chất". Nhiều năm sau, khi đã trở thành ông chủ của một công ty thiết kế chip, ông dùng câu chuyện này để đưa ra một lý thuyết mang tên "Thế hệ võ sĩ quyền anh": Một công ty thành công nhờ một sản phẩm duy nhất, nếu vì thế mà lơ là, không tiếp tục tìm kiếm sản phẩm tiềm năng tiếp theo, thì vinh quang sẽ nhanh chóng qua đi[^1].

Lý thuyết này áp dụng cho toàn bộ ngành công nghiệp: Một công ty thiết kế mới khởi nghiệp tạo ra được một sản phẩm tốt thì rất dễ trở thành "võ sĩ quyền anh" ngay lập tức, nhưng nếu rào cản gia nhập không được nâng cao, các tân vương khác cũng sẽ nhanh chóng xuất hiện[^2]. Trên võ đài điện thoại di động, MediaTek sau này đã từng đảm nhận cả hai vai trò đó.

## Một loại chip đồ họa không bán được nổi một chiếc

Khi Viện Nghiên cứu Công nghệ Công nghiệp (ITRI) cử hơn 40 kỹ sư sang Mỹ học hỏi công nghệ tại RCA, Thái Minh Giới (Cai Ming-jie) khi đó đang ở Mỹ đã quyết định trở về nước để tham gia dự án này, trở thành một trong năm kỹ sư chuyên trách thiết kế chip. Ông cùng thế hệ với Tào Hưng Thành (曹興誠, Morris Chang) — người sau này điều hành UMC — đều từng làm việc 6 năm tại ITRI và 13 năm tại UMC[^3]. Bộ phận thiết kế chip do ông dẫn dắt vào thời điểm các "ông lớn" đúc wafer đang tranh giành ngôi đầu vốn không mấy nổi bật; _Mirror Media_ sau này đã mô tả nơi đó là một "bộ phận lạnh lẽo không ai ngó ngàng tới"[^4].

![Chip hình vuông có in chữ M và mã hiệu MT1199E trên bảng mạch màu xanh lá](/article-images/economy/mediatek-mt1199e-optical-drive-chip.webp)
_Chip MediaTek MT1199E trên bảng mạch ổ đĩa quang CyberDrive CD526D. Ảnh: [© Raimond Spekking / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CyberDrive%5FTechnology%5FCD526D%5F-%5Fboard%5F-%5FMediaTek%5FMT1199E-9605.jpg), CC BY-SA 4.0_

Đội ngũ đa phương tiện từng nếm trải một thất bại thảm hại. Thái Minh Giới cho biết, họ từng phát triển chip đồ họa, nhưng vì có quá nhiều đối thủ cạnh tranh nên đó là sản phẩm duy nhất trong lịch sử UMC không bán được nổi dù chỉ một chiếc. Đội ngũ đã rút ra một bài học xương máu: "Chỉ cần xếp thứ tư trở xuống, chắc chắn sẽ bị đào thải!". MediaTek được thành lập vào tháng 5 năm 1997, và toàn bộ đội ngũ đều đến từ bộ phận đa phương tiện. Trước đó, bộ phận này chưa tạo ra được mấy sản phẩm ngôi sao nên không được giới bên ngoài kỳ vọng[^5].

Sản phẩm đầu tiên mà công ty mới lựa chọn là chip cho ổ đĩa quang. Thái Minh Giới nhớ lại, ý tưởng lúc bấy giờ là "tránh xa CPU một chút", vì tầm ảnh hưởng của Intel trong lĩnh vực đó là quá lớn[^6]. Thị trường này trước đây nằm trong tay các đại gia Nhật Bản và một số ít nhà sản xuất Mỹ, Đài Loan không có đối thủ cạnh tranh[^5]. Công ty OAK của Mỹ chiếm phần lớn thị trường chip, nhưng họ chỉ có bộ giải mã (decoder) ở phía trước; do đó MediaTek đã bắt tay vào nghiên cứu phát triển chip Servo ở phía trước, tung ra loại chip chuyên dụng tích hợp ba trong một[^7].

Khi bước chân vào địa bàn của người khác, các vụ kiện tụng cũng theo sau. Chỉ hai tháng sau khi MediaTek thành lập, OAK đã đệ đơn kiện lên Ủy ban Thương mại Quốc tế Hoa Kỳ (ITC), cáo buộc chip điều khiển ổ đĩa quang của UMC cùng năm công ty Đài Loan khác vi phạm bằng sáng chế. Vào tháng 9 năm 1999, ITC phán quyết MediaTek không vi phạm. OAK tiếp tục kháng cáo, và đến tháng 5 năm 2001, ba thẩm phán của Tòa phúc thẩm Liên bang đã nhất trí kết luận rằng chip điều khiển CD-ROM của MediaTek không vi phạm bằng sáng chế của OAK[^8]. Câu chuyện vẫn chưa dừng lại ở đó. Năm 2004, MediaTek lại vướng vào các vụ kiện tụng về bằng sáng chế với công ty Zoran của Mỹ và OAK; mãi đến tháng 1 năm 2006, các bên mới đạt được thỏa thuận hòa giải, lúc này OAK đã là công ty con của Zoran. MediaTek đã phải trả 55 triệu USD tiền mặt, và trong 30 tháng tiếp theo, họ phải trả thêm khoản phí bản quyền lên tới tối đa 30 triệu USD dựa trên doanh số bán các sản phẩm liên quan[^9].

Đến tháng 7 năm 2001, MediaTek đã chiếm lĩnh 60% thị phần chip CD-ROM, bỏ xa Toshiba, Shinpo và OAK ở phía sau[^10]. Vào ngày 23 cùng tháng, cổ phiếu của công ty niêm yết với giá NT$278, tăng kịch trần ngay trong ngày đầu tiên và trở thành "vua cổ phiếu"[^11].

## 「Những ông lớn này căn bản sẽ không thèm để mắt tới」

Trước khi niêm yết, Thái Minh Giới (Cai Ming-jie) đã bắt đầu chuẩn bị cho sản phẩm tiếp theo. Vào cuối năm 1999, ông đã đích thân ra mặt để chiêu mộ Từ Chí Cường (Xu Zhiqiang), người chuyên làm chip băng tần cơ sở (baseband) cho điện thoại di động từ công ty Rockwell của Hoa Kỳ. Bộ phận chip điện thoại di động đến năm 2002 mới chính thức đi vào hoạt động, do Từ Chí Cường đảm nhiệm chức vụ Tổng giám đốc[^12].

Theo trích dẫn từ các nhân viên cũ trên tờ 《Mirror Media》 (Kính Chuản), Thái Minh Giới đã yêu cầu Từ Chí Cường phải thâm nhập vào hai "ông lớn" điện thoại di động thời bấy giờ là Nokia và Motorola. Từ Chí Cường phản bác rằng: 「Nếu không có công nghệ độc đáo và là lựa chọn duy nhất, những ông lớn này căn bản sẽ không thèm để mắt tới, và cũng chẳng có lợi nhuận gì đâu.」[^13]

Việc thuyết phục các nhà sản xuất thương hiệu Trung Quốc cũng không hề dễ dàng. Trong một báo cáo về điện thoại nhái tại Thâm Quyến do Viện Nghiên cứu Kinh tế Châu Á thuộc Tổ chức Xúc tiến Thương mại Nhật Bản xuất bản, tác giả Phan Cửu Đường (Pan Jiutang) và các cộng sự đã viết rằng, sau khi MediaTek sản xuất chip điện thoại di động vào năm 2003, những nhà sản xuất có nền tảng kỹ thuật như Wave (Ba Đạo), Xiaxin (Hạ Tân) đã không tin tưởng vào hiệu năng và chất lượng của nó. Trong khi đó, các xưởng nhỏ lại thiếu công nghệ để thiết kế cả một chiếc điện thoại chỉ từ một con chip[^14].

Chính vì vậy, MediaTek đã thực hiện một giải pháp hoàn chỉnh hơn so với các đối thủ nước ngoài, bằng cách cung cấp cho khách hàng trọn gói bao gồm chip, phần mềm và thiết kế tham chiếu (reference design). Công ty còn thành lập liên doanh tại Đài Loan là công ty thiết kế điện thoại di động Đạt Trí (Dazhi) để bán trực tiếp các bo mạch chủ đã hoàn thiện nhằm làm mẫu cho người khác xem. Vào năm 2003, nếu dùng chip nước ngoài để làm một chiếc điện thoại thường mất từ 6 đến 9 tháng, thậm chí là 12 tháng, thì các công ty liên doanh như Đạt Trí thường chỉ mất từ 3 đến 4 tháng, tối đa là 6 tháng[^14].

Khi số lượng người dùng tăng lên, bản thân giải pháp cũng trở nên tốt hơn. Tại Trung Quốc có khoảng 500 công ty thiết kế điện thoại di động với quy mô nhất định, hầu hết đều sử dụng nền tảng của MediaTek. Khi gặp vấn đề, họ phải tìm đến các kỹ sư của MediaTek để được hỗ trợ, nhờ đó kết quả khắc phục lỗi (debug) được tích lũy lại, giúp thế hệ chip tiếp theo trưởng thành nhanh hơn. Việc các kỹ sư nhảy việc giữa các công ty khác nhau cũng mang những thành quả này đi khắp nơi. Nếu các công ty nhỏ không muốn trả khoản phí bản quyền khoảng NT$6.4 triệu (tương đương 200.000 USD), họ sẽ tìm đến thị trường đen hoặc mua chip từ các đối tác đã có bản quyền, chỉ là họ sẽ không nhận được sự hỗ trợ trực tiếp từ MediaTek[^15].

## Điện thoại tại Hoa Cường Bắc rẻ như rau củ ngoài chợ

Khi rào cản gia nhập thị trường giảm xuống, những người làm điện thoại cũng thay đổi: trong cùng một hệ thống, có những nhà máy lớn với hàng ngàn nhân viên và sản lượng xuất xưởng hàng chục triệu chiếc mỗi năm, nhưng cũng có những xưởng nhỏ chỉ có hai ba người với sản lượng vài vạn chiếc mỗi năm. Một mẫu điện thoại mới từ khi lập dự án đến khi ra mắt thị trường chỉ mất từ 2 đến 3 tháng, khiến số vốn đọng trong hàng hóa cũng giảm theo[^16].

Vào tháng 2 năm 2009, tờ 《Digital Age》 (Kỷ nguyên Số) đã mô tả các trung tâm thương mại điện tử tại Hoa Cường Bắc, Thâm Quyến như sau: điện thoại được rao bán "như rau củ ngoài chợ", và nền tảng cho dòng máy nhái (shanzhai) chắc chắn chính là MediaTek[^17]. Tờ 《Money Weekly》 cũng ghi lại một danh hiệu khác của công ty này là "cha đẻ của dòng máy nhái"[^18]. Báo cáo về Thâm Quyến nói trên đã trích dẫn số liệu từ Chứng khoán Nomura, cho thấy chip điện thoại của MediaTek có sản lượng xuất xưởng là 3 triệu con vào năm 2004 và đạt tới 500 triệu con vào năm 2010[^14]. Vào tháng 10 năm 2009, tờ 《Commercial Times》 (Công Thương Thời Báo) viết rằng, 70% lợi nhuận của công ty đến từ bộ phận truyền thông không dây; bộ phận vốn là nhỏ nhất vào thời điểm đó nay đã trở thành nguồn lợi nhuận lớn nhất của MediaTek[^12].

Trong ấn tượng thông thường, MediaTek chiến thắng nhờ giá rẻ. Tuy nhiên, khi nhìn lại lịch sử này vào năm 2019, tờ 《Next Magazine》 (Kim Châu Kanban) lại có cách viết khác: thời điểm đó, hiệu năng chip 2.5G của hãng tương đương với các đối thủ và giá cả cũng không hề rẻ hơn, sự khác biệt nằm ở giải pháp thiết kế chuẩn (reference design) theo mô hình "tất cả trong một". Công ty đã có lúc chiếm lĩnh hơn 40% thị phần chip điện thoại toàn cầu. Trong cùng bài báo đó, nhà đầu tư Trình Chính Hoa (Cheng Zheng-hua) nhận định rằng, ngoài mô hình thiết kế chuẩn, việc MediaTek có thể đánh bại nhiều nhà máy chip Âu Mỹ trong kỷ nguyên 2.5G còn là nhờ họ đã đảo lộn văn hóa chủ lưu của ngành điện tử lúc bấy giờ[^19].

> **📝 Ghi chú của người biên tập**
> Dòng máy nhái thường bị coi là "lịch sử đen tối" của MediaTek. Nhưng nếu nhìn từ góc độ khách hàng, thứ mà họ thực sự bán chính là thời gian: các xưởng nhỏ mua được những thiết kế đã được người khác sửa lỗi, giúp họ tiết kiệm được vài tháng phát triển. Nếu chỉ dùng từ "rẻ" để giải thích thì sẽ không lý giải được tại sao vào năm 2009, trong số mười thương hiệu điện thoại hàng đầu Trung Quốc, bao gồm cả Bird (Bo Wei) và Lenovo, đều áp dụng giải pháp này ([Báo cáo của Phan Cửu Đường và các cộng sự](https://www.ide.go.jp/library/English/Publish/Reports/Jrp/pdf/156_ch1.pdf)).

Tiền thì kiếm được, nhưng danh tiếng lại là chuyện khác. Một nhân viên cũ chia sẻ với 《Mirror Media》: "Dù sao máy nhái cũng là hàng mô phỏng, nên sau khi kiếm được khoản tiền lớn, danh tiếng không được tốt cho lắm, Chủ tịch Thái (Thái Minh Giới) cũng cảm thấy danh hiệu 'máy nhái' không mấy vẻ vang."[^13]

## Một thỏa thuận của Qualcomm đã cắt đứt nguồn cung cho các xưởng sản xuất hàng nhái

Năm 2009, Qualcomm và MediaTek đã đạt được một thỏa thuận. MediaTek có thể bán chip điện thoại mà không cần trả phí bản quyền, nhưng khách hàng mua chip phải có được giấy phép từ Qualcomm trước. Đối với những nhà sản xuất không có được giấy phép, đặc biệt là đông đảo các xưởng sản xuất hàng nhái (shanzhai), MediaTek sẽ không được phép xuất hàng. Qualcomm còn thành lập một đội ngũ để nghiên cứu mô hình thiết kế mẫu (reference design) của MediaTek, và ngay năm sau đã tung ra nền tảng thiết kế tham chiếu của riêng mình[^20].

Đến cuối năm 2010, cuộc chiến về giá cũng bắt đầu nổ ra. Từ chỗ chiếm gần 80% thị trường Trung Quốc, MediaTek phải đối mặt với hai đối thủ mới là Morningstar và Spreadtrum. Trong đó, Spreadtrum chuyên tấn công vào phân khúc thị trường 2G giá rẻ với mức báo giá chỉ bằng 80% so với MediaTek. Thái Minh Giới (Cai Ming-jie) không chỉ đích thân đi tìm kiếm khách hàng mà còn thực hiện hai đợt giảm giá liên tiếp vào tháng 10 và tháng 11[^21].

Đối thủ Morningstar sau đó đã được MediaTek mua lại. Vào ngày 22 tháng 6 năm 2012, hai công ty đã cùng nhau công bố kế hoạch thâu tóm công khai. Nhà phân tích Lâm Tông Huy (Lin Zong-hui) của DIGITIMES Research khi đó chỉ ra rằng, sự cạnh tranh về giá giữa Morningstar và các nhà sản xuất Trung Quốc đã khiến tỷ suất lợi nhuận của các công ty có mức lợi nhuận cao như MediaTek phải đối mặt với thử thách[^22]. Hai bên cũng là đối thủ trong mảng chip tivi; theo ước tính từ các báo cáo thời điểm đó, sau khi sáp nhập, họ sẽ chiếm gần 70% thị phần chip tivi toàn cầu[^23]. Bộ Thương mại Trung Quốc đã thông qua thương vụ này vào tháng 8 năm 2013, kèm theo điều kiện là một phần hoạt động kinh doanh của hai bên phải duy trì sự độc lập[^24]. Các hạn chế này chỉ được dỡ bỏ vào đầu năm 2018, và lúc đó MediaTek mới đẩy nhanh quá trình hợp nhất[^25].

Cùng thời điểm đó, MediaTek đã chuyển sang dùng hiệu năng chip để trực tiếp thách thức Qualcomm. Năm 2013, công ty tung ra chip điện thoại 3G tám nhân; những thương hiệu đầu tiên áp dụng là Lenovo, ZTE và Coolpad — đều là các thương hiệu chính quy đã có giấy phép của Qualcomm, và điện thoại của họ cũng bán rất chạy[^26]. Sau khi mua lại Morningstar, MediaTek tiếp tục thu mua các công ty chuyên về chip nguồn như Liyuan (立錡), chip màn hình như Weltrend (奕力), và bộ khuếch đại công suất như Richtek (絡達), nhằm mở rộng kinh doanh ra ngoài phạm vi điện thoại di động[^27]. Hiện nay, chip quản lý nguồn đã trở thành một danh mục riêng biệt trong báo cáo tài chính, chiếm 5% doanh thu vào quý 3 năm 2026[^28].

## 「Không thể chỉ đánh nửa sân»

Tạp chí 《Mirror Media》 viết vào cuối năm 2024 rằng, hơn một nửa doanh thu của MediaTek đến từ các khách hàng Trung Quốc[^13]. Việc phải cân bằng khoảng cách với dòng vốn Trung Quốc đã sớm khiến công ty này bị cuốn vào một cuộc tranh luận tại Đài Loan. Vào tháng 6 năm 2016, Thái Minh Giới (Cai Ming-chieh) đã hưởng ứng Bộ trưởng Kinh tế Lý Thế Quang (Li Shih-kuang), chủ trương cho phép các doanh nghiệp thiết kế chip có vốn đầu tư Trung Quốc tại Đài Loan được đăng ký theo từng trường hợp cụ thể, dựa trên ba nguyên tắc: không làm rò rỉ công nghệ, đảm bảo việc làm và an ninh quốc gia. Lý do của ông là, trong quá trình toàn cầu hóa doanh nghiệp, "không thể chỉ đánh nửa sân, nếu loại bỏ Trung Quốc thì sẽ mất đi một nửa"[^29].

Hoàng Quốc Xương (Huang Kuo-chang), Chủ tịch điều hành Đảng Sức mạnh Thời đại (New Power Party), cùng Hiệp hội Giáo sư Đài Loan và Liên minh Dân chủ Kinh tế đã ngay lập tức tổ chức họp báo, đưa ra "20 câu hỏi" dành cho ông. Hoàng Quốc Xương cho rằng mục đích chính của việc vốn Trung Quốc góp cổ phần là để đánh cắp công nghệ của Đài Loan, đồng thời dẫn chứng tiền lệ rò rỉ công nghệ nuôi cá song để so sánh[^30]. Trong khi đó, học giả Lý Trung Hiến (Li Chung-hsien) từ Đại học Thành Công đã viết trên Facebook với giọng điệu mỉa mai rằng, hay là cứ để chính phủ mở cửa cho vốn Trung Quốc đầu tư vào Bộ Kinh tế luôn đi[^31].

## Năm thị phần chỉ còn lại 11%

Từ năm 2015 đến 2018, khi điện thoại 4G trở thành xu hướng chủ đạo, MediaTek lại rơi vào giai đoạn trầm lắng[^32]. Biên lợi nhuận gộp của công ty từ mức 48,8% vào năm 2014 đã giảm xuống chỉ còn 35,6% sau hai năm[^33]. Chiến lược của Qualcomm vào thời điểm đó là sử dụng dòng chip tầm trung Series 6 để tấn công trực diện khiến MediaTek không thể kiếm được lợi nhuận, trong khi dòng Series 8 cao cấp lại chính là mắt xích yếu nhất của MediaTek[^34]. Ngay cả dòng chip cao cấp Helio X30 của chính MediaTek cũng gặp khó khăn trong việc tiêu thụ vào thời điểm này[^33].

![Bộ vi xử lý MediaTek MT6739V trên bo mạch chủ điện thoại Nokia 1 Plus](/article-images/economy/mediatek-mt6739v-nokia-1-plus-board.webp)
_Bộ vi xử lý MediaTek MT6739V trên bo mạch chủ điện thoại Nokia 1 Plus. Ảnh: [© Raimond Spekking / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nokia%5F1%5FPlus%5F-%5Fboard%5F1%5F-%5FMediaTek%5FMT6739V-3111.jpg), CC BY-SA 4.0_

Tháng 3 năm 2017, Hội đồng quản trị thông báo mời cựu Tổng giám đốc điều hành TSMC là Thái Lực Hành (Cai Lixing) đảm nhiệm vị trí đồng Tổng giám đốc điều hành. Tạp chí 《今周刊》 khi đưa tin về sự kiện này đã trích dẫn phép ẩn dụ của chính Thái Minh Giới (Kai-Fu Lee). Ông từng nói rằng, trong bất động sản quan trọng nhất là vị trí, còn đối với công ty thiết kế chip, quan trọng nhất là "sản phẩm, sản phẩm và sản phẩm". Nếu không thể tung ra được thế hệ sản phẩm tiếp theo, công ty sẽ rất dễ trở thành "nhà vô địch chỉ trong một thời đại"[^33].

Sau nửa năm nhậm chức, Thái Lực Hành cho biết mảng kinh doanh điện thoại di động đã trải qua một hoặc hai năm cực kỳ khó khăn, và bước tiếp theo là phải giành lại thị phần đã mất[^35]. Năm kế tiếp, thị phần chip điện thoại toàn cầu của MediaTek đã rơi xuống mức 11%[^32].

Trong bốn năm trầm lắng này, công ty vẫn tích lũy đầu tư tổng cộng NT$220 tỷ cho nghiên cứu và phát triển (R&D). Vào ngày 19 tháng 9 năm 2019, MediaTek – vốn luôn kín tiếng – đã hiếm hoi mở cửa cho giới truyền thông tham quan trụ sở R&D tại Khu khoa học Tân Trúc (Hsinchu Science Park), khẳng định sẽ không rút khỏi thị trường điện thoại di động mà sẽ dồn lực lớn hơn vào công nghệ 5G[^36]. Hai tháng sau đó, công ty đã công bố dòng chip đơn (SoC) 5G đầu tiên với tên gọi mới là "Dimensity" (Thiên Cơ)[^37].

## Khoảng trống do Huawei để lại

Vào quý 3 năm 2020, MediaTek đã trở thành nhà cung cấp chip điện thoại lớn nhất thế giới với 31% thị phần, trong khi Qualcomm chiếm 29%. Tổ chức nghiên cứu Counterpoint cho rằng, thành công này đến từ hiệu suất mạnh mẽ ở phân khúc giá từ 100 đến 250 USD, đồng thời cũng đón đầu khoảng trống thị trường để lại sau khi Hoa Kỳ ban lệnh cấm đối với Huawei. Trong cùng quý đó, Qualcomm vẫn giữ vị trí dẫn đầu về chip điện thoại 5G[^38].

Lệnh cấm này cũng ảnh hưởng trực tiếp đến chính MediaTek. Trước khi các quy định mới có hiệu lực vào ngày 15 tháng 9, công ty đã nộp đơn lên chính phủ Hoa Kỳ với hy vọng được phép xuất hàng cho Huawei[^39].

![Đồng hồ thông minh và điện thoại thông minh do MediaTek trưng bày tại Computex Taipei năm 2014](/article-images/economy/mediatek-smartwatch-smartphone-computex-2014.webp)
_Đồng hồ thông minh và điện thoại thông minh do MediaTek trưng bày tại Computex Taipei năm 2014. Ảnh: [Devan Hsu / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MediaTek%5Fsmartwatch%5Fand%5Fsmartphone%5F20140606.jpg), CC BY-SA 2.0_

Sau đó, khi nhu cầu điện thoại tại Trung Quốc hạ nhiệt, Thái Minh Giới (M.C. Chang) đã quyết định chiến lược mở rộng sang các khách hàng ngoài Trung Quốc, do Thái Lực Hành (Lih-Cheng Tsai) điều hành. Theo báo cáo của 《鏡週刊》 (Mirror Media), Samsung từ lâu đã sử dụng chip của MediaTek cho các dòng điện thoại tầm trung và giá rẻ, chỉ là khách hàng không muốn phô trương nên MediaTek cũng không đặc biệt đề cập đến. Đối với dự án của Apple, quá trình chuẩn bị đã kéo dài suốt 8 năm; Thái Minh Giới đã thành lập một đội ngũ chuyên trách do Phó Tổng giám đốc Hứa Hạo Quân (Hao-Chun Hsu) dẫn dắt để hỗ trợ Apple nghiên cứu và phát triển Apple Watch[^13].

Vào tháng 12 năm 2024, Bloomberg đưa tin Apple sẽ chuyển sang sử dụng chip modem của MediaTek cho dòng Apple Watch vào năm tới nhằm thay thế Intel[^40]. Sau khi Series 11 ra mắt, tổ chức tháo dỡ thiết bị TechInsights đã tìm thấy chip băng tần của MediaTek bên trong và chỉ ra rằng đây là lần đầu tiên Apple sử dụng chip của MediaTek trên đồng hồ đeo tay[^41]. Công ty cũng hợp tác với NVIDIA để thiết kế chip GB10 cho máy tính AI để bàn DGX Spark[^42].

Năm 2025, doanh thu của MediaTek đạt khoảng 19,1 tỷ USD, tăng trưởng 16%, đứng thứ năm trong số các công ty thiết kế chip toàn cầu[^43].

## Mảng điện thoại chỉ còn chiếm 37% doanh thu

Vào quý 3 năm 2026, MediaTek vẫn giữ vị trí dẫn đầu về lượng xuất xưởng chip điện thoại với 28% thị phần, giảm 6 điểm phần trăm so với năm trước; Qualcomm đứng thứ hai với 22%, cũng giảm 3 điểm phần trăm[^44]. Tổn thất của MediaTek có liên quan đến bộ nhớ. Việc các máy chủ AI tranh giành năng lực sản xuất bộ nhớ khiến việc sản xuất điện thoại phân khúc giá rẻ ngày càng trở nên khó khăn, các hãng thương hiệu đã cắt bỏ những dòng máy có biên lợi nhuận thấp, điều này đánh trực tiếp vào phân khúc trung và thấp cấp vốn là thị trường có lượng xuất xưởng lớn nhất của MediaTek[^45].

Các dòng điện thoại cao cấp có khả năng chống chịu tốt hơn, ví dụ như chip Dimensity 9600 Pro sử dụng tiến trình 2nm có hiệu suất vượt trội so với các dòng chip điện thoại khác của MediaTek, nhưng vẫn chưa đủ để xoay chuyển đà suy thoái của toàn bộ dòng sản phẩm. Counterpoint dự báo lượng xuất xưởng điện thoại thông minh toàn cầu sẽ giảm 13,9% vào năm 2026 và giảm thêm 6% vào năm 2027. Báo cáo dẫn theo ước tính từ các tổ chức nghiên cứu cho thấy, lượng xuất xưởng có hy vọng phục hồi 6% vào năm 2028, khi đó các dòng chip trung và thấp cấp của MediaTek mới có cơ hội chờ đợi sự bùng nổ đơn hàng rõ rệt hơn[^45].

Khi đặt số liệu của các năm khác nhau cạnh nhau, có thể thấy được biên độ thăng trầm của hãng trên "võ đài":

| Thời gian                         | Thị phần chip điện thoại toàn cầu | Tình thế                                                                   |
| :-------------------------------- | :-------------------------------- | :------------------------------------------------------------------------- |
| Đỉnh cao thời đại điện thoại nhái | Trên 40%[^19]                     | Các giải pháp thiết kế mẫu (public design) quét sạch thị trường Trung Quốc |
| Năm 2018                          | 11%[^32]                          | Giai đoạn thấp điểm của 4G                                                 |
| Quý 3 năm 2020                    | 31%[^38]                          | Vượt qua Qualcomm                                                          |
| Quý 3 năm 2026                    | 28%[^44]                          | Vẫn đứng đầu, nhưng quy mô thị trường chung bị thu hẹp                     |

_Số liệu các năm được trích dẫn từ các phương tiện truyền thông và tổ chức nghiên cứu khác nhau, thuật toán tính toán có thể không đồng nhất, chỉ phù hợp để xem xét xu hướng biến động chứ không dùng để so sánh trừ dần từng điểm._

Dù thị phần sụt giảm, doanh thu của MediaTek trong cùng quý đó lại tăng 18,3% so với cùng kỳ năm ngoái, đạt NT$168,058 tỷ. Mảng kinh doanh điện thoại chỉ chiếm 37% trong số đó, giá trị giảm 17% so với một năm trước. Chiếm 58% là "Nền tảng thiết bị thông minh", tăng trưởng 63% trong một năm[^28]. Sự tăng trưởng ở mảng này chủ yếu đến từ việc sản xuất hàng loạt các dự án mới, bao gồm máy tính bảng AI, AI PC và khoang lái ô tô, cũng như chip modem 5G bán cho các khách hàng điện thoại mới[^46], do đó không thể trực tiếp so sánh hai loại này thành "điện thoại" và "phi điện thoại".

## NVIDIA và Alphabet cùng tham gia đăng ký mua

Sản phẩm tiếp theo mà MediaTek lựa chọn nằm ở trung tâm dữ liệu: Các công ty điện toán đám mây muốn sở hữu chip AI riêng nhưng không nhất thiết phải tự phát triển từ đầu đến cuối, vì vậy họ tìm đến hợp tác với các công ty thiết kế. Ngành công nghiệp gọi đây là ASIC, tức là loại chip được tùy chỉnh riêng cho một khách hàng duy nhất. Thị trường đang đồn đoán rộng rãi rằng đơn hàng mà MediaTek nhận được là TPU của Google, tuy nhiên MediaTek không công bố danh tính khách hàng[^47].

Vào ngày 31 tháng 8 năm 2026, MediaTek đã hoàn tất việc định giá trái phiếu chuyển đổi nước ngoài trị giá 3,9 tỷ USD. NVIDIA đăng ký mua 3,5 tỷ USD, chiếm gần 90%, công ty mẹ của Google là Alphabet cũng tham gia nhưng không công bố số tiền cụ thể. Bản thân NVIDIA bán chip AI, trong khi MediaTek giúp các bên khác thiết kế chip AI. Jensen Huang (Hoàng Nhân Hôn) cho biết: "Khi họ (MediaTek) giành được dự án, chúng tôi sẽ có cơ hội bán hàng." Theo Reuters, việc NVIDIA liên tục sử dụng đầu tư và tài trợ để hỗ trợ các doanh nghiệp AI khiến một số nhà đầu tư lo ngại về rủi ro "vòng lặp tài chính" (circular financing). Jensen Huang đã phủ nhận khoản đầu tư lần này thuộc loại đó, đồng thời nhấn mạnh rằng hai công ty có hoạt động kinh doanh độc lập và bản thân MediaTek cũng đã đạt mức lợi nhuận cao[^48].

Nội dung hợp tác giữa hai bên là MediaTek sẽ sử dụng nền tảng NVLink Fusion của NVIDIA, giúp các chip thiết kế cho khách hàng đám mây có thể kết nối trực tiếp vào tủ rack của NVIDIA. Khi dẫn lại quan điểm của giới chuyên môn, tờ Commercial Times cũng lưu ý rằng việc Alphabet đăng ký mua không nên được đánh đồng trực tiếp với việc MediaTek đã nhận được một đơn đặt hàng chip cụ thể nào[^49].

Bộ tăng tốc AI đầu tiên sẽ bắt đầu xuất xưởng với số lượng nhỏ vào tháng 9 năm 2026. MediaTek dự kiến có thể mang lại doanh thu 2,5 tỷ USD trong quý 4, và doanh thu quý của toàn công ty sẽ tăng từ 40% đến 48% so với cùng kỳ năm trước[^28]. Cái giá phải trả là biên lợi nhuận gộp mỏng hơn; phía công ty giải thích rằng biên lợi nhuận gộp của loại chip này thấp hơn mức trung bình chung, và khi tỷ trọng doanh thu của chúng tăng lên, có thể sẽ kéo biên lợi nhuận gộp của toàn công ty xuống. Tuy nhiên, ban lãnh đạo cũng nhấn mạnh rằng khi quy mô xuất xưởng đủ lớn, nó ngược lại sẽ có cơ hội thúc đẩy tỷ suất lợi nhuận hoạt động[^50]. Thái Lực Hành (Tsai Li-hsing) ước tính doanh thu từ trung tâm dữ liệu vào năm 2027 sẽ đạt khoảng 16 tỷ USD, chiếm 20% thị trường ASIC tăng tốc AI[^51]. Để so sánh, tổng doanh thu của toàn công ty trong năm 2025 là 19,1 tỷ USD[^43].

## Chương tiếp theo của 19.000 con người

Tính đến cuối năm 2025, MediaTek có 19.785 nhân viên, trong đó nhân sự nước ngoài chiếm khoảng 35,2%, nghĩa là gần hai phần ba nhân sự đang làm việc tại Đài Loan. Tỷ lệ thạc sĩ và tiến sĩ chiếm 82,7%, còn đội ngũ nghiên cứu phát triển (R&D) và kỹ thuật chiếm gần 90%[^52]. Trong cùng năm đó, công ty đã thực hiện các hoạt động thu mua tại Đài Loan với giá trị gần NT$300 tỷ[^53].

Thời còn ở UMC (United Microelectronics Corporation), đội ngũ đa phương tiện thậm chí không bán được một con chip đồ họa nào; bài học rút ra là nếu xếp thứ tư trở đi thì sẽ bị đào thải. "Thuyết võ sĩ quyền anh" mà Thái Minh Giới (Morris Chang) nói sau này chính là: phải tìm kiếm sản phẩm tiếp theo ngay cả khi vẫn đang trên đà chiến thắng. Theo những gì MediaTek chia sẻ vào tháng 10 năm 2026, cột mốc tiếp theo đã được hoạch định sẵn: mục tiêu sản xuất hàng loạt dòng bộ tăng tốc AI thứ hai được ấn định vào quý 1 năm 2028, nhằm phục vụ cơ sở hạ tầng AI thế hệ kế tiếp của khách hàng[^54]. Khách hàng thứ hai cũng đã được xác định và dự kiến sẽ bắt đầu đóng góp doanh thu từ năm 2028; công ty không tiết lộ tên cụ thể mà chỉ cho biết đối tác này không đến từ Trung Quốc[^46].

**Đọc thêm**:

- [Doanh nghiệp Đài Loan: UMC](/vi/economy/united-microelectronics-corporation) — "Nhà ngoại" của MediaTek, sau khi tách bộ phận thiết kế đã tập trung chuyên sâu vào mảng đúc chip (foundry).
- [Tào Hưng Thành (曹興誠)](/vi/people/tsao-hsing-cheng-from-chip-tycoon-to-anti-china-defender) — Người chèo lái UMC, các thế lực thuộc "Liên gia quân" như MediaTek hay Realtek đều được tách ra từ ông.
- [Câu chuyện công nghệ Đài Loan: Con chip 100 điểm và chiếc micro 60 điểm](/vi/technology/taiwan-tech-storytelling) — Sau khi vượt qua Qualcomm về sản lượng xuất xưởng, tại sao thương hiệu Dimensity vẫn ít được nhận diện hơn?
- [Chuỗi cung ứng AI PC](/technology/AIPC供應鏈) — Bộ vi xử lý hợp tác giữa MediaTek và NVIDIA đã tiến vào máy tính xách tay Windows như thế nào.
- [AI tiếng Đài Loan](/technology/台語AI) — Đội ngũ nghiên cứu của MediaTek sử dụng giọng nói tổng hợp để dạy máy móc nghe hiểu tiếng Đài Loan.

## Tài liệu tham khảo

[^1]: [Common Week: Võ sĩ quyền anh không thể bị đánh bại - Những khía cạnh khác về Thái Minh Giới](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Chuyên đề tháng 10 năm 2019, viết về việc Thái Minh Giới xem thi đấu boxing tại trường trung học hùng trung và nội dung về lý thuyết "thế hệ võ sĩ quyền anh".

[^2]: [Báo cáo độc quyền: Thái Minh Giới trở thành thế hệ võ sĩ quyền anh tiếp nối thông qua đổi mới](https://www.scooptw.com/popular/cover/14536/%E8%94%A1%E6%98%8E%E4%BB%8B%E9%80%8F%E9%81%8E%E5%89%B5%E6%96%B0%E6%88%90%E7%82%BA%E4%BB%A3%E4%BB%A3%E6%8B%B3%E7%8E%8B/) — Bài báo chân dung tháng 8 năm 2012, giải thích việc các công ty mới dễ dàng đi sau vượt trước nhưng cũng dễ bị thay thế.

[^3]: [Digital Age: Thái Minh Giới, cha đẻ thiết kế IC đại khí vãn thành](https://www.bnext.com.tw/article/7723/BN-ARTICLE-7723) — Bài báo chân dung tháng 8 năm 2001, viết về việc ông về nước tham gia dự án RCA, cùng kinh nghiệm 6 năm tại ITRI và 13 năm tại UMC.

[^4]: [Mirror Media: Phỏng vấn Thái Minh Giới 2 - Tự giễu là người lính già duy nhất trong giới công nghệ](https://www.mirrormedia.mg/story/20210208fin010) — Bài phỏng vấn tháng 2 năm 2021, nhìn lại giai đoạn tiền thân của MediaTek không được coi trọng tại nội bộ UMC.

[^5]: [Common Week: Báo cáo trước khi MediaTek niêm yết vào tháng 7 năm 2001](https://www.businesstoday.com.tw/article/category/80393/post/200107190028/) — Báo cáo tháng 7 năm 2001, viết về xuất thân từ đội ngũ đa phương tiện, sự thất bại của chip đồ họa, bài học về "vị trí thứ tư" và lý do lựa chọn chip ổ đĩa quang.

[^6]: [Digital Age: Thái Minh Giới làm thế nào để tạo ra chữ S thứ ba?](https://www.bnext.com.tw/article/3327/BN-ARTICLE-3327) — Báo cáo tháng 1 năm 2006, Thái Minh Giới hồi tưởng về việc lựa chọn CD-ROM là vì muốn cách xa CPU một chút.

[^7]: [Common Week: Báo cáo về các công ty thiết kế IC thuộc tập đoàn UMC vào tháng 12 năm 1999](https://www.businesstoday.com.tw/article/category/183015/post/199912160032/) — Báo cáo tháng 12 năm 1999, viết về các doanh nghiệp Nhật Bản trên thị trường ổ đĩa quang thời điểm đó, cùng chip tích hợp ba trong một của OAK và MediaTek.

[^8]: [Common Week: Báo cáo trước khi MediaTek niêm yết vào tháng 7 năm 2001](https://www.businesstoday.com.tw/article/category/80393/post/200107190028/) — Đoạn trích từ cùng một báo cáo tháng 7 năm 2001 nói về vụ kiện Oak, viết về phán quyết của ITC và tòa phúc thẩm.

[^9]: [Design & Reuse: Zoran dàn xếp tranh chấp với MediaTek](https://www.design-reuse.com/news/12432/zoran-settles-litigation-mediatek.html) — Thông báo hòa giải ngày 26 tháng 1 năm 2006, liệt kê các điều kiện về tiền mặt và phí bản quyền, đồng thời nêu rõ Oak là công ty con của Zoran (tiếng Anh).

[^10]: [Common Week: Báo cáo trước khi MediaTek niêm yết vào tháng 7 năm 2001](https://www.businesstoday.com.tw/article/category/80393/post/200107190028/) — Đoạn trích về thị phần từ cùng một báo cáo tháng 7 năm 2001, viết về việc chip CD-ROM chiếm lĩnh 60% thị trường và các đối thủ bị vượt mặt.

[^11]: [Digital Age: Thái Minh Giới, cha đẻ thiết kế IC đại khí vãn thành](https://www.bnext.com.tw/article/7723/BN-ARTICLE-7723) — Phần mở đầu của cùng một báo cáo tháng 8 năm 2001, viết về việc MediaTek niêm yết vào ngày 23 tháng 7 với giá NT$278 và tăng kịch trần.

[^12]: [Commercial Times: Cuộc cải tổ tổ chức lớn tại MediaTek](https://www.ctee.com.tw/news/20091014700118-439901) — Báo cáo tháng 10 năm 2009, nhìn lại việc Từ Chí Cường gia nhập vào cuối năm 1999 và bộ phận chip di động chính thức đi vào hoạt động năm 2002.

[^13]: [Mirror Media: MediaTek thống trị chip di động toàn cầu](https://www.mirrormedia.mg/story/20241231fin001) — Câu chuyện trang bìa ngày 31 tháng 12 năm 2024, sự phản bác của Từ Chí Cường và cách gọi về danh hiệu hàng nhái đều được thuật lại từ những người cũ tại MediaTek.

[^14]: [Phan Cửu Đường, Lưu Huy, Viên Tuyền: Phân tích nguồn gốc và năng lực cạnh tranh của hệ thống sản xuất điện thoại nhái tại Thâm Quyến](https://www.ide.go.jp/library/English/Publish/Reports/Jrp/pdf/156_ch1.pdf) — Chương 1 của báo cáo nghiên cứu do Viện Kinh tế Châu Á thuộc Tổ chức Xúc tiến Thương mại Nhật Bản xuất bản, bao gồm thông tin nền tảng về MediaTek và bảng lượng hàng xuất xưởng qua các năm (PDF tiếng Trung giản thể).

[^15]: [Phan Cửu Đường và cộng sự: Phân tích nguồn gốc và năng lực cạnh tranh của hệ thống sản xuất điện thoại nhái tại Thâm Quyến](https://www.ide.go.jp/library/English/Publish/Reports/Jrp/pdf/156_ch1.pdf) — Đoạn trích từ cùng một báo cáo nói về nền tảng của MediaTek, viết về việc chia sẻ kết quả sửa lỗi, phí cấp phép và việc mua chip trên thị trường đen.

[^16]: [Phan Cửu Đường và các cộng sự: Phân tích nguồn gốc và năng lực cạnh tranh của hệ thống sản xuất điện thoại nhái tại Thâm Quyến](https://www.ide.go.jp/library/English/Publish/Reports/Jrp/pdf/156_ch1.pdf) — Đoạn văn trong cùng một báo cáo đề cập đến quy mô ngành, viết về các xưởng nhỏ từ 2 đến 3 người, các nhà máy lớn hàng nghìn người, cùng thời gian phát triển từ 2 đến 3 tháng

[^17]: [Digital Age: Thời hoàng kim của điện thoại nhái, ai được lợi? Ai chịu thiệt?](https://www.bnext.com.tw/article/10255/BN-ARTICLE-10255) — Báo cáo tháng 2 năm 2009 mô tả khung cảnh tại các trung tâm thương mại Hoa Cường Bắc, đồng thời chỉ ra nền tảng của điện thoại nhái đến từ MediaTek

[^18]: [Lý Tài Chu Kỳ: Doanh thu 3G của MediaTek sẽ bùng nổ vào năm tới](https://www.moneyweekly.com.tw/ArticleData/Info/%E7%90%86%E8%B2%A1%E5%91%A8%E5%88%8A/13518) — Báo cáo giới thiệu về giải pháp điện thoại di động của MediaTek và thị trường thương hiệu trắng, có đề cập đến danh hiệu "cha đẻ của điện thoại nhái"

[^19]: [Next Magazine: Võ sĩ không thể bị đánh bại - Thái Minh Giới mà bạn chưa biết](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Đoạn văn trong cùng một chuyên đề năm 2019 nói về kỷ nguyên 2.5G, viết về giá chip, mô hình bản thiết kế chuẩn và 40% thị phần

[^20]: [Next Magazine: Võ sĩ không thể bị đánh bại - Thái Minh Giới mà bạn chưa biết](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Đoạn văn trong cùng một chuyên đề năm 2019 nói về Qualcomm, viết về các điều kiện thỏa thuận năm 2009 và nền tảng thiết kế tham chiếu của năm sau đó

[^21]: [Next Magazine: Morningstar có thể đẩy MediaTek khỏi ngôi vương?](https://www.businesstoday.com.tw/article/category/80394/post/201012160004/) — Báo cáo tháng 12 năm 2010 viết về cuộc chiến giá cả trên thị trường chip điện thoại Trung Quốc và hai lần giảm giá của MediaTek

[^22]: [Digital Age: Các nhà phân tích khen ngợi việc MediaTek mua lại Morningstar](https://www.bnext.com.tw/article/23684/BN-ARTICLE-23684) — Báo cáo tháng 6 năm 2012 ghi lại buổi họp báo ngày 22 tháng 6 và kế hoạch thâu tóm công khai

[^23]: [Digital Age: Sau khi sáp nhập Morningstar, MediaTek sẽ chiếm gần 70% thị phần chip tivi toàn cầu](https://www.bnext.com.tw/article/23673/BN-ARTICLE-23673) — Báo cáo tháng 6 năm 2012 trích dẫn dữ liệu xuất xưởng chip tivi từ DisplaySearch

[^24]: [PYMNTS: Các nhà sản xuất chip Đài Loan được phép sáp nhập với các điều kiện đi kèm](https://www.pymnts.com/cpi-posts/china-taiwanese-chipmakers-cleared-for-merger-with-concessions/) — Báo cáo tháng 8 năm 2013 viết về việc Bộ Thương mại Trung Quốc cho phép thông qua có điều kiện, yêu cầu một số mảng kinh doanh phải duy trì tính độc lập (tiếng Anh)

[^25]: [TechNews: MediaTek hợp nhất với Morningstar](https://finance.technews.tw/2018/10/16/mediatek-integration-mstarsemi/) — Báo cáo tháng 10 năm 2018 viết về việc sắp xếp hợp nhất sau khi các hạn chế được dỡ bỏ vào đầu năm bởi Bộ Thương mại Trung Quốc

[^26]: [Next Magazine: Võ sĩ không thể bị đánh bại - Thái Minh Giới mà bạn chưa biết](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Đoạn văn trong cùng một chuyên đề năm 2019 nói về chip tám nhân, viết về các thương hiệu đầu tiên áp dụng

[^27]: [Next Magazine: Võ sĩ không thể bị đánh bại - Thái Minh Giới mà bạn chưa biết](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Đoạn văn trong cùng một chuyên đề năm 2019 nói về việc thâu tóm, liệt kê các công ty LSI, Edge SoC và Realtek

[^28]: [Tech Island: Sự bùng nổ mạnh mẽ của bộ tăng tốc AI từ MediaTek](https://www.technice.com.tw/issues/semicon/329528/) — Báo cáo buổi họp báo ngày 30 tháng 10 năm 2026, liệt kê tỷ trọng doanh thu của các dòng sản phẩm và dự báo xuất xưởng bộ tăng tốc AI

[^29]: [TechNews: Thái Minh Giới kêu gọi chính phủ cho phép đăng ký theo từng trường hợp cụ thể đối với vốn Trung Quốc tham gia góp vốn vào thiết kế IC](https://finance.technews.tw/2016/06/15/mediatek-7/) — Báo cáo ngày 15 tháng 6 năm 2016 ghi lại quan điểm, ba nguyên tắc và lý do của Thái Minh Giới

[^30]: [The Reporter: Phản đối vốn Trung Quốc góp vốn vào thiết kế IC - Hoàng Quốc Xương: Đừng quên bài học cá mú](https://www.storm.mg/article/131547) — Báo cáo ngày 18 tháng 6 năm 2016 ghi lại buổi họp báo và lập luận của phía phản đối

[^31]: [Tự do Thời báo: Thái Minh Giới kêu gọi mở cửa vốn Trung Quốc, học giả Thành Đại đưa ra 5 điểm phản bác đầy châm biếm](https://ec.ltn.com.tw/article/breakingnews/1730060) — Báo cáo ngày 15 tháng 6 năm 2016, trích dẫn bài viết trên Facebook của Lý Trung Hiến

[^32]: [今周刊 (Next Magazine): Võ sĩ không thể bị đánh bại - Những khía cạnh về Thái Minh Giới mà bạn chưa biết](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Cùng một đoạn trong chuyên đề năm 2019 bàn về giai đoạn suy thoái 4G, viết về thị phần 11% vào năm 2018

[^33]: [今周刊 (Next Magazine): Hai vị Thái cùng quản lý MediaTek - Ba thách thức lớn không thể không vượt qua](https://www.businesstoday.com.tw/article/category/80394/post/201703300012/) — Báo cáo tháng 3 năm 2017, viết về việc bổ nhiệm Thái Lực Hành và sự thay đổi biên lợi nhuận gộp của MediaTek

[^34]: [今周刊 (Next Magazine): Võ sĩ không thể bị đánh bại - Những khía cạnh về Thái Minh Giới mà bạn chưa biết](https://businesstoday.com.tw/article/category/154769/post/201910300006/%E6%89%93%E4%B8%8D%E5%80%92%E7%9A%84%E6%8B%B3%E7%8E%8B%E3%80%80%E4%BD%A0%E4%B8%8D%E7%9F%A5%E9%81%93%E7%9A%84%E8%94%A1%E6%98%8E%E4%BB%8B) — Cùng một đoạn trong chuyên đề năm 2019 bàn về sự cạnh tranh 4G, viết về chiến lược sản phẩm tầm trung và cao cấp của Qualcomm

[^35]: [Trung ương Xã: Thái Lực Hành: Những cải thiện của MediaTek đã có hiệu quả, chấm 90 điểm cho đội ngũ](https://www.cna.com.tw/news/afe/201712270197.aspx) — Báo cáo về buổi họp báo cuối năm ngày 27 tháng 12 năm 2017, bàn về mảng kinh doanh điện thoại di động và thị phần

[^36]: [今周刊 (Next Magazine): Ba lần suýt bị đánh bại nhưng vẫn có thể phản công kỳ tích](https://www.businesstoday.com.tw/article/category/80394/post/201910300019/) — Báo cáo tháng 10 năm 2019, viết về việc đầu tư nghiên cứu và phát triển trong giai đoạn suy thoái cùng việc mở cửa tham quan trụ sở R&D

[^37]: [MediaTek: MediaTek công bố Dimensity](https://www.mediatek.com/press-room/mediatek-announces-dimensity-worlds-most-advanced-5g-chipset-family-dimensity-1000-5g-soc) — Thông cáo báo chí chính thức ngày 26 tháng 11 năm 2019, công bố chip đơn (SoC) 5G đầu tiên cho điện thoại di động (tiếng Anh)

[^38]: [Engadget: MediaTek hiện là nhà cung cấp chip điện thoại thông minh lớn nhất](https://www.engadget.com/mediatek-largest-smartphone-chip-vendor-countepoint-research-233007019.html) — Báo cáo tháng 12 năm 2020, thuật lại dữ liệu thị phần quý 3 của Counterpoint và nguyên nhân tăng trưởng (tiếng Anh)

[^39]: [科技新報 (TechNews): MediaTek nộp đơn lên Hoa Kỳ, xin phép cung cấp hàng cho Huawei](https://technews.tw/2020/08/28/mediatek-wanna-provide-huawei/) — Báo cáo ngày 28 tháng 8 năm 2020, viết về việc MediaTek đưa ra yêu cầu trước khi lệnh cấm có hiệu lực

[^40]: [TechNode: MediaTek vượt qua Intel để cung cấp chip modem cho Apple Watch](https://technode.com/2024/12/12/mediatek-beats-intel-to-supply-modem-chips-for-apple-watch/) — Báo cáo ngày 12 tháng 12 năm 2024, thuật lại thông tin từ Bloomberg (tiếng Anh)

[^41]: [TechInsights: Mổ xẻ Apple Watch Series 11 5G](https://www.techinsights.com/teardown/apple-watch-series-11-5g-teardown) — Tóm tắt báo cáo mổ xẻ, liệt kê mã chip băng tần của MediaTek bên trong đồng hồ (tiếng Anh)

[^42]: [MediaTek: NVIDIA DGX Spark sở hữu siêu chip GB10](https://www.mediatek.com/press-room/newly-launched-nvidia-dgx-spark-features-gb10-superchip-co-designed-by-mediatek) — Thông cáo báo chí chính thức ngày 14 tháng 10 năm 2025, giải thích về việc hợp tác thiết kế GB10 với NVIDIA (tiếng Anh)

[^43]: [ETtoday: Doanh thu của 10 công ty thiết kế IC hàng đầu thế giới năm 2025 tăng 44% so với cùng kỳ](https://finance.ettoday.net/news/3142534) — Báo cáo tháng 4 năm 2026, thuật lại bảng xếp hạng và doanh thu cả năm của TrendForce

[^44]: [9to5Mac: Lượng xuất xưởng chip điện thoại thông minh giảm mạnh 21%](https://9to5mac.com/2026/11/04/report-apple-and-samsung-outperform-rivals-as-smartphone-chip-shipments-tumble-21/) — Báo cáo ngày 4 tháng 11 năm 2026, thuật lại dữ liệu thị phần quý 3 năm 2026 của Counterpoint (tiếng Anh)

[^45]: [工商時報 (Commercial Times): Nhu cầu thu mua yếu đi, doanh thu mảng điện thoại của MediaTek chịu áp lực](https://www.ctee.com.tw/news/20261127700210-430501) — Báo cáo ngày 27 tháng 11 năm 2026, phân tích ảnh hưởng từ nguồn cung bộ nhớ và việc cắt giảm sản lượng điện thoại tầm trung và thấp

[^46]: [Fuller: Bản ghi nhớ nội dung trọng tâm buổi họp báo cáo tài chính của MediaTek](https://blog.fugle.tw/post/earnings-call-2454-2026-10-30) — Tổng hợp từ buổi họp báo cáo tài chính ngày 30 tháng 10 năm 2026, bao gồm giải thích về danh mục sản phẩm và phần hỏi đáp về khách hàng thứ hai

[^47]: [TrendForce: Các CSP đẩy mạnh thúc đẩy ASIC trong nửa cuối năm 2026](https://www.trendforce.com/news/2026/03/20/news-csps-accelerate-asic-push-in-2h26-challenging-nvidia-as-mediatek-guc-alchip-benefit/) — Báo cáo ngày 20 tháng 3 năm 2026, thuật lại các suy đoán của thị trường về đơn hàng TPU và lưu ý rằng MediaTek không công bố tên khách hàng (tiếng Anh)

[^48]: [Digital Age: Tại sao NVIDIA lại đầu tư hàng trăm tỷ để vào MediaTek?](https://www.bnext.com.tw/article/92070/mediatek-nvidia-35-billion-convertible-bond) — Báo cáo ngày 31 tháng 8 năm 2026, viết về số tiền trái phiếu chuyển đổi và phản hồi của Jensen Huang đối với những nghi vấn về tài trợ tuần hoàn

[^49]: [Commercial Times: Trái phiếu chuyển đổi nước ngoài của MediaTek thu hút các nhân vật tầm cỡ](https://www.ctee.com.tw/news/20260831701877-430502) — Báo cáo ngày 31 tháng 8 năm 2026, viết về sự hợp tác NVLink Fusion và cách giới chuyên môn giải mã việc Alphabet tham gia

[^50]: [The Reporter: EPS quý 3 của MediaTek đạt NT$17.5](https://www.storm.mg/article/11177178) — Báo cáo về buổi họp báo cáo tài chính ngày 30 tháng 10 năm 2026, bao gồm giải thích của ban quản lý về biên lợi nhuận gộp của chip trung tâm dữ liệu

[^51]: [Economic Daily News: Dự báo tài chính khả quan từ MediaTek](https://udn.com/news/story/7252/9848045) — Đăng trên United Daily News ngày 31 tháng 10 năm 2026, viết về mục tiêu doanh thu và thị phần trung tâm dữ liệu vào năm 2027

[^52]: [MediaTek: Đa dạng và Hòa nhập](https://www.mediatek.com/zh-tw/sustainability/dei-mediatek) — Trang web bền vững của công ty, liệt kê số lượng nhân viên, các địa điểm hoạt động và tỷ lệ nhân sự nước ngoài tính đến cuối năm 2025

[^53]: [MediaTek: Ủy ban Bền vững](https://www.mediatek.com/zh-tw/sustainability/overview/esg-committee) — Trang web bền vững của công ty, liệt kê giá trị thu mua tại Đài Loan trong năm 2025

[^54]: [Times News: Đơn hàng AI ASIC của MediaTek tăng mạnh](https://www.chinatimes.com/realtimenews/20261030003201-260410) — Báo cáo về buổi họp báo cáo tài chính ngày 30 tháng 10 năm 2026, viết về lộ trình sản xuất hàng loạt của dự án ASIC thứ hai
