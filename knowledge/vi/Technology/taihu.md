---
title: 'TAIwan HUmanities (臺鵠): Tìm kiếm sử liệu trước, trả lời vấn đề nhân văn của Đài Loan sau'
description: 'Ngày 9 tháng 12 năm 2026, đội ngũ liên trường thuộc Đại học Quốc lập Đài Loan đã công bố hệ thống TAIwan HUmanities (臺鵠), do Giáo sư Diệp Tố Linh (Yeh Su-ling) chủ trì, quy tụ các nhà nghiên cứu từ Đại học Quốc lập Đài Loan, Đại học Trung ương và Đại học Sư phạm Quốc lập Đài Loan sau khoảng ba năm phát triển. Hệ thống kết nối 16 cơ sở dữ liệu nhân văn đã được cấp phép, sử dụng công nghệ Tạo sinh tăng cường truy xuất (RAG) để tìm kiếm văn kiện gốc trước, sau đó mới tổ chức thành câu trả lời có kèm nguồn dẫn và kiểm chứng từng câu nhằm đảm bảo mọi đáp án đều có thể truy nguyên về sử liệu. Nhóm nghiên cứu cũng lên kế hoạch hợp tác với Bảo tàng Lịch sử Quốc gia Đài Loan để đưa công nghệ tạo sinh tri thức vào Kho lưu trữ Ký ức Văn hóa Quốc gia, dự kiến sẽ bàn giao cho Nhà lưu niệm 100 năm Đại học Quốc lập Đài Loan vận hành vào năm 2028.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Trí tuệ nhân tạo',
    'Nhân văn số',
    'Nghiên cứu lịch sử',
    'Tạo sinh tăng cường truy xuất (RAG)',
    'Nhân văn Đài Loan',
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
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:75c84e95bb4ba2b1'
sourceBodyHash: 'sha256:080d3b2b10ae6772'
translatedAt: '2026-12-18T22:17:03+08:00'
---

> **Tóm tắt trong 30 giây:** TAIwan HUmanities (臺鵠) là hệ thống thăm dò tri thức nhân văn Đài Loan do đội ngũ liên trường thuộc Đại học Quốc lập Đài Loan phát triển. Hệ thống kết nối các sử liệu vốn phân tán tại các cơ quan lưu trữ vào một giao diện đối thoại, cho phép người dùng đặt câu hỏi bằng ngôn ngữ tự nhiên, sau đó sử dụng công nghệ Tạo sinh tăng cường truy xuất (RAG) để tổng hợp câu trả lời. Mỗi đoạn phản hồi đều được đánh dấu nguồn dẫn và có thể kiểm chứng xem nội dung văn bản có được hỗ trợ bởi tài liệu gốc hay không. [^1] [^2]

## Một câu hỏi, bước vào mười sáu cơ sở dữ liệu

Ngày 9 tháng 12 năm 2026, Đại học Quốc lập Đài Loan đã chính thức công bố hệ thống TAIwan HUmanities (臺鵠). Dự án do Giáo sư Diệp Tố Linh (Yeh Su-ling), Trưởng khoa Tâm lý học kiêm Viện trưởng Học viện Khoa học tại Đại học Quốc lập Đài Loan chủ trì, quy tụ các nhà nghiên cứu thuộc lĩnh vực nhân văn, trí tuệ nhân tạo và tâm lý học từ Đại học Quốc lập Đài Loan, Đại học Trung ương và Đại học Sư phạm Quốc lập Đài Loan. [^8] [^10]

Tên tiếng Anh của "臺鵠" là TAIwan HUmanities Conversational AI Knowledge Discovery System. Tên tiếng Trung mượn chữ "Cốc" (鵠) trong "Hồng Cốc", tương ứng với câu nói "Yến tước an tri hồng cốc chi chí" (Chim sẻ sao hiểu được chí lớn của chim hồng hộc) mà nhóm nghiên cứu trích dẫn, đồng thời thể hiện rõ công việc của hệ thống: bắt đầu từ những câu hỏi thường nhật để truy tìm những tri thức nhân văn xa xôi của Đài Loan. [^1] [^4]

Các công cụ tìm kiếm thông thường sẽ đưa người dùng đến từng trang kết quả. TAIwan HUmanities muốn giải quyết một khó khăn khác: dữ liệu lịch sử của Đài Loan bị phân tán tại nhiều cơ quan khác nhau, với định dạng dữ liệu, giao diện truy xuất và ngưỡng sử dụng không đồng nhất. Người dùng có thể hỏi về địa danh, nhân vật hoặc sự kiện trên cùng một giao diện đối thoại, sau đó quay lại tài liệu gốc để xem xét bối cảnh. [^1] [^5]

> 📝 **Ghi chú của biên tập viên:** Điểm thú vị nhất của TAIwan HUmanities là nó kéo AI vốn có khả năng "trả lời giống con người" trở lại thói quen nghiên cứu nhân văn: "bằng chứng nằm ở đâu".

Các dữ liệu hợp tác được công bố hiện nay bao gồm _Công báo Hội đồng Tỉnh Đài Loan_, _Hồ sơ Hành chính Minh-Thanh tại Đài Loan_, _Nhật báo Hán văn Đài Loan Nhật Nhật Tân_, _Nhật ký Formosa (Văn hiến Hà Lan)_, _Kho lưu trữ Ký ức Văn hóa Quốc gia_ và _Mạng lưới Thông tin Địa danh_, cùng nhiều nguồn khác. Trang dữ liệu chính thức cũng liệt kê các tài liệu như Phương chí Đài Loan, Hồ sơ Đạm Tân, Bách khoa toàn thư Hồ sơ Phủ Toàn quyền Đài Loan, Bản dập bia cổ Đài Loan và Từ điển Văn vật Dân gian Đài Loan. [^6]

Theo báo cáo của _Taipei Times_, nhóm nghiên cứu cho biết hệ thống tích hợp 16 cơ sở dữ liệu đã được cấp phép, trong đó một số sử liệu rất khó tìm thấy thông qua các công cụ tìm kiếm internet thông thường. Dữ liệu trải dài từ thời kỳ Hà Lan chiếm đóng, thời kỳ Trịnh Thành Công, thời kỳ nhà Thanh, thời kỳ Nhật thuộc cho đến xã hội hậu chiến. [^4]

## "Truy xuất trước, trả lời sau" là cốt lõi của hệ thống

TAIwan HUmanities áp dụng công nghệ Tạo sinh tăng cường truy xuất (Retrieval-Augmented Generation - RAG). Sau khi người dùng gửi câu hỏi, hệ thống sẽ tìm kiếm các văn bản liên quan từ các dữ liệu nhân văn được chỉ định trước, sau đó chuyển kết quả truy xuất cho mô hình ngôn ngữ để tổ chức thành câu trả lời. Quy trình này khác với việc chỉ dựa vào trí nhớ của mô hình để tạo ra đáp án. [^1] [^2]

Câu trả lời sẽ được đánh dấu nguồn dẫn bên cạnh mỗi đoạn văn. Người dùng có thể xem trước tài liệu gốc, đọc toàn văn hoặc yêu cầu hệ thống kiểm chứng sâu hơn. Chức năng kiểm chứng sẽ chỉ rõ từng câu xem nội dung đó có được tài liệu hỗ trợ hay không, đồng thời hiển thị nguồn dẫn và quá trình suy luận tương ứng. [^1]

Người dùng có thể chỉ định bộ dữ liệu muốn tra cứu; nếu không chỉ định, hệ thống sẽ tự động chọn các nguồn liên quan từ 17 bộ dữ liệu. Các báo cáo truyền thông ghi là 16 cơ sở dữ liệu được cấp phép, trong khi trang giới thiệu hệ thống ghi là 17 bộ — hai con số này xuất phát từ các trang khác nhau. Giải thích chính thức cho biết hệ thống cũng có thể tích hợp tìm kiếm internet, nhưng phạm vi tìm kiếm bị giới hạn trong các trang web học thuật, chính phủ, tin tức và lịch sử Đài Loan đã qua sàng lọc. [^1]

Sau khi hoàn tất câu trả lời, TAIwan HUmanities có thể tổng hợp nội dung thành sơ đồ tư duy (mind map), giúp người dùng thấy được mối quan hệ giữa nhân vật, sự kiện và địa điểm. Hệ thống cũng sẽ đưa ra các câu hỏi mở rộng, biến một lần truy vấn thành cửa ngõ cho những nghiên cứu tiếp theo. [^1] [^2]

Người dùng vẫn cần phải quay lại đọc sử liệu. TAIwan HUmanities giúp rút ngắn thời gian tìm kiếm dữ liệu ở vòng đầu tiên, cho phép người dùng hình thành khung chủ đề trước khi quay lại văn kiện gốc để đọc chi tiết. Ấn phẩm của Hội đồng Khoa học và Công nghệ Quốc gia (NSTC) cũng định vị hệ thống này như một công cụ hỗ trợ giai đoạn tiền nghiên cứu: nhà nghiên cứu có thể nắm bắt bối cảnh trước, sau đó mới tiến hành đọc kỹ tại từng cơ sở dữ liệu. [^2]

## Ba năm phát triển, biến tra cứu chuyên nghiệp thành câu hỏi thường nhật

Theo báo _United Daily News_, TAIwan HUmanities đã trải qua khoảng 3 năm phát triển. Nhóm nghiên cứu đã thực hiện từ việc sắp xếp cơ sở dữ liệu nhân văn, thiết kế truy xuất, kết nối mô hình ngôn ngữ cho đến nghiên cứu trải nghiệm người dùng, từng bước chuyển đổi quy trình tìm kiếm dữ liệu vốn quen thuộc với các nhà nghiên cứu thành một giao diện đối thoại mà người bình thường cũng có thể sử dụng. [^10]

Các câu hỏi được trình diễn tại buổi ra mắt rất gần gũi với đời sống: Tên địa danh quê hương từ đâu mà có? Người Đài Loan bắt đầu đón Giáng sinh từ khi nào? Những loại câu hỏi này không yêu cầu người dùng phải biết tên cơ sở dữ liệu hay phải đoán trước phân loại hồ sơ. Hệ thống sẽ hiểu câu hỏi trước, sau đó mới tìm kiếm sử liệu liên quan từ các dữ liệu đã được cấp phép. [^10]

Sự chuyển đổi này thay đổi "cửa ngõ" tiếp cận nhưng không làm thay đổi vị thế của sử liệu. Theo _Central News Agency (CNA)_, TAIwan HUmanities sẽ lấy dữ liệu gốc truy xuất được làm căn cứ trả lời, đồng thời đánh dấu nguồn dẫn và cơ chế kiểm chứng từng câu, giúp người dùng phân biệt được đâu là "cách diễn đạt do hệ thống tổng hợp" và đâu là "nội dung thực tế được viết trong văn kiện". [^8]

Các báo cáo từ Đài phát thanh Trung ương (RTI) và _United Daily News_ đều dùng cụm từ "có thể hỏi, cũng có thể tra" để mô tả hệ thống này: vế đầu làm giảm ngưỡng truy xuất, vế sau giữ lại lộ trình truy nguyên cần thiết cho nghiên cứu nhân văn. [^10] [^11]

## Tại sao phải xây dựng một AI dành riêng cho nhân văn Đài Loan?

Trong một cuộc phỏng vấn với Đài phát thanh Trung ương, Giáo sư Diệp Tố Linh chỉ ra rằng các AI phổ thông thường đưa ra những câu trả lời mang tính khái quát, nhưng để hiểu về lịch sử và văn hóa Đài Loan, cần phải có bối cảnh địa phương. Bà cho rằng ngôn ngữ không chỉ truyền tải thông tin mà còn mang theo nhiều giá trị và văn hóa sâu sắc. [^11]

Nhận định này cũng giải thích tại sao TAIwan HUmanities không coi "càng nhiều dữ liệu càng tốt" là mục tiêu duy nhất. Các sử liệu khác nhau về niên đại, thể chế chính trị, ngôn ngữ và mục đích biên soạn. Cùng một địa danh có thể có cách viết khác nhau ở các thời kỳ khác nhau, cùng một từ ngữ cũng có thể thay đổi ý nghĩa tùy theo bối cảnh văn bản. Việc đưa tất cả các tài liệu này vào cùng một khung tìm kiếm vẫn đòi hỏi sự phối hợp giữa các nhà nghiên cứu nhân văn và kỹ sư AI để xử lý các điểm mơ hồ về nghĩa. [^2] [^11]

Cả _CNA_ và _Liberty Times_ đều mô tả TAIwan HUmanities là thành quả nghiên cứu và phát triển từ dự án của NSTC. Sự hợp tác liên trường có sự tham gia của Đại học Quốc lập Đài Loan, Đại học Trung ương và Đại học Sư phạm Quốc lập Đài Loan, với các thành viên thuộc nhiều lĩnh vực: tâm lý học, điện tử thông tin, nhân văn lịch sử và nhân văn số. [^8] [^9]

Các bộ dữ liệu chính thức của TAIwan HUmanities liên kết với các đơn vị như Bảo tàng Lịch sử Quốc gia Đài Loan, Viện Lưu trữ Quốc gia (Nhà lưu trữ văn kiện Đài Loan), Trung tâm Nghiên cứu Nhân văn số Đại học Quốc lập Đài Loan, Cục Quản lý Di sản Văn hóa Thành phố Đài Nam, Cục Địa chính thuộc Bộ Nội vụ và Thư viện Đại học Quốc lập Đài Loan. Mỗi cơ quan này nắm giữ các loại hồ sơ, báo chí, địa danh hoặc ký ức văn hóa khác nhau; nhờ đó hệ thống mới có khả năng xử lý các vấn đề liên quan đến nhiều kho lưu trữ trong cùng một cuộc đối thoại. [^6]

## Giá trị của dữ liệu nhân văn chỉ thực sự bắt đầu sau khi được trích dẫn

TAIwan HUmanities đã giành giải Thưởng Công nghệ Tương lai tại Triển lãm Công nghệ Đổi mới Đài Loan năm 2025 và lần đầu tiên được trưng bày công khai vào tháng 10 cùng năm. Ấn phẩm của NSTC chỉ ra rằng, việc đánh giá không chỉ dựa trên sự đổi mới công nghệ mà còn dựa trên tiềm năng ứng dụng và tầm ảnh hưởng văn hóa của thành quả. [^2] [^3]

Các câu hỏi trình diễn tại triển lãm cũng thuộc về phạm vi sử dụng văn hóa thường nhật. Người dùng có thể hỏi về nguồn gốc địa danh, đời sống thời kỳ Nhật thuộc, hoặc tìm kiếm bối cảnh lịch sử cho tiểu thuyết, hay tìm tư liệu mang hình ảnh Đài Loan cho các bài hát. Nếu câu trả lời kèm theo văn bản gốc, những người sáng tạo khi tìm thấy cảm hứng cũng có thể quay lại kiểm tra bối cảnh của tài liệu đó. [^2]

Trong giáo dục, quy trình này cũng đóng vai trò quan trọng. Giáo viên có thể để học sinh dùng TAIwan HUmanities tra cứu sự thay đổi địa danh trước, sau đó mới quay lại đọc toàn văn tài liệu gốc. Học sinh sẽ đồng thời thực hành việc đặt câu hỏi, đọc sử liệu và phán đoán xem một nội dung được tạo ra có bằng chứng xác thực hay không. [^2]

> 📝 **Rào cản thực sự:** AI có thể sắp xếp sử liệu thành những câu văn dễ tiếp cận, nhưng nó không thể thay thế người dùng trong việc diễn giải sử liệu. Việc trích dẫn giúp câu trả lời có thể được truy vấn sâu hơn, chứ không phải để lược bỏ chính quá trình truy vấn đó.

## Nó giảm thiểu rủi ro "ảo giác" nhưng không xóa bỏ trách nhiệm nghiên cứu

Cơ chế kiểm chứng của TAIwan HUmanities là phản hồi trực tiếp đối với vấn đề "ảo giác" (hallucination) của AI tạo sinh. Nhóm nghiên cứu giải thích trong ấn phẩm của NSTC rằng hệ thống sẽ đánh dấu nguồn văn kiện và các đoạn trích cần thiết, đồng thời sử dụng các tiêu chuẩn đánh giá để so sánh câu trả lời, đáp án chuẩn và văn kiện liên quan nhằm kiểm tra tính phù hợp của việc trích dẫn. [^2]

Thiết kế này giúp các lỗi sai dễ bị phát hiện hơn, nhưng "có trích dẫn" không mặc nhiên đồng nghĩa với "giải thích chính xác". Cùng một từ ngữ có thể chỉ những sự vật khác nhau ở các thời kỳ khác nhau, và cách dùng từ trong văn bản lịch sử cũng có thể khác với ngày nay. Do đó, nhóm nghiên cứu cần liên tục xử lý việc phán đoán ngữ nghĩa, sự mơ hồ của từ vựng và sự biến đổi ngôn ngữ lịch sử. [^2]

Một ví dụ trình diễn trên đài _PTS_ là câu hỏi "Chợ đêm Đài Loan đã hình thành như thế nào?". Sau khi hệ thống tạo ra câu trả lời, người dùng có thể kích hoạt chức năng "kiểm chứng nguồn dẫn" để xem liệu văn kiện tìm được có đủ sức hỗ trợ cho câu trả lời đó hay không. Quy trình này tách biệt việc "tìm thấy tài liệu" và "phán đoán liệu tài liệu có thể hỗ trợ luận điểm hay không" thành hai bước riêng biệt. [^13]

Trong cuộc phỏng vấn chuyên sâu với Giáo sư Thái Tông Hàn (Tsai Tsung-han) từ Khoa Khoa học Máy tính, Đại học Trung ương trên tạp chí _Future City_, TAIwan HUmanities đã được đưa vào thảo luận về khái niệm "Local Benchmark" (Tiêu chuẩn đánh giá địa phương). Ông chỉ ra rằng các hồ sơ Minh-Thanh, Công báo Hội đồng Tỉnh và Nhật ký Formosa có thể dùng để kiểm tra xem mô hình có tìm đúng bằng chứng hay không, thay vì chỉ nhìn vào việc câu trả lời có trôi chảy hay không. Đây là một góc nhìn khác của nhóm nghiên cứu khi biến việc đánh giá tri thức nhân văn thành một chức năng hệ thống. [^12]

Hiện tại, TAIwan HUmanities cũng không phải là huấn luyện một mô hình ngôn ngữ lớn mới từ con số không. Theo phần giải đáp thắc mắc thường gặp (FAQ) chính thức, hệ thống chủ yếu thông qua RAG, kỹ thuật gợi ý (prompt engineering), truy xuất dữ liệu và thiết kế hệ thống để tăng cường khả năng ứng dụng của các mô hình sẵn có trong lĩnh vực nhân văn Đài Loan. [^7]

Ấn phẩm của NSTC cũng giải thích thêm rằng, các dữ liệu hợp tác được đưa vào sau khi đã có sự cấp phép, phương thức sử dụng chủ yếu là truy vấn và trích dẫn nội dung, không dùng để huấn luyện lại mô hình. Sự sắp xếp này tách biệt hai vấn đề: cách mô hình tạo ra câu văn, và việc liệu dữ liệu lưu trữ có thể được sử dụng một cách hợp pháp và có thể truy nguyên hay không. [^2]

Xử lý đa ngôn ngữ là một thách thức khác chưa được giải quyết triệt để. _Taipei Times_ đưa tin rằng việc đặt câu hỏi bằng tiếng Anh để truy xuất sử liệu tiếng Trung, cũng như dịch câu trả lời sang tiếng Anh, đều có thể liên quan đến độ chính xác của thuật ngữ và bối cảnh lịch sử. Đây cũng là lý do tại sao dữ liệu nhân văn không thể chỉ xử lý bằng cách chuyển đổi ngôn ngữ đơn thuần. [^4]

Hiện nay, TAIwan HUmanities cũng đang mở rộng phạm vi sử dụng sang điện thoại di động và các dịch vụ văn hóa công cộng. _CNA_, _Liberty Times_ và RTI đều đưa tin rằng ngoài phiên bản web, hệ thống còn cung cấp trợ lý LINE (LINE Little Helper), cho phép người dùng tra cứu lịch sử địa phương ngay trên điện thoại. Đại học Quốc lập Đài Loan cũng đang lên kế hoạch hợp tác với Bảo tàng Lịch sử Quốc gia Đài Loan để tích hợp công nghệ tạo sinh tri thức vào trang web Kho lưu trữ Ký ức Văn hóa Quốc gia. [^8] [^9] [^11]

Nhóm nghiên cứu chia sẻ với _Taipei Times_ rằng trong tương lai, hệ thống có thể bổ sung đầu ra âm thanh bằng tiếng Đài Loan (Hokkien), còn khả năng đa ngôn ngữ sẽ được xem xét phát triển tùy theo nhu cầu. Việc truy vấn và dịch thuật đa ngôn ngữ vẫn cần phải xử lý các thuật ngữ lịch sử và bối cảnh văn hóa. [^4]

Đại học Quốc lập Đài Loan hiện lên kế hoạch bàn giao vận hành cho Nhà lưu niệm 100 năm của trường vào dịp kỷ niệm thành lập đại học năm 2028. Nhóm nghiên cứu cũng cho biết sẽ tiếp tục mở rộng cơ sở dữ liệu và hợp tác với nhiều cơ quan văn hóa hơn. Lộ trình này đưa TAIwan HUmanities từ một dự án trưng bày nghiên cứu trở thành một hệ thống cần được duy trì lâu dài về cấp phép dữ liệu, chất lượng truy xuất và dịch vụ công cộng. [^8] [^10]

Ý nghĩa của TAIwan HUmanities vì thế nằm ở một sự thay đổi rất cụ thể: sử liệu Đài Loan có thể được "hỏi đến" trước, rồi mới được "nhìn thấy". Giao diện đối thoại giúp nhiều người tiếp cận kho lưu trữ hơn, trong khi việc trích dẫn từng đoạn lại đẩy người đọc quay trở về với chính văn kiện. Điểm kết thúc của một câu trả lời, vẫn luôn là chính sử liệu đó.

## Một câu hỏi biến thành câu trả lời có thể truy nguyên như thế nào?

Quy trình sử dụng TAIwan HUmanities có thể chia thành các bước liên tiếp. Đầu tiên, người dùng đặt câu hỏi bằng ngôn ngữ thường nhật; hệ thống sẽ xác định thời gian, nhân vật, địa danh hoặc sự kiện liên quan, sau đó tìm kiếm các văn bản tương ứng từ bộ dữ liệu khả dụng. Những gì mô hình ngôn ngữ nhận được không phải là một câu hỏi trống rỗng, mà là các đoạn văn kiện đã qua truy xuất và sắp xếp. [^1] [^2]

Tiếp theo, mô hình tổ chức các đoạn trích đó thành một câu trả lời dễ đọc hơn. Các nguồn dẫn bên cạnh câu trả lời giúp người dùng biết mỗi đoạn văn đến từ đâu. Nếu câu hỏi liên quan đến nhiều thời điểm hoặc địa điểm, sơ đồ tư duy có thể tổng hợp các mối quan hệ trong câu trả lời, nhưng nó vẫn chỉ là một công cụ hỗ trợ đọc hiểu, không thể thay thế ngữ cảnh của tài liệu gốc. [^1]

Cuối cùng là bước kiểm chứng. Người dùng có thể yêu cầu hệ thống xem xét lại từng câu trong câu trả lời để kiểm tra xem một luận điểm nhất định có tìm thấy sự hỗ trợ trong văn kiện đã truy xuất hay không. Bước này rất quan trọng, vì "truy xuất được một đoạn văn liên quan" và "đoạn văn đó đủ sức hỗ trợ cho toàn bộ luận điểm" là hai việc hoàn toàn khác nhau. Đài truyền hình _PTS_ cũng liệt kê chức năng kiểm chứng nguồn dẫn của TAIwan HUmanities là một đặc điểm nổi bật của hệ thống. [^2] [^13]

Quy trình này tạo ra ba điểm dừng để người dùng có thể kiểm tra: câu hỏi đã rõ ràng chưa, tài liệu hệ thống tìm được có thực sự liên quan không, và câu trả lời được tạo ra có vượt quá phạm vi mà tài liệu có thể hỗ trợ hay không. Đối với nhà nghiên cứu, điều này hữu ích hơn nhiều so với việc chỉ nhận được một bản tóm tắt trôi chảy. Đối với độc giả phổ thông, đây cũng là một phương pháp giúp học cách đọc sử liệu từng bước một. [^1] [^2]

## Mười sáu cơ sở dữ liệu đại diện cho mười sáu bối cảnh tài liệu khác nhau

"Mười sáu cơ sở dữ liệu" không phải là mười sáu bài viết mạng có nội dung giống hệt nhau. Các tài liệu được liệt kê trên trang chính thức bao gồm báo chí, công báo, hồ sơ hành chính, phương chí, bản dập bia, dữ liệu địa danh và từ điển văn vật dân gian. Thời điểm hình thành, mục đích biên soạn, thói quen dùng từ và đối tượng mô tả của mỗi bộ dữ liệu là hoàn toàn khác nhau. [^6]

Ví dụ, hồ sơ hành chính để lại các văn kiện trong quá trình quản lý; báo chí phản ánh những tự sự công cộng của một thời đại cụ thể; còn dữ liệu lịch sử địa phương có thể lưu giữ ký ức cộng đồng và cách gọi dân gian. Khi người dùng hỏi về một địa danh, câu trả lời có thể chạm tới cả tên chính thức, tên gọi dân gian và các biến thể chữ viết ở các thời đại khác nhau. Những sự khác biệt này không thể giải quyết chỉ bằng cách gộp văn bản lại, mà còn phải xem xét niên đại và nguồn gốc của dữ liệu. [^2] [^6]

NSTC giải thích rằng các dữ liệu hợp tác của TAIwan HUmanities được đưa vào sau khi đã có sự cấp phép. Nhiệm vụ của hệ thống là cho phép người dùng truy vấn và trích dẫn dữ liệu, chứ không phải chuyển toàn bộ nội dung lưu trữ vào mô hình một cách vô hạn. Sự sắp xếp này cũng giữ lại trách nhiệm của các cơ quan lưu trữ đối với phương thức sử dụng dữ liệu. [^2]

Do đó, việc lựa chọn bộ dữ liệu là một phần của trải nghiệm người dùng. Người dùng có thể chỉ định bộ dữ liệu để giới hạn câu hỏi trong phạm vi một nhóm sử liệu nhất định, hoặc để hệ thống tự động chọn nguồn. Khi câu trả lời liên quan đến nhiều bộ dữ liệu, độc giả nên đặc biệt lưu ý đến thời gian và thân phận của các loại tài liệu khác nhau, không nên coi tất cả văn bản là tiếng nói của cùng một chủ thể. [^1] [^6]

## Thói quen đọc: Từ câu trả lời quay trở lại sử liệu

TAIwan HUmanities phù hợp để xử lý một số công việc trong giai đoạn đầu nghiên cứu. Thứ nhất là xây dựng bản đồ chủ đề. Khi người dùng chưa quen thuộc với một địa danh, nhân vật hoặc sự kiện, họ có thể đặt vài câu hỏi rộng hơn, thông qua các câu hỏi mở rộng để tìm ra từ khóa, sau đó quay lại cơ sở dữ liệu để tra cứu văn bản đầy đủ. [^1] [^2]

Thứ hai là so sánh xuyên thời đại. Theo _United Daily News_, nhà nghiên cứu có thể dùng hệ thống để so sánh các văn kiện giữa các thời kỳ khác nhau. Công việc này đòi hỏi phải xác nhận ý nghĩa của cùng một từ ngữ ở các giai đoạn khác nhau trước, sau đó mới so sánh xem sự mô tả có thay đổi hay không. Câu trả lời được tạo ra có thể hỗ trợ tổng hợp các điểm khác biệt, nhưng không thể trực tiếp quyết định thay người đọc rằng những khác biệt đó có ý nghĩa gì. [^10]

Thứ ba là đưa dữ liệu nhân văn vào giảng dạy và sáng tạo. Giáo viên có thể bắt đầu từ một vấn đề địa phương, yêu cầu học sinh đặt câu hỏi thứ hai, và cuối cùng dùng văn kiện gốc để đối chiếu đáp án. Những người sáng tạo có thể dùng TAIwan HUmanities để tìm kiếm bối cảnh, địa danh hoặc tư liệu thời đại, sau đó kiểm tra xem văn bản trích dẫn có thực sự phù hợp với tác phẩm hay không. NSTC đã liệt kê giáo dục và sáng tạo là các tình huống ứng dụng của TAIwan HUmanities. [^2]

Tất cả các cách sử dụng này đều chia sẻ một nguyên tắc: hãy coi câu trả lời như một mục lục, chứ đừng coi nó là kết luận cuối cùng. Giá trị của mục lục nằm ở việc dẫn dắt người đọc tìm thấy tài liệu, còn trách nhiệm đưa ra kết luận vẫn thuộc về sự diễn giải của người đọc đối với tài liệu đó. Đây cũng là lý do tại sao TAIwan HUmanities đặt phần trích dẫn ngay bên cạnh câu trả lời. [^1] [^2]

## Local Benchmark đo lường bằng chứng, không phải khả năng hùng biện

Trong cuộc phỏng vấn chuyên sâu với Giáo sư Thái Tông Hàn trên _Future City_, ông đã đưa TAIwan HUmanities vào thảo luận về "Local Benchmark". Ông chỉ ra rằng các hồ sơ Minh-Thanh, Công báo Hội đồng Tỉnh và Nhật ký Formosa có thể dùng để kiểm tra xem mô hình có tìm đúng bằng chứng hay không, thay vì chỉ nhìn vào việc câu trả lời có trôi chảy hay không. [^12]

Hướng đi này bổ sung cho phần mà các đánh giá mô hình ngôn ngữ thông thường dễ bỏ qua. Một mô hình có thể quen thuộc với các địa danh phổ biến của Đài Loan nhưng lại không thể xử lý được các chữ dị thể trong cổ tịch; hoặc nó có thể biết đại khái niên đại của một sự kiện nhưng lại trộn lẫn các chế độ của các thời kỳ khác nhau. Việc đánh giá tri thức nhân văn cần đặt câu hỏi, đáp án chuẩn và văn kiện liên quan cùng nhau mới có thể thấy rõ lỗi xảy ra ở giai đoạn truy xuất, hiểu hay tạo sinh. [^2] [^12]

Đài truyền hình _PTS_ cũng đề cập rằng Phó Lập Thành (Fu Li-cheng) giải thích hệ thống sẽ phân tách nguồn dẫn sau khi tạo câu trả lời để xác nhận xem văn kiện tìm được có đủ sức hỗ trợ kết quả hay không. Lớp kiểm tra thứ hai này giúp việc đánh giá không chỉ dừng lại ở việc trả lời đúng hay sai, mà còn có thể truy vấn sâu hơn về việc câu trả lời đã trích dẫn tài liệu nào và liệu việc trích dẫn đó có thực sự tương ứng với luận điểm hay không. [^13]

Đối với TAIwan HUmanities, Benchmark không phải là một bảng xếp hạng đính kèm bên ngoài hệ thống. Nó đồng thời ảnh hưởng đến cách sắp xếp dữ liệu, cách thiết kế câu hỏi và cách kiểm chứng câu trả lời. Khi câu hỏi đến từ sử liệu Đài Loan, việc đánh giá cũng sẽ buộc đội ngũ nghiên cứu phải đối mặt với các vấn đề thực tế như tên gọi địa phương, ngôn ngữ lịch sử và bối cảnh xuyên thời đại. [^2] [^12]

## Bối cảnh mang theo trong ngôn ngữ không thể chỉ bù đắp bằng dịch thuật

TAIwan HUmanities xử lý các tài liệu nhân văn đa ngôn ngữ và đa thời đại. Sử liệu có thể dùng chữ Hán, tiếng Nhật hoặc các thuật ngữ hành chính của các thời kỳ khác nhau, trong khi người dùng có thể đặt câu hỏi bằng tiếng Trung hiện đại hoặc tiếng Anh. Hệ thống cần phải xác định ý nghĩa của từ ngữ trong tài liệu trước, sau đó mới xử lý việc truy xuất và trả lời đa ngôn ngữ. Điều này khác hoàn toàn với việc dịch từng chữ một câu văn hiện đại sang một ngôn ngữ khác. [^4]

Trong báo cáo của _PTS_, Giáo sư Diệp Tố Linh nói rằng ngôn ngữ không chỉ truyền tải thông tin mà còn mang theo giá trị và văn hóa. Câu nói này có thể áp dụng vào công việc thực tế của TAIwan HUmanities: các cách viết khác nhau của cùng một địa danh có thể gợi ý về sự thay đổi trong chế độ hành chính hoặc thói quen sử dụng của xã hội; việc dịch một từ ngữ cũng có thể làm mất đi vị trí lịch sử vốn có trong nguyên tác. [^13]

_Taipei Times_ đưa tin rằng nhóm nghiên cứu coi việc đặt câu hỏi bằng tiếng Anh để truy xuất sử liệu tiếng Trung, cũng như dịch câu trả lời sang tiếng Anh, là những thách thức cần tiếp tục xử lý. Nhóm cũng từng thảo luận về khả năng tùy chỉnh đầu ra âm thanh và giọng nói tiếng Đài Loan. Để các chức năng này đi vào thực tế, ngoài mô hình âm thanh, cần phải duy trì sự đối chiếu giữa từ ngữ gốc, từ dịch và nguồn dẫn. [^4]

Do đó, hướng phát triển đa ngôn ngữ của TAIwan HUmanities không chỉ đơn thuần là tăng thêm ngôn ngữ giao diện. Nó còn phải giúp người dùng thấy được một câu trả lời đã sử dụng tài liệu thuộc ngôn ngữ nào, và cho phép người dùng có cơ hội quay lại với nguyên tác. Đối với nghiên cứu lịch sử, nguyên tác không phải là vật trang trí cho câu trả lời, mà là một phần của quá trình diễn giải. [^1] [^4]

## Người đọc phổ thông có thể sử dụng TAIwan HUmanities như thế nào?

Người dùng có thể bắt đầu từ những câu hỏi cụ thể và phạm vi không quá rộng. Ví dụ, trước tiên hãy hỏi về tên gọi của một địa danh trong một thời kỳ nhất định, sau đó truy vấn xem nó xuất hiện trong những tài liệu nào, và cuối cùng yêu cầu kiểm chứng các câu liên quan. Cách làm này sẽ giúp dễ dàng nhận ra nguồn gốc và phạm vi của câu trả lời hơn là việc ngay lập tức yêu cầu hệ thống tóm tắt lịch sử hàng trăm năm. [^1] [^13]

Sau khi đọc câu trả lời, có thể xem xét ba điều: Thứ nhất, dữ liệu được trích dẫn có cùng thời kỳ với câu hỏi hay không? Thứ hai, nguồn dẫn là văn kiện gốc, dữ liệu đã qua tổng hợp, hay là kết quả tìm kiếm internet bổ sung do hệ thống cung cấp? Thứ ba, kết luận trong câu trả lời có đi xa hơn nội dung văn bản được trích dẫn hay không? Ba bước kiểm tra này sẽ giúp người đọc phân biệt giữa dữ liệu, sự tổng hợp và suy luận. [^1] [^2]

Nếu câu trả lời xuất hiện những niên đại, nhân vật hoặc địa danh lạ, hãy biến nó thành câu hỏi tiếp theo và xem lại nguồn gốc ban đầu. Sơ đồ tư duy và các gợi ý của trợ lý phù hợp để tìm hướng đi mới, trong khi việc trích dẫn từng đoạn phù hợp để xác nhận xem đoạn hiện tại có đứng vững hay không. Hai công cụ này có vai trò khác nhau. [^1]

Trợ lý LINE giúp giảm bớt rào cản tiếp cận. Đài truyền hình _PTS_ chỉ ra rằng ngoài phiên bản web, TAIwan HUmanities còn cung cấp trợ lý LINE để người dùng có thể đặt các câu hỏi về lịch sử địa phương ngay trên điện thoại. Điều này khiến hệ thống trở nên gần gũi hơn với các câu hỏi thường nhật, nhưng cũng làm cho việc đánh dấu nguồn dẫn và thao tác kiểm chứng trở nên quan trọng hơn, vì màn hình điện thoại dễ khiến người ta chỉ đọc phần tóm tắt. [^13]

## Từ dự án nghiên cứu đến dịch vụ công cộng: Vẫn còn một chặng đường duy trì

Để cung cấp dịch vụ lâu dài, đội ngũ cần liên tục xử lý việc cấp phép dữ liệu, cập nhật dữ liệu, chất lượng truy xuất và các phiên bản mô hình. Việc thêm một cơ sở dữ liệu mới không chỉ là tăng số lượng tệp tin, mà còn phải xác nhận định dạng, chỉ mục, đánh dấu niên đại và vị trí trích dẫn. Nếu nội dung dữ liệu có sự thay đổi, việc hiển thị nguồn dẫn của các câu trả lời hiện có cũng cần được kiểm tra lại. [^2] [^6]

Đại học Quốc lập Đài Loan đang lên kế hoạch hợp tác với Bảo tàng Lịch sử Quốc gia Đài Loan để đưa công nghệ tạo sinh tri thức vào Kho lưu trữ Ký ức Văn hóa Quốc gia. Theo hướng quy hoạch của _CNA_, mục tiêu là giúp các tư liệu văn hóa mở sẵn có trở nên dễ được đặt câu hỏi và hiểu hơn. Để duy trì độ tin cậy, công việc này vẫn phải kết nối mọi nội dung được tạo ra với nguồn tư liệu gốc, đồng thời phân biệt rõ ràng giữa kho lưu trữ gốc và phần hệ thống đã tổng hợp. [^8] [^10]

Nhóm nghiên cứu dự kiến sẽ bàn giao vận hành cho Nhà lưu niệm 100 năm Đại học Quốc lập Đài Loan vào năm 2028. Khi đó, việc hệ thống có thể hoạt động liên tục hay không phụ thuộc vào việc liệu sự hợp tác dữ liệu có được duy trì, cơ chế kiểm chứng có được bảo trì và người dùng phổ thông có hiểu được nguồn dẫn hay không. Những công việc này không dễ thấy như khi trình diễn mô hình, nhưng chúng quyết định liệu TAIwan HUmanities có thể chuyển mình từ một thành quả nghiên cứu thành một cửa ngõ dịch vụ công cộng ổn định hay không. [^8] [^11]

Nhìn từ góc độ này, vấn đề lâu dài của TAIwan HUmanities không phải là liệu nó có thể trả lời được nhiều câu hỏi hơn hay không, mà là liệu mỗi câu trả lời có thể giữ lại con đường để quay về với sử liệu hay không. Dữ liệu sẽ tăng lên, mô hình sẽ cập nhật và giao diện cũng sẽ thay đổi. Nếu nguồn dẫn vẫn hiển thị rõ ràng, người đọc vẫn luôn có cơ hội để kiểm tra xem hệ thống đã đưa ra đáp án đó như thế nào. [^1] [^2]

## Đọc thêm

- [Phát triển Trí tuệ nhân tạo Đài Loan và Chiến lược tương lai](/vi/technology/artificial-intelligence-development-strategy) — Hiểu về hướng phát triển AI của Đài Loan thông qua chính sách quốc gia và cấu trúc ngành công nghiệp.

- [Kho lưu trữ Ký ức Văn hóa Quốc gia](/vi/technology/national-cultural-memory-bank) — Một trong những dữ liệu hợp tác của TAIwan HUmanities, cũng là cửa ngõ quan trọng của kho lưu trữ số Đài Loan.

- [AI tạo sinh và cuộc chiến thông tin tại Đài Loan](/vi/society/generative-ai-and-taiwan-information-warfare) — Thảo luận sâu hơn về độ tin cậy thông tin và rủi ro xã hội của AI tạo sinh.

- [Hệ thống chính thức TAIwan HUmanities](https://taihu.ntu.edu.tw/) — Truy cập TAIwan HUmanities để xem giới thiệu hệ thống và các bộ dữ liệu hợp tác.

## Tài liệu tham khảo

[^1]: [Chính thức TAIwan HUmanities: Giới thiệu hệ thống](https://taihu.ntu.edu.tw/intro/oursystem) — Giải thích về cách đặt tên, giao diện đối thoại, lựa chọn cơ sở dữ liệu, trích dẫn nguồn, kiểm chứng sự thật, sơ đồ tư duy và chức năng câu hỏi mở rộng.

[^2]: [Hội đồng Khoa học và Công nghệ Quốc gia: Hỏi ra chất Đài Loan: Hệ thống TAIwan HUmanities giành giải Thưởng Công nghệ Tương lai 2025](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Giới thiệu về nguồn gốc dự án, sử liệu hợp tác, công nghệ RAG, phương pháp đánh giá, nghiên cứu người dùng và ứng dụng trong giáo dục/sáng tạo.

[^3]: [Viện Nghiên cứu Lịch sử Đài Loan thuộc Đại học Sư phạm Quốc lập Đài Loan: TAIwan HUmanities giành giải Thưởng Công nghệ Tương lai tại Triển lãm Công nghệ Đổi mới Đài Loan 2025](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Thông báo trúng giải từ đơn vị hợp tác nghiên cứu, ghi lại tên đầy đủ của dự án, các trường đại học tham gia và lộ trình công bố.

[^4]: [Taipei Times: NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Báo cáo của truyền thông chính thống tiếng Anh về việc ra mắt, các cơ sở dữ liệu hợp tác, trích dẫn từng câu, thách thức đa ngôn ngữ và kế hoạch tiếp theo.

[^5]: [Chính thức TAIwan HUmanities: Tìm hiểu về TAIwan HUmanities](https://taihu.ntu.edu.tw/intro/) — Giải thích về việc dữ liệu nhân văn Đài Loan bị phân tán tại các đơn vị khác nhau và mục tiêu của dự án tích hợp dữ liệu sơ cấp thông qua hệ thống đối thoại.

[^6]: [Chính thức TAIwan HUmanities: Các bộ dữ liệu hợp tác](https://taihu.ntu.edu.tw/intro/data) — Liệt kê các bộ dữ liệu hợp tác, cơ quan lưu trữ, nguồn dữ liệu và thông tin hợp tác cấp phép.

[^7]: [Chính thức TAIwan HUmanities: Câu hỏi thường gặp](https://taihu.ntu.edu.tw/intro/faqs) — Giải thích sự khác biệt giữa TAIwan HUmanities và TAIDE, đơn vị thực hiện, cơ chế RAG và thiết kế không tự huấn luyện mô hình ngôn ngữ lớn nền tảng.

[^8]: [CNA: Đại học Quốc lập Đài Loan ra mắt hệ thống "TAIwan HUmanities", AI tạo sinh làm sống lại các văn kiện lịch sử](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Đưa tin về buổi ra mắt tháng 12 năm 2026, người chủ trì dự án, RAG, kiểm chứng nguồn dẫn, trợ lý LINE, hợp tác với Kho lưu trữ Ký ức Văn hóa Quốc gia và kế hoạch vận hành năm 2028.

[^9]: [Liberty Times: Đại học Quốc lập Đài Loan ra mắt hệ thống "TAIwan HUmanities", AI tạo sinh làm sống lại các văn kiện lịch sử](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Trích dẫn báo cáo của CNA, ghi chép chéo về nguồn gốc dự án, đội ngũ liên trường, sử liệu hợp tác, Benchmark và cách thức sử dụng công cộng.

[^10]: [United Daily News: Chỉ cần trò chuyện là có thể khám phá lịch sử Đài Loan, đội ngũ liên trường Đại học Quốc lập Đài Loan phát triển hệ thống "TAIwan HUmanities"](https://udn.com/news/story/6928/9929462) — Đưa tin về ba năm phát triển, 16 cơ sở dữ liệu được cấp phép, ứng dụng trong giáo dục và nghiên cứu, so sánh văn kiện xuyên thời đại và kế hoạch hợp tác với Kho lưu trữ Ký ức Văn hóa Quốc gia.

[^11]: [Đài phát thanh Trung ương: Đội ngũ liên trường Đại học Quốc lập Đài Loan phát triển hệ thống "TAIwan HUmanities", tra cứu văn kiện lịch sử Đài Loan chuyên nghiệp hơn](https://www.rti.org.tw/news?uid=3&pid=1056449) — Phỏng vấn người chủ trì và đồng chủ trì dự án, bổ sung về bối cảnh bản địa, hợp tác dữ liệu, RAG, kiểm chứng nguồn dẫn và trợ lý LINE.

[^12]: [Future City @天下: Từ người dùng đến người thiết lập quy tắc, Đài Loan cần thước đo AI của riêng mình](https://futurecity.cw.com.tw/article/3913) — Phỏng vấn chuyên sâu Giáo sư Thái Tông Hàn từ Khoa Khoa học Máy tính, Đại học Trung ương, giải thích quan điểm xây dựng Local Benchmark bằng sử liệu nhân văn Đài Loan cho TAIHU.

[^13]: [Tin tức PTS: Đại học Quốc lập Đài Loan xây dựng hệ thống thăm dò tri thức "TAIwan HUmanities", có thể hiểu về nhân văn Đài Loan qua các câu hỏi thường nhật](https://news.pts.org.tw/article/839265) — Đưa tin về 16 cơ sở dữ liệu được cấp phép trực tiếp, ví dụ về câu hỏi chợ đêm, RAG, đánh dấu nguồn dẫn, kiểm chứng nguồn dẫn, sơ đồ tư duy và trợ lý LINE.
