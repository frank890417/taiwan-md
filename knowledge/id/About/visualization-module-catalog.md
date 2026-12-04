---
title: 'Katalog Modul Visualisasi: Sembilan Belas Cara Melihat Data Taiwan'
description: 'Contoh modul visualisasi artikel Taiwan.md—menggunakan data nyata tentang hunian, populasi, medis, dan parlemen di Taiwan untuk merender setiap modul visualisasi tw-* sekali, dipadukan dengan sintaks dan prinsip desain graph.md.'
date: 2026-06-06
category: 'About'
tags:
  ['Visualisasi Data', 'Keadilan Hunian', 'Kebijakan Perumahan', 'Data Terbuka']
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-03T01:48:47+08:00'
---

# Katalog Modul Visualisasi: Sembilan Belas Cara Melihat Data Taiwan

> **Ikhtisar 30 Detik:** Halaman ini adalah "contoh hidup" dari sistem visualisasi Taiwan.md—merender sembilan belas jenis modul visualisasi artikel masing-masing satu kali, semuanya menggunakan data nyata Taiwan (rasio harga rumah terhadap pendapatan, perumahan nasional, penuaan populasi, referendum, rasio perawat-pasien, kursi parlemen). Ini adalah pasangan dari panduan editorial [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md): **graph.md membahas "kapan menggunakan jenis apa, cara terbaik melakukannya, dan bagaimana menulis sintaksnya", sementara halaman ini memungkinkan Anda melihat langsung "seperti apa bentuknya".** Setiap modul dirender murni dengan HTML/SVG, sehingga manusia, pembaca layar (screen reader), Google, dan crawler AI dapat membaca data yang sama—inilah alasan kami memilih visualisasi statis daripada grafik interaktif.

Saat menulis artikel tentang angka, ketakutan terbesar adalah menyajikan data sebagai tumpukan angka paragraf demi paragraf, di mana pembaca akan merasa hampa saat mencapai persentase ketiga. Tugas visualisasi adalah mengubah "prosa angka yang padat" menjadi "struktur yang dapat dibaca dalam sekali lihat" melalui proses penurunan entropi.

Namun, visualisasi Taiwan.md memiliki satu disiplin yang tidak dimiliki orang lain: **kami hanya membuat visualisasi yang "dapat dipahami oleh LLM (Large Language Model)"**. Grafik interaktif yang dibuat dengan D3 atau Canvas mungkin terlihat keren, tetapi crawler AI seperti GPTBot, PerplexityBot, dan ClaudeBot tidak menjalankan JavaScript; bagi mereka, grafik tersebut hanyalah ruang kosong. Sebaliknya, grafik yang kami buat menggunakan HTML semantik dan inline SVG menempatkan data langsung di dalam kode sumber, sehingga AI dapat membaca dan mengutip data orang pertama Taiwan dalam enam bahasa berbeda. **Visualisasi yang dapat dipahami oleh LLM adalah visualisasi kedaulatan.**

Sembilan belas modul di bawah ini disajikan secara berurutan, mulai dari "satu angka besar" yang paling sederhana hingga "peta ubin kota/kabupaten" dan "busur kursi parlemen". Versi lengkap sintaks dan prinsip desain tersedia di graph.md; di sini hanya menyertakan penjelasan singkat tentang "apa ini dan kapan menggunakannya".

## Angka Besar Data tw-figure

Jenis yang paling sederhana namun paling kuat: menempatkan angka dramatis dalam ukuran terbesar, memberikan perbandingan sebelum dan sesudah untuk menunjukkan transformasi. Cocok sebagai "sledgehammer stat" (statistik pemukul) untuk pembukaan yang langsung pada intinya.

```tw-figure
67.000 → 870.000 / ping
Harga jual perumahan nasional di Taipei Success dalam tahun 1985, hingga harga rata-rata agen properti pada tahun 2026—alamat yang sama, kenaikan sekitar 13 kali lipat.
Platform registrasi harga nyata (Perumahan Nasional Success)
```

## Grup Data tw-stat

Ketika sebuah paragraf berisi tiga atau empat angka kunci yang sejajar, daripada menulisnya dalam satu kalimat panjang, lebih baik menyusunnya dalam barisan kartu agar pembaca dapat memindainya dengan cepat.

```tw-stat
174.891 unit | Perumahan nasional yang dibangun langsung oleh pemerintah | 1976–1999
Lebih dari 390.000 unit | Total perumahan nasional secara luas | Hingga penghapusan pada tahun 2015
84,4% | Tingkat kepemilikan rumah pribadi di seluruh Taiwan | Tahun 2024
Sumber: Siaran pers penghapusan Undang-Undang Perumahan Nasional oleh Eksekutif Yuan, Platform Informasi Properti Kementerian Dalam Negeri
```

Modul editorial yang mengandung data (grup data, kartu perbandingan, poros kebijakan) harus menyertakan label `Sumber:` sama seperti modul grafik. Audit seluruh situs pada Juli 2026 menemukan bahwa tingkat pelabelan sumber pada modul yang diawasi oleh gerbang otomatis adalah 100%, sementara tiga modul frekuensi tinggi yang tidak diawasi ini justru memiliki empat puluh persen contoh tanpa sumber. Sekarang, mereka juga telah dimasukkan ke dalam gerbang viz-health.

## Kartu Perbandingan tw-versus

Perbandingan poin demi poin antara dua sistem, dua posisi, atau dua kondisi sebelum dan sesudah. Sisi kiri menggunakan warna hangat, sisi kanan warna dingin, dengan "vs" di tengahnya, memungkinkan perbedaan dibaca baris demi baris.

```tw-versus
Perumahan Nasional Taiwan | Perumahan HKSAR (Hong Kong)
Subsidi pemerintah, dijual murah ke penghuni | Subsidi pemerintah, dijual murah ke penghuni
Dapat dijual kembali dengan harga pasar setelah satu tahun | Penjualan di pasar terbuka harus "membayar selisih harga tanah" terlebih dahulu
Hampir seluruh kenaikan nilai menjadi milik pribadi | Kenaikan nilai ditarik kembali ke kas publik sesuai proporsi diskon asli
Stok publik hilang sekaligus | Keuntungan publik dapat ditarik kembali
Sumber: Buletin Legislatif, Komisi Perumahan Hong Kong
```

## Batang Proporsi tw-bars

Perbandingan nilai atau peringkat untuk kategori dalam jumlah sedikit. Panjang batang horizontal akan menyesuaikan secara otomatis berdasarkan nilai, dengan nilai maksimum memenuhi ruang. Modul data harus menambahkan baris `Sumber:` di bagian akhir, yang akan otomatis menjadi label sumber di bawahnya.

```tw-bars
Nasional 2014 | 8,41 kali
Nasional 2024 | 10,76 kali
Taipei 2024 | 16,60 kali | Puncak sejarah
Sumber: Platform Informasi Properti Kementerian Dalam Negeri, Pusat Studi Real Estat NCCU
```

## Diagram Waffle tw-waffle

Komposisi proporsi bagian terhadap keseluruhan. Seratus kotak mewakili seratus persen, lebih intuitif daripada diagram lingkaran—Anda benar-benar dapat menghitung kotaknya. Cocok untuk data di mana "total setiap kategori" berjumlah sekitar 100.

```tw-waffle
Komposisi Hunian Wina (2023)
Perumahan Sosial Kota | 21,9
Perumahan Sosial Laba Terbatas | 21,4
Hunian Pribadi | 20,4
Sewa Swasta | 36,3
Sumber: Statistik Perumahan Pemerintah Kota Wina (Stadt Wien)
```

## Poros Kebijakan tw-timeline

Konteks titik penting dari sistem atau kebijakan, dihubungkan melalui garis waktu titik-titik. Perlu dicatat bahwa ini adalah "bantuan visual", berbeda dengan penggunaan kronologi (seperti "Tahun 1975..." sebagai subjudul) pada teks utama.

```tw-timeline
1975 | Undang-Undang Perumahan Nasional diberlakukan | Pemerintah membangun dan menjual, menetapkan siklus tertutup "kualifikasi pembeli", subsidi tidak dapat dialihkan
2002 | Tembok itu diruntuhkan | Amandemen menghapus batasan kualifikasi pembeli, perumahan nasional dapat dijual kepada siapa pun setelah satu tahun
2015 | Penghapusan UU Perumahan Nasional | Alasan resmi: Tingkat kepemilikan rumah pribadi telah mencapai 85%, beralih ke perumahan sosial yang hanya disewakan tanpa dijual
2026 | Taoyuan memasang kembali gerbangnya | Hunian terjangkau: Penjualan kembali tidak boleh melebihi harga pembelian asli
Sumber: Buletin Legislatif, Siaran pers penghapusan Undang-Undang Perumahan Nasional oleh Eksekutif Yuan
```

## Kartu Kutipan tw-quote

Ketika satu kalimat dapat mewakili inti ketegangan seluruh artikel, perbesar menjadi kartu kutipan. Kutipan tidak perlu menambahkan tanda petik "" sendiri; modul akan menambahkannya. Kutipan harus verbatim dan dapat diverifikasi.

```tw-quote
Rumah seharga NT$30 juta berubah menjadi NT$60 hingga NT$70 juta... merampas dari yang miskin untuk membantu yang kaya, negara mengeluarkan uang untuk membantu orang kaya merenovasi rumah mereka
Lin Chih-chun | Pengacara, 2025 mengkritik proposal "Negara membayar untuk renovasi Perumahan Nasional Success"
```

## Bar Sumber tw-source

Mengumpulkan sumber data dari sebuah analisis ke dalam satu chip yang rendah hati di samping paragraf. Kredibilitas adalah bagian dari kurasi—media digital Taiwan sering lupa mencantumkan sumber, dan ini adalah hal yang dapat kami lakukan secara berbeda.

```tw-source
Platform Informasi Properti Kementerian Dalam Negeri, Registrasi Harga Nyata, Pusat Studi Real Estat NCCU, Buletin Legislatif, Komisi Perumahan Hong Kong
```

## Kotak Penjelasan tw-note

Kredibilitas artikel data setengahnya terletak pada "bagaimana Anda menghitungnya". Jurnalis menggunakan blok 【Penjelasan】 dalam jurnalisme data untuk menjelaskan metode perhitungan atau menggunakan (Catatan) untuk menandai koreksi; kami menjadikan konvensi ini sebagai modul. Baris pertama menulis salah satu dari `Penjelasan`/`Metode`/`Catatan`/`Koreksi`/`Pembaruan`, dan baris berikutnya masing-masing menjadi paragraf tersendiri.

```tw-note
Penjelasan
"Indeks Penuaan" pada halaman ini = Populasi usia 65 tahun ke atas ÷ Populasi usia 0–14 tahun × 100. Nilai 100 berarti jumlah lansia sama dengan jumlah anak-anak; angka yang lebih tinggi menunjukkan tempat tersebut semakin "berat di atas".
Tingkat penuaan dan indeks penuaan diambil dari statistik Departemen Pendaftaran Sipil Kementerian Dalam Negeri akhir tahun 2025; analisis lengkap untuk 22 kota/kabupaten dapat dilihat pada 〈Melihat Taiwan 22 Kota/Kabupaten dengan Data〉.
```

## Grafik Garis tw-line

Tren dari empat atau lebih titik waktu, digambar sebagai garis menggunakan inline SVG, dengan batas atas dan bawah sumbu y yang ditandai agar pembaca dapat melihat rentangnya. Yang paling krusial adalah—ia akan **secara otomatis menghasilkan tabel data tersembunyi**, sehingga pembaca layar dan crawler AI dapat membaca data mentahnya. Grafik untuk manusia, tabel untuk mesin; keduanya berasal dari sumber yang sama.

```tw-line
Kenaikan sepuluh tahun rasio harga rumah terhadap pendapatan nasional (kali)
Tahun | Nasional
2014 | 8,41
2016 | 9,32
2018 | 8,57
2020 | 9,20
2022 | 9,61
2024 | 10,76
Baseline: Titik awal 2014 | 8,41
Sumber: Pusat Studi Real Estat NCCU, Platform Informasi Properti Kementerian Dalam Negeri
```

Grafik garis juga mendukung **garis dasar (baseline)**: dengan menambahkan baris `Baseline: Label | Nilai`, ia akan digambar sebagai garis putus-putus tanpa titik ujung dan hanya memiliki satu label, sehingga secara visual terpisah dari urutan pengukuran aktual. Pembaca tidak akan salah mengartikan ambang batas tetap sebagai data yang diukur.

## Grafik Kemiringan tw-slope

Ketika Anda hanya memiliki "dua titik waktu", grafik garis akan menyia-nyiakan ruang kosong di tengahnya. Grafik kemiringan langsung membiarkan kemiringan garis penghubung antara dua ujung tersebut berbicara; siapa yang naik tajam, siapa yang menyalip siapa, dapat dilihat dalam sekali lirik. Menambahkan `*` di awal label dapat menekankan baris tertentu, sementara baris lainnya secara otomatis menjadi abu-abu sebagai konteks.

```tw-slope
Rasio harga rumah terhadap pendapatan: Siapa yang naik paling tajam dalam sepuluh tahun (kali)
2014 | 2024
Nasional | 8,41 | 10,76
*Taipei | 12,0 | 16,60
Sumber: Platform Informasi Properti Kementerian Dalam Negeri, Pusat Studi Real Estat NCCU
```

## Peta Panas tw-heatmap

Perbandingan matriks antara Wilayah × Indikator, atau Tahun × Kategori. Setiap kolom dinormalisasi menjadi intensitas warna; semakin besar angka, semakin hangat warnanya. Ini pada dasarnya adalah tabel HTML, sehingga secara alami dapat dibaca oleh AI—inilah alasan mengapa peta panas dalam sistem kami lebih baik daripada sekadar "satu gambar berwarna".

```tw-heatmap
Kota/Kabupaten | Rasio Harga Rumah terhadap Pendapatan (kali) | Rasio Beban KPR (%)
Taipei | 16,60 | 63,9
New Taipei | 13,03 | 56,9
Taichung | 11,11 | 48,0
Taoyuan | 9,0 | 40,0
Sumber: Platform Informasi Properti Kementerian Dalam Negeri
```

## Diagram Titik tw-dot

Jika grafik batang membandingkan "jumlah", diagram titik melihat "distribusi": semua titik jatuh pada skala yang sama, sehingga Anda dapat melihat siapa yang berkerumun dan siapa yang merupakan pencilan (outlier). Satu nilai per baris adalah _dot strip_; memberikan dua nilai akan menggambar interval "dari sini ke sana"; memberikan tiga nilai (`Estimasi Titik | Batas Bawah | Batas Atas`) akan menggambar gaya jajak pendapat yaitu "estimasi titik + pita ketidakpastian". Margin kesalahan pengambilan sampel ±3% tidak boleh diabaikan; ini adalah kejujuran penyajian yang paling sering dikorbankan pada tahun pemilihan. `*` juga dapat digunakan untuk penekanan.

```tw-dot
Polaritas tingkat penuaan: Kota/kabupaten termuda hingga tertua (Persentase usia 65 ke atas, %)
Hsinchu County | 15,08 | Termuda di Taiwan
Taoyuan | 16,72
Taichung | 17,40
New Taipei | 19,95
Tainan | 20,48
Kaohsiung | 20,79
*Chiayi County | 24,11 | Indeks penuaan tertinggi di Taiwan
*Taipei | 24,18 | Tertinggi di Taiwan
Sumber: Departemen Pendaftaran Sipil Kementerian Dalam Negeri, akhir tahun 2025
```

## Batang Tumpuk tw-stack

Diagram waffle cocok untuk komposisi "satu keseluruhan"; batang tumpuk cocok untuk **membandingkan komposisi lintas beberapa baris**—setiap baris dinormalisasi secara otomatis menjadi 100%, dan jika paragraf cukup lebar, nilai akan langsung dicantumkan di dalam blok warna.

```tw-stack
Tiga Referendum Energi Nuklir: Setuju vs Tidak Setuju (Persentase suara sah %)
Referendum | Setuju | Tidak Setuju
2018 Nuklir untuk Hijau | 59 | 41
2021 Restart Nuklir Keempat | 47 | 53
2025 Perpanjangan Nuklir Ketiga | 74 | 26
Sumber: Hasil resmi tiga referendum oleh Komisi Pemilihan Umum Pusat
```

## Piramida tw-pyramid

Batang yang saling membelakangi, satu kamp di kiri dan satu di kanan dengan label bersama di tengah, adalah bentuk grafik klasik dalam demografi. Di sini digunakan untuk melihat "ketidakseimbangan" (berat di atas) di enam kota/kabupaten: sisi kiri adalah anak-anak, sisi kanan adalah lansia; dengan membandingkan keduanya, penuaan bukan lagi sekadar persentase abstrak.

```tw-pyramid
Berat di Atas: Perbandingan proporsi populasi anak vs lansia di enam kota/kabupaten (%)
Kota/Kabupaten | 0–14 tahun | 65 tahun ke atas
Hsinchu County | 14,80 | 15,08
Taoyuan | 13,13 | 16,72
Taichung | 12,75 | 17,40
Taipei | 11,97 | 24,18
Keelung | 9,28 | 22,28
Chiayi County | 8,27 | 24,11
Sumber: Departemen Pendaftaran Sipil Kementerian Dalam Negeri akhir tahun 2025; proporsi anak dihitung dari Tingkat Penuaan ÷ Indeks Penuaan × 100
```

## Peta Ubin Kota/Kabupaten tw-tiles

Peta choropleth Taiwan memiliki dua masalah lama: luas wilayah Hualien dan Taitung yang besar mencuri bobot visual, dan bentuk Taiwan hasil gambar tangan AI seringkali menjadi "antara zaitun dan kentang". Peta ubin menyusun 22 kota/kabupaten menjadi blok dengan ukuran yang sama (tata letak terkunci dalam sistem sesuai posisi relatif yang nyata), setiap blok memiliki bobot yang sama, dan angka ditulis langsung di atasnya. Bentuknya selalu benar karena kami tidak menggambar bentuknya sama sekali.

```tw-tiles
Tingkat penuaan 22 kota/kabupaten di Taiwan (Persentase populasi usia 65 ke atas, %)
Taipei City | 24,18
New Taipei City | 19,95
Taoyuan City | 16,72
Taichung City | 17,40
Tainan City | 20,48
Kaohsiung City | 20,79
Keelung City | 22,28
Hsinchu City | 16,16
Chiayi City | 19,90
Hsinchu County | 15,08
Miaoli County | 20,23
Changhua County | 20,37
Nantou County | 22,66
Yunlin County | 21,76
Chiayi County | 24,11
Pingtung County | 21,84
Yilan County | 20,77
Hualien County | 21,52
Taitung County | 20,93
Penghu County | 21,03
Kinmen County | 19,69
Lienchiang County | 17,14
Sumber: Departemen Pendaftaran Sipil Kementerian Dalam Negeri, akhir tahun 2025
```

## Diagram Unit tw-iso

"174.891 unit" adalah angka yang akan dilupakan setelah dibaca; sembilan titik bulat yang dapat dihitung dengan jari tidak demikian. Diagram unit mengganti angka besar dengan unit terhitung "satu simbol = sekian banyak", ini adalah metode jurnalis saat membuat laporan khusus tentang perikanan laut dalam: mengubah angka raksasa yang tak terasa menjadi unit yang dapat dirasakan masyarakat. Simbol hanya menggunakan bilangan bulat (tidak dipotong setengah), nilai presisi ditulis di sampingnya.

```tw-iso
Berapa banyak perumahan nasional yang dibangun pemerintah dalam 24 tahun ini
Unit: ● = 20.000 unit
Dibangun langsung oleh pemerintah | 174.981 unit | 1976–1999
Total perumahan nasional secara luas | Lebih dari 390.000 unit | Hingga penghapusan pada tahun 2015
Sumber: Siaran pers penghapusan Undang-Undang Perumahan Nasional oleh Eksekutif Yuan
```

## Busur Kursi tw-arc

Komposisi kursi parlemen memiliki grafik khusus: matriks setengah lingkaran dengan titik, satu kursi satu titik, partai politik disusun dalam bentuk kipas yang berurutan. Diagram lingkaran membandingkan sudut (yang sulit diproses mata manusia), sedangkan busur kursi memungkinkan Anda menghitung titik secara langsung, dengan garis mayoritas ditarik tepat di posisinya. Di sini digunakan hasil Pemilihan Legislatif 2024: 113 kursi, tidak ada partai yang mencapai mayoritas; garis putus-putus itu adalah titik awal dari tarik-ulur proses pemakzulan besar setelahnya. Perhatikan bahwa ini adalah grafik parlemen: untuk pemilihan walikota/bupati di 22 kota/kabupaten yang bersifat "satu wilayah satu pemenang", gunakan peta ubin kota/kabupaten di bawah ini.

```tw-arc
Kursi Legislatif 2024: Tidak ada partai mayoritas (113 kursi)
Mayoritas: 57
KMT | 52
DPP | 51
TPP | 8
Independen | 2 | Cenderung Pan-Biru
Sumber: Komisi Pemilihan Umum Pusat
```

## Kisi Kelipatan Kecil tw-multiples

Satu grafik dengan lima garis akan membuat garis-garis tersebut kusut seperti mi; kelipatan kecil membagi setiap garis ke dalam kotaknya masing-masing, **di mana semua kotak menggunakan skala yang sama**, sehingga bentuknya dapat dibandingkan. Di sini digunakan perbandingan rasio perawat-pasien di tiga shift: peta panas (yang di atas) memberi Anda matriks presisi, sedangkan kelipatan kecil memberi Anda "bentuk di mana setiap level meningkat tajam saat larut malam, dengan peningkatan paling curam di tingkat dasar". Data yang sama, pertanyaan berbeda, pilih grafik yang berbeda.

```tw-multiples
Semakin dalam malam, semakin rendah tingkat rumah sakit, semakin banyak tempat tidur yang dijaga satu perawat (orang)
Kolom: Shift | Rasio Perawat-Pasien
--- Pusat Medis
Shift Pagi | 6
Shift Sore | 9
Shift Malam | 11
--- Rumah Sakit Regional
Shift Pagi | 7
Shift Sore | 11
Shift Malam | 13
--- *Rumah Sakit Daerah
Shift Pagi | 10
Shift Sore | 13
Shift Malam | 15
Sumber: Pengumuman standar rasio perawat-pasien tiga shift oleh Kementerian Kesehatan dan Kesejahteraan, 2024
```

## Peta Interaktif Eksternal tw-map

Sembilan belas jenis di atas adalah grafik statis yang sudah digambar saat pembangunan; jenis ini sengaja dibuat berbeda: ia menghubungkan artikel dengan peta interaktif sumber terbuka seperti [Mini Taiwan Pulse](/id/technology/mini-taiwan-pulse-civic-tech) yang dirancang untuk "disematkan". Bagaimana ia dapat berdampingan dengan prinsip kami bahwa "crawler AI dapat membacanya"? Melalui dua lapisan. Lapisan teks selalu ada di halaman: judul, nama dan tautan setiap sudut pandang, serta sumber data; manusia, pembaca layar, dan crawler AI dapat membacanya. Lapisan peta secara default tidak dimuat; pembaca harus menekan "Muat Peta Interaktif" untuk terhubung ke situs eksternal, sehingga sebelum ditekan, halaman ini tidak akan mengirimkan permintaan apa pun ke pihak ketiga mana pun atas nama Anda.

Kapan digunakan: ketika sebuah teks membahas tentang "di mana distribusi sesuatu berada, dan bagaimana ia bergerak", dan seseorang telah membuat data tersebut menjadi peta yang dapat dijelajahi sendiri. Kapan tidak digunakan: jika ingin membandingkan nilai rasio antar kota/kabupaten, gunakanlah peta ubin kota/kabupaten di atas agar angka dapat masuk ke dalam halaman.

```tw-map
36 lokasi potensial ladang angin lepas pantai dari New Taipei hingga perairan luar Pingtung, dengan 21 di antaranya berada di perairan luar Changhua
Perairan Barat: Zona Potensial Angin Lepas Pantai dan Turbin Darat | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Melihat lebih dekat perairan luar Changhua | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Sumber: Lapisan lokasi potensial angin lepas pantai Mini Taiwan Pulse (Migu) (diakses 2026-12-02, total 36 lokasi); posisi turbin darat © Kontributor OpenStreetMap
```

## Cara Menggunakan Modul Ini

Setiap modul ditulis sebagai blok ` ```tw-* ` di dalam Markdown artikel, menggunakan `|` untuk kolom, yang secara otomatis dikonversi menjadi tampilan seperti di atas saat pembangunan—penulis tidak perlu menulis HTML atau JavaScript apa pun. Sintaks lengkap, kapan harus menggunakan jenis tertentu, bagaimana membuat warna dan sumbu agar tidak menyesatkan, serta daftar periksa visualisasi sebelum publikasi, semuanya tersedia di [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

Sistem ini mengacu pada filosofi editorial media narasi visual [The Pudding](https://pudding.cool/)—pertanyaan mendahului data, kesimpulan harus jelas, dan pelabelan adalah tokoh utama—tetapi telah tumbuh menjadi organ yang sesuai untuk Taiwan.md sendiri: statis, multibahasa, dan dapat dibaca oleh AI. Konteks desain lengkap ditulis dalam [Laporan Desain Sistem Visualisasi](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

Untuk melihat bagaimana modul-modul ini diselipkan ke dalam narasi artikel mendalam yang nyata, bacalah [Perumahan Nasional dan Keadilan Hunian](/id/society/public-housing-justice)—sebagian besar data di halaman ini berasal dari penelitian tersebut.

## Sistem Ini Juga Terus Berevolusi

Halaman yang sedang Anda lihat ini sendiri adalah hasil dari tiga putaran evolusi. Karena ini adalah halaman yang membahas garis waktu, kami menggunakan modul poros kebijakan untuk menceritakan sejarahnya sendiri:

```tw-timeline
2026-06-06 | Kelahiran sepuluh modul | Setelah meneliti The Pudding dan klasifikasi grafik FT, muncul kelompok pertama: Angka Besar, Kartu Perbandingan, Batang Proporsi, Grafik Garis
2026-06-12 | Tumbuh menjadi tujuh belas dalam seminggu | Menambahkan Kemiringan, Diagram Titik, Tumpukan, Piramida, Peta Ubin Kota/Kabupaten, Diagram Unit; alat verifikasi piksel viz-shot lahir di hari yang sama, karena "markup ada" dan "terlihat benar" adalah dua hal yang berbeda
2026-07-16 | Sembilan belas modul, dan belajar enam bahasa | Busur Kursi dan Kisi Kelipatan Kecil ditambahkan; string sistem seperti "Sumber Data" kini dirender dalam enam bahasa, peta ubin kota/kabupaten versi Inggris dan Jepang tidak lagi terdegradasi menjadi grafik batang
Sumber: Laporan Desain dan Evolusi Sistem Visualisasi Taiwan.md (Juni 2026 hingga Juli 2026, terbuka di GitHub)
```

Fokus putaran ketiga sebenarnya bukan pada tipe grafik baru, melainkan pemeriksaan mandiri yang jujur. Audit seluruh situs menemukan: modul yang diawasi oleh gerbang otomatis memiliki tingkat pelabelan sumber 100%; tiga modul frekuensi tinggi yang tidak diawasi memiliki empat puluh persen tanpa sumber. Aturan telah ditulis di panduan editorial selama dua bulan, tetapi perilaku sepenuhnya mengikuti bentuk instrumen; jadi kali ini kami memperluas instrumen agar seluas aturannya. Dalam putaran yang sama, ditemukan juga bahwa string sistem pada halaman bahasa Inggris, Jepang, dan Korea semuanya dirender dalam bahasa Mandarin, bahkan satu karakter Mandarin Sederhana tercampur dalam label aksesibilitas tanpa ada yang menyadarinya. Bagi sistem yang mengklaim "membuat data Taiwan dapat dibaca oleh LLM dalam enam bahasa", sudut-sudut ini jauh lebih penting daripada fitur baru.

Penelitian terbaru juga mendukung jalur ini: akurasi AI multimodal dalam merekonstruksi nilai grafik dari gambar tidak dapat diandalkan; titik teks adalah hal yang benar-benar dapat dibaca secara stabil oleh mesin. Inilah alasan mengapa peta ubin menulis angka langsung di atas ubin, dan setiap grafik menyertakan tabel data tersembunyi. Proses penelitian lengkap dan keputusan desain ditulis dalam [Laporan Penelitian Mendalam dan Implementasi Sistem Visualisasi v3.0](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Bacaan Lanjutan**:

- [Perumahan Nasional dan Keadilan Hunian](/id/society/public-housing-justice) — Cerita lengkap di balik data hunian ini: bagaimana perumahan nasional berubah dari rumah murah menjadi tangga aset, sumber sebagian besar modul di halaman ini.
- [Melihat Taiwan 22 Kota/Kabupaten dengan Data](/id/geography/data-taiwan-22-cities) — Semua data penuaan untuk diagram titik, piramida, dan peta ubin kota/kabupaten di halaman ini berasal dari analisis lengkap 22 kota/kabupaten dalam artikel ini.
- [Diskusi Taiwan dan Energi Nuklir](/id/society/taiwan-nuclear-debate) — Cerita lengkap di balik tiga referendum pada batang tumpuk: memenangkan debat, kalah dalam sistem.
- [Hukum Medis](/id/society/medical-care-act) — Cerita lengkap di balik angka rasio perawat-pasien tiga shift pada kisi kelipatan kecil: hukum dapat menulis berapa banyak tempat tidur yang bisa dijaga, tetapi tidak dapat menulis apakah ada tangan yang menjaganya.
- [Pemakzulan Besar](/id/history/great-recall-movement-2024) — Kelanjutan dari garis mayoritas pada busur kursi: bagaimana Legislatif di mana tidak ada partai mencapai mayoritas berujung pada 31 kasus pemakzulan.
- [Krisis Penurunan Kelahiran di Taiwan](/id/society/taiwan-low-birth-rate-crisis) — Ketidakmampuan membeli rumah dan ketidakmampuan memiliki anak, sisi lain dari keadilan antargenerasi.

## Sumber Gambar

Artikel ini menggunakan 1 gambar berlisensi Creative Commons yang disimpan dalam `public/article-images/society/`:

- [Cakrawala Hunian Kota Taipei (Sudut Gunung Xiangshan)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Foto: Heeheemalu, 2026, CC BY-SA 4.0 (hero)

## Referensi

[^1]: [Platform Informasi Properti Kementerian Dalam Negeri](https://pip.moi.gov.tw/Publicize/Info/E1050) — Statistik perumahan resmi seperti rasio harga rumah terhadap pendapatan, rasio beban KPR, tingkat kepemilikan rumah pribadi, dll.

[^2]: [Pusat Studi Real Estat NCCU](https://rer.nccu.edu.tw/article/detail/2210058908437) — Indikator kemampuan beban harga rumah dari tahun ke tahun, sumber urutan rasio harga rumah terhadap pendapatan nasional untuk grafik garis dan batang proporsi di halaman ini.

[^3]: [Siaran pers penghapusan Undang-Undang Perumahan Nasional oleh Eksekutif Yuan](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Data resmi seperti total unit perumahan nasional (sekitar lebih dari 390.000 unit).

[^4]: [Data Statistik Populasi Departemen Pendaftaran Sipil Kementerian Dalam Negeri](https://www.ris.gov.tw/app/portal/346) — Rasio populasi usia 65 tahun ke atas dan indeks penuaan di setiap kota/kabupaten pada akhir tahun 2025, sumber data untuk diagram titik, piramida, peta ubin kota/kabupaten, dan kotak penjelasan di halaman ini; rantai verifikasi lengkap dapat dilihat pada 〈[Melihat Taiwan 22 Kota/Kabupaten dengan Data](/id/geography/data-taiwan-22-cities)〉.

[^5]: [Hasil Referendum Kasus ke-16 Tahun 2018 oleh Komisi Pemilihan Umum Pusat (PDF)](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — Persentase persetujuan tiga referendum nuklir (59%/47%/74%) adalah hasil resmi yang disahkan oleh KPU, rantai verifikasi per kasus dapat dilihat pada 〈[Diskusi Taiwan dan Energi Nuklir](/id/society/taiwan-nuclear-debate)〉.

[^6]: [CNA: Tidak ada partai mayoritas dalam Pemilihan Legislatif 2024](https://www.cna.com.tw/news/aipl/202401130361.aspx) — Distribusi 113 kursi pada busur kursi (KMT 52, DPP 51, TPP 8, Independen 2) adalah hasil yang disahkan oleh KPU, rantai verifikasi dapat dilihat pada 〈[Pemakzulan Besar](/id/history/great-recall-movement-2024)〉.

[^7]: [Pengumuman standar rasio perawat-pasien tiga shift oleh Kementerian Kesehatan dan Kesejahteraan (2024)](https://www.mohw.gov.tw/) — Nilai standar tiga tingkat × rasio perawat-pasien tiga shift untuk kisi kelipatan kecil, rantai verifikasi dapat dilihat pada 〈[Hukum Medis](/id/society/medical-care-act)〉.
