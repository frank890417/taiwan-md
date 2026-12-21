---
title: 'NVIDIA di Taiwan: Perusahaan Termahal di Dunia, Tanpa Satu Pun Chip yang Dibuat Sendiri'
description: 'Pada Computex Mei 2025, Jensen Huang mengenakan jaket kulitnya, sementara layar latar belakang menampilkan logo dari 55 pemasok Taiwan sekaligus—sebuah perusahaan Amerika secara terbuka menyebut seluruh industri pulau ini sebagai bagian dari dirinya. Dari surat yang ditulis untuk Morris Chang pada tahun 1996, hingga nilai pasar yang menembus US$5 triliun dan Pemerintah Kota Taipei yang menggelontorkan NT$4,434 miliar untuk menyediakan lahan baginya, NVIDIA menitipkan seluruh eksistensinya di Taiwan. Hal ini membuat Taiwan memegang sakelar global yang tidak bisa dimatikan, namun margin laba hanya 5%, sumber daya air dan listrik terkuras habis, serta risiko perang bertumpu di pulau ini: ketergantungan padanya tidak berarti Taiwan yang memegang kendali.'
date: 2026-06-22
category: 'Technology'
tags:
  [
    'NVIDIA',
    'Nvidia',
    'Jensen Huang',
    'AI',
    'Semikonduktor',
    'TSMC',
    'Rantai Pasokan',
    'Silicon Shield',
    'Kecerdasan Buatan',
    'Computex',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: false
researchReport: 'reports/research/2026-06/NVIDIA在台灣.md'
relatedDiary: ['2026-06-22-143854-nvidia-taiwan']
image: '/article-images/technology/computex-jensen-huang-2016.webp'
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/NVIDIA在台灣.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:94109025627100ea'
sourceBodyHash: 'sha256:0d136597d665ffbd'
translatedAt: '2026-12-21T00:47:02.815665+00:00'
---

# NVIDIA di Taiwan: Perusahaan Termahal di Dunia, Namun Tidak Memproduksi Satu Chip Pun Sendiri

> **Ringkasan 30 Detik:** NVIDIA pernah menjadi perusahaan paling berharga di bumi; pada 29 Oktober 2025, kapitalisasi pasarnya menembus US$5 triliun, yang pertama dalam sejarah[^1]. Namun, pada Desember 2026, harga sahamnya turun setengah dari titik tertinggi bulan Oktober, dengan kapitalisasi pasar sekitar NT$2,86 hingga NT$3,31 triliun, sehingga tidak lagi menjadi yang nomor satu di dunia[^72]. Meski demikian, NVIDIA tidak memiliki satu pun pabrik wafer sendiri; setiap chip AI diproduksi oleh TSMC, dan setiap server AI dirakit oleh Foxconn, Quanta, serta Wistron—Taiwan menangani 90% perakitan server AI global[^2]. Ketergantungan ini begitu dalam hingga NVIDIA telah menjadi pelanggan terbesar TSMC (menyumbang 19% dari pendapatan)[^3], bahkan arsitektur chipnya ditentukan secara terbalik oleh tingkat imbal hasil (_yield_) pengemasan di Taiwan[^4]. Masalahnya, memegang kendali atas urat nadi orang lain dan mendapatkan keuntungan dari pembagian hasil adalah dua hal yang berbeda: margin laba kotor NVIDIA mencapai 75%, sementara perusahaan ODM Taiwan hanya mendapatkan 5% hingga 8%[^5]. Artikel ini membahas bagaimana hubungan yang tidak seimbang ini berkembang menjadi seperti sekarang.

![Jensen Huang sedang berpidato di panggung Computex Taipei, mengenakan jaket gelap khasnya, dengan layar proyeksi besar di belakangnya dan penonton yang memenuhi kursi](/article-images/technology/computex-jensen-huang-2016.webp)
_Jensen Huang saat berpidato di Computex Taipei tahun 2016. Sejak tahun 2023, ia hampir setiap tahun kembali ke pameran ini untuk mengumumkan chip AI terbaru NVIDIA, sementara di bawahnya duduk seluruh rantai pasok Taiwan yang membuat chip-chip tersebut untuknya. Foto: NVIDIA Taiwan, 2016._

Pada 19 Mei 2025, di Taipei Nangang Exhibition Center. Jensen Huang berdiri di panggung utama Computex dengan jaket kulit khasnya. Di belakangnya, papan latar raksasa menyalakan dinding logo: Advantech, Accton, Delta Electronics, Gigabyte, Quanta, Wistron, Wiwynn, Foxconn, MediaTek, TSMC, UMC... satu per satu, hingga akhirnya berhenti pada logo 55 perusahaan Taiwan[^6]. Termasuk dalam video ucapan terima kasih di lokasi acara, total ada 122 perusahaan Taiwan yang disebutkan namanya[^6].

Itu adalah pertama kalinya orang Taiwan "melihat" seluruh industri mereka dipanggil namanya sekaligus oleh sebuah perusahaan Amerika.

Rasa bangga itu nyata, tetapi dinding tersebut menyimpan satu pertanyaan yang tidak terucap: setiap logo di dinding itu bekerja untuk perusahaan Amerika ini, sementara kekuasaan yang sebenarnya berada di tangan orang yang menampilkan dinding tersebut, bukan pada logo-logo di dindingnya.

<div
  class="video-embed"
  style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;"
>
  <iframe
    src="https://www.youtube.com/embed/TLzna9__DnI"
    title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025（Video Resmi Lengkap）"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>

_Versi lengkap pidato utama Jensen Huang di COMPUTEX pada 19 Mei 2025 (Saluran resmi NVIDIA). Melalui pidato inilah, dinding logo 55 perusahaan Taiwan tersebut diperlihatkan, dan NVIDIA mengumumkan rencana untuk mendirikan markas besar luar negerinya di Taipei._

## Sebuah Perusahaan yang Tidak Memproduksi Apa Pun, Menjadi yang Termahal di Bumi

NVIDIA adalah perwujudan ekstrem dari model bisnis "fabless" (tanpa pabrik semikonduktor). Ia merancang chip, tetapi tidak membangun pabrik, tidak membeli mesin litografi, dan tidak memproduksi satu pun wafer. Sebuah imperium dengan kapitalisasi pasar US$5 triliun ini tidak memiliki satu pun pabrik wafer milik sendiri.

Ia menyerahkan seluruh proses manufaktur kepada sebuah pulau di seberang Samudra Pasifik.

![Foto mikroskopis die chip GPU NVIDIA Ampere GA102 yang menunjukkan struktur sirkuit yang sangat padat](/article-images/technology/nvidia-ampere-ga102-die.webp)
_Mikrograf die chip NVIDIA Ampere GA102, diproduksi menggunakan proses 8 nm TSMC. NVIDIA merancangnya, tetapi setiap jalur sirkuit yang padat di atasnya ini diukir oleh pabrik-pabrik di Taiwan. Photo: Fritzchens Fritz, CC0._

Chip-chip yang paling menguntungkan (H200, Blackwell, dan Rubin yang akan segera hadir) semuanya bergantung pada proses 3 nm dan 4 nm milik TSMC[^7]. Dalam laporan tahunan yang diserahkan NVIDIA kepada Komisi Sekuritas dan Bursa Amerika Serikat (SEC), perusahaan mengakui konsentrasi ini secara tertulis: rantai pasokan perusahaan terutama terkonsentrasi di wilayah Asia-Pasifik, menggunakan pabrik manufaktur wafer seperti TSMC untuk memproduksi wafer semikonduktor[^8]. Kalimat ini tertulis dalam dokumen hukum perusahaan kepada SEC. Dengan kata lain, NVIDIA sendiri yang menetapkan Taiwan sebagai sumber risiko geopolitik terbesarnya.

Membuat chip saja tidak cukup. Agar sebuah GPU dapat menjadi perangkat komputasi, ia harus melalui proses pengemasan tingkat lanjut (advanced packaging) sebelum dipasang ke dalam server. Teknologi pengemasan CoWoS milik TSMC saat ini merupakan hambatan (bottleneck) global, di mana NVIDIA sendiri menyerap sekitar 60% dari kapasitas produksi CoWoS (estimasi media Taiwan bahkan lebih tinggi, mencapai 70%)[^9]. Setelah chip selesai dikemas, chip tersebut diserahkan kepada perusahaan Taiwan untuk dirakit: Ingrasys milik Foxconn membuat sistem rak GB200 NVL72, dengan estimasi E.SUN Securities bahwa pangsa pasarnya dalam perakitan rak AI melebihi 40%[^10]; Quanta memproduksi server cloud dengan pangsa pasar lebih dari separuh di 50 pusat data terbesar dunia[^11]; dan pabrik AI baru Wistron di Zhubei telah sepenuhnya dipesan oleh pesanan NVIDIA[^12].

```tw-stat
75,0% | Margin laba kotor tahunan NVIDIA FY2025 | Laporan Tahunan SEC
19%   | Pangsa pendapatan NVIDIA terhadap TSMC 2025 | Telah melampaui Apple sebagai pelanggan terbesar
~90%  | Pangsa Taiwan dalam manufaktur server AI global | Mencapai 100% jika menyertakan pemasok merek AS
~60%  | Pangsa NVIDIA terhadap kapasitas pengemasan CoWoS TSMC | Media Taiwan mengestimasi mencapai 70%
Sumber: NVIDIA SEC 10-K, TrendForce, MIC (Institute for Information Industry), Kementerian Ekonomi
```

Taiwan menguasai 90% manufaktur server AI global, dan jika menyertakan pemasok merek asal Amerika Serikat, angkanya menjadi 100%[^2]. Ini berarti, hampir setiap mesin fisik yang melakukan komputasi AI di muka bumi ini telah melewati tangan orang Taiwan.

Jika angka-angka ini ditumpuk, kontradiksi utamanya akan muncul: **Perusahaan paling berharga di dunia tidak memproduksi apa pun, karena seluruh eksistensinya dititipkan di Taiwan**. Taiwan adalah sakelar yang tidak bisa ia matikan.

Namun, memegang kendali atas urat nadi seseorang dan mendapatkan bagian uang dari orang tersebut adalah dua hal yang berbeda. Dinding berikutnya tersembunyi di balik 55 logo tersebut.

## Di Balik Dinding Logo, Adalah Dasar Kurva Senyum

Dalam industri manufaktur, terdapat sebuah konsep usang yang disebut "Kurva Senyum" (smile curve): tinggi di kedua ujung, dan rendah di bagian tengah. Mereka yang menguasai dua ujung—merek, desain, dan teknologi—mendapatkan keuntungan yang melimpah, sementara mereka yang bertanggung jawab pada bagian tengah untuk "perakitan dan manufaktur" mendapatkan margin keuntungan yang paling tipis. Posisi Taiwan saat ini berada tepat di bagian tengah tersebut.

Margin laba kotor tahunan NVIDIA untuk FY2025 adalah 75,0%, angka yang dilaporkan sendiri kepada SEC[^5]. Pada periode yang sama, berikut adalah margin laba kotor perusahaan Taiwan yang membantu merakit server untuk mereka: Foxconn 6,18%, Quanta 4,78% (terendah dalam hampir 15 kuartal), Wistron 5,21%, dan Wiwynn 7,2%[^13]. Margin laba NVIDIA kira-kira dua belas kali lipat dari Foxconn dan enam belas kali lipat dari Quanta.

```tw-bars
Siapa yang Mengambil Keuntungan: Margin Laba Kotor Rantai Pasok AI (%)
*NVIDIA | 75.0 | Desain, Merek, Ekosistem CUDA
Delta Electronics | 37.0 | Catu Daya, Pendingin (Sisi Teknologi)
Unimicron | 21.3 | Substrat ABF (Sisi Teknologi)
Wiwynn | 7.2 | Perakitan Server
Foxconn | 6.18 | Perakitan Sistem Rak
Wistron | 5.21 | Perakitan Server
Quanta | 4.78 | Perakitan Server Cloud
Sumber: NVIDIA SEC 10-K, Konferensi Pers Perusahaan (Kuartal FY2025–FY2026)
```

Ada satu hal yang berlawanan dengan intuisi dalam grafik ini: meskipun sama-sama perusahaan Taiwan, semakin dekat sebuah perusahaan dengan sekadar "perakitan", margin labanya semakin tipis; sebaliknya, semakin dekat dengan "teknologi", marginnya justru semakin tinggi. Delta Electronics yang membuat catu daya dan sistem pendingin memiliki 37%, sementara Unimicron yang membuat substrat ABF diperkirakan sebesar 21,3%[^14]. Perbedaannya bukan pada "apakah itu perusahaan Taiwan", melainkan pada "di bagian mana Anda berdiri dalam kurva tersebut". Pada bagian perakitan, siapa pun yang mengerjakannya akan mendapatkan margin yang sama tipisnya.

> 📝 **Catatan Kurator**: Morgan Stanley pada Mei 2026 telah menghitung angka yang lebih menyakitkan—margin laba kotor nilai tambah perakitan sistem perangkat lengkap bagi pabrik ODM turun dari 2,7% pada generasi rak GB300 sebelumnya, menjadi 1,9% pada generasi VR200 berikutnya[^15]. Artinya, setiap kali NVIDIA meluncurkan chip baru yang lebih kuat, perusahaan Taiwan harus mengeluarkan modal yang lebih besar namun dengan tingkat keuntungan yang lebih rendah. Semakin jauh rantai pasok ini bergerak maju, bagian dasar kurva tersebut semakin tertekan hingga menjadi sangat datar. Logo terlihat megah di dinding, tetapi margin laba sangat tipis di dasar kurva; kedua hal ini bisa terjadi secara bersamaan.

Kebanggaan dan pengorbanan saling tarik-menarik dalam satu rantai yang sama. Karena ledakan AI, pasar saham Taiwan melonjak sehingga tingkat pertumbuhan ekonomi Taiwan pada tahun 2025 mencapai sekitar 7,37%, menjadikannya yang tercepat dalam lima belas tahun terakhir dan masuk ke jajaran teratas global[^16]. Namun, Jiang Min-hua, seorang akademisi yang meneliti ekonomi Taiwan, menunjukkan sebuah angka yang dingin: mayoritas orang Taiwan tidak merasakan manfaat dari ekonomi yang makmur ini[^16]. 10% penduduk dengan pendapatan tertinggi mengambil 48% dari seluruh pendapatan di Taiwan, sementara 50% lapisan terbawah hanya mendapatkan 12%[^16]. Jika dikonversi, pendapatan per kapita 10% orang teratas adalah dua puluh kali lipat dari 50% orang terbawah.

Sebuah tulisan opini dari _The Reporter_ pada Juni 2026 menggambarkan divergensi model K ini secara lebih konkret: "populasi tenaga kerja langsung dalam rantai pertumbuhan utama AI, semikonduktor, dan elektronik mencakup kurang dari 10% dari total populasi pekerja"[^17]. Seseorang yang bekerja di industri jasa makanan dengan total gaji bulanan NT$38.484 hanya memiliki pendapatan sebesar 34,6% dari industri manufaktur komponen elektronik[^17]. Bonus dari AI itu nyata, hanya saja ia terkonsentrasi di tangan pemilik modal dan segelintir insinyur; mayoritas orang hanya berdiri di luar gelombang tersebut untuk menonton.

Inilah makna lapisan pertama dari "tidak bisa lepas, tapi bukan berarti memegang kendali": Taiwan memegang saklarnya, tetapi yang dibagikan hanyalah 5%.

## Taiwan Pernah Menopangnya, dan Juga Hampir Menghancurkannya

Untuk memahami bagaimana hubungan yang tidak seimbang ini bermula, kita harus kembali ke akhir 1990-an, saat NVIDIA masih sedang berpacu dengan kematian.

NVIDIA didirikan pada tahun 1993, dan dalam beberapa tahun pertama, perusahaan ini berkali-kali berada di ambang kebangkrutan. Saat meluncurkan chip grafis RIVA 128 pada Agustus 1997, saldo kas perusahaan "hanya tersisa gaji satu bulan" [^18]. Selama masa itu, Jensen Huang selalu membuka setiap rapat bulanan perusahaan dengan pepatah bahasa Inggris yang sama: Perusahaan kita hanya berjarak tiga puluh hari dari kebangkrutan [^18]. Kalimat ini kemudian menjadi keyakinan internal NVIDIA, tetapi kalimat tersebut tidak pernah diucapkan dalam bahasa Mandarin.

Hal yang benar-benar menyelamatkan NVIDIA dari krisis saat itu adalah suntikan dana sebesar US$5 juta dari SEGA, bukan Taiwan [^19]. Poin ini harus dijelaskan terlebih dahulu, karena pernyataan bahwa "Taiwan telah menyelamatkan NVIDIA" sering kali disampaikan dengan cara yang terlalu romantis.

Peran yang dimainkan Taiwan adalah hal lain: urat nadi manufaktur. Sekitar tahun 1996, Jensen Huang yang berusia 32 tahun menulis surat kepada pendiri TSMC, Morris Chang, menanyakan apakah TSMC dapat memproduksi chip untuk NVIDIA melalui jasa maklon [^20]. Mi Yu-jie dari TSMC kemudian mengenang pada tahun 2025 bahwa "kerja sama mendalam ini dimulai pada saat yang krusial, yaitu tahun 1997", di mana "Morris Chang secara pribadi menghubungi pendiri NVIDIA, Jensen Huang, untuk menanggapi permintaan layanan maklon NVIDIA" [^21]. Pada tahun 1998, kedua belah pihak secara resmi menandatangani kontrak, dan TSMC menjadi pabrik manufaktur wafer utama bagi NVIDIA [^20]. Pembagian kerja "desain di Silicon Valley, manufaktur mengandalkan TSMC" sejak saat itu telah memindahkan raga fisik NVIDIA ke pulau ini.

> 💡 **Tahukah Anda**: Versi yang beredar menyebutkan bahwa ketika Jensen Huang menerima telepon dari Morris Chang, ia dengan penuh semangat berteriak kepada orang-orang di sampingnya agar diam karena Morris Chang sedang menelepon [^22]. Adegan ini adalah penuturan tangan kedua dan nadanya mungkin tidak sepenuhnya akurat, tetapi hal itu menangkap sebuah kenyataan: bagi perusahaan kecil yang hampir bangkrut saat itu, satu panggilan telepon dari TSMC dianggap sebagai tali penyelamat.

Hanya saja, tali ini juga hampir berubah menjadi tali gantungan: pada tahun 1998, terjadi kesalahan dalam proses kimia di TSMC yang menyebabkan sejumlah besar chip NVIDIA rusak, yang hampir kembali melumpuhkan perusahaan tersebut [^23]. Jadi, cara penyampaian yang lebih jujur adalah: Taiwan bukanlah "penyelamat kebangkrutan" NVIDIA; Taiwan adalah "urat nadi manufaktur"-nya—urat nadi ini terikat secara dua arah, Taiwan pernah menopangnya, dan juga pernah hampir menghancurkannya. Simbiosis tidak pernah berupa budi baik satu arah.

Cerita selanjutnya sudah cukup dikenal oleh banyak orang. Pada tahun 2006, NVIDIA meluncurkan CUDA, yang saat itu dianggap sebagai keputusan gila oleh hampir semua orang. Pada tahun 2012, seorang mahasiswa pascasarjana bernama Alex Krizhevsky menggunakan dua kartu grafis NVIDIA GTX 580 di kamar tidur rumah orang tuanya untuk melatih AlexNet, menurunkan tingkat kesalahan pengenalan gambar ImageNet dari 26% menjadi 15,3% [^24]. Momen ini membuktikan bahwa GPU adalah mesin bagi pembelajaran mendalam (_deep learning_). Pada tahun 2022, ChatGPT memicu dahaga dunia akan daya komputasi, dan sejak saat itu kapitalisasi pasar NVIDIA melonjak seperti roket.

```tw-timeline
1993 | NVIDIA didirikan di Silicon Valley | Jensen Huang dan dua orang lainnya, membuat chip grafis
1996 | Jensen Huang menulis surat kepada Morris Chang | Meminta maklon TSMC, resmi menandatangani kontrak pada 1998, raga fisik berpindah ke Taiwan
2006 | Peluncuran CUDA | Mengubah GPU menjadi platform komputasi umum, saat itu dianggap keputusan gila
2012 | AlexNet dilatih dengan dua GTX 580 | Membuktikan GPU = mesin pembelajaran mendalam
2022 | ChatGPT hadir | Permintaan daya komputasi global meledak, kapitalisasi pasar NVIDIA melesat
2025 | Kapitalisasi pasar menembus US$5 triliun | Perusahaan pertama dalam sejarah, di tahun yang sama mengumumkan pendirian kantor pusat luar negeri di Taiwan
Sumber: 《The Nvidia Way》, Acquired podcast, Wikipedia, CNBC
```

Dari sebuah perusahaan kecil yang berjarak tiga puluh hari dari kebangkrutan, hingga menjadi perusahaan US$5 triliun pertama dalam sejarah—setiap chip di antaranya dibuat di Taiwan.

![Jensen Huang memegang GPU RTX Blackwell dalam pidato utama CES 2025](/article-images/technology/jensen-huang-ces-2025-blackwell.webp)
_Jensen Huang mengangkat generasi terbaru GPU Blackwell di CES 2025. Dari seorang pendiri yang setiap rapat bulanan harus berkata "kita hanya berjarak tiga puluh hari dari kebangkrutan", hingga memegang chip yang diperebutkan oleh seluruh dunia ini—dan chip ini tetap harus dibuat di Taiwan agar dapat terwujud. Photo: Pronoia, CC0._

## Apakah Status "Tak Tergantikan" Memiliki Batas Waktu?

Hal ini membawa kita pada sebuah pertanyaan yang harus dihadapi dengan jujur: apakah status "tak tergantikan" milik Taiwan ini bersifat permanen, atau memiliki batasan waktu?

Dalam jangka pendek, batasannya sangat kaku hingga hampir tidak ada celah: antara tahun 2025 hingga 2027, GPU AI tercanggih NVIDIA, mulai dari manufaktur hingga pengemasan akhir, 100% bergantung pada lini produksi CoWoS-L milik TSMC yang berada di dalam wilayah Taiwan[^25]. TSMC menguasai sekitar 90% hingga 92% proses maju di bawah 5nm secara global, dan kapasitas produksi pengemasan majunya melebihi total seluruh pesaingnya[^26]. Penelitian dari Profesor Zhou Yuncai dari NTUST menjelaskan dengan sangat gamblang: dalam jangka pendek, mendiversifikasi manufaktur TSMC tidaklah layak dilakukan; membangun satu pabrik wafer mutakhir baru membutuhkan waktu tiga hingga empat tahun dan biaya lebih dari NT$33 miliar (US$1 miliar)[^27].

Bukti teknik terkuat tidak ditemukan dalam laporan mana pun, melainkan pada desain produk NVIDIA sendiri. Generasi berikutnya, Rubin Ultra, awalnya direncanakan menggunakan pengemasan "empat die", namun TrendForce pada April 2026 menunjukkan bahwa penggunaan empat die akan membuat luas area pengemasan membengkak hingga 7,5 sampai 8 kali lipat dari batas maksimal reticle, yang akan "sangat menghambat yield (hasil produksi) dan biaya". Oleh karena itu, desainnya "sekarang beralih ke arsitektur dua die"[^4]. Kalimat ini harus dibaca perlahan: batasan fisik berupa yield pengemasan di Taiwan secara terbalik menentukan seperti apa bentuk chip NVIDIA. Bahkan perusahaan desain chip terkuat di dunia pun harus mengubah desain mereka mengikuti yield di Taiwan; ini telah menjadi titik hambatan pada tingkat fisik yang begitu kaku hingga tidak ada ruang untuk negosiasi.

Namun, "batasan keras jangka pendek" tidak sama dengan "selamanya". Taiwan pernah memiliki pengalaman pahit di masa lalu.

Pada tahun 2002, Taiwan mendorong kebijakan industri "Dua Bintang Dua Triliun", di mana panel layar dan DRAM (memori) juga pernah dianggap sebagai urat nadi pertahanan negara yang tak tergantikan. Apa hasilnya? Karena kurangnya teknologi inti, investasi penelitian dan pengembangan hanya sebesar 6%, jauh lebih rendah dari angka 10% hingga 21% di Korea, Jepang, AS, dan Eropa; kedua industri ini akhirnya dikuras habis oleh Korea Selatan dan Tiongkok. Tinjauan dari United Daily News di kemudian hari sangat menyakitkan: "Pabrik panel yang sempat berjaya dan pabrik memori di industri semikonduktor, beberapa tahun kemudian mengalami kerugian besar akibat kelebihan pasokan di pasar internasional. Netizen bahkan mengejek mereka sebagai 'Mao Shan Dao Shi' (Mao San Dao Si), yang berarti margin laba kotor produk mereka hanya 3% hingga 4%. 'Industri Dua Bintang Dua Triliun' pun jatuh menjadi 'Industri Dua Triliun yang Menyedihkan'."[^28]

> ⚠️ **Apa perbedaannya dengan kasus panel dan DRAM kali ini**: Panel dan DRAM saat itu dikuras karena Taiwan tidak menguasai teknologi inti, sehingga siapa pun bisa mengejarnya. Parit pertahanan (moat) AI kali ini tampak jauh lebih dalam—TSMC memang menguasai IP proses, dan yield pengemasan CoWoS serta keterikatan ekosistemnya bukanlah sesuatu yang bisa direplikasi hanya dengan menggelontorkan uang selama tiga hingga lima tahun. Namun, ini bukan alasan bagi Taiwan untuk berpuas diri. SMIC telah menyatakan produksi massal untuk 5nm, meskipun yield-nya hanya sepertiga dari TSMC dan biayanya 50% lebih mahal, tertinggal sekitar lima tahun[^29]. Namun, dalam industri teknologi, lima tahun bukanlah waktu yang selamanya. Menganggap "ketergantungan mendalam" sebagai "keamanan abadi" adalah kesalahan yang sama dengan yang dilakukan orang-orang pada tahun 2002.

Setelah tahun 2028, celah mulai muncul. Pada Desember 2025, NVIDIA menginvestasikan sekitar US$5 miliar untuk mengambil saham di Intel, dengan tujuan sebenarnya adalah "memastikan prioritas dalam mendapatkan kapasitas pengemasan maju milik Intel di Amerika Serikat", yang diperkirakan akan digunakan untuk arsitektur Feynman pada tahun 2028[^30]. Pabrik pengemasan AP1 TSMC di Arizona diperkirakan akan mulai produksi massal pada tahun 2028[^31]. Powertech dari Taiwan telah mengembangkan pengemasan PiFO yang menyaingi CoWoS-L, dengan biaya produksi sekitar 30% lebih rendah, dan "banyak perusahaan chip AI Amerika" sudah berebut untuk bekerja sama[^32]. Semua ini adalah tanda-tanda pergeseran nyata, hanya saja saat ini belum masuk ke dalam rantai pasokan utama GPU tercanggih NVIDIA.

Ada satu angka yang paling baik menjelaskan kerumitan situasi saat ini: TrendForce memperkirakan bahwa kesenjangan antara pasokan dan permintaan CoWoS akan menyusut dari sekitar 20% saat ini menjadi sekitar 10% pada akhir tahun 2026[^33]. Namun, cara kesenjangan tersebut menyusut adalah melalui ekspansi kapasitas oleh TSMC sendiri, bukan karena adanya pemasok pengganti yang mengisi celah tersebut[^33]. Artinya, hingga hari ini, hambatan ini masih hanya bisa diselesaikan oleh Taiwan sendiri.

Status "tak tergantikan" adalah fakta teknik, tetapi ia memiliki batasan keras yang tertulis di sekitar tahun 2028. Kartu as milik Taiwan memiliki masa kedaluwarsa.

## NT$4,434 Juta: Sebuah Kota, Membersihkan Lahan demi Perusahaan Bernilai Triliunan

Jika margin laba kotor adalah timbangan kekuasaan yang abstrak, maka peristiwa yang terjadi di Beitou Shilin Technology Park, Taipei pada paruh kedua tahun 2025 adalah potongan paling tajam dari timbangan tersebut.

Masalah ini bermula dari tahun 2021: Saat itu, Pemerintah Kota Taipei melelang dua lahan di Beitou Shilin Technology Park (Beishi Ke), yaitu T17 dan T18 (total 3,89 hektar) dengan hak guna bangunan selama 50 tahun, dan Shin Kong Life menjadi satu-satunya penawar yang memenangkan lelang dengan harga NT$4,4 miliar[^34]. Selama tiga tahun berikutnya, lahan tersebut dibiarkan kosong dan ditumbuhi semak belukar.

Pada Mei 2025, Jensen Huang mengumumkan di Computex bahwa markas besar luar negeri NVIDIA, "Constellation Headquarters", berencana untuk berlokasi di Beitou Shilin Technology Park[^35]. Namun masalah muncul: hak guna bangunan lahan tersebut masih berada di tangan Shin Kong Life, dan hak guna bangunan milik pemerintah tidak dapat dialihkan secara langsung. NVIDIA, Shin Kong Life, dan Pemerintah Kota Taipei terjebak dalam kebuntuan selama lima bulan terkait lahan ini[^36].

Solusi akhirnya adalah Pemerintah Kota Taipei mengeluarkan uang untuk meminta Shin Kong Life mundur. Pada 12 November 2025, Dewan Kota Taipei menyetujui tanpa keberatan biaya pembatalan kontrak sebesar NT$4,434 miliar, yang akan dibayarkan oleh pemerintah kota kepada Shin Kong Life untuk mengambil kembali lahan tersebut[^37]. Angka ini jika disebutkan adalah: NT$4.434.064.085 (Empat miliar empat ratus tiga puluh empat juta enam puluh empat ribu delapan puluh lima New Taiwan dolar)[^37].

```tw-figure
NT$4,434,064,085
Biaya pembatalan kontrak yang dibayarkan Pemerintah Kota Taipei kepada Shin Kong Life untuk mengambil kembali lahan di Beitou Shilin Technology Park dan menyerahkannya kepada NVIDIA (disetujui Dewan pada 12/11/2025)
Dewan Kota Taipei, CNA, iNews
```

Tagihan pembatalan kontrak yang dikirimkan oleh Shin Kong Life memicu kemarahan di dewan. Anggota legislatif dari KMT, You Shu-hui, menulis saat menerima tagihan tersebut: "Melihat dalam 8 halaman tagihan Shin Kong Life, bahkan biaya pembersihan semak, pemeliharaan lingkungan, penyesuaian logo, hingga biaya notaris pun harus dibayar oleh Pemerintah Kota Taipei, saya hanya bisa tersenyum pahit. Bukankah pemeliharaan lingkungan seharusnya menjadi tanggung jawab penyewa? Bahkan biaya penyesuaian logo hasil merger antara Taishin dan Shin Kong juga harus dibayar oleh Pemerintah Kota Taipei? Benar-benar keterlaluan... ahh (tiga kali desahan pasrah)."[^38] Namun, pada akhirnya ia tetap memberikan suara setuju, sambil menambahkan kalimat yang mewakili suasana di ruangan tersebut: "Tagihan dari Shin Kong Life memang tidak masuk akal, tetapi kepentingan yang lebih besar harus diutamakan"[^38].

Hari itu, dewan menampilkan pemandangan yang langka: partai Biru (KMT), Hijau (DPP), dan Putih (TPP) jarang sekali terlihat harmonis; fraksi DPP bahkan berseru, "Dukung NVIDIA, segera tanda tangani kontrak"[^39]. Satu lahan dan satu perusahaan asing berhasil membuat partai-partai politik yang biasanya saling serang menjadi satu suara.

> 📝 **Catatan Kurator**: Perlu berhenti sejenak untuk melihat struktur kekuasaan ini. Demi membiarkan sebuah perusahaan bernilai triliunan dolar menetap, pemerintah kota dan dewan sebuah kota menggunakan dana publik, melintasi batas partai, dan mengatasi segala rintangan untuk membersihkan lahan yang sedang ditempati oleh penyewa sebelumnya bagi perusahaan tersebut. NVIDIA tidak mengeluarkan NT$4,434 miliar ini; uang ini ditalangi terlebih dahulu oleh pembayar pajak di Taipei (di mana total biaya internal Shin Kong Life dan pajak yang telah dibayarkan adalah NT$1,441 miliar, yang kemudian ditanggung secara keseluruhan oleh NVIDIA)[^40]. "Tidak bisa lepas, bukan berarti berkuasa penuh" mendapatkan bentuk yang paling nyata di sini: ketika Anda terlalu membutuhkan seseorang untuk tetap tinggal, Anda akan membayarkan tagihan yang seharusnya tidak perlu Anda bayar.

## Markas Besar sebagai Ikon, atau Akar yang Telah Tertanam

Apa yang sebenarnya diberikan NVIDIA kepada Taiwan? Hal ini harus dilihat dari dua aspek agar tidak salah dalam menilainya.

Pertama adalah "ikon": Markas besar Constellation meniru desain "Starship" dari markas besar di Amerika Serikat, yang akan menampung sekitar 4.000 orang. Pada 3 Desember 2026, tinjauan kota telah menyetujui dinding kontinu bawah tanah (_continuous diaphragm wall_), dengan estimasi konstruksi dimulai pada tahun 2027, sementara desain seluruh area akan diajukan untuk peninjauan terpisah[^41][^73]. Jika hanya melihat hal ini, keraguan apakah "markas besar tersebut hanyalah operasi PR" bukanlah tanpa alasan.

Kedua adalah "akar yang telah lama tertanam". NVIDIA tidak baru datang ke Taiwan pada tahun 2025. Mereka sudah memiliki kantor di Neihu, Taipei, dengan jumlah karyawan saat ini sekitar 1.800 orang (ini adalah estimasi media, bukan angka resmi)[^42]. Pada tahun 2021, mereka telah mendapatkan persetujuan dari Kementerian Ekonomi untuk "Proyek Pusat Penelitian dan Pengembangan Inovasi AI", dengan total investasi sebesar NT$24,3 miliar dan subsidi pemerintah sebesar NT$6,7 miliar, serta rencana merekrut 1.000 anggota tim R&D baru antara tahun 2022 hingga 2027[^43]. Pada November 2025, mereka mendirikan "Taiwan NVIDIA Classic Co., Ltd.", dengan modal yang meningkat dari NT$1 miliar menjadi NT$3,3 miliar—ini adalah badan hukum independen yang dapat membayar pajak secara mandiri dan memiliki aset sendiri[^44].

Jadi, kebenaran di balik "pembangunan markas besar" berada di tengah-tengah: akar penelitian dan pengembangan (R&D) yang substansial itu nyata, dan anak perusahaan yang dapat membayar pajak pun telah didirikan, namun markas besar Constellation yang paling menarik perhatian tersebut masih dalam bentuk cetak biru. Kedua hal ini tidak boleh hanya dibahas setengah-setengah.

## Pulau yang Dihisap oleh Rantai Pasok Ini

Di balik kemegahan dan angka-angka keuntungan, terdapat tagihan lain yang harus dibayar oleh setiap orang yang tinggal di pulau ini: air, listrik, udara, dan harga rumah yang tak terjangkau.

![Tampilan luar pabrik TSMC di Taichung, fasad bangunan abu-abu dengan logo TSMC](/article-images/technology/tsmc-taichung-factory.webp)
_Pabrik TSMC di Taichung. Fisik dari setiap generasi GPU NVIDIA terbentuk di dalam pabrik seperti ini, namun air dan listrik yang disedot oleh pabrik-pabrik ini adalah tagihan lain yang sedang dibayar oleh pulau ini. Photo: Briáxis F. Mendes, CC BY-SA 4.0._

Mari lihat listrik terlebih dahulu. Konsumsi listrik global TSMC pada tahun 2025 mencapai 28,77 miliar kWh, dengan wilayah pabrik di Taiwan menyumbang sekitar 25,8 miliar kWh, atau sekitar 9,1% dari total penggunaan listrik di seluruh Taiwan. Energi terbarukan mencakup 11,4% dari penggunaan listrik di wilayah pabrik Taiwan; di sini perlu dibedakan antara cakupan global dan cakupan wilayah Taiwan, tidak bisa menggunakan jumlah global dibagi dengan jumlah total di Taiwan[^45][^74]. S&P memprediksi bahwa pada tahun 2030, konsumsi listrik TSMC dapat mencapai 23,7% dari total penggunaan listrik di seluruh Taiwan[^45]. Artinya, pada saat itu, dari setiap empat unit listrik yang digunakan di seluruh Taiwan, mungkin hampir satu unit dikonsumsi oleh satu perusahaan ini saja.

```tw-line
Proporsi penggunaan listrik TSMC terhadap total Taiwan: Satu perusahaan menyedot hampir 1/4 listrik sebuah pulau (%)
Tahun | Proporsi
2023 | 8,96
2030 | 23,7
Sumber: S&P, Laporan CSR TSMC
```

Emisi karbon pun ikut melonjak: Laporan Greenpeace bulan April 2025 yang berjudul 《Bayang-bayang di Balik Kejayaan Chip》 menghitung bahwa konsumsi listrik untuk manufaktur chip AI global melonjak drastis dari 218 GWh menjadi 984 GWh, dengan pertumbuhan tahunan lebih dari 3,5 kali lipat. Sementara itu, hanya di Taiwan saja, penggunaan listrik melonjak hingga 375,8 GWh, yang "mencapai 38% dari total global"[^46]. Karena TSMC sangat bergantung pada bahan bakar fosil, emisi karbon dari manufaktur chip AI-nya mencapai 185.700 metrik ton setara CO2; Greenpeace secara langsung menyebutnya sebagai "juara emisi karbon dalam manufaktur chip AI"[^46].

Bagaimana dengan NVIDIA sendiri? Greenpeace memberikan peringkat F untuk mereka. Laporan tersebut menulis bahwa emisi rantai pasok NVIDIA "hampir berlipat ganda dalam tiga tahun terakhir, melonjak dari 3,51 juta ton pada tahun 2022 menjadi 6,91 juta ton pada tahun 2024", dan yang mereka lakukan "hanyalah melimpahkan emisi karbon dan polusi rantai pasok ke wilayah lain di dunia"[^46]. Dengan kata lain, valuasi dan kemegahan tercatat atas nama NVIDIA, sementara emisi karbon dan polusi tertinggal di langit Taiwan.

Air pun demikian: TSMC menggunakan lebih dari 200.000 ton air setiap hari, dan 81.000 ton air yang dipasok setiap hari oleh empat pabrik air daur ulang di Tainan "hampir seluruhnya diberikan kepada TSMC"[^47]. Biayanya jatuh ke lahan pertanian: lahan pertanian di Jianan mengalami dua kali penghentian irigasi pada tahun 2021 dan 2023 demi memberikan air kepada industri semikonduktor[^48]. Produksi satu keping wafer 12 inci membutuhkan 8.327 liter air[^49], dan di pulau ini, pernah ada lahan petani yang berhenti ditanami agar chip memiliki air.

Lalu adalah masalah perumahan. Setelah NVIDIA mengumumkan akan mendirikan markas besar di area Beitou Shilin Technology Park (Beishi Ke), harga properti di kawasan tersebut mulai bergerak. Biro Pengembangan Industri Kota Taipei memperkirakan bahwa populasi pekerja tetap di Beitou Shilin Technology Park di masa depan dapat mencapai 60.000 orang, namun menurut statistik 591, hanya ada sekitar 1.476 unit hunian yang tersedia untuk dijual (lahan perumahan hanya mencakup 13,8% dari seluruh area)[^50]. Jika 60.000 orang harus berebut 1.476 unit, sudah bisa dibayangkan ke mana arah harganya: laporan menyebutkan bahwa transaksi proyek baru di lokasi inti Beitou Shilin Technology Park telah menembus NT$1,5 juta per ping[^51].

Di sini dua hal harus dibedakan dengan jelas agar kecemasan tidak salah hitung. Dalam catatan harga real estate (Actual Price Registration), transaksi tertinggi untuk apartemen hunian di Distrik Shilin pada tahun 2025 adalah NT$570.400 per meter persegi, atau sekitar NT$1,88 juta per ping (di Jihe Road No. 39, dengan total harga NT$447 juta)[^52]. Namun, angka fantastis tersebut jatuh pada rumah mewah di area Tianmu dan pusat kota Shilin, yang merupakan hal berbeda dari Beitou Shilin Technology Park itu sendiri; proyek baru di Beitou Shilin yang menembus NT$1,5 juta per ping adalah kumpulan angka lain dalam laporan media. Kedua angka ini tidak boleh dicampuradukkan. Namun apa pun itu, keduanya menunjukkan perasaan yang sama: pertumbuhan terjadi tepat di jalan saya, tetapi saya tidak mampu membelinya.

> ⚠️ **"Perusahaan belum mulai membangun, mengapa harga sudah naik?"**: Reaksi keras dari penduduk setempat sangatlah nyata. Beberapa pelaku usaha secara pribadi mengatakan bahwa karena fasilitas kehidupan di kawasan tersebut buruk, "banyak karyawan yang tidak bersedia ikut pindah... bahkan setelah pindah, sepertiga karyawan mengundurkan diri karena masalah transportasi yang tidak nyaman"[^53]. Opini anonim di PTT bahkan lebih blak-blakan: sebelumnya orang sudah bosan dengan sentimen TSMC, sekarang hanya berganti menjadi sentimen NVIDIA saja[^54]. Sebuah markas besar yang belum mulai dibangun telah terlebih dahulu mendorong harga rumah penduduk setempat—inilah versi pemisahan ekonomi tipe K (K-shaped recovery) yang paling dekat dengan kehidupan sehari-hari. Harapan haruslah jujur: bahwa AI membuat Taiwan terlihat oleh dunia adalah benar, namun air dan listrik yang dihisap serta harga rumah yang tak terjangkau juga merupakan kenyataan; keduanya harus dituliskan.

## Bukan Hanya Taiwan yang Tidak Bisa Lepas Darinya

Jika kita melihat gambaran yang lebih luas, akan terlihat sebuah fenomena yang lebih besar: dalam hubungan antara NVIDIA dan Taiwan, ketergantungan ini bersifat dua arah, bahkan multi-arah. Bahkan pihak di seberang selat pun terjebak dalam struktur ini.

![Aula Pameran Nankang Taipei, area Computex dengan lorong luas yang dipenuhi stan vendor informasi dan kerumunan orang](/article-images/technology/computex-nangang-floor-2015.webp)
_Aula pameran Computex di Nankang, Taipei. Setiap bulan Juni, pembeli dari seluruh dunia membanjiri gedung ini demi produk-produk yang dihasilkan oleh rantai pasok Taiwan—pihak yang tidak bisa lepas darinya tidak pernah hanya Taiwan saja. Foto: NVIDIA Taiwan, CC BY 2.0._

Inilah konsep "Perisai Silikon" (Silicon Shield): Taiwan menguasai chip yang dibutuhkan oleh seluruh dunia, sehingga ketidaktergantikan ini menjadi sebuah lapisan perlindungan. Namun, Perisai Silikon selalu memiliki dua sisi. Ia adalah jimat pelindung, sekaligus gudang mesiu yang terikat di pulau tersebut. Akademisi menyebut kedua sisi ini sebagai "Perisai Silikon" (Silicon Shield) dan "Perangkap Silikon" (Silicon Trap): konsentrasi yang sama dapat menghalangi agresi, namun sebaliknya juga dapat menjadi insentif bagi agresi atau titik kegagalan tunggal (_single point of failure_)[^55].

Debat yang lebih tajam muncul pada tahun 2021 melalui sebuah artikel dari United States Army War College, yang mengusulkan strategi ekstrem "bumi hangus/menghancurkan sarang": jika Tiongkok menyerang Taiwan, industri semikonduktor akan dihancurkan agar pihak lawan tidak mendapatkan keuntungan apa pun. Namun, suara penentang juga sama kuatnya: meskipun berhasil menghalangi Tiongkok dalam jangka pendek, kerusakan ekonomi pada diri sendiri ini mungkin hanya menunda agresi hingga hari di mana Tiongkok mampu memproduksi semikonduktor sendiri, dan masyarakat Taiwan sendiri kemungkinan besar tidak akan menganggap penghancuran industri seperti itu sesuai dengan kepentingan mereka[^56]. Ini bukanlah pertanyaan penilaian yang harus dijawab oleh Taiwan, tetapi hal ini secara nyata menggantung di balik setiap diskusi mengenai "apakah Taiwan memiliki daya tawar".

Perisai Silikon bahkan sedang mengalami pengenceran oleh TSMC sendiri. Untuk mendiversifikasi risiko geopolitik, TSMC telah menginvestasikan US$165 miliar untuk ekspansi pabrik di Amerika Serikat[^57]. Judul dari MIT Technology Review pada Agustus 2025 adalah "Perisai Silikon Taiwan Mungkin Sedang Melemah"[^58]. Kekhawatirannya adalah: pemindahan kapasitas produksi akan mengencerkan daya tawar Taiwan di dalam negeri, membuat negara-negara seperti Amerika Serikat merasa bahwa Taiwan tidak lagi begitu layak untuk dipertahankan[^58]. Namun, Bonnie Glaser dari German Marshall Fund juga mengingatkan bahwa ekosistem ini tidak mudah dipindahkan: ekosistem yang diciptakan Taiwan benar-benar unik, merupakan hasil dari sinergi antara kumpulan talenta, budaya, dan hukum Taiwan, yang tidak dapat dengan mudah direplikasi di mana pun[^59]. Paul Triolo, peneliti teknologi Tiongkok, mengatakannya lebih langsung—mengenai manufaktur paling mutakhir, Arizona masih jauh dari level tersebut, dan selamanya tidak akan mencapainya[^60].

Dan hal yang paling mampu menjelaskan betapa tidak simetrisnya ketergantungan ini adalah sebuah momen politik.

Pada 29 Mei 2024, Jensen Huang secara terbuka mengatakan di Taiwan: "Taiwan is one of the most important countries in the world." (Taiwan adalah salah satu negara terpenting di dunia)[^61]. Beberapa hari kemudian pada 2 Juni, dalam pidatonya di Universitas Nasional Taiwan (NTU), ia menggambarkan bahwa 「臺灣是無名的英雄，卻是世界的支柱」 (Taiwan adalah pahlawan tanpa nama, namun merupakan pilar dunia)[^62].

```tw-quote
Taiwan adalah pahlawan tanpa nama, namun merupakan pilar dunia
Jensen Huang | CEO NVIDIA, Pidato Computex di NTU, 2024
```

Delapan belas hari kemudian, juru bicara Kantor Urusan Taiwan (TAO) Tiongkok, Chen Bin-hua, menanggapi: "Terhadap pernyataan yang sangat keliru ini, masyarakat dan netizen di daratan telah mengekspresikan ketidakpuasan yang kuat. Taiwan tidak pernah menjadi sebuah negara... berharap dia belajar lebih giat lagi."[^63]

Namun, ada hal lain yang menarik untuk diperhatikan: Central News Agency (CNA) saat itu memperhatikan bahwa media ekonomi Tiongkok membuat banyak laporan mengenai kunjungan Jensen Huang ke Taiwan, namun "tidak terlihat menyebutkan pernyataan Jensen Huang bahwa 'Taiwan adalah negara penting', seolah melewatkan isu sensitif yang biasanya dianggap sebagai 'prioritas utama'"[^64]. Dengan kata lain, secara resmi mereka melayangkan protes keras, tetapi media ekonomi memilih untuk membungkamnya.

> 📝 **Catatan Kurator**: Pembungkaman ini mengungkapkan posisi nyata dari kekuasaan. Tiongkok membutuhkan chip NVIDIA, sehingga meskipun Jensen Huang mengatakan hal yang paling tidak bisa diterima oleh Beijing, media daratan memilih untuk tidak melaporkannya atau membesarkannya, karena takut merusak hubungan dengan "pemimpin AI" ini. Ada pepatah yang beredar luas—Tiongkok membutuhkan NVIDIA, tetapi NVIDIA tidak membutuhkan Tiongkok[^65]. Dalam hubungan ini, bahkan pasar besar di seberang selat pun dalam derajat tertentu sedang dicekik oleh rantai pasok sebuah perusahaan Amerika. Inilah posisi unik pulau Taiwan: seluruh dunia, termasuk pihak yang paling ingin mengubah statusnya, tidak bisa lepas dari chip yang dibuat di sini. Hanya saja, "seluruh dunia tidak bisa lepas darimu" dan "karena itu kamu menjadi aman serta memegang kendali", tetaplah dua hal yang berbeda. Penulis tidak membuat kesimpulan politik untuk Taiwan, tetapi ketegangan ini sendiri layak untuk dipertimbangkan oleh setiap pembaca.

## Tidak Bisa Dipisahkan, Bukan Berarti Menentukan

Kembali ke dinding logo 55 perusahaan tersebut.

Setiap nama di dinding itu adalah nyata: mereka adalah raga dari revolusi AI di muka bumi; tanpa mereka, NVIDIA yang bernilai US$5 triliun bahkan tidak akan bisa menyerahkan satu cip pun. Ketidaktergantikan ini adalah fakta teknik, bukan sekadar retorika. Taiwan seharusnya bangga akan hal ini.

Namun, jika melihat perjalanan ini, sorotan lampu, valuasi, dan hak pengambilan keputusan jatuh ke tangan orang-orang yang membangun dinding tersebut; sementara margin laba kotor sebesar 5%, penggunaan sumber daya air dan listrik yang terkuras habis, harga rumah yang melonjak hingga tak terjangkau, serta risiko perang yang dipertaruhkan di pulau ini, jatuh ke pundak nama-nama yang terpampang di dinding. Taiwan memegang sakelar yang tidak bisa dimatikan oleh seluruh dunia, namun hal itu tidak lantas membuat Taiwan menjadi penentu keputusan. Terlebih lagi, kartu as ini memiliki masa kedaluwarsa yang diperkirakan mendekati tahun 2028.

Taiwan bukannya tidak bergerak: Lai Ching-te pada tahun 2025 mengusulkan agar Taiwan menjadi "salah satu dari lima pusat komputasi terbesar di dunia" dan mengembangkan "AI Berdaulat" (Sovereign AI) [^66]; Foxconn sedang membangun superkomputer nasional di Kaohsiung yang menggunakan sepuluh ribu cip Blackwell [^67]; serta proyek "Sepuluh Konstruksi Baru AI" dari Eksekutif Yuan yang akan menginvestasikan lebih dari NT$100 miliar dengan target nilai produksi sebesar NT$15 triliun [^68]. Ini adalah upaya untuk tumbuh dari sekadar "mengerjakan pesanan orang lain" menjadi "berkomputasi untuk diri sendiri": naik satu tingkat dari dasar kurva senyum (_smile curve_).

Hanya saja, jalan ini masih sangat jauh: model bahasa milik Taiwan sendiri, TAIDE, digambarkan baru setingkat "siswa SMA", sementara perusahaan raksasa internasional sudah berada di level "mahasiswa pascasarjana" [^69]. Pemerintah Korea Selatan membeli 260.000 unit GPU sekaligus, sedangkan di Taiwan, perdebatan masih berkutat pada masalah sebidang tanah dan biaya pembatalan kontrak [^70]. Dari sekadar menerima satu panggilan telepon dari Morris Chang hingga menampung seluruh daya komputasi dunia, Taiwan membutuhkan hampir tiga puluh tahun untuk sampai ke dinding tersebut. Namun, berdiri di atas dinding dan memegang kembali pena adalah dua hal yang berbeda.

Dinding itu akan terus menyala: pada Computex berikutnya, akan ada lebih banyak logo di latar belakang Jensen Huang. Pada tahun 2026 ia mengungkapkan bahwa pengeluaran tahunan NVIDIA di Taiwan telah mencapai sekitar US$150 miliar, padahal lima tahun lalu hanya berkisar antara US$10 hingga US$15 miliar [^71]. Pertanyaan tentang "apakah Taiwan itu penting" sudah lama terjawab. Yang harus dijawab oleh Taiwan adalah pertanyaan yang lebih sulit: ketika seluruh dunia tidak bisa lepas dari apa yang Anda buat, bagaimana Anda mengubah status "tidak bisa lepas" tersebut secara perlahan menjadi "penentu keputusan".

Nama-nama di dinding semakin banyak. Apakah pemegang penanya akan berganti menjadi diri sendiri—untuk pena ini, Taiwan baru saja mulai mencoba meraihnya.

---

**Bacaan Lanjutan**:

- [Jensen Huang: Dari Remaja Pembersih Toilet hingga Pemimpin Berjaket Kulit dari Imperium US$5 Triliun](/id/people/jensen-huang) — Sejarah hidup pribadi pendiri NVIDIA; artikel ini hanya menyinggung sedikit, kisah kelahiran dan pertumbuhannya di Tainan ada di sini.
- [Industri Semikonduktor](/id/technology/taiwan-semiconductor-industry) — Mengapa Taiwan bisa menjadi pusat manufaktur cip global; konteks rantai pasok yang lebih lengkap dibahas dalam artikel ini.
- [Perusahaan Taiwan: TSMC](/id/economy/tsmc) — "Gunung Pelindung Negara" yang memproduksi setiap cip untuk NVIDIA, dan sisi lain dari eksploitasi sumber dayanya.
- [Morris Chang: Penerima Surat Tersebut dan Imperium Manufaktur Foundry yang Ia Bangun](/id/people/tsmc-morris-chang) — Orang yang menerima surat dari Jensen Huang pada tahun 1996, pendiri TSMC.
- [Computex: Dari Tiga Pameran Komputer Internasional Besar, Dua Berlokasi di Luar, Sisanya Ada di Taipei](/id/technology/computex) — Dulu NVIDIA hanya menempati sudut kecil di stan mitra kerja; pabrik-pabrik Taiwan di balik stan itulah orang-orang yang ingin ditemui para CEO setiap tahun saat datang ke Taipei.
- [Industri Kecerdasan Buatan (AI)](/id/technology/artificial-intelligence-industry) — Dari manufaktur cip NVIDIA hingga membangun ekosistem AI, posisi Taiwan dalam gelombang AI.
- [Perkembangan AI di Taiwan dan Strategi Masa Depan](/id/technology/artificial-intelligence-development-strategy) — AI Berdaulat, TAIDE, dan ambisi nasional Taiwan untuk naik kelas dari manufaktur kontrak.
- [Cerita Teknologi Taiwan: Cip dengan Nilai 100, Mikrofon dengan Nilai 60](/id/technology/taiwan-tech-storytelling) — Dua sudut pandang untuk cip yang sama: bagaimana teknologi Taiwan dapat mempelajari premi cerita yang diraup oleh NVIDIA.
- [Perusahaan Taiwan: Foxconn](/id/economy/foxconn-precision-industry) — Raksasa manufaktur kontrak yang merakit 40% rak AI global, tangan terbesar di dasar kurva senyum.

## Sumber Gambar

- [Jensen Huang at Computex Taipei](https://commons.wikimedia.org/wiki/File:Jensen_Huang_at_Computex_Taipei_20160531c.jpg) — Foto: NVIDIA Taiwan, 2016, CC BY 2.0 (hero, Jensen Huang saat memberikan pidato di panggung Computex)
- [NVIDIA Ampere GA102 GPU die](<https://commons.wikimedia.org/wiki/File:Nvidia@8nm@Ampere@GA102@GeForce_RTX_3090@S_TW_2032A1_SNNB9W.000_GA102-300-A1_DSC06025-DSC06107_(50740715646).jpg>) — Foto: Fritzchens Fritz, CC0 (mikrograf chip die)
- [Jensen Huang holding RTX Blackwell at CES 2025](<https://commons.wikimedia.org/wiki/File:Jensen_Huang_-_RTX_Blackwell_-_Nvidia_Keynote_-_CES_2025_Las_Vegas_(3).jpg>) — Foto: Pronoia, CC0
- [TSMC factory in Taichung](https://commons.wikimedia.org/wiki/File:TSMC_logo_on_Taichung_factory_building.jpg) — Foto: Briáxis F. Mendes, CC BY-SA 4.0
- [Computex Taipei at Taipei Nangang Exhibition Center](https://commons.wikimedia.org/wiki/File:Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg) — Foto: NVIDIA Taiwan, 2015, CC BY 2.0
- Video: [NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025](https://www.youtube.com/watch?v=TLzna9__DnI) — Saluran YouTube resmi NVIDIA

## Referensi

[^1]: [NVIDIA menjadi perusahaan pertama yang mencapai kapitalisasi pasar $5 triliun](https://www.cnbc.com/2025/10/29/nvidia-5-trillion-market-cap.html) — Dilaporkan oleh CNBC pada 29 Oktober 2025, NVIDIA menjadi perusahaan pertama dalam sejarah dengan nilai pasar menembus lima triliun dolar AS, didorong oleh permintaan daya komputasi AI.

[^2]: [Taiwan menguasai 90% pasar server AI global](https://technews.tw/) — Berdasarkan data Kementerian Ekonomi dan MIC dari Institute for Information Industry, pengiriman industri server Taiwan sebelumnya mencakup lebih dari 80% pasar global, dan produksi serta perakitan kontrak server AI kini telah mencapai 90% secara global; jika menyertakan pemasok merek asal AS, angkanya mencapai 100%, dengan faktor pendorong berupa permintaan klien AS untuk produksi di luar wilayah Tiongkok.

[^3]: [TrendForce: NVIDIA menjadi pelanggan terbesar TSMC](https://www.trendforce.com/) — Data TrendForce per 1 Juni 2026 menunjukkan bahwa kontribusi pendapatan "Customer A" (NVIDIA) terhadap TSMC meningkat dari 12% pada tahun 2024 menjadi 19% pada tahun 2025, melampaui Apple (dari 22% ke 17%) untuk menjadi pelanggan terbesar. Sumber utama: Laporan Tahunan TSMC 2025 (investor.tsmc.com).

[^4]: [TrendForce: Rubin Ultra beralih ke arsitektur dual-die](https://www.trendforce.com/news/) — Analisis TrendForce pada 1 April 2026 menyatakan bahwa pengemasan empat die akan menyebabkan luas area membengkak hingga 7,5–8 kali batas reticle, yang "sangat menghambat yield dan biaya", sehingga desain beralih ke dual-die. AI diperkirakan akan menempati 36% kapasitas produksi 3nm pada tahun 2026, dibandingkan hanya 5% pada tahun 2025. Batasan fisik yield pengemasan secara langsung menentukan arsitektur chip.

[^5]: [NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Laporan tahunan FY2025 yang diajukan NVIDIA kepada Komisi Sekuritas dan Bursa Amerika Serikat, dengan margin laba kotor GAAP tahunan sebesar 75,0% (FY2024 adalah 72,7%).

[^6]: [Rangkuman Pidato Jensen Huang di Computex 2025: Dinding Logo 55 Perusahaan Taiwan](https://money.udn.com/money/story/5612/8750451) — Paket rangkuman dari Economic Daily News yang mencantumkan secara verbatim 55 perusahaan Taiwan yang disebutkan pada latar belakang panggung Computex 2025 (seperti Advantech, Mitie, Delta Electronics... TSMC, UMC, Unimicron, Wistron, Wiwynn, Chung Tai), serta laporan tambahan bahwa total perusahaan antara latar belakang panggung dan video ucapan terima kasih mencapai 122 perusahaan.

[^7]: [Ketergantungan NVIDIA pada proses 3/4 nm TSMC](https://www.ainvest.com/news/) — Analisis industri menunjukkan bahwa chip paling menguntungkan milik NVIDIA seperti H200, Blackwell, dan Rubin sepenuhnya bergantung pada proses 3nm dan 4nm TSMC, yang membentuk hambatan ganda pada manufaktur dan pengemasan.

[^8]: [Pengungkapan Konsentrasi Rantai Pasok NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Teks asli laporan tahunan NVIDIA: "Rantai pasokan kami terutama terkonsentrasi di wilayah Asia-Pasifik. Kami menggunakan foundry, seperti Taiwan Semiconductor Manufacturing Company Limited, atau TSMC... untuk memproduksi wafer semikonduktor kami." Bagian Faktor Risiko mencantumkan konsentrasi geografis pemasok, manufaktur wafer, serta pengujian dan pengemasan sebagai risiko geopolitik.

[^9]: [Kapasitas CoWoS TSMC dan pangsa pasar NVIDIA](https://www.financialcontent.com/article/tokenring-2025-12-26-tsmc-boosts-cowos-capacity) — Berdasarkan data FinancialContent dan SiliconAnalysts, NVIDIA mencakup sekitar 60% kapasitas CoWoS TSMC (SiliconAnalysts menyebutkan sekitar 595.000 wafer), media Taiwan menyebutkan angka ini mencapai 70% pada tahun 2025, dengan tiga pelanggan utama (NVIDIA, Broadcom, AMD) secara total melebihi 85%.

[^10]: [Pangsa pasar perakitan rak AI Foxconn melebihi 40%](https://vocus.cc/) — Estimasi dari E.SUN Securities menunjukkan bahwa Foxconn (Ingrasys) bertanggung jawab atas modul GPU, switch board, compute board, dan sistem rak untuk GB200 NVL72 dengan pangsa pasar lebih dari 40%. Pabrik di Nanjing merupakan pabrik lumbung (lighthouse factory) server AI global pertama yang diakui oleh World Economic Forum (Desember 2023).

[^11]: [Quanta menguasai lebih dari separuh pangsa pasar 50 pusat data terbesar](https://www.artificialintelligence-news.com/news/ai-servers-transform-taiwan-manufacturing-giants/) — Laporan AI News menyatakan bahwa Quanta (QCT) bertanggung jawab atas integrasi L10 dan L11, dengan pangsa pasar lebih dari 50% di 50 pusat data cloud terbesar, menjadikannya perakit server terbesar kedua di dunia.

[^12]: [Pabrik AI baru Wistron di Zhubei sepenuhnya dipesan oleh NVIDIA](https://vocus.cc/) — Laporan industri menyebutkan bahwa Wistron bertanggung jawab atas HGX/DGX, dan pabrik baru di kawasan industri AI Zhubei "telah sepenuhnya dipesan oleh pesanan kuat dari NVIDIA".

[^13]: [Data konferensi pendapatan margin laba kotor server AI perusahaan Taiwan](https://www.cnyes.com/) — Konferensi pendapatan kuartalan FY2025–FY2026 berbagai perusahaan: Foxconn Q1 FY2026 memiliki margin laba kotor 6,18% (server AI menyumbang lebih dari 50% pendapatan jaringan cloud), Quanta 4,78% (turun 1,54 poin persentase secara kuartalan, level terendah dalam hampir 15 kuartal), Wistron 5,21%, dan Wiwynn 7,2% (dibandingkan 9,4% pada periode yang sama tahun lalu).

[^14]: [Margin laba kotor perusahaan Taiwan di rantai pasok sekunder (E.SUN Securities)](https://vocus.cc/) — Perusahaan Taiwan yang lebih dekat ke sisi teknologi justru memiliki margin laba yang lebih tinggi: Delta Electronics (power/cooling) menguasai lebih dari 60% pangsa pasar catu daya server AI dengan margin laba kotor Q1 FY2026 sebesar 37%; Unimicron (substrate ABF) menguasai lebih dari 70% pangsa pasar substrate AI ASIC dan merupakan satu-satunya pemasok saat ini untuk papan CoWoP NVIDIA, dengan estimasi margin laba kotor 21,3%.

[^15]: [Morgan Stanley: Margin Keuntungan Nilai Tambah Perakitan ODM Menurun](https://newtalk.tw/) — Newtalk mengutip laporan Morgan Stanley tanggal 22 Mei 2026, bahwa margin keuntungan nilai tambah perakitan sistem unit lengkap ODM turun dari 2,7% pada GB300 menjadi sekitar 1,9% pada VR200, sementara nilai tambah per rak ODM meningkat dari sekitar US$108.000 pada GB300 menjadi US$149.600 pada VR200. Catatan: Ini adalah margin keuntungan nilai tambah perakitan sistem unit lengkap, yang berbeda dimensi dengan margin keuntungan perusahaan secara keseluruhan (5–7%).

[^16]: [Taiwan Insight: Ekonomi Taiwan yang Makmur, Mayoritas Orang Tidak Merasakan Manfaatnya](https://taiwaninsight.org/) — Min-Hua Chiang dari University of Nottingham menulis pada 12 Januari 2026: "most people in Taiwan did not feel the benefits of the thriving economy." "The top 10% earners in Taiwan received 48% of total income, whereas the bottom 50% only received 12%." Tingkat pertumbuhan ekonomi tahun 2025 diperkirakan sebesar 7,37%, menempatkan Taiwan di barisan terdepan global.

[^17]: [The Reporter: Divergensi Model K di Bawah Kejayaan AI](https://www.twreporter.org/) — Tulisan opini Wang Ying-da di The Reporter tanggal 11 Juni 2026: "Populasi tenaga kerja langsung pada rantai pertumbuhan utama AI, semikonduktor, dan rantai pasokan elektronik mencakup kurang dari 10% dari total populasi tenaga kerja." "Total gaji bulanan per orang di industri makanan dan minuman adalah NT$38.484, jika dibandingkan dengan industri manufaktur komponen elektronik, hanya sebesar 34,6%." Proporsi pendapatan industri terkait elektronik terhadap omzet sektor manufaktur meningkat dari 58,0% menjadi 64,7%.

[^18]: [《The Nvidia Way》: Hanya Tersisa Tiga Puluh Hari Sebelum Bangkrut](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Karya Tae Kim tahun 2024 dan podcast Acquired/Sequoia, moto internal NVIDIA adalah "Our company is thirty days from going out of business." (diucapkan pada pembukaan rapat bulanan perusahaan), saat pengiriman RIVA 128 pada Agustus 1997, perusahaan hanya memiliki sisa gaji untuk sekitar satu bulan. Ini adalah moto dalam bahasa Inggris, tidak ada versi kata demi kata dalam bahasa Mandarin.

[^19]: [US$5 Juta dari SEGA Menyelamatkan NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Podcast Acquired dan catatan sejarah awal NVIDIA, yang benar-benar menyelamatkan NVIDIA dari krisis keuangan pada akhir 1990-an adalah dana sebesar US$5 juta dari SEGA, bukan Taiwan, guna mengklarifikasi narasi romantis bahwa "Taiwan pernah menyelamatkan NVIDIA".

[^20]: [Jensen Huang Menulis Surat kepada Morris Chang untuk Meminta Maklon](https://www.ettoday.net/) — ETtoday mengutip bahwa sekitar tahun 1996, Jensen Huang menulis surat kepada pendiri TSMC, Morris Chang, menanyakan "Apakah TSMC dapat memproduksi chip pertama NVIDIA melalui jasa maklon", dan pada tahun 1998 kedua belah pihak secara resmi menandatangani kontrak kerja sama, menjadikan TSMC sebagai pabrik pembuat wafer utama.

[^21]: [Mi Yu-jie dari TSMC: Kerja Sama Mendalam Dimulai Sejak 1997](https://technews.tw/) — Laporan TechNews tanggal 19 Mei 2025, Mi Yu-jie dari TSMC meninjau kembali: "Kerja sama yang mendalam dimulai pada saat kritis, yaitu tahun 1997. Pendiri TSMC, Morris Chang, secara pribadi menghubungi pendiri NVIDIA, Jensen Huang, untuk menanggapi permintaan layanan maklon NVIDIA."

[^22]: [Adegan Saat Jensen Huang Menerima Telepon dari Morris Chang (Kutipan Tidak Langsung)](https://www.businessweekly.com.tw/) — Versi komik dari kutipan buku Business Weekly menceritakan saat Jensen Huang menerima telepon dari Morris Chang, ia berteriak kepada orang di sekitarnya, "Semuanya! Kecilkan suara kalian! Ini telepon dari Morris Chang!" Ini adalah kutipan tidak langsung, sehingga nada bicaranya belum tentu akurat.

[^23]: [Kesalahan Proses TSMC Tahun 1998 Hampir Menghancurkan NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Podcast Acquired dan catatan sejarah awal NVIDIA, kesalahan pada satu proses kimia di TSMC pada tahun 1998 menyebabkan sejumlah besar chip NVIDIA rusak, yang hampir kembali melumpuhkan perusahaan—mengonfirmasi kerangka simbiosis dua arah bahwa "Taiwan adalah nadi manufaktur, bukan penyelamat dari kebangkrutan".

[^24]: [AlexNet Dilatih Menggunakan Dua Kartu GTX 580](https://en.wikipedia.org/wiki/AlexNet) — Wikipedia dan Tom's Hardware, pada tahun 2012 Alex Krizhevsky menggunakan dua kartu grafis NVIDIA GTX 580 di kamar orang tuanya untuk melatih AlexNet, menurunkan tingkat kesalahan pengenalan gambar ImageNet dari 26% menjadi 15,3%, unggul 10,8 poin persentase dari peringkat kedua, membuktikan bahwa GPU adalah mesin pembelajaran mendalam. CUDA diluncurkan pada tahun 2006.

[^25]: [Blackwell/Rubin 100% Bergantung pada CoWoS-L di Taiwan](https://finance.biggo.com/news/) — Analisis industri (mengutip Financial Times), dari manufaktur hingga pengemasan akhir, GPU AI tercanggih NVIDIA antara tahun 2025–2027 sepenuhnya bergantung pada lini produksi CoWoS-L milik TSMC di dalam wilayah Taiwan.

[^26]: [TSMC Menguasai Sekitar 90–92% Proses Maju Global](https://www.csis.org/analysis/countering-chinas-challenge-american-ai-leadership) — Analisis CSIS, TSMC memproduksi sekitar 92% semikonduktor tercanggih (di bawah 5nm) di dunia, kapasitas pengemasan maju melampaui total seluruh pesaingnya, dengan hampir 90% bergantung pada Taiwan, pelanggan utamanya termasuk Apple, Amazon, Google, NVIDIA, dan Qualcomm.

[^27]: [Zhou Yuncai dari NTUST: Diversifikasi manufaktur TSMC tidak mungkin dilakukan dalam jangka pendek](https://www.sciencedirect.com/) — Penelitian ScienceDirect tahun 2025 oleh Zhou Yuncai (Yuntsai Chou, NTUST): "Taiwan's supply chain would be particularly vulnerable to a quarantine initiated before 2027" "Diversifying TSMC foundries is not feasible in the short term. Building a new leading-edge fab takes 3–4 years and costs $10B+." Target produksi massal 2nm TSMC di Arizona adalah tahun 2030.

[^28]: [United Daily News: Dua Bintang Triliun Menjadi Industri yang Menyedihkan](https://udn.com/) — United Daily News meninjau kebijakan 'Dua Bintang Triliun': "Pabrik panel dan pabrik memori semikonduktor yang sempat berjaya, beberapa tahun kemudian mengalami kerugian besar akibat kelebihan pasokan di pasar internasional, sehingga oleh netizen dijuluki sebagai 'Mao Shan Dao Shi' (plesetan dari Mao San Dao Si), yang berarti margin laba kotor produk hanya 3% hingga 4%, mengubah 'Industri Dua Bintang Triliun' menjadi 'Industri Dua Triliun yang Menyedihkan'." Sektor panel dan DRAM terkuras karena investasi R&D hanya sebesar 6% (jauh lebih rendah dari Korea, Jepang, AS, dan Eropa yang mencapai 10–21%).

[^29]: [Yield 5nm SMIC Hanya Sepertiga dari TSMC](https://technews.tw/2025/03/28/) — Laporan TechNews pada 28 Maret 2025: "Wafer 5nm SMIC dengan proses manufaktur yang sama memiliki harga 50% lebih tinggi daripada TSMC, dan yield-nya hanya 33% dari TSMC karena hanya menggunakan peralatan DUV", telah mengklaim produksi massal pada Desember 2025, tertinggal sekitar lima tahun.

[^30]: [NVIDIA Menginvestasikan US$5 Miliar ke Intel untuk Merebut Kapasitas Pengemasan](https://www.intel.com/) — Pada Desember 2025, NVIDIA memperoleh sekitar 5% saham Intel, dengan tujuan sebenarnya adalah "memastikan prioritas dalam mendapatkan kapasitas pengemasan tingkat lanjut Intel di Amerika Serikat", yang dievaluasi untuk digunakan pada arsitektur Feynman tahun 2028, guna merespons kendala CoWoS milik TSMC. Ini merupakan lindung nilai jangka panjang, bukan pengganti jangka pendek.

[^31]: [Pabrik Pengemasan AP1 TSMC Arizona Mulai Produksi Massal pada 2028](https://www.tomshardware.com/) — Laporan industri menyatakan bahwa pabrik pengemasan AP1/AP2 TSMC di Arizona akan mulai dibangun pada awal 2026, dengan AP1 diharapkan mulai produksi massal pada 2028. Saat ini, 100% chip (termasuk yang diproduksi di Phoenix, Arizona) masih harus dikirim kembali ke Taiwan untuk pengemasan. Pabrik Amkor di Arizona akan mulai produksi massal pada awal 2028.

[^32]: [Pengemasan PiFO dari Powertech Menjadi Tolok Ukur CoWoS-L](https://www.trendforce.com/news/) — TrendForce, 10 November 2025: "PiFO advanced packaging technology—benchmarked against TSMC's CoWoS-L—has emerged as the industry's top alternative", memiliki disipasi panas substrat kaca yang lebih baik, biaya produksi sekitar 30% lebih rendah, dan banyak produsen chip AI AS berebut mencari bantuan, dengan pesanan sudah penuh hingga tahun 2027. Namun, penerima pesanan tersebut adalah "produsen chip AI AS lainnya", bukan GPU utama NVIDIA secara eksplisit.

[^33]: [TrendForce: Kesenjangan CoWoS Menyempit Berkat Ekspansi Kapasitas TSMC Sendiri](https://www.trendforce.com/news/) — TrendForce 15 Juni 2026: "kesenjangan pasokan-permintaan CoWoS diperkirakan akan menyempit secara signifikan dari sekitar 20% saat ini menjadi sekitar 10% pada akhir tahun 2026", kapasitas bulanan dapat mencapai rekor tertinggi 120.000 hingga 140.000 keping pada tahun 2026, cara penyempitan kesenjangan adalah melalui ekspansi kapasitas TSMC sendiri, bukan dengan pemasok pengganti.

[^34]: [Shin Kong Life Memenangkan Hak Guna Tanah T17/T18 di Beitou Shilin Technology Park pada 2021](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA, pada tahun 2021 Pemerintah Kota Taipei melelang hak guna tanah selama 50 tahun untuk T17 dan T18 di Beitou Shilin Technology Park (total 3,89 hektar) dengan menghapus persyaratan proposal rencana investasi; Shin Kong Life menjadi satu-satunya pemenang lelang dengan harga NT$2,8 miliar untuk T17 dan NT$1,6 miliar untuk T18 (total NT$4,4 miliar), yang kemudian menganggur selama tiga tahun.

[^35]: [Jensen Huang Mengumumkan Markas Besar Constellation Akan Berlokasi di Beitou Shilin Technology Park pada Computex 2025](https://focustaiwan.tw/business/202505190009) — Focus Taiwan, Jensen Huang dalam Computex Mei 2025 mengumumkan bahwa markas besar luar negeri NVIDIA "Constellation" direncanakan berada di Beitou Shilin Technology Park, dengan investasi lebih dari NT$40 miliar, mulai konstruksi pada tahun 2026, beroperasi pada tahun 2030, dan menyediakan lebih dari sepuluh ribu lapangan kerja.

[^36]: [NVIDIA, Shin Kong Life, dan Pemerintah Kota Taipei Terjebak dalam Kebuntuan Selama Lima Bulan](https://news.pts.org.tw/article/777650) — PTS, karena hak guna tanah T17/T18 di Beitou Shilin Technology Park berada di tangan Shin Kong Life dan hak guna tanah untuk keperluan publik tidak dapat dialihkan secara langsung, ketiga pihak mengalami kebuntuan terkait perolehan tanah selama sekitar lima bulan.

[^37]: [Dewan Kota Taipei Menyetujui Biaya Pembatalan Kontrak Sebesar NT$4,434 Miliar](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA, pada 12 November 2025 Dewan Kota Taipei menyetujui tanpa keberatan biaya pembatalan kontrak sebesar NT$4.434.064.085 (NT$4,434 miliar) yang akan dibayarkan oleh pemerintah kota kepada Shin Kong Life untuk mengambil kembali tanah tersebut, dan penghapusan hak guna tanah dilakukan pada 28 Desember.

[^38]: [You Shu-hui Mengkritik Tagihan Pembatalan Kontrak Shin Kong Life](https://www.nextapple.com/) — Yippin News (diverifikasi melalui WebFetch), anggota dewan dari KMT You Shu-hui menyatakan kata demi kata: "Saat melihat tagihan 8 halaman dari Shin Kong Life, di mana bahkan biaya pemotongan rumput, pemeliharaan lingkungan, penyesuaian logo, hingga biaya notaris harus dibayar oleh Pemerintah Kota Taipei, saya hanya bisa tersenyum pahit... Bahkan biaya penyesuaian logo penggabungan antara Taishin dan Shin Kong Life juga harus dibayar oleh Pemerintah Kota Taipei? Benar-benar keterlaluan... Sigh, tiga kali desahan tak berdaya." Selanjutnya: "Tagihan yang diberikan Shin Kong Life sungguh tidak masuk akal, namun kepentingan umum adalah yang utama".

[^39]: [Bahasa Hukum Sederhana: Berbagai Partai di Dewan Menyetujui Pembatalan Kontrak secara Harmonis](https://plainlaw.me/) — Gerakan Bahasa Hukum Sederhana, "Pada 12 November, Dewan Kota Taipei menyetujui proposal biaya pembatalan kontrak sebesar NT$4,434 juta. Dalam prosesnya, berbagai partai bekerja sama dengan harmonis, bahkan faksi DPP berseru 'Dukung NVIDIA, segera tanda tangani kontrak'", dan Ketua Dewan Dai Shih-chin "tidak memberikan keberatan untuk dicatat", yang disambut dengan tepuk tangan di lokasi."

[^40]: [Analisis Komposisi Biaya Pembatalan NT$4,434 Juta](https://www.nextapple.com/) — Yiphy News dan akuntan eksternal Pemerintah Kota Taipei menghitung bahwa Shinju awalnya telah membayar sekitar NT$3 miliar (tidak ada pengerjaan selama 3 tahun), tagihan pembatalan yang diajukan adalah NT$4,470 juta (termasuk biaya pembersihan rumput, biaya penyesuaian Logo, dan biaya pagar pembatas). Akuntan memotong NT$40 juta sehingga menjadi NT$4,434 juta, di mana total biaya internal Shinju dan pajak yang telah dibayar sebesar NT$1,441 juta akan ditanggung secara keseluruhan oleh NVIDIA.

[^41]: [Komite Perencanaan Kota Menyetujui Desain Markas Besar Berbentuk 'Starship' Constellation](https://www.cna.com.tw/news/) — CNA, 26 Januari 2026, penggabungan T17 (2,29 hektar) dan T18 (1,6 hektar), rasio cakupan bangunan meningkat dari 50% ke 70%, rasio luas lantai 300%, tinggi 119,5 meter, meniru desain 'Starship' markas besar di Amerika Serikat, tingkat tutupan hijau 80%, kapasitas sekitar 4.000 orang, mulai konstruksi akhir 2026, dan beroperasi pada tahun 2030.

[^42]: [Karyawan NVIDIA di Taiwan Saat Ini Sekitar 1.800 Orang](https://www.digitimes.com/news/a20250519PD231/) — Media seperti Digitimes memperkirakan bahwa karyawan di kantor NVIDIA Taipei (No. 8 Jihu Road) saat ini berjumlah sekitar 1.800 orang, dengan tiga anak perusahaan; ini adalah angka estimasi media dan bukan angka resmi.

[^43]: [Proyek Pusat Litbang Inovasi AI NVIDIA](https://focustaiwan.tw/business/202505190009) — Focus Taiwan dan Kementerian Ekonomi, NVIDIA telah disetujui untuk "Proyek Pusat Litbang Inovasi AI" pada tahun 2021, dengan total investasi NT$24,3 miliar dan subsidi pemerintah sebesar NT$6,7 miliar, serta akan merekrut 1.000 anggota tim litbang baru antara tahun 2022–2027.

[^44]: [Pendirian NVIDIA Taiwan Classic Co., Ltd.](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA, NVIDIA mendirikan "NVIDIA Taiwan Classic Co., Ltd." pada November 2025, dengan modal terdaftar meningkat dari NT$1 miliar menjadi NT$3,3 miliar, bertindak sebagai badan hukum independen yang dapat membayar pajak dan memiliki aset secara mandiri.

[^45]: [S&P: Konsumsi Listrik TSMC pada 2030 Dapat Mencapai 23,7% dari Seluruh Taiwan](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Initium dan Standard & Poor's, konsumsi listrik TSMC pada tahun 2023 sebesar 24,775 miliar kWh mencakup 8,96% dari seluruh Taiwan (16,2% di sektor industri). Pada tahun 2024, konsumsi listrik mencapai 27,456 miliar kWh dengan energi terbarukan hanya 14,1%; S&P memprediksi pada tahun 2030 konsumsi listriknya dapat mencapai 23,7% dari seluruh Taiwan.

[^46]: [Greenpeace: "Bayang-bayang di Balik Kejayaan Chip"](https://www.greenpeace.org/taiwan/press/44037/) — Laporan Greenpeace tanggal 10 April 2025 (dapat diverifikasi kata demi kata): Konsumsi listrik manufaktur chip AI global meningkat dari 218 GWh menjadi 984 GWh (meningkat lebih dari 3,5 kali lipat per tahun). Konsumsi listrik di Taiwan melonjak drastis menjadi 375,8 GWh, "mencakup hingga 38% dari total global". Emisi karbon chip AI TSMC sebesar 185.700 metrik ton menjadikannya "juara emisi karbon", NVIDIA mendapat peringkat F, dan emisi rantai pasokan meningkat dari 3,51 juta ton menjadi 6,91 juta ton dalam tiga tahun, "hanya memindahkan emisi karbon dan polusi rantai pasokan ke wilayah lain di dunia".

[^47]: [Air Daur Ulang di Tainan Hampir Seluruhnya Diberikan kepada TSMC](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Initium, penggunaan air harian TSMC melebihi 200.000 ton (Hsinchu Science Park 56.000, Central Taiwan Science Park 53.000, Southern Taiwan Science Park 99.000 ton). Empat pabrik air daur ulang di Tainan menyediakan 81.000 ton per hari yang "hampir seluruhnya diberikan kepada TSMC".

[^48]: [Lahan Pertanian Jianan Dua Kali Menghentikan Irigasi pada 2021 dan 2023 untuk Memberikan Air kepada Industri Semikonduktor](https://theinitium.com/) — Laporan The Initium dan lainnya, lahan pertanian di wilayah Jianan dua kali menghentikan irigasi pada tahun 2021 dan 2023 untuk mengalihkan air irigasi guna digunakan oleh industri semikonduktor.

[^49]: [Satu Keping Wafer 12 Inci Membutuhkan 8.327 Liter Air](https://www.greenpeace.org/taiwan/) — Greenpeace dan data industri, pembuatan satu keping wafer 12 inci membutuhkan air sekitar 8.327 liter.

[^50]: [60.000 Populasi Pekerja di Beitishike Berebut 1.476 Unit Hunian](https://house.udn.com/house/story/123590/8769929) — Economic Daily News Real Estate, Biro Pengembangan Ekonomi Kota Taipei memperkirakan populasi pekerja tetap di Beitishike dapat mencapai 60.000 orang, namun menurut statistik 591, hunian yang tersedia untuk dijual hanya sekitar 1.476 unit, dan lahan perumahan hanya mencakup 13,8% dari seluruh area.

[^51]: [Proyek Baru di Lokasi Inti Beitishike Menembus NT$1,5 Juta per Ping](https://www.ctee.com.tw/news/20260603701575-430601) — Laporan Commercial Times Juni 2026, transaksi proyek baru di lokasi inti Beitishike menembus NT$1,5 juta per ping. "60.000 orang berebut 1.500 unit", warga setempat khawatir akan kemacetan seperti di Neihu dan mempertanyakan "mengapa harga naik padahal perusahaan belum mulai membangun".

[^52]: [Registrasi Harga Riil: Transaksi Tertinggi Hunian Distrik Shilin adalah NT$1,88 Juta per Ping](https://lvr.land.moi.gov.tw/) — Layanan Pencarian Transaksi Real Estate Kementerian Dalam Negeri, harga transaksi tertinggi untuk apartemen hunian di Distrik Shilin pada tahun 2025 adalah NT$570.400 per meter persegi (sekitar NT$1,88 juta per ping, No. 39 Jihu Road, total harga NT$447 juta), dengan banyak transaksi melebihi NT$1,5 juta/ping. Catatan: Ini adalah rumah mewah di area Tianmu dan pusat kota Shilin, bukan Beitishike itu sendiri.

[^53]: [Pelaku Usaha: Fasilitas Hidup di Kawasan Industri Buruk, Sepertiga Karyawan Mengundurkan Diri](https://house.udn.com/house/story/123590/8769929) — United Daily News Real Estate mengutip pelaku usaha (anonim): "Karena fasilitas hidup yang buruk, banyak karyawan tidak bersedia pindah ke kawasan industri... bahkan setelah pindah, sepertiga karyawan mengundurkan diri karena alasan transportasi yang tidak nyaman". Kepala Dinas Perhubungan Xie Ming-hong menyatakan bahwa Beitishike sedang mengevaluasi penambahan 3 rute operasional.

[^54]: [Opini Anonim PTT: Mengganti Topik ke NVIDIA](https://www.ptt.cc/) — Diskusi anonim PTT (tidak dapat dilacak secara pribadi, berfungsi sebagai opini anonim): "Sebelumnya efek TSMC sudah membosankan, sekarang hanya mengganti topik ke NVIDIA" "Banyak insinyur di Neihu tinggal di kabupaten/kota lain, apakah orang-orang akan pindah ke Taipei Science Park saat NVIDIA datang? Logikanya tidak masuk akal."

[^55]: [Debat Perisai Silikon dan Jebakan Silikon](https://www.researchgate.net/) — Penelitian tahun 2025 di ResearchGate berjudul "Silicon Shield or Silicon Trap?", mengeksplorasi dualitas konsentrasi chip Taiwan yang sekaligus menjadi pencegah serangan (perisai silikon) dan insentif agresi/titik kegagalan tunggal (jebakan silikon).

[^56]: [Sanggahan terhadap Strategi Broken Nest/Bumi Hangus](https://thenewslens.com/) — The News Lens dan argumen serta sanggahan terhadap narasi "Broken Nest" dari Parameters, US Army War College (McKinney & Harris, 2021): "Kerugian ekonomi diri sendiri, meskipun berhasil menghalangi Tiongkok dalam jangka pendek, mungkin hanya akan menunda agresi Tiongkok hingga Tiongkok dapat memenuhi tujuan produksi semikonduktor domestik" "kecil kemungkinan publik Taiwan akan memandang sabotase semacam itu sebagai kepentingan negara mereka sendiri".

[^57]: [Ekspansi Pabrik TSMC di AS Senilai NT$165 Miliar](https://www.foreignaffairs.com/) — TSMC mengumumkan total investasi sebesar NT$165 miliar (NT$65 miliar ditambah NT$100 miliar) untuk ekspansi pabrik di Arizona, Amerika Serikat, guna mendiversifikasi risiko geopolitik.

[^58]: [MIT Technology Review: Perisai Silikon Taiwan Mungkin Sedang Melemah](https://www.technologyreview.com/) — MIT Technology Review, 15 Agustus 2025, "Taiwan's silicon shield could be weakening": "Sekarang beberapa spesialis Taiwan dan warga pulau tersebut khawatir bahwa 'perisai silikon' ini, jika memang pernah ada, sedang retak." Kekhawatiran bahwa relokasi kapasitas produksi akan mengencerkan daya tawar lokal Taiwan.

[^59]: [Bonnie Glaser: Ekosistem Taiwan Sulit Ditiru](https://www.technologyreview.com/) — MIT Technology Review mengutip Bonnie Glaser dari German Marshall Fund: "Ekosistem yang mereka ciptakan benar-benar unik. Ini adalah fungsi dari jalur bakat, budaya, dan hukum di Taiwan; Anda tidak dapat dengan mudah mereplikasinya di mana pun."

[^60]: [Paul Triolo: Arizona Tidak Akan Pernah Mencapai Tingkat Itu](https://www.technologyreview.com/) — MIT Technology Review mengutip pakar kebijakan teknologi Paul Triolo mengenai pabrik TSMC di Arizona: "Arizona belum mencapai tingkat itu, dan tidak akan pernah."

[^61]: [Jensen Huang: Taiwan adalah Salah Satu Negara Terpenting di Dunia](https://www.cna.com.tw/) — Laporan multi-sumber dari CNA, Jensen Huang secara terbuka menyatakan di Taiwan pada 29 Mei 2024: "Taiwan is one of the most important countries in the world." (kutipan asli bahasa Inggris).

[^62]: [Pidato Computex 2024 di NTU: Taiwan adalah Pahlawan Tanpa Nama dan Pilar Dunia](https://www.tbotaiwan.com/) — Transkrip lengkap pidato Jensen Huang di Computex 2024 di NTU, transkrip video penutup: "Taiwan adalah pahlawan tanpa nama, namun merupakan pilar dunia." "Terima kasih, Taiwan!" "Taiwan adalah pusat dari mitra-mitra kami yang sangat berharga, segalanya tentang NVIDIA dimulai dari sini."

[^63]: [Chen Bin-hua dari Kantor Urusan Taiwan dan Tiongkok Menanggapi Pernyataan Jensen Huang](https://zh.wikinews.org/) — Wiki News, juru bicara Kantor Urusan Taiwan dan Tiongkok (TAO), Chen Bin-hua (18 hari setelah kejadian): "Terhadap pernyataan yang sangat salah ini, masyarakat dan netizen di daratan telah menyatakan ketidakpuasan yang kuat. Taiwan tidak pernah menjadi sebuah negara... berharap dia belajar lebih giat lagi."

[^64]: [CNA: Media Daratan Membungkam Pernyataan Jensen Huang 'Taiwan adalah Negara Penting'](https://www.cna.com.tw/) — CNA, 3 Juni 2024: "Media ekonomi di sini telah membuat banyak laporan terkait, namun tidak terlihat penyebutan mengenai pernyataan Jensen Huang bahwa 'Taiwan adalah negara penting', seolah melewatkan isu sensitif yang biasanya dianggap sebagai 'prioritas utama'."

[^65]: [Pakar: Tiongkok Membutuhkan NVIDIA, tetapi NVIDIA Tidak Membutuhkan Tiongkok](https://www.voacantonese.com/a/china-s-media-turned-a-blind-eye-to-jensen-huang-s-statement-20240607/7646642.html) — Voice of America (VOA) Cantonese mengutip komentar pakar, menganalisis bahwa pembungkaman media ekonomi Tiongkok terhadap pernyataan Jensen Huang tentang "Taiwan adalah negara penting" mencerminkan hubungan asimetris di mana "Tiongkok membutuhkan NVIDIA, tetapi NVIDIA tidak membutuhkan Tiongkok".

[^66]: [Lai Ching-te: Lima Pusat Komputasi Terbesar Dunia dan AI Berdaulat](https://www.bnext.com.tw/article/79391/sovereign-ai) — Digital Age, Lai Ching-te pada Oktober 2025 mengusulkan target untuk menjadikan Taiwan sebagai "salah satu dari lima pusat komputasi terbesar di dunia" dan mengembangkan "AI berdaulat".

[^67]: [Foxconn Membangun Superkomputer Nasional dengan 10.000 Blackwell](https://blogs.nvidia.com.tw/blog/foxconn-ai-factory-tsmc-taiwan-nvidia/) — Blog NVIDIA Taiwan, Foxconn (Big Innovation Company) membangun superkomputer nasional di Kaohsiung yang menggunakan 10.000 chip Blackwell dengan lebih dari 90 exaflops, bekerja sama dengan TSMC dan NSTC untuk menciptakan pabrik AI pertama di Taiwan.

[^68]: [Sepuluh Proyek Konstruksi Baru AI oleh Eksekutif Yuan](https://iknow.stpi.niar.org.tw/post/Read.aspx?PostID=21832) — STPI iKnow, rencana "Sepuluh Proyek Konstruksi Baru AI" dari Eksekutif Yuan yang akan menginvestasikan lebih dari NT$100 miliar sebelum tahun 2040, dengan target nilai produksi sebesar NT$15 triliun.

[^69]: [TAIDE seperti siswa SMA, perusahaan besar internasional sudah setingkat mahasiswa pascasarjana](https://www.cw.com.tw/article/5137534) — Majalah Common Wealth: Model bahasa lokal Taiwan, TAIDE, digambarkan "seperti siswa SMA, sementara perusahaan besar internasional telah mencapai tingkat mahasiswa pascasarjana". Anggaran tahunan proyek TAIDE bahkan tidak sebanding dengan biaya pelatihan tunggal model internasional; TAIDE memulai dengan 9 unit (72 keping) H100.

[^70]: [Pemerintah Korea Selatan mengadakan pengadaan 260.000 GPU](https://www.cw.com.tw/) — Laporan dari Majalah Common Wealth dan industri: Pemerintah Korea Selatan secara langsung mengadakan 260.000 unit GPU, yang kontras dengan keraguan relatif Taiwan dalam pengambilan keputusan kebijakan.

[^71]: [Jensen Huang Computex 2026: Pengeluaran tahunan di Taiwan sekitar NT$150 miliar](https://cryptobriefing.com/nvidia-150b-taiwan-silicon-shield-ai/) — Cryptobriefing dan Reuters: Jensen Huang mengungkapkan pada Computex 2026 bahwa NVIDIA mengeluarkan sekitar NT$150 miliar per tahun di Taiwan (lima tahun lalu hanya NT$10–15 miliar). Mitra rantai pasokan Vera Rubin meningkat dua kali lipat, termasuk 150 perusahaan Taiwan; TSMC memproduksi sekitar 90% proses paling canggih di dunia.

[^72]: [CNA — Nilai Pasar NVIDIA](https://www.cna.com.tw/news/afe/202612160014.aspx) — Pada Desember 2026, nilai pasar NVIDIA berkisar antara NT$2,86 hingga NT$3,31 triliun, tidak lagi menjadi yang pertama di dunia; angka lima triliun merupakan peristiwa bersejarah pada 29 Oktober 2025.

[^73]: [CNA — Peninjauan Perencanaan Distrik Beishi](https://www.cna.com.tw/news/afe/202612030153.aspx) — Pada 3 Desember 2026, peninjauan perencanaan menyetujui dinding kontinu bawah tanah, dengan estimasi pengerjaan dimulai pada tahun 2027.

[^74]: [Digitimes — Konsumsi Listrik TSMC](https://technews.tw/2026/08/24/tsmc-global-power-consumption-climbs-2025-28-8-billion-kwh-10-percent-taiwan-annual-total/) — Konsumsi listrik global tahun 2025 adalah 28,77 miliar kWh, dengan area pabrik di Taiwan sekitar 25,8 miliar kWh atau sekitar 9,1% dari seluruh Taiwan.
