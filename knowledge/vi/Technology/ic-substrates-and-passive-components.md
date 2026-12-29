---
title: 'Bảng mạch nền và linh kiện thụ động: Những nhà vô địch ẩn mình sau chip bán dẫn'
description: 'Hào quang của chip AI thường thuộc về GPU, nhưng việc chip có thể lắp vào hệ thống hay không và liệu nguồn điện có ổn định hay không lại nằm trong tay hai nhóm linh kiện ít được chú ý. Tính theo trụ sở doanh nghiệp, các nhà sản xuất Đài Loan chiếm thị phần bảng mạch nền IC cao nhất thế giới vào năm 2024, trong đó Unimicron đứng đầu xét theo từng công ty riêng biệt. Bảng mạch nền quyết định cách thức triển khai năng lực tính toán, còn linh kiện thụ động quyết định việc kiểm soát dòng điện không bị mất kiểm soát; cả hai đều là những nhà vô địch ẩn mình với chu kỳ kinh tế biến động mạnh mẽ, thường ít được để mắt tới nhưng lại khiến cả thế giới phải xếp hàng chờ đợi khi xảy ra tình trạng thiếu hụt.'
date: 2026-12-18
category: 'Technology'
tags:
  [
    'Bảng mạch nền IC',
    'Bảng mạch ABF',
    'Linh kiện thụ động',
    'Unimicron',
    'Yageo',
    'MLCC',
    'Chuỗi cung ứng AI',
  ]
subcategory: '半導體與硬體'
author: '林思翰'
featured: false
lastVerified: 2026-12-28
lastHumanReview: false
readingTime: 14
curation: 'incubating'
image: '/article-images/taiwan-substrate-passive-components/mlcc-mounted-on-pcb.jpg'
imageCredit: 'Giovanna 27 / Wikimedia Commons'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Ceramic_capacitors_mounted_on_a_PCB.jpg'
translatedFrom: 'Technology/載板與被動元件晶片背後的隱形冠軍.md'
sourceCommitSha: '160fabca43'
sourceContentHash: 'sha256:a1c39e0e556f1367'
sourceBodyHash: 'sha256:6e0b218678e38174'
translatedAt: '2026-12-28T22:42:34.199831+00:00'
translatedBy: 'ollama:gemma4:26b'
---

> **Tóm tắt trong 30 giây:** Để một con chip AI có thể đi vào máy chủ, trước tiên nó phải đặt lên một tấm nền (substrate), sau đó dựa vào hàng ngàn linh kiện thụ động để ổn định điện áp và tín hiệu. Đài Loan đang đứng ở vị trí dẫn đầu thế giới trong cả hai giai đoạn này. Theo thống kê từ Hiệp hội Công nghiệp PCB Đài Loan và Viện Nghiên cứu Công nghệ Công nghiệp (ITRI), tính theo nơi đặt trụ sở chính của doanh nghiệp, các nhà sản xuất Đài Loan chiếm khoảng 33,5% thị trường tấm nền IC toàn cầu vào năm 2024; trong đó Unimicron dẫn đầu ở cấp độ công ty đơn lẻ với khoảng 17,6%. [^1] Ở mảng linh kiện thụ động, theo báo cáo năm 2026 của Commercial Times, tụ điện tantalum và điện trở chip của Yageo đứng thứ nhất thế giới, còn tụ điện gốm đa lớp (MLCC) đứng thứ ba toàn cầu. [^4] Hai lĩnh vực kinh doanh này thường hoạt động khá kín tiếng, nhưng một khi chu kỳ kinh tế đảo chiều, chúng sẽ ngay lập tức trở thành nút thắt cổ chai của toàn bộ chuỗi cung ứng.

![Các tụ điện gốm đa lớp phân bố dày đặc trên bảng mạch](/article-images/taiwan-substrate-passive-components/mlcc-mounted-on-pcb.jpg)
_Tụ điện gốm đa lớp được lắp ráp trên bảng mạch. Tác giả: Giovanna 27, Nguồn: Wikimedia Commons, Giấy phép: CC BY 4.0._

## Sau khi hoàn tất chế tạo chip, vẫn còn hai rào cản nữa

Khi nói về ngành bán dẫn Đài Loan, mọi người thường nghĩ ngay đến các quy trình tiên tiến của TSMC. Tuy nhiên, sau khi tấm wafer được cắt thành các con chip, câu chuyện thực chất mới chỉ hoàn thành một nửa. Các điểm tiếp xúc trên chip nhỏ đến mức tính bằng micron, trong khi đường mạch trên bo mạch chủ lại thô hơn nhiều; do đó cần một bảng chuyển đổi chính xác để phân tách dần các điểm tiếp xúc dày đặc này ra từng lớp, đó chính là tấm nền IC (IC substrate). Tấm nền này đồng thời chịu trách nhiệm phân phối nguồn điện và truyền dẫn tín hiệu tốc độ cao; chỉ cần một sai sót nhỏ trong việc kiểm soát độ cong vênh (warpage), độ rộng đường mạch hay căn chỉnh giữa các lớp, toàn bộ con chip AI đắt đỏ sẽ không thể hoạt động.

Rào cản thứ hai ít được chú ý hơn: điện trở, tụ điện và cuộn cảm, gọi chung là linh kiện thụ động. Chúng không tính toán, không lưu trữ dữ liệu mà chỉ làm ba việc nhỏ: hạn chế dòng điện, lưu trữ và giải phóng điện tích, và lọc nhiễu. Giá của mỗi linh kiện thấp đến mức tính bằng đơn vị xu; theo ước tính của ngành, một chiếc điện thoại di động sử dụng khoảng 1.000 tụ điện gốm đa lớp (MLCC), trong khi một máy chủ AI trang bị 8 GPU sẽ cần từ 15.000 đến 25.000 linh kiện. [^7] Nếu chip quyết định giới hạn năng lực tính toán, tấm nền IC quyết định liệu năng lực đó có thể triển khai thực tế hay không, thì linh kiện thụ động chính là yếu tố quyết định hệ thống có thể vận hành ổn định hay không. Mối quan hệ giữa ba thành phần này chính là chìa khóa để thấu hiểu vị thế của chuỗi cung ứng Đài Loan.

Điểm chung của hai rào cản này là bình thường chúng chỉ được xem là vai phụ, nhưng khi xảy ra tình trạng thiếu hụt hàng hóa, chúng lập tức trở thành nhân vật chính. Các nhà máy chip có thể dựa vào việc thu nhỏ quy trình để làm cho các bóng bán dẫn dày đặc hơn, nhưng không thể bỏ qua công đoạn đóng gói và cấp nguồn. Khi kích thước đóng gói tăng lên, mức tiêu thụ điện năng tăng và tốc độ tín hiệu được nâng cao, mỗi một bước tiến bộ đều sẽ đẩy áp lực lên tấm nền IC và linh kiện thụ động. Cuộc đua năng lực tính toán bề ngoài là so kè về chip, nhưng thực tế cũng là cuộc đua xem ai có thể lắp đặt con chip vào tủ máy (rack) một cách vững chắc, đồng thời đảm bảo không bị sụt nguồn, không sai lệch dữ liệu và không quá nhiệt dưới tải trọng cao.

## Các doanh nghiệp Đài Loan trong thị trường tấm nền IC toàn cầu

Tấm nền IC được chia thành hai dòng chính dựa trên vật liệu là BT và ABF. Tấm nền BT được sử dụng cho chip điện thoại di động và bộ nhớ, có kích thước nhỏ và ít lớp hơn. Tấm nền ABF sử dụng màng tăng lớp (build-up film) do Ajinomoto của Nhật Bản phát triển làm vật liệu cách điện, có đường mạch tinh xảo hơn và nhiều lớp hơn, chuyên dùng cho các loại chip có số lượng chân cắm lớn như CPU, GPU và bộ tăng tốc AI. Nếu thống kê theo nơi đặt trụ sở chính của doanh nghiệp, các nhà sản xuất Đài Loan chiếm tỷ trọng cao nhất trong toàn bộ thị trường tấm nền IC.

Thống kê từ Hiệp hội Mạch in Đài Loan (PCCA) và Viện Nghiên cứu Công nghệ Công nghiệp (ITRI) cho thấy, giá trị sản lượng tấm nền toàn cầu năm 2024 đạt khoảng 12,45 tỷ USD. Tính theo nơi đặt trụ sở chính, thị phần của Đài Loan chiếm khoảng 33,5%, Hàn Quốc khoảng 28,4%, Nhật Bản khoảng 27,3%, ba khu vực này cộng lại chiếm gần 90%. Trung Quốc là nhà cung cấp mạch in lớn nhất thế giới, nhưng thị phần tấm nền chỉ đạt khoảng 5,7%, cho thấy rào cản kỹ thuật của tấm nền cao hơn nhiều so với mạch in thông thường. Xét về từng công ty riêng lẻ, Unimicron đứng đầu thế giới với khoảng 17,6%, theo sau là Samsung Electro-Mechanics của Hàn Quốc với khoảng 12,0%, Ibiden của Nhật Bản khoảng 10,5%, và Nan Ya PCB của Đài Loan đạt khoảng 6,9%, cùng xếp ở nhóm dẫn đầu với Shinko của Nhật Bản. [^1]

Unimicron, Nan Ya PCB và Kinsus được gọi chung là "Tam hùng tấm nền" của Đài Loan, trong đó Unimicron có quy mô lớn nhất, khách hàng trải dài từ GPU, CPU máy chủ đến các dòng chip ASIC tự phát triển của các nhà vận hành đám mây. Nan Ya PCB thuộc Tập đoàn Formosa, chú trọng cả ABF và BT, đồng thời giữ vị thế vững chắc trong mảng tấm nền cho chip bộ chuyển mạch tốc độ cao (high-speed switch). Kinsus có quy mô nhỏ hơn, những năm gần đây đã chuyển trọng tâm sang phân khúc ABF cao cấp. Điểm chung của cả ba công ty là năng lực sản xuất tập trung cao độ tại Đài Loan; các kỹ sư, nhà máy đóng gói/kiểm thử và nhà máy đúc chip (wafer fab) cùng phối hợp phát triển trên một hòn đảo, giúp tốc độ xác thực sản phẩm mới trở thành lợi thế mà các đối thủ nước ngoài khó lòng sao chép.

Các con số về thị phần sẽ biến động tùy theo phạm vi thống kê; việc chỉ nhìn vào riêng loại hình ABF hay nhìn vào toàn bộ thị trường tấm nền sẽ cho ra kết quả khác nhau do mẫu số khác nhau. Khi trích dẫn thị phần, việc hỏi rõ mẫu số là gì chính là kỹ năng cơ bản để hiểu về ngành kinh doanh này. Cựu Chủ tịch Unimicron, Tseng Tzu-chang (Tăng Tử Chương), sau đại hội cổ đông năm 2024 từng cho biết, nếu chỉ xét riêng phân khúc tấm nền cao cấp, ba cái tên gồm Ibiden, Shinko của Nhật Bản và Unimicron của Đài Loan đã chiếm hơn 80% thị phần toàn cầu, khiến những người mới gia nhập rất khó chen chân vào nhóm dẫn đầu. [^11] Nhìn vào tổng thể tấm nền là nhìn vào quy mô, còn nhìn vào tấm nền cao cấp là nhìn vào năng lực chuyên môn; hai cách tiếp cận này nói về hai vấn đề khác nhau.

### Tấm nền ABF được chế tạo như thế nào

ABF là viết tắt của Ajinomoto Build-up Film, hay còn gọi là màng tăng lớp Ajinomoto, đóng vai trò là các lớp màng cách điện trong tấm nền. Quy trình cơ bản là dán lặp đi lặp lại màng ABF vào hai bên của lớp lõi, dùng laser để khoan các lỗ dẫn siêu nhỏ (microvia), sau đó sử dụng phương pháp bán mạ (semi-additive process) để tạo ra các đường đồng tinh xảo trên màng. Quá trình này diễn ra theo kiểu chồng từng lớp một cho đến khi mật độ đường mạch đủ để kết nối với các điểm tiếp xúc dày đặc của chip. [^3] Mỗi lớp đều phải đảm bảo sự căn chỉnh chính xác, bề mặt phẳng và không có bọt khí; số lượng lớp càng nhiều thì bất kỳ lỗi nhỏ nào ở một lớp cũng có thể khiến toàn bộ tấm nền bị loại bỏ. Tỷ lệ thành phẩm (yield rate) là kết quả của phép nhân các tỷ lệ từng lớp, đây chính là lý do tại sao giá của các tấm nền nhiều lớp lại tăng vọt.

Nguồn cung vật liệu cũng có sự tập trung rất cao; Ajinomoto nắm giữ hơn 95% thị trường màng ABF toàn cầu. Dù độ dày màng chỉ khoảng 20 đến 30 micromet, nhưng yêu cầu về độ phẳng và độ đồng nhất là cực kỳ khắt khe. Lượng màng ABF tiêu thụ cho chip máy chủ AI cao gấp hơn 10 lần so với chip máy tính cá nhân. [^12] Nói cách khác, dù năng lực sản xuất của các nhà máy tấm nền Đài Loan có mạnh đến đâu, thì lớp màng quan trọng nhất vẫn nằm trong tay một công ty thực phẩm của Nhật Bản. Đây là bài học không thể bỏ qua khi tìm hiểu về chuỗi cung ứng này: trên đỉnh cao của những nhà vô địch vẫn còn những nhà vô địch khác.

Một loại vật liệu then chốt khác là vải sợi thủy tinh T-glass có hệ số giãn nở nhiệt thấp, giúp tấm nền không bị cong vênh dưới nhiệt độ cao. Các báo cáo ngành chỉ ra rằng thị trường T-glass do Nitto Boseki của Nhật Bản thống lĩnh với khoảng 90% thị phần. Taiwan Glass chiếm khoảng 40% thị trường vải sợi thủy tinh cấp điện tử cao cấp toàn cầu, đứng thứ hai thế giới, nhưng đây là hai phạm vi thống kê khác nhau và không thể đánh đồng. [^13] Khi cả màng ABF và T-glass cùng rơi vào tình trạng khan hiếm, các nhà máy tấm nền dù có dây chuyền và đơn hàng cũng không thể xuất hàng; nút thắt sẽ chuyển từ nhà máy sang kho vật liệu.

### Vị thế của "Tam hùng"

Unimicron là doanh nghiệp có quy mô lớn nhất và dòng sản phẩm đa dạng nhất trong ba cái tên, ngoài tấm nền IC còn có bảng mạch kết nối mật độ cao và bảng mạch nhiều lớp. Phân tích từ các báo cáo dành cho nhà đầu tư của Unimicron chỉ ra rằng, vào năm 2024, tấm nền IC chiếm khoảng 61% doanh thu của công ty; dự kiến đến quý 2 năm 2026, riêng tấm nền ABF sẽ chiếm khoảng 52% doanh thu, và tỷ trọng ứng dụng trong trung tâm dữ liệu AI cũng tăng mạnh trong vòng một năm. [^32] Cấu trúc này giúp Unimicron hưởng lợi sâu nhất khi nhu cầu AI tăng cao, nhưng cũng khiến doanh thu của công ty dễ bị biến động theo nhịp độ sản phẩm của một số ít khách hàng lớn.

Nan Ya PCB có thế mạnh nhận diện rõ rệt trong mảng tấm nền cho chip bộ chuyển mạch tốc độ cao. Trong các trung tâm dữ liệu AI, ngoài chip tính toán, còn cần lượng lớn bộ chuyển mạch mạng tốc độ cao để kết nối các máy chủ; các chuyên gia phân tích ước tính Nan Ya PCB chiếm hơn 70% thị phần tấm nền cho chip bộ chuyển mạch 800G và 1.6T. [^31] Trong ba quý đầu năm 2026, các sản phẩm truyền thông mạng của Nan Ya PCB dự kiến chiếm khoảng 50% doanh thu, trong đó tấm nền ABF và BT đóng góp hơn 90% tổng doanh thu, và công suất tại các nhà máy ở cả hai bờ eo biển đang gần mức tối đa. [^16] Diện tích tấm nền bộ chuyển mạch tăng dần theo các thế hệ mới, giúp động lực tăng trưởng của Nan Ya PCB đến từ cả GPU lẫn việc nâng cấp mạng lưới của các trung tâm dữ liệu.

Kinsus là doanh nghiệp có sự chuyển dịch rõ rệt nhất trong nhóm ba công ty. Cuối năm 2025, công ty sẽ bổ sung khoảng 3,255 tỷ NT$ chi phí vốn để mở rộng công suất ABF tại nhà máy số 6 ở Dương Mai, Đào Viên, với kế hoạch nâng công suất từ khoảng 40 triệu chiếc lên khoảng 50 triệu chiếc; dây chuyền mới dự kiến đi vào hoạt động năm 2027. [^17] Kinsus cũng đề cập rằng tình trạng khan hiếm nguồn cung vải sợi thủy tinh giãn nở nhiệt thấp đã khiến việc giao hàng của một số sản phẩm cao cấp bị trì hoãn, cho thấy nhịp độ mở rộng sản xuất chịu ảnh hưởng đồng thời bởi cả thiết bị và nguồn cung vật liệu. [^17]

## AI đang thúc đẩy tấm nền (substrate) hướng tới diện tích lớn hơn và nhiều lớp hơn

Tấm nền ABF vốn dĩ là một ngành công nghiệp có tính chu kỳ. Trong giai đoạn đại dịch, nhu cầu về máy tính xách tay và máy chủ tăng vọt khiến nguồn cung tấm nền không đáp ứng kịp, buộc các nhà sản xuất phải mở rộng quy mô sản xuất mạnh mẽ. Theo thống kê của Viện Nghiên cứu Công nghệ Công nghiệp (ITRI), giá trị sản lượng tấm nền toàn cầu năm 2023 giảm 26,7% so với cùng kỳ, trong đó giá trị tấm nền BT và ABF lần lượt giảm 27,1% và 26,3%.[^2] Lịch sử này cho thấy vận mệnh của các nhà sản xuất tấm nền chủ yếu được quyết định bởi sự biến động của nhu cầu đầu cuối.

AI đã thay đổi hình thái nhu cầu về tấm nền. Thông thường, chiều dài cạnh của tấm nền dùng cho máy tính xách tay và máy tính cá nhân vào khoảng 35 mm với số lớp từ 8 đến 12 lớp. Tuy nhiên, máy chủ AI đóng gói GPU cùng bộ nhớ băng thông cao (HBM) lại yêu cầu tấm nền có chiều dài cạnh lên tới trên 100 mm và số lớp tăng lên từ 16 đến hơn 20 lớp. Diện tích lớn hơn và số lớp nhiều hơn đồng nghĩa với việc năng lực sản xuất tấm nền tiêu thụ cho cùng một con chip sẽ tăng lên gấp bội, đồng thời việc kiểm soát tỷ lệ thành phẩm (yield rate) cũng trở nên khó khăn hơn. Do đó, đơn vị tính toán năng lực sản xuất đã thay đổi: trước đây tính theo số lượng con chip, nay phải tính theo diện tích nhân với số lớp. Ngay cả khi lượng xuất xưởng chip AI tăng trưởng chậm, nhu cầu về tấm nền vẫn sẽ bị đẩy lên bởi sự nâng cấp về quy cách kỹ thuật.[^3]

Tình trạng thiếu hụt tấm nền thường đến một cách đột ngột. Nguyên nhân là do việc mở rộng sản xuất đòi hỏi phải xây dựng nhà máy, mua sắm thiết bị và vượt qua các quy trình kiểm chứng kéo dài nhiều quý từ phía khách hàng, nên năng lực sản xuất chỉ có thể tăng lên theo đơn vị năm. Ngược lại, nhu cầu có thể nhảy vọt chỉ trong một quý nếu một doanh nghiệp điện toán đám mây thay đổi thiết kế chip. Cung chậm, cầu nhanh tạo ra khoảng cách dẫn đến sự biến động dữ dội về giá cả và thời gian giao hàng (lead time). Các nhà sản xuất Đài Loan như Unimicron đang bố trí năng lực sản xuất tại Đài Loan, Trung Quốc và Đông Nam Á; một phần nhằm phân tán rủi ro địa chính trị, một phần để tiếp cận gần hơn với nhóm khách hàng đóng gói, kiểm thử và lắp ráp hệ thống.

Vật liệu thượng nguồn cũng là một nút thắt. Màng ABF bị chi phối mạnh mẽ bởi Ajinomoto, trong khi nguồn cung vải sợi thủy tinh cao cấp cũng tập trung vào tay một số ít doanh nghiệp Nhật Bản. Dù các nhà sản xuất tấm nền Đài Loan có mạnh đến đâu, nguyên liệu vẫn nằm trong tay các nhà cung cấp Nhật Bản. Đây là mắt xích hiếm hoi mà Đài Loan không chiếm ưu thế trong chuỗi cung ứng này, đồng thời cũng nhắc nhở rằng phía trên những "nhà vô địch ẩn danh" còn có những nhà cung cấp vật liệu "ẩn danh" hơn nữa.

Các con số về thời gian giao hàng đã định lượng hóa sự căng thẳng cung cầu này. Theo dữ liệu tổng hợp của TrendForce về thời gian giao hàng các linh kiện then chốt cho hạ tầng AI, thời gian giao hàng tấm nền ABF từng kéo dài tới 48 đến 56 tuần, gấp hơn bốn lần so với mức cơ sở 12 tuần khi cung cầu cân bằng; thời gian giao hàng MLCC cũng vào khoảng 30 tuần.[^14] Một báo cáo ngành khác ước tính rằng lỗ hổng cung ứng ABF sẽ mở rộng từ khoảng 8% vào đầu năm 2026 lên đến khoảng 34%, và thời gian giao hàng các thiết bị như máy ép màng cao cấp sẽ kéo dài từ mức 5 đến 6 tháng trước đây lên tới 12 đến 18 tháng.[^15] Các con số về lỗ hổng cung ứng và thời gian giao hàng đều là giá trị ước tính, có thể thay đổi tùy theo tổ chức và thời điểm, nhưng xu hướng chung là nhất quán: việc mở rộng sản xuất không đuổi kịp tốc độ nâng cấp quy cách kỹ thuật.

### Mối quan hệ với công nghệ đóng gói tiên tiến của TSMC

Tấm nền và công nghệ đóng gói tiên tiến của TSMC có mối liên kết chặt chẽ. Tên đầy đủ của CoWoS là Chip on Wafer on Substrate, quy trình này đặt chip tính toán và bộ nhớ băng thông cao lên một lớp trung gian (interposer), sau đó kết nối toàn bộ tổ hợp này vào tấm nền đóng gói bên dưới, và cuối cùng mới kết nối với bo mạch chủ.[^18] Lớp trung gian giải quyết vấn đề giao tiếp tốc độ cao giữa các con chip, trong khi tấm nền giải quyết vấn đề nguồn điện và tín hiệu từ đóng gói ra thế giới bên ngoài; cả hai đều không thể thiếu nhau. Diện tích đóng gói càng lớn, số lượng bộ nhớ tích hợp càng nhiều thì tấm nền bên dưới càng lớn và càng nhiều lớp.

Các thế hệ đóng gói mới như CoWoS-L đã nâng số lượng bộ nhớ băng thông cao có thể tích hợp từ 8 lên tối đa 12 chip, khiến kích thước đóng gói tiếp tục mở rộng.[^18] Đối với các nhà sản xuất tấm nền, điều này có nghĩa là lộ trình sản phẩm của khách hàng sẽ quyết định trực tiếp quy cách năng lực sản xuất của chính họ; họ phải đầu tư thiết bị và thực hiện kiểm chứng trước một đến hai năm khi chip đi vào sản xuất hàng loạt. Khi năng lực đóng gói tiên tiến trở nên khan hiếm, thế giới thường thấy sự thiếu hụt ở năng lực sản xuất của TSMC trước tiên, nhưng trên thực tế, mọi mắt xích từ tấm nền, đóng gói, kiểm thử cho đến vật liệu đều phải sẵn sàng cùng lúc; nếu bất kỳ mắt xích nào tụt lại phía sau, toàn bộ con chip sẽ không thể xuất xưởng.

## Tấm nền thủy tinh: Ứng cử viên cho thế hệ tấm nền tiếp theo

Khi các tấm nền hữu cơ (organic substrate) đạt đến kích thước lớn, việc kiểm soát độ cong vênh và tổn hao tín hiệu sẽ ngày càng trở nên khó khăn. Do đó, ngành công nghiệp đang chuyển hướng sự chú ý sang thủy tinh. Tấm nền lõi thủy tinh thay thế lớp lõi trung tâm của tấm nền bằng thủy tinh, trong khi các lớp bên ngoài vẫn được ép thêm vật liệu tăng cường. Nhờ vào độ phẳng và đặc tính giãn nở nhiệt gần với silicon, loại tấm nền này có thể hỗ trợ các gói đóng gói lớn hơn và mật độ mạch điện dày đặc hơn. Theo tổng hợp ý kiến từ các doanh nghiệp của _Business Weekly_, tấm nền thủy tinh sẽ nằm trong giai đoạn khách hàng chứng nhận và sản xuất thử nghiệm quy mô nhỏ vào năm 2026; bắt đầu tăng sản lượng từ năm 2027 đến 2028, và việc thương mại hóa quy mô lớn có thể phải đợi đến năm 2029 hoặc 2030. [^19]

Vào năm 2023, Intel cho biết tấm nền thủy tinh có thể giúp giảm biến dạng hình dạng khoảng 50%, mật độ kết nối kỳ vọng đạt gấp mười lần so với tấm nền hữu cơ, và hãng đang lập kế hoạch tung ra giải pháp hoàn chỉnh vào nửa cuối thập niên 2020. [^20] Tuy nhiên, đây là tiềm năng công nghệ mà các nhà sản xuất tuyên bố, không đồng nghĩa với việc tỷ lệ thành phẩm (yield rate) trong sản xuất hàng loạt đã đạt chuẩn. Thủy tinh vừa cứng vừa giòn, việc khoan vô số lỗ vi mô trên bề mặt rồi lấp đầy bằng đồng — tức quy trình kính xuyên lỗ (glass via) — thì cả công đoạn tạo lỗ và lấp lỗ đều là những rào cản lớn về tỷ lệ thành phẩm. [^19]

Đối với "ba ông lớn" ngành tấm nền tại Đài Loan, tấm nền thủy tinh vừa mang lại thách thức vừa đem đến cơ hội. Thách thức nằm ở việc tái cấu trúc vật liệu và quy trình sản xuất, khi cả các nhà máy tấm nền (panel makers) và các nhà cung cấp vật liệu đều muốn thâm nhập vào lĩnh vực này. Cơ hội nằm ở chỗ các mối quan hệ khách hàng và kinh nghiệm đóng gói có thể được kế thừa; trong đó Unimicron được giới chuyên môn xem là một trong những đối tác nghiên cứu và phát triển của Intel. [^19] Trước khi lộ trình sản xuất hàng loạt được chốt chính thức, một cái nhìn thực tế hơn là: tấm nền ABF hữu cơ vẫn sẽ là chủ lực, trong khi thủy tinh sẽ thử nghiệm trước ở các gói đóng gói có kích thước lớn nhất và cấp cao nhất; cả hai loại sẽ cùng tồn tại trong một khoảng thời gian.

## Linh kiện thụ động, mỗi chiếc chỉ vài xu, một thiết bị cần hàng vạn chiếc

Câu chuyện về linh kiện thụ động của Đài Loan lấy Yageo (國巨) làm nhân vật chính, với danh mục sản phẩm bao gồm điện trở chip, tụ điện tantalum, tụ điện gốm đa lớp (MLCC) và linh kiện từ tính. Theo báo cáo năm 2026 của Commercial Times (工商時報), Yageo đứng đầu thế giới về tụ điện tantalum và điện trở chip; về MLCC, công ty đứng thứ ba toàn cầu với thị phần khoảng 13%, sau Samsung Electro-Mechanics với khoảng 19% và Murata với khoảng 31% đến 40%.[^4] Ước tính thị phần có thể có sự chênh lệch tùy theo tổ chức và cách công bố số liệu, vì vậy khi trích dẫn cần đi kèm với năm và nguồn cụ thể. Nhóm thứ hai của Đài Loan còn có các nhà sản xuất như Walsin Microelectronics (華新科) và Holtek (禾伸堂), mỗi bên đều có vị thế riêng trong mảng MLCC và các thông số kỹ thuật chuyên dụng; trong khi đó, Shinchamp (信昌電) nắm giữ khả năng tự sản xuất bột gốm điện môi, là một trong số ít doanh nghiệp Đài Loan tiến lên phân khúc vật liệu thượng nguồn.

Vị thế của Yageo ngày nay có được nhờ chiến lược thâu tóm liên tục trong hơn hai thập kỷ. Năm 2000, công ty mua lại mảng linh kiện thụ động của Philips, giúp đạt được quy mô về MLCC và điện trở chip. Năm 2018, việc mua lại Pulse Electronics (普思電子) của Mỹ đã bổ sung thêm linh kiện từ tính và anten. Năm 2020, thông qua thương vụ thâu tóm KEMET (基美), Yageo đã chiếm lĩnh vị trí dẫn đầu toàn cầu về tụ điện tantalum. Đến năm 2021, công ty tiếp tục sáp nhập nhà sản xuất cuộn cảm Đài Loan Chilisin (奇力新). Sau hơn hai mươi năm, từ một nhà sản xuất điện trở chip, Yageo đã trở thành một nền tảng cung ứng trọn gói (one-stop shop) bao gồm điện trở, tụ điện, cuộn cảm và cảm biến.[^6] Yageo công bố doanh thu hợp nhất cả năm 2024 đạt NT$121,667 tỷ, tăng 13.1% so với năm trước.[^10] Ưu thế của chiến lược nền tảng này thể hiện rõ nhất khi xảy ra tình trạng thiếu hụt hàng hóa: khách hàng thường thiếu cùng lúc nhiều loại linh kiện, và nhà cung cấp có khả năng đáp ứng trọn bộ một lần sẽ nắm giữ quyền thương lượng lớn hơn.

Quy mô thâu tóm KEMET là một trường hợp đáng chú ý riêng biệt. Yageo đã chi khoảng 1,64 tỷ USD, tương đương khoảng NT$49,1 tỷ để mua lại KEMET, và thương vụ này đã được Ủy ban Đầu tư của Bộ Kinh tế phê duyệt vào tháng 6 năm 2020. Ủy ban Đầu tư chỉ ra rằng sau khi sáp nhập, Yageo trở thành nhà sản xuất linh kiện thụ động lớn thứ ba thế giới, đứng đầu về thị phần điện trở chip và tụ điện tantalum, và đứng thứ ba về thị phần MLCC.[^25] Thương vụ này không chỉ mua lại năng lực sản xuất mà còn cả tư cách nhà cung cấp của KEMET trong các thị trường có độ tin cậy cao như ô tô, công nghiệp, hàng không vũ trụ và y tế — những chứng nhận mà nếu tự đăng ký sẽ phải mất rất nhiều năm.

Sự thúc đẩy của AI đối với linh kiện thụ động được tính theo cấp số nhân. Ngành công nghiệp ước tính một chiếc điện thoại thông minh sử dụng khoảng 1.000 đến 1.200 tụ MLCC, một máy chủ thông thường dùng khoảng 2.500 tụ, trong khi máy chủ AI trang bị 8 GPU cần khoảng 15.000 đến 25.000 tụ, và cả một tủ rack (cabinet) có thể lên tới hàng trăm nghìn tụ. Nguyên nhân nằm ở điện năng: công suất tiêu thụ tức thời của chip AI cực kỳ cao, chỉ một biến động nhỏ về điện áp cũng có thể gây ra lỗi, do đó cần một lượng lớn tụ điện đặt cạnh chip để ổn định điện áp ngay lập tức. Chip càng mạnh, số lượng linh kiện thụ động "phục vụ" xung quanh càng nhiều; đây là mối liên hệ nghịch lý nhất trong kỷ nguyên năng lực tính toán.[^7]

Ước tính về lượng sử dụng giữa các tổ chức khác nhau có sự khác biệt rất lớn, khi đọc cần phân biệt rõ là cho một bảng mạch (single board), một thiết bị đơn lẻ hay cho cả một tủ rack. Theo nghiên cứu của TrendForce được dẫn lại trong kỷ nguyên số, một bảng mạch NVIDIA GB200 trang bị khoảng 6.500 tụ MLCC, và lượng sử dụng trên bảng mạch của nền tảng Rubin thế hệ tiếp theo có thể lên tới 12.000 tụ.[^21] Tạp chí Business Weekly (商周) ước tính lượng MLCC cho cả một tủ rack GB200 và GB300 vượt quá 400.000 tụ.[^26] Sự chênh lệch giữa bảng mạch và tủ rack lên tới hai cấp độ lũy thừa, điều này có nghĩa là cả hai con số đều có thể cùng tồn tại; nếu dùng lẫn lộn sẽ dẫn đến kết luận hoàn toàn sai lệch.

![Cấu trúc mặt cắt của tụ điện gốm đa lớp](/article-images/taiwan-substrate-passive-components/mlcc-cross-section.jpg)
_Mặt cắt ngang của tụ điện gốm đa lớp, có thể thấy các lớp gốm và điện cực trong được xếp chồng xen kẽ. Tác giả: TubeTimeUS, nguồn: Wikimedia Commons, giấy phép CC BY-SA 4.0._

### Nguyên lý của MLCC và điện trở chip

Cấu trúc của tụ điện gốm đa lớp (MLCC) là việc xếp chồng xen kẽ từng lớp vật liệu điện môi gốm và các điện cực kim loại bên trong, sau đó nung ở nhiệt độ cao để tạo thành một tụ điện thể rắn. Số lớp xếp chồng càng nhiều và lớp điện môi càng mỏng thì điện dung cung cấp trên cùng một đơn vị thể tích càng lớn; các sản phẩm có điện dung cao có thể được xếp chồng lên đến hàng trăm lớp.[^21] Murata cho biết, một số loại MLCC có số lớp xếp chồng vượt quá 1.000 lớp, và sản phẩm nhỏ nhất được phát triển vào tháng 9 năm 2024 có kích thước là 0,16 × 0,08 mm.[^22] Việc thu nhỏ kích thước và tăng điện dung cao là hai hướng đi đối nghịch nhau; khả năng thực hiện đồng thời cả hai chính là bản lĩnh cốt lõi của các đại gia Nhật Bản.

Nguyên lý của điện trở chip đơn giản hơn nhiều: một lớp vật liệu điện trở được hình thành trên bề mặt đế gốm, giá trị điện trở được quyết định bởi thành phần vật liệu và kích thước hình học. Điện trở màng dày (thick film) được tạo ra bằng cách in paste rồi nung, có chi phí thấp và phù hợp để sản xuất hàng loạt với sai số khoảng 5%. Điện trở màng mỏng (thin film) sử dụng phương pháp phún xạ chân không để tạo ra một lớp mỏng đồng nhất, sau đó được tinh chỉnh bằng phương pháp khắc, cho phép sai số thấp tới 0,01%, phù hợp cho đo lường chính xác và điện tử ô tô.[^24] Dù cùng gọi là điện trở chip, nhưng phân khúc hàng tiêu chuẩn và phân khúc chính xác là hai thị trường khác biệt, và các doanh nghiệp Đài Loan đều đã có sự bố trí ở cả hai đầu.

Cuộn cảm thường bị bỏ qua, nhưng vai trò của chúng trong máy chủ AI đang tăng lên rõ rệt. Phân tích của TrendForce năm 2023 chỉ ra rằng một máy chủ thông thường sử dụng khoảng 20 đến 30 cuộn cảm nguồn dạng đúc (molded power inductor). Tuy nhiên, công suất tiêu thụ của máy chủ AI thường vượt quá 1.000W, để cải thiện đáp ứng quá độ (transient response), mỗi máy còn cần thêm khoảng 10 cuộn cảm điều áp (inductor cho bộ điều chỉnh điện áp xuyên tụ), với đơn giá cũng cao hơn đáng kể.[^23] Tụ điện ổn định điện áp, cuộn cảm ổn định dòng điện, và điện trở hạn chế dòng điện — ba thành phần này phân công nhiệm vụ trên đường dẫn nguồn; thiếu bất kỳ thành phần nào, chất lượng cấp nguồn cũng sẽ bị giảm sút.

### Sự khác biệt giữa Yageo và Walsin Microelectronics

Yageo và Walsin thường được đặt cạnh nhau, nhưng chiến lược của hai bên thực tế rất khác nhau. Yageo dựa vào thâu tóm để phủ kín các dòng sản phẩm, với tỷ trọng doanh thu từ các ứng dụng có rào cản gia nhập cao chiếm ưu thế. Trong khi đó, Walsin tập trung hơn vào MLCC và điện trở chip; báo cáo năm 2025 cho thấy MLCC chiếm khoảng 43,5% doanh thu, điện trở chip chiếm khoảng 21,5%, và các linh kiện tần số cao/tần số vô tuyến (RF) chiếm khoảng 17%.[^28] Sự tập trung này mang lại tính linh hoạt: khi chu kỳ kinh tế đi lên, lợi nhuận sẽ phản ứng nhanh, và khi kinh tế đảo chiều, tác động cũng trực tiếp hơn.

Việc bố trí năng lực sản xuất của Walsin rất rõ ràng: nhà máy Lujhu tại Cao Hùng được đưa vào dây chuyền MLCC cao cấp và công nghệ gốm thiêu kết nhiệt độ thấp (LTCC), trong khi việc mở rộng điện trở chip chủ yếu dựa vào các nhà máy tại Trung Quốc đại lục và Malaysia.[^27] Sự sắp xếp này một phần nhằm tiếp cận khách hàng, một phần để đáp ứng yêu cầu của khách hàng về năng lực sản xuất ngoài Trung Quốc. Do linh kiện thụ động có đơn giá thấp nhưng chi phí vận chuyển chiếm tỷ trọng cao, việc phân bổ địa điểm sản xuất bản thân nó đã là một lợi thế cạnh tranh, đồng thời là vùng đệm khi rủi ro địa chính trị xảy ra.

Theo dữ liệu tính đến cuối tháng 3 năm 2025 do Murata công bố, thị phần MLCC toàn cầu của công ty này đạt khoảng 40%.[^22] Điểm mạnh của ngành linh kiện thụ động Đài Loan nằm ở quy mô sản xuất và sự đa dạng sản phẩm, nhưng điểm yếu lại nằm ở vật liệu thượng nguồn. Business Weekly đã tổng hợp và chỉ ra rằng hơn 70% các vật liệu then chốt cần thiết cho linh kiện thụ động tại Đài Loan vẫn do các nhà sản xuất Nhật Bản nắm giữ, ví dụ như bột gốm điện môi, bạc paste và vật liệu điện cực.[^26] Shinchamp nhờ tự sản xuất được bột gốm điện môi nên được xem là một trong số ít doanh nghiệp Đài Loan đang tiến lên phân khúc thượng nguồn.

## Chu kỳ kinh tế: Số phận chung của hai ngành kinh doanh

Tấm nền (substrate) và linh kiện thụ động tưởng chừng không liên quan, nhưng lại có số phận tương đồng đến kinh ngạc. Cả hai đều nằm trong cấu trúc thị trường độc quyền nhóm, với các nhà sản xuất hàng đầu thế giới nắm giữ hơn một nửa thị phần; tốc độ mở rộng công suất chậm, chu kỳ kiểm định kéo dài; khi thiếu hụt thì giá tăng vọt, khi dư thừa thì giảm xuống sát mức giá thành. Vào năm 2018, nhu cầu từ điện thoại di động và ô tô gia tăng, cộng với việc một số nhà cung cấp điều chỉnh danh mục sản phẩm, đã khiến tụ điện gốm đa lớp (MLCC) rơi vào tình trạng thiếu hụt và tăng giá. [^8] Trong tháng 5 cùng năm, Yageo ghi nhận lợi nhuận đạt mức kỷ lục hàng tháng tại thời điểm đó là NT$3,5 tỷ. [^9]

Bước ngoặt của năm 2018 đã xuất hiện từ tháng 3 năm đó, khi Murata tuyên bố cắt giảm năng lực sản xuất các dòng sản phẩm cũ xuống còn 50% so với năm 2017, đồng thời thực hiện đợt điều chỉnh giá đầu tiên đối với một số loại MLCC. Các chuyên gia trong ngành khi đó ước tính số ngày tồn kho an toàn trung bình của các nhà sản xuất Đài Loan đã giảm xuống dưới 30 ngày, và thời gian giao hàng thiết bị cũng bị trì hoãn từ 8 đến 12 tháng. [^30] Khi ba điều kiện: phía cung chủ động thu hẹp, phía cầu tiếp tục tăng trưởng và thiết bị không thể bù đắp kịp thời cùng lúc xảy ra, tình trạng thiếu hụt đã chuyển từ vấn đề của một quy cách đơn lẻ thành vấn đề không thể mua được bất kỳ quy cách nào.

Điểm khác biệt giữa làn sóng nhu cầu AI lần này so với năm 2018 nằm ở tỷ trọng sản phẩm cao cấp ngày càng tăng. Các linh kiện thụ động dùng cho máy chủ AI và điện tử ô tô có quy cách khắt khe, thời gian kiểm định lâu và đơn giá cao; các nhà sản xuất đang chuyển dịch năng lực sản xuất sang phân khúc cao cấp, khiến nguồn cung các sản phẩm tiêu chuẩn trở nên thắt chặt hơn. Những năm gần đây, dựa trên phân loại theo thị trường ứng dụng, Yageo có khoảng 75% doanh thu đến từ các ứng dụng có rào cản gia nhập cao như AI, ô tô, công nghiệp, y tế và hàng không vũ trụ, giúp cấu trúc lợi nhuận ổn định hơn so với thời kỳ chỉ dựa vào việc tăng giá các sản phẩm tiêu chuẩn trước đây. [^5] Phía tấm nền cũng tương tự, tỷ trọng ứng dụng AI của ABF đang tăng lên, trong khi sự biến động của thị trường tiêu dùng ảnh hưởng đến BT trở nên ít đáng kể hơn. Cả hai ngành kinh doanh đều đang chuyển dịch từ tăng trưởng thuần túy theo chu kỳ kinh tế sang tăng trưởng dựa trên cấu trúc nâng cấp quy cách, nhưng chu kỳ sẽ không biến mất mà chỉ quay trở lại dưới một hình thái khác.

Thị trường ô tô là một nguồn cầu mang tính cấu trúc khác. TrendForce ước tính, một chiếc xe chạy xăng không có tính năng tự lái sử dụng khoảng 3.000 tụ điện MLCC; xe hybrid có hỗ trợ lái xe cấp độ 2 (Level 2) sử dụng hơn 6.000 tụ; và xe điện cấp độ 3 (Level 3) sử dụng hơn 10.000 tụ. Việc chứng nhận cho linh kiện ô tô mất ít nhất một đến hai năm, nhưng sau khi vượt qua, nhà sản xuất có thể thiết lập mối quan hệ cung ứng dài hạn trong ít nhất năm năm. [^23] Quy trình chứng nhận chậm và mối quan hệ khách hàng kéo dài chính là sự khác biệt lớn nhất giữa linh kiện thụ động dùng cho ô tô và các sản phẩm tiêu chuẩn, cũng là lý do khiến các doanh nghiệp Đài Loan sẵn sàng đầu tư nguồn lực trong nhiều năm.

Làn sóng tăng giá vào năm 2026 đã phơi bày mặt kia của chu kỳ kinh tế cho thị trường thấy. Trích dẫn từ chuỗi cung ứng, đài _ETtoday Financial_ cho biết, một số báo giá cho loại MLCC kích thước 0603 thường dùng trong máy tính xách tay và mạng đã tăng gần 50% đến hơn 70% trong quý này, mức cao nhất đạt tới 93%. Tỷ lệ đơn hàng trên lượng xuất hàng (order-to-shipment ratio) của Yageo và Walsin Microelectronics lần lượt tiến sát mức 2 và 1,8. [^28] Tỷ lệ này lớn hơn 1 nghĩa là lượng đơn hàng nhận được nhiều hơn lượng hàng xuất đi; con số càng gần 2 thì công suất càng lấp đầy. Doanh thu tháng 11 năm 2026 của Yageo đạt NT$18,031 tỷ, tăng 47% so với cùng kỳ, và công ty có kế hoạch mở rộng công suất MLCC và tụ điện tantalum thêm từ 10% đến 15% vào năm sau. [^29] Kịch bản về sự thiếu hụt, tăng giá và mở rộng sản xuất đang lặp lại đúng nhịp điệu của năm 2018, chỉ có điều người mua lần này đã đổi thành các trung tâm dữ liệu AI.

![Cận cảnh linh kiện dán bề mặt trên bảng mạch](/article-images/taiwan-substrate-passive-components/smd-components-on-circuit-board.jpg)
_Các linh kiện dán bề mặt (SMD) trên bảng mạch, nơi điện trở, tụ điện và chip cùng phối hợp hoạt động trong một không gian cực nhỏ. Tác giả: Thomas Bresson, nguồn: Wikimedia Commons, bản quyền CC BY 3.0._

## Mở rộng công suất và thiết lập nhà máy tại nước ngoài

Đặc điểm chung của làn sóng mở rộng sản xuất lần này là khách hàng bắt đầu chi trả cho việc tăng năng lực sản xuất. Trước đây, các nhà sản xuất tấm nền (substrate) phải tự gánh chịu rủi ro khi mở rộng; nếu chu kỳ kinh tế đảo chiều, họ sẽ phải đối mặt với áp lực khấu hao. Hiện nay, các khách hàng chip AI sẵn sàng đặt cọc trước, ký hợp đồng dài hạn, thậm chí tài trợ mua sắm thiết bị để đổi lấy sự đảm bảo về năng lực sản xuất. Sự thay đổi trong phương thức giao dịch này cho thấy tính khan hiếm đã lan tỏa từ chính bản thân con chip sang các khâu đóng gói và tấm nền — những mắt xích vốn trước đây chỉ được xem là phụ trợ.

Thiết lập nhà máy tại nước ngoài là một hướng đi khác bên cạnh việc mở rộng công suất. Nhà máy của Unimicron tại Thái Lan đang được hoạch định để sản xuất các sản phẩm như mô-đun, máy chơi game và linh kiện ô tô; tập đoàn từng dự kiến giá trị sản lượng từ nhà máy Thái Lan sẽ chiếm khoảng 10% toàn tập đoàn trong vòng ba đến năm năm tới, trong khi Đài Loan và Trung Quốc đại lục lần lượt chiếm khoảng 60% và 30%. Trong tương lai, tập đoàn cũng không loại trừ khả năng thành lập nhà máy tấm nền tại Thái Lan. [^11] Đối với Nan Dian, ngoài các cơ sở tại Thụ Lâm (Shulin), Cẩm Hưng (Jinxing) ở Đài Loan và Côn Sơn (Kunshan) ở Trung Quốc, công ty sẽ dành hơn 70% chi phí vốn năm 2027 để đầu tư mở rộng nhà máy tại Chiayi, với dây chuyền ABF mới dự kiến đi vào hoạt động vào năm 2028. [^16] Mục đích của việc phân tán địa điểm sản xuất là nhằm cung cấp cho khách hàng nguồn cung thứ hai khi các rủi ro địa chính trị gia tăng.

Việc bố trí mạng lưới tại nước ngoài của các linh kiện thụ động đã bắt đầu sớm hơn và phân bổ rộng khắp hơn. Walsin Microelectronics có năng lực sản xuất tại Cao Hùng, Đông Quản và Malaysia; công ty dự kiến đến cuối năm 2026 sẽ tăng tổng công suất thêm 10%, và tiếp tục tăng thêm 10% vào năm sau đó, với chi phí vốn được nâng lên gần NT$4 tỷ. [^28] Yageo thông qua việc thâu tóm các công ty như Capem để sở hữu các cơ sở sản xuất tại châu Mỹ, châu Âu và châu Á; quá trình mua lại này đồng thời giúp họ đa dạng hóa địa điểm sản xuất. Đối với những linh kiện có đơn giá tính bằng phân (cent), tác động của thuế quan và phí vận chuyển lớn hơn nhiều so với chip, do đó nơi sản xuất chính là một phần cấu thành nên giá bán.

## Vị thế trên bản đồ chuỗi cung ứng

Khi trải rộng bản đồ chuỗi cung ứng, thế mạnh của Đài Loan chính là hệ sinh thái khép kín từ sản xuất chip đến hoàn thiện hệ thống. Đúc wafer và đóng gói tiên tiến nằm ở thượng nguồn; tấm nền (substrate) bám sát quy trình đóng gói; bảng mạch, tản nhiệt, nguồn điện, vỏ máy và lắp ráp nguyên chiếc nằm ở hạ nguồn; trong khi các linh kiện thụ động lại phân bổ trên mọi bảng mạch, hiện diện ở khắp mọi nơi. Khi khách hàng nước ngoài đến Đài Loan, họ có thể đàm phán xong xuôi từ chip, tấm nền, bảng mạch cho đến toàn bộ thiết bị chỉ trong một chuyến đi — mật độ tập trung này chính là tài sản khó thay thế nhất của Đài Loan.

Vị thế này cũng mang lại một sự cân bằng tinh tế trong việc thương lượng giá cả. Khách hàng của tấm nền và linh kiện thụ động là các nhà máy chip và nhà sản xuất hệ thống lớn nhất toàn cầu, với những đơn hàng khổng lồ, quy cách nghiêm ngặt và quyền lực đàm phán mạnh mẽ. "Quân bài" của các doanh nghiệp Đài Loan nằm ở tỷ lệ thành phẩm (yield rate), thời gian giao hàng và tốc độ cùng phát triển (co-development). Khi các thông số kỹ thuật thay đổi hàng năm, những nhà cung cấp có thể theo kịp nhịp độ cập nhật đó đương nhiên sẽ được giữ lại trong danh sách — đây là hào phòng thủ nguyên bản nhất nhưng cũng khó học hỏi nhất trong ngành chế tạo.

Điểm yếu cũng rất rõ ràng: màng ABF và vải sợi thủy tinh cao cấp thuộc về Nhật Bản; thị trường tụ điện gốm đa lớp (MLCC) phân khúc cao cấp vẫn do các doanh nghiệp Nhật Bản như Murata dẫn dắt; bột gốm và vật liệu điện cực phần lớn cũng nằm ở Nhật Bản và Hàn Quốc. Các "nhà vô địch ẩn mình" của Đài Loan đa số đứng ở vị trí sản xuất và tích hợp, trong khi quyền kiểm soát các điểm then chốt về vật liệu và thiết bị vẫn nằm trong tay đối thủ. Chỉ khi hiểu rõ ranh giới này, người ta mới không nhầm lẫn việc chiếm lĩnh thị phần số một với việc tự chủ toàn bộ chuỗi cung ứng.

Do đó, rủi ro địa chính trị mang tính hai mặt. Việc tập trung năng lực sản xuất tại Đài Loan giúp tốc độ phối hợp phát triển và kiểm chứng trở thành lợi thế, nhưng cũng khiến rủi ro tại một địa điểm duy nhất bị phóng đại. Vật liệu tập trung tại Nhật Bản giúp quan hệ cung ứng ổn định, nhưng cũng khiến các nhà sản xuất Đài Loan không có nhiều dư địa thương lượng khi giá vật liệu tăng hoặc bị hạn chế phân phối. Cách ứng phó của các doanh nghiệp Đài Loan là triển khai song song hai lộ trình: một mặt mở rộng năng lực sản xuất cao cấp tại Đài Loan, mặt khác thiết lập cơ sở sản xuất thứ hai tại Đông Nam Á và các khu vực khác; đồng thời đầu tư vào vật liệu và quy trình mới nhằm cố gắng đẩy ranh giới kiểm soát lên phía thượng nguồn.

## Lời kết

Câu chuyện về tấm nền và linh kiện thụ động chính là hình ảnh thu nhỏ của ngành công nghiệp Đài Loan: các doanh nghiệp Đài Loan không làm những thương hiệu hào nhoáng nhất, cũng không nắm giữ vật liệu ở thượng nguồn nhất, nhưng họ lại chiếm giữ hai vị trí không thể thiếu giữa chip và hệ thống, giữa điện năng và tín hiệu. Tấm nền của Unimicron nâng đỡ các chip AI toàn cầu, còn điện trở và tụ điện của Yageo phân bổ trên khắp các bảng mạch thế giới. Bình thường họ ẩn mình, nhưng khi xảy ra tình trạng khan hiếm hàng, cả thế giới sẽ biết đến họ. Khi chu kỳ kinh tế tiếp theo đảo chiều, thị trường sẽ một lần nữa nhớ ra rằng: đứng sau sức mạnh tính toán là một nhóm những nhà vô địch chuyên sản xuất các linh kiện nhỏ bé.

## Đọc thêm

- Chuỗi cung ứng phần cứng AI: Nơi Đài Loan biến đám mây thành máy móc
- SEMICON Taiwan: Đại hội thường niên của chuỗi cung ứng bán dẫn
- Chuỗi cung ứng Đài Loan cho AI PC: Sự phân công của năm vai trò
- NVIDIA tại Đài Loan
- 50 doanh nghiệp lớn nhất Đài Loan

## Nguồn ảnh

- Ảnh bìa và ảnh trong bài, các tụ điện gốm đa lớp (MLCC) dày đặc trên bảng mạch, tác giả Giovanna 27, bản quyền CC BY 4.0, [trang tệp](https://commons.wikimedia.org/wiki/File:Ceramic_capacitors_mounted_on_a_PCB.jpg), đường dẫn nội bộ `/article-images/taiwan-substrate-passive-components/mlcc-mounted-on-pcb.jpg`.
- Ảnh trong bài, mặt cắt ngang của tụ điện gốm đa lớp, tác giả TubeTimeUS, bản quyền CC BY-SA 4.0, [trang tệp](https://commons.wikimedia.org/wiki/File:MLCC_cross_section.jpg), đường dẫn nội bộ `/article-images/taiwan-substrate-passive-components/mlcc-cross-section.jpg`.
- Ảnh trong bài, cận cảnh linh kiện dán bề mặt (SMD) trên bảng mạch, tác giả Thomas Bresson, bản quyền CC BY 3.0, [trang tệp](https://commons.wikimedia.org/wiki/File:2013-01-09_14-51-59-elec-31f.jpg), đường dẫn nội bộ `/article-images/taiwan-substrate-passive-components/smd-components-on-circuit-board.jpg`.

## Tài liệu tham khảo

[^1]: [Nhu cầu tấm nền IC tăng cao, xu hướng chuyển đổi giá trị cao của ngành PCB](https://startup.sme.gov.tw/home/modules/news/detial.php?sId=2100) — Giá trị sản lượng tấm nền toàn cầu năm 2024, thị phần Đài Loan và thứ hạng của Unimicron

[^2]: [Nhu cầu AI mạnh mẽ, TPCA: Động lực thúc đẩy sự phục hồi của tấm nền cao cấp](https://www.cna.com.tw/news/afe/202407110304.aspx) — Giá trị sản lượng tấm nền sụt giảm năm 2023

[^3]: [Tấm nền ABF là gì? Mắt xích quan trọng trong chuỗi cung ứng đóng gói tiên tiến](https://viewmaker.com.tw/dictionary/resources/ajinomoto-build-up-film-substrate) — Định nghĩa về ABF, quy trình tăng lớp và bảng đối chiếu thông số kỹ thuật

[^4]: [Murata tuyên bố ngừng sản xuất MLCC! Yageo khẳng định nắm bắt cơ hội thay thế; điều chỉnh giá MLCC và mở rộng sản xuất tụ điện tantalum cũng được tiêu thụ hết](https://www.ctee.com.tw/news/20261005700172-439901) — Thời báo Công Thương, tháng 10 năm 2026, Yageo đứng thứ nhất thế giới về tụ điện tantalum và điện trở chip, đứng thứ ba thế giới về tụ điện gốm đa lớp với thị phần khoảng 13%

[^5]: [Con đường định giá lại giá trị linh kiện thụ động trên thị trường chứng khoán Đài Loan: M&A × Chuyển đổi cao cấp × Sự lan tỏa công suất MLCC](https://money.udn.com/money/story/12040/9515395) — Thứ hạng của Yageo và tỷ trọng doanh thu từ các ứng dụng có rào cản gia nhập cao

[^6]: [Phân tích trường hợp Yageo: Hiệu quả tích hợp khi mua lại các công ty điện tử động cơ và rủi ro quản trị](https://tarrragon.github.io/blog/business/financial-analysis/case-studies/yageo-acquisition-engine/) — Trình tự các thương vụ M&A của Yageo

[^7]: [MLCC là gì? Tụ điện gốm đa lớp & quá trình xây dựng hạ tầng AI](https://www.defianceetfs.com/what-are-capacitors-mlccs-explained/) — Bảng đối chiếu lượng sử dụng MLCC

[^8]: [Cấu trúc ngành linh kiện thụ động: Sự độc quyền nhóm, chu kỳ kinh tế và rào cản chứng nhận](https://tarrragon.github.io/blog/business/financial-analysis/passive-component-industry-structure/) — Phân tích làn sóng thiếu hụt hàng năm 2018

[^9]: [Giá MLCC được dự báo tăng hỗ trợ, giá cổ phiếu của ba ông lớn linh kiện thụ động lập đỉnh mới](https://www.cna.com.tw/news/afe/201807030035.aspx) — Tình hình thị trường thiếu hụt năm 2018 và lợi nhuận hàng tháng của Yageo

[^10]: [Thông cáo báo chí về báo cáo tài chính quý 4 và cả năm 2024 của Yageo](https://yageogroup.com/content/Resource%20Library/Financial/YAGEO%204Q24%20Earnings%20Press%20Release_20240227%20c.pdf#page=1) — Doanh thu hợp nhất cả năm và tỷ lệ tăng trưởng so với cùng kỳ

[^11]: [Unimicron tăng trưởng theo từng quý trong nửa cuối năm, phấn đấu vượt qua các nhà sản xuất Nhật Bản vào năm tới](https://www.ctee.com.tw/news/20240601700145-430502) — Ba nhà sản xuất tấm nền cao cấp chiếm hơn 80% thị phần và kế hoạch cho nhà máy của Unimicron tại Thái Lan

[^12]: [Sản phẩm phụ từ bột ngọt Ajinomoto đã trở nên thiết yếu đối với chip AI như thế nào](https://economictimes.indiatimes.com/world/business/what-does-ajinomoto-an-msg-maker-have-to-do-with-ai-chips-how-this-japanese-food-giant-became-critical-to-ai-supply-chain/articleshow/136725560.cms) — Ajinomoto chiếm hơn 95% thị phần màng ABF và độ dày của màng

[^13]: [Ai là người dẫn đầu ngành vải sợi thủy tinh tại Đài Loan? Hé lộ bá chủ vật liệu then chốt đứng sau chuỗi cung ứng máy chủ AI](https://uptogo.com.tw/%e7%a7%91%e6%8a%80/%e4%ba%ba%e5%b7%a5%e6%99%ba%e6%85%a7/%e5%8f%b0%e7%81%a3%e7%8e%bb%e7%ba%96%e5%b8%83%e9%be%8d%e9%a0%ad%e6%98%af%e8%aa%b0%ef%bc%9f/) — Thị phần của T-glass và vải sợi thủy tinh cao cấp

[^14]: [ABF đang được săn đón nồng nhiệt!](https://hao.cnyes.com/post/274046) — Thời gian giao hàng các linh kiện quan trọng theo TrendForce, tấm nền ABF từ 48 đến 56 tuần

[^15]: [Khoảng trống cung ứng tấm nền ABF và BT tiếp tục mở rộng, vật liệu và thiết bị thượng nguồn trở thành nút thắt quan trọng nhất](https://www.ttv.com.tw/finance/view/092026230841B6EEF4B7C3274D729A9590D0436183D2AAC7/587) — Ước tính khoảng cách cung ứng ABF và thời gian giao hàng thiết bị

[^16]: [Doanh thu tháng 11 của Nan Dian tăng gần 90% so với cùng kỳ, đẩy nhanh mở rộng sản xuất do nhu cầu tấm nền cao cấp vượt cung](https://www.ftvnews.com.tw/news/detail/2026C04W0470) — Cơ cấu sản phẩm của Nan Dian và việc mở rộng nhà máy tại Gia Nghĩa

[^17]: [AT&S đầu tư thêm 3,2 tỷ NT$ để mở rộng công suất ABF](https://www.ctee.com.tw/news/20251227700142-439901) — Theo Công Thương Thời Báo, AT&S bổ sung 3,555 tỷ NT$ chi phí vốn, nâng công suất ABF từ 40 triệu lên 50 triệu đơn vị, dự kiến năm 2027 sẽ đối mặt với tình trạng khan hiếm vải sợi thủy tinh

[^18]: [Unimicron, ASE... Cơn bão công nghệ 'Hóa viên vi phương'! Chiến trường mới của đóng gói tiên tiến: CoWoS, CoPoS hay CoWoP sẽ giành chiến thắng?](https://wealth.businessweekly.com.tw/m/GArticle.aspx?id=ARTL003018892) — Cấu trúc CoWoS và tích hợp bộ nhớ CoWoS-L

[^19]: [Substrate thủy tinh là gì? Các mã cổ phiếu tiềm năng là gì? Tổng quan về chuỗi cung ứng Đài Loan và lộ trình sản xuất hàng loạt](https://www.businessweekly.com.tw/business/blog/3021521?shem=rimspwouoe) — Lộ trình sản xuất hàng loạt substrate thủy tinh và thách thức về lỗ xuyên thủy tinh

[^20]: [Intel công bố các tấm nền thủy tinh dẫn đầu ngành nhằm đáp ứng nhu cầu tính toán mạnh mẽ hơn](https://www.intc.com/news-events/press-releases/detail/1647/intel-unveils-industry-leading-glass-substrates-to-meet) — Mật độ kết nối và tuyên bố về sự biến dạng của substrate thủy tinh Intel

[^21]: [MLCC là gì? Nhu cầu máy chủ AI và danh sách các mã cổ phiếu tiềm năng](https://www.bnext.com.tw/article/91334/what-is-mlcc) — Cấu trúc MLCC, số lớp xếp chồng và lượng sử dụng trên mỗi bảng mạch

[^22]: [Kích thước của nó: nhỏ hơn 1/10.000 hạt gạo](https://corporate.murata.com/company/brand/media/commercial/2025-capacitors) — Thị phần MLCC của Murata chiếm khoảng 40% và kích thước nhỏ nhất

[^23]: [Ngành linh kiện thụ động đang tiến gần đến đáy, đón đầu xu hướng AI và ô tô](https://www.trendforce.com/news/2023/09/21/passive-component-industry-nearing-bottom-embracing-ai-and-automotive/) — Lượng sử dụng MLCC trên ô tô, chu kỳ chứng nhận và cuộn cảm cho máy chủ AI

[^24]: [Điện trở màng mỏng và điện trở màng dày: Sự khác biệt về độ chính xác và công suất](https://forum.digikey.com/t/topic/27845/1) — Quy trình sản xuất và dung sai của điện trở màng dày và màng mỏng

[^25]: [Yageo chi 49,1 tỷ NT$ để thâu tóm công ty Mỹ Capem, Ủy ban Đầu tư đã phê duyệt](https://www.cna.com.tw/news/afe/202006090199.aspx) — Số tiền thâu tóm Capem và thứ hạng sau khi sáp nhập

[^26]: [Linh kiện thụ động là gì? Danh sách các mã cổ phiếu tiềm năng tăng giá năm 2026, MLCC và chuỗi cung ứng](https://www.businessweekly.com.tw/business/blog/3021397) — Lượng sử dụng trên mỗi máy chủ, mức độ kiểm soát nguyên liệu thượng nguồn và lượng sử dụng trên ô tô

[^27]: [Walsin Microelectronics tập trung mở rộng quy mô lớn cho 5G](https://www.ctee.com.tw/news/20200915700952-439901) — Nhà máy Lộ Trúc tại Cao Hùng của Walsin Microelectronics và chiến lược tại Malaysia

[^28]: [Làn sóng tăng giá linh kiện thụ động lại đến? 'Sản phẩm này' tăng vọt 93% trong một quý](https://fnc.ebc.net.tw/fncnews/business/224918) — Mức tăng của loại 0603, tỷ lệ đơn hàng trên lượng xuất hàng và tỷ trọng sản phẩm của Walsin Microelectronics

[^29]: [Doanh thu tháng 11 của Yageo tăng 2,5% so với tháng trước, lập kỷ lục doanh thu tháng mới](https://money.udn.com/money/story/5612/9928312) — Doanh thu hàng tháng của Yageo và kế hoạch mở rộng sản xuất

[^30]: [Giá MLCC của Murata điều chỉnh lần đầu, dự kiến năm nay sẽ có thêm đợt tăng giá](https://www.cna.com.tw/news/afe/201803040057.aspx) — Việc cắt giảm sản lượng các dòng sản phẩm cũ của Murata vào năm 2018 và số ngày tồn kho

[^31]: [Nan Ya PCB (8046) làm gì? Hiểu rõ về một trong ba ông lớn ngành PCB](https://www.pocket.tw/school/articles/5703/) — Ước tính thị phần của Nan Ya PCB trong mảng tấm nền chuyển mạch (switch substrate) theo dữ liệu từ các pháp nhân

[^32]: [Unimicron (3037) làm gì? Nhà sản xuất tấm nền chip AI lớn](https://7evenguy.com/what-is-3037-doing/) — Tổng hợp tỷ trọng doanh thu theo từng dòng sản phẩm của Unimicron
