---
title: 'Komunitas Open Source dan g0v'
description: 'Pada 2 Februari 2020, peta masker minimarket buatan insinyur Wu Zhan-wei diluncurkan; pada 6 Februari, sistem registrasi nama asli masker dimulai bersamaan dengan peluncuran peta masker apotek, yang kemudian berkembang hingga lebih dari 140 versi. Kisah ini bermula pada Oktober 2012, ketika Kao Chia-liang merasa geram melihat video promosi pemerintah yang menghabiskan lebih dari NT$40 juta, lalu ia mengubah huruf "o" pada gov.tw menjadi "0". Tanpa bos, tanpa anggaran, dan tanpa kantor, g0v berkembang dari visualisasi buku anggaran setebal 500 halaman hingga siaran langsung nonstop selama 24 hari saat Gerakan Mahasiswa 318. Kesimpulan dari eksperimen ini adalah: melakukan fork terhadap pemerintah bukanlah untuk menggulingkan pemerintah, melainkan untuk membuktikan adanya kemungkinan yang lebih baik.'
date: 2026-03-23
category: 'Technology'
tags: ['Teknologi', 'Komunitas Open Source', 'g0v', 'Teknologi Warga']
subcategory: '開源社群'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/開源社群與g0v.md'
sourceCommitSha: '1b8aee2ab6'
sourceContentHash: 'sha256:f8a81f63a14fbffb'
sourceBodyHash: 'sha256:0247040afa5d5a23'
translatedAt: '2026-12-31T17:15:14.828407+00:00'
patchedBy: 'ollama:gemma4:26b'
---

# Komunitas Open Source dan g0v

> **Ringkasan 30 Detik:** Pada tahun 2012, karena pemerintah menghabiskan banyak uang untuk membuat iklan yang tidak berbobot, sekelompok insinyur memutuskan untuk "fork pemerintah"—mengubah gov.tw menjadi g0v.tw, guna merancang ulang bagaimana seharusnya rupa sebuah pemerintahan. Delapan tahun kemudian, saat pandemi COVID-19 melanda, para pemrogram "amatir" ini berhasil membangun peta masker hanya dalam waktu 72 jam, yang memungkinkan seluruh rakyat Taiwan untuk memeriksa stok masker di apotek mitra asuransi kesehatan secara real-time. Ini bukanlah prestasi pemerintah, melainkan kemenangan warga negara.

Pada suatu malam di bulan Oktober 2012, Kao Chia-liang duduk di depan komputer sambil menonton iklan "Program Pendorong Momentum Ekonomi" milik pemerintah, dan ia merasa semakin geram. Pemerintah menghabiskan lebih dari NT$40 juta untuk memproduksi video promosi tersebut, namun isinya begitu kosong hingga membuatnya bertanya-tanya: bukankah akan lebih bermakna jika uang ini langsung dibuang ke selokan saja?

Malam itu, ia membuat keputusan yang mengubah Taiwan: **Jika pemerintah tidak bisa melakukannya dengan baik, kami sendiri yang akan melakukannya.**

Ia mengubah huruf "o" dalam domain pemerintah gov.tw menjadi angka "0", sehingga menjadi g0v.tw[^1]. Permainan kata yang sederhana ini melambangkan sebuah konsep baru: **fork the government**. Sama seperti perangkat lunak open source, jika versi aslinya bermasalah, maka buatlah sebuah cabang (fork) dan tulis ulang versi yang lebih baik sendiri.

## Fork Pemerintah: Eksperimen Warga di Era Digital

g0v tidak bertujuan untuk menggulingkan pemerintah, melainkan untuk menciptakan pemerintahan "paralel"—menggunakan cara kolaborasi open source untuk membayangkan kembali seperti apa seharusnya layanan pemerintah.

Pada **Desember 2012**, hackathon g0v yang pertama diadakan di Academia Sinica dengan partisipasi lebih dari 40 orang. Proyek pertamanya adalah menyelamatkan "Anggaran Umum Pemerintah Pusat" dari "neraka PDF" dan mengubahnya menjadi situs visualisasi interaktif.

Awalnya, dokumen anggaran pemerintah adalah PDF setebal lebih dari 500 halaman dengan angka dan tabel yang sangat padat, sehingga orang awam tidak bisa memahaminya sama sekali. Relawan g0v menyusun ulang data ini menjadi grafik interaktif—**hanya dengan satu klik, Anda bisa melihat ke mana uang pajak Anda dialokasikan oleh pemerintah.**

> **📝 Catatan Kurator**
> Pemilihan visualisasi anggaran pemerintah sebagai proyek pertama g0v bukanlah sebuah kebetulan. Anggaran adalah inti dari politik demokrasi—rakyat berhak tahu untuk apa pemerintah menggunakan uang mereka. Namun, dokumen anggaran tradisional memang dirancang agar sulit dipahami. g0v menggunakan teknologi untuk membongkar "ketidakterbukaan yang disengaja" ini.

Eksperimen kecil ini membuktikan satu hal: **Jika pemerintah tidak melakukannya, bukan berarti hal itu tidak bisa dilakukan. Hanya saja tidak ada yang mau mengerjakannya.**

## Gerakan Mahasiswa 318: Demonstrasi Kekuatan Civic Tech

Pada malam 18 Maret 2014, para mahasiswa menduduki Legislatif. Keesokan paginya, relawan g0v muncul di lokasi, bukan untuk berdemonstrasi, melainkan untuk "membangun infrastruktur".

**Tanpa ada yang mengorganisir, tanpa ada yang memberi komando.** Para partisipan komunitas g0v secara spontan melakukan hal-hal berikut:

- **Siaran Langsung (Live Streaming)**: Membangun sistem siaran langsung multi-kamera agar seluruh dunia dapat melihat situasi di dalam ruang sidang.
- **Integrasi Informasi**: Membuat folder hackfoldr[^2] untuk mengumpulkan, menyusun, dan memverifikasi berbagai informasi di internet secara real-time.
- **Kolaborasi Massa**: Membangun sistem catatan bersama (collaborative note-taking) agar warga yang tidak berada di lokasi tetap dapat berpartisipasi dalam pengumpulan data dan verifikasi fakta.
- **Koneksi Eksternal**: Menyediakan terjemahan langsung multibahasa agar media internasional dapat memahami tuntutan protes secara instan.

**Pendudukan selama 24 hari tersebut disiarkan secara kualitas tinggi (HD) tanpa putus.** Ini adalah pencapaian teknis yang luar biasa pada tahun 2014. Saat itu Facebook Live belum ada dan siaran langsung YouTube belum umum, namun relawan g0v menggunakan alat open source untuk membangun sistem siaran yang lebih stabil daripada media profesional.

Yang lebih penting, mereka membuktikan kekuatan dari "transparansi". Karena adanya siaran langsung, semua orang dapat melihat apa yang terjadi di dalam ruang sidang, sehingga mustahil bagi pemerintah untuk memutarbalikkan fakta. Model "mengawasi pemerintah dengan teknologi" ini kemudian dipandang oleh luar negeri sebagai sebuah templat potensial; Korea Selatan, Thailand, Jepang, dan Jerman pun menumbuhkan komunitas civic tech dengan karakteristik serupa[^3].

## Peta Masker: Keajaiban dalam 72 Jam

Pada awal Februari 2020, pandemi COVID-19 meledak di Taiwan. Pemerintah mengumumkan kebijakan registrasi nama asli untuk pembelian masker, di mana setiap orang dapat membeli dua buah masker per minggu. Masalahnya adalah: di mana bisa membelinya? Apotek mana yang masih memiliki stok?

**2 Februari**, peta masker minimarket yang dibuat oleh insinyur Wu Chan-wei diluncurkan[^9], yang mengandalkan laporan manual dari netizen mengenai jumlah stok[^10].

**3 Februari**, Komisioner Eksekutif Audrey Tang menemui Wu Chan-wei dan menyatakan melalui platform g0v bahwa pemerintah akan merilis data seperti peta apotek asuransi kesehatan, pengiriman masker, dan jumlah stok, serta berharap masyarakat dapat membantu mengembangkan versi baru dari peta masker tersebut[^4].

Pada **6 Februari** pukul 10 pagi, peta masker apotek diluncurkan, yang kemudian berkembang menjadi lebih dari 140 versi[^4].

Ini bukanlah proyek yang ditenderkan pemerintah kepada perusahaan TI, melainkan hasil dari para pemrogram di seluruh Taiwan yang "bekerja lembur secara sukarela". **Setiap orang ingin memberikan kontribusi dalam pencegahan pandemi, dan hal yang bisa dilakukan oleh para pemrogram adalah menulis kode.**

Versi yang paling populer meliputi:

- **Taiwan Mask Map** oleh Howard Wu: Antarmuka peta yang ringkas dan jelas.
- **Masih ada masker? (還有口罩嗎)** oleh netizen kiang: Mengintegrasikan ulasan apotek dan informasi jam operasional.
- **Beli masker di mana? (口罩哪裡買)** oleh Finjon Kiang: Mendukung fungsi pencarian melalui suara.

Dalam waktu 72 jam, Taiwan telah memiliki sistem pengecekan stok masker yang paling lengkap di dunia[^5]. **Ketika warga di negara lain masih mengantre untuk berebut membeli, orang Taiwan sudah dapat memeriksa melalui ponsel mereka berapa sisa masker di apotek terdekat.**

> **⚠️ Sudut Pandang Kontroversial**
> Ada pihak yang mengkritik pemerintah karena "melimpahkan tanggung jawab kepada sukarelawan", membiarkan masyarakat membangun sistem untuk pemerintah secara gratis. Namun, tanggapan komunitas g0v sangat lugas: Kami tidak dimanfaatkan oleh pemerintah; kami secara aktif memilih untuk memberikan kontribusi kepada masyarakat menggunakan keahlian kami sendiri. Terlebih lagi, peta masker berbasis _open source_ jauh lebih mudah digunakan, lebih inovatif, dan lebih sesuai dengan kebutuhan pengguna dibandingkan sistem yang dibuat sendiri oleh pemerintah.

## Keajaiban Kolaborasi Open Source

Model operasional g0v sangat sederhana: **tidak ada bos, tidak ada karyawan, tidak ada anggaran, dan tidak ada kantor.** Yang ada hanyalah sekelompok orang yang bersedia menggunakan teknologi untuk menyelesaikan masalah sosial, serta sebuah budaya kolaborasi _open source_.

### Budaya Hackathon

Setiap dua bulan sekali diadakan "Da Song" (hackathon skala besar), di mana para peserta mengajukan proposal, membentuk tim, dan melakukan implementasi langsung di lokasi[^11]. Alurnya adalah:

1. **Proposal Tiga Menit**: Siapa pun boleh naik ke panggung untuk menyampaikan ide.
2. **Pembentukan Tim Bebas**: Orang-orang yang tertarik dapat bergabung dengan proyek tersebut.
3. **Implementasi Langsung**: Mulai mengerjakan proyek pada hari yang sama.
4. **Presentasi Hasil**: Berbagi kemajuan yang dicapai hari itu pada sore harinya.

**Tidak ada orang yang akan ditolak, dan tidak ada ide yang akan disangkal.** Satu-satunya syarat adalah: proyek harus bersifat _open source_, sehingga orang lain dapat melanjutkan pengembangannya.

### Alat Kolaborasi

- **Saluran Slack**: Untuk diskusi harian dan berbagi informasi.
- **GitHub**: Manajemen kode dan kontrol versi[^6].
- **HackMD**: Dokumen kolaboratif dan notulensi rapat.
- **Trello**: Manajemen proyek dan pelacakan kemajuan.

### Tiga Semangat Inti

1. **Open Source**: Semua kode, data, dan dokumen dari setiap proyek bersifat terbuka untuk umum.
2. **Desentralisasi**: Tidak ada hierarki kepemimpinan; siapa pun dapat memulai sebuah proyek.
3. **Implementasi adalah yang Utama**: 「Talk is cheap, show me the code」 (Bicara itu murah, tunjukkan kodenya).

> **💡 Tahukah Anda?**
> Istilah "Song" dalam lingkaran g0v adalah singkatan dari hackathon. Hackathon skala besar satu hari penuh yang diadakan oleh kelompok pengorganisir setiap dua bulan sekali disebut "Da Song"; setelah acara berakhir, para peserta juga akan secara terbuka mengorganisir "Xiao Song" (hackathon skala lebih kecil) untuk melanjutkan pengerjaan proyek tersebut[^11]. Bagi mereka yang ingin mencoba pertama kali tetapi tidak tahu harus mulai dari mana, terdapat panduan pemula di situs resmi[^1].

## Proyek Penting dan Dampak Sosial

Selama 8 tahun, komunitas g0v telah menghasilkan ratusan proyek, banyak di antaranya berdampak langsung pada kebijakan pemerintah dan operasional sosial.

### Transparansi Prosedur Legislatif

**Risalah Sidang Legislatif** dulunya hanya tersedia dalam versi teks, sehingga masyarakat umum sulit memahami apa yang sebenarnya dilakukan oleh anggota legislatif di parlemen. Relawan g0v membangun platform "Transparansi Prosedur Legislatif" yang menyediakan:

- **Siaran Langsung**: Siaran langsung dari ruang sidang Legislatif.
- **Catatan Pidato**: Statistik dan pencarian konten pidato setiap anggota legislatif.
- **Catatan Pemungutan Suara**: Hasil pemungutan suara untuk undang-undang penting.
- **Pelacakan Proposal**: Proses lengkap sebuah rancangan undang-undang mulai dari pengajuan hingga pembacaan ketiga.

Hasilnya adalah: **Anggota legislatif mulai mempedulikan "data" mereka sendiri.** Tingkat kehadiran, jumlah interpelasi, dan jumlah proposal—angka-angka yang dulunya tidak dipedulikan siapa pun—kini telah dihitung oleh situs web untuk Anda. Perwakilan rakyat menyadari bahwa setiap gerak-gerik mereka diawasi, sehingga perilaku mereka mulai berubah.

### vTaiwan: Eksperimen Demokrasi Digital

Pada tahun 2014, g0v bekerja sama dengan pemerintah untuk meluncurkan platform vTaiwan[^7], yang memungkinkan warga berpartisipasi dalam proses pembuatan kebijakan. Kasus yang paling terkenal adalah kontroversi Uber:

Pada **tahun 2015**, operasional Uber di Taiwan memicu protes dari pengemudi taksi konvensional. Cara penanganan tradisional adalah pemerintah memutuskan secara sepihak, namun vTaiwan menyediakan jalan ketiga: membiarkan semua pemangku kepentingan berdialog di platform daring untuk menemukan solusi yang saling menguntungkan (_win-win solution_).

Setelah diskusi daring dan lokakarya fisik selama beberapa bulan, akhirnya terbentuklah kebijakan "Taksi Multidimensi" (多元計程車), yang melindungi hak pengemudi taksi konvensional sekaligus mengizinkan model layanan inovatif untuk tetap ada.

**Ini adalah pertama kalinya Taiwan menggunakan "demokrasi digital" untuk menyelesaikan sengketa kebijakan.**

### Penggerak Pemerintah Terbuka

Advokasi g0v berdampak langsung pada kebijakan pemerintah:

- **2012**: Proyek visualisasi anggaran mendorong pemerintah membuka data anggaran.
- **2013**: Proyek transparansi legislatif mendorong siaran langsung prosedur sidang parlemen.
- **2014**: Pasca Gerakan Bunga Matahari, pemerintah berkomitmen untuk mendorong revisi _Undang-Undang Keterbukaan Informasi Pemerintah_.
- **2015**: Platform vTaiwan menjadi saluran resmi partisipasi kebijakan pemerintah.
- **2016**: Audrey Tang menjabat sebagai Komisioner Digital, membawa pengalaman g0v ke dalam pemerintahan.

## Pengaruh dan Koneksi Internasional

Pengalaman g0v tidak hanya memengaruhi Taiwan, tetapi juga menginspirasi gerakan civic tech di seluruh dunia.

### Jaringan Code for All

g0v adalah anggota pendiri jaringan internasional **Code for All**[^8], yang bekerja sama erat dengan organisasi seperti Code for Japan, Code for Korea, dan Code for America di Amerika Serikat.

Pada **tahun 2019**, g0v summit diadakan di Taipei, mempertemukan komunitas civic tech dari lebih 30 negara untuk berbagi pengalaman dan teknologi.

### Kerja Sama Internasional Selama Pandemi

Selama pandemi tahun 2020, pengalaman peta masker g0v dipelajari oleh negara lain:

- **Italia**: Peta masker versi Roma.
- **Jerman**: Peta masker versi Berlin.
- **Amerika Serikat**: Peta PPE (Alat Pelindung Diri).
- **Korea Selatan**: 마스크맵 (_mask map_).

Relawan g0v juga secara proaktif membantu negara lain membangun sistem serupa, membagikan pengalaman teknologi pencegahan pandemi Taiwan kepada seluruh dunia.

## Tantangan dan Masa Depan

Sebagai "organisasi tanpa bos", g0v menghadapi tantangan yang dialami oleh semua komunitas open source.

### Keberlanjutan Proyek

Banyak proyek g0v adalah produk dari "momentum sesaat" dan kekurangan pemeliharaan jangka panjang. Peta masker sangat aktif selama pandemi, tetapi setelah pandemi berakhir, tidak ada lagi yang memeliharanya secara bertahap. **Bagaimana membuat proyek yang baik terus beroperasi adalah tantangan terbesar bagi g0v.**

### Kelelahan Partisipan

Partisipasi relawan dengan intensitas tinggi selama 8 tahun berturut-turut membuat beberapa kontributor awal mulai merasa lelah. Bagaimana menarik darah segar dan bagaimana membuat partisipasi lebih berkelanjutan adalah masalah yang harus dihadapi komunitas.

### Hubungan dengan Pemerintah

Hubungan g0v dengan pemerintah sangat halus: bekerja sama sekaligus mengawasi. Ketika pemerintah secara proaktif merangkul open source dan demokrasi digital, peran "perlawanan" g0v menjadi kabur. Bagaimana menjaga independensi dan semangat kritis di tengah kerja sama adalah tantangan yang berkelanjutan.

### Disinformasi dan Perang Informasi

Di era perang informasi, prinsip keterbukaan dan transparansi juga dapat disalahgunakan. Bagaimana tetap terbuka sambil menghindari menjadi saluran penyebaran disinformasi adalah tantangan baru.

## Sebuah Eksperimen yang Masih Berlanjut

Pada tahun 2012, saat Kao Chia-liang mengubah gov.tw menjadi g0v.tw, ia hanya ingin mengekspresikan ketidakpuasannya terhadap pemerintah. Dua belas tahun kemudian, g0v telah menjadi bagian dari demokrasi Taiwan dan juga kekuatan penting dalam gerakan civic tech di seluruh dunia.

Eksperimen ini membuktikan beberapa hal:

1. **Teknologi dapat menjadi alat partisipasi warga**, bukan sekadar sarana mencari keuntungan komersial.
2. **Keterbukaan dan transparansi lebih penting daripada efisiensi pemerintah**, karena transparansi akan membawa efisiensi.
3. **Kemarahan kecil dapat mengubah dunia**, asalkan Anda bersedia turun tangan melakukannya.
4. **Melakukan _fork_ terhadap pemerintah bukanlah menggulingkan pemerintah**, melainkan membuktikan adanya kemungkinan yang lebih baik.

Di era kemunduran demokrasi ini, g0v mengingatkan kita: **Warga negara bukanlah pengguna pemerintah, melainkan rekan pencipta.** Hal-hal yang tidak bisa dilakukan dengan baik oleh pemerintah, dapat kita lakukan sendiri. Hal-hal yang sudah dilakukan dengan baik oleh pemerintah, dapat kita bantu untuk menjadi lebih baik lagi.

Ini bukanlah sebuah revolusi yang telah berakhir, melainkan sebuah eksperimen yang terus berjalan. Setiap hackathon, setiap proyek baru, dan setiap baris kode sedang menjawab pertanyaan yang sama: Di era digital, seperti apa rupa demokrasi?

Jawabannya masih ditulis, dan setiap orang yang bersedia berkontribusi adalah penulis dari jawaban tersebut.

## Referensi

[^1]: [Situs Resmi g0v Zero Hour Government](https://g0v.tw/) — Portal komunitas g0v yang memperkenalkan kegiatan hackathon dan model operasional berbagai proyek

[^2]: [Folder Kolaborasi g0v hackfoldr](https://beta.hackfoldr.org/) — Platform kolaborasi dokumen dan data yang telah digunakan secara jangka panjang oleh komunitas g0v

[^3]: [A Guide to Win Democracy Back: Civic Tech Project and Community Handbook (Friedrich Naumann Foundation, 2025-06-09)](https://www.freiheit.org/fr/node/49973) — Buku panduan teknologi sipil yang disusun dengan partisipasi komunitas g0v dan diperkenalkan oleh Friedrich Naumann Foundation Jerman; menyebutkan bahwa g0v adalah salah satu kekuatan terpenting dalam demokrasi digital di Taiwan dan berpotensi menjadi model bagi dunia. Buku ini mencakup studi kasus dari Korea Selatan, Thailand, Jepang, dan Jerman

[^4]: [Manager: "Saya tidak membuat keputusan atau instruksi!" Tang Feng: Ketika tim progresif dan transparan, solusi terbaik akan muncul](https://www.managertoday.com.tw/articles/view/62063) — Mencatat proses pengembangan peta masker apotek dari tanggal 3 hingga 6 Februari 2020, serta jumlah versi setelahnya

[^5]: [Wawancara Pengembang Peta Masker](https://www.ithome.com.tw/news/136038) — Wawancara iThome dengan pengembang peta masker yang mencatat perjalanan para pengembang dalam terlibat dalam proyek pencegahan pandemi

[^6]: [Organisasi GitHub g0v](https://github.com/g0v) — Repositori kode dan catatan kolaborasi untuk proyek-proyek sumber terbuka (open source) komunitas g0v

[^7]: [Platform Demokrasi Digital vTaiwan](https://vtaiwan.tw/) — Platform diskusi kebijakan daring dan konsensus yang bekerja sama dengan pemerintah melalui g0v

[^8]: [Jaringan Internasional Code for All](https://codeforall.org/) — Situs resmi jaringan internasional Code for All yang menghubungkan organisasi teknologi sipil di seluruh dunia

[^9]: [風傳媒 (Blow Media): Sebelum Peta Masker Selesai, Ternyata Ada Cerita Mengharukan Ini](https://www.storm.mg/lifestyle/3159648) — Diterbitkan pada 30 Oktober 2020, menceritakan tentang Wu Zhan-wei yang mengunggah peta masker minimarket ke situs pribadinya pada tanggal 2 Februari pukul sepuluh pagi

[^10]: [科技新報 (TechNews): Di Balik Layar Hari Pertama Implementasi Sistem Nama Asli Masker](https://technews.tw/2020/02/08/behind-the-scenes-of-mask-real-name-system/) — Laporan tertanggal 8 Februari 2020, menjelaskan bahwa versi peta minimarket bergantung pada laporan manual dari netizen

[^11]: [Hackathon Zero Hour Government (g0v Hackathon)](https://jothon.g0v.tw/) — Halaman kegiatan hackathon yang menjelaskan bahwa acara diadakan dua bulan sekali selama satu hari, dengan presentasi proposal selama tiga menit dan laporan hasil selama lima menit; setelah acara, para peserta akan "mengajak kolaborasi secara terbuka"

## Topik Terkait

- [Open Culture Foundation (開放文化基金會)](/id/technology/open-culture-foundation): Yayasan di balik g0v yang menangani administrasi dan keuangan komunitas, serta kisah bagaimana ia berkembang menjadi penjaga hak digital.
- [Industri Semikonduktor](/id/technology/taiwan-semiconductor-industry): Fondasi kekuatan teknologi Taiwan.
- [Mini Taiwan Pulse](/id/technology/mini-taiwan-pulse-civic-tech): Implementasi open source pribadi untuk civic tech tahun 2026—menggunakan data terbuka TDX + Three.js untuk menggambar Taiwan dalam lintasan cahaya 3D.
