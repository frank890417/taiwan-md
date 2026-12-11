---
title: 'TAIHU: Trước tìm tư liệu, sau trả lời các vấn đề nhân văn của Taiwan'
description: 'Tháng 12 năm 2026, nhóm liên trường Đại học Quốc gia Taiwan công bố TAIHU, cho phép người dùng dùng ngôn ngữ hàng ngày truy vấn lịch sử và văn hóa Taiwan. Hệ thống kết nối 16 cơ sở dữ liệu nhân văn đã được cấp phép, trước tiên truy xuất văn cat gốc, sau đó sinh ra câu trả lời kèm trích dẫn theo từng đoạn, để mỗi câu trả lời đều có thể truy ngược về một tư liệu. Tư liệu Taiwan phân tán ở các cơ quan lưu trữ khác nhau, mỗi nơi có ngưỡng truy xuất riêng, TAIHU đã mở ra cho chúng một cổng hỏi trực tiếp.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Trí tuệ nhân tạo',
    'Nhân văn số',
    'Nghiên cứu lịch sử',
    'Tạo tăng cường truy xuất',
    'Nhân văn Taiwan',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-10
lastHumanReview: false
readingTime: 6
curation: 'incubating'
curationReason: 'unverified'
rationale:
  why_this_hook: '從「先找史料，再回答」切入，因為臺鵠的差異在可追溯的檢索流程，而不只是使用了生成式 AI。'
  whats_excluded: '不把臺鵠寫成台灣史百科全書，也不把它與通用聊天機器人做性能排名；前者超出單篇篇幅，後者缺乏同條件評測資料。'
  where_it_hedges: '涉及未來功能、資料庫擴充與 2028 年營運時使用「規劃」「預計」；涉及回答正確性時區分來源標示、查核功能與人文判讀。'
  whos_pushing_back: '研究者可能質疑對話介面會掩蓋史料脈絡，AI 使用者可能把引用誤認成正確保證。文章以原始資料回看、逐句查核、授權邊界與語意歧義回應這兩種疑慮。'
translatedFrom: 'Technology/TAIHU.md'
sourceCommitSha: '287b9b28ff'
sourceContentHash: 'sha256:75c84e95bb4ba2b1'
sourceBodyHash: 'sha256:080d3b2b10ae6772'
translatedAt: '2026-12-11T02:56:26.319212+00:00'
---

**30 giây tổng quan:** Đài Hạc là hệ thống khai thác tri thức nhân văn Đài Loan do nhóm đa trường Đại học Quốc gia Đài Loan xây dựng. Nó kết nối các tư liệu lịch sử phân tán tại các cơ quan lưu trữ với giao diện đối thoại, cho phép người dùng đặt câu hỏi bằng ngôn ngữ tự nhiên, sau đó dùng công nghệ sinh tăng cường truy xuất (RAG) để tổng hợp câu trả lời. Mỗi đoạn trả lời đều ghi rõ nguồn, cũng có thể kiểm tra lại xem câu văn có được tài liệu tham khảo hỗ trợ hay không.[^1] [^2]

## Một câu hỏi, bước vào mười sáu cơ sở dữ liệu

Ngày 9 tháng 12 năm 2026, Đại học Quốc gia Đài Loan công bố hệ thống Đài Hạc. Kế hoạch do giáo sư bộ môn Tâm lý học Đại học Quốc gia Đài Loan, viện trưởng Khoa Khoa học Đại học Quốc gia Đài Loan Diệp Tố Linh chủ trì, tập hợp các nhà nghiên cứu nhân văn, trí tuệ nhân tạo và tâm lý học từ Đại học Quốc gia Đài Loan, Đại học Trung ương và Đại học Sư phạm Quốc gia Đài Loan.[^8] [^10]

Tên tiếng Anh của 「Đài Hạc」 là TAIwan HUmanities Conversational AI Knowledge Discovery System. Tên tiếng Trung mượn chữ 「Hạc」 trong 「Hồng Hạc», tương ứng với câu 「燕雀安知鴻鵠之志」 mà nhóm trích dẫn, cũng giải thích rõ công việc của hệ thống: từ những câu hỏi hàng ngày, truy tìm đến những vùng xa của tri thức nhân văn Đài Loan.[^1] [^4]

Công cụ tìm kiếm thông thường đưa người dùng đến từng trang kết quả. Đài Hạc muốn giải quyết một khó khăn khác: tư liệu lịch sử Đài Loan phân tán ở các cơ quan khác nhau, định dạng dữ liệu, giao diện tra cứu và ngưỡng sử dụng đều khác nhau. Người dùng có thể tại cùng một giao diện đối thoại hỏi về địa danh, nhân vật hoặc sự kiện, sau đó quay lại tư liệu gốc để xem bối cảnh.[^1] [^5]

> 📝 **Ghi chú của người策展:** Điểm thú vị nhất của Đài Hạc là nó kéo cái AI 「trả lời như người」 trở về thói quen nghiên cứu nhân văn 「bằng chứng ở đâu」.

Hiện tại các tư liệu hợp tác công khai bao gồm 《Báo cáo Hội nghị tỉnh Đài Loan》、《Hành chính văn kiện Minh Thanh Đài Loan》、《Nhật báo Hán văn Đài Loan Nhật Nhật》、《Nhật chí thành Nhiệt Lan Trù》、《Thư viện Ký ức Văn hóa Quốc gia》 với Mạng dịch vụ thông tin địa danh等. Trang dữ liệu chính thức cũng liệt kê Địa chí Đài Loan、Hồ sơ Đàn Tân、Từ điển hồ sơ Tổng đốc phủ Đài Loan、Bản 탁 bia cổ Đài Loan với Từ điển văn vật dân tục Đài Loan等 tư liệu.[^6]

《Taipei Times》報導, nhóm cho biết hệ thống tích hợp 16 cơ sở dữ liệu đã được cấp phép, trong đó một số tư liệu lịch sử không dễ dàng tìm thấy qua công cụ tìm kiếm thông thường. Tư liệu trải qua thời kỳ Hà Lan thống trị、thời kỳ nhà Triệu、thời kỳ Thanh thống trị、thời kỳ Nhật thống trị và xã hội sau chiến tranh.[^4]

## 「Tìm kiếm trước, trả lời sau」 là cốt lõi của nó

Đài Hạc áp dụng phương pháp tạo sinh tăng cường truy xuất (retrieval-augmented generation, RAG). Sau khi người dùng gửi câu hỏi, hệ thống trước tiên tìm kiếm văn bản liên quan từ các tư liệu nhân văn được chỉ định, sau đó chuyển kết quả truy xuất cho mô hình ngôn ngữ tổ chức thành câu trả lời. Thứ tự này khác với việc chỉ dựa vào trí nhớ của mô hình để sinh ra câu trả lời. [^1] [^2]

Câu trả lời sẽ ghi chú nguồn gốc bên cạnh từng đoạn văn. Người dùng có thể xem trước tư liệu gốc, xem toàn văn, hoặc yêu cầu hệ thống kiểm chứng thêm. Chức năng kiểm chứng sẽ ghi chú từng câu xem nội dung có tìm thấy dữ liệu hỗ trợ hay không, và trình bày nguồn tương ứng cùng quá trình suy luận. [^1]

Người dùng có thể chỉ định tập dữ liệu cần tra cứu; nếu không chỉ định, hệ thống sẽ tự động chọn nguồn liên quan từ 17 bộ dữ liệu. Báo chí ghi là 16 cơ sở dữ liệu được cấp phép, con số 17 bộ là theo trang giới thiệu hệ thống, hai con số này xuất phát từ các trang khác nhau. Thông tin chính thức cho biết hệ thống cũng có thể tích hợp tìm kiếm web, nhưng phạm vi tìm kiếm bị giới hạn trong các trang web học thuật, chính phủ, tin tức và lịch sử Đài Loan đã được lọc chọn. [^1]

Sau khi hoàn thành câu trả lời, Đài Hạc có thể 정리 nội dung thành sơ đồ tư duy, giúp người dùng nhìn thấy mối quan hệ giữa nhân vật, sự kiện và địa điểm. Hệ thống cũng đưa ra các câu hỏi mở rộng, biến một lần truy vấn thành cửa ngõ cho câu hỏi nghiên cứu tiếp theo. [^1] [^2]

Người dùng vẫn cần quay lại đọc tư liệu sử. Đài Hạc rút ngắn thời gian tìm tư liệu vòng đầu tiên, để người dùng trước hình thành khung chủ đề, rồi quay lại văn헌 gốc để đọc kỹ. Bài giới thiệu về Đài Hạc trên ấn phẩm của Ủy ban Khoa học và Công nghệ Quốc gia cũng định vị nó là công cụ hỗ trợ giai đoạn đầu nghiên cứu: nhà nghiên cứu có thể trước nắm bắt bối cảnh, rồi quay lại các cơ sở dữ liệu để đọc chi tiết. [^2]

## Ba năm phát triển, biến truy xuất chuyên nghiệp thành câu hỏi hàng ngày

Liên hợp báo báo đạo, Đài Hạc trải qua khoảng 3 năm phát triển. Nhóm từ việc chỉnh lý cơ sở dữ liệu nhân văn, thiết kế truy xuất, kết nối mô hình ngôn ngữ đến nghiên cứu trải nghiệm người dùng, từng bước chuyển quy trình tra cứu dữ liệu mà nhà nghiên cứu quen thuộc thành giao diện đối thoại mà người thường cũng có thể sử dụng.[^10]

Tại hội phát bố, các câu hỏi được trình diễn rất đời thường: Tên gọi quê hương bắt nguồn như thế nào? Người Đài Loan sớm nhất bắt đầu mừng Giáng sinh khi nào? Loại câu hỏi này không cần người dùng biết trước tên cơ sở dữ liệu, cũng không phải đoán trước phân loại tập tin. Hệ thống trước hiểu câu hỏi, sau đó từ dữ liệu được cấp phép tìm tư liệu lịch sử liên quan.[^10]

Chuyển biến này thay đổi lối vào, không thay đổi vị thế của tư liệu lịch sử. Trung ương xã báo đạo, Đài Hạc lấy tư liệu gốc được truy xuất làm cơ sở trả lời, và dùng cơ chế ghi chú xuất xứ theo từng câu cùng cơ chế xác minh, để người dùng phân biệt được "lời giải thích do hệ thống tổng hợp" và "văn헌 thực sự viết gì".[^8]

Đài phát thanh Trung ương với Liên hợp báo đều dùng "hỏi được, cũng truy được" miêu tả hệ thống này: nửa câu trước hạ thấp ngưỡng truy xuất, nửa câu sau giữ lại đường dẫn truy xuất mà nghiên cứu nhân văn cần.[^10] [^11]

## Tại sao phải xây dựng một AI nhân văn Đài Loan

Diệp Tố Linh trong phỏng vấn tại Đài Phát thanh Trung ương đã chỉ ra rằng, AI phổ thông thường chỉ đưa ra những câu trả lời chung chung, nhưng để hiểu lịch sử và văn hóa Đài Loan, cần bối cảnh địa phương. Bà cho rằng, ngôn ngữ không chỉ truyền tải thông tin, mà còn gánh vác nhiều giá trị và văn hóa sâu sắc. [^11]

Nhận định này cũng giải thích tại sao Đài Hạc không lấy "dữ liệu càng nhiều càng tốt" làm mục tiêu duy nhất. Sử liệu có thời đại, chính quyền, ngôn ngữ và mục đích biên soạn khác nhau. Cùng một địa danh có thể có cách viết khác nhau ở các thời kỳ khác nhau, cùng một từ cũng có thể thay đổi hàm ý tùy theo bối cảnh văn bản. Cho tất cả tài liệu này vào cùng một ô tìm kiếm, vẫn cần nhà nghiên cứu nhân văn và kỹ sư AI cùng xử lý sự đa nghĩa. [^2] [^11]

Trung ương xã và Tự do時報 đều mô tả Đài Hạc là kết quả nghiên cứu phát triển của dự án Ủy ban Khoa học và Công nghệ Quốc gia. Hợp tác liên trường do Đại học Quốc gia Đài Loan, Đại học Trung ương và Đại học Sư phạm Quốc gia Đài Loan cùng tham gia, thành viên bao gồm tâm理学, điện tử thông tin, nhân văn lịch sử và nhân văn số. [^8] [^9]

Danh sách bộ dữ liệu chính thức của Đài Hạc lần lượt liên kết Bảo tàng Lịch sử Quốc gia Đài Loan, Viện Sử quốc gia Đài Loan Văn kiện quán, Trung tâm Nghiên cứu Nhân văn Số Đại học Quốc gia Đài Loan, Xử lý Tài sản Văn hóa Thành phố Đài Nam, Tư pháp Địa chính Bộ Nội vụ và Thư viện Đại học Quốc gia Đài Loan các đơn vị. Các cơ quan này mỗi đơn vị nắm giữ các loại hồ sơ, báo刊, địa danh hoặc ký ức văn hóa khác nhau, hệ thống mới có thể đưa các vấn đề chéo馆藏 vào cùng một đối thoại để xử lý. [^6]

## Giá trị của tư liệu nhân văn bắt đầu từ việc trích dẫn

Đài Hạc tại Hội chợ Công nghệ Đổi mới Đài Loan năm 2025 giành Giải thưởng Công nghệ Tương lai, và vào tháng 10 cùng năm lần đầu tiên công khai triển lãm. Tạp chí của Ủy ban Khoa học và Công nghệ Quốc gia指出, tiêu chí đánh giá không chỉ xem đổi mới công nghệ, mà còn xem tiềm năng ứng dụng và ảnh hưởng văn hóa của thành quả.[^2] [^3]

Các câu hỏi minh họa tại triển lãm cũng thuộc về việc sử dụng văn hóa hàng ngày. Người dùng có thể hỏi về nguồn gốc tên địa danh, cuộc sống thời kỳ Nhật trị, cũng có thể tìm bối cảnh lịch sử cho tiểu thuyết, hoặc tìm tài liệu mang ý tượng Đài Loan cho bài hát. Nếu câu trả lời kèm theo văn bản gốc, người sáng tạo khi lấy cảm hứng cũng có thể quay lại kiểm tra ngữ cảnh tài liệu.[^2]

Tình huống giáo dục cũng dựa trên trình tự này. Giáo viên có thể cho học sinh dùng Đài Hạc tra cứu sự thay đổi tên địa danh trước, rồi quay lại tài liệu gốc đọc toàn bộ văn헌. Học sinh sẽ đồng thời rèn luyện đặt câu hỏi, đọc tư liệu lịch sử, cũng như phán đoán một đoạn nội dung sinh thành có bằng chứng hay không.[^2]

> 📝 **Ngưỡng thực sự:** AI biên soạn tư liệu lịch sử thành những câu văn dễ tiếp cận, nhưng không thể thay người dùng thực hiện việc giải đọc tư liệu. Trích dẫn khiến câu trả lời có thể bị truy vấn, không thể bỏ qua chính việc truy vấn đó.

## Nó giảm thiểu rủi ro ảo giác, không loại bỏ trách nhiệm nghiên cứu

Cơ chế kiểm chứng của Đài Hạc là phản ứng trực tiếp đối với vấn đề ảo giác của AI tạo sinh. Nhóm nghiên cứu giải thích trên ấn phẩm của Ủy ban Khoa học và Công nghệ Quốc gia rằng, hệ thống sẽ ghi chú nguồn tài liệu và các trích đoạn cần thiết, đồng thời dùng tiêu chuẩn đánh giá để đối chiếu câu trả lời, câu trả lời chuẩn và tài liệu liên quan, kiểm tra xem trích dẫn có phù hợp không.[^2]

Thiết kế này khiến lỗi sai dễ dàng bị phát hiện hơn, nhưng «có trích dẫn» không tự động đồng nghĩa với «giải thích chính xác». Cùng một từ ở các thời kỳ khác nhau có thể chỉ những sự vật khác nhau, từ ngữ trong văn bản lịch sử cũng có thể khác với ngày nay. Do đó, nhóm cần liên tục xử lý phán đoán ngữ nghĩa, sự đa nghĩa của từ vựng và biến thể ngôn ngữ lịch sử.[^2]

Bài báo của PTS minh họa bằng truy vấn «Chợ đêm Đài Loan hình thành như thế nào». Sau khi hệ thống sinh ra câu trả lời, người dùng có thể kích hoạt «Kiểm chứng nguồn», xem tài liệu tìm được có đủ hỗ trợ câu trả lời hay không. Quy trình này tách «tìm tài liệu» và «phán đoán tài liệu có hỗ trợ được lập luận hay không» thành hai bước.[^13]

Khi 《未來城市》 phỏng vấn giáo sư Thái Tông Hàn, khoa Khoa học Máy tính Đại học Trung ương, họ đưa Đài Hạc vào thảo luận về «Benchmark在地». Ông chỉ ra rằng, 档案 Minh-Thanh, Công báo Hội nghị tỉnh và Nhật ký thành Zeelandia có thể dùng để kiểm tra xem mô hình có tìm được bằng chứng chính xác hay không, thay vì chỉ xem câu trả lời có mượt mà hay không. Đây là góc độ khác mà nhóm biến đánh giá tri thức nhân văn thành chức năng hệ thống.[^12]

Đài Hạc hiện tại cũng không phải là huấn luyện một mô hình ngôn ngữ lớn mới từ con số không. Trang Câu hỏi thường gặp chính thức giải thích rằng, hệ thống chủ yếu thông qua RAG, kỹ thuật prompt, truy xuất dữ liệu và thiết kế hệ thống, tăng cường ứng dụng của các mô hình hiện có trong lĩnh vực nhân văn Đài Loan.[^7]

Ấn phẩm của Ủy ban Khoa học và Công nghệ Quốc gia cũng giải thích rằng, dữ liệu hợp tác được纳入 sau khi lấy được sự cho phép, cách sử dụng chủ yếu là truy vấn và trích dẫn nội dung, không dùng để huấn luyện lại mô hình. An sắp xếp này tách hai vấn đề ra xử lý riêng: mô hình sinh câu như thế nào, và liệu tư liệu điển藏 có thể được sử dụng hợp pháp, có thể truy溯 nguồn hay không.[^2]

Vấn đề đa ngôn ngữ là một thách thức khác chưa giải quyết đơn giản. 《Taipei Times》 báo rằng, việc truy vấn bằng tiếng Anh như thế nào để tìm kiếm tư liệu tiếng Hán, cũng như dịch câu trả lời sang tiếng Anh, đều có thể liên quan đến độ chính xác của thuật ngữ và bối cảnh lịch sử. Đây cũng là nơi tài liệu nhân văn không thể chỉ nhờ chuyển đổi ngôn ngữ để xử lý.[^4]

Hiện tại Đài Hạc cũng mở rộng tình huống sử dụng ra thiết bị di động và dịch vụ văn hóa công cộng. Trung ương xã, Tự do時報 và Đài phát thanh Trung ương đều báo rằng, bên cạnh phiên bản web, hệ thống còn cung cấp «Trợ lý LINE Đài Hạc», cho phép người dùng tra cứu văn sử địa phương. Đại học Quốc gia Đài Loan cũng dự định hợp tác với Bảo tàng Lịch sử Quốc gia Đài Loan, đưa công nghệ sinh tri thức vào trang web Kho lưu trữ Văn hóa Quốc gia.[^8] [^9] [^11]

Nhóm cho 《Taipei Times》 biết, hệ thống tương lai có thể thêm đầu ra giọng nói tiếng Đài, khả năng đa ngôn ngữ sẽ xem xét phát triển theo nhu cầu. Truy vấn và dịch thuật đa ngôn ngữ vẫn cần xử lý thuật ngữ lịch sử và bối cảnh văn hóa.[^4]

Đại học Quốc gia Đài Loan hiện dự định vào lễ kỷ niệm 2028, để Bảo tàng Trăm tuổi Đại học Quốc gia Đài Loan tiếp quản vận hành. Nhóm cũng cho biết sẽ tiếp tục mở rộng cơ sở dữ liệu và hợp tác với nhiều tổ chức văn hóa hơn. Bảng thời gian này đưa Đài Hạc từ một triển lãm nghiên cứu một lần, chuyển thành hệ thống cần duy trì lâu dài về cấp phép dữ liệu, chất lượng truy xuất và dịch vụ công cộng.[^8] [^10]

Ý nghĩa của Đài Hạc do đó nằm ở một thay đổi rất cụ thể: tư liệu Đài Loan có thể được hỏi đến trước, rồi mới được nhìn thấy. Giao diện đối thoại giúp nhiều người hơn tiếp cận các tư liệu điển藏, trích dẫn theo đoạn đưa người đọc quay lại chính văn bản tư liệu. Điểm đến của câu trả lời, vẫn là những tư liệu lịch sử đó.

## Một câu hỏi như thế nào trở thành câu trả lời có thể truy xuất nguồn gốc

Quy trình sử dụng Đài Hạc có thể tách thành một vài hành động liên tục. Người dùng trước tiên nêu câu hỏi bằng ngôn ngữ hàng ngày, hệ thống xác định câu hỏi liên quan đến thời gian, nhân vật, địa danh hay sự kiện nào, sau đó từ các bộ dữ liệu có sẵn tìm ra các văn bản liên quan. Mô hình ngôn ngữ nhận được không phải là một câu hỏi trống rỗng, mà là các đoạn trích văn헌 đã qua truy xuất và tổ chức. [^1] [^2]

Tiếp theo, mô hình tổ chức các đoạn trích thành câu trả lời dễ đọc hơn. Các chú thích nguồn bên cạnh câu trả lời cho người dùng biết mỗi đoạn văn gốc từ đâu. Nếu câu hỏi liên quan đến nhiều thời điểm hoặc địa điểm, bản đồ tư duy có thể sắp xếp các mối quan hệ trong câu trả lời, nhưng nó vẫn chỉ là công cụ đọc, không thể thay thế bối cảnh của dữ liệu gốc. [^1]

Cuối cùng là bước kiểm tra. Người dùng có thể yêu cầu hệ thống xem lại từng câu của câu trả lời, xem một khẳng định có thể trong các văn헌 đã truy xuất được tìm thấy bằng chứng hay không. Bước này rất quan trọng, vì «tìm được một đoạn văn bản liên quan» và «đoạn văn bản đó đủ để chứng minh toàn bộ khẳng định» không phải là một việc. Báo PTS cũng liệt kê chức năng xác minh nguồn gốc của Đài Hạc như một đặc điểm của hệ thống. [^2] [^13]

Quy trình này cho người dùng ba nơi có thể dừng lại để kiểm tra: câu hỏi có được đặt rõ ràng không, tài liệu hệ thống tìm được có thực sự liên quan không, câu trả lời sinh ra có vượt quá phạm vi tài liệu có thể chứng minh không. Đối với nhà nghiên cứu, điều này hữu ích hơn chỉ nhận được một đoạn tóm tắt mạch lạc. Đối với người đọc phổ thông, đây cũng cung cấp một phương pháp học dần cách đọc tư liệu lịch sử. [^1] [^2]

## Mười sáu cơ sở dữ liệu, đại diện cho mười sáu bối cảnh tư liệu

「Mười sáu cơ sở dữ liệu」 không phải là mười sáu bài viết mạng có nội dung tương đồng. Trang cơ sở dữ liệu chính thức liệt kê các tư liệu bao gồm: báo chí, công báo, hồ sơ hành chính, phương chí, bản 탁 bia, tư liệu địa danh và từ điển dân俗 văn vật. Thời gian hình thành, mục đích biên soạn, thói quen dùng chữ và đối tượng mô tả của từng cơ sở dữ liệu đều khác biệt.[^6]

Ví dụ, hồ sơ hành chính lưu giữ các văn kiện trong quá trình trị lý; báo chí phản ánh những câu chuyện công cộng của một thời đại cụ thể; tư liệu văn sử địa phương thì bảo tồn ký ức cộng đồng và tên gọi địa phương. Khi người dùng tra cứu một địa danh, kết quả có thể đồng thời đưa ra tên gọi chính thức, tên gọi thông tục địa phương và các dị thể chữ của nhiều thời đại. Những khác biệt này không thể giải quyết chỉ bằng cách gộp chung văn bản, mà cần xem xét niên đại và nguồn gốc của tư liệu.[^2] [^6]

Quốc gia Hội đồng Khoa học và Công nghệ cho biết, tư liệu hợp tác Đài Hạc được đưa vào sau khi đã được cấp phép. Nhiệm vụ của hệ thống là cho phép người dùng truy vấn và trích dẫn tư liệu, chứ không phải chuyển toàn bộ nội dung điển藏 vào mô hình một cách không giới hạn. Căn chế này cũng bảo lưu trách nhiệm của đơn vị điển藏 đối với việc sử dụng tư liệu.[^2]

Do đó, việc lựa chọn cơ sở dữ liệu là một phần của trải nghiệm sử dụng. Người dùng có thể chỉ định cơ sở dữ liệu để giới hạn câu hỏi trong phạm vi một bộ tư liệu sử nhất định, hoặc để hệ thống tự động lựa chọn nguồn. Khi câu trả lời liên quan đến nhiều cơ sở dữ liệu, người đọc cần đặc biệt chú ý đến thời gian và tính chất của từng tư liệu, tránh xem tất cả văn bản như xuất phát từ một cùng người nói.[^1] [^6]

## Thói quen đọc tư liệu: từ câu trả lời quay lại văn bản gốc

Đài Hạc phù hợp để xử lý một số công việc ở giai đoạn đầu nghiên cứu. Loại thứ nhất là xây dựng bản đồ chủ đề. Khi người dùng chưa quen thuộc với một địa danh, nhân vật hay sự kiện nào, có thể trước hết đặt ra vài câu hỏi rộng, thông qua việc mở rộng câu hỏi để tổng hợp ra từ khóa, rồi quay lại tra cứu văn bản đầy đủ trong cơ sở dữ liệu.[^1] [^2]

Loại thứ hai là so sánh xuyên thời đại. Báo Liên Hợp báo cáo, nhà nghiên cứu có thể dùng hệ thống để so sánh văn헌 liên thời đại. Loại công việc này cần trước hết xác nhận ý nghĩa của cùng một từ ở các thời kỳ, rồi so sánh xem cách miêu tả có thay đổi hay không. Câu trả lời sinh thành có thể giúp 정리 sự khác biệt, nhưng không thể trực tiếp thay người đọc quyết định sự khác biệt đó đại diện cho ý nghĩa gì.[^10]

Loại thứ ba là đưa tư liệu nhân văn vào giảng dạy và sáng tác. Giáo viên có thể cho học sinh bắt đầu từ một vấn đề địa phương, yêu cầu học sinh nêu câu hỏi thứ hai, cuối cùng đối chiếu câu trả lời với văn헌 nguyên bản. Người sáng tác thì có thể dùng Đài Hạc tìm bối cảnh, địa danh hoặc tư liệu thời đại, rồi kiểm tra xem văn bản được trích dẫn có thực sự phù hợp với nhu cầu tác phẩm hay không. Hội Khoa học và Công nghệ Quốc gia liệt kê giảng dạy và sáng tác vào số các tình huống ứng dụng của Đài Hạc.[^2]

Những cách dùng này chia sẻ một nguyên tắc: trước hết coi câu trả lời như chỉ mục, không coi nó là kết luận cuối cùng. Giá trị của chỉ mục nằm ở chỗ dẫn dắt người đọc tìm thấy tư liệu, còn trách nhiệm kết luận vẫn nằm ở việc người đọc phán đọc tư liệu. Đó cũng là lý do Đài Hạc để trích dẫn ngay bên cạnh câu trả lời.[^1] [^2]

## Benchmark địa phương đo lường bằng chứng, không phải khéo ăn nói

Khi phỏng vấn Giáo sư Tài Sùng Hán, Khoa Khoa học Máy tính, Đại học Trung ương, tạp chí "Thành phố tương lai" đã đưa Đài Hạc vào cuộc thảo luận về "Benchmark địa phương". Ông chỉ ra rằng, hồ sơ triều Minh-Thanh, 《Công báo Hội nghị tỉnh Đài Loan》 và 《Nhật ký thành Zeelandia》 có thể dùng để kiểm tra xem mô hình có tìm được bằng chứng chính xác hay không, thay vì chỉ xem câu trả lời có mượt mà hay không.[^12]

Hướng này bổ sung phần mà đánh giá mô hình ngôn ngữ chung thường bỏ qua. Mô hình có thể quen thuộc các địa danh phổ biến của Đài Loan, nhưng không xử lý được dị thể chữ trong cổ tịch; cũng có thể biết đại khái niên đại của một sự kiện, nhưng lại trộn lẫn chế độ của các thời đại khác nhau. Đánh giá kiến thức nhân văn cần đặt đề bài, đáp án chuẩn và văn헌 liên quan cùng nhau, mới nhìn ra lỗi xảy ra ở giai đoạn truy xuất, hiểu và sinh thành.[^2] [^12]

Báo PTS đưa tin, Phụ Lập Thành giải thích hệ thống sẽ phân tách nguồn sau khi sinh thành, xác nhận văn헌 tìm được có đủ hỗ trợ kết quả hay không. Loại kiểm tra thứ hai này khiến đánh giá không chỉ xem đúng hay sai, mà còn có thể truy vấn câu trả lời trích dẫn tài liệu nào, và trích dẫn đó có thực sự tương ứng với chủ trương hay không.[^13]

Đối với Đài Hạc, Benchmark không phải là bảng xếp hạng gắn bên ngoài hệ thống. Nó đồng thời ảnh hưởng đến cách tổ chức dữ liệu, thiết kế câu hỏi, cũng như cách kiểm chứng câu trả lời. Khi đề bài đến từ tư liệu sử Đài Loan, đánh giá cũng buộc đội ngũ phải đối mặt với các vấn đề thực tế như tên gọi địa phương, ngôn ngữ lịch sử và bối cảnh liên thời đại.[^2] [^12]

Đài Hạc xử lý các tư liệu nhân văn đa ngôn ngữ, đa thời đại. Sử liệu có thể sử dụng văn ngôn, tiếng Nhật hoặc ngôn ngữ hành chính các thời kỳ khác nhau, trong khi người dùng có thể dùng tiếng Trung hiện đại hoặc tiếng Anh để đặt câu hỏi. Hệ thống cần trước hết xác định ý nghĩa của từ ngữ trong tư liệu, sau đó xử lý truy xuất và trả lời xuyên ngôn ngữ. Điều này khác với việc dịch từng câu hiện đại sang một ngôn ngữ khác.[^4]

Diệp Tố Linh trong báo cáo của PTS nói rằng, ngôn ngữ không chỉ truyền tải thông tin, mà còn gánh vác giá trị và văn hóa. Câu nói này có thể đặt trở lại vào sự hiểu biết thực tế của Đài Hạc: cách viết khác nhau của một cùng địa danh, có thể gợi示 sự thay đổi của chế độ hành chính hoặc cách dùng trong xã hội; việc dịch một từ, cũng có thể mang đi vị trí lịch sử trong bản gốc.[^13]

《Taipei Times》 báo導, nhóm đã đưa việc truy xuất sử liệu tiếng Trung bằng câu hỏi tiếng Anh, cũng như dịch câu trả lời sang tiếng Anh, vào danh sách những thách thức vẫn cần giải quyết. Nhóm cũng đã thảo luận khả năng tùy chỉnh đầu ra giọng nói và giọng nói tiếng Đài Loan. Nếu muốn triển khai các chức năng này, bên cạnh mô hình giọng nói, còn phải duy trì sự đối chiếu giữa từ ngữ gốc, từ dịch và nguồn gốc.[^4]

Vì vậy, định hướng đa ngôn ngữ của Đài Hạc không chỉ là tăng thêm ngôn ngữ giao diện. Nó còn phải cho người dùng thấy một câu trả lời sử dụng tư liệu ngôn ngữ nào, và cho người dùng cơ hội quay lại bản gốc. Đối với nghiên cứu lịch sử, bản gốc không phải là trang trí của câu trả lời, mà là một phần của việc giải đọc.[^1] [^4]

## Người đọc phổ thông có thể sử dụng Đài Hạc như thế nào

Người dùng có thể bắt đầu từ những câu hỏi cụ thể, phạm vi không quá lớn. Ví dụ, trước hỏi tên của một địa danh trong một thời kỳ nhất định, rồi truy vấn thêm nó xuất hiện trong những tư liệu nào, cuối cùng yêu cầu kiểm chứng các câu liên quan. Cách làm này so với việc ngay từ đầu yêu cầu hệ thống khái quát lịch sử hàng trăm năm, dễ dàng hơn để thấy được nguồn gốc và phạm vi của câu trả lời.[^1] [^13]

Sau khi đọc câu trả lời, có thể trước hết xem ba điều. Thứ nhất, tư liệu được trích dẫn có phải cùng thời kỳ với câu hỏi hay không. Thứ hai, nguồn là văn헌 gốc, tài liệu đã biên soạn, hay là tìm kiếm web bổ sung do hệ thống cung cấp. Thứ ba, kết luận trong câu trả lời có đi xa hơn so với văn bản được trích dẫn hay không. Ba lần kiểm tra này giúp người đọc phân biệt tư liệu, việc biên soạn và suy luận.[^1] [^2]

Nếu câu trả lời xuất hiện thời kỳ, nhân vật hoặc địa danh lạ, có thể chuyển nó thành câu hỏi tiếp theo, rồi xem xét nguồn gốc ban đầu. Sơ đồ tư duy và gợi ý của trợ lý thích hợp để tìm hướng đi tiếp theo, trích dẫn phân đoạn thì thích hợp để xác nhận đoạn hiện tại có đứng vững hay không. Hai công cụ này phân công vai trò khác nhau.[^1]

Trợ lý LINE làm giảm rào cản tiếp cận. PTS báo導指出, Đài Hạc ngoài phiên bản web còn cung cấp Trợ lý LINE, cho phép người dùng trên điện thoại di động nêu câu hỏi về văn sử địa phương. Điều này làm cho hệ thống gần hơn với việc hỏi han hàng ngày, nhưng cũng làm cho việc ghi chú nguồn gốc và thao tác kiểm chứng trở nên quan trọng hơn, vì màn hình điện thoại dễ khiến người ta chỉ đọc được bản tóm tắt.[^13]

## Từ dự án nghiên cứu đến dịch vụ công cộng, vẫn còn một đoạn công tác duy trì

Để Đài Hạc cung cấp dịch vụ lâu dài, đội ngũ cần xử lý liên tục việc cấp phép dữ liệu, cập nhật dữ liệu, chất lượng truy xuất và phiên bản mô hình. Thêm một cơ sở dữ liệu không chỉ là tăng số lượng tập tin, còn phải xác nhận định dạng, chỉ mục, nhãn thời gian và vị trí trích dẫn. Nếu nội dung dữ liệu được cập nhật phiên bản, việc trình bày nguồn gốc của các câu trả lời hiện có cũng cần kiểm tra lại. [^2] [^6]

Đại học Quốc gia Đài Loan dự định hợp tác với Bảo tàng Lịch sử Quốc gia Đài Loan, đưa công nghệ sinh thành kiến thức vào Kho Văn hóa Quốc gia. Theo báo cáo của Trung ương xã, hướng phát triển là làm cho các tài liệu văn hóa mở hiện có dễ dàng hơn để được đặt câu hỏi và hiểu rõ. Để duy trì độ tin cậy, công việc này vẫn phải liên kết mỗi nội dung được sinh thành trở lại nguồn tài liệu, và phân biệt rõ ràng giữa tư liệu gốc và nội dung do hệ thống tổng hợp. [^8] [^10]

Đội ngũ dự định năm 2028 nhường Bảo tàng Trăm năm Đại học Quốc gia Đài Loan tiếp quản vận hành. Lúc đó hệ thống có thể vận hành bền vững hay không, tùy thuộc vào việc hợp tác dữ liệu có kéo dài không, cơ chế kiểm chứng có được duy trì không, và người dùng phổ thông có hiểu được nguồn gốc hay không. Những công việc này không dễ dàng được nhìn thấy như trình diễn mô hình, nhưng quyết định Đài Hạc có thể từ thành quả nghiên cứu biến thành cổng công cộng ổn định hay không. [^8] [^11]

Từ góc độ này, vấn đề dài hạn của Đài Hạc không phải là có thể trả lời thêm nhiều câu hỏi hơn, mà là mỗi lần trả lời có thể giữ lại con đường quay về tư liệu lịch sử hay không. Dữ liệu sẽ tăng, mô hình sẽ cập nhật, giao diện cũng sẽ thay đổi. Nếu nguồn gốc vẫn còn nhìn thấy được, người đọc vẫn còn cơ hội kiểm tra hệ thống làm sao suy ra câu trả lời đó. [^1] [^2]

## Đọc thêm

- [Phát triển trí tuệ nhân tạo Đài Loan và chiến lược tương lai](/vi/technology/artificial-intelligence-development-strategy) — Hiểu hướng phát triển AI của Đài Loan từ chính sách quốc gia và cấu trúc sản nghiệp.

- [Kho lưu trữ Văn hóa Quốc gia](/vi/technology/national-cultural-memory-bank) — Một trong những dữ liệu hợp tác của Đài Hạc, cũng là cổng vào quan trọng của lưu trữ số Đài Loan.

- [AI tạo sinh và chiến tranh thông tin của Đài Loan](/vi/society/generative-ai-and-taiwan-information-warfare) — Thảo luận thêm về độ tin cậy thông tin và rủi ro xã hội của AI tạo sinh.

- [Hệ thống chính thức Đài Hạc](https://taihu.ntu.edu.tw/) — Truy cập Đài Hạc, xem giới thiệu hệ thống và bộ dữ liệu hợp tác.

## Tài liệu tham khảo

[^1]: [Đài Hạc chính thức: Giới thiệu hệ thống](https://taihu.ntu.edu.tw/intro/oursystem) — Giải thích về việc đặt tên Đài Hạc, giao diện đối thoại, lựa chọn cơ sở dữ liệu, trích dẫn nguồn, kiểm tra sự thật, bản đồ tư duy và chức năng câu hỏi mở rộng.

[^2]: [Ủy ban Khoa học và Công nghệ Quốc gia: Hỏi ra hương vị Đài Loan: Hệ thống Đài Hạc vinh dự nhận Giải thưởng Công nghệ Tương lai 2025](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Giới thiệu nguồn gốc dự án, tài liệu lịch sử hợp tác, công nghệ RAG, phương pháp đánh giá, nghiên cứu người dùng và ứng dụng giáo dục và sáng tạo.

[^3]: [Viện Nghiên cứu Sử học Đài Loan, Đại học Sư phạm Quốc gia Đài Loan: Đài Hạc tại Hội chợ Công nghệ Đổi mới Đài Loan 2025 nhận Giải thưởng Công nghệ Tương lai](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Thông báo giải thưởng do đơn vị hợp tác nghiên cứu phát布, ghi tên đầy đủ dự án, trường hợp tác và lịch trình công bố.

[^4]: [Taipei Times: Đại học Quốc gia Đài Loan (NTU) tung ra nền tảng AI tập trung vào Đài Loan](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Báo cáo của truyền thông chính thống tiếng Anh về việc phát布, cơ sở dữ liệu hợp tác, trích dẫn từng câu, thách thức đa ngôn ngữ và kế hoạch tiếp theo.

[^5]: [Đài Hạc chính thức: Tìm hiểu Đài Hạc](https://taihu.ntu.edu.tw/intro/) — Giải thích rằng tài liệu nhân văn Đài Loan phân tán ở các đơn vị khác nhau, và mục tiêu dự án là tích hợp dữ liệu nguồn gốc thông qua hệ thống đối thoại.

[^6]: [Đài Hạc chính thức: Bộ dữ liệu hợp tác](https://taihu.ntu.edu.tw/intro/data) — Liệt kê các bộ dữ liệu hợp tác, cơ quan lưu trữ, nguồn dữ liệu và thông tin hợp tác cấp phép.

[^7]: [Đài Hạc chính thức: Câu hỏi thường gặp](https://taihu.ntu.edu.tw/intro/faqs) — Giải thích sự khác biệt giữa Đài Hạc và TAIDE, đơn vị thực hiện, cơ chế RAG và thiết kế hiện tại không tự huấn luyện mô hình ngôn ngữ lớn cơ sở.

[^8]: [Trung ương xã: Đại học Quốc gia Đài Loan phát布 hệ thống "Đài Hạc", AI tạo sinh làm cho tài liệu lịch sử sống động](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Báo cáo về buổi phát布 tháng 12 năm 2026, chủ tịch dự án, RAG, kiểm tra xuất xứ, trợ thủ LINE, hợp tác Kho văn hóa quốc gia và kế hoạch vận hành năm 2028.

[^9]: [Tự do時報: Đại học Quốc gia Đài Loan phát布 hệ thống "Đài Hạc", AI tạo sinh làm cho tài liệu lịch sử sống động](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Chuyển tải báo cáo của Trung ương xã, ghi chép chéo nguồn gốc dự án Đài Hạc, nhóm đa trường, tài liệu lịch sử hợp tác, Benchmark và cách sử dụng công cộng.

[^10]: [Hợp báo: Chỉ cần trò chuyện là có thể khám phá lịch sử Đài Loan, nhóm đa trường Đại học Quốc gia Đài Loan nghiên cứu phát triển hệ thống "Đài Hạc"](https://udn.com/news/story/6928/9929462) — Báo cáo về phát triển 3 năm, 16 cơ sở dữ liệu được cấp phép, ứng dụng giáo dục và nghiên cứu, so sánh tài liệu xuyên thời đại và kế hoạch hợp tác Kho văn hóa quốc gia.

[^11]: [Đài phát thanh Trung ương: Nhóm đa trường Đại học Quốc gia Đài Loan phát triển hệ thống "Đài Hạc", tra cứu tài liệu lịch sử Đài Loan chuyên nghiệp hơn](https://www.rti.org.tw/news?uid=3&pid=1056449) — Phỏng vấn chủ tịch và đồng chủ tịch dự án, bổ sung bối cảnh bản địa, hợp tác dữ liệu, RAG, kiểm tra xuất xứ và trợ thủ LINE.

[^12]: [Thành phố tương lai @ Thiên hạ: Từ người dùng đến người制定 quy tắc, Đài Loan cần thước đo AI riêng](https://futurecity.cw.com.tw/article/3913) — Phỏng vấn chuyên sâu giáo sư Thái Tông Hàn khoa Khoa học máy tính Đại học Trung ương, giải thích quan điểm TAIHU thiết lập Benchmark tại địa dựa trên tài liệu nhân văn lịch sử Đài Loan.

[^13]: [Mạng tin tức Công cộng (PTS): Đại học Quốc gia Đài Loan xây dựng hệ thống khai thác tri thức "Đài Hạc", có thể hiểu nhân văn Đài Loan từ câu hỏi hàng ngày](https://news.pts.org.tw/article/839265) — Báo cáo 16 cơ sở dữ liệu nguồn gốc được cấp phép, ví dụ câu hỏi về chợ đêm, RAG, ghi chú nguồn, kiểm tra xuất xứ, bản đồ tư duy và trợ thủ LINE.
