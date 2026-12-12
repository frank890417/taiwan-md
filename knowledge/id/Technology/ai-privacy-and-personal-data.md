---
title: 'Privasi AI dan Data Pribadi: Ke Mana Kekuasaan Pergi Setelah Data Meninggalkan Pemiliknya?'
description: 'Dari keputusan hakim konstitusi tahun 2005 yang menolak wajib sidik jari pada KTP, hingga skandal data Facebook 87 juta orang pada 2018, sejarah data pribadi adalah kurva kontrol yang terus berpindah. Taiwan berada di antara hak-hak Uni Eropa, pasar Amerika Serikat, dan tata kelola negara Tiongkok; pertanyaannya tetap sama: setelah data meninggalkan pemiliknya, siapa yang bisa berkata "tidak" atas nama mereka?'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'Privasi AI',
    'Data Pribadi',
    'Agen AI',
    'Undang-Undang Perlindungan Data Pribadi',
    'Undang-Undang Dasar Kecerdasan Buatan',
    'Tata Kelola Data',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 11
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/AI隱私與個資.md'
sourceCommitSha: 'b976322a23'
sourceContentHash: 'sha256:958855c23981637a'
sourceBodyHash: 'sha256:f258299135c7883b'
translatedAt: '2026-12-12T05:00:25+08:00'
---

> **Ringkasan 30 Detik:** Kontroversi privasi AI tampak seperti masalah produk baru, namun pada intinya adalah amplifikasi dari masalah lama. Pada abad ke-20, negara memasukkan rakyat ke dalam arsip dan basis data. Pada abad ke-21, platform mengubah kehidupan menjadi bahan baku yang dapat dihitung. AI generatif mengonsumsi bahan baku tersebut ke dalam model, dan agen AI memegang otoritas untuk bertindak atas nama manusia. Setiap langkah maju membuat data semakin jauh dari pemiliknya, kemampuan inferensi semakin kuat, dan proses penarikan diri (opt-out) semakin sulit. Taiwan memiliki hak otonomi informasi yang ditetapkan oleh putusan konstitusi, namun juga belum memiliki lembaga pengawas yang lengkap; ia berdiri di persimpangan tiga tatanan tata kelola global.

Pada 28 September 2005, hakim konstitusi dalam Interpretasi No. 603 membatalkan sebuah kebijakan: warga negara tidak wajib memberikan sidik jari saat mengajukan Kartu Identitas Nasional. Alasannya bukan karena sidik jari tidak berguna, melainkan karena negara tidak dapat menjelaskan mengapa pengumpulan tersebut diperlukan dan tidak dapat membuktikan bahwa metodenya memadai. [^1]

Tahun itu, ponsel pintar belum umum, Facebook baru berusia satu tahun, dan tidak ada yang membicarakan agen AI. Namun, prinsip yang ditulis oleh hakim konstitusi tersebut kemudian menjadi titik awal bagi semua sengketa data di Taiwan: rakyat memiliki hak untuk memutuskan apakah akan mengungkapkan data pribadi, dalam cakupan apa, kapan, dengan cara apa, dan kepada siapa.

Dua puluh tahun kemudian, masalahnya bukan lagi apakah negara menginginkan sidik jari Anda. Melainkan surat, lokasi, wajah, suara, catatan kesehatan, dan hubungan sosial Anda telah ada secara bersamaan di belasan sistem, di mana setiap sistem mengklaim bahwa hal itu dilakukan demi melayani Anda.

## Negara di Dalam Lemari Arsip

Pengumpul data pribadi skala besar yang pertama adalah negara. Pendaftaran penduduk, perpajakan, wajib militer, hingga asuransi kesehatan—setiap sistem memerlukan konversi manusia menjadi catatan yang dapat diidentifikasi agar negara dapat menerbitkan dokumen, memungut pajak, memberikan tunjangan, atau melakukan wajib militer. Prasyarat tata kelola modern adalah rakyat harus terlebih dahulu "dituliskan" ke dalam arsip.

Kepadatan arsip di Taiwan sangat tinggi. Asuransi Kesehatan Nasional (NHI) mencakup hampir seluruh populasi dengan akumulasi catatan medis selama lebih dari dua dekade, sementara sistem pendaftaran penduduk menghubungkan kelahiran, migrasi, pernikahan, dan kematian dalam satu garis lurus. Basis data ini membuat layanan publik di Taiwan efisien, sekaligus menjadikan Taiwan salah satu dari sedikit tempat di dunia yang dapat menggunakan basis data tunggal untuk meneliti kesehatan seluruh populasi.

Biaya dari hal ini terungkap oleh Mahkamah Konstitusi pada tahun 2022. Putusan No. 13 Tahun 111 (2022) menyatakan bahwa penyediaan data asuransi kesehatan untuk penggunaan pihak ketiga di luar tujuan awal kekurangan regulasi hukum yang jelas, kurangnya ketentuan bagi subjek data untuk meminta penghentian penggunaan, dan Taiwan lebih kekurangan mekanisme pengawasan independen untuk perlindungan data pribadi. [^2]

Kunci dari putusan tersebut bukan melarang penelitian, melainkan menarik garis yang akan melintasi semua sengketa di masa depan: bahwa data yang dikumpulkan secara sah tidak berarti subjek data kehilangan kendali atasnya. Persetujuan bukanlah transaksi satu kali; hak untuk menarik diri (opt-out) adalah bagian dari privasi informasi.

_Undang-Undang Perlindungan Data Pribadi_ Taiwan berevolusi dari Undang-Undang Perlindungan Data Pribadi dalam Pemrosesan Komputer tahun 1995, dan berganti nama serta memperluas cakupan berlakunya pada tahun 2010. Kerangka dasarnya adalah pembatasan tujuan: pengumpulan harus memiliki tujuan spesifik, penggunaan tidak boleh melampaui tujuan tersebut, dan subjek data dapat melakukan kueri, koreksi, meminta penghentian penggunaan, serta penghapusan.

Kerangka kerja ini dirancang pada era ketika data masih tersimpan di lemari arsip dan server. Ia berasumsi bahwa siapa pengumpulnya, apa tujuannya, dan di mana data disimpan, semuanya dapat dijelaskan dengan jelas. Teknologi setelahnya, selangkah demi selangkah, telah meruntuhkan ketiga asumsi tersebut.

## Platform Mengubah Kehidupan Menjadi Bahan Baku

Pihak kedua yang mengambil alih adalah platform. Layanan pencarian, media sosial, e-commerce, dan video menyediakan fungsi secara gratis dengan imbalan catatan perilaku. Apa yang diklik, berapa lama Anda berhenti melihat sesuatu, dengan siapa Anda berinteraksi, hingga apa yang Anda lihat saat terbangun di tengah malam—fragmen kehidupan yang sebelumnya tidak tercatat ini kini disimpan secara utuh oleh sistem, menjadi bahan baku untuk memprediksi masa depan.

Skandal Cambridge Analytica pada tahun 2018 adalah pertama kalinya model ini menampakkan wajahnya di hadapan dunia. Sebuah aplikasi tes psikologi hanya merekrut sekitar 270.000 orang berbayar untuk menjawab, namun karena desain otoritas Facebook saat itu, aplikasi tersebut juga mendapatkan data teman-teman mereka, dengan total mencapai 87 juta orang, yang kemudian digunakan untuk membangun profil kepribadian dan penargetan politik. [^3]

Hal terpenting dari peristiwa ini bukanlah angkanya, melainkan strukturnya. Mayoritas korban tidak pernah memberikan persetujuan; mereka hanyalah teman dari seseorang yang memberikan persetujuan. Data pribadi tidak pernah bersifat individual; ia adalah sebuah jaringan hubungan. Ketika satu orang menekan "izinkan", seluruh jaringan ikut terseret.

Lanskap platform di Taiwan memiliki bentuknya sendiri. LINE memuat grup kerja, grup keluarga, layanan pelanggan bisnis, hingga notifikasi pemerintah; minimarket dan pembayaran elektronik mencatat konsumsi harian; aplikasi asuransi kesehatan memegang catatan medis. Banyak fungsi AI tidak muncul sebagai produk independen, melainkan tersembunyi di balik infrastruktur dasar yang sudah dipercayai ini.

Survei MIC dari Institute for Information Industry (III) yang disusun pada tahun 2025 menunjukkan bahwa 46% netizen Taiwan pernah menggunakan alat AI generatif, 93% merasa khawatir terhadap perkembangannya, dan keamanan privasi menempati peringkat ketiga dengan tingkat kekhawatiran 47%. Sikap "menggunakan sekaligus takut" ini bukanlah kontradiksi, melainkan intuisi yang terbentuk setelah sekian lama dikumpulkan datanya oleh platform. [^4]

> 📝 **Catatan Kurator**: Saat berbicara tentang privasi, orang sering menganggap persetujuan sebagai pilihan individu, seolah-olah orang yang menekan "izinkan" harus bertanggung jawab atas konsekuensinya. Namun Cambridge Analytica membuktikan bahwa unit data adalah hubungan, bukan individu. Pilihan teman, keluarga, dan rekan kerja Anda akan menentukan di mana data Anda muncul. Menimpakan seluruh tanggung jawab pada kewaspadaan individu adalah desain paling sukses dari sistem ini.

## Setelah Model Mengonsumsi Dunia

Pihak ketiga yang mengambil alih adalah model. AI generatif membutuhkan teks, gambar, dan suara dalam jumlah masif untuk pelatihan; unggahan publik di internet, foto, komentar forum, dan buku menjadi gudang bahan bakunya. Apakah "publik" berarti "boleh digunakan untuk pelatihan"? Pertanyaan ini belum memiliki konsensus global hingga saat ini, namun telah menentukan nasib data jut-juta orang.

Pada tahun 2023, Italia menjadi negara Eropa Barat pertama yang membatasi ChatGPT; otoritas pengawas data pribadi berpendapat bahwa pengumpulan dan penyimpanan data pribadi dalam jumlah besar untuk melatih model kekurangan dasar hukum. Layanan baru pulih setelah OpenAI melengkapi kebijakan privasi, formulir penarikan pelatihan (opt-out), dan verifikasi usia. Hak untuk menarik diri pertama kalinya masuk dari teks hukum ke antarmuka produk, meskipun yang ditarik adalah pelatihan di masa depan, bukan masa lalu yang sudah telanjur "dimakan" oleh model. [^5]

Pada tahun yang sama, seorang karyawan di divisi semikonduktor Samsung menempelkan kode sumber dan transkrip rapat ke dalam ChatGPT [^6], yang menyebabkan perusahaan kemudian melarang penggunaan AI generatif pada perangkat perusahaan. [^18] Data tidak dicuri; data dikirimkan secara sukarela. Dalam era model, kebocoran data pribadi yang paling umum bukan berasal dari peretas, melainkan dari pengguna itu sendiri.

Model di Tiongkok menempuh jalan lain. Pada tahun 2021, _Undang-Undang Perlindungan Informasi Pribadi_ dan _Undang-Undang Keamanan Data_ diberlakukan secara berurutan; yang pertama mengatur bagaimana perusahaan menangani informasi pribadi, yang kedua mengklasifikasikan data berdasarkan tingkat kepentingan keamanan nasional. Data inti berada di bawah kendali tertinggi, dan data yang disimpan di dalam negeri tidak boleh diberikan kepada otoritas yudisial asing tanpa persetujuan. [^7]

_Langkah-langkah Sementara untuk Manajemen Layanan Kecerdasan Buatan Generatif_ pada tahun 2023 melangkah lebih jauh: penyedia dilarang menyimpan catatan input dan penggunaan yang dapat mengidentifikasi identitas pengguna secara ilegal; jika ditemukan pengguna melakukan aktivitas ilegal, maka catatan harus disimpan dan dilaporkan kepada departemen terkait. Layanan yang memiliki atribut opini publik atau kemampuan mobilisasi sosial juga harus melakukan penilaian keamanan dan mendaftarkan algoritmanya. [^8] Di sini, privasi adalah hak individu sekaligus kedaulatan negara; perusahaan tidak boleh menggunakannya sembarangan, namun departemen pemerintah dapat menuntut penyimpanan dan pelaporan.

Setelah popularitas DeepSeek meledak pada tahun 2025, Eksekutif Yuan Taiwan mengumumkan larangan penggunaan secara prinsip bagi instansi pemerintah dengan alasan risiko pengunggahan data ke Tiongkok yang belum jelas. Italia membatasi pemrosesan data pengguna lokalnya, dan Korea Selatan sempat menangguhkan pengunduhannya. Tingkat pencegahan setiap negara berbeda-beda, namun pertanyaannya sama: di negara mana percakapan Anda akhirnya menetap, dan hukum negara mana yang berlaku? [^9]

Model juga membawa jenis data baru: inferensi. Kondisi kesehatan, kecenderungan politik, tekanan finansial, status emosional—hal-hal yang tidak pernah Anda katakan secara langsung dapat dihitung dari pencarian, konsumsi, dan percakapan Anda. Inferensi tidak berasal dari satu kali otorisasi, melainkan dari kepingan puzzle dari banyak otorisasi. Jika dilihat per keping, masing-masing tampak masuk akal, namun saat disatukan, mereka membentuk potret manusia yang utuh.

## Agen Memegang Kunci

Pihak keempat yang mengambil alih adalah agen. Chatbot membaca teks yang Anda tempelkan padanya; agen AI membaca ruangan yang Anda izinkan untuk ia masuki—email, kalender, akun media sosial, situs belanja, notifikasi ponsel. Setiap kali satu layanan terhubung, satu pintu baru terbuka. Yang lebih penting, ia tidak hanya membaca, ia juga bisa bertindak: mengirim email, membuat postingan, memesan tempat, melakukan pembayaran, hingga menghapus data.

Pada September 2026, Meta meluncurkan agen AI pribadi bernama Muse, yang segera memicu kontroversi setelah peluncurannya. Reuters bersama Signal dan AI Now Institute menemukan kembali bahwa melalui izin notifikasi Android serta fitur aksesibilitas Mac dan alat tangkapan layar, Muse dapat membaca pesan Signal yang tidak disangka akan dibaca oleh pengguna. Enkripsi tidak ditembus; yang dilewati adalah batasan otoritas di titik akhir. [^10]

Karyawan internal bahkan melaporkan menerima permintaan pengasuhan anak yang tidak pernah diajukan, pesanan yang tidak pernah dibuat, serta saldo bank asing yang tiba-tiba muncul di tengah percakapan tentang cuaca dan pasang surut air laut. Meta menyebut banyak dari hal tersebut sebagai "halusinasi model", sementara Reuters menyatakan tidak dapat mengonfirmasi apakah saldo tersebut adalah kebocoran nyata atau rekayasa. Ketika terjadi masalah, bahkan platform pun tidak bisa membedakan antara kebocoran, kesalahan penyambungan (cross-talk), atau fabrikasi; inilah masalah akuntabilitas tersulit di era agen. [^10]

Fitur Recall dari Microsoft menunjukkan logika yang sama pada versi desktop. Fitur yang dirilis tahun 2024 ini akan mengambil tangkapan layar secara berkala untuk membangun riwayat pribadi yang dapat dicari. Peneliti menemukan bahwa dalam status login, snapshot tersebut tersimpan di basis data yang tidak terenkripsi, sehingga malware dapat mencuri data tersebut secara massal. Microsoft kemudian mengubahnya menjadi nonaktif secara default (harus diaktifkan pengguna) dan menggunakan biometrik Windows Hello sebagai penjaga. Mengubah nilai default dari "aktif" menjadi "nonaktif" tampak seperti hal kecil, namun sebenarnya adalah pembalikan kepemilikan kekuasaan. [^11]

Asisten ponsel Doubao milik Tiongkok menabrak dinding lain. Diluncurkan pada Desember 2025 dengan keunggulan otoritas tingkat sistem yang dapat membuka aplikasi sendiri, mengirim pesan, dan berbelanja, hanya dalam beberapa hari setelah peluncuran, tim pengembang harus menonaktifkan kemampuan untuk mengoperasikan WeChat karena terdeteksi oleh sistem kontrol risiko WeChat dan Alipay. [^12] Muse di Amerika Serikat juga menabrak dinding serupa; Amazon memblokir kemampuannya untuk berbelanja atas nama pengguna di situs mereka [^19], dan beberapa bank serta pengecer mulai memblokir agen AI. [^10] Di negara mana pun, platform mengajukan pertanyaan yang sama: apakah yang ada di depan layar adalah orang aslinya, atau pengganti (avatar) dari orang tersebut?

Biro Keamanan Siber Taiwan memperingatkan bahwa panduan keamanan siber untuk AI Agent akan diterbitkan antara akhir 2026 hingga awal 2027. Kepala Biro menyatakan secara terang-terangan bahwa agen sumber terbuka seperti OpenClaw memiliki otoritas yang terlalu besar dan sebaiknya tidak digunakan. Dalam saran pencegahan peretasan bagi perusahaan, Biro juga mencantumkan minimalisasi otoritas dan minimalisasi data pribadi. Dari arsip negara hingga otoritas agen, bahasa peringatan Taiwan telah berganti zaman, namun masalahnya tetap sama. [^13]

> 📝 **Catatan Kurator**: Setiap generasi teknologi mengklaim dirinya hanyalah alat. Arsip adalah alat, platform adalah alat, model adalah alat, dan agen juga adalah alat. Namun kekuasaan sebuah alat bukan terletak pada apa yang bisa ia lakukan, melainkan pada apa yang secara default dapat ia sentuh. Pelatihan yang aktif secara default, otoritas yang longgar secara default, serta opsi penghapusan yang tersembunyi di kedalaman, semuanya adalah pilihan desain. Untuk melihat bagaimana sebuah produk memperlakukan privasi, Anda tidak perlu membaca manifestonya; lihatlah nilai default-nya.

## Tiga Tatanan dalam Satu Ponsel

Jika kita melihat secara global, tata kelola data secara garis besar terbagi menjadi tiga tatanan. Uni Eropa berpusat pada hak; GDPR memberikan hak kepada subjek data untuk melakukan kueri, penghapusan, dan penolakan, sementara Undang-Undang AI yang disahkan tahun 2024 mengatur berdasarkan klasifikasi risiko, dengan prinsip melarang penggunaan pengenalan wajah secara real-time oleh otoritas penegak hukum di ruang publik. Aturan ditulis di awal, sanksi menyusul kemudian. [^14]

Amerika Serikat berpusat pada pasar. Di tingkat federal, tidak ada undang-undang privasi atau undang-undang khusus AI yang seragam; regulasi tersebar di hukum negara bagian dan berbagai otoritas terkait. Perusahaan berinovasi terlebih dahulu, lalu gugatan dan revisi dilakukan setelah kerugian terjadi. Sebagian besar perusahaan platform dan model terbesar di dunia lahir di sini, dengan konsekuensi bahwa aturan selalu tertinggal satu langkah dari produk. [^14]

Tiongkok berpusat pada negara. Undang-Undang Perlindungan Informasi Pribadi, Undang-Undang Keamanan Data, pendaftaran algoritma, dan manajemen AI generatif saling terkait erat; perusahaan diatur secara ketat, sementara negara memegang kekuasaan untuk memeriksa dan meninjau. Pada tahun 2026, New York Times mengungkapkan bahwa polisi Zhangjiakou di Hebei pernah mengoperasikan sebuah "platform kontrol dinamis orang asing di luar negeri" yang menggunakan pengenalan wajah untuk melacak lebih dari 700 warga asing setempat; sistem tersebut menyimpan lebih dari 12.000 data, termasuk warga Hong Kong dan Taiwan serta lebih dari 300 jurnalis asing—inilah salah satu bentuk nyata dari tatanan ini. [^15]

Tidak ada satu pun dari ketiga tatanan ini yang dapat menjawab masalah AI secara utuh. Hak-hak Uni Eropa tidak dapat menahan data yang sudah telanjur dikonsumsi oleh model; pasar Amerika Serikat tidak dapat memperbaiki kerugian yang baru disadari setelah terjadi; dan dominasi negara di Tiongkok melindungi rakyat dari penyalahgunaan perusahaan, namun tidak melindungi rakyat dari pengawasan negara.

Di dalam ponsel orang Taiwan, ketiga tatanan ini ada secara bersamaan. Mereka menggunakan platform dan model Amerika, membaca ketentuan aplikasi Tiongkok, dan pemerintah merujuk pada legislasi Uni Eropa. Memilih produk AI mana pun, secara permukaan adalah perbandingan fitur, namun sebenarnya adalah pilihan untuk menyerahkan data kepada tatanan mana untuk dikelola.

## Di Mana Posisi Taiwan?

Sistem di Taiwan sedang dalam tahap mengejar ketertinggalan. _Undang-Undang Dasar Kecerdasan Buatan_ yang akan diberlakukan pada Januari 2026 menetapkan perlindungan privasi dan tata kelola data sebagai tujuh prinsip utama, menuntut minimalisasi data, serta mewajibkan otoritas terkait untuk menghindari pengumpulan data pribadi yang tidak perlu dalam pengembangan dan aplikasi AI, serta mendorong integrasi perlindungan data ke dalam desain dan pengaturan default. [^16]

Namun, Undang-Undang Dasar adalah hukum prinsip, bukan hukum yang langsung menjatuhkan denda. Sementara itu, lembaga pengawas untuk _Undang-Undang Perlindungan Data Pribadi_ yang sebenarnya mengelola data telah lama absen. Mahkamah Konstitusi pada tahun 2022 meminta pembentukan mekanisme pengawasan independen, dan Eksekutif Yuan membentuk kantor persiapan. Undang-Undang Perlindungan Data Pribadi direvisi pada tahun 2023 untuk menetapkan Komite Perlindungan Data Pribadi sebagai otoritas berwenang, namun revisi berikutnya pada tahun 2025 masih menunggu penetapan tanggal pemberlakuan oleh Eksekutif Yuan. [^20] Hingga pertengahan November 2026, undang-undang organisasi Komite Perlindungan Data Pribadi belum selesai disahkan, sehingga masalah data pribadi masih ditangani secara terpisah oleh berbagai otoritas terkait. [^17]

Inilah perbedaan waktu yang paling aneh dalam tata kelola data di Taiwan. Produk beriterasi dalam hitungan bulan, sementara lembaga pengawas bersiap dalam hithitungan tahun. Hak otonomi informasi yang ditetapkan hakim konstitusi pada tahun 2005, dua puluh tahun kemudian masih menunggu sebuah lembaga yang dapat menjalankan hak tersebut secara rutin.

Secara makro, privasi AI bukanlah pertempuran yang bisa dimenangkan sekali saja, melainkan garis batas yang perlu terus digambar ulang. Negara membutuhkan tata kelola data, platform membutuhkan operasional data, model membutuhkan pelatihan data, dan agen membutuhkan otoritas untuk bertindak; setiap kebutuhan memiliki alasan yang sah, namun setiap alasan yang sah tersebut pernah melampaui batas.

Alat untuk menggambar ulang garis batas telah diberikan oleh sejarah: tujuan harus jelas, pengumpulan harus minimal, otorisasi harus dirinci, tindakan harus dikonfirmasi, catatan harus dapat diaudit, penarikan diri harus benar-benar efektif, dan pengawas harus ada secara independen. Prinsip-prinsip ini telah ditulis sejak kasus sidik jari hingga Undang-Undang Dasar AI; mereka tidak pernah usang, hanya saja belum pernah dilaksanakan secara penuh.

Ke mana kekuasaan pergi setelah data meninggalkan pemiliknya? Jawabannya akan menentukan dua puluh tahun ke depan: apakah orang Taiwan adalah pemilik data, atau sekadar bahan baku data.

## Bacaan Lanjutan

- [AI Generatif dan Perang Informasi di Taiwan](/id/society/generative-ai-and-taiwan-information-warfare) — Bagaimana alat AI yang sama digunakan untuk hal lain, deepfake, dan misinformasi selama periode pemilu
- [Keseharian AI di Taiwan](/id/technology/taiwan-ai-in-daily-life) — Layanan apa saja di Taiwan yang kini telah menyisipkan AI
- [Pengembangan Kecerdasan Buatan Taiwan dan Strategi Masa Depan](/id/technology/artificial-intelligence-development-strategy) — Selain tiket masuk perangkat keras, apa langkah strategi AI Taiwan selanjutnya?

## Referensi

[^1]: [Interpretasi Hakim Konstitusi No. 603](https://legal.judicial.gov.tw/FINT/data.aspx?ty=CD&q=53f93baa3057821107c750323892fa92&sort=DS&ro=210) — Dokumen Interpretasi No. 603 dari Mahkamah Yudisial, menetapkan hak privasi informasi dan kontrol otonom

[^2]: [Putusan Mahkamah Konstitusi No. 13 Tahun 111](https://cons.judicial.gov.tw/docdata.aspx?fid=97&id=309956) — Putusan Mahkamah Konstitusi terkait kasus basis data asuransi kesehatan, melibatkan pengawasan independen dan hak penarikan diri

[^3]: ["Like" yang Anda Tidak Ketahui Kekuatannya: Mengapa Cambridge Analytica Bisa Menguasai Informasi Pemilih AS Melalui Facebook](https://www.ithome.com.tw:443/news/124110) — iThome merangkum struktur otoritas Cambridge Analytica dalam memperoleh data 87 juta orang

[^4]: [17% Pengguna Taiwan Membayar Sendiri untuk AI! Penggunaan Utama Terpusat pada Kelompok Muda dan Profesional, 9% Menggunakannya Setiap Hari](https://fc.bnext.com.tw/articles/view/3926) — Digital Times merangkum survei penggunaan AI generatif dan kekhawatiran privasi oleh MIC III

[^5]: [OpenAI Selesaikan Kekhawatiran Privasi, Italia Izinkan ChatGPT Beroperasi Kembali](https://news.cts.com.tw/cna/general/202304/202304292171990.html) — Laporan CNA mengenai pembatasan ChatGPT di Italia dan syarat pemulihannya

[^6]: [Karyawan Membocorkan Rahasia Internal! Samsung Membatasi Penggunaan Setelah Insiden ChatGPT](https://www.ithome.com.tw/news/156291) — Laporan iThome April 2023 mengenai karyawan divisi semikonduktor Samsung yang menempelkan kode program dan catatan rapat ke ChatGPT

[^7]: [China's New Data Security and Personal Information Protection Laws](https://www.skadden.com/insights/publications/2021/11/chinas-new-data-security-and-personal-information-protection-laws) — Analisis Skadden mengenai kerangka kerja Undang-Undang Keamanan Data dan Perlindungan Informasi Pribadi Tiongkok

[^8]: [Langkah-langkah Sementara untuk Manajemen Layanan Kecerdasan Buatan Generatif (Teks Lengkap Pengumuman CAC Tiongkok)](https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm) — Teks lengkap langkah-langkah yang diumumkan oleh tujuh departemen termasuk CAC Tiongkok pada tahun 2023; Pasal 11, 14, dan 17 mengatur penyimpanan catatan, pelaporan, dan penilaian keamanan

[^9]: [Zhuo Rongtai: Instansi Pemerintah Dilarang Total Menggunakan Layanan AI DeepSeek](https://www.cna.com.tw/news/afe/202502030237.aspx?ref=theinitium.com) — Laporan CNA mengenai alasan larangan oleh Eksekutif Yuan dan saran pemutusan akses untuk penelitian akademis

[^10]: [As Meta bets big on Muse AI agent, early safety mishaps surface](https://www.reuters.com/legal/litigation/meta-bets-big-muse-ai-agent-early-safety-mishaps-surface-2026-11-18/) — Reuters meninjau unggahan internal Meta dan menemukan kembali akses pesan Signal

[^11]: [Microsoft Akan Menonaktifkan Fitur Recall pada Copilot+ PC secara Default untuk Meredakan Kekhawatiran Privasi](https://www.ithome.com.tw/news/163381) — Laporan iThome Juni 2024 mengenai kekhawatiran basis data terbuka fitur Recall dan perubahannya menjadi nonaktif secara default dengan verifikasi Windows Hello

[^12]: [Pertempuran Pertama Ponsel Doubao Terhambat, AI Tidak Bisa Menembus Tembok Ekosistem Internet](https://www.36kr.com/p/3580978646121604) — Laporan 36Kr mengenai asisten ponsel Doubao yang diblokir oleh sistem kontrol risiko WeChat dan Alipay

[^13]: [Agen AI Jangan Jadi Celah Keamanan Perusahaan! Biro Keamanan Siber Akan Meluncurkan Panduan Keamanan Akhir Tahun, Ungkap 4 Cara Mencegah Peretasan](https://udn.com/news/story/7240/9888953) — Laporan United Daily News mengenai panduan AI Agent dari Biro Keamanan Siber dan peringatan otoritas

[^14]: [Undang-Undang AI Uni Eropa dan Lanskap Baru Tata Kelola AI Global](https://newweb.teema.org.tw/information/52960) — Artikel kolom FIND III (dikutip dari situs asosiasi industri), membandingkan tiga model regulasi AI: Uni Eropa, AS, dan Tiongkok

[^15]: [NYT: Tiongkok Membangun Platform untuk Memantau Orang Asing, Sistem Pengenalan Wajah Melacak Aktivitas](https://www.cna.com.tw/news/aopl/202608030013.aspx) — Laporan CNA mengutip New York Times mengenai platform kontrol dinamis personel luar negeri

[^16]: [Undang-Undang Dasar Kecerdasan Buatan](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093) — Ketentuan dari basis data regulasi nasional, Prinsip Privasi Pasal 4 dan Desain Perlindungan Data Pribadi Pasal 14

[^17]: [Kebocoran Data Pribadi Sering Terjadi, Komite Perlindungan Data Pribadi Siapkan Anggaran Persiapan 170 Juta Tahun Depan, Chang Chun-han Desak Legislatif Segera Sahkan UU Organisasi](https://udn.com/news/story/6656/9881373) — Laporan United Daily News mengenai belum disahkannya UU organisasi Komite Perlindungan Data Pribadi dan pernyataan Eksekutif Yuan

[^18]: [Insinyur Bocorkan Rahasia Menggunakan ChatGPT, Samsung Keluarkan Larangan! Batasi Penggunaan AI Generatif, Ketahuan Bisa Dipecat](https://www.bnext.com.tw/article/75096/samsung-ban-ai-gpt-may-23) — Laporan Digital Times Mei 2023 mengenai larangan penggunaan AI generatif pada perangkat perusahaan oleh Samsung

[^19]: [Amazon bars Meta's Muse AI from shopping on its site](https://www.engadget.com/2263659/amazon-bars-metas-muse-ai-from-shopping-on-its-site/) — Laporan Engadget September 2026 mengenai Amazon memblokir Muse untuk berbelanja atas nama pengguna

[^20]: [Undang-Undang Perlindungan Data Pribadi](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) — Ketentuan dan sejarah dari basis data regulasi nasional; Pasal 1-1 menetapkan Komite Perlindungan Data Pribadi sebagai otoritas berwenang
