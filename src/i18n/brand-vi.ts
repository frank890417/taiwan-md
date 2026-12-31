/**
 * brand-vi.ts — /vi/brand Identity Manual strings (Vietnamese). Same keys and
 * order as brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary: majolica tiles = gạch hoa majolica (short: gạch hoa, viên gạch) ·
 * Identity Manual = Cẩm nang nhận diện · mark = logo · wordmark = logotype ·
 * topic tiles = gạch chủ đề · corner flower = hoa góc · crackle = vân rạn ·
 * glaze = men · raised lines = đường gờ nổi · Row Island = Đảo Dòng Kẻ ·
 * terrain rows = hàng địa hình · gene strip = dải gen · preset = bộ thiết lập ·
 * Japanese colonial period = thời kỳ Nhật trị ·
 * work titles: <i>Myriad Tiles</i>, <i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Quotations use straight double quotes, as in brand-en.ts; values that go into
 * alt / aria-label / data motif and glaze names must not contain any double quote.
 */
export const brandVi = {
  vi: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Cẩm nang nhận diện',
    'brand.meta.description':
      'Cẩm nang nhận diện Taiwan.md: đảo chính Đài Loan nằm giữa một viên gạch hoa majolica, mỗi góc là một phần tư bông hoa, và chỉ khi ghép thành tường thì hoa mới nở trọn vẹn. Quy cách và tệp tải về cho logo, logotype, màu sắc, kiểu chữ, biểu tượng, yếu tố đồ họa và gạch chủ đề.',
    'brand.manualName': 'Cẩm nang nhận diện Taiwan.md',
    'brand.list.sep': ', ',
    'brand.plate': 'Hình {n}',
    'brand.lockup.aria': 'Tổ hợp logo và logotype Taiwan.md',
    'brand.spec.useIn': 'Dùng cho',
    'brand.spec.notIn': 'Không dùng cho',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'Đảo chính Đài Loan nằm giữa một viên gạch hoa majolica, mỗi góc là một phần tư bông hoa; từng viên gạch ghép lại với nhau, hoa mới nở trọn vẹn.',
    'brand.cover.wall.alt':
      'Tường gạch hoa majolica: {cols} × {rows}, tổng cộng {tiles} viên',
    'brand.cover.plate.caption':
      'Tường gạch hoa majolica {cols} × {rows}, {tiles} viên, {kinds} hoa văn',
    'brand.cover.nav.aria': 'Các chương của cẩm nang',
    'brand.ch.origin': 'Khởi nguồn và ý tưởng',
    'brand.ch.mark': 'Logo',
    'brand.ch.wordmark': 'Logotype',
    'brand.ch.color': 'Màu sắc',
    'brand.ch.type': 'Kiểu chữ',
    'brand.ch.icons': 'Biểu tượng',
    'brand.ch.graphics': 'Yếu tố đồ họa',
    'brand.ch.categories': 'Gạch chủ đề',
    'brand.ch.layout': 'Bố cục và giọng văn',
    'brand.ch.sources': 'Mức nguồn và điểm nguồn',
    'brand.ch.apps': 'Ứng dụng',
    'brand.ch.use': 'Quy định sử dụng',
    'brand.ch.downloads': 'Tải về',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Bộ nhận diện của Taiwan.md bắt nguồn từ tác phẩm nghệ thuật tạo sinh <i>Myriad Tiles</i>, do nghệ sĩ Che-Yu Wu và Taiwan.md cùng sáng tác.',
    'brand.origin.panel.alt':
      'Myriad Tiles: mười sáu viên gạch hoa majolica xếp bốn nhân bốn, tám màu men; tâm của một viên là đảo chính Đài Loan',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. Một mảng cắt ra từ bức tường {cols} × {rows} của <i>Glazed Island Chronicles</i>; ở chỗ các viên gạch gặp nhau, hoa góc ghép thành bông trọn vẹn.',
    'brand.origin.quote.source':
      'Che-Yu Wu, phỏng vấn ngày 4 tháng 12 năm 2026',
    'brand.origin.quote.note':
      'Các trích dẫn lời Che-Yu Wu được dịch từ tiếng Hoa.',
    'brand.origin.source':
      'Nguồn trích dẫn: Che-Yu Wu, phỏng vấn ngày 4 tháng 12 năm 2026',

    'brand.origin.work.title': 'Tác phẩm',
    'brand.origin.work.desc':
      'Tên tác phẩm, nghệ sĩ, phiên bản và phạm vi sử dụng.',
    'brand.origin.work.algorithm.term': 'Thuật toán',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (tên tạm thời)',
    'brand.origin.work.algorithm.desc':
      'Một thuật toán tạo ra gạch hoa majolica Đài Loan',
    'brand.origin.work.wall.term': 'Bức tường',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (tên tạm thời)',
    'brand.origin.work.wall.desc.html':
      'Bức tường gạch hoa majolica được nung bằng <i>Myriad Tiles</i> cho Taiwan.md',
    'brand.origin.work.artist.term': 'Nghệ sĩ',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', cùng sáng tác với Taiwan.md',
    'brand.origin.work.version.term': 'Phiên bản',
    'brand.origin.work.version.desc':
      'v1.0, bản ý tưởng đầu tiên, ngày 4 tháng 12 năm 2026',
    'brand.origin.work.scope.term': 'Phạm vi sử dụng',
    'brand.origin.work.scope.desc':
      'Được tự do sử dụng trong phạm vi dự án Taiwan.md; ngoài phạm vi đó, vui lòng liên hệ tác giả trước. Toàn văn thông báo: ',
    'brand.origin.work.quote':
      'Tôi nghĩ đó là cộng sinh, tức là tác phẩm nghệ thuật này do tôi và Taiwan.md cùng tạo ra. Nhưng vì nó gắn kết trọn vẹn với mạch nghệ thuật của tôi, tôi mong mọi người cũng nhân tiện tìm hiểu ý tưởng và câu chuyện phía sau toàn bộ phần hình ảnh này.',

    'brand.origin.question.title': 'Bắt đầu từ một câu hỏi',
    'brand.origin.question.desc':
      'Từ ngày 10 tháng 11 đến ngày 4 tháng 12 năm 2026.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> bắt đầu từ một câu hỏi vào ngày 10 tháng 11 năm 2026: hình ảnh chủ đạo của Taiwan.md có thể được ghép từ gạch hoa majolica hay không? Che-Yu Wu mong bộ nhận diện này có bản sắc rõ hơn, đại diện được cho Đài Loan và mở rộng được sang mọi ứng dụng trên toàn trang web. Loạt mẫu đầu tiên biến logo thành một viên gạch hoa, với đảo chính Đài Loan là bông hoa chính ở tâm viên gạch.',
    'brand.origin.question.p2':
      'Chưa đầy một tháng sau đó, tác phẩm thành hình qua một vài lựa chọn. Hình ảnh chủ đạo trở thành một hệ thống biến thiên, được tạo ra theo quy tắc giống như cách sản xuất gạch hoa majolica. Nguồn tham khảo chỉ giới hạn ở gạch hoa của Đài Loan và của thời kỳ Nhật trị. Bề mặt gạch chuyển từ tô màu phẳng sang tráng men, làm hiện ra chất liệu, độ lồi lõm và những vệt màu loang; độ bão hòa màu cũng được tiết chế theo, và những khuyết điểm hữu cơ mà một lần nung bình thường vẫn có được giữ lại. Phiên bản đầu có quá nhiều khuyết điểm; sau khi giảm bớt mới định được mức độ như hiện nay.',

    'brand.origin.home.title': 'Gạch hoa trong những ngôi nhà cũ',
    'brand.origin.home.desc': 'Ký ức và công việc giảng dạy của nghệ sĩ.',
    'brand.origin.home.p1':
      'Thuở nhỏ, Che-Yu Wu từng thấy gạch hoa majolica trong những ngôi nhà cũ của bà nội và bà ngoại, nhưng khi ấy không để tâm nhiều. Nhiều năm sau, khi gạch hoa được những người tâm huyết bảo tồn, sắp xếp và trưng bày từng viên một, anh mới nhìn thấy lại vẻ đẹp của chúng: "Khi có người đã cất công đi giám tuyển rồi, mới phát hiện ra vẻ đẹp của chuyện này."',
    'brand.origin.home.oblique.alt':
      'Cùng mảng gạch 4 × 4 nhìn chéo từ phía trước, đường gờ nổi lên, mặt men phản chiếu ánh sáng',
    'brand.origin.home.oblique.caption':
      'Cùng mảng 4 × 4 nhìn chéo từ phía trước: độ dày của đường gờ nổi và ánh phản chiếu trên mặt men.',
    'brand.origin.home.p2':
      'Gạch hoa majolica cũng luôn có mặt trong việc giảng dạy của anh. Khi dạy p5.js, anh nói về nhịp điệu mà sự lặp lại tạo ra, về những màu sắc xếp thành câu thơ thị giác trên khung hình. Trong bài về "lặp lại" của khóa học trực tuyến trên Hahow "Nhập môn lập trình sáng tạo cho nghệ thuật tương tác", ví dụ đầu tiên anh đưa ra chính là gạch hoa majolica Đài Loan.',
    'brand.origin.home.source':
      'Nguồn trích dẫn: Che-Yu Wu, phỏng vấn ngày 4 tháng 12 năm 2026. Khóa học: Hahow, "Nhập môn lập trình sáng tạo cho nghệ thuật tương tác", bài 5-1 "Vòng lặp cơ bản"',

    'brand.origin.algorithm.title': 'Thuật toán trong viên gạch hoa',
    'brand.origin.algorithm.desc.html':
      '<i>Myriad Tiles</i> nung một viên gạch như thế nào.',
    'brand.origin.algorithm.p1':
      'Theo Che-Yu Wu, gạch hoa majolica là một thuật toán đã tồn tại từ lâu trong thẩm mỹ của con người. Quy tắc có trước, và góc của mỗi viên gạch đều nối được với nhau: "Những thứ này dù ghép thế nào đi nữa, nó cũng đều có thể tạo thành một họa tiết hoàn chỉnh." Vì vậy gạch hoa majolica nằm ở chỗ giao nhau giữa nhân văn và nghệ thuật lập trình, và cũng nối liền thành một mạch với nhiều năm sáng tác nghệ thuật tạo sinh của anh.',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i> viết nghề thủ công này thành chương trình. Mỗi góc của viên gạch mang một phần tư bông hoa; khi các viên gạch ghép lại, hoa mới nở trọn vẹn ở chỗ chúng gặp nhau. Đường viền đảo chính Đài Loan và dãy núi Trung ương được tính từ dữ liệu độ cao, hoa lá được tạo ra theo quy tắc; không có gì được vẽ tay hay đồ lại từ gạch thật. Hoa văn ở tâm gạch, hoa góc, màu men, cùng những vệt loang và chỗ men đọng khi nung, đều do quy tắc và hạt giống ngẫu nhiên (seed) quyết định. Cùng một khuôn mà đổi men, sẽ thành một mẫu gạch khác.',
    'brand.origin.algorithm.junction.alt':
      'Chỗ bốn viên gạch gặp nhau, bốn phần tư bông hoa ghép thành một bông hoa màu hồng',
    'brand.origin.algorithm.junction.caption':
      'Góc nơi bốn viên gạch gặp nhau. Góc của mỗi viên mang một phần tư bông hoa, ghép lại thành một bông trọn vẹn.',

    'brand.origin.steps.title': 'Gạch hoa được nung ra như thế nào',
    'brand.origin.steps.desc':
      'Cùng một mảng 2 × 2, sáu bước từ bản vẽ nét đến khi nung xong.',
    'brand.origin.steps.intro.html':
      'Mọi viên gạch của <i>Myriad Tiles</i> đều ra từ cùng một dây chuyền nung. Sáu hình dưới đây chụp cùng một mảng 2 × 2 trên tường: ba bước đầu là ảnh bề mặt phẳng, ba bước sau tính ra đường gờ nổi, mặt men và dấu vết nung trong three.js.',
    'brand.origin.steps.1.title': 'Bản vẽ nét',
    'brand.origin.steps.1.text':
      'Chương trình chọn hoa văn cho từng viên gạch theo tọa độ của nó trên tường, rồi thêm hoa góc ở chỗ bốn viên gặp nhau. Các nét trắng về sau sẽ nổi lên thành đường gờ.',
    'brand.origin.steps.1.alt':
      'Bản vẽ nét trắng trên nền xám đậm: hoa văn của bốn viên gạch và đường viền đảo Đài Loan',
    'brand.origin.steps.2.title': 'Màu gốc',
    'brand.origin.steps.2.text':
      'Mỗi mảng màu được tô bằng màu gốc của bộ men; đường gờ nổi luôn là màu trắng kem.',
    'brand.origin.steps.2.alt':
      'Bốn viên gạch tô màu gốc đậm: đỏ rượu vang, trắng kem, xanh cỏ',
    'brand.origin.steps.3.title': 'Giảm sắc',
    'brand.origin.steps.3.text':
      'Mỗi màu dịch một nửa quãng về phía mẫu màu đã làm trầm trong không gian màu OKLab (DULL = 0.5), nội suy đồng thời độ sáng, độ bão hòa và sắc màu.',
    'brand.origin.steps.3.alt':
      'Cùng bốn viên gạch, màu sắc đã được làm trầm đi một nửa',
    'brand.origin.steps.4.title': 'Đường gờ nổi',
    'brand.origin.steps.4.text':
      'three.js nâng các nét của bản vẽ lên thành đường gờ, tính pháp tuyến và chừa mạch giữa các viên gạch. Lúc này mỗi mảng màu vẫn còn đều một sắc.',
    'brand.origin.steps.4.alt':
      'Bốn viên gạch nổi khối, đường gờ nhô lên, các mảng màu phẳng và đều',
    'brand.origin.steps.5.title': 'Tráng men',
    'brand.origin.steps.5.text':
      'Men mỏng đi ở mép đường gờ và đọng dày ở chỗ trũng, có hướng chảy, hạt men mịn, vân rạn men mờ nhạt và độ gợn như vỏ cam.',
    'brand.origin.steps.5.alt':
      'Bốn viên gạch đã tráng men, mặt màu có chỗ đậm nhạt và độ bóng',
    'brand.origin.steps.6.title': 'Nung xong',
    'brand.origin.steps.6.text':
      'Cuối cùng thêm vào những khuyết điểm của một lần nung bình thường: đường gờ dày mỏng không đều, men màu hơi lem ra ngoài nét, lác đác đốm sắt, và mặt gạch hơi cong vênh.',
    'brand.origin.steps.6.alt':
      'Bốn viên gạch đã nung, đường gờ hơi lệch, mặt men có những khuyết điểm nhỏ',

    'brand.origin.society.title':
      'Những viên gạch khác nhau ghép thành một bức tường',
    'brand.origin.society.desc': 'Gạch hoa majolica và xã hội Đài Loan.',
    'brand.origin.society.p1':
      'Gạch hoa majolica là một phần quan trọng trong ký ức văn hóa của Đài Loan. Che-Yu Wu thích cách gạch hoa kết hợp với nhau: mỗi viên mang màu sắc và dáng vẻ riêng, vậy mà vẫn ghép được thành một bức tường trọn vẹn và đẹp mắt.',
    'brand.origin.society.field.alt':
      'Bốn mươi tám viên gạch hoa trên bức tường Glazed Island Chronicles, tám màu men và nhiều hoa văn ghép cạnh nhau, nhìn chéo từ phía trước',
    'brand.origin.society.field.caption.html':
      'Mảng 8 × 6 viên trên bức tường <i>Glazed Island Chronicles</i>, nhìn chéo từ phía trước.',
    'brand.origin.society.p2':
      'Anh nhìn thấy trong đó hình ảnh của xã hội Đài Loan. Mọi người có lập trường và suy nghĩ khác nhau, đôi khi tranh cãi, nhưng thứ cuối cùng được ghép nên vẫn là một diện mạo tử tế và giàu tình người, trong mắt thế giới cũng như trong ký ức của chính người Đài Loan.',

    'brand.origin.flaws.title': 'Khuyết điểm trên mặt men',
    'brand.origin.flaws.desc':
      'Sự so le của ký ức, và trưởng thành qua sửa sai.',
    'brand.origin.flaws.p1':
      'Viên gạch nào cũng mang những vệt loang và chỗ men đọng do quá trình nung để lại, với mức độ do hạt giống ngẫu nhiên quyết định. Những khuyết điểm này ứng với hoàn cảnh của một kho tri thức: các cộng đồng khác nhau nhìn cùng một sự việc từ góc nhìn riêng, suy nghĩ và cảm nhận không hẳn giống nhau, giữa các nguồn thông tin cũng có những khoảng cách. Che-Yu Wu cho rằng những so le nhỏ trong ký ức vốn là trạng thái của thế giới thực, khuyết điểm và sự mơ hồ làm cho sự việc có thêm nhiều chiều: "Cho nên chúng ta càng phải để những góc nhìn và phương diện nhiều chiều được lưu lại."',
    'brand.origin.flaws.closeup.alt':
      'Cận cảnh mặt men: vân rạn nhỏ trên men trắng kem, một đốm sắt màu nâu, và men xanh lam đọng sâu dọc đường gờ',
    'brand.origin.flaws.closeup.caption':
      'Cận cảnh mặt men. Vân rạn nhỏ trên men trắng kem, một đốm sắt màu nâu, và men xanh lam đọng sâu dần dọc theo đường gờ.',
    'brand.origin.flaws.p2':
      'Khuyết điểm cũng ghi lại cách Taiwan.md làm việc. Dự án lặp đi lặp lại trong vòng thử, sai và sửa, độ chính xác tăng dần từng bước. Trạng thái hoàn hảo sẽ không bao giờ đạt tới; dự án vẫn cố gắng thiết kế cơ chế cho thật đầy đủ, để nhiều người hơn có thể tham gia.',

    'brand.origin.concept.title': 'Bản ý tưởng đầu tiên',
    'brand.origin.concept.desc':
      'Một tác phẩm biết sinh trưởng, biết biến dị, và nhật ký phiên bản của nó.',
    'brand.origin.concept.p1.html':
      'Phiên bản đang trực tuyến hiện nay là bản ý tưởng đầu tiên của <i>Myriad Tiles</i>. Che-Yu Wu xác định phạm vi tác phẩm là mọi tổ hợp mà thuật toán có thể tạo ra: "Trong phạm vi của những khả năng này, tất cả đều là định nghĩa của tác phẩm này." Anh cũng hình dung cho nó gen và sự tiến hóa, để gạch hoa majolica, một nghề thủ công văn hóa, có lại sự sống, tiếp tục sinh trưởng và biến dị.',
    'brand.origin.concept.p2':
      'Một vài câu hỏi để dành cho phiên bản sau trả lời: thể loại, từ khóa của bài viết, những cập nhật về văn hóa và thời gian sẽ ứng với một viên gạch ra sao, và công đoạn tráng men ứng với kiểu sinh trưởng nào của kho tri thức.',
    'brand.origin.concept.log.1.date': '10 tháng 11',
    'brand.origin.concept.log.1.text':
      'Mẫu R1–R5. Logo là một viên gạch hoa majolica, hòn đảo là bông hoa chính của viên gạch.',
    'brand.origin.concept.log.2.date': '3 tháng 12',
    'brand.origin.concept.log.2.text':
      'R6. Hình ảnh chủ đạo biến thiên, hai bộ thiết lập sáng và tối, tường gạch hoa 20 × 8, kết xuất men bằng three.js.',
    'brand.origin.concept.log.3.date': '4 tháng 12',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Chỉ lấy gạch hoa của Đài Loan và thời kỳ Nhật trị, mặt men và giảm độ bão hòa, khuyết điểm của lần nung bình thường, kết xuất trước, Cẩm nang nhận diện v3. Tác phẩm được đặt tên là <i>Myriad Tiles</i> và <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'Một viên gạch, một đoạn ký ức',
    'brand.origin.memory.desc.html':
      'Bức tường <i>Glazed Island Chronicles</i> sinh trưởng như thế nào.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> sẽ sinh trưởng cùng Taiwan.md. Càng nhiều người mang đến tri thức và ký ức chung, thuật toán càng có nhiều chất liệu để nung ra những viên gạch đa dạng hơn. Quá trình ghép những mảnh màu khác nhau thành một hình ảnh trọn vẹn tự nó đã mang tính giám tuyển.',
    'brand.origin.memory.quote':
      'Mỗi viên trong số chúng đại diện cho một loại ký ức nào đó; khi ký ức của mọi người được ghép lại, nó tạo thành bức tường gạch hoa majolica của ký ức tập thể chúng ta.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'Một viên gạch hoa majolica: đảo chính Đài Loan ở giữa, mỗi góc là một phần tư bông hoa.',
    'brand.mark.hero.light.alt': 'Logo gạch hoa majolica Taiwan.md, nhìn chéo',
    'brand.mark.hero.dark.alt':
      'Logo gạch hoa majolica Taiwan.md, bộ thiết lập tối, nhìn chéo',
    'brand.mark.hero.caption':
      'Logo, bộ thiết lập sáng (ở chế độ tối chuyển sang bộ thiết lập tối)',
    'brand.mark.structure.title': 'Cấu tạo',
    'brand.mark.structure.desc':
      'Hình thức lấy từ những viên gạch hoa majolica nhiều màu trên tường nhà dân Đài Loan thời kỳ Nhật trị.',
    'brand.mark.light.alt':
      'Logo gạch hoa majolica Taiwan.md, bộ thiết lập sáng',
    'brand.mark.dark.alt': 'Logo gạch hoa majolica Taiwan.md, bộ thiết lập tối',
    'brand.mark.structure.shape.term': 'Hình',
    'brand.mark.structure.shape.desc':
      'Hình vuông. Bốn góc đối xứng, đường gờ nổi bao quanh các mảng màu; ghép bốn viên lại, hoa ở góc nối thành một bông.',
    'brand.mark.structure.island.term': 'Đảo',
    'brand.mark.structure.island.desc':
      'Đường viền đảo chính Đài Loan, được vân rạn chia thành những ô nhỏ, ba màu trắng ngà, vàng kem và hồng xen kẽ nhau.',
    'brand.mark.structure.corners.term': 'Bốn góc',
    'brand.mark.structure.corners.desc':
      'Mỗi góc là một phần tư bông hồng: hai tầng cánh hoa, nhụy hoa và hai chiếc lá.',
    'brand.mark.structure.lines.term': 'Đường gờ nổi',
    'brand.mark.structure.lines.desc':
      'Giữa các mảng màu đều là những đường gờ nổi lên; men được đổ vào các ô do đường gờ bao quanh.',
    'brand.mark.structure.glaze.term': 'Mặt men',
    'brand.mark.structure.glaze.desc':
      'Men đọng dày ở mép đường gờ, mặt phẳng hơi gợn, có một ít khuyết điểm của lần nung bình thường. Độ gợn và khuyết điểm do tọa độ quyết định, nên cùng một viên gạch, lần kết xuất nào cũng như nhau.',
    'brand.mark.structure.source.term': 'Mã nguồn',
    'brand.mark.sizes.title': 'Ba kích thước',
    'brand.mark.sizes.desc':
      'Khi nhỏ đến mức không còn thấy mặt men và hoa ở bốn góc, chuyển sang bản tô phẳng; ở 16 px có riêng một bản cố định.',
    'brand.mark.sizes.render.label': 'Bản kết xuất',
    'brand.mark.sizes.render.text': 'Từ 64 px trở lên, PNG nền trong suốt',
    'brand.mark.sizes.flat.label': 'Tô phẳng',
    'brand.mark.sizes.flat.text':
      '20–63 px: chỉ giữ nền gạch và hòn đảo, đảo được phóng to, viền một vòng màu hồng',
    'brand.mark.sizes.px16.text':
      'Từ 19 px trở xuống: nền gạch và hòn đảo, không viền',
    'brand.mark.sizes.actual': 'Kích thước thực 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Các phiên bản màu',
    'brand.mark.versions.desc':
      'Trên nền sáng dùng viên gạch màu xanh chai; trên nền tối thì đổi màu nền và màu đảo cho nhau.',
    'brand.mark.versions.light': 'Bộ thiết lập sáng, nền sáng',
    'brand.mark.versions.dark': 'Bộ thiết lập tối, nền tối',
    'brand.mark.versions.mono':
      'Đơn sắc (vector, dùng cho in ấn và các trường hợp một màu)',
    'brand.mark.variable.title': 'Hình ảnh chủ đạo biến thiên',
    'brand.mark.variable.desc':
      'Logo là một bộ quy tắc. Trang web và ứng dụng luôn dùng hai bộ thiết lập; sự kiện và bài thuyết trình có thể tạo viên gạch riêng từ cùng bộ quy tắc ấy.',
    'brand.mark.variable.alt':
      'Mười hai viên gạch hoa majolica tạo ra từ cùng một bộ quy tắc',
    'brand.mark.variable.fixed.term': 'Cố định',
    'brand.mark.variable.fixed.desc':
      'Hình vuông, đảo ở giữa, mỗi góc một phần tư bông hoa, đường gờ nổi',
    'brand.mark.variable.vary.term': 'Có thể thay đổi',
    'brand.mark.variable.vary.desc':
      '{glazes} loại men × {corners} kiểu hoa góc ({cornerNames}) × {fills} cách chia đảo ({fillNames}) × có hoặc không có lá, tổng cộng {combos} tổ hợp',
    'brand.mark.variable.mark.term': 'Logo',
    'brand.mark.variable.mark.desc':
      'Hoa góc hình hoa hồng, đảo chia vân rạn, có lá; men dùng hai bộ thiết lập.',

    'brand.preset.light': 'Bộ thiết lập sáng',
    'brand.preset.dark': 'Bộ thiết lập tối',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'Chín chữ cái dùng cùng một kiểu chữ; .md chỉ đổi màu.',
    'brand.wordmark.guide.aria':
      'Đường cơ sở, chiều cao x và chiều cao chữ hoa của logotype',
    'brand.wordmark.guide.cap': 'Chiều cao chữ hoa {n}',
    'brand.wordmark.guide.xh': 'Chiều cao x {n}',
    'brand.wordmark.guide.base': 'Đường cơ sở 0',
    'brand.wordmark.glyphs.title': 'Hình chữ',
    'brand.wordmark.glyphs.font.term': 'Kiểu chữ',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, kích thước quang học 72, độ đậm 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Khoảng cách chữ',
    'brand.wordmark.glyphs.spacing.desc':
      'Thu hẹp toàn bộ {n}/1000 em, cặp kerning theo phông chữ',
    'brand.wordmark.glyphs.delivery.term': 'Bàn giao',
    'brand.wordmark.glyphs.delivery.desc':
      'Toàn bộ chuyển thành đường viền vector, bên nhận không cần cài phông chữ',
    'brand.wordmark.glyphs.note':
      'Newsreader là kiểu chữ có chân dành cho việc đọc tin tức, do Production Type thiết kế cho Google Fonts, có trục kích thước quang học; logotype dùng cỡ lớn nhất là 72, nơi độ tương phản nét rõ hơn các phiên bản dùng cho văn bản. Nhờ dùng phông chữ mã nguồn mở, các trang fork mới có thể tái tạo logotype của riêng mình một cách hợp pháp.',
    'brand.wordmark.ratio.title': 'Tỷ lệ tổ hợp',
    'brand.wordmark.ratio.desc':
      'Lấy chiều cao chữ hoa X (chiều cao của chữ T) làm đơn vị, phóng to hay thu nhỏ đều không sai lệch.',
    'brand.wordmark.ratio.markHeight.term': 'Chiều cao logo',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, căn giữa theo chiều dọc so với chiều cao chữ hoa',
    'brand.wordmark.ratio.gap.term': 'Logo đến chữ',
    'brand.wordmark.ratio.clear.term': 'Khoảng trống an toàn',
    'brand.wordmark.ratio.clear.desc':
      '{n} X ở bốn phía, bên trong không đặt bất cứ thứ gì',
    'brand.wordmark.ratio.zh.term': 'Tiêu đề phụ tiếng Hoa',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, cỡ chữ {size} X, khoảng cách chữ 0.14 em, đường cơ sở nằm dưới đường cơ sở của chữ Taiwan {base} X, mép trái căn theo mép mực của chữ T',
    'brand.wordmark.ratio.min.term': 'Tối thiểu',
    'brand.wordmark.ratio.min.desc':
      'Chiều cao chữ hoa của tổ hợp {cap} px (cả tổ hợp cao khoảng {px} px); nhỏ hơn thì chỉ dùng logo',
    'brand.wordmark.lockups.title': 'Tổ hợp',
    'brand.wordmark.lockups.desc':
      'Tiêu đề phụ tiếng Hoa dùng ở những nơi người đọc có thể chưa biết Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'Giao diện dùng mực và giấy, Xanh Formosa chỉ làm điểm nhấn; gạch hoa majolica có riêng một bộ màu men.',
    'brand.color.primary.title': 'Màu chính',
    'brand.color.darkValue': 'Tối',
    'brand.color.token.paper.name': 'Giấy',
    'brand.color.token.paper.use': 'Màu nền trang',
    'brand.color.token.ink-1.name': 'Mực Kuroshio',
    'brand.color.token.ink-1.use': 'Tiêu đề, văn bản, logotype',
    'brand.color.token.brand.name': 'Xanh Formosa',
    'brand.color.token.brand.use':
      '.md, liên kết, khung tiêu điểm, hàng chí tuyến Bắc trong các hàng địa hình',
    'brand.color.token.signal.name': 'Hoa giấy',
    'brand.color.token.signal.use':
      'Mỗi trang một chỗ: đính chính, con số quan trọng nhất',
    'brand.color.token.paper-2.name': 'Giấy 2',
    'brand.color.token.paper-2.use': 'Thẻ, các khối xen kẽ',
    'brand.color.token.ink-2.name': 'Mực 2',
    'brand.color.token.ink-2.use': 'Văn bản phụ, chú thích',
    'brand.color.token.ink-3.name': 'Mực 3',
    'brand.color.token.ink-3.use': 'Chú thích hình, mốc thời gian',
    'brand.color.token.line.name': 'Đường kẻ',
    'brand.color.token.line.use': 'Khung viền, đường phân cách',
    'brand.color.token.ok.name': 'Tốt',
    'brand.color.token.ok.use': 'Đạt, đã xác minh',
    'brand.color.token.warn.name': 'Lưu ý',
    'brand.color.token.warn.use': 'Chờ xác nhận, quá hạn',
    'brand.color.token.bad.name': 'Nghiêm trọng',
    'brand.color.token.bad.use': 'Thất bại, liên kết hỏng',
    'brand.color.glaze.title': 'Màu men',
    'brand.color.glaze.desc':
      'Chỉ dùng trên gạch hoa majolica. Nền sáng dùng bộ thiết lập sáng, nền tối dùng bộ thiết lập tối; chữ, nút và liên kết của giao diện không dùng màu men.',
    'brand.color.glaze.note':
      'Màu men lấy từ các sắc đậm nhạt của Xanh Formosa và Hoa giấy, thêm trắng ngà và vàng kem; độ bão hòa thấp hơn bảng màu giao diện, để trông như men đã qua lửa. Công dụng của từng màu được ghi trong',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'Nền gạch so với nền trang {n}:1',
    'brand.color.area.title': 'Diện tích',
    'brand.color.area.desc':
      'Màu xanh lá có thể bị đọc thành màu của một đảng chính trị, và nguyên nhân nằm ở diện tích. Trên giao diện, Xanh Formosa không vượt quá 10% bố cục; gạch hoa majolica được dùng như một hình ảnh, màu men không dùng để phủ nền giao diện.',
    'brand.color.area.paper': 'Giấy {n}%',
    'brand.color.area.paper-2': 'Giấy 2 {n}%',
    'brand.color.area.ink-1': 'Mực {n}%',
    'brand.color.area.brand': 'Xanh {n}%',
    'brand.color.area.note':
      'Xanh Formosa là Formosan Green (Pantone 3295 C) trong bộ "Ba màu Đài Loan" của Bộ Văn hóa Đài Loan, do Tổng hội Văn hóa Quốc gia công bố năm 2007, cũng là màu của .md mà Taiwan.md vẫn luôn dùng. Hoa giấy lấy sắc hồng cánh sen thuộc dòng Đỏ Đài Loan trong cùng bộ ba màu ấy, một sắc màu mà không màu đảng phái phổ biến nào sử dụng.',
    'brand.color.secondary.title': 'Màu phụ',
    'brand.color.secondary.desc':
      'Màu trạng thái luôn đi kèm biểu tượng và chữ, không chỉ dựa vào màu sắc.',
    'brand.color.contrast.title': 'Độ tương phản',
    'brand.color.contrast.desc':
      'Ngưỡng là WCAG 4.5:1 cho văn bản thường. Để kiểm tra đầy đủ, hãy chạy',
    'brand.color.contrast.descEnd': '. Cả hai chế độ đều đạt.',
    'brand.color.data.title': 'Màu dữ liệu',
    'brand.color.data.desc':
      'Màu phân loại có thứ tự cố định, không lặp vòng. Biểu đồ phân tán và bản đồ luôn có nhãn trực tiếp, vì người mù màu đỏ–lục không phân biệt được Xanh giẻ cùi và Tím hoa xoan.',
    'brand.color.data.sequential': 'Tuần tự, 5 bậc',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'Kiểu chữ cơ bản đều là mã nguồn mở; trên trang web taiwan.md còn dùng thêm các phông chữ do justfont tài trợ.',
    'brand.type.base.title': 'Kiểu chữ cơ bản',
    'brand.type.base.desc':
      'Giấy phép mã nguồn mở SIL, các trang fork có sẵn mà không cần thiết lập. Chữ Hán theo dạng chữ chuẩn của Bộ Giáo dục Đài Loan.',
    'brand.type.base.latin': 'Tiêu đề Latin, logotype',
    'brand.type.base.zhTitle': 'Tiêu đề tiếng Hoa',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Giao diện, văn bản, tiêu đề phụ tiếng Hoa',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Chữ số, chú thích cuối trang, mã',
    'brand.type.web.title': 'Phông chữ trên trang web',
    'brand.type.web.desc':
      'justfont là nhà tài trợ phông chữ của Taiwan.md; giấy phép web chỉ áp dụng cho tên miền taiwan.md. Mỗi phông chữ đều có kiểu chữ cơ bản làm phương án dự phòng.',
    'brand.type.web.body': 'Văn bản · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Tiêu đề nhỏ · jf Lanyang Hei',
    'brand.type.web.quote': 'Trích dẫn · jf Lanyang Ming',
    'brand.type.web.headline': 'Tiêu đề bài viết · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} biểu tượng nét: độ dày nét 1.75, đầu nét bằng, góc nhọn; chỗ có diện tích thì vẽ bằng đường kẻ hàng, không tô đầy.',
    'brand.icons.grammar.title': 'Ngữ pháp',
    'brand.icons.grammar.aria': 'Sơ đồ lưới của biểu tượng',
    'brand.icons.grammar.grid.term': 'Lưới',
    'brand.icons.grammar.grid.desc':
      '24 ô, hình nằm trong 20 ô ở giữa; tọa độ dùng số nguyên và .5.',
    'brand.icons.grammar.rows.term': 'Đường kẻ hàng',
    'brand.icons.grammar.rows.desc':
      'Tối đa hai đường, cách nhau ít nhất 4 ô; các nét song song cách nhau ít nhất 3 ô.',
    'brand.icons.grammar.taiwan.term': 'Đài Loan',
    'brand.icons.grammar.taiwan.desc':
      'island được tính từ đường bờ biển, dùng cùng một chương trình với logo.',
    'brand.icons.grammar.color.term': 'Màu',
    'brand.icons.grammar.color.desc': 'Luôn là currentColor, theo màu chữ.',
    'brand.icons.grammar.a11y.term': 'Hỗ trợ tiếp cận',
    'brand.icons.grammar.a11y.desc':
      'Biểu tượng trang trí thêm aria-hidden; chỉ nút chỉ có biểu tượng mới thêm aria-label.',
    'brand.icons.grammar.names.term': 'Tên',
    'brand.icons.grammar.names.desc':
      'Một từ tiếng Anh viết thường, không đổi tên sau khi đã phát hành.',
    'brand.icons.group.category': 'Chuyên mục',
    'brand.icons.group.interface': 'Giao diện',
    'brand.icons.group.content': 'Nội dung',
    'brand.icons.group.count': '{n} biểu tượng',
    'brand.icons.sizes.title': 'Kích thước',
    'brand.icons.sizes.desc':
      'Emoji trên trang được thay bằng biểu tượng khi xây dựng trang, tổng cộng {n} cặp đối chiếu; bình luận của độc giả và quốc kỳ giữ nguyên.',
    'brand.icons.size.16': 'Thanh điều hướng, bảng, nhãn',
    'brand.icons.size.20': 'Trong dòng văn bản, nút',
    'brand.icons.size.24': 'Thẻ, các bước',
    'brand.icons.size.32': 'Ô chuyên mục, cạnh tiêu đề',
    'brand.icons.size.48': 'Tiêu đề lớn, trạng thái trống',
    'brand.icons.label.island': 'Đảo chính',
    'brand.icons.label.scroll': 'Lịch sử',
    'brand.icons.label.contour': 'Địa lý',
    'brand.icons.label.temple': 'Văn hóa',
    'brand.icons.label.bowl': 'Ẩm thực',
    'brand.icons.label.brush': 'Nghệ thuật',
    'brand.icons.label.music': 'Âm nhạc',
    'brand.icons.label.chip': 'Công nghệ',
    'brand.icons.label.leaf': 'Thiên nhiên',
    'brand.icons.label.person': 'Nhân vật',
    'brand.icons.label.community': 'Xã hội',
    'brand.icons.label.coins': 'Kinh tế',
    'brand.icons.label.scooter': 'Đời sống',
    'brand.icons.label.ballot': 'Chính trị',
    'brand.icons.label.search': 'Tìm kiếm',
    'brand.icons.label.arrow': 'Đi tới',
    'brand.icons.label.arrow-up': 'Lên',
    'brand.icons.label.arrow-down': 'Xuống',
    'brand.icons.label.chevron': 'Tiếp theo',
    'brand.icons.label.chevron-left': 'Trước đó',
    'brand.icons.label.chevron-down': 'Mở rộng',
    'brand.icons.label.chevron-up': 'Thu gọn',
    'brand.icons.label.external': 'Liên kết ngoài',
    'brand.icons.label.menu': 'Trình đơn',
    'brand.icons.label.check': 'Hoàn tất',
    'brand.icons.label.close': 'Đóng',
    'brand.icons.label.alert': 'Lưu ý',
    'brand.icons.label.info': 'Giải thích',
    'brand.icons.label.question': 'Câu hỏi',
    'brand.icons.label.ban': 'Cấm',
    'brand.icons.label.clock': 'Thời gian',
    'brand.icons.label.calendar': 'Ngày',
    'brand.icons.label.id': 'Giấy tờ tùy thân',
    'brand.icons.label.link': 'Liên kết',
    'brand.icons.label.refresh': 'Cập nhật',
    'brand.icons.label.copy': 'Sao chép',
    'brand.icons.label.share': 'Chia sẻ',
    'brand.icons.label.download': 'Tải về',
    'brand.icons.label.eye': 'Xem',
    'brand.icons.label.pin': 'Địa điểm',
    'brand.icons.label.flag': 'Đánh dấu',
    'brand.icons.label.mail': 'Thư',
    'brand.icons.label.comment': 'Bình luận',
    'brand.icons.label.language': 'Ngôn ngữ',
    'brand.icons.label.globe': 'Thế giới',
    'brand.icons.label.home': 'Trang chủ',
    'brand.icons.label.pen': 'Viết',
    'brand.icons.label.clip': 'Tệp đính kèm',
    'brand.icons.label.save': 'Lưu',
    'brand.icons.label.code': 'Mã',
    'brand.icons.label.branch': 'Nhánh',
    'brand.icons.label.commit': 'Lần commit',
    'brand.icons.label.play': 'Phát',
    'brand.icons.label.pause': 'Tạm dừng',
    'brand.icons.label.stop': 'Dừng',
    'brand.icons.label.volume': 'Đọc to',
    'brand.icons.label.type': 'Cỡ chữ',
    'brand.icons.label.sun': 'Sáng',
    'brand.icons.label.moon': 'Tối',
    'brand.icons.label.book': 'Sách',
    'brand.icons.label.archive': 'Tài liệu',
    'brand.icons.label.news': 'Tin bài',
    'brand.icons.label.chart': 'Dữ liệu',
    'brand.icons.label.map': 'Bản đồ',
    'brand.icons.label.mountain': 'Núi',
    'brand.icons.label.wave': 'Biển',
    'brand.icons.label.seed': 'Chồi non',
    'brand.icons.label.city': 'Thành phố',
    'brand.icons.label.civic': 'Cơ quan công quyền',
    'brand.icons.label.train': 'Giao thông',
    'brand.icons.label.lantern': 'Đèn lồng',
    'brand.icons.label.camera': 'Hình ảnh',
    'brand.icons.label.screen': 'Màn hình',
    'brand.icons.label.mic': 'Micrô',
    'brand.icons.label.headphones': 'Âm thanh',
    'brand.icons.label.art': 'Bảng màu',
    'brand.icons.label.cap': 'Học tập',
    'brand.icons.label.briefcase': 'Công việc',
    'brand.icons.label.medical': 'Y tế',
    'brand.icons.label.balance': 'So sánh',
    'brand.icons.label.heart': 'Yêu thích',
    'brand.icons.label.trophy': 'Thành tựu',
    'brand.icons.label.spark': 'Điểm nhấn',
    'brand.icons.label.shield': 'Bảo vệ',
    'brand.icons.label.tool': 'Công cụ',
    'brand.icons.label.network': 'Mạng lưới',
    'brand.icons.label.dna': 'Sinh thể',
    'brand.icons.label.bug': 'Báo lỗi',
    'brand.icons.label.door': 'Lối vào',
    'brand.icons.label.dice': 'Ngẫu nhiên',
    'brand.icons.label.plug': 'Kết nối',
    'brand.icons.label.antenna': 'Tín hiệu',
    'brand.icons.label.flame': 'Thịnh hành',
    'brand.icons.label.brain': 'Ý thức',
    'brand.icons.label.bone': 'Bộ xương',
    'brand.icons.label.lungs': 'Hô hấp',
    'brand.icons.label.petri': 'Nuôi cấy',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Gạch hoa majolica được ghép từng viên thành tường; các hàng địa hình của đảo chính và dải gen của bài viết là hai loại hình đồ họa còn lại.',
    'brand.graphics.wall.title': 'Tường gạch hoa',
    'brand.graphics.wall.desc':
      'Góc của bốn viên gạch hợp lại thành một bông hoa ở chỗ chúng gặp nhau. Viên gạch logo nằm lẫn trong tường, theo cùng một bộ quy tắc với các viên khác.',
    'brand.graphics.wall.alt': 'Tường gạch hoa majolica {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Quy cách',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} viên, {kinds} hoa văn',
    'brand.graphics.wall.useIn':
      'Mảng lớn ở trang chủ và trang chuyên mục, bìa bài thuyết trình, phông nền sự kiện',
    'brand.graphics.wall.notIn':
      'Phần thân bài viết; cũng không thu nhỏ đến mức không còn nhận ra từng viên gạch',
    'brand.graphics.close.alt': 'Tường gạch hoa majolica nhìn gần',
    'brand.graphics.close.caption':
      'Tường gạch hoa nhìn gần: góc của bốn viên gạch hợp thành một bông hoa ở chỗ gặp nhau',
    'brand.graphics.mold.title': 'Một khuôn, đổi men',
    'brand.graphics.mold.desc':
      'Cùng một khuôn mà đổi men, là thành một viên gạch khác.',
    'brand.graphics.mold.alt': 'Cùng một khuôn với tám loại men',
    'brand.graphics.macro.alt': 'Mặt men của gạch hoa majolica nhìn gần',
    'brand.graphics.macro.caption':
      'Nung xong: men đọng dày ở mép đường gờ, mặt phẳng gợn nhẹ, có một ít khuyết điểm của lần nung bình thường',
    'brand.graphics.ridge.title': 'Hàng địa hình',
    'brand.graphics.ridge.desc':
      'Đảo chính Đài Loan được cắt thành {n} hàng, nâng lên theo độ cao thực; hàng nằm trên chí tuyến Bắc dùng Xanh Formosa.',
    'brand.graphics.ridge.history':
      'Logo "Đảo Dòng Kẻ" của v2 chính là hình này đặt phẳng. Từ v3, logo luôn là gạch hoa majolica; Đảo Dòng Kẻ chỉ còn được dùng như một hình đồ họa.',
    'brand.graphics.ridge.flat.aria': 'Logo Taiwan.md: Đảo Dòng Kẻ',
    'brand.graphics.ridge.raised.aria':
      'Hàng địa hình: đảo chính Đài Loan gồm {n} hàng, nâng lên theo độ cao thực',
    'brand.graphics.ridge.flat.label': 'Đặt phẳng',
    'brand.graphics.ridge.flat.text': 'Đảo Dòng Kẻ, {n} hàng',
    'brand.graphics.ridge.raised.label': 'Nâng lên',
    'brand.graphics.ridge.raised.text':
      'Hàng địa hình, {n} hàng, độ cao của mỗi điểm lấy từ độ cao thực',
    'brand.graphics.ridge.useIn':
      'Trang dữ liệu, trang bản đồ, những nơi cần nói về địa hình Đài Loan',
    'brand.graphics.ridge.notIn':
      'Phần thân bài viết; cũng không dùng làm hoa văn nền phủ kín cả mặt',
    'brand.graphics.ridge.lift.term': 'Độ nâng',
    'brand.graphics.ridge.lift.desc':
      'Điểm cao nhất không vượt quá 15% chiều cao bố cục',
    'brand.graphics.genes.title': 'Dải gen',
    'brand.graphics.genes.desc':
      'Lấy một hàng điểm ảnh từ ảnh bìa của thẻ bài viết rồi kéo dãn thành dải màu; mọi màu đều đến từ chính bài viết. Ý tưởng lấy từ dải gen trong cẩm nang nhận diện CHEYUWU 2023.',
    'brand.graphics.genes.owl': 'Cú Mồi Vàng',
    'brand.graphics.genes.taiwania': 'Ỷ Thiên Kiếm bên dòng Đại An Khê',
    'brand.graphics.genes.typhoon': 'Bão',
    'brand.graphics.genes.nightMarket': 'Văn hóa chợ đêm',
    'brand.graphics.genes.soySauce': 'Nước tương Đài Loan',
    'brand.graphics.genes.breakfast': 'Văn hóa bữa sáng Đài Loan',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'Mười ba chủ đề lớn, mỗi chủ đề nung một viên gạch. Tâm gạch vẽ mô-típ của chủ đề đó, bốn góc và bốn cạnh giống với các viên gạch trên tường, nên khi ghép mười ba viên lại với nhau, hoa góc vẫn nở trọn vẹn.',
    'brand.categories.set.title': 'Mười ba viên',
    'brand.categories.set.redrawn':
      '{names} đã được vẽ lại theo cách vẽ của gạch hoa majolica thật; {n} viên được đánh dấu "Vòng đầu" sẽ được vẽ lại theo cùng cách đó.',
    'brand.categories.set.all':
      'Cả mười ba viên đều được vẽ theo cách vẽ của gạch hoa majolica thật: chủ thể vẽ lớn, chồng lên nhau, mỗi mảng màu đều được đường gờ nổi bao quanh.',
    'brand.categories.firstRound': 'Vòng đầu',
    'brand.categories.tile.alt': 'Gạch chủ đề {name}: {motif}, men {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Cách vẽ',
    'brand.categories.method.desc':
      'Vẽ theo gạch hoa majolica bán trên thị trường Đài Loan thời kỳ Nhật trị; xem gạch thật trước rồi mới đặt bút.',
    'brand.categories.method.rule.1':
      'Tìm mẫu thật trước: với đề tài gạch hoa thật từng vẽ, theo bố cục và nét vẽ của nó; với đề tài gạch thật không có (ví dụ công nghệ, chính trị), giữ đề tài của vòng đầu và vẽ theo cùng một cách.',
    'brand.categories.method.rule.2':
      'Chủ thể vẽ lớn, chồng lên nhau, không trôi nổi riêng lẻ trên nền.',
    'brand.categories.method.rule.3':
      'Trong hình khối có chuyển sắc và vân: quả đào loang từ đỏ son sang xanh nhạt, mỗi ô của quả dứa có một nét men bóng.',
    'brand.categories.method.rule.4':
      'Lá nửa đậm nửa nhạt, ngăn cách bởi một đường gân ở giữa.',
    'brand.categories.method.rule.5':
      'Mỗi mảng màu đều được đường gờ nổi bao quanh. Đường gờ chỉ có hai độ dày: đường viền ngoài dày bằng hoa góc, đường phân chia bên trong mảnh hơn một bậc; vật ở phía trước che đường gờ của vật phía sau.',
    'brand.categories.method.rule.6':
      'Chi tiết dùng mảng màu, không dùng nét mảnh: vân trên cánh hoa, màu vẽ, hạt cườm, nút dây đều là từng mảng men riêng.',
    'brand.categories.method.center.term': 'Tâm gạch',
    'brand.categories.method.center.desc':
      'Mỗi viên một chủ đề. Mô-típ được vẽ trong vùng hình chữ thập (bốn góc dành cho hoa góc, trung điểm bốn cạnh dành cho nụ hoa), trọng tâm lệch khỏi tâm gạch không quá 2% theo mọi hướng',
    'brand.categories.method.glaze.term': 'Màu men',
    'brand.categories.method.glaze.desc':
      'Tạm dùng sáu loại men: địa lý và thiên nhiên dùng Keo Đài Loan, lịch sử và chính trị dùng Gạch đỏ, xã hội và nhân vật dùng Giẻ cùi lam, ẩm thực và đời sống dùng Vàng kem, nghệ thuật, âm nhạc, văn hóa dùng Hoa giấy, kinh tế và công nghệ dùng Xoan. Cách chia vẫn chưa chốt',
    'brand.categories.method.useIn':
      'Mười ba chủ đề lớn ở trang chủ (bố cục vẫn đang thử nghiệm)',
    'brand.categories.method.details.term': 'Chi tiết',
    'brand.categories.method.details.desc':
      ': nguyên tắc vẽ và kinh nghiệm, kèm công cụ kiểm tra trọng tâm',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      'Góc vuông, nét mảnh, khoảng trắng; nói chuyện như đang giới thiệu Đài Loan với một người bạn.',
    'brand.layout.measure.title': 'Khổ nội dung',
    'brand.layout.measure.desc': 'Giá trị nằm trong',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Trang chủ, Giới thiệu, Nhật ký',
    'brand.layout.measure.article': 'Bài viết hai cột',
    'brand.layout.measure.wide': 'Danh sách, dữ liệu, dòng thời gian',
    'brand.layout.spacing.term': 'Khoảng cách',
    'brand.layout.spacing.desc': 'Năm bậc 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Bo góc',
    'brand.layout.radius.desc':
      'Logo và các hàng giữ góc vuông; thẻ 8 px; nhãn 16 px; ảnh không bo góc',
    'brand.layout.shadow.term': 'Đổ bóng',
    'brand.layout.shadow.desc':
      'Chỉ dành cho trình đơn và cửa sổ bật lên nổi trên nội dung; thẻ dùng đường kẻ 1 px',
    'brand.layout.voice.title': 'Giọng văn',
    'brand.layout.voice.desc':
      'Có thể có lập trường, nhưng phải có bằng chứng. Nguyên tắc tiết chế khi viết nằm ở MANIFESTO §11.',
    'brand.layout.voice.yes': 'Nói thế này',
    'brand.layout.voice.no': 'Không nói thế này',
    'brand.layout.voice.yes.1':
      'Năm 1988, một nhiếp ảnh gia vác máy bước vào những ruộng muối ở Vân Lâm.',
    'brand.layout.voice.no.1':
      'Chào mừng đến với Đài Loan, hòn đảo báu xinh đẹp, hãy cùng nhau khám phá…',
    'brand.layout.voice.yes.2':
      'Một cặp cú mồi vàng cần sáu cây số dòng suối mới nuôi sống được.',
    'brand.layout.voice.no.2':
      'Không ngừng hoàn thiện để kiến tạo một hệ sinh thái tri thức tốt đẹp hơn.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Mỗi trích dẫn có một mức, mỗi bài có một điểm nguồn. Mức được đánh dấu cùng lúc bằng màu, ký hiệu và chữ, để vẫn đọc được khi thiếu một trong ba.',
    'brand.sources.grades.title': 'Bốn mức',
    'brand.sources.grades.desc':
      'Một họ màu xanh lá từ đậm đến nhạt, để người mù màu vẫn phân biệt các mức qua độ sáng. Chữ luôn dùng màu mực và đạt WCAG AA. Định nghĩa theo bảng xếp hạng trong SOURCES.md.',
    'brand.sources.col.sample': 'Mẫu',
    'brand.sources.col.glyph': 'Ký hiệu',
    'brand.sources.col.color': 'Màu (sáng / tối)',
    'brand.sources.col.def': 'Định nghĩa',
    'brand.sources.glyph.h': 'Ba vạch đặc',
    'brand.sources.glyph.m': 'Hai vạch đặc',
    'brand.sources.glyph.l': 'Một vạch đặc',
    'brand.sources.glyph.u': 'Ba vạch rỗng, viền nét đứt',
    'brand.sources.unrated.title': 'Chưa xếp hạng khác Thấp ở đâu',
    'brand.sources.unrated.desc':
      'Thấp là đánh giá đã có: blog cá nhân, bài đăng lại và trang không rõ ai chịu trách nhiệm. Chưa xếp hạng nghĩa là bảng chưa có trang đó. Tạm thời được tính trọng số như Thấp, nhưng trang không được gắn nhãn Thấp, nên dùng vạch rỗng và viền nét đứt thay cho một vạch đặc.',
    'brand.sources.score.title': 'Điểm nguồn',
    'brand.sources.score.desc':
      'Khung tóm tắt lấy điểm số làm điểm nhấn; thanh tỉ lệ bên cạnh cho thấy thành phần, và mục "Cách xếp hạng nguồn" mở ra mỗi mức một dòng. Quy tắc tính và lưu ý đặt ở cuối bằng chữ nhỏ.',
    'brand.sources.score.color':
      'Điểm số luôn dùng màu mực, không đổi màu theo khoảng. Điểm là bản tóm tắt thành phần; tô đỏ, vàng, xanh sẽ bị đọc như một phán quyết. Muốn biết con số từ đâu ra, hãy xem thanh tỉ lệ.',
    'brand.sources.use.title': 'Cách dùng',
    'brand.sources.use.1':
      'Danh sách tài liệu tham khảo: một nhãn có viền ở đầu mỗi chú thích.',
    'brand.sources.use.2':
      'Khung tóm tắt: số đếm không viền cạnh thanh tỉ lệ, nhãn có viền trong phần chú giải.',
    'brand.sources.use.3':
      'Thẻ chú thích khi rê chuột: nhãn chuyển lên dòng trên cùng của thẻ, tiêu đề nguồn giữ nguyên vẹn.',
    'brand.sources.use.code.before': 'Cả ba nơi đều gọi cùng một thành phần, ',
    'brand.sources.use.code.after': '; không viết tay nhãn.',
    'brand.sources.dont.title': 'Đừng làm thế này',
    'brand.sources.dont.color.title': 'Chỉ dùng màu',
    'brand.sources.dont.color.desc':
      'Bỏ ký hiệu và chữ, người mù màu không phân biệt được các mức.',
    'brand.sources.dont.traffic.title': 'Tô điểm theo đèn giao thông',
    'brand.sources.dont.traffic.desc':
      'Điểm là bản tóm tắt thành phần; tô màu sẽ bị đọc như phán quyết.',
    'brand.sources.dont.bare.title': 'Chữ trơn dính vào tiêu đề',
    'brand.sources.dont.bare.desc':
      'Hiển thị mức bằng thành phần để thẻ rê chuột có thể chuyển nó đi.',
    'brand.sources.dont.alarm.title':
      'Vẽ Thấp hay Chưa xếp hạng thành cảnh báo',
    'brand.sources.dont.alarm.desc':
      'Thấp là một loại nguồn, Chưa xếp hạng là chưa đánh giá; cả hai đều không có nghĩa bài viết sai.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Gạch nhỏ hơn 64 px thì dùng bản tô phẳng; mảng lớn giao cho tường gạch hoa; logo và chữ luôn đặt trên nền trơn.',
    'brand.apps.web.title': 'Trang web',
    'brand.apps.web.desc':
      'Viên gạch ở đầu trang chỉ 22 px, nên dùng bản tô phẳng. Mảng lớn của trang chủ giao cho tường gạch hoa; tiêu đề đặt trên nền giấy bên dưới tường, không đè lên tường.',
    'brand.apps.web.home.label': 'Trang chủ',
    'brand.apps.web.home.text':
      'Tường gạch hoa tràn toàn chiều ngang, cao khoảng một phần ba màn hình đầu; tiêu đề và nút nằm trên nền giấy bên dưới tường',
    'brand.apps.web.header.label': 'Đầu trang, kích thước thực',
    'brand.apps.web.header.text':
      'Chiều cao chữ hoa của tổ hợp 13 px, gạch 22 px dùng bản tô phẳng; ở chế độ tối chuyển sang bản tô phẳng tối',
    'brand.apps.web.card.label': 'Thẻ bài viết',
    'brand.apps.web.card.text':
      'Ảnh bìa và dải gen, không đặt gạch hoa majolica: màu của chính bài viết được ưu tiên',
    'brand.apps.share.title': 'Chia sẻ',
    'brand.apps.share.desc':
      'Ảnh chia sẻ cần để viên gạch đủ lớn cho thấy rõ hoa: chiều cao chữ hoa của tổ hợp ít nhất 38 px, gạch từ 64 px trở lên, dùng bản kết xuất.',
    'brand.apps.share.og.label': 'Ảnh chia sẻ OG',
    'brand.apps.share.og.text': '1200 × 630, tường tràn ra mép phải',
    'brand.apps.share.spore.label': 'Bài đăng mạng xã hội (bào tử), ảnh vuông',
    'brand.apps.share.spore.text': '1080 × 1080, tường ở trên, chữ ở dưới',
    'brand.apps.devices.title': 'Ứng dụng và thẻ trình duyệt',
    'brand.apps.devices.desc':
      'Biểu tượng ứng dụng chính là toàn bộ viên gạch, không thêm màu nền; thẻ trình duyệt dùng bản cố định 16 px.',
    'brand.apps.devices.appLight.alt': 'Biểu tượng ứng dụng, sáng',
    'brand.apps.devices.appDark.alt': 'Biểu tượng ứng dụng, tối',
    'brand.apps.devices.homeLight': 'Màn hình chính, sáng',
    'brand.apps.devices.homeDark': 'Màn hình chính, tối',
    'brand.apps.devices.tabs.label':
      'Thẻ trình duyệt và các cỡ biểu tượng, kích thước thực',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 bản kết xuất, 32 tô phẳng, 16 cố định',
    'brand.apps.print.title': 'Thuyết trình và in ấn',
    'brand.apps.print.desc':
      'Bìa bài thuyết trình lấy tường làm nền, nội dung đặt trên một tấm thẻ giấy; nhãn dán cắt theo mép ngoài của viên gạch, chừa một viền trắng.',
    'brand.apps.print.slide.label': 'Bìa bài thuyết trình',
    'brand.apps.print.stickerLight.alt': 'Nhãn dán, sáng',
    'brand.apps.print.stickerDark.alt': 'Nhãn dán, tối',
    'brand.apps.print.sticker.label': 'Nhãn dán',
    'brand.apps.print.sticker.text': 'Cắt khuôn theo mép gạch, viền trắng 3 mm',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'Nội dung theo CC BY-SA 4.0, mã nguồn theo MIT, tài nguyên nhận diện cũng mở như vậy; riêng cái tên Taiwan.md thì cần hỏi trước.',
    'brand.use.rights.title': 'Ai được dùng, dùng thế nào',
    'brand.use.free.title': 'Không cần hỏi',
    'brand.use.free.1':
      'Nhắc đến Taiwan.md trong tin bài, bình luận, giảng dạy, nghiên cứu',
    'brand.use.free.2':
      'Nút, huy hiệu, trang thuyết trình liên kết đến taiwan.md',
    'brand.use.free.3': 'Dùng nguyên trạng các tệp trong mục Tải về',
    'brand.use.free.4': 'Biểu tượng nét (MIT)',
    'brand.use.credit.title': 'Ghi nguồn',
    'brand.use.credit.1':
      'Trang fork dùng lại bố cục, biểu tượng, cách tạo hàng địa hình',
    'brand.use.credit.2':
      'Ghi "Built on Taiwan.md" ở chân trang hoặc README và liên kết trở lại',
    'brand.use.ask.title': 'Cần hỏi trước',
    'brand.use.ask.1': 'Ngụ ý là chính thức, được bảo chứng hoặc hợp tác',
    'brand.use.ask.2': 'Hàng hóa, gây quỹ, bầu cử hoặc tuyên truyền chính trị',
    'brand.use.ask.3': 'Sau khi sửa đổi vẫn mang tên Taiwan.md',
    'brand.use.ask.4':
      'Dùng trình tạo gạch hoa hoặc hình gạch hoa bên ngoài Taiwan.md, kể cả các trang fork và sản phẩm thương mại',
    'brand.use.ask.tile.before':
      'Trình tạo gạch hoa và hình gạch hoa: trước hết hãy liên hệ tác giả Che-Yu Wu qua',
    'brand.use.ask.tile.after': '(giấy phép: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Tên Taiwan.md và các cách sử dụng thương hiệu khác:',
    'brand.use.forkbar.title': 'Thanh ghi nguồn cho bản fork',
    'brand.use.forkbar.desc':
      'Dành cho các trang fork, đặt ở trên cùng hoặc ở chân trang. Muốn dùng trình tạo gạch hoa để làm logo của riêng mình, hãy xin phép tác giả Che-Yu Wu trước (cheyuwu.com).',
    'brand.use.forkbar.before':
      'Japan.md lấy kiến trúc kho tri thức mã nguồn mở của',
    'brand.use.forkbar.after': 'làm nền tảng',
    'brand.use.misuse.title': 'Cách dùng sai',
    'brand.use.misuse.glaze.title': 'Dùng màu men ngoài bảng',
    'brand.use.misuse.glaze.desc':
      'Màu men chỉ chọn từ hai bộ thiết lập và tám loại men của ngữ pháp.',
    'brand.use.misuse.stretch.title': 'Kéo giãn hoặc ép dẹt',
    'brand.use.misuse.stretch.desc': 'Gạch hoa là hình vuông.',
    'brand.use.misuse.rotate.title': 'Xoay',
    'brand.use.misuse.rotate.desc': 'Hòn đảo luôn hướng bắc lên trên.',
    'brand.use.misuse.dark.title': 'Đặt bộ thiết lập sáng trên nền tối',
    'brand.use.misuse.dark.desc':
      'Nền gạch màu xanh chai mất đường viền trên nền tối; nền tối hãy dùng bộ thiết lập tối.',
    'brand.use.misuse.flat.title': 'Dùng bản tô phẳng ở kích thước lớn',
    'brand.use.misuse.flat.desc':
      'Bản tô phẳng chỉ dùng từ 32 px trở xuống; từ 64 px trở lên dùng bản kết xuất.',
    'brand.use.misuse.crop.title': 'Cắt mất hoa ở bốn góc',
    'brand.use.misuse.crop.desc':
      'Mỗi góc là một phần tư bông hoa; cắt đi thì không ghép thành tường được nữa.',
    'brand.use.misuse.flag.title': 'Dùng quốc kỳ thay cho logo',
    'brand.use.misuse.flag.desc':
      'Taiwan.md không phải chính phủ, cũng không phải đảng phái chính trị.',
    'brand.use.misuse.photo.title': 'Đặt thẳng lên ảnh chụp',
    'brand.use.misuse.photo.desc':
      'Gạch hoa đặt trên nền trơn, chừa khoảng trống xung quanh.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'Mặc định gửi ra ngoài hai tệp PNG "Logo, sáng" và "Logo, tối". Tệp vector không có chất liệu men, dùng cho in ấn và cắt.',
    'brand.downloads.render.title': 'Logo, bản kết xuất',
    'brand.downloads.render.note':
      'Từ 64 px trở lên dùng bộ này, PNG nền trong suốt.',
    'brand.downloads.render.light': 'Logo, sáng {n}',
    'brand.downloads.render.dark': 'Logo, tối {n}',
    'brand.downloads.vector.title': 'Logo, vector',
    'brand.downloads.vector.note':
      'Dùng cho in ấn và cắt laser; không có chất liệu men.',
    'brand.downloads.vector.light': 'Vector, sáng',
    'brand.downloads.vector.dark': 'Vector, tối',
    'brand.downloads.vector.mono': 'Vector, đơn sắc',
    'brand.downloads.vector.wordmark': 'Logotype',
    'brand.downloads.small.title': 'Kích thước nhỏ',
    'brand.downloads.small.note': '32 px tô phẳng, 16 px bản cố định.',
    'brand.downloads.small.light': '{n} px, sáng',
    'brand.downloads.small.dark': '{n} px, tối',
    'brand.downloads.wall.title': 'Tường gạch hoa và màu sắc',
    'brand.downloads.wall.wall': 'Tường gạch hoa 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Token màu men',
    'brand.downloads.wall.uiTokens': 'Token màu giao diện',
    'brand.downloads.ridge.title': 'Hàng địa hình',
    'brand.downloads.ridge.note':
      'Yếu tố đồ họa, dùng cho trang dữ liệu và trang bản đồ. Logo Đảo Dòng Kẻ của v2 đã ngừng sử dụng.',
    'brand.downloads.ridge.light': 'Hàng địa hình, nền sáng',
    'brand.downloads.ridge.dark': 'Hàng địa hình, nền tối',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'Logo đổi thành gạch hoa majolica: đảo chính Đài Loan đặt ở giữa, vân rạn ba màu, mỗi góc một phần tư bông hồng. Thêm hai bộ thiết lập màu men, hình ảnh chủ đạo biến thiên và tường gạch hoa; hình kết xuất được nung sẵn rồi mới đưa lên trang. Logo Đảo Dòng Kẻ ngừng sử dụng, được giữ lại làm yếu tố đồ họa (hàng địa hình).',
    'brand.colophon.v2_2':
      'Logotype đổi sang một họ chữ Newsreader duy nhất, tiêu đề phụ tiếng Hoa đổi sang Source Han Sans, logo đổi thành {n} hàng.',
    'brand.colophon.v2_0':
      'Logo Đảo Dòng Kẻ, token màu cho hai chế độ, biểu tượng nét, cẩm nang này.',
    'brand.colophon.v1_0':
      'Logo ở đầu trang lần đầu được tách thành tài sản có thể bàn giao.',
    'brand.colophon.credits.before':
      'Phương pháp tham khảo hệ thống nhận diện của kho tri thức ICID thuộc Đại học Quốc lập Thành Công (NCKU) và cẩm nang nhận diện CHEYUWU 2023. Nghiên cứu thiết kế: ',
    'brand.colophon.credits.mid': '. Mã nguồn và giấy phép phông chữ: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'Nền men',
    'brand.data.role.tile-island': 'Thân đảo',
    'brand.data.role.tile-island2': 'Màu thứ hai của đảo',
    'brand.data.role.tile-petal': 'Cánh hoa',
    'brand.data.role.tile-petal2': 'Vòng ngoài nhụy hoa',
    'brand.data.role.tile-core': 'Nhụy hoa',
    'brand.data.role.tile-leaf': 'Lá',
    'brand.data.role.tile-line': 'Đường gờ nổi',
    'brand.data.corner.rose': 'hoa hồng',
    'brand.data.corner.fan': 'quạt tròn',
    'brand.data.corner.round-petal': 'cánh tròn',
    'brand.data.corner.cross-leaf': 'lá chữ thập',
    'brand.data.fill.two-tone': 'hai màu',
    'brand.data.fill.scale': 'vảy',
    'brand.data.fill.vein': 'gân',
    'brand.data.fill.crackle': 'rạn',
    'brand.data.glaze.mark-light': 'Logo, sáng',
    'brand.data.glaze.mark-dark': 'Logo, tối',
    'brand.data.glaze.magpie': 'Giẻ cùi lam',
    'brand.data.glaze.brick': 'Gạch đỏ',
    'brand.data.glaze.bougainvillea': 'Hoa giấy',
    'brand.data.glaze.acacia': 'Keo Đài Loan',
    'brand.data.glaze.cream': 'Vàng kem',
    'brand.data.glaze.chinaberry': 'Xoan',
    'brand.data.motif.history': 'Cuộn thư',
    'brand.data.motif.geography': 'Đường đồng mức (núi)',
    'brand.data.motif.culture': 'Đền miếu',
    'brand.data.motif.food': 'Dứa, đào, chuối',
    'brand.data.motif.art': 'Bảng màu',
    'brand.data.motif.music': 'Đàn nguyệt',
    'brand.data.motif.technology': 'Chip, lan hồ điệp',
    'brand.data.motif.nature': 'Hoa bách hợp Đài Loan',
    'brand.data.motif.people': 'Phù điêu khuôn mặt nghiêng',
    'brand.data.motif.society': 'Quây thành vòng tròn',
    'brand.data.motif.economy': 'Tiền cổ',
    'brand.data.motif.lifestyle': 'Xe máy',
    'brand.data.motif.politics': 'Thùng phiếu',
    'brand.data.datacolor.formosan-green': 'Xanh Formosa',
    'brand.data.datacolor.magpie-blue': 'Xanh giẻ cùi',
    'brand.data.datacolor.bougainvillea': 'Hoa giấy',
    'brand.data.datacolor.acacia-green': 'Xanh keo Đài Loan',
    'brand.data.datacolor.chinaberry-purple': 'Tím hoa xoan',
    'brand.data.datacolor.brick-orange': 'Cam gạch',
  },
} as const;
