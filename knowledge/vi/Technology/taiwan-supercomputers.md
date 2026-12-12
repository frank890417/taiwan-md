---
title: 'Siêu máy tính Đài Loan: Có khả năng chế tạo chip nhanh nhất thế giới, nhưng suýt chút nữa không có năng lực tính toán của riêng mình'
description: 'Tháng 5/2018, Taiwania 1 được đưa vào hoạt động trong phòng máy rộng 33m², đạt 1,33 PFLOPS, lọt top 100 thế giới. Bảy tháng sau, Taiwania 2 vươn lên vị trí thứ 20 với 9 PFLOPS. Bảy năm sau, Nano 4 của Jinguang 26 đạt 81,5 PFLOPS, Đài Loan cuối cùng đã có năng lực tính toán để huấn luyện các mô hình lớn, nhưng điện năng, nhân tài và mục đích sử dụng mới là thử thách tiếp theo.'
date: 2026-12-11
category: 'Technology'
tags:
  [
    'Siêu máy tính Đài Loan',
    'Taiwania',
    'Trung tâm Siêu máy tính Quốc gia (NCHC)',
    'TOP500',
    'Trí tuệ nhân tạo',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-11
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 10
curation: 'incubating'
translatedFrom: 'Technology/超級電腦.md'
sourceCommitSha: '0a19bca323'
sourceContentHash: 'sha256:445b1ff61706494e'
sourceBodyHash: 'sha256:41958164070dc6fd'
translatedAt: '2026-12-12T05:00:46+08:00'
---

# Siêu máy tính Đài Loan: Có khả năng chế tạo chip nhanh nhất thế giới, nhưng suýt chút nữa không có năng lực tính toán của riêng mình

> **Tóm tắt trong 30 giây:** Đài Loan giúp cả thế giới chế tạo chip AI; quy trình sản xuất tiên tiến của TSMC cùng các máy chủ AI từ Foxconn và Quanta đang chống đỡ phần lớn phần cứng AI toàn cầu. Tuy nhiên, trước năm 2018, Đài Loan chỉ có duy nhất một siêu máy tính cấp quốc gia mang tên Forerunner với sức mạnh 177 TFLOPS; các dự án nghiên cứu phải xếp hàng chờ đợi máy móc, khiến độ phân giải mô phỏng buộc phải giảm xuống mức tối thiểu. Bảy năm sau, Nano 4 của Jinguang 26 (晶創 26) đã vươn lên vị trí thứ 29 trong bảng xếp hạng TOP500 toàn cầu với 81,5 PFLOPS, giúp Đài Loan cuối cùng cũng sở hữu năng lực tính toán đủ để huấn luyện các mô hình ngôn ngữ lớn.

![Siêu máy tính Taiwania 3](/article-images/technology/taiwania-3-supercomputer.webp)

_Chú thích ảnh: Siêu máy tính Taiwania 3. Ảnh: Viện Nghiên cứu Quốc gia, phát hành qua Focus Taiwan của Trung ương Xã, Wikimedia Commons, theo điều khoản cấp phép dữ liệu chính phủ phiên bản 1 (OGDL-Taiwan-1.0)._

Tháng 11 năm 2018, bảng xếp hạng siêu máy tính TOP500 thế giới được công bố, một cỗ máy mang tên Taiwania 2 đứng thứ 20, và đạt vị trí thứ 10 trong danh sách hiệu suất năng lượng Green500. Đây là thành tích tốt nhất của siêu máy tính Đài Loan kể từ khi có mặt trên bảng xếp hạng, chỉ đứng sau Mỹ, Trung Quốc, Thụy Sĩ, Nhật Bản, Đức, Hàn Quốc, Ý và Pháp. [^1]

Thứ hạng này cần được đặt cạnh một thực tế khác: Các tấm wafer của TSMC, máy chủ của Quanta và dây chuyền lắp ráp của Foxconn đang nâng đỡ phần cứng cho cuộc cách mạng AI toàn cầu; nhưng ngay trước đó trong cùng năm, các nhà nghiên cứu tại Đài Loan khi muốn mô phỏng khí hậu, sàng lọc thuốc hay huấn luyện AI đều phải xếp hàng chờ đợi một cỗ máy duy nhất. Có khả năng chế tạo chip không đồng nghĩa với việc có sẵn năng lực tính toán, và đó chính là điểm khởi đầu cho câu chuyện về siêu máy tính của Đài Loan.

## Căn phòng rộng 33m² chứa đựng 1,33 nghìn tỷ phép tính

Taiwania 1 được đưa vào hoạt động vào tháng 5 năm 2018, tên gọi lấy từ loài cây đặc hữu của Đài Loan là cây gỗ đỏ Taiwania (台灣杉), tên tiếng Anh là Taiwania. Giám đốc Trung tâm Siêu máy tính Quốc gia (NCHC) Tạ Tích Khôn (Hsieh Hsi-Kuan) khi khánh thành đã phát biểu rằng cỗ máy này phải giống như loài cây Taiwania, trở thành nền tảng vững chắc cho nghiên cứu khoa học công nghệ của Đài Loan. [^2]

Sức mạnh tính toán của nó là 1,33 PFLOPS, tức là có thể thực hiện 1,33 nghìn tỷ phép tính dấu phẩy động mỗi giây, xếp thứ 95 trong bảng TOP500, và là máy chủ tính toán tốc độ cao công cộng đầu tiên của Đài Loan đạt cấp độ Peta. [^2] Máy bao gồm 630 nút tính toán thuần CPU và 64 nút tính toán kết hợp CPU và GPU, sở hữu 25.200 lõi Intel CPU, 256 GPU NVIDIA P100 cùng không gian lưu trữ 3,4 PB. Toàn bộ hệ thống chỉ chiếm một phòng máy rộng khoảng 33m², với sức mạnh gấp khoảng 7 lần so với thế hệ tiền nhiệm Forerunner.

Forerunner đi vào hoạt động năm 2011 với sức mạnh chỉ 177 TFLOPS và đã rơi vào tình trạng quá tải từ lâu trước năm 2018. Các dự án nghiên cứu phải xếp hàng dài, thời gian chờ đợi tính toán kéo dài khiến độ phân giải mô phỏng buộc phải giảm xuống mức thấp nhất. [^2] Sau khi Taiwania 1 tiếp quản, hệ thống được mở cho giới học thuật và công nghiệp sử dụng với mức phí chỉ bằng 1/10 chi phí vận hành. NCHC dự kiến trong vòng hai năm sẽ sử dụng hết 70% năng lực tính toán và sẽ đạt trạng thái quá tải vào năm thứ ba.

Con số 33m² đã nói lên rất nhiều về bối cảnh lúc bấy giờ. Taiwania 1 không phải là một tòa nhà, cũng không phải một khu phức hợp; nó là một cỗ máy kích thước bằng một căn phòng, được nhồi nhét để đáp ứng nhu cầu tính toán khoa học của cả một hòn đảo. Căn phòng rất nhỏ, nhưng tham vọng thì rất lớn.

## Bảy tháng, 9 PFLOPS vươn lên vị trí thứ 20 thế giới

Nếu Taiwania 1 được thiết kế cho các tính toán khoa học tổng quát, thì ngay từ đầu Taiwania 2 đã nhắm thẳng vào AI. Năm 2018, NCHC đã kết hợp với Quanta, ASUS và Taiwan Mobile để thành lập "đội tuyển quốc gia", xây dựng xong Taiwania 2 chỉ trong vòng bảy tháng với sức mạnh 9 PFLOPS, xếp thứ 20 trong TOP500 và thứ 10 trong Green500. [^1]

Kiến trúc của nó rất trực diện: 252 nút, mỗi nút gồm 2 CPU Intel Xeon Gold và 8 GPU NVIDIA V100, hiệu suất năng lượng đạt 11,285 GF/W với mức tiêu thụ điện 798 kW. [^1] Ban đầu hiệu suất dự kiến chỉ là 7 PFLOPS, nhưng sau khi đội ngũ tối ưu hóa và tinh chỉnh, con số này đã vọt lên 9 PFLOPS.

Việc phân bổ tài nguyên cũng được quy định rõ ràng: một nửa dành cho các dự án tiên phong do chính phủ dẫn dắt và giới học thuật (bao gồm robot thông minh, bãi thử xe tự lái và trung tâm nghiên cứu đổi mới AI); nửa còn lại dành cho các ngành công nghiệp đổi mới như công nghệ tài chính, sản xuất thông minh, y tế thông minh và thành phố thông minh. [^1] Cỗ máy này sau đó đã trở thành một trong những nguồn lực tính toán quan trọng để Đài Loan huấn luyện các mô hình ngôn ngữ lớn bằng tiếng Trung phồn thể và các dự án AI khác.

Cột mốc bảy tháng cũng là một điều đáng ghi nhớ. Từ thiết kế, giám sát, lắp ráp đến kiểm tra hiệu năng, "đội tuyển quốc gia" đã hoàn thành một cỗ máy đứng thứ 20 thế giới chỉ trong bảy tháng, kịp thời bắt kịp kỳ xếp hạng TOP500 diễn ra hai lần mỗi năm. Bản thân tốc độ chính là câu chuyện đầu tiên của cỗ máy này.

| Máy chủ            | Năm hoạt động | Sức mạnh tính toán | Kiến trúc                 |
| :----------------- | :------------ | :----------------- | :------------------------ |
| Taiwania 1         | Tháng 5/2018  | 1,33 PFLOPS        | Chủ yếu CPU, bổ sung GPU  |
| Taiwania 2         | Tháng 11/2018 | 9 PFLOPS           | Chủ yếu GPU, tính toán AI |
| Taiwania 3         | Tháng 11/2020 | 2,7 PFLOPS         | CPU đa năng               |
| Taiwania 4         | Năm 2024      | 3,53 PFLOPS        | CPU, Intel Xeon           |
| Jinguang 26 Nano 4 | Năm 2025      | 81,5 PFLOPS        | GPU, H200                 |

## CPU tính khí hậu, GPU luyện mô hình

Taiwania 3 ra mắt vào tháng 11 năm 2020 với 900 nút tính toán, tổng cộng 50.400 lõi xử lý, sử dụng CPU Intel Xeon Platinum 8280, đạt tổng sức mạnh 2,7 PFLOPS. [^6] Khác với hướng đi GPU của Taiwania 2, thế mạnh của Taiwania 3 là các lĩnh vực cần tính toán khoa học cường độ cao như vật lý, hóa học, khoa học khí quyển và cơ học chất lưu. Hệ điều hành sử dụng là CentOS, trình lập lịch công việc là Slurm, và các nút được kết nối qua mạng tốc độ cao InfiniBand.

Sau Taiwania 3, lộ trình của dòng Taiwania bắt đầu phân tách: một nhánh tiếp tục phát triển máy chủ CPU để phục vụ khoa học cơ bản, nhánh còn lại hướng tới máy chủ GPU để phục vụ AI. Sự phân tách này thể hiện rõ nhất ở Taiwania 4.

Taiwania 4 do ASUS xây dựng. [^6] Khi NVIDIA công bố hai siêu máy tính tại Đài Loan vào tháng 5 năm 2023, họ giới thiệu rằng hệ thống này sẽ sử dụng Grace CPU Superchip. [^3] Trong báo cáo của NCHC, nó được gọi là Forerunner; phiên bản lọt vào bảng TOP500 là Forerunner 1, sử dụng bộ xử lý Intel Xeon với tổng cộng 62.496 lõi. [^6][^10] Sức mạnh tính toán đạt 3,53 PFLOPS, xếp thứ 222 trong TOP500 vào tháng 11 năm 2023 và thứ 92 trong Green500, với chỉ số hiệu quả sử dụng năng lượng phòng máy (PUE) là 1,275. [^5]

Vào tháng 4 năm 2023, có thông tin truyền thông liên kết cỗ máy này với TAIDE (công cụ đối thoại của Đài Loan), nhưng NCHC đã phải ra văn bản đính chính: Taiwania 4 là máy chủ kiến trúc CPU, kế nhiệm Taiwania 1 sắp nghỉ hưu để cung cấp tài nguyên tính toán hiệu năng cao cho dự báo khí hậu, mô phỏng vật lý thiên văn, mô phỏng mô hình phân tử và thiết kế kỹ thuật, chứ không phải được xây dựng chuyên biệt để tạo ra công cụ đối thoại. [^4] Nếu dùng máy chủ CPU để huấn luyện AI, hiệu suất sẽ kém xa so với máy chủ GPU.

> 📝 **Ghi chú của biên tập viên**
>
> Quan điểm phổ biến là "năng lực tính toán chính là sức mạnh quốc gia", và thứ hạng trên bảng xếp hạng chính là thứ hạng sức mạnh quốc gia. Cách nói này nghe rất thuận tai, nhưng nó đã đảo ngược một nửa mối quan hệ nhân quả. Thứ hạng của Taiwania 4 chỉ là 222, trong khi Nano 4 đứng thứ 29; không có cỗ máy nào là kẻ thua cuộc cả, chúng chỉ đang tính toán những thứ khác nhau. Máy chủ CPU tính khí hậu, tính phân tử; máy chủ GPU luyện mô hình, chạy AI. Thứ hạng so sánh trên cùng một thước đo, nhưng nhiệm vụ chưa bao giờ nằm trên cùng một đường thẳng.

Taiwania 1 sau đó đã nghỉ hưu và được Taiwania 4 tiếp quản. [^4] Cùng lúc đó, trọng tâm năng lực tính toán AI của Đài Loan đã được chuyển giao cho thế hệ máy chủ GPU tiếp theo.

## Sau ngưỡng 81,5 PFLOPS, năng lực tính toán sẽ đi về đâu?

Từ năm 2024, NCHC bắt đầu xây dựng các thế hệ siêu máy tính mới hàng năm theo dự án Jinguang (晶創). [^6] Đáng chú ý nhất là hệ thống Nano 4 thuộc dự án Jinguang 26, sử dụng GPU NVIDIA H200, đạt sức mạnh 81,5 PFLOPS, đứng thứ 29 thế giới trong bảng TOP500 tháng 11 năm 2025 và thứ 73 trong Green500. [^6]

Nano 5 trong cùng hệ thống có sức mạnh 13 PFLOPS, sử dụng GPU H100 và H200, xếp thứ 118 trong TOP500 tháng 6 năm 2025. [^6] Mục đích của hai cỗ máy này rất rõ ràng: AI tạo sinh (Generative AI), nghiên cứu phát triển bán dẫn và tính toán khoa học quy mô lớn.

Kế hoạch của chính phủ không chỉ dừng lại ở đó. Theo kế hoạch xây dựng hạ tầng AI của Hành chính Viện, năng lực siêu máy tính của Đài Loan dự kiến đạt 480 PFLOPS vào năm 2029, đồng thời sẽ xây dựng thêm các siêu máy tính và trung tâm dữ liệu mới tại các khu vực như Shalun (Sát Luân) ở Đài Nam và Khu khoa học Tân Trúc. [^7]

Khu vực tư nhân cũng có một lộ trình riêng. NVIDIA và Foxconn đã công bố việc xây dựng siêu máy tính AI lớn nhất Đài Loan tại Cao Hùng, sử dụng nền tảng GB200 NVL72 với kiến trúc Blackwell, bao gồm 64 tủ rack, 4.608 GPU Tensor Core, hiệu suất AI vượt quá 90 exaflops, dự kiến triển khai toàn diện vào năm 2026. [^8] Đến năm 2025, Foxconn và NVIDIA tiếp tục công bố hợp tác xây dựng một siêu máy tính "nhà máy AI" trang bị 10.000 GPU Blackwell. [^9]

Cần lưu ý một bẫy về con số: 90 exaflops là hiệu suất AI, không phải hiệu suất dấu phẩy động độ chính xác kép FP64 dùng trong bảng TOP500 truyền thống; hai chỉ số này không thể so sánh trực tiếp. [^8] Ngay cả khi loại trừ sự khác biệt này, đây vẫn là siêu máy tính AI nhanh nhất trong kế hoạch của Đài Loan vào thời điểm đó. [^8]

Từ 0,177 PFLOPS của Forerunner đến 81,5 PFLOPS của Nano 4, năng lực tính toán cấp quốc gia của Đài Loan đã tăng trưởng hơn 460 lần trong vòng 15 năm. Những con số rất ấn tượng, nhưng nút thắt thực sự không nằm ở máy móc mà nằm ở những yếu tố đằng sau chúng. Thứ nhất là điện năng: siêu máy tính là "quái vật ngốn điện". Chỉ số PUE của Nano 4 khoảng 1,18 đã là rất tiết kiệm, nhưng các trung tâm dữ liệu cấp độ nhà máy AI vẫn cần nguồn điện và hệ thống tản nhiệt cực kỳ ổn định. Thứ hai là nhân tài: những người biết viết chương trình tính toán hiệu năng cao, biết tinh chỉnh mô hình và quản lý cụm máy chủ (cluster) còn khó tìm hơn cả máy móc. Thứ ba là mục đích sử dụng: nếu năng lực tính toán chỉ dùng để chạy bảng xếp hạng hay đua thứ hạng thì nó chỉ là những con số vô hồn; chỉ khi nó trở thành công cụ hàng ngày trong dự báo khí hậu, sàng lọc thuốc hay nghiên cứu bán dẫn, nó mới thực sự phát huy tác dụng.

Lợi thế của Đài Loan nằm ở chỗ, họ không chỉ có siêu máy tính mà còn có cả chuỗi cung ứng chế tạo chúng: TSMC làm chip, Quanta và ASUS làm máy chủ, Foxconn làm tích hợp hệ thống. Lợi thế này giúp Đài Loan đứng ở cả hai đầu: sản xuất và sử dụng trong kỷ nguyên AI.

Phòng máy rộng 33m² năm 2018 hiện đã nghỉ hưu. Thay thế nó là hết cỗ máy lớn hơn này đến cỗ máy lớn hơn khác, và hết trung tâm dữ liệu này đến trung tâm dữ liệu lớn hơn khác. Căn phòng đã rộng hơn, và vấn đề cũng lớn hơn: Đài Loan đã mất tám năm để cuối cùng có được năng lực tính toán của riêng mình, câu hỏi tiếp theo cần trả lời là: sẽ dùng năng lực tính toán này để tính ra một Đài Loan như thế nào?

## Đọc thêm

- [TAIDE](/technology/TAIDE) — Mô hình ngôn ngữ tiếng Trung phồn thể của Hội đồng Khoa học và Công nghệ Quốc gia (NSTC), được phát triển ban đầu bằng năng lực tính toán của Taiwania 2.
- [NVIDIA tại Đài Loan](/vi/technology/nvidia-in-taiwan) — Đối tác và chuỗi cung ứng đứng sau siêu máy tính AI tại Cao Hùng.
- [Ngành công nghiệp bán dẫn](/vi/technology/taiwan-semiconductor-industry) — Một nửa câu chuyện về việc Đài Loan chế tạo chip cho cả thế giới.
- [Phát triển Trí tuệ nhân tạo và Chiến lược tương lai của Đài Loan](/vi/technology/artificial-intelligence-development-strategy) — Ngoài năng lực tính toán, đây là bức tranh tổng thể về chiến lược AI của Đài Loan.

## Tài liệu tham khảo

[^1]: [NSTC: Siêu máy tính AI tự nghiên cứu và chế tạo Taiwania 2 lập kỷ lục mới](https://www.nstc.gov.tw/nstc/attachments/9e8aaf91-8fcc-437f-9fad-8f380b15d212) — Thông cáo báo chí của NSTC, công bố Taiwania 2 đạt 9 PFLOPS, đứng thứ 20 TOP500, thứ 10 Green500, cùng kiến trúc 252 nút và phân bổ tài nguyên.

[^2]: [NSTC: Tất cả vì AI! Taiwania - Siêu máy tính cấp độ Peta đầu tiên của Đài Loan ra đời](https://digi.nstc.gov.tw/Page/1538F8CF7474AB4E/95d73a16-98eb-46ea-bf70-dbb49e04d41b) — Tin tức từ NSTC, ghi lại việc Taiwania 1 đi vào hoạt động ngày 09/05/2018, đạt 1,33 PFLOPS, đứng thứ 95 TOP500, cùng 25.200 lõi CPU và 3,4 PB lưu trữ.

[^3]: [HPCwire: Nvidia Announces Four Supercomputers, With Two in Taiwan](https://www.hpcwire.com/2023/05/29/nvidia-announces-four-supercomputers-with-two-in-taiwan/) — Báo cáo tiếng Anh từ HPCwire, cho biết Taiwania 4 do ASUS xây dựng, sử dụng Grace CPU Superchip với 44 nút để phục vụ mô phỏng khí hậu.

[^4]: [NCHC: Siêu máy tính Taiwania 4 không được nâng cấp nhằm mục đích xây dựng công cụ đối thoại bản Đài Loan](https://www.nchc.org.tw/Message/MessageView/3832?mid=46&page=1) — Văn bản đính chính của NCHC, giải thích Taiwania 4 là máy chủ kiến trúc CPU kế nhiệm Taiwania 1, dùng cho mô phỏng khí hậu, vật lý thiên văn và kỹ thuật.

[^5]: [Lập pháp Viện: Quyết toán năm 112 của Trung Hoa Dân Quốc](https://ppg.ly.gov.tw/ppg/download/agenda1/02/agendaAnnex/11/01/16/110116371.pdf) — Tài liệu quyết toán của Lập pháp Viện, ghi nhận Taiwania 4 đạt 3,53 PFLOPS, thứ 222 TOP500, thứ 92 Green500, chỉ số PUE 1,275.

[^6]: [NCHC: Thuyết trình về Dịch vụ Nghiên cứu của NCHC](https://indico4.twgrid.org/event/64/contributions/2929/attachments/1101/1517/20260318_ISGC_NCHC_final.pdf) — Bài thuyết trình của NCHC, liệt kê Nano 4 đạt 81,5 PFLOPS (thứ 29 TOP500), Nano 5 đạt 13 PFLOPS, và lịch sử phát triển năng lực tính toán của dòng Taiwania.

[^7]: [Taipei Times: Cabinet to announce major AI scheme](https://www.taipeitimes.com/News/front/archives/2025/06/08/2003838233) — Báo cáo tiếng Anh từ Taipei Times, nói về mười kế hoạch xây dựng hạ tầng AI trọng điểm của chính phủ và dự kiến năng lực siêu máy tính đạt 480 PFLOPS vào năm 2029.

[^8]: [Data Center Dynamics: Nvidia and Foxconn to build Taiwan's fastest AI supercomputer](https://www.datacenterdynamics.com/en/news/nvidia-and-foxconn-to-build-taiwans-fastest-ai-supercomputer/) — Báo cáo tiếng Anh từ Data Center Dynamics, ghi lại kế hoạch Foxconn và NVIDIA xây dựng siêu máy tính Blackwell tại Cao Hùng với hiệu suất AI vượt 90 exaflops.

[^9]: [NVIDIA: Foxconn Builds AI Factory in Partnership With Taiwan and NVIDIA](https://nvidianews.nvidia.com/news/foxconn-ai-factory-tsmc-taiwan-nvidia) — Thông cáo báo chí của NVIDIA tháng 5/2025, về việc Foxconn và NVIDIA hợp tác xây dựng siêu máy tính nhà máy AI trang bị 10.000 GPU Blackwell.

[^10]: [TOP500: Danh sách thứ hạng 201–300 vào tháng 11 năm 2023](https://www.top500.org/lists/top500/list/2023/11/?page=3) — Forerunner 1 là hệ thống của NCHC, do ASUS xây dựng, dùng Intel Xeon Platinum 8480+, 62.496 lõi, Rmax 3,53 PFLOPS.

## Nguồn ảnh

- **Siêu máy tính Taiwania 3**: [Taiwania 3 Supercomputer](https://commons.wikimedia.org/wiki/File:Taiwania_3_Supercomputer.jpg) — Ảnh của Viện Nghiên cứu Quốc gia, phát hành qua Focus Taiwan của Trung ương Xã, Wikimedia Commons, theo điều khoản cấp phép dữ liệu chính phủ phiên bản 1 (OGDL-Taiwan-1.0). Phiên bản được sử dụng trong bài này đã được lưu tại `public/article-images/technology/taiwania-3-supercomputer.webp`.
