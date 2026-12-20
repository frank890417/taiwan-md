---
title: 'Taihu: Cari Sumber Sejarah Terlebih Dahulu, Baru Jawab Pertanyaan Humaniora Taiwan'
description: 'Pada 9 Desember 2026, tim lintas universitas dari Universitas Nasional Taiwan merilis sistem Taihu. Dipimpin oleh Ye Su-ling, proyek ini melibatkan peneliti dari Universitas Nasional Taiwan, Universitas Central, dan Universitas Normal Taiwan yang dikembangkan selama sekitar tiga tahun. Sistem ini menghubungkan enam belas basis data humaniora berlisensi untuk menggunakan Retrieval-Augmented Generation (RAG) guna menemukan dokumen asli terlebih dahulu, kemudian menyusun jawaban lengkap dengan sumber dan verifikasi kalimat demi kalimat, sehingga setiap jawaban dapat merujuk kembali ke sumber sejarah. Tim juga merencanakan kerja sama dengan Museum Sejarah Nasional Taiwan untuk mengintegrasikan teknologi generatif pengetahuan ke dalam National Cultural Memory Bank, dan dijadwalkan akan dioperasikan oleh Museum Peringatan 100 Tahun Universitas Nasional Taiwan pada tahun 2028.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Kecerdasan Buatan',
    'Humaniora Digital',
    'Penelitian Sejarah',
    'Retrieval-Augmented Generation',
    'Humaniora Taiwan',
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
translatedAt: '2026-12-18T14:37:29.991820+00:00'
---

> **Ringkasan 30 Detik:** TAIHU adalah sistem eksplorasi pengetahuan humaniora Taiwan yang dikembangkan oleh tim lintas universitas di Taiwan. Sistem ini menghubungkan sumber sejarah yang tersebar di berbagai lembaga arsip ke dalam antarmuka percakapan, memungkinkan pengguna mengajukan pertanyaan dalam bahasa alami, lalu menyusun jawaban menggunakan teknologi _Retrieval-Augmented Generation_ (RAG). Setiap paragraf jawaban mencantumkan sumbernya, sehingga pengguna dapat memverifikasi apakah kalimat tersebut didukung oleh dokumen asli. [^1] [^2]

## Satu Pertanyaan, Menjelajahi Enam Belas Basis Data

Pada 9 Desember 2026, National Taiwan University (NTU) meluncurkan sistem TAIHU. Proyek ini dipimpin oleh Profesor Yeh Su-ling dari Departemen Psikologi NTU sekaligus Dekan Fakultas Sains NTU, dengan melibatkan peneliti humaniora, kecerdasan buatan, dan psikologi dari NTU, Chung Yuan Christian University (CYCU), dan National Taiwan Normal University (NTNU). [^8] [^10]

Nama bahasa Inggris "TAIHU" merupakan singkatan dari _TAIwan HUmanities Conversational AI Knowledge Discovery System_. Nama bahasa Mandarinnya meminjam karakter "鵠" (_hú_) dari kata "鴻鵠" (_hónghú_), yang merujuk pada pepatah "Bagaimana mungkin burung pipit memahami cita-cita burung angsa (_yan que an zhi hong hu zhi zhi_)". Ini juga menjelaskan fungsi sistem dengan jelas: berangkat dari pertanyaan sehari-hari untuk menelusuri cakrawala pengetahuan humaniora Taiwan yang luas. [^1] [^4]

Mesin pencari biasa membawa pengguna ke halaman hasil pencarian. TAIHU ingin menangani kesulitan lain: data sejarah Taiwan tersebar di berbagai lembaga dengan format data, antarmuka pencarian, dan ambang batas penggunaan yang berbeda-beda. Pengguna dapat menanyakan nama tempat, tokoh, atau peristiwa dalam satu antarmuka percakapan yang sama, lalu kembali ke data asli untuk melihat konteksnya. [^1] [^5]

> 📝 **Catatan Kurator:** Bagian paling menarik dari TAIHU adalah kemampuannya membawa AI yang "menjawab seperti manusia" kembali ke kebiasaan penelitian humaniora yang berfokus pada "di mana buktinya".

Saat ini, data kerja sama yang dipublikasikan mencakup _Gazette of Taiwan Provincial Assembly_, _Administrative Archives of Taiwan during Ming and Qing Dynasties_, _Taiwan Daily News (Hanwen)_, _Journal of Zeelandia_, _National Digital Memory Bank_, dan Layanan Informasi Nama Tempat. Halaman kumpulan data resmi juga mencantumkan catatan sejarah lokal (_fangzhi_), arsip Danxin, ensiklopedia arsip Kantor Gubernur Jenderal Taiwan, salinan prasasti kuno Taiwan, serta kamus artefak budaya rakyat Taiwan. [^6]

Melansir laporan _Taipei Times_, tim menyatakan bahwa sistem ini mengintegrasikan 16 basis data berlisensi, di mana sebagian sumber sejarahnya sulit ditemukan melalui pencarian internet biasa. Data tersebut mencakup periode pemerintahan Belanda, periode Zheng Chenggong, periode Dinasti Qing, periode penjajahan Jepang, hingga masyarakat pasca-perang. [^4]

## "Cari Dulu, Baru Menjawab" adalah Intinya

TAIHU menggunakan teknologi _Retrieval-Augmented Generation_ (RAG). Setelah pengguna mengirimkan pertanyaan, sistem terlebih dahulu mencari teks yang relevan dari data humaniora yang ditentukan, kemudian menyerahkan hasil pencarian tersebut kepada model bahasa untuk disusun menjadi jawaban. Urutan ini berbeda dengan model yang hanya mengandalkan memori internalnya untuk menghasilkan jawaban. [^1] [^2]

Jawaban akan mencantumkan sumber di samping paragraf. Pengguna dapat melihat pratinjau data asli, membaca teks lengkap, atau meminta sistem melakukan verifikasi lebih lanjut. Fungsi verifikasi akan menandai setiap kalimat apakah didukung oleh data atau tidak, serta menampilkan sumber dan proses penalaran yang sesuai. [^1]

Pengguna dapat menentukan kumpulan data yang ingin dicari; jika tidak ditentukan, sistem akan memilih sumber yang relevan secara otomatis dari 17 set data. Laporan media menyebutkan 16 basis data berlisensi, sementara halaman pengenalan sistem menyebutkan 17 set; perbedaan angka ini berasal dari halaman yang berbeda. Penjelasan resmi menyatakan bahwa sistem juga dapat menambahkan pencarian internet, namun cakupan pencariannya dibatasi pada situs akademik, pemerintah, berita, dan sejarah Taiwan yang telah disaring. [^1]

Setelah jawaban selesai, TAIHU dapat menyusun konten menjadi peta pikiran (_mind map_) untuk membantu pengguna melihat hubungan antara tokoh, peristiwa, dan lokasi. Sistem juga akan mengajukan pertanyaan lanjutan, menjadikan satu pencarian sebagai pintu masuk menuju pertanyaan penelitian berikutnya. [^1] [^2]

Pengguna tetap harus kembali membaca sumber sejarah. TAIHU mempersingkat waktu pencarian data tahap pertama, memungkinkan pengguna membentuk kerangka tema terlebih dahulu sebelum kembali ke dokumen asli untuk pembacaan mendalam. Publikasi dari _National Science and Technology Council_ (NSTC) juga memposisikan TAIHU sebagai alat bantu pra-penelitian: peneliti dapat memahami konteks terlebih dahulu, baru kemudian melakukan pembacaan mendetail di masing-masing basis data. [^2]

## Tiga Tahun Pengembangan: Mengubah Pencarian Profesional Menjadi Pertanyaan Sehari-hari

Melansir laporan _United Daily News_, TAIHU dikembangkan selama sekitar 3 tahun. Tim bergerak dari pengorganisasian basis data humaniora, desain pencarian, dan integrasi model bahasa hingga penelitian pengalaman pengguna, secara bertahap mengubah alur pencarian data yang biasa dilakukan peneliti menjadi antarmuka percakapan yang dapat digunakan oleh masyarakat umum. [^10]

Pertanyaan yang didemonstrasikan pada acara peluncuran sangatlah kontekstual: "Dari mana asal nama tempat kelahiran saya?" atau "Kapan orang Taiwan pertama kali merayakan Natal?". Pertanyaan semacam ini tidak mengharuskan pengguna mengetahui nama basis data terlebih dahulu, juga tidak perlu menebak klasifikasi arsip. Sistem memahami pertanyaan terlebih dahulu, baru mencari sumber sejarah yang relevan dari data berlisensi. [^10]

Transformasi ini mengubah pintu masuknya, namun tidak mengubah status sumber sejarah tersebut. Menurut laporan _Central News Agency_ (CNA), TAIHU menggunakan data asli hasil pencarian sebagai dasar jawaban, serta menggunakan mekanisme penandaan sumber dan verifikasi per kalimat agar pengguna dapat membedakan antara "penjelasan yang disusun sistem" dan "apa yang sebenarnya tertulis dalam dokumen". [^8]

Laporan dari _Radio Taiwan International_ (RTI) dan _United Daily News_ menggambarkan sistem ini dengan frasa "bisa ditanyakan, dan bisa dilacak": bagian pertama menurunkan ambang batas pencarian, sementara bagian kedua mempertahankan jalur penelusuran yang dibutuhkan dalam penelitian humaniora. [^10] [^11]

## Mengapa Membuat AI untuk Humaniora Taiwan

Dalam wawancara dengan _Radio Taiwan International_, Yeh Su-ling menunjukkan bahwa AI umum sering kali memberikan jawaban yang bersifat general, namun untuk memahami sejarah dan budaya Taiwan, diperlukan konteks lokal. Ia berpendapat bahwa bahasa tidak hanya menyampaikan pesan, tetapi juga membawa banyak nilai dan budaya yang mendalam. [^11]

Penilaian ini juga menjelaskan mengapa TAIHU tidak menjadikan "semakin banyak data" sebagai satu-satunya tujuan. Era, rezim, bahasa, dan tujuan penyusunan sumber sejarah berbeda-beda. Nama tempat yang sama mungkin memiliki penulisan berbeda di periode yang berbeda, dan kata yang sama mungkin berubah maknanya tergantung konteks teksnya. Memasukkan semua materi ini ke dalam satu kotak pencarian tetap memerlukan kolaborasi antara peneliti humaniora dan insinyur AI untuk menangani ambiguitas. [^2] [^11]

CNA dan _Liberty Times_ mendeskripsikan TAIHU sebagai hasil pengembangan dari proyek NSTC. Kerja sama lintas universitas ini melibatkan NTU, CYCY, dan NTNU, dengan anggota yang mencakup bidang psikologi, teknik elektro dan informatika, humaniora-sejarah, serta humaniora digital. [^8] [^9]

Kumpulan data resmi TAIHU menghubungkan berbagai unit seperti Museum Sejarah Nasional Taiwan, Arsip Sejarah Nasional (Taiwan), Pusat Penelitian Humaniora Digital NTU, Biro Manajemen Warisan Budaya Kota Tainan, Departemen Geospasial Kementerian Dalam Negeri, dan Perpustakaan NTU. Lembaga-lembaga ini masing-masing memegang jenis arsip, surat kabar, nama tempat, atau memori budaya yang berbeda; hanya dengan cara inilah sistem dapat menangani pertanyaan lintas koleksi dalam satu percakapan. [^6]

## Nilai Data Humaniora Baru Dimulai Setelah Pengutipan

TAIHU meraih _Future Technology Award_ pada Taiwan Innovation Technology Expo 2025, dan dipamerkan untuk pertama kalinya pada Oktober tahun yang sama. Publikasi NSTC menunjukkan bahwa penilaian tidak hanya melihat inovasi teknologi, tetapi juga potensi aplikasi hasil dan dampak budayanya. [^2] [^3]

Pertanyaan yang didemonstrasikan di pameran juga merupakan penggunaan budaya sehari-hari. Pengguna dapat menanyakan asal-usul nama tempat, kehidupan pada masa penjajahan Jepang, mencari latar sejarah untuk novel, atau mencari materi dengan citra Taiwan untuk lagu. Jika jawaban disertai teks asli, pencipta karya dapat kembali memeriksa konteks materi saat mereka mendapatkan inspirasi. [^2]

Skenario pendidikan juga bergantung pada urutan ini. Guru dapat meminta siswa menggunakan TAIHU untuk mencari perubahan nama tempat terlebih dahulu, baru kemudian kembali ke data asli untuk membaca dokumen lengkap. Siswa secara bersamaan akan berlatih mengajukan pertanyaan, membaca sumber sejarah, serta menilai apakah sebuah konten generatif didukung oleh bukti. [^2]

> 📝 **Ambang Batas yang Sebenarnya:** AI dapat menyusun sumber sejarah menjadi kalimat yang mudah dipahami, tetapi ia tidak bisa menggantikan tugas pembacaan dan interpretasi sumber sejarah oleh pengguna. Pengutipan memungkinkan jawaban untuk ditelusuri lebih lanjut; ia tidak boleh menghilangkan proses penelusuran itu sendiri.

## Mengurangi Risiko Halusinasi, Bukan Menghilangkan Tanggung Jawab Penelitian

Mekanisme verifikasi TAIHU adalah respons langsung terhadap masalah halusinasi pada AI generatif. Tim menjelaskan dalam publikasi NSTC bahwa sistem akan menandai sumber dokumen dan kutipan yang diperlukan, serta menggunakan standar evaluasi untuk membandingkan jawaban, jawaban standar, dan dokumen terkait guna memeriksa ketepatan kutipan. [^2]

Desain ini membuat kesalahan lebih mudah ditemukan, namun "memiliki kutipan" tidak secara otomatis berarti "penjelasan yang benar". Kata yang sama mungkin merujuk pada hal berbeda di periode yang berbeda, dan penggunaan kata dalam teks sejarah mungkin berbeda dengan hari ini. Oleh karena itu, tim perlu terus menangani penilaian semantik, ambiguitas kosakata, dan variasi bahasa sejarah. [^2]

Demonstrasi oleh _PTS News_ adalah "Bagaimana pasar malam di Taiwan terbentuk". Setelah sistem menghasilkan jawaban, pengguna dapat mengaktifkan fitur "verifikasi sumber" untuk melihat apakah dokumen yang ditemukan cukup untuk mendukung jawaban tersebut. Proses ini memisahkan antara "menemukan materi" dan "menilai apakah materi dapat mendukung argumen" menjadi dua langkah berbeda. [^13]

Dalam wawancara eksklusif dengan Profesor Tsai Tsung-han dari Departemen Teknik Komputer CYCY di _Future City_, TAIHU dimasukkan ke dalam diskusi mengenai "_Local Benchmark_". Ia menunjukkan bahwa arsip Ming-Qing, _Gazette of Taiwan Provincial Assembly_, dan _Journal of Zeelandia_ dapat digunakan untuk menguji apakah model menemukan bukti yang benar, bukan sekadar melihat apakah jawabannya lancar. Ini adalah sudut pandang lain di mana tim menjadikan evaluasi pengetahuan humaniora sebagai fungsi sistem. [^12]

TAIHU saat ini juga tidak melatih model bahasa besar (_Large Language Model_) baru dari nol. FAQ resmi menjelaskan bahwa sistem terutama memperkuat penerapan model yang sudah ada dalam bidang humaniora Taiwan melalui RAG, _prompt engineering_, pencarian data, dan desain sistem. [^7]

Publikasi NSTC juga menjelaskan bahwa data kerja sama dimasukkan setelah mendapatkan lisensi; cara penggunaannya berfokus pada kueri dan pengutipan konten, bukan untuk melatih ulang model. Pengaturan ini memisahkan dua masalah: bagaimana model menghasilkan kalimat, dan apakah data koleksi dapat digunakan secara legal dan dapat ditelusuri. [^2]

Lintas bahasa adalah masalah lain yang belum terselesaikan dengan mudah. _Taipei Times_ melaporkan bahwa pertanyaan dalam bahasa Inggris untuk mencari sumber sejarah berbahasa Mandarin, serta menerjemahkan jawaban ke bahasa Inggris, mungkin melibatkan akurasi terminologi dan konteks sejarah. Ini juga merupakan aspek di mana data humaniora tidak bisa hanya mengandalkan konversi bahasa. [^4]

Saat ini TAIHU juga memperluas skenario penggunaan ke ponsel dan layanan budaya publik. CNA, _Liberty Times_, dan RTI melaporkan bahwa selain versi web, sistem juga menyediakan asisten LINE TAIHU agar pengguna dapat menanyakan sejarah lokal melalui ponsel. NTU juga berencana bekerja sama dengan Museum Sejarah Nasional Taiwan untuk mengintegrasikan teknologi generasi pengetahuan ke dalam situs _National Digital Memory Bank_. [^8] [^9] [^11]

Tim menyatakan kepada _Taipei Times_ bahwa di masa depan sistem mungkin akan menambahkan output suara bahasa Hokkien (Taiwan), sementara kemampuan multibahasa lainnya akan dipertimbangkan sesuai kebutuhan. Pencarian lintas bahasa dan terjemahan tetap memerlukan penanganan terminologi sejarah dan konteks budaya. [^4]

NTU saat ini merencanakan agar operasional diambil alih oleh Gedung Peringatan Seratus Tahun NTU pada perayaan ulang tahun universitas tahun 2028. Tim juga menyatakan akan terus memperluas basis data dan bekerja sama dengan lebih banyak lembaga budaya. Jadwal ini mendorong TAIHU dari sekadar demonstrasi penelitian menjadi sistem yang memerlukan pemeliharaan jangka panjang terhadap lisensi data, kualitas pencarian, dan layanan publik. [^8] [^10]

Signifikansi TAIHU terletak pada perubahan yang sangat nyata: sumber sejarah Taiwan dapat ditanyakan terlebih dahulu, baru kemudian terlihat. Antarmuka percakapan mendekatkan lebih banyak orang ke koleksi arsip, sementara pengutipan per paragraf mendorong pembaca kembali ke dokumen itu sendiri. Titik akhir dari sebuah jawaban tetaplah pada sumber sejarah tersebut.

## Bagaimana Satu Pertanyaan Menjadi Jawaban yang Dapat Ditelusuri

Alur penggunaan TAIHU dapat dibagi menjadi beberapa tindakan berurutan. Pengguna mengajukan pertanyaan dalam bahasa sehari-hari, sistem menentukan waktu, tokoh, nama tempat, atau peristiwa yang terlibat, lalu mencari teks relevan dari kumpulan data yang tersedia. Model bahasa tidak menerima pertanyaan kosong, melainkan potongan dokumen yang telah disusun melalui pencarian. [^1] [^2]

Selanjutnya, model menyusun potongan tersebut menjadi jawaban yang lebih mudah dibaca. Penandaan sumber di samping jawaban memberi tahu pengguna dari mana setiap bagian teks berasal. Jika pertanyaan melibatkan banyak waktu atau lokasi, peta pikiran dapat merangkum hubungan dalam jawaban, namun ia tetaplah alat bantu membaca dan tidak dapat menggantikan konteks dari data asli. [^1]

Terakhir adalah verifikasi. Pengguna dapat meminta sistem meninjau kembali jawaban kalimat demi kalimat untuk melihat apakah suatu klaim dapat ditemukan dukungannya dalam dokumen yang dicari. Langkah ini sangat penting karena "menemukan potongan teks yang relevan" dan "potongan teks tersebut cukup untuk mendukung klaim lengkap" bukanlah hal yang sama. Laporan _PTS News_ juga mencantumkan fitur verifikasi sumber TAIHU sebagai salah satu keunggulan sistem. [^2] [^13]

Alur ini memberi pengguna tiga titik untuk berhenti dan memeriksa: apakah pertanyaannya sudah jelas, apakah materi yang ditemukan sistem benar-benar relevan, dan apakah jawaban generatif melampaui cakupan yang dapat didukung oleh materi tersebut. Bagi peneliti, ini lebih berguna daripada sekadar mendapatkan ringkasan dengan gaya bahasa yang lancar. Bagi pembaca umum, ini juga menyediakan metode belajar membaca sumber sejarah secara bertahap. [^1] [^2]

## Enam Belas Basis Data Mewakili Enam Belas Konteks Materi

"Enam belas basis data" bukanlah enam belas artikel internet dengan konten yang sama. Materi yang tercantum dalam halaman kumpulan data resmi mencakup surat kabar, buletin pemerintah, arsip administrasi, catatan sejarah lokal (_fangzhi_), salinan prasasti, data nama tempat, dan kamus artefak budaya rakyat. Waktu pembentukan, tujuan penyusunan, kebiasaan penggunaan kata, dan objek deskripsi dari setiap kumpulan data berbeda-beda. [^6]

Misalnya, arsip administrasi meninggalkan dokumen proses tata kelola, surat kabar mencerminkan narasi publik pada era tertentu, dan data sejarah lokal mungkin menyimpan memori komunitas serta sebutan lokal. Saat pengguna menanyakan sebuah nama tempat, jawaban mungkin secara bersamaan menemukan nama resmi, sebutan populer lokal, dan variasi karakter dari era yang berbeda. Perbedaan ini tidak bisa diselesaikan hanya dengan menggabungkan teks; perlu melihat era dan sumber datanya. [^2] [^6]

NSTC menjelaskan bahwa data kerja sama TAIHU dimasukkan setelah mendapatkan lisensi. Tugas sistem adalah memungkinkan pengguna mencari dan mengutip data, bukan memindahkan seluruh isi koleksi ke dalam model tanpa batas. Pengaturan ini juga mempertahankan tanggung jawab lembaga arsip terhadap cara penggunaan data. [^2]

Pemilihan kumpulan data pun menjadi bagian dari pengalaman pengguna. Pengguna dapat menentukan kumpulan data agar pertanyaan tetap berada dalam lingkup sejarah tertentu, atau membiarkan sistem memilih sumber secara otomatis. Ketika jawaban melibatkan banyak kumpulan data, pembaca harus memperhatikan waktu dan identitas materi yang berbeda, serta tidak menganggap semua teks sebagai satu suara yang sama. [^1] [^6]

## Kebiasaan Membaca: Dari Jawaban Kembali ke Sumber Sejarah

TAIHU cocok untuk menangani beberapa jenis pekerjaan pada tahap awal penelitian. Pertama adalah membangun peta tema. Saat pengguna belum akrab dengan nama tempat, tokoh, atau peristiwa tertentu, mereka dapat mengajukan beberapa pertanyaan luas terlebih dahulu, menyusun kata kunci melalui pertanyaan lanjutan, lalu kembali ke basis data untuk meninjau teks lengkap. [^1] [^2]

Kedua adalah perbandingan lintas era. _United Daily News_ melaporkan bahwa peneliti dapat menggunakan sistem untuk melakukan perbandingan dokumen lintas zaman. Pekerjaan semacam ini memerlukan konfirmasi makna kata yang sama di berbagai periode, baru kemudian membandingkan apakah deskripsinya berubah. Jawaban generatif dapat membantu merangkum perbedaan, namun tidak boleh langsung memutuskan apa arti dari perbedaan tersebut bagi pembaca. [^10]

Ketiga adalah membawa data humaniora ke dalam pengajaran dan kreasi. Guru dapat meminta siswa memulai dari satu pertanyaan lokal, menuntut mereka mengajukan pertanyaan kedua, dan akhirnya memverifikasi jawaban dengan dokumen asli. Kreator dapat menggunakan TAIHU untuk mencari latar, nama tempat, atau materi era tertentu, lalu memeriksa apakah teks yang dikutip benar-benar sesuai dengan kebutuhan karya mereka. NSTC mencantumkan pendidikan dan kreasi sebagai skenario aplikasi TAIHU. [^2]

Semua cara penggunaan ini berbagi satu prinsip: jadikan jawaban sebagai indeks terlebih dahulu, jangan menjadikannya kesimpulan akhir. Nilai indeks terletak pada kemampuannya menuntun pembaca menemukan materi, sementara tanggung jawab kesimpulan tetap berada pada interpretasi pembaca terhadap materi tersebut. Inilah alasan mengapa TAIHU meletakkan kutipan di samping jawaban. [^1] [^2]

## _Local Benchmark_ Mengukur Bukti, Bukan Kelancaran Bicara

Dalam wawancara eksklusif dengan Profesor Tsai Tsung-han dari Departemen Teknik Komputer CYCY di _Future City_, TAIHU dimasukkan ke dalam diskusi mengenai "_Local Benchmark_". Ia menunjukkan bahwa arsip Ming-Qing, _Gazette of Taiwan Provincial Assembly_, dan _Journal of Zeelandia_ dapat digunakan untuk menguji apakah model menemukan bukti yang benar, bukan sekadar melihat kelancaran jawaban. [^12]

Arah ini melengkapi bagian yang sering diabaikan dalam evaluasi model bahasa umum. Model mungkin akrab dengan nama tempat populer di Taiwan, tetapi tidak mampu menangani variasi karakter dalam buku kuno; atau mungkin tahu perkiraan era suatu peristiwa, tetapi mencampuradukkan sistem dari era yang berbeda. Evaluasi pengetahuan humaniora memerlukan penyajian pertanyaan, jawaban standar, dan dokumen terkait secara bersamaan agar dapat terlihat apakah kesalahan terjadi pada tahap pencarian, pemahaman, atau generasi. [^2] [^12]

Laporan _PTS News_ menyebutkan bahwa Fu Li-cheng menjelaskan sistem akan membedah sumber setelah melakukan generasi, untuk memastikan apakah dokumen yang ditemukan cukup untuk mendukung hasil tersebut. Pemeriksaan lapis kedua ini membuat evaluasi tidak hanya melihat benar atau salah, tetapi juga dapat menelusuri materi mana yang dikutip oleh jawaban dan apakah kutipan tersebut benar-benar sesuai dengan klaim. [^13]

Bagi TAIHU, _Benchmark_ bukanlah tabel peringkat yang ditempelkan di luar sistem. Ia secara bersamaan memengaruhi bagaimana data disusun, bagaimana pertanyaan dirancang, dan bagaimana jawaban diverifikasi. Ketika pertanyaan berasal dari sumber sejarah Taiwan, evaluasi juga akan memaksa tim untuk menghadapi masalah nyata seperti nama lokal, bahasa sejarah, dan konteks lintas era. [^2] [^12]

## Konteks yang Dibawa oleh Bahasa Tidak Bisa Hanya Mengandalkan Terjemahan

TAIHU menangani materi humaniora multibahasa dan multi-era. Sumber sejarah mungkin menggunakan teks Mandarin klasik, bahasa Jepang, atau istilah administrasi dari periode berbeda, sementara pengguna mungkin bertanya dalam bahasa Mandarin modern atau bahasa Inggris. Sistem perlu menentukan makna kata dalam materi tersebut terlebih dahulu, baru kemudian memproses pencarian dan jawaban lintas bahasa. Ini berbeda dengan menerjemahkan kalimat modern kata demi kata ke bahasa lain. [^4]

Yeh Su-ling dalam laporan _PTS News_ mengatakan bahwa bahasa bukan hanya menyampaikan pesan, tetapi juga membawa nilai dan budaya. Kalimat ini dapat dikembalikan pada pemahaman kerja nyata TAIHU: penulisan nama tempat yang berbeda mungkin mengisyaratkan perubahan sistem administrasi atau penggunaan sosial; terjemahan kata yang sama juga mungkin menghilangkan posisi sejarah yang ada dalam teks asli. [^13]

_Taipei Times_ melaporkan bahwa tim mencantumkan tantangan pencarian sumber sejarah Mandarin melalui pertanyaan bahasa Inggris, serta penerjemahan jawaban ke bahasa Inggris, sebagai hal yang masih perlu ditangani. Tim juga pernah mendiskusikan kemungkinan output suara kustom dan suara bahasa Hokkien. Jika fungsi-fungsi ini ingin diimplementasikan, selain model suara, diperlukan pula pemeliharaan perbandingan antara kata asli, kata terjemahan, dan sumbernya. [^4]

Oleh karena itu, arah multibahasa TAIHU bukan sekadar menambah bahasa antarmuka. Ia juga harus memungkinkan pengguna melihat materi dalam bahasa apa yang digunakan untuk sebuah jawaban, dan memberi kesempatan kepada pengguna untuk kembali ke teks asli. Bagi penelitian sejarah, teks asli bukanlah dekorasi bagi jawaban, melainkan bagian dari interpretasi. [^1] [^4]

## Bagaimana Pembaca Umum Dapat Menggunakan TAIHU

Pengguna dapat memulai dengan pertanyaan yang spesifik dan cakupan yang tidak terlalu luas. Misalnya, tanyakan nama tempat pada periode tertentu terlebih dahulu, lalu tanyakan di dokumen mana nama itu muncul, dan terakhir minta verifikasi kalimat terkait. Cara ini lebih mudah untuk melihat sumber dan cakupan jawaban dibandingkan meminta sistem merangkum sejarah ratusan tahun sejak awal. [^1] [^13]

Setelah membaca jawaban, ada tiga hal yang dapat diperiksa terlebih dahulu. Pertama, apakah data yang dikutip berasal dari periode yang sama dengan pertanyaan. Kedua, apakah sumbernya adalah dokumen asli, data yang telah disusun, atau pencarian internet tambahan yang disediakan sistem. Ketiga, apakah kesimpulan dalam jawaban melangkah lebih jauh daripada teks yang dikutip. Tiga pemeriksaan ini membantu pembaca membedakan antara data, penyusunan, dan inferensi. [^1] [^2]

Jika jawaban memunculkan era, tokoh, atau nama tempat yang asing, pengguna dapat menjadikannya pertanyaan berikutnya dan memeriksa sumber aslinya. Peta pikiran dan saran asisten cocok digunakan untuk mencari arah selanjutnya, sementara pengutipan per paragraf cocok untuk memastikan apakah bagian saat ini sudah kuat dasarnya. Keduanya memiliki pembagian tugas yang berbeda. [^1]

Asisten LINE menurunkan ambang batas penggunaan. Laporan _PTS News_ menunjukkan bahwa selain versi web, TAIHU juga menyediakan asisten LINE agar pengguna dapat mengajukan pertanyaan sejarah lokal melalui ponsel. Hal ini membuat sistem lebih dekat dengan pertanyaan sehari-hari, namun juga membuat penandaan sumber dan operasi verifikasi menjadi lebih penting, karena layar ponsel lebih mudah membuat orang hanya membaca ringkasan saja. [^13]

## Dari Proyek Penelitian Menjadi Layanan Publik: Masih Ada Pekerjaan Pemeliharaan

Agar TAIHU dapat memberikan layanan jangka panjang, tim perlu terus menangani lisensi data, pembaruan data, kualitas pencarian, dan versi model. Menambahkan satu basis data baru bukan sekadar menambah jumlah file, tetapi juga memastikan format, indeks, penandaan era, dan posisi kutipan. Jika konten data diperbarui, penyajian sumber untuk jawaban yang sudah ada juga perlu diperiksa kembali. [^2] [^6]

NTU berencana bekerja sama dengan Museum Sejarah Nasional Taiwan untuk mengintegrasikan teknologi generasi pengetahuan ke dalam _National Digital Memory Bank_. Arah perencanaan yang dilaporkan CNA adalah agar materi budaya terbuka yang sudah ada menjadi lebih mudah ditanyakan dan dipahami. Agar pekerjaan ini tetap kredibel, setiap konten generatif harus tetap dihubungkan kembali ke sumber materinya, serta membedakan dengan jelas antara koleksi asli dan penyusunan sistem. [^8] [^10]

Tim merencanakan agar operasional diambil alih oleh Gedung Peringatan Seratus Tahun NTU pada tahun 2028. Pada saat itu, apakah sistem dapat terus beroperasi akan bergantung pada keberlanjutan kerja sama data, pemeliharaan mekanisme verifikasi, dan apakah pengguna umum dapat memahami sumbernya. Pekerjaan-pekerjaan ini tidak semudah memamerkan model, namun menentukan apakah TAIHU dapat berubah dari hasil penelitian menjadi pintu masuk layanan publik yang stabil. [^8] [^11]

Dari sudut pandang ini, masalah jangka panjang TAIHU bukanlah apakah ia bisa menjawab lebih banyak pertanyaan, melainkan apakah setiap jawaban dapat mempertahankan jalan untuk kembali ke sumber sejarah. Data akan bertambah, model akan diperbarui, dan antarmuka akan berubah. Jika sumber tetap terlihat, pembaca masih memiliki kesempatan untuk memeriksa bagaimana sistem menghasilkan jawaban tersebut. [^1] [^2]

## Bacaan Lanjutan

- [Perkembangan AI Taiwan dan Strategi Masa Depan](/id/technology/artificial-intelligence-development-strategy) — Memahami arah pengembangan AI Taiwan dari kebijakan negara dan struktur industri.
- [National Digital Memory Bank](/id/technology/national-cultural-memory-bank) — Salah satu data kerja sama TAIHU, sekaligus pintu masuk penting bagi pengarsipan digital Taiwan.
- [AI Generatif dan Perang Informasi di Taiwan](/id/society/generative-ai-and-taiwan-information-warfare) — Diskusi lebih lanjut mengenai kredibilitas informasi AI generatif dan risiko sosial.
- [Sistem Resmi TAIHU](https://taihu.ntu.edu.tw/) — Masuk ke TAIHU untuk melihat pengenalan sistem dan kumpulan data kerja sama.

## Referensi

[^1]: [Resmi TAIHU: Pengenalan Sistem](https://taihu.ntu.edu.tw/intro/oursystem) — Menjelaskan penamaan TAIHU, antarmuka percakapan, pemilihan basis data, pengutipan sumber, verifikasi fakta, peta pikiran, dan fungsi pertanyaan lanjutan.

[^2]: [National Science and Technology Council: Menanyakan Rasa Taiwan: Sistem TAIHU Meraih Future Technology Award 2025](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Memperkenalkan asal-usul proyek, sumber sejarah kerja sama, teknologi RAG, metode evaluasi, penelitian pengguna, serta aplikasi pendidikan dan kreasi.

[^3]: [Institut Studi Sejarah Taiwan, NTNU: TAIHU Meraih Future Technology Award di Taiwan Innovation Technology Expo 2025](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Pengumuman penghargaan yang dirilis oleh unit kerja sama penelitian, mencatat nama lengkap proyek, universitas mitra, dan jadwal publikasi.

[^4]: [Taipei Times: NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Laporan media arus utama berbahasa Inggris mengenai peluncuran, basis data kerja sama, pengutipan per kalimat, tantangan lintas bahasa, dan perencanaan selanjutnya.

[^5]: [Resmi TAIHU: Mengenal TAIHU](https://taihu.ntu.edu.tw/intro/) — Menjelaskan bahwa data humaniora Taiwan tersebar di berbagai unit, serta tujuan proyek untuk mengintegrasikan data primer melalui sistem percakapan.

[^6]: [Resmi TAIHU: Kumpulan Data Kerja Sama](https://taihu.ntu.edu.tw/intro/data) — Mencantumkan kumpulan data kerja sama, lembaga arsip, sumber data, dan informasi lisensi kerja sama.

[^7]: [Resmi TAIHU: Pertanyaan Umum](https://taihu.ntu.edu.tw/intro/faqs) — Menjelaskan perbedaan antara TAIHU dan TAIDE, unit pelaksana, mekanisme RAG, dan desain saat ini yang tidak melatih model bahasa besar dasar secara mandiri.

[^8]: [CNA: NTU Meluncurkan Sistem "TAIHU", AI Generatif Membuat Dokumen Sejarah Menjadi Hidup](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Melaporkan acara peluncuran Desember 2026, pemimpin proyek, RAG, verifikasi sumber, asisten LINE, kerja sama National Digital Memory Bank, dan perencanaan operasional 2028.

[^9]: [Liberty Times: NTU Meluncurkan Sistem "TAIHU", AI Generatif Membuat Dokumen Sejarah Menjadi Hidup](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Mengutip laporan CNA, mencatat sumber proyek TAIHU, tim lintas universitas, sumber sejarah kerja sama, _Benchmark_, dan cara penggunaan publik.

[^10]: [United Daily News: Jelajahi Sejarah Taiwan Hanya dengan Chatting, Tim Lintas Universitas NTU Mengembangkan Sistem "TAIHU"](https://udn.com/news/story/6928/9929462) — Melaporkan pengembangan tiga tahun, 16 basis data berlisensi, aplikasi pendidikan dan penelitian, perbandingan dokumen lintas era, serta perencanaan kerja sama National Digital Memory Bank.

[^11]: [Radio Taiwan International: Tim Lintas Universitas NTU Mengembangkan Sistem "TAIHU", Pencarian Dokumen Sejarah Taiwan Lebih Profesional](https://www.rti.org.tw/news?uid=3&pid=1056449) — Wawancara dengan pemimpin dan pendamping proyek, melengkapi konteks lokal, kerja sama data, RAG, verifikasi sumber, dan asisten LINE.

[^12]: [Future City @天下: Dari Pengguna Menjadi Pembuat Aturan, Taiwan Membutuhkan Tolok Ukur AI Sendiri](https://futurecity.cw.com.tw/article/3913) — Wawancara eksklusif dengan Profesor Tsai Tsung-han dari Departemen Teknik Komputer CYCY, menjelaskan pandangan TAIHU dalam membangun _Local Benchmark_ menggunakan materi sejarah humaniora Taiwan.

[^13]: [PTS News: NTU Membangun Sistem Eksplorasi Pengetahuan "TAIHU", Memahami Humaniora Taiwan Melalui Pertanyaan Sehari-hari](https://news.pts.org.tw/article/839265) — Melaporkan 16 basis data lisensi primer, contoh pertanyaan pasar malam, RAG, penandaan sumber, verifikasi sumber, peta pikiran, dan asisten LINE.
