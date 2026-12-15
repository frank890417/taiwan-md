---
title: 'TAIDE: 7 Miliar Parameter Melawan 175 Miliar, Mengapa Taiwan Tetap Membangun Model Bahasanya Sendiri'
description: 'Pada 14 Juni 2023, Dewan Sains dan Teknologi Nasional (NSTC, 國科會) memperkenalkan TAIDE, model bahasa besar aksara Mandarin Tradisional pertama Taiwan, yang hanya berukuran 7 miliar parameter, sementara lawannya ChatGPT berukuran 175 miliar. Tiga tahun kemudian, TAIDE berkembang dari satu model 7B menjadi Shennong, bot percakapan bahasa Taiwan (Hokkien), penilai karangan, dan asisten dokumen resmi pemerintah. Model ini dilatih dengan data lokal berlisensi sah dan menulis dalam bahasa Mandarin sebagaimana orang Taiwan biasa menulis, tetapi menabrak dua tembok: daya komputasi dan data. Taruhannya: apakah Taiwan bisa memiliki pilihannya sendiri.'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'model bahasa besar',
    'Mandarin Tradisional',
    'NSTC',
    'AI berdaulat',
    'AI generatif',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: '中級'
readingTime: 8
curation: 'incubating'
translatedFrom: 'Technology/TAIDE.md'
sourceCommitSha: '335e1f28d6'
sourceContentHash: 'sha256:68ab6c709395c55e'
translatedAt: '2026-12-15T02:19:44+08:00'
rationale:
  why_this_hook: '"70 miliar lawan 175 miliar" adalah selisih paling konkret, sekaligus titik awal bagi jangkar seluruh artikel: "pilihan".'
  whats_excluded: 'Tidak membahas model Mandarin Tradisional lain seperti Breeze dari MediaTek, TWSC (台智雲), dan Project TAME.'
  where_it_hedges: 'Dana disebut dua versi, "lebih dari 200 juta dolar Taiwan" dan "200 hingga 300 juta dolar Taiwan"; artikel memakai "lebih dari 200 juta". Model baru direncanakan diumumkan sebelum akhir 2026 dan saat naskah ditutup belum ada catatan rilis publik. Tanggal pengesahan Undang-Undang Dasar Kecerdasan Buatan di bacaan ketiga: sebagian besar sumber menulis 23 Desember 2025, satu-dua sumber menulis 24 Desember; artikel memakai 23 Desember.'
  whos_pushing_back: 'Seorang pakar AI senior yang diwawancarai menilai 200-300 juta dolar Taiwan terlalu sedikit, dan 3 miliar baru masuk akal. iThome menunjukkan bahwa sampai sekarang belum terlihat contoh penerapan nyata TAIDE.'
---

# TAIDE: 7 Miliar Parameter Melawan 175 Miliar, Mengapa Taiwan Tetap Membangun Model Bahasanya Sendiri

> **Ringkasan 30 detik:** Pada 14 Juni 2023, NSTC (國科會) memperkenalkan model bahasa besar aksara Mandarin Tradisional pertama Taiwan, TAIDE, yang hanya berukuran 7 miliar parameter, sementara lawannya, ChatGPT, 175 miliar. Yang diadu TAIDE adalah soal kepemilikan: dilatih dengan data Mandarin Tradisional berlisensi sah, menulis dalam bahasa Mandarin yang biasa dipakai orang Taiwan, dan menolak pertanyaan yang tidak semestinya dijawab. Tiga tahun berlalu, TAIDE tumbuh menjadi pencarian pertanian, pengajaran bahasa Taiwan (Hokkien), penilai karangan, dan asisten dokumen resmi pemerintah, diunduh lebih dari 180.000 kali, dan juga menabrak dua tembok: daya komputasi dan data. TAIDE bertaruh pada satu hal: ketika orang Taiwan bertanya kepada AI di masa depan, apakah mereka punya pilihan sendiri.[^1][^4]

## Demonstrasi terjemahan di konferensi pers

Pada 14 Juni 2023, NSTC (國科會) menggelar "Konferensi Pers Penjelasan Hasil Tahap Pertama Proyek TAIDE" dan memperlihatkan model 7B dari mesin percakapan kecerdasan buatan tepercaya TAIDE. Dalam video demonstrasi yang diputar, model menerjemahkan kalimat Inggris "Taiwan's own Jay Chou" menjadi "penyanyi Taiwan Jay Chou (周杰倫)", menerjemahkan "K-Pop sensation BTS" menjadi "grup musik pria Korea BTS", dan bahkan bisa menulis surat yang merekomendasikan 5 tempat wajib kunjung di Taiwan.[^1][^5]

7B berarti 7 miliar parameter. ChatGPT saat itu memakai GPT-3.5 dengan 175 miliar parameter, sehingga TAIDE hanya seperduapuluh lima darinya. Kepala NSTC Wu Tsung-tsong (吳政忠) di konferensi pers mengatakan bahwa TAIDE akan berpijak pada budaya Taiwan, memasukkan bahasa, nilai, dan adat kebiasaan khas setempat, agar model memahami dan menanggapi kebutuhan pengguna lokal.[^1][^5]

Model 7B ini adalah model menengah pertama yang dihasilkan TAIDE, dikembangkan dan dilatih lebih lanjut oleh para pakar akademik di atas purwarupa LLaMA yang bersumber terbuka dari Meta. Empat aspek yang diuji adalah peringkasan otomatis, terjemahan teks, penulisan surat, dan penulisan artikel, terutama dengan pengolahan Mandarin Tradisional dan jawaban yang lebih stabil dan akurat.[^1][^8]

## Mengapa membutuhkan model bahasa sendiri

ChatGPT muncul pada akhir 2022, dan setengah tahun kemudian Baidu dari Tiongkok mengumumkan chatbot berbahasa Mandarin, Ernie Bot (文心一言). Taiwan adalah salah satu dari sedikit negara yang memakai Mandarin Tradisional, sehingga gagasan membangun model bahasa besar Mandarin Tradisional sendiri pun muncul ke permukaan.[^3]

Masalahnya juga menyangkut sudut pandang. Dalam data pelatihan AI global, bahasa Mandarin didominasi aksara Sederhana, sedangkan porsi Mandarin Tradisional sangat kecil, sehingga jawaban model sering membawa kebiasaan istilah dan asumsi sudut pandang Tiongkok. Wan Yu-yun (萬幼筠), direktur utama EY Consulting, menunjukkan bahwa salah satu ciri chatbot AI adalah "sifat invasi budayanya sangat kuat."[^3][^13]

Pada akhir Januari 2023, Li Yu-chieh (李育杰), profesor jurusan Matematika Terapan Universitas Nasional Yang Ming Chiao Tung, menyerahkan rencana penelitian pengembangan model bahasa besar Taiwan kepada Kepala NSTC Wu Tsung-tsong. Wu segera mengalokasikan lebih dari 200 juta dolar Taiwan dari dana pengembangan sains dan teknologi lintas kementerian Konferensi Sains dan Teknologi. Tugasnya: membangun mesin percakapan Mandarin Tradisional TAIDE sebelum Maret 2024 dan mendirikan pusat evaluasi kecerdasan buatan.[^3]

Li Yu-chieh adalah koordinator umum proyek TAIDE, dengan tim lintas kementerian dan lintas unit di belakangnya: unit pengarah adalah NSTC dan unit pelaksana adalah Lembaga Riset Laboratorium Nasional (國家實驗研究院, NARLabs).[^16] Pusat Komputasi Jaringan Nasional NARLabs bertanggung jawab membangun superkomputer generasi baru dan platform layanan aplikasi, Pusat Kebijakan Sains dan Teknologi bertugas menghimpun dan mengolah data pelatihan, dan Kementerian Pengembangan Digital bertanggung jawab atas arsitektur lingkungan verifikasi dan evaluasi model. Majalah CommonWealth (天下雜誌) menghitung bahwa proyek ini menghimpun sedikitnya 16 unit, termasuk NARLabs, Kementerian Pengembangan Digital, Academia Sinica, dan berbagai universitas.[^1][^2][^3]

## Pelajaran bahasa Mandarin yang dikejar dalam empat bulan

Li Yu-chieh menggambarkan TAIDE sebagai "memberinya pelajaran bahasa Mandarin" di atas purwarupa LLaMA. Bahan ajarnya adalah data 10.236 MB dari 15 instansi pemerintah, lebih dari tujuh puluh persen berasal dari situs berita berbahasa Mandarin Kantor Berita Pusat (CNA, 中央社), basis data yang memuat 4 juta berita. Li mengatakan CNA jarang memakai judul sensasional, sehingga nada TAIDE seperti asisten yang profesional dan cermat.[^3][^8]

Seluruh sumber bahan ajar harus berlisensi sah. NSTC menekankan bahwa semua teks untuk melatih model diperoleh secara sah dan berlisensi, dan inilah asal kata "tepercaya" dalam nama TAIDE. Tim juga menambah karakter dan kosakata Mandarin Tradisional agar teks yang dihasilkan lebih lancar, lebih tepat, dan lebih bercirikan Taiwan.[^1][^7]

Namun model 7B pada Juni 2023 belum bisa dipakai industri. Li Yu-chieh mengakui di konferensi pers bahwa ketika teksnya terlalu panjang, model tidak mampu meringkas dan menerjemahkan; model besar 13B baru cukup untuk dipakai industri. Target tahap berikutnya adalah memperlihatkan model 13B dan kemampuan memblokir jawaban yang tidak pantas pada akhir tahun, misalnya tidak menjawab cara membuat senjata api dan narkoba.[^1][^8]

Li juga memikirkan pemakaian yang lebih jauh. Ia mengatakan, jika ensiklopedia penipuan dimasukkan sebagai korpus, ketika warga curiga dirinya menghadapi penipuan, setidaknya mereka bisa bertanya kepada TAIDE kasus apa saja yang ada, dan diingatkan bahwa investasi pasti ada risikonya.[^8]

## Menyerahkan model ke tangan semua orang

Pada 15 April 2024, tim TAIDE secara resmi merilis sumber terbuka model komersial TAIDE LX-7B, sedangkan model edisi akademik TAIDE LX-13B diperoleh lewat permohonan lisensi dan penandatanganan nota kesepahaman. Kedua model berbasis Llama 2 dari Meta, dikembangkan melalui pengumpulan dan pelatihan teks Mandarin Tradisional dan teks lokal.[^2][^6]

Model yang dirilis diperkuat pelatihannya pada lima fungsi utama: peringkasan otomatis, penulisan surat, penulisan artikel, terjemahan Mandarin ke Inggris, dan terjemahan Inggris ke Mandarin, serta dikembangkan kemampuan percakapan tanya-jawab bergiliran. NSTC melaporkan kepada Yuan Legislatif bahwa performa kedua model pada lima tugas utama sudah setara dengan ChatGPT 3.5.[^2][^6]

Kurang dari setengah bulan, LX-7B sudah diunduh lebih dari 6.000 kali. Pada 19 April Meta merilis Llama 3 secara terbuka; tim TAIDE hanya butuh 4 hari untuk menyelesaikan model Llama 3-TAIDE-LX-8B-Chat-Alpha1 dan merilisnya pada 29 April. Pada Februari 2025, tim merilis lagi model 8B berbasis Llama 3.1.[^2][^4]

Pada 11 Desember 2023, Menteri Pengembangan Digital Audrey Tang (唐鳳) mengungkapkan bahwa setiap hari ia membalas surel berbahasa Mandarin dengan versi uji TAIDE yang dijalankan dan disetel halus di komputer pribadinya. Dari versi 1 hingga versi 11, kegunaannya meningkat nyata. Tang juga menegaskan: "Setiap surel yang saya kirim, setiap katanya saya periksa sendiri."[^9]

## Ke mana saja model ini tumbuh

TAIDE sejak awal memang tidak dirancang sebagai chatbot serba bisa. Li Yu-chieh menjelaskan, TAIDE dapat dipahami sebagai model awal yang bisa berbahasa Mandarin Tradisional; setelah dibawa pulang oleh masing-masing instansi, model disetel sesuai kebutuhan menjadi alat yang ahli di bidang tertentu, dan data yang dihasilkan dalam prosesnya hanya tersimpan di perangkat keras masing-masing, tidak dikirim balik ke perusahaan besar seperti OpenAI.[^3]

"Shennong TAIDE" dari Universitas Nasional Chung Hsing adalah salah satu contoh paling awal. Sistem pencarian pengetahuan pertanian yang dibuat Fan Yao-chung (范耀中), profesor madya jurusan Teknik Informatika, bersama mahasiswanya, pada Desember 2023 mengganti mesinnya dari ChatGPT ke TAIDE. Meski setelah memakai TAIDE perlu beberapa jam pelatihan, tidak seperti ChatGPT yang langsung bisa dipakai, akurasi bahasa Mandarin sistem ini meningkat nyata. Fan sudah menghitung: dulu setiap tanya-jawab di Shennong GPT harus membayar sekitar 1 sampai 2 dolar Taiwan kepada OpenAI, setelah beralih ke TAIDE yang ditanggung hanya listrik dua komputer laboratorium.[^3]

Tim Universitas Nasional Tainan membuat bot percakapan bahasa Taiwan (Hokkien) dengan TAIDE untuk mengajar bahasa Taiwan kepada murid SD dan SMP. Pada Oktober 2024, Universitas Nasional Tainan bekerja sama dengan Ubitus meluncurkan bot belajar bersama bahasa Taiwan dan Inggris "TaiYingHui", yang menjadikan TAIDE alat pembelajaran dwibahasa dan pelestarian budaya Taiwan. Universitas Yang Ming Chiao Tung melatih versi bahasa Taiwan dan Hakka dari model TAIDE, ditambah antarmuka AI suara, sehingga komputer mampu mendengar, berbicara, membaca, dan menulis dalam bahasa Mandarin, Taiwan, Hakka, dan Inggris.[^2][^12]

Tim Profesor Wu Chun-hsing (吳俊興) dari Universitas Nasional Kaohsiung mengembangkan Kuwa GenAI OS, platform aplikasi AI generatif sumber terbuka yang memuat model TAIDE secara bawaan, memungkinkan pengembang merangkai fungsi pendukung secara fleksibel, dan pengguna bisa berinteraksi dengan model lewat antarmuka web sederhana. Academia Sinica memakai TAIDE untuk menjawab pertanyaan administrasi yang sering muncul, dan perusahaan swasta memakainya untuk layanan pelanggan cerdas.[^2][^7]

Dunia pendidikan pun punya tempat bagi TAIDE. Proyek Write AI yang dipimpin Profesor Tsai Tzong-han (蔡宗翰) dari Universitas Nasional Central, berbasis proyek TAIDE NSTC, mengumpulkan ribuan data penilaian standar dari Pusat Ujian Masuk Perguruan Tinggi dan memperluasnya hingga skala pelatihan ratusan ribu, membangun model AI khusus pendidikan Taiwan. Waktu penilaian karangan dipersingkat dari 7 menit menjadi 15 detik, dan guru mengembalikan waktunya untuk pengajaran sesuai bakat murid.[^10]

Pada Desember 2023, Pusat Evaluasi Kecerdasan Buatan Taiwan di bawah Kementerian Pengembangan Digital resmi dibuka, dan TAIDE adalah model bahasa besar pertama yang menjalani pemeriksaan.[^3]

## Dua tembok: daya komputasi dan data

Tembok pertama TAIDE adalah daya komputasi. Pada awal pengembangan model dipakai Taiwania 2 (台灣杉二號), kemudian tim membeli 9 server DGX H100 dengan 72 GPU dan daya komputasi 4,8 PF yang khusus untuk pengembangan model TAIDE. Mulai 2025, Pusat Komputasi Jaringan Nasional mengambil alih proyek TAIDE selama empat tahun, dengan dana tahun pertama 140 juta dolar Taiwan, tetapi 9 server H100 itu beralih dari daya khusus menjadi daya bersama yang lebih besar; proyek TAIDE harus berbagi daya dengan proyek riset ilmiah lain, sehingga sumber daya yang bisa dipakai mungkin lebih sedikit dari semula.[^4]

Tembok kedua adalah data. Lisensi data Mandarin Tradisional sulit diperoleh, sehingga sulit mengumpulkan data dalam jumlah besar untuk pelatihan, dan sampai sekarang TAIDE belum merilis versi dengan skala parameter lebih besar. Wu I-cheng (吳毅成), wakil dekan Fakultas Informatika Universitas Yang Ming Chiao Tung, mengakui bahwa dalam pengembangan AI, Taiwan dari perangkat keras, pengalaman, hingga dana "hampir kekurangan segalanya."[^3][^4]

Strategi pun ikut bergeser. Dari semula pelopor model bahasa Mandarin Tradisional terlokalisasi, pada 2025 TAIDE menurunkan frekuensi pembaruan, memilih versi model sumber terbuka yang memiliki ciri penting untuk merilis model baru, sambil melatih model dengan data nilai-nilai beragam, menekankan ciri yang sesuai dengan nilai-nilai majemuk lokal Taiwan. Tim-tim dalam negeri seperti MediaTek dan TWSC (台智雲) sudah merilis model Mandarin Tradisional, dan kemampuan model sumber terbuka internasional dalam mengolah data Mandarin Tradisional terus membaik; TAIDE tidak lagi mengejar yang tercepat, melainkan yang berbeda.[^4]

> **📝 Catatan kurator:** Jangan menilai TAIDE dengan membandingkan besarnya parameter. Selisih 7B melawan 175 miliar adalah selisih anggaran, bukan selisih kemampuan. Seorang pakar AI senior terus terang mengatakan, jika dikerjakan dengan kekuatan negara, menanam dua-tiga ratus juta pun terlalu sedikit, 3 miliar baru masuk akal. Sejak awal tujuan TAIDE adalah membuat model yang paling memahami Taiwan, bukan yang terbesar: model kecil, tugas khusus, data tidak keluar negeri; tiga hal ini jika dijumlahkan barulah rancangannya.

## Pemberhentian berikutnya AI berdaulat

Langkah TAIDE berikutnya sudah melampaui model itu sendiri. Kementerian Pengembangan Digital sedang membangun korpus pelatihan AI berdaulat Taiwan, dengan korpus berkualitas tinggi, berbahasa Mandarin Tradisional, dan berpandangan Taiwan untuk dipakai pengembangan model dalam negeri, dan berharap juga diadopsi model sumber terbuka luar negeri. Kementerian itu juga menyusun rancangan Undang-Undang Pengembangan Pemanfaatan Inovatif Data, untuk mendorong sektor publik membuka data bagi penelitian AI.[^4]

Regulasi juga berubah dari rancangan menjadi undang-undang. Rancangan Undang-Undang Dasar Kecerdasan Buatan yang disusun NSTC menetapkan 7 prinsip dasar: pembangunan berkelanjutan, otonomi manusia, perlindungan privasi, keamanan siber dan keselamatan, transparansi dan keterjelasan, keadilan dan nondiskriminasi, serta akuntabilitas. Pada 23 Desember 2025, Yuan Legislatif mengesahkan Undang-Undang Dasar Kecerdasan Buatan pada pembacaan ketiga, diundangkan dan berlaku pada 14 Januari 2026, seluruhnya 20 pasal, dengan otoritas pusat yang berwenang adalah NSTC.[^4][^15]

Pada 27 Oktober 2026, Kepala NSTC Wu Cheng-wen (吳誠文) menyatakan di Yuan Legislatif bahwa TAIDE sudah berkembang lebih lanjut, termasuk versi baru model bahasa dan model perilaku, yang direncanakan diumumkan sebelum akhir tahun dan akan dibuka untuk dipakai swasta. Kementerian Pengembangan Digital pada saat yang sama sedang cepat membangun korpus AI berdaulat mandiri yang berpusat pada Mandarin Tradisional dan budaya sendiri.[^14]

Laporan Nikkei Asia pada Juli 2026 menyebut Taiwan sedang mempercepat pengembangan model AI generatif sendiri, dengan tujuan melestarikan bahasa dan budaya lokal serta mengurangi ketergantungan pada sistem AI asing. Laporan itu menyebut TAIDE dilatih dengan data lokal Taiwan yang dipadukan dengan model dasar seperti Gemma, model sumber terbuka Google. Huang Han-hsuan (黃瀚萱), peneliti madya Institut Ilmu Informasi Academia Sinica, menyebut TAIDE sebagai "benteng" digital yang dapat melindungi bahasa, sejarah, dan otonomi sosial Taiwan. Ia mengatakan, jika tidak mengembangkan kemampuan AI lokal, sama saja menyerahkan "otak" masyarakat kepada pihak luar.[^13]

Pada Mei 2025, model TAIDE masuk Qualcomm AI Hub; tim Profesor Tsai Tzong-han dari Universitas Nasional Central mengoptimalkan Llama3-TAIDE-LX-8B dan menerapkannya di platform Snapdragon X Elite dan Snapdragon 8 Elite, dengan waktu respons token pertama terukur 0,21 hingga 6,77 detik dan keluaran 10 token per detik. TAIDE keluar dari proyek pemerintah menuju perangkat, dan mulai punya jalan kedua.[^11]

> **✦** "Mungkin kita tidak bisa langsung menandingi mesin-mesin besar, tetapi dengan mesin percakapan sendiri, setidaknya semua orang punya pilihan." — Li Yu-chieh, koordinator umum proyek TAIDE[^3]

Dari model 7B pada Juni 2023 hingga hari ini, parameter TAIDE tidak mengejar ChatGPT dan penerapannya belum menjamur. Tetapi ia meninggalkan tiga hal: sebuah model dasar Mandarin Tradisional yang dirilis sumber terbuka, sekelompok talenta AI Taiwan yang telah terlatih, dan satu proposisi yang bisa diverifikasi. Wu I-cheng mengatakan, setelah proyek berjalan satu putaran, makna yang lebih penting bagi Taiwan adalah membawa lingkungan pembinaan AI ke tingkat yang lebih tinggi. Yang dipertaruhkan TAIDE tidak pernah parameter, melainkan pilihan: ketika orang Taiwan bertanya kepada AI di masa depan, adakah satu opsi yang menjawab dengan bahasa Taiwan, data Taiwan, dan nilai-nilai Taiwan.[^3][^4]

## Bacaan lanjutan

- [台灣人工智慧發展與未來策略：硬體入場券拿到了，下一場仗在哪](/technology/台灣人工智慧發展與未來策略) — Posisi TAIDE dalam strategi AI Taiwan secara keseluruhan.
- [台灣人工智慧實驗室 (Taiwan AI Labs)](/technology/台灣人工智慧實驗室) — Lembaga riset AI nirlaba yang didirikan Ethan Tu (杜奕瑾), jalur lain bagi model Mandarin Tradisional buatan swasta.
- [半導體產業](/technology/半導體產業) — Dasar daya komputasi dan cip di balik TAIDE.
- [生成式AI與台灣的資訊戰](/society/生成式AI與台灣的資訊戰) — Sisi lain AI generatif dalam lingkungan informasi Taiwan.
- [Situs resmi TAIDE](https://taide.tw/) — Unduhan model dan riwayat proyek.

## Referensi

[^1]: [國科會：TAIDE對話引擎初步成果發表，產官學齊聚見證](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — Konferensi pers hasil tahap pertama 14 Juni 2023, model 7B, empat kemampuan, dan pembagian kerja lintas kementerian.

[^2]: [國科會：TAIDE一年有成 公私協力共同推進具臺灣特色之大型語言模型](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Konferensi hasil 3 Mei 2024, LX-7B dan LX-13B, 6.000 unduhan, Llama 3 dalam empat hari, dan berbagai penerapan.

[^3]: [天下雜誌：「防止中國AI文化侵略」台灣第一個繁體中文大語言模型TAIDE，能做什麼？](https://www.cw.com.tw/article/5129076) — Invasi budaya, anggaran lebih dari 200 juta dolar Taiwan, 4 juta berita korpus CNA, Shennong TAIDE, dan penilaian pakar.

[^4]: [iThome：從主權模型，轉向擴建公共算力和繁中語料庫—臺灣主權AI戰略的下一步](https://www.ithome.com.tw/news/168121) — Dana 200 juta dolar Taiwan, daya 9 server H100, 180.000 unduhan, pergeseran strategi, dan korpus berdaulat.

[^5]: [TechNews：台版 AI 對話引擎年底釋大模型，奠定商業版發展基礎](https://technews.tw/2023/06/15/taide/) — Terjemahan demonstrasi di konferensi pers, dana 200 hingga 300 juta dolar Taiwan, dan perbandingan parameter 175B melawan 7B.

[^6]: [立法院教育及文化委員會：人工智慧（AI）推動現況與未來方向](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — NSTC melaporkan kemajuan TAIDE kepada Yuan Legislatif, lima tugas utama setara ChatGPT 3.5, cara lisensi edisi akademik 13B, dan rencana versi khusus ke depan.

[^7]: [iThome：國科會釋出繁中語言模型TAIDE-LX-7B了！](https://www.ithome.com.tw/news/162312) — Rilis LX-7B 15 April 2024, teks berlisensi sah, platform Kuwa, dan kasus penerapan di berbagai bidang.

[^8]: [中央廣播電臺：台版可信賴AI對話引擎初步成果 會翻譯、寫信、自動摘要](https://www.rti.org.tw/news?uid=3&pid=59096) — "Pelajaran bahasa Mandarin" Li Yu-chieh, 7B belum bisa dipakai industri, dan gagasan ensiklopedia penipuan.

[^9]: [中央社：唐鳳：AI引擎TAIDE測試第11版 信件撰寫可用性高](https://www.cna.com.tw/news/aipl/202312110153.aspx) — 11 Desember 2023, Audrey Tang menulis surel dengan versi uji TAIDE, dari versi 1 hingga versi 11.

[^10]: [未來城市＠天下：從TAIDE到Write AI：作文評閱從7分鐘縮短至15秒，解放教師投入因材施教](https://futurecity.cw.com.tw/article/3860) — Tsai Tzong-han membahas EDU TAIDE dan Write AI, data Pusat Ujian Masuk Perguruan Tinggi, dan tim model.

[^11]: [Qualcomm：TAIDE models added to Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — TAIDE masuk Qualcomm AI Hub, dioptimalkan tim Universitas Nasional Central, hasil uji di platform Snapdragon.

[^12]: [Ubitus：Ubitus and Tainan University Launch TAIDE TaiYingHui Virtual Robot](https://ubitus.ai/taide/) — Bot belajar bersama bahasa Taiwan dan Inggris TaiYingHui diluncurkan pada Oktober 2024.

[^13]: [Taiwan News：Taiwan develops AI model to protect language and culture](https://www.taiwannews.com.tw/news/6402476) — Laporan Nikkei Asia tentang TAIDE sebagai benteng digital, Huang Han-hsuan membahas "otak" masyarakat dan model dasar Gemma.

[^14]: [中央社：國科會：TAIDE已進一步發展 年底前公布新模型](https://www.cna.com.tw/news/aipl/202610270268.aspx) — 27 Oktober 2026, Wu Cheng-wen mengumumkan model baru bahasa dan perilaku sebelum akhir tahun dan dibuka untuk swasta.

[^15]: [AI Policy Tracker：Taiwan's AI Basic Act is promulgated and takes effect](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — Undang-Undang Dasar Kecerdasan Buatan disahkan pada bacaan ketiga 23 Desember 2025, diundangkan dan berlaku 14 Januari 2026, NSTC sebagai otoritas pusat.

[^16]: [TAIDE 官方網站](https://taide.stpi.niar.org.tw/) — Unit pengarah NSTC, unit pelaksana Lembaga Riset Laboratorium Nasional, proyek dimulai 27 April 2023.
