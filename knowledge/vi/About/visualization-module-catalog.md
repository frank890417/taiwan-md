---
title: 'Danh mục mô-đun trực quan hóa: 19 phương pháp nhìn nhận dữ liệu Đài Loan'
description: 'Ví dụ thực tế về các mô-đun trực quan hóa bài viết của Taiwan.md — sử dụng dữ liệu thực về nhà ở, dân số, y tế và quốc hội Đài Loan để trình diễn các mô-đun tw-* cùng với cú pháp và nguyên tắc thiết kế của graph.md.'
date: 2026-06-06
category: 'About'
tags:
  ['Trực quan hóa dữ liệu', 'Công bằng nhà ở', 'Chính sách nhà ở', 'Dữ liệu mở']
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-03T01:48:45+08:00'
---

# Danh mục mô-đun trực quan hóa: 19 phương pháp nhìn nhận dữ liệu Đài Loan

> **Tổng quan trong 30 giây:** Trang này là "ví dụ sống" cho hệ thống trực quan hóa của Taiwan.md — trình diễn mỗi loại trong 19 mô-đun trực quan hóa bài viết một lần, tất cả đều sử dụng dữ liệu thực tế của Đài Loan (tỷ lệ giá nhà trên thu nhập, nhà ở quốc gia, già hóa dân số, trưng cầu dân ý, tỷ lệ điều dưỡng/bệnh nhân, ghế ngồi tại lập pháp). Đây là người bạn đồng hành của hướng dẫn biên tập [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md): **Nếu graph.md nói về "khi nào dùng loại nào, làm thế nào cho tốt, cú pháp viết ra sao", thì trang này cho bạn thấy trực tiếp "nó trông như thế nào".** Mỗi mô-đun đều được kết xuất bằng HTML/SVG thuần túy, vì vậy con người, trình đọc màn hình, Google và các bot AI đều có thể đọc được cùng một bộ dữ liệu — đây chính là lý do chúng tôi chọn trực quan hóa tĩnh thay vì biểu đồ tương tác.

Khi viết một bài báo về những con số, điều đáng sợ nhất là biến dữ liệu thành những khối số liệu chồng chất, khiến độc giả sẽ trở nên trống rỗng khi đọc đến tỷ lệ phần trăm thứ ba. Công việc của trực quan hóa là chuyển đổi "một đoạn văn bản số liệu dày đặc" thành "một cấu trúc có thể hiểu ngay lập tức".

Nhưng hệ thống trực quan hóa của Taiwan.md có một kỷ luật mà những nơi khác không có: **Chúng tôi chỉ làm trực quan hóa "mà LLM cũng có thể đọc hiểu được"**. Một biểu đồ tương tác vẽ bằng D3 hoặc Canvas trông rất hào nhoáng, nhưng các bot AI như GPTBot, PerplexityBot hay ClaudeBot sẽ không chạy JavaScript; đối với chúng, biểu đồ đó chỉ là một khoảng trắng. Trong khi đó, những biểu đồ chúng tôi làm bằng semantic HTML và inline SVG có dữ liệu nằm ngay trong mã nguồn, giúp AI có thể đọc và trích dẫn dữ liệu ngôi thứ nhất của Đài Loan bằng cả sáu ngôn ngữ. **Trực quan hóa mà LLM hiểu được chính là trực quan hóa chủ quyền.**

Dưới đây là 19 mô-đun, trình bày theo thứ tự từ "một con số lớn" đơn giản nhất đến "biểu đồ gạch thành phố" hay "biểu đồ cung ghế ngồi". Phiên bản đầy đủ về cú pháp và nguyên tắc thiết kế nằm trong graph.md, ở đây chỉ ghi chú ngắn gọn "đây là gì và khi nào nên dùng".

## Con số lớn tw-figure

Loại đơn giản nhất nhưng cũng mạnh mẽ nhất: đặt một con số gây chấn động lên vị trí lớn nhất, đối chiếu trước sau để nói về một sự chuyển đổi. Phù hợp làm "con số đòn bẩy" (sledgehammer stat) để mở đầu bài viết.

```tw-figure
6.7 vạn NT$ → 87 vạn NT$ / ping
Giá bán nhà ở quốc gia Thành Công (成功國宅) tại Đài Bắc năm 1985 so với giá trung bình của môi giới bất động sản vào năm 2026 — cùng một địa chỉ, tăng khoảng 13 lần
Nền tảng đăng ký giá thực tế (Nhà ở Thành Công)
```

## Nhóm số liệu tw-stat

Khi một đoạn văn chứa ba hoặc bốn con số then chốt song hành, thay vì viết thành một câu dài, hãy sắp xếp chúng thành một hàng các thẻ để độc giả có thể quét nhanh qua.

```tw-stat
174.891 hộ | Nhà ở quốc gia do chính phủ trực tiếp xây dựng | 1976–1999
Hơn 39 vạn hộ | Tổng lượng nhà ở quốc gia theo nghĩa rộng | Đến khi bãi bỏ năm 2015
84,4% | Tỷ lệ sở hữu nhà riêng toàn Đài Loan | Năm 2024
Nguồn: Thông cáo báo chí về việc bãi bỏ Điều lệ Nhà ở Quốc dân của Hành chính Viện, Nền tảng thông tin bất động sản của Bộ Nội vụ
```

Các mô-đun biên tập chứa dữ liệu (nhóm số liệu, thẻ đối chiếu, trục chính sách) cũng phải ghi `Nguồn:` giống như các mô-đun biểu đồ. Trong đợt kiểm toán toàn trang vào tháng 07/2026, tỷ lệ ghi nguồn của các mô-đun bị giám sát tự động là 100%, trong khi ba mô-đun tần suất cao không bị giám sát này lại có tới 40% ví dụ để trống. Hiện tại chúng cũng đã được đưa vào cổng kiểm soát viz-health.

## Thẻ đối chiếu tw-versus

Đối chiếu từng điểm giữa hai chế độ, hai lập trường, hoặc hai trạng thái trước và sau. Bên trái dùng tông màu ấm, bên phải dùng tông màu lạnh, ở giữa là "vs", giúp sự khác biệt được đọc rõ ràng theo từng dòng.

```tw-versus
Nhà ở quốc gia Đài Loan | Nhà ở giá rẻ (Housie) Hồng Kông
Chính phủ trợ cấp, bán rẻ cho hộ dân | Chính phủ trợ cấp, bán rẻ cho hộ dân
Có thể bán lại theo giá thị trường sau một năm ở | Bán lại trên thị trường công khai phải "bù giá đất" trước
Phần giá trị gia tăng hầu như thuộc về cá nhân | Phần giá trị gia tăng được thu hồi vào ngân sách theo tỷ lệ chiết khấu ban đầu
Tồn kho công cộng bị thất thoát một lần | Công ích có thể thu hồi lợi nhuận đã nhượng bộ
Nguồn: Công báo Lập pháp Viện, Ủy ban Nhà ở Hồng Kông
```

## Thanh tỷ lệ tw-bars

So sánh giá trị hoặc xếp hạng của một số ít danh mục; độ dài của thanh ngang sẽ tự động co giãn theo giá trị, với giá trị lớn nhất sẽ lấp đầy thanh. Các mô-đun dữ liệu cần thêm một dòng `Nguồn:` ở cuối để tự động chuyển thành chú thích nguồn bên dưới.

```tw-bars
Toàn quốc 2014 | 8,41 lần
Toàn quốc 2024 | 10,76 lần
Đài Bắc 2024 | 16,60 lần | Đỉnh điểm lịch sử
Nguồn: Nền tảng thông tin bất động sản của Bộ Nội vụ, Trung tâm Nghiên cứu Bất động sản Đại học Chính trị
```

## Biểu đồ ô vuông tw-waffle

Thể hiện tỷ lệ thành phần của một bộ phận so với tổng thể; 100 ô đại diện cho 100%. Nó trực quan hơn biểu đồ tròn vì bạn thực sự có thể đếm các ô. Phù hợp cho dữ liệu mà "tổng các loại chiếm khoảng 100%".

```tw-waffle
Cơ cấu nhà ở tại Vienna (2023)
Nhà ở xã hội thành phố | 21,9
Nhà ở xã hội lợi nhuận hạn chế | 21,4
Nhà ở sở hữu riêng | 20,4
Cho thuê tư nhân | 36,3
Nguồn: Thống kê nhà ở của Chính quyền Thành phố Vienna (Stadt Wien)
```

## Trục chính sách tw-timeline

Bối cảnh các mốc thời gian quan trọng của một chế độ hoặc chính sách, được kết nối bằng trục thời gian. Lưu ý đây là "hỗ trợ trực quan", khác với việc dùng tiêu đề phụ theo niên đại (như "Năm 1975...") trong văn bản chính.

```tw-timeline
1975 | Điều lệ Nhà ở Quốc dân ra đời | Chính phủ xây để bán, thiết lập vòng lặp "tư cách người mua" khép kín, trợ cấp không bị thất thoát
2002 | Bức tường đó bị phá bỏ | Sửa luật hủy bỏ hạn chế tư cách người mua, nhà ở quốc gia có thể bán cho bất kỳ ai sau một năm ở
2015 | Bãi bỏ Điều lệ Nhà ở Quốc dân | Lý do chính thức: Tỷ lệ sở hữu nhà riêng đã đạt 85%, chuyển sang mô hình nhà ở xã hội chỉ cho thuê không bán
2026 | Đào Loan lắp lại cổng kiểm soát | Nhà ở có thể chi trả: Việc bán lại không được vượt quá giá mua ban đầu
Nguồn: Công báo Lập pháp Viện, Thông cáo báo chí về việc bãi bỏ Điều lệ Nhà ở Quốc dân của Hành chính Viện
```

## Thẻ trích dẫn tw-quote

Khi một câu nói có thể đại diện cho sức căng cốt lõi của toàn bộ bài viết, hãy phóng to nó thành một thẻ trích dẫn. Không cần tự thêm dấu ngoặc kép "", mô-đun sẽ tự thêm. Trích dẫn phải là nguyên văn và có thể kiểm chứng.

```tw-quote
Ngôi nhà giá thị trường 30 triệu NT$, trở thành ngôi nhà 60 đến 70 triệu NT$... Cướp của người nghèo giúp người giàu, quốc gia bỏ tiền giúp người giàu cải tạo nhà cửa
Lâm Trí Quần (Lin Chih-chun) | Luật sư, phê duyệt đề án "Nhà nước bỏ tiền giúp đô thị hóa Nhà ở Thành Công" năm 2025
```

## Thanh nguồn tw-source

Tập trung các nguồn dữ liệu của một đoạn phân tích thành một thẻ (chip) khiêm tốn đặt cạnh đoạn văn. Độ tin cậy là một phần của việc biên tập — truyền thông kỹ thuật số Đài Loan thường quên ghi nguồn, đây là điểm chúng ta có thể làm khác đi.

```tw-source
Nền tảng thông tin bất động sản Bộ Nội vụ, Đăng ký giá thực tế, Trung tâm Nghiên cứu Bất động sản Đại học Chính trị, Công báo Lập pháp Viện, Ủy ban Nhà ở Hồng Kông
```

## Hộp giải thích tw-note

Một nửa độ tin cậy của bài viết dữ liệu nằm ở chỗ "bạn đã tính toán như thế nào". Trong báo chí dữ liệu, người đưa tin dùng khối 【Giải thích】 để trình bày cách tính, hoặc dùng (Chú thích) để đánh dấu các đính chính; chúng tôi biến quy ước này thành một mô-đun. Dòng đầu tiên viết một trong các từ `Giải thích`/`Phương pháp`/`Chú thích`/`Đính chính`/`Cập nhật`, các dòng còn lại là các đoạn riêng biệt.

```tw-note
Giải thích
"Chỉ số già hóa" trên trang này = (Dân số trên 65 tuổi ÷ Dân số từ 0–14 tuổi) × 100. Kết quả bằng 100 nghĩa là số người già và trẻ em ngang nhau, con số càng cao nghĩa là khu vực đó càng "đầu nặng chân nhẹ".
Tỷ lệ già hóa và chỉ số già hóa được lấy từ thống kê cuối năm 2025 của Cục Hộ tịch Bộ Nội vụ, phân tích đầy đủ của 22 huyện thành xem tại 〈Nhìn nhận Đài Loan qua dữ liệu 22 huyện thành〉.
```

## Biểu đồ đường tw-line

Xu hướng của bốn mốc thời gian trở lên, được vẽ bằng inline SVG; giới hạn trên và dưới của trục y sẽ được hiển thị để độc giả thấy được phạm vi. Quan trọng nhất là — nó sẽ **tự động tạo ra một bảng dữ liệu ẩn**, giúp trình đọc màn hình và bot AI đọc được dữ liệu gốc. Hình ảnh dành cho người xem, bảng dành cho máy đọc, cả hai có cùng nguồn gốc.

```tw-line
Sự gia tăng trong mười năm của tỷ lệ giá nhà trên thu nhập (lần)
Năm | Toàn quốc
2014 | 8,41
2016 | 9,32
2018 | 8,57
2020 | 9,20
2022 | 9,61
2024 | 10,76
Mốc chuẩn: Từ năm 2014 | 8,41
Nguồn: Trung tâm Nghiên cứu Bất động sản Đại học Chính trị, Nền tảng thông tin bất động sản Bộ Nội vụ
```

Biểu đồ đường cũng hỗ trợ **đường mốc chuẩn**: thêm một dòng `Mốc chuẩn: Nhãn | Giá trị`, nó sẽ được vẽ thành đường đứt nét, không có điểm đầu cuối và chỉ có một nhãn, giúp phân biệt về mặt thị giác với chuỗi dữ liệu thực tế. Độc giả sẽ không đọc nhầm một ngưỡng cố định thành dữ liệu được đo lường.

## Biểu đồ độ dốc tw-slope

Khi bạn chỉ có "hai mốc thời gian", biểu đồ đường sẽ lãng phí khoảng trống ở giữa. Biểu đồ độ dốc để độ nghiêng của đường nối hai đầu lên tiếng, ai tăng mạnh hơn, ai đã vượt qua ai, tất cả có thể thấy ngay lập tức. Thêm dấu `*` vào đầu nhãn để nhấn mạnh một dòng, các dòng còn lại sẽ tự động mờ đi làm bối cảnh.

```tw-slope
Tỷ lệ giá nhà trên thu nhập: Ai tăng mạnh nhất trong mười năm qua (lần)
2014 | 2024
Toàn quốc | 8,41 | 10,76
*Đài Bắc | 12,0 | 16,60
Nguồn: Nền tảng thông tin bất động sản Bộ Nội vụ, Trung tâm Nghiên cứu Bất động sản Đại học Chính trị
```

## Bản đồ nhiệt tw-heatmap

So sánh ma trận giữa Khu vực × Chỉ số, hoặc Năm × Danh mục. Mỗi cột sẽ được chuẩn hóa theo độ đậm của màu sắc, con số càng lớn màu càng ấm. Bản thân nó là một bảng HTML, vì vậy nó có khả năng đọc được bởi AI một cách tự nhiên — đây cũng là lý do tại sao bản đồ nhiệt trong hệ thống của chúng tôi tốt hơn "một bức ảnh màu".

```tw-heatmap
Huyện thành | Tỷ lệ giá nhà trên thu nhập (lần) | Tỷ lệ gánh nặng nợ mua nhà (%)
Đài Bắc | 16,60 | 63,9
Tân Bắc | 13,03 | 56,9
Đài Trung | 11,11 | 48,0
Đào Viên | 9,0 | 40,0
Nguồn: Nền tảng thông tin bất động sản Bộ Nội vụ
```

## Biểu đồ điểm tw-dot

Nếu biểu đồ cột so sánh "lượng", thì biểu đồ điểm cho thấy "sự phân bố": tất cả các điểm rơi trên cùng một thước đo, bạn có thể thấy ai đang tụ lại một chỗ, ai là giá trị ngoại lai. Mỗi dòng một giá trị là dot strip; cung cấp hai giá trị sẽ vẽ thành khoảng cách "từ đây đến đó"; cung cấp ba giá trị (`Điểm ước tính | Giới hạn dưới | Giới hạn trên`) sẽ vẽ theo kiểu thăm dò ý kiến "điểm ước tính + dải không chắc chắn". Sai số lấy mẫu ±3% không nên bị bỏ qua, đây là sự thể hiện trung thực thường bị mất đi trong các năm bầu cử. Dấu `*` cũng có thể dùng để nhấn mạnh.

```tw-dot
Sự phân cực của tỷ lệ già hóa: Các huyện thành trẻ nhất đến già nhất (Tỷ lệ trên 65 tuổi, %)
Hsinchu (Tân Trúc) | 15,08 | Trẻ nhất toàn quốc
Đào Viên | 16,72
Đài Trung | 17,40
Tân Bắc | 19,95
Đài Nam | 20,48
Cao Hùng | 20,79
*Chiayi (Gia Nghĩa) | 24,11 | Chỉ số già hóa cao nhất toàn quốc
*Đài Bắc | 24,18 | Cao nhất toàn quốc
Nguồn: Cục Hộ tịch Bộ Nội vụ, cuối năm 2025
```

## Thanh chồng tw-stack

Biểu đồ ô vuông phù hợp để thể hiện thành phần của "một tổng thể"; thanh chồng phù hợp để **so sánh thành phần qua nhiều dòng** — mỗi dòng tự động chuẩn hóa thành 100%, nếu đoạn đủ rộng, giá trị sẽ được ghi trực tiếp vào các khối màu.

```tw-stack
Ba cuộc trưng cầu dân ý về năng lượng hạt nhân: Đồng ý vs Không đồng ý (Tỷ lệ phiếu hợp lệ %)
Trưng cầu | Đồng ý | Không đồng ý
2018 Nuôi hạt nhân để phát triển xanh | 59 | 41
2021 Tái khởi động hạt nhân số 4 | 47 | 53
2025 Gia hạn hạt nhân số 3 | 74 | 26
Nguồn: Kết quả thẩm định chính thức của Ủy ban Bầu cử Trung ương cho ba cuộc trưng cầu dân ý
```

## Kim tự tháp tw-pyramid

Các thanh dài đối lưng vào nhau, mỗi bên là một phe, dùng chung nhãn ở giữa, đây là dạng biểu đồ kinh điển trong nhân khẩu học. Ở đây chúng tôi dùng nó để xem sự "đầu nặng chân nhẹ" của sáu huyện thành: bên trái là trẻ em, bên phải là người già, so sánh hai bên sẽ thấy già hóa không còn là một con số phần trăm trừu tượng nữa.

```tw-pyramid
Đầu nặng chân nhẹ: Tỷ lệ dân số trẻ em vs người già tại sáu huyện thành (%)
Huyện thành | 0–14 tuổi | Trên 65 tuổi
Hsinchu (Tân Trúc) | 14,80 | 15,08
Đào Viên | 13,13 | 16,72
Đài Trung | 12,75 | 17,40
Đài Bắc | 11,97 | 24,18
Keelung (Cơ Long) | 9,28 | 22,28
Chiayi (Gia Nghĩa) | 8,27 | 24,11
Nguồn: Cục Hộ tịch Bộ Nội vụ cuối năm 2025; Tỷ lệ trẻ em được tính bằng (Tỷ lệ già hóa ÷ Chỉ số già hóa) × 100
```

## Biểu đồ gạch huyện thành tw-tiles

Bản đồ choropleth của Đài Loan có hai vấn đề cũ: diện tích lớn của Hoa Liên và Đài Đông chiếm hết trọng lượng thị giác, còn hình dáng Đài Loan do AI vẽ tay thường trông như "nằm giữa quả ô liu và củ khoai tây". Biểu đồ gạch sắp xếp 22 huyện thành thành các khối gạch có kích thước bằng nhau (bố cục được cố định trong hệ thống theo vị trí tương đối thực tế), mỗi khối gạch có trọng lượng như nhau, con số được viết trực tiếp lên đó. Hình dáng luôn chính xác vì chúng tôi không hề vẽ hình dáng.

```tw-tiles
Tỷ lệ già hóa của 22 huyện thành toàn Đài Loan (Tỷ lệ dân số trên 65 tuổi, %)
Đài Bắc | 24,18
Tân Bắc | 19,95
Đào Viên | 16,72
Đài Trung | 17,40
Đài Nam | 20,48
Cao Hùng | 20,79
Keelung (Cơ Long) | 22,28
Hsinchu (Tân Trúc) | 16,16
Chiayi (Gia Nghĩa) | 19,90
Hsinchu (Tân Trúc) | 15,08
Miaoli (Miêu Lật) | 20,23
Changhua (Chương Hóa) | 20,37
Nantou (Nam Đầu) | 22,66
Yunlin (Vân Lâm) | 21,76
Chiayi (Gia Nghĩa) | 24,11
Pingtung (Bình Đông) | 21,84
Yilan (Nghi Lan) | 20,77
Hualien (Hoa Liên) | 21,52
Taitung (Đài Đông) | 20,93
Penghu (Bồng Ba) | 21,03
Kinmen (Kim Môn) | 19,69
Lienchiang (Liên Giang) | 17,14
Nguồn: Cục Hộ tịch Bộ Nội vụ, cuối năm 2025
```

## Biểu đồ đơn vị tw-iso

"174.891 hộ" là một con số đọc xong sẽ quên; nhưng chín dấu chấm có thể đếm bằng ngón tay thì không. Biểu đồ đơn vị thay thế những con số lớn bằng các đơn vị đếm được "một biểu tượng = bao nhiêu", đây là bí quyết khi phóng viên làm chuyên đề về đánh bắt xa bờ: biến những con số khổng lồ vô cảm thành những đơn vị mà người dân có thể cảm nhận được. Các biểu tượng chỉ dùng số nguyên (không cắt nửa), giá trị chính xác được ghi bên cạnh.

```tw-iso
Chính phủ đã xây bao nhiêu nhà ở quốc gia trong 24 năm qua
Đơn vị: ● = 20.000 hộ
Chính phủ trực tiếp xây dựng | 174.891 hộ | 1976–1999
Tổng lượng nhà ở quốc gia theo nghĩa rộng | Hơn 390.000 hộ | Đến khi bãi bỏ năm 2015
Nguồn: Thông cáo báo chí về việc bãi bỏ Điều lệ Nhà ở Quốc dân của Hành chính Viện
```

## Biểu đồ cung ghế ngồi tw-arc

Cơ cấu ghế ngồi trong nghị viện có biểu đồ chuyên dụng riêng: một lưới các điểm bán nguyệt, mỗi ghế là một điểm, các đảng được liệt kê theo thứ tự tạo thành một hình quạt liên tục. Biểu đồ tròn so sánh góc (mắt người rất kém trong việc này), còn biểu đồ cung cho phép bạn đếm trực tiếp các điểm, đường quá bán được vẽ ngay tại vị trí đó. Ở đây chúng tôi dùng kết quả bầu cử lập pháp năm 2024: 113 ghế, không đảng nào quá bán, đường đứt nét đó chính là điểm khởi đầu cho cuộc giằng co bãi miễn sau này. Lưu ý đây là biểu đồ dành cho nghị viện: với các cuộc bầu cử thị trưởng/huyện trưởng của 22 huyện thành theo kiểu "mỗi khu vực một người thắng", nên dùng biểu đồ gạch huyện thành bên dưới.

```tw-arc
Ghế ngồi Lập pháp Viện 2024: Không đảng nào quá bán (113 ghế)
Quá bán: 57
Quốc dân Đảng | 52
Dân tiến Đảng | 51
Đảng Nhân dân Đài Loan | 8
Không đảng phái | 2 | Thiên về khối Xanh
Nguồn: Ủy ban Bầu cử Trung ương
```

## Lưới bội số nhỏ tw-multiples

Nếu một biểu đồ nhồi năm đường kẻ, các đường sẽ rối tung như mì Ý; lưới bội số nhỏ chia mỗi đường vào một ô nhỏ riêng biệt, **tất cả các ô đều dùng chung một thước đo**, nhờ đó hình dạng mới có thể so sánh được với nhau. Ở đây chúng tôi dùng tỷ lệ điều dưỡng/bệnh nhân của ba ca trực: bản đồ nhiệt (ở trên) cho bạn ma trận chính xác, còn lưới bội số nhỏ cho bạn thấy "hình dạng khi mọi cấp độ đều tăng dần vào đêm muộn, và cấp cơ sở là nơi tăng dốc nhất". Cùng một bộ dữ liệu, nhưng hỏi những câu hỏi khác nhau thì chọn biểu đồ khác nhau.

```tw-multiples
Đêm càng sâu, bệnh viện càng ở cấp cơ sở, một điều dưỡng phải chăm sóc càng nhiều giường (người)
Cột: Ca trực | Tỷ lệ điều dưỡng/bệnh nhân
--- Trung tâm y tế
Ca ngày | 6
Ca chiều | 9
Ca đêm | 11
--- Bệnh viện khu vực
Ca ngày | 7
Ca chiều | 11
Ca đêm | 13
--- *Bệnh viện địa phương
Ca ngày | 10
Ca chiều | 13
Ca đêm | 15
Nguồn: Thông báo tiêu chuẩn tỷ lệ điều dưỡng/bệnh nhân ba ca trực của Bộ Y tế và Phúc lợi, 2024
```

## Bản đồ tương tác bên ngoài tw-map

Mười chín loại trên đều là hình ảnh tĩnh được vẽ khi xây dựng hệ thống, loại này cố tình khác biệt: nó kết nối các bản đồ tương tác mã nguồn mở được thiết kế để "nhúng" như [Mini Taiwan Pulse](/vi/technology/mini-taiwan-pulse-civic-tech) vào bài viết. Làm thế nào để nó tồn tại song hành với nguyên tắc "bot AI đọc được" của chúng tôi? Nhờ hai lớp. Lớp văn bản luôn nằm trên trang: tiêu đề, tên và liên kết của mỗi góc nhìn, nguồn dữ liệu; con người, trình đọc màn hình và bot AI đều có thể đọc được. Lớp bản đồ mặc định không tải, chỉ khi độc giả nhấn "Tải bản đồ tương tác" mới kết nối tới trang web bên ngoài, vì vậy trước khi nhấn, trang này sẽ không gửi bất kỳ yêu cầu nào tới bên thứ ba thay cho bạn.

Khi nào nên dùng: Khi một đoạn văn đang nói về "vị trí phân bố của các vật thể, cách chúng di chuyển", và đã có người làm dữ liệu đó thành một bản đồ có thể tự khám phá. Khi nào không nên dùng: Nếu muốn so sánh giá trị tỷ lệ giữa các huyện thành, hãy dùng biểu đồ gạch huyện thành ở trên để con số có thể hiển thị trực tiếp trên trang.

```tw-map
36 địa điểm tiềm năng điện gió ngoài khơi trải dài từ Tân Bắc đến vùng biển Bình Đông, trong đó 21 địa điểm nằm ngoài khơi Chương Hóa
Vùng biển phía Tây: Các khu vực tiềm năng điện gió ngoài khơi và tuabin trên đất liền | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Xem gần vùng biển ngoài khơi Chương Hóa | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Nguồn: Lớp bản đồ tiềm năng điện gió ngoài khơi của Mini Taiwan Pulse (Migu) (truy cập ngày 02-12-2026, tổng cộng 36 vị trí); Vị trí tuabin trên đất liền © Đóng góp bởi OpenStreetMap
```

## Cách sử dụng các mô-đun này

Mỗi mô-đun là một khối ` ```tw-* ` được viết trong Markdown của bài viết, phân cột bằng dấu `|`, khi xây dựng sẽ tự động chuyển thành giao diện như trên — tác giả không cần viết bất kỳ mã HTML hay JavaScript nào. Cú pháp đầy đủ, khi nào nên dùng loại nào, cách làm màu sắc và trục tọa độ sao cho không gây hiểu lầm, cũng như danh sách kiểm tra trực quan hóa trước khi xuất bản đều có tại [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

Hệ thống này tham khảo triết lý biên tập của phương tiện truyền thông kể chuyện bằng hình ảnh [The Pudding](https://pudding.cool/) — câu hỏi đi trước dữ liệu, kết luận phải rõ ràng, chú thích là nhân vật chính — nhưng đã phát triển thành những "cơ quan" phù hợp riêng cho Taiwan.md: tĩnh, đa ngôn ngữ, AI có thể đọc được. Bối cảnh thiết kế đầy đủ được viết trong [Báo cáo thiết kế hệ thống trực quan hóa](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

Để xem các mô-đun này đan xen vào câu chuyện như thế nào trong một bài viết chuyên sâu thực tế, hãy đọc [Nhà ở quốc gia và Công bằng nhà ở](/vi/society/public-housing-justice) — hầu hết dữ liệu trên trang này đều đến từ nghiên cứu đó.

## Hệ thống này cũng đang tự tiến hóa

Trang bạn đang xem chính là thành quả của ba vòng tiến hóa. Vì đây là một trang nói về trục thời gian, chúng tôi dùng mô-đun trục chính sách để kể về lịch sử của chính nó:

```tw-timeline
2026-06-06 | Mười mô-đun ra đời | Sau khi nghiên cứu phương pháp phân loại biểu đồ của The Pudding và FT, nhóm đầu tiên đã xuất hiện: Con số lớn, Thẻ đối chiếu, Thanh tỷ lệ, Biểu đồ đường
2026-06-12 | Một tuần sau tăng lên 17 mô-đun | Bổ sung Độ dốc, Biểu đồ điểm, Thanh chồng, Kim tự tháp, Biểu đồ gạch huyện thành, Biểu đồ đơn vị; công cụ kiểm chứng pixel viz-shot ra đời cùng ngày, vì "markup tồn tại" và "hiển thị đúng" là hai việc khác nhau
2026-07-16 | 19 mô-đun, và đã học được sáu ngôn ngữ | Biểu đồ cung ghế ngồi và Lưới bội số nhỏ được thêm vào; các chuỗi hệ thống như "Nguồn dữ liệu" được chuyển sang kết xuất bằng sáu ngôn ngữ, biểu đồ gạch huyện thành bản tiếng Anh và Nhật không còn bị thoái hóa thành biểu đồ cột
Nguồn: Báo cáo thiết kế và tiến hóa hệ thống trực quan hóa Taiwan.md (tháng 06/2026 đến tháng 07/2026, công khai trên GitHub)
```

Trọng tâm của vòng thứ ba thực chất không phải là các loại biểu đồ mới, mà là một cuộc tự kiểm tra trung thực. Kiểm toán toàn trang phát hiện: các mô-đun bị giám sát tự động có tỷ lệ ghi nguồn 100%; nhưng ba mô-đun tần suất cao không bị giám sát lại có tới 40% để trống. Quy định đã được viết trong hướng dẫn biên tập suốt hai tháng, nhưng hành vi thực tế lại hoàn toàn chạy theo hình dáng của thiết bị đo; vì vậy lần này chúng tôi đã bổ sung thiết bị để đạt độ rộng bằng với quy định. Cùng vòng đó cũng phát hiện ra các chuỗi hệ thống trên trang tiếng Anh, Nhật, Hàn đều hiển thị bằng tiếng Trung, thậm chí có cả chữ Giản thể lẫn trong thẻ hỗ trợ tiếp cận mà không ai hay biết. Đối với một hệ thống tuyên bố "giúp LLM đọc hiểu dữ liệu Đài Loan bằng sáu ngôn ngữ", những góc khuất này còn quan trọng hơn cả các tính năng mới.

Các nghiên cứu gần đây cũng đã chứng thực hướng đi này: độ chính xác của AI đa phương thức khi tái cấu trúc giá trị biểu đồ từ hình ảnh là không đáng tin cậy, các nút văn bản mới là thứ máy móc có thể đọc ổn định. Đây chính là lý do tại sao biểu đồ gạch viết số trực tiếp lên khối và mỗi biểu đồ đều kèm theo một bảng dữ liệu ẩn. Toàn bộ quá trình nghiên cứu và quyết định thiết kế được viết trong [Báo cáo nghiên cứu sâu và thực thi hệ thống trực quan hóa v3.0](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Đọc thêm**:

- [Nhà ở quốc gia và Công bằng nhà ở](/vi/society/public-housing-justice) — Câu chuyện đầy đủ đằng sau các dữ liệu nhà ở này: Nhà ở quốc gia đã từ nhà giá rẻ trở thành thang nâng tài sản như thế nào, nguồn dữ liệu của hầu hết mô-đun trên trang này.
- [Nhìn nhận Đài Loan qua dữ liệu 22 huyện thành](/vi/geography/data-taiwan-22-cities) — Toàn bộ dữ liệu già hóa trong biểu đồ điểm, kim tự tháp và gạch huyện thành trên trang này đều đến từ phân tích đầy đủ 22 huyện thành của bài viết này.
- [Thảo luận về Đài Loan và năng lượng hạt nhân](/vi/society/taiwan-nuclear-debate) — Câu chuyện đầy đủ về ba cuộc trưng cầu dân ý trong thanh chồng: Thắng tranh luận, thua chế độ.
- [Luật Y tế](/vi/society/medical-care-act) — Câu chuyện đầy đủ về bộ số tỷ lệ điều dưỡng/bệnh nhân trong lưới bội số nhỏ: Luật có thể viết ra được một người chăm bao nhiêu giường, nhưng không viết ra được liệu có đôi bàn tay đó hay không.
- [Đại bãi miễn](/vi/history/great-recall-movement-2024) — Diễn biến sau đường đứt nét quá bán trong biểu đồ cung ghế ngồi: Lập pháp Viện không đảng nào quá bán đã dẫn đến 31 vụ bãi miễn như thế nào.
- [Khủng hoảng tỷ lệ sinh thấp tại Đài Loan](/vi/society/taiwan-low-birth-rate-crisis) — Không mua nổi nhà và không thể sinh con, một mặt khác của công bằng thế hệ.

## Nguồn hình ảnh

Bài viết này sử dụng 1 hình ảnh có giấy phép Creative Commons, được lưu tại `public/article-images/society/`:

- [Đường chân trời nhà ở thành phố Đài Bắc (góc nhìn từ núi Tượng)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Ảnh: Heeheemalu, 2026, CC BY-SA 4.0 (hero)

## Tài liệu tham khảo

[^1]: [Nền tảng thông tin bất động sản Bộ Nội vụ](https://pip.moi.gov.tw/Publicize/Info/E1050) — Các thống kê nhà ở chính thức như tỷ lệ giá nhà trên thu nhập, tỷ lệ gánh nặng nợ mua nhà, tỷ lệ sở hữu nhà riêng.

[^2]: [Trung tâm Nghiên cứu Bất động sản Đại học Chính trị](https://rer.nccu.edu.tw/article/detail/2210058908437) — Chỉ số khả năng chi trả nhà ở qua các năm, nguồn chuỗi dữ liệu tỷ lệ giá nhà trên thu nhập toàn quốc trong biểu đồ đường và thanh tỷ lệ trên trang này.

[^3]: [Thông cáo báo chí về việc bãi bỏ Điều lệ Nhà ở Quốc dân của Hành chính Viện](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Dữ liệu chính thức về tổng số hộ nhà ở quốc gia (khoảng hơn 39 vạn hộ).

[^4]: [Dữ liệu thống kê dân số Cục Hộ tịch Bộ Nội vụ](https://www.ris.gov.tw/app/portal/346) — Tỷ lệ dân số trên 65 tuổi và chỉ số già hóa của các huyện thành vào cuối năm 2025, nguồn dữ liệu cho biểu đồ điểm, kim tự tháp, gạch huyện thành và hộp giải thích trên trang này; chuỗi kiểm chứng đầy đủ xem tại 〈[Nhìn nhận Đài Loan qua dữ liệu 22 huyện thành](/vi/geography/data-taiwan-22-cities)〉.

[^5]: [Kết quả trưng cầu dân ý vụ thứ 16 năm 2018 của Ủy ban Bầu cử Trung ương (PDF)](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — Tỷ lệ đồng ý của ba cuộc trưng cầu dân ý hạt nhân (59%/47%/74%) là kết quả thẩm định chính thức của Ủy ban Bầu cử; chuỗi kiểm chứng từng vụ xem tại 〈[Thảo luận về Đài Loan và năng lượng hạt nhân](/vi/society/taiwan-nuclear-debate)〉.

[^6]: [CNA: Không đảng nào quá bán trong bầu cử lập pháp 2024](https://www.cna.com.tw/news/aipl/202401130361.aspx) — Phân bổ 113 ghế của biểu đồ cung (Quốc dân Đảng 52, Dân tiến Đảng 51, Đảng Nhân dân Đài Loan 8, không đảng phái 2) là kết quả thẩm định của Ủy ban Bầu cử; chuỗi kiểm chứng xem tại 〈[Đại bãi miễn](/vi/history/great-recall-movement-2024)〉.

[^7]: [Thông báo tiêu chuẩn tỷ lệ điều dưỡng/bệnh nhân ba ca trực của Bộ Y tế và Phúc lợi (2024)](https://www.mohw.gov.tw/) — Giá trị tiêu chuẩn cho ba cấp độ × ba ca trực trong lưới bội số nhỏ, chuỗi kiểm chứng xem tại 〈[Luật Y tế](/vi/society/medical-care-act)〉.
