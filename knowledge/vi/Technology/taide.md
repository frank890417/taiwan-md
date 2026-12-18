---
title: 'TAIDE: Đối đầu giữa 7 tỷ tham số và 175 tỷ tham số, tại sao Đài Loan vẫn cần tự phát triển mô hình ngôn ngữ riêng'
description: 'Ngày 14 tháng 6 năm 2023, Hội đồng Khoa học và Công nghệ Quốc gia (NSTC) đã trình làng TAIDE, mô hình ngôn ngữ lớn tiếng Trung phồn thể đầu tiên của Đài Loan. Dựa trên mô hình mã nguồn mở của Meta, mô hình này chỉ có 7 tỷ tham số; đến tháng 4 năm 2024, phiên bản thương mại LX-7B và phiên bản học thuật/nghiên cứu LX-13B đã được phát hành dưới dạng đăng ký cấp phép. Được huấn luyện bằng các văn bản bản địa có bản quyền hợp pháp, mô hình đã phát triển thành công các ứng dụng như truy vấn nông nghiệp, giảng dạy tiếng Đài Loan, chấm điểm bài luận và trợ lý công văn, với hơn 180.000 lượt tải xuống, đồng thời cũng vấp phải hai rào cản về năng lực tính toán và dữ liệu tiếng Trung phồn thể. Từ năm 2025, dự án sẽ do Trung tâm Mạng Quốc gia tiếp nhận, chiến lược không còn theo đuổi quy mô lớn nhất mà hướng tới xây dựng kho ngữ liệu AI chủ quyền và triển khai trên các thiết bị đầu cuối.'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'Mô hình ngôn ngữ lớn',
    'Tiếng Trung phồn thể',
    'Hội đồng Khoa học và Công nghệ Quốc gia',
    'AI chủ quyền',
    'AI tạo sinh',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: '中級'
readingTime: 8
curation: 'incubating'
rationale:
  why_this_hook: '「70 億對 1750 億」是最具體的落差，也是全篇錨點「選擇」的起點。'
  whats_excluded: '不寫聯發科 Breeze、台智雲、Project TAME 等其他繁中模型。'
  where_it_hedges: '經費有 2 億多元與 2 至 3 億元兩種說法，文中用 2 億多元。新模型預計 2026 年底前公布，截稿時尚未見公開釋出紀錄。人工智慧基本法三讀日期多數來源為 2025 年 12 月 23 日，個別來源作 12 月 24 日，文中用 12 月 23 日。'
  whos_pushing_back: '受訪的資深 AI 專家認為 2、3 億元太少，30 億元還差不多。iThome 指出 TAIDE 至今尚未看到實際應用案例。'
translatedFrom: 'Technology/TAIDE.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:68ab6c709395c55e'
sourceBodyHash: 'sha256:04e1789e671b6987'
translatedAt: '2026-12-18T18:47:38.956505+00:00'
---

# TAIDE: Đối đầu giữa 7 tỷ và 175 tỷ tham số, tại sao Đài Loan vẫn phải tự phát triển mô hình ngôn ngữ riêng?

> **Tóm tắt trong 30 giây:** Ngày 14/6/2023, Hội đồng Khoa học và Công nghệ Quốc gia (NSTC) đã trình diễn TAIDE, mô hình ngôn ngữ lớn tiếng Trung phồn thể đầu tiên của Đài Loan với chỉ 7 tỷ tham số, trong khi đối thủ ChatGPT sở hữu 175 tỷ. Điểm khác biệt của TAIDE nằm ở tính bản sắc: được huấn luyện bằng dữ liệu tiếng Trung phồn thể được cấp phép hợp pháp tại Đài Loan, viết theo văn phong quen thuộc của người Đài Loan và ngăn chặn các câu hỏi không phù hợp. Sau ba năm, mô hình này đã phát triển thành công cụ tra cứu nông nghiệp, dạy tiếng Đài, chấm bài văn và trợ lý công văn, đạt hơn 180.000 lượt tải xuống, dù vẫn đang đối mặt với hai rào cản về năng lực tính toán và dữ liệu. TAIDE là canh bạc cho việc liệu trong tương lai, khi đặt câu hỏi cho AI, người Đài Loan có được quyền lựa chọn của riêng mình hay không. [^1][^4]

## Bản demo dịch thuật tại buổi họp báo

Ngày 14/6/2023, NSTC đã tổ chức "Buổi họp báo công bố thành quả giai đoạn một của dự án TAIDE", trình diễn mô hình 7B của công cụ đối thoại trí tuệ nhân tạo đáng tin cậy mang tên TAIDE. Trong video demo tại buổi họp báo, mô hình đã dịch cụm từ tiếng Anh "Taiwan's own Jay Chou" thành 「Ca sĩ Đài Loan Châu Kiệt Luân」 (Jay Chou), "K-Pop sensation BTS" thành 「Nhóm nhạc nam Hàn Quốc BTS」, và còn có thể viết thư gợi ý 5 địa điểm du lịch nhất định phải đến tại Đài Loan. [^1][^5]

7B có nghĩa là 7 tỷ tham số. Tại thời điểm đó, ChatGPT sử dụng GPT-3.5 với 175 tỷ tham số, nghĩa là TAIDE chỉ bằng 1/25 so với đối thủ. Chủ tịch NSTC Ngô Chính Trung (Wu Cheng-chung) phát biểu tại buổi họp báo rằng, TAIDE sẽ lấy văn hóa Đài Loan làm nền tảng, tích hợp ngôn ngữ, giá trị và phong tục tập quán đặc thù của địa phương để mô hình có thể hiểu và đáp ứng nhu cầu của người dùng bản địa. [^1][^5]

Mô hình 7B này là sản phẩm trung gian đầu tiên của TAIDE, được phát triển và tinh chỉnh bởi các chuyên gia học thuật dựa trên nguyên mẫu LLaMA mã nguồn mở của Meta. Bốn khía cạnh thử nghiệm thực tế bao gồm: tóm tắt tự động, dịch văn bản, viết thư và viết bài luận; đặc biệt khả năng xử lý tiếng Trung phồn thể và đưa ra câu trả lời ổn định, chính xác hơn. [^1][^8]

## Tại sao cần một mô hình ngôn ngữ riêng?

Sau khi ChatGPT ra mắt vào cuối năm 2022, nửa năm sau đó, Baidu của Trung Quốc cũng công bố chatbot phiên bản tiếng Hoa mang tên Wenxin Yiyan (Ernie Bot). Đài Loan là một trong số ít các quốc gia sử dụng tiếng Trung phồn thể, do đó việc xây dựng mô hình ngôn ngữ lớn tiếng Trung phồn thể riêng đã trở thành vấn đề cấp thiết. [^3]

Vấn đề còn liên quan đến quan điểm. Trong dữ liệu huấn luyện AI toàn cầu, tiếng Trung giản thể chiếm đa số, trong khi tiếng Trung phồn thể chiếm tỷ lệ cực thấp, khiến các mô hình thường xuyên đưa ra câu trả lời mang thói quen ngôn ngữ và định kiến quan điểm của Trung Quốc đại lục. Tổng giám đốc công ty tư vấn Ernst & Young (EY), Vạn Ấu Quân (Wan You-jun) chỉ ra rằng, một trong những đặc trưng của chatbot AI là "tính chất xâm lăng văn hóa rất mạnh". [^3][^13]

Cuối tháng 1/2023, Giáo sư Lý Dục Kiệt (Li Yu-chieh) từ Khoa Toán ứng dụng, Đại học Dương Minh Giao Thông đã trình dự án nghiên cứu phát triển mô hình ngôn ngữ lớn của Đài Loan lên Chủ tịch NSTC Ngô Chính Trung. Ông Ngô ngay lập tức phê duyệt khoản kinh phí hơn 200 triệu New Taiwan dollar từ quỹ phát triển khoa học liên bộ để thực hiện nhiệm vụ: xây dựng công cụ đối thoại TAIDE bằng tiếng Trung phồn thể trước tháng 3/2024 và thiết lập Trung tâm đánh giá trí tuệ nhân tạo. [^3]

Lý Dục Kiệt là tổng điều phối viên của dự án TAIDE, đứng sau là một đội ngũ liên bộ và liên đơn vị, với NSTC là đơn vị hướng dẫn và Viện Nghiên cứu Quốc gia (Academia Sinica) là đơn vị thực hiện. [^16] Trung tâm Mạng quốc gia thuộc Viện Nghiên cứu Quốc gia chịu trách nhiệm xây dựng siêu máy tính thế hệ mới và nền tảng dịch vụ ứng dụng; Trung tâm Chính sách Khoa học và Công nghệ chịu trách nhiệm thu thập và xử lý dữ liệu huấn luyện; Bộ Phát triển Kỹ thuật số chịu trách nhiệm kiểm chứng cấu trúc môi trường và đánh giá mô hình. Theo thống kê của tạp chí _天下 (天下雜誌)_, dự án quy tụ ít nhất 16 đơn vị bao gồm Viện Nghiên cứu Quốc gia, Bộ Phát triển Kỹ thuật số, Viện Trung ương Nghiên cứu và các trường đại học. [^1][^2][^3]

## Khóa học tiếng Trung bổ sung trong bốn tháng

Giáo sư Lý Dục Kiệt mô tả rằng TAIDE giống như việc "bổ sung khóa học tiếng Trung" dựa trên nguyên mẫu LLaMA. Tài liệu dùng để "học bổ túc" là 10.236 MB dữ liệu do 15 cơ quan chính phủ cung cấp, trong đó hơn 70% đến từ mạng tin tức tiếng Trung của Thông tấn xã Trung ương (CNA), vốn sở hữu kho lưu trữ 4 triệu tin tức. Ông Lý cho biết, vì CNA ít sử dụng các tiêu đề giật gân, nên giọng văn của TAIDE giống như một trợ lý chuyên nghiệp và nghiêm túc. [^3][^8]

Nguồn tài liệu phải được cấp phép hợp pháp hoàn toàn. NSTC nhấn mạnh rằng tất cả văn bản dùng để huấn luyện mô hình đều đã được cấp quyền sử dụng hợp pháp, đây chính là nguồn gốc của chữ "đáng tin cậy" trong tên gọi TAIDE. Nhóm nghiên cứu còn mở rộng thêm các ký tự và từ vựng tiếng Trung phồn thể để văn bản tạo ra mượt mà, chính xác và mang đậm đặc sắc Đài Loan hơn. [^1][^7]

Tuy nhiên, mô hình 7B vào tháng 6/2023 vẫn chưa thể đưa vào sử dụng trong công nghiệp. Tại buổi họp báo, ông Lý thừa nhận rằng khi văn bản quá dài, mô hình sẽ không thể tóm tắt hoặc dịch thuật; phải đợi đến phiên bản mô hình lớn 13B mới đủ khả năng phục vụ doanh nghiệp. Mục tiêu giai đoạn tiếp theo là trình diễn mô hình 13B và khả năng ngăn chặn các phản hồi không phù hợp, ví dụ như từ chối trả lời cách chế tạo súng đạn hay ma túy. [^1][^8]

Ông Lý còn nghĩ đến những ứng dụng xa hơn. Ông cho biết nếu đưa "bách khoa toàn thư về lừa đảo" vào làm kho ngữ liệu, khi người dân nghi ngờ mình gặp lừa đảo, ít nhất họ có thể hỏi TAIDE về các trường hợp tương tự để được nhắc nhở rằng đầu tư luôn đi kèm rủi ro. [^8]

## Đưa mô hình đến tay mọi người

Ngày 15/4/2024, đội ngũ TAIDE chính thức phát hành mã nguồn mở phiên bản thương mại TAIDE LX-7B, trong khi phiên bản học thuật TAIDE LX-13B có thể tiếp cận thông qua đăng ký cấp phép và ký kết biên bản ghi nhớ hợp tác. Cả hai mô hình đều dựa trên Llama 2 của Meta, được phát triển thông qua việc thu thập và huấn luyện bằng văn bản tiếng Trung phồn thể và dữ liệu bản địa. [^2][^6]

Các mô hình được phát hành đã tăng cường huấn luyện năm chức năng chính: tóm tắt tự động, viết thư, viết bài luận, dịch Trung-Anh và Anh-Trung, đồng thời phát triển khả năng đối thoại đa lượt. NSTC báo cáo trước Lập pháp viện rằng hiệu suất của hai mô hình trong năm nhiệm vụ này đã có thể tương đương với ChatGPT 3.5. [^2][^6]

Chưa đầy nửa tháng, LX-7B đã đạt hơn 6.000 lượt tải xuống. Sau khi Meta công bố Llama 3 vào ngày 19/4, đội ngũ TAIDE chỉ mất 4 ngày để hoàn thành mô hình Llama 3-TAIDE-LX-8B-Chat-Alpha1 và phát hành công khai vào ngày 29/4. Đến tháng 2/2025, nhóm tiếp tục phát hành mô hình 8B dựa trên nền tảng Llama 3.1. [^2][^4]

Ngày 11/12/2023, Bộ trưởng Bộ Phát triển Kỹ thuật số Đường Phụng (Tang Feng) tiết lộ rằng phiên bản thử nghiệm TAIDE chạy trên máy tính cá nhân chính là công cụ bà dùng để trả lời email tiếng Trung hàng ngày. Từ phiên bản thứ 1 đến phiên bản thứ 11, khả năng sử dụng đã có sự tiến bộ rõ rệt. Bà Đường cũng nhấn mạnh: "Mỗi email tôi gửi đi, tôi đều kiểm tra kỹ từng chữ một." [^9]

## Các mô hình đang phát triển theo hướng nào?

Thiết kế của TAIDE vốn không nhằm tạo ra một chatbot làm tất cả mọi thứ. Lý Dục Kiệt giải thích rằng có thể hiểu TAIDE như một mô hình sơ khai biết nói tiếng Trung phồn thể; sau khi các đơn vị đưa về, họ sẽ tinh chỉnh dựa trên nhu cầu để biến nó thành công cụ chuyên dụng cho từng lĩnh vực. Trong quá trình đó, dữ liệu phát sinh cũng chỉ lưu trữ tại phần cứng của chính đơn vị đó chứ không gửi về cho các công ty lớn như OpenAI. [^3]

"Thần Nông TAIDE" (Shennong TAIDE) của Đại học Trung Hưng là một trong những ví dụ sớm nhất. Phó Giáo sư Phạm Diệu Trung (Fan Yao-zhong) thuộc Khoa Kỹ thuật Thông tin đã dẫn dắt sinh viên xây dựng hệ thống tra cứu kiến thức nông nghiệp, và vào tháng 12/2023, họ đã chuyển đổi công cụ từ ChatGPT sang TAIDE. Mặc dù việc đưa TAIDE vào đòi hỏi vài giờ huấn luyện thay vì dùng được ngay như ChatGPT, nhưng độ chính xác tiếng Trung của hệ thống đã tăng lên rõ rệt. Ông Phạm đã tính toán: trước đây với Shennong GPT, mỗi câu hỏi trả lời phải trả cho OpenAI khoảng 1 đến 2 New Taiwan dollar, nhưng khi chuyển sang TAIDE, chi phí duy nhất là tiền điện cho hai máy tính của phòng thí nghiệm. [^3]

Đội ngũ Đại học Đài Nam đã dùng TAIDE để tạo ra robot đối thoại tiếng Đài nhằm dạy học sinh tiểu học và trung học học tiếng Đài. Vào tháng 10/2024, Đại học Đài Nam hợp tác với Ubitus ra mắt robot học song ngữ "TaiYingHui", biến TAIDE thành công cụ học tập song ngữ và bảo tồn văn hóa Đài Loan. Đại học Dương Minh Giao Thông cũng huấn luyện các phiên bản TAIDE tiếng Đài và tiếng Khách Gia (Hakka), kết hợp giao diện AI giọng nói để máy tính có khả năng nghe, nói, đọc, viết bằng tiếng Hoa, tiếng Đài, tiếng Khách Gia và tiếng Anh. [^2][^12]

Nhóm của Giáo sư Ngô Tuấn Hưng (Wu Chun-hsing) tại Đại học Cao Hùng đã phát triển nền tảng ứng dụng AI tạo sinh mã nguồn mở Kuwa GenAI OS, tích hợp sẵn mô hình TAIDE để các nhà phát triển có thể linh hoạt kết nối với các chức năng ngoại vi, cho phép người dùng tương tác qua giao diện web đơn giản. Viện Trung ương Nghiên cứu sử dụng TAIDE để trả lời các câu hỏi hành chính thường gặp, trong khi các công ty tư nhân dùng nó làm dịch vụ chăm sóc khách hàng thông minh. [^2][^7]

Trong giáo dục cũng có chỗ đứng cho TAIDE. Dự án Write AI do Giáo sư Thái Tông Hàn (Tsai Tsung-han) từ Đại học Trung ương chủ trì, dựa trên nền tảng dự án TAIDE của NSTC, đã thu thập hàng nghìn dữ liệu chấm thi tiêu chuẩn từ Trung tâm Khảo thí để mở rộng quy mô huấn luyện lên hàng trăm nghìn bản, nhằm tạo ra mô hình AI chuyên dụng cho giáo dục Đài Loan. Thời gian chấm bài luận đã rút ngắn từ 7 phút xuống còn 15 giây, giúp giáo viên có thêm thời gian để tập trung vào việc dạy học theo năng lực từng học sinh. [^10]

Tháng 12/2023, Trung tâm Đánh giá Trí tuệ Nhân tạo Đài Loan trực thuộc Bộ Phát triển Kỹ thuật số chính thức đi vào hoạt động, và TAIDE là mô hình ngôn ngữ lớn đầu tiên được đưa vào kiểm định. [^3]

## Hai rào cản về năng lực tính toán và dữ liệu

Rào cản thứ nhất của TAIDE là năng lực tính toán. Giai đoạn đầu phát triển mô hình sử dụng siêu máy tính Taiwan $\text{杉}$ số 2 (Taiwan $\text{杉}$ No. 2), sau đó đội ngũ đã mua 9 máy chủ DGX H100 với 72 chip GPU, cung cấp năng lực tính toán 4.8 PF chuyên dụng cho phát triển TAIDE. Từ năm 2025, Trung tâm Mạng quốc gia sẽ tiếp quản dự án TAIDE trong bốn năm với kinh phí năm đầu là 140 triệu New Taiwan dollar, nhưng 9 máy chủ H100 này sẽ chuyển từ tính toán chuyên dụng sang tính toán dùng chung quy mô lớn hơn. Do phải chia sẻ tài nguyên với các dự án nghiên cứu khoa học khác, nguồn lực khả dụng cho TAIDE có thể sẽ ít hơn trước. [^4]

Rào cản thứ hai là dữ liệu. Việc thu thập dữ liệu tiếng Trung phồn thể được cấp phép hợp pháp không hề dễ dàng, gây khó khăn trong việc tập hợp lượng lớn dữ liệu để huấn luyện, đó là lý do đến nay TAIDE vẫn chưa phát hành phiên bản có quy mô tham số lớn hơn. Phó Viện trưởng Học viện Thông tin Đại học Dương Minh Giao Thông, Ngô Nghị Thành (Wu Yi-cheng) thẳng thắn thừa nhận rằng sự phát triển của Đài Loan trong lĩnh vực AI, từ phần cứng, kinh nghiệm đến kinh phí, "gần như thiếu hụt mọi thứ". [^3][^4]

Chiến lược cũng theo đó mà chuyển hướng. Từ việc tiên phong ra mắt mô hình ngôn ngữ bản địa hóa tiếng Trung phồn thể ở giai đoạn đầu, sang việc giảm tần suất cập nhật vào năm 2025, TAIDE chọn cách phát hành các phiên bản mô hình mã nguồn mở có đặc sắc quan trọng, đồng thời huấn luyện mô hình bằng dữ liệu đa dạng giá trị để nhấn mạnh nét đặc trưng phù hợp với các giá trị đa dạng tại Đài Loan. Trong nước đã có các đội ngũ như MediaTek hay Tai-智-雲 (Tai-Cloud) phát hành mô hình tiếng Trung phồn thể, và khả năng xử lý dữ liệu tiếng Trung của các mô hình mã nguồn mở quốc tế cũng không ngừng tiến bộ; TAIDE không còn theo đuổi việc nhanh hơn, mà là khác biệt hơn. [^4]

> **📝 Ghi chú của biên tập viên:** Đừng dùng số lượng tham số để đánh giá TAIDE. Khoảng cách giữa 7 tỷ và 175 tỷ là khoảng cách về ngân sách, không phải khoảng cách về năng lực. Một chuyên gia AI kỳ cựu thẳng thắn cho biết, nếu làm bằng nguồn lực quốc gia, đầu tư 200-300 triệu New Taiwan dollar vẫn là quá ít, phải tầm 3 tỷ mới xứng đáng. Mục tiêu ngay từ đầu của TAIDE là trở thành mô hình hiểu Đài Loan nhất, không theo đuổi sự lớn mạnh: mô hình nhỏ, nhiệm vụ cụ thể, dữ liệu không xuất biên giới — ba điểm này cộng lại mới chính là thiết kế cốt lõi của nó.

## Điểm đến tiếp theo của AI chủ quyền

Bước tiếp theo của TAIDE đã vượt ra ngoài phạm vi bản thân mô hình. Bộ Phát triển Kỹ thuật số đang xây dựng kho ngữ liệu huấn luyện AI chủ quyền Đài Loan, cung cấp ngữ liệu chất lượng cao bằng tiếng Trung phồn thể với quan điểm của Đài Loan để các nhà phát triển trong nước sử dụng, đồng thời hy vọng được các mô hình mã nguồn mở nước ngoài áp dụng. Bộ cũng đang soạn thảo dự luật thúc đẩy việc tận dụng và đổi mới dữ liệu nhằm khuyến khích khu vực công mở dữ liệu cho nghiên cứu AI. [^4]

Các quy định pháp lý cũng đang chuyển từ dự thảo thành luật. Dự thảo Luật Cơ bản về Trí tuệ Nhân tạo do NSTC soạn thảo đã nêu rõ 7 nguyên tắc cơ bản: phát triển bền vững, quyền tự chủ của con người, bảo vệ quyền riêng tư, an ninh và an toàn, tính minh bạch và có thể giải thích được, công bằng không phân biệt đối xử và trách nhiệm giải trình. Ngày 23/12/2025, Lập pháp viện đã thông qua lần ba Luật Cơ bản về Trí tuệ Nhân tạo; luật sẽ được công bố và thực thi vào ngày 14/1/2026 với tổng cộng 20 điều khoản, trong đó NSTC là cơ quan quản lý trung ương. [^4][^15]

Ngày 27/10/2026, Chủ tịch NSTC Ngô Thành Văn (Wu Cheng-wen) phát biểu tại Lập pháp viện rằng TAIDE đã có những bước phát triển xa hơn, bao gồm các phiên bản mới cho cả mô hình ngôn ngữ và mô hình hành vi, dự kiến sẽ công bố vào cuối năm và mở cho tư nhân sử dụng. Đồng thời, Bộ Phát triển Kỹ thuật số cũng đang nhanh chóng xây dựng kho ngữ liệu AI chủ quyền dựa trên tiếng Trung phồn thể và văn hóa bản địa. [^14]

Theo báo cáo của Nikkei Asia vào tháng 7/2026, Đài Loan đang đẩy nhanh việc phát triển các mô hình AI tạo sinh của riêng mình với mục tiêu bảo tồn ngôn ngữ và văn hóa địa phương, giảm sự phụ thuộc vào các hệ thống AI nước ngoài. Báo cáo chỉ ra rằng TAIDE kết hợp dữ liệu bản địa Đài Loan với các mô hình nền tảng mã nguồn mở như Gemma của Google để huấn luyện. Phó nghiên cứu viên Hoàng Hãn Huyên (Huang Han-hsuan) từ Viện Trung ương Nghiên cứu gọi TAIDE là một "pháo đài" kỹ thuật số, có thể bảo vệ tính tự chủ về ngôn ngữ, lịch sử và xã hội của Đài Loan. Ông nói rằng nếu không phát triển năng lực AI bản địa, điều đó tương đương với việc giao "bộ não" của xã hội cho bên ngoài. [^13]

Vào tháng 5/2025, mô hình TAIDE đã có mặt trên Qualcomm AI Hub. Nhóm của Giáo sư Thái Tông Hàn từ Đại học Trung ương đã tối ưu hóa Llama3-TAIDE-LX-8B và triển khai lên các nền tảng Snapdragon X Elite và Snapdragon 8 Elite; kết quả thử nghiệm thực tế cho thấy thời gian phản hồi chữ đầu tiên từ 0.21 đến 6.77 giây, với tốc độ xuất ra 10 token mỗi giây. TAIDE đã đi từ một dự án chính phủ tiến vào các thiết bị đầu cuối, bắt đầu có con đường thứ hai. [^11]

> **✦** "Chúng ta có thể không đối đầu trực tiếp được với những cỗ máy khổng lồ ngay lập tức, nhưng khi có công cụ đối thoại của riêng mình, ít nhất mọi người sẽ có sự lựa chọn." — Lý Dục Kiệt, Tổng điều phối viên dự án TAIDE [^3]

Từ mô hình 7B vào tháng 6/2023 đến nay, số lượng tham số của TAIDE vẫn chưa đuổi kịp ChatGPT, và các ứng dụng cũng chưa thể nở rộ khắp nơi. Tuy nhiên, nó đã để lại ba thứ: một mô hình nền tảng tiếng Trung phồn thể được phát hành mã nguồn mở, một thế hệ nhân tài AI Đài Loan được đào tạo, và một mệnh đề có thể kiểm chứng được. Ngô Nghị Thành cho biết, sau khi hoàn thành một chu trình dự án, ý nghĩa quan trọng hơn đối với Đài Loan là nâng tầm môi trường nuôi dưỡng AI. Thứ mà TAIDE đặt cược chưa bao giờ là tham số, mà là sự lựa chọn: liệu trong tương lai, khi người Đài Loan đặt câu hỏi cho AI, họ có một tùy chọn được trả lời bằng ngôn ngữ Đài Loan, dữ liệu Đài Loan và các giá trị của Đài Loan hay không. [^3][^4]

## Đọc thêm

- [Phát triển trí tuệ nhân tạo tại Đài Loan và chiến lược tương lai: Tấm vé phần cứng đã có, trận chiến tiếp theo ở đâu?](/vi/technology/artificial-intelligence-development-strategy) — Vị thế của TAIDE trong chiến lược AI tổng thể của Đài Loan.
- [Taiwan AI Labs](/vi/technology/taiwan-ai-labs) — Viện nghiên cứu AI phi lợi nhuận do Đỗ Dịch Cẩn (Du Yi-chin) sáng lập, một lộ trình khác để xây dựng mô hình tiếng Trung phồn thể từ khu vực tư nhân.
- [Ngành bán dẫn](/vi/technology/taiwan-semiconductor-industry) — Nền tảng chip và năng lực tính toán đứng sau TAIDE.
- [AI tạo sinh và chiến tranh thông tin tại Đài Loan](/vi/society/generative-ai-and-taiwan-information-warfare) — Một khía cạnh khác của AI tạo sinh trong môi trường thông tin tại Đài Loan.
- [Trang web chính thức của TAIDE](https://taide.tw/) — Tải mô hình và lịch trình dự án.

## Tài liệu tham khảo

[^1]: [NSTC: Công bố thành quả sơ bộ của công cụ đối thoại TAIDE, sự hội tụ của chính phủ, doanh nghiệp và học viện](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — Buổi họp báo giai đoạn một ngày 14/6/2023, mô hình 7B, bốn năng lực và phân công liên bộ.

[^2]: [NSTC: Một năm thành công của TAIDE, sự hợp tác công tư cùng thúc đẩy mô hình ngôn ngữ lớn mang đặc sắc Đài Loan](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Buổi công bố thành quả ngày 3/5/2024, LX-7B và LX-13B, 6.000 lượt tải, ra mắt Llama 3 trong bốn ngày và các ứng dụng đa dạng.

[^3]: [Tạp chí Thiên Hạ: "Ngăn chặn sự xâm lăng văn hóa AI từ Trung Quốc" - Mô hình ngôn ngữ lớn tiếng Trung phồn thể đầu tiên của Đài Loan TAIDE có thể làm được gì?](https://www.cw.com.tw/article/5129076) — Xâm lăng văn hóa, ngân sách hơn 200 triệu New Taiwan dollar, 4 triệu ngữ liệu từ CNA, Shennong TAIDE và đánh giá chuyên gia.

[^4]: [iThome: Từ mô hình chủ quyền chuyển sang mở rộng năng lực tính toán công cộng và kho ngữ liệu tiếng Trung phồn thể — Bước tiếp theo trong chiến lược AI chủ quyền của Đài Loan](https://www.ithome.com.tw/news/168121) — Kinh phí 200 triệu New Taiwan dollar, năng lực tính toán 9 máy H100, 180.000 lượt tải, chuyển hướng chiến lược và kho ngữ liệu chủ quyền.

[^5]: [TechNews: Công cụ đối thoại AI phiên bản Đài Loan sẽ ra mắt mô hình lớn vào cuối năm, đặt nền móng cho phát triển thương mại](https://technews.tw/2023/06/15/taide/) — Demo dịch thuật tại họp báo, kinh phí 200-300 triệu New Taiwan dollar và so sánh tham số 175B với 7B.

[^6]: [Ủy ban Giáo dục và Văn hóa thuộc Lập pháp viện: Hiện trạng thúc đẩy Trí tuệ nhân tạo (AI) và hướng đi tương lai](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — NSTC báo cáo tiến trình TAIDE trước Lập pháp viện, năm nhiệm vụ chính có thể tương đương ChatGPT 3.5, phương thức cấp phép phiên bản học thuật 13B và kế hoạch phiên bản chuyên dụng trong tương lai.

[^7]: [iThome: NSTC đã phát hành mô hình ngôn ngữ tiếng Trung phồn thể TAIDE-LX-7B!](https://www.ithome.com.tw/news/162312) — Phát hành LX-7B ngày 15/4/2024, văn bản được cấp phép hợp pháp, nền tảng Kuwa và các trường hợp ứng dụng trong nhiều lĩnh vực.

[^8]: [Đài phát thanh Trung ương: Công cụ đối thoại AI đáng tin cậy phiên bản Đài Loan công bố thành quả sơ bộ: Biết dịch thuật, viết thư, tóm tắt tự động](https://www.rti.org.tw/news?uid=3&pid=59096) — Lý Dục Kiệt về việc "bổ sung khóa học tiếng Trung", mô hình 7B chưa thể dùng cho công nghiệp và ý tưởng bách khoa toàn thư về lừa đảo.

[^9]: [Thông tấn xã Trung ương: Đường Phụng: Bản thử nghiệm thứ 11 của công cụ AI TAIDE có khả năng viết thư rất cao](https://www.cna.com.tw/news/aipl/202312110153.aspx) — Ngày 11/12/2023, Đường Phụng dùng bản thử nghiệm TAIDE để viết thư, từ phiên bản 1 đến phiên bản 11.

[^10]: [Thành phố tương lai @ Thiên Hạ: Từ TAIDE đến Write AI: Chấm bài luận rút ngắn từ 7 phút xuống 15 giây, giải phóng giáo viên tập trung vào dạy học theo năng lực](https://futurecity.cw.com.tw/article/3860) — Thái Tông Hàn nói về EDU TAIDE và Write AI, dữ liệu từ Trung tâm Khảo thí và đội ngũ mô hình.

[^11]: [Qualcomm: Các mô hình TAIDE được thêm vào Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — TAIDE lên Qualcomm AI Hub, đội ngũ Đại học Trung ương tối ưu hóa, kết quả thử nghiệm trên nền tảng Snapdragon.

[^12]: [Ubitus: Ubitus và Đại học Đài Nam ra mắt robot ảo TaiYingHui dựa trên TAIDE](https://ubitus.ai/taide/) — Ra mắt robot học song ngữ TaiYingHui vào tháng 10/2024.

[^13]: [Taiwan News: Đài Loan phát triển mô hình AI để bảo vệ ngôn ngữ và văn hóa](https://www.taiwannews.com.tw/news/6402476) — Báo cáo của Nikkei Asia về TAIDE như một pháo đài kỹ thuật số, Hoàng Hãn Huyên nói về "bộ não" xã hội và nền tảng Gemma.

[^14]: [Thông tấn xã Trung ương: NSTC: TAIDE đã có bước phát triển mới, sẽ công bố mô hình mới trước cuối năm](https://www.cna.com.tw/news/aipl/202610270268.aspx) — Ngày 27/10/2026, Ngô Thành Văn dự báo công bố mô hình ngôn ngữ và hành vi mới trước cuối năm và mở cho tư nhân sử dụng.

[^15]: [AI Policy Tracker: Luật Cơ bản về Trí tuệ Nhân tạo của Đài Loan đã được ban hành và có hiệu lực](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — Luật Cơ bản về Trí tuệ Nhân tạo được thông qua lần ba vào ngày 23/12/2025, công bố thực thi vào ngày 14/1/2026, NSTC là cơ quan quản lý trung ương.

[^16]: [Trang web chính thức của TAIDE](https://taide.stpi.niar.org.tw/) — Đơn vị hướng dẫn là NSTC, đơn vị thực hiện là Viện Nghiên cứu Quốc gia, dự án bắt đầu từ ngày 27/4/2023.
