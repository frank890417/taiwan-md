---
title: 'Phòng thí nghiệm Trí tuệ nhân tạo Đài Loan (Taiwan AI Labs)'
description: 'Một tổ chức nghiên cứu AI phi lợi nhuận được thành lập vào tháng 3 năm 2017 bởi "Cha đẻ của PTT" Đỗ Dịch Cẩn (Du Yijin). Phối hợp cùng đối tác chiến lược là Arting Smart để phát triển mô hình ngôn ngữ cấp doanh nghiệp FedGPT, được huấn luyện với hơn 60 tỷ token dữ liệu tiếng Trung phồn thể. Tập trung vào y tế thông minh và phòng chống chiến tranh nhận thức. Phát triển ứng dụng giãn cách xã hội COVID (Bluetooth phi tập trung).'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Trí tuệ nhân tạo',
    'Y tế thông minh',
    'Đỗ Dịch Cẩn',
    'Đổi mới công nghệ',
    'Phòng chống chiến tranh thông tin',
    'FedGPT',
    'PTT',
  ]
subcategory: '人工智慧'
author: 'idlccp02'
featured: true
lastVerified: 2026-05-07
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/台灣人工智慧實驗室.md'
sourceCommitSha: 'e3d1865a43'
sourceContentHash: 'sha256:040f2785a0ba186c'
sourceBodyHash: 'sha256:e277ffd533540e06'
translatedAt: '2026-12-12T12:13:45.502014+00:00'
---

# Taiwan AI Labs

> **Tóm tắt trong 30 giây:** Taiwan AI Labs được thành lập vào tháng 3 năm 2017 bởi "cha đẻ của PTT" Đỗ Dịch Cẩn (Tu Yi-chin) [^1], là tổ chức nghiên cứu AI hướng phi lợi nhuận đầu tiên tại châu Á. [^1] Về Đỗ Dịch Cẩn: Năm 1995, khi đang là sinh viên năm hai, ông đã sáng lập PTT trên máy tính 486 tại ký túc xá; năm 2006 gia nhập Microsoft và đến năm 2012 chuyển sang bộ phận trí tuệ nhân tạo của Microsoft (xem mô tả chức danh khu vực Châu Á - Thái Bình Dương tại P0⚠️). [^2] Mô hình ngôn ngữ: Hợp tác với đối tác chiến lược Arting Intelligence để phát triển **FedGPT** cấp doanh nghiệp, được huấn luyện trên hơn 60 tỷ token dữ liệu tiếng Trung phồn thể. [^3] Các lĩnh vực cốt lõi: Y tế thông minh, phòng chống chiến tranh nhận thức, và ứng dụng khoảng cách xã hội COVID-19 (sử dụng Bluetooth phi tập trung). [^4]

---

## Bối cảnh thành lập và triết lý cốt lõi

Taiwan AI Labs được Đốc Dĩnh Cầm (Ethan Tu) thành lập vào tháng 3 năm 2017. [^1] Vào thời điểm đó, sự phát triển AI toàn cầu chủ yếu do các gã khổng lồ công nghệ đa quốc gia lớn dẫn dắt. Đốc Dĩnh Cầm nhận thấy những lợi thế độc đáo của Đài Loan trong phần cứng bán dẫn, nhân tài phần mềm và cơ sở dữ liệu Bảo hiểm Y tế Toàn dân, nên quyết định trở về Đài Loan để sáng lập phòng thí nghiệm.

Chức danh của Đốc Dĩnh Cầm: Trong thông cáo báo chí của TSMC và một số phương tiện truyền thông được ghi nhận là "Giám đốc Nghiên cứu Khu vực châu Á-Thái Bình Dương trước đây của bộ phận AI Microsoft", nhưng Wikipedia ghi là "Bộ phận AI của Microsoft". Chức danh chính xác có sự khác biệt (xem P0⚠️), khuyến nghị tham khảo LinkedIn chính thức hoặc thông báo trên trang web Taiwan AI Labs. [^2]

Triết lý cốt lõi: "Công nghệ vì điều tốt (Tech for Good)" và "Tinh thần mã nguồn mở" — không lấy lợi ích thương mại làm mục tiêu duy nhất, mà tập trung vào các điểm đau xã hội, chia sẻ kết quả nghiên cứu với giới doanh nghiệp, chính phủ và học thuật thông qua mã nguồn mở hoặc hợp tác.

---

## Ba lĩnh vực nghiên cứu cốt lõi

### Y tế thông minh (Smart Healthcare)

Sử dụng dữ liệu Bảo hiểm Y tế Toàn dân và dữ liệu lâm sàng của Đài Loan để phát triển các ứng dụng AI trong y tế — như nhận diện hình ảnh y tế (u não, tổn thương phổi), phân tích trình tự gen AI, v.v.

Để giải quyết vấn đề quyền riêng tư của dữ liệu y tế, phòng thí nghiệm áp dụng "Học liên bang (Federated Learning)": Mô hình AI được huấn luyện cục bộ trên máy chủ của từng bệnh viện, chỉ trả về các tham số mô hình, dữ liệu bệnh nhân gốc không bao giờ rời khỏi bệnh viện, phá vỡ các "hòn đảo dữ liệu" giữa các tổ chức y tế.

### Thành phố thông minh và Giao diện Người-Máy

Bao gồm hệ thống kiểm tra bằng drone, phân tích giao thông thông minh, và AI giọng nói/văn học "Yating (雅婷)" — có thể thực hiện nhận diện giọng nói tiếng Trung địa phương chính xác (bao gồm tiếng Trung Đài Loan và sự pha trộn Trung-Anh), đồng thời có khả năng sáng tác âm nhạc.

### Phòng chống Chiến tranh Thông tin và Chiến tranh Nhận thức

Đài Loan được coi là một trong những khu vực chịu tấn công bởi tin giả nghiêm trọng nhất thế giới. Dự án "Infodemic" sử dụng AI để phân tích các hành vi phối hợp bất chính (Coordinated Inauthentic Behavior) trên mạng xã hội, định kỳ công bố báo cáo quan sát môi trường thông tin.

---

## Mô hình ngôn ngữ tiếng Trung phồn thể: FedGPT

Taiwan AI Labs cùng đối tác chiến lược là doanh nghiệp phát triển trí tuệ nhân tạo Arting (雅婷智慧) đã hợp tác xây dựng mô hình ngôn ngữ cấp doanh nghiệp **FedGPT**. Theo thông tin trên trang web chính thức, mô hình này được huấn luyện bằng công nghệ LLM tự xây dựng tại Đài Loan với hơn 60 tỷ token dữ liệu tiếng Trung phồn thể. Các câu trả lời của mô hình sẽ dựa trên cơ sở kho tri thức nội bộ của tổ chức, đồng thời thông qua phương pháp học liên kết (federated learning) để giữ kín các bí mật kinh doanh và quyền riêng tư của khách hàng trong phạm vi nội bộ tổ chức. [^3] Du Dịch Cẩn (Du Yi-chin) cũng từng giới thiệu với quốc tế về các mô hình ngôn ngữ mã nguồn mở tự xây dựng của Đài Loan là TAIDE và TAME tại Triển lãm Năng lực Cạnh tranh Quốc gia về Trí tuệ nhân tạo (AI Expo for National Competitiveness) đầu tiên tại Hoa Kỳ; trong đó TAIDE là một dự án thuộc Ủy ban Khoa học và Công nghệ Quốc gia (NSTC) (xem [TAIDE](/technology/TAIDE)). Những mô hình này cùng hướng tới việc giải quyết khó khăn mang tính cấu trúc khi tỷ trọng dữ liệu tiếng Trung phồn thể trong các tập dữ liệu huấn luyện AI toàn cầu là cực kỳ thấp, khiến việc tránh khỏi các định kiến cấu trúc từ quan điểm của tiếng Trung giản thể trở nên vô cùng khó khăn.

---

## Thực hành phòng chống dịch COVID-19

Trong giai đoạn dịch bệnh bắt đầu từ năm 2020, Taiwan AI Labs hợp tác với chính phủ để ra mắt "Ứng dụng Khoảng cách Xã hội Đài Loan": Sử dụng công nghệ Bluetooth phi tập trung, không thu thập vị trí GPS cá nhân, hỗ trợ điều tra dịch tễ trong khi đảm bảo quyền riêng tư, trở thành hình mẫu quốc tế về phòng chống dịch bằng công nghệ [^4]. Sản phẩm này cũng là ví dụ cụ thể về việc chuyển đổi đường lối nghiên cứu "Học liên bang" và "Ưu tiên quyền riêng tư" từ lý thuyết sang triển khai công cộng quy mô lớn.

---

## Tài liệu tham khảo thêm

- [Miin (迷音): Đốc Dĩnh Cầm dạy AI bắt tài khoản dẫn hướng, bản thân lại bị kiện vì ăn cắp tin](/vi/technology/miin-music-app) — Sản phẩm chủ lực của phòng thí nghiệm hướng tới công chúng, dùng AI để bắt các tài khoản thao tác phối hợp, cuối năm 2025 rơi vào vụ kiện về bản quyền do báo chí tổng hợp.
- [Phát triển Trí tuệ Nhân tạo và Chiến lược Tương lai của Đài Loan: Từ Giải Nobel Đôi năm 2024 đến Chợ Đêm Ninh Hạ](/vi/technology/artificial-intelligence-development-strategy) — Đặt Taiwan AI Labs vào bàn cờ tổng thể của "lực bá quyền phần cứng + Giải Nobel Đôi năm 2024", nhìn khoảng cách giữa TAIDE và nghiên cứu nền tảng AI toàn cầu.
- [Tại sao Đài Loan cần Kho tri thức riêng](/vi/about/why-taiwan-needs-its-own-knowledge-base) — Mặt khác của việc xây dựng năng lực AI từ dân gian: khoảng trống ngữ liệu cho mô hình, và việc từ chối trả lời các chủ đề liên quan đến Đài Loan của AI thực tế có thể đo lường được.
- [Trang web chính thức Taiwan AI Labs](https://ailabs.tw/)
- [Đốc Dĩnh Cầm — Wikipedia](https://zh.wikipedia.org/zh-tw/杜奕瑾)
- [BNext: Đốc Dĩnh Cầm trở về Đài Loan sáng lập AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab)
- [Trung tâm Nghiên cứu Môi trường Thông tin IORG Đài Loan](https://iorg.tw/)

---

## Tài liệu tham khảo

---

_Bài viết này được thực hiện bởi người đóng góp cộng đồng @idlccp02, cập nhật ngày 07-05-2026 với kết quả kiểm chứng sự thật P0 (kiểm tra chức danh tại Microsoft của Đỗ Dịch Cẩn)._

[^1]: [Taiwan AI Labs: Về chúng tôi](https://ailabs.tw/zh/關於我們/) — Xác nhận vị thế là tổ chức nghiên cứu AI phi lợi nhuận đầu tiên tại châu Á, được Đỗ Dịch Cẩn thành lập vào tháng 3 năm 2017.

[^2]: [Wikipedia: Đỗ Dịch Cẩn](https://zh.wikipedia.org/zh-tw/杜奕瑾) — Xác nhận việc thành lập PTT bằng máy tính 486 tại ký túc xá vào năm thứ hai đại học năm 1995; gia nhập Microsoft vào năm 2006; gia nhập bộ phận trí tuệ nhân tạo của Microsoft vào năm 2012 (có sự khác biệt so với mô tả P0⚠️ về chức danh chính xác là "Giám đốc Nghiên cứu khu vực Châu Á - Thái Bình Dương").

[^3]: [Taiwan AI Labs: Về chúng tôi](https://ailabs.tw/zh/%E9%97%9C%E6%96%BC%E6%88%91%E5%80%91/) — Các cột mốc trên trang web chính thức ghi nhận FedGPT được huấn luyện với hơn 60 tỷ token dữ liệu tiếng Trung phồn thể, do đối tác chiến lược Arty Smart phát triển, cũng như việc Đỗ Dịch Cẩn chia sẻ về các mô hình ngôn ngữ nguồn mở tự xây dựng tại Đài Loan là TAIDE và TAME tại AI Expo Hoa Kỳ.

[^4]: [Cục Kiểm soát Dịch bệnh thuộc Bộ Y tế và Phúc lợi: Giải thích về ứng dụng Khoảng cách xã hội Đài Loan](https://www.cdc.gov.tw/) — Xác nhận ứng dụng khoảng cách xã hội COVID-19 sử dụng công nghệ Bluetooth phi tập trung và không thu thập định vị GPS.

[^5]: [BNext: Đỗ Dịch Cẩn trở về Đài Loan thành lập AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab) — Báo cáo về bối cảnh và động lực của Đỗ Dịch Cẩn khi trở về Đài Loan để thành lập Taiwan AI Labs.
