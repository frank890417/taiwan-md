---
title: 'Industri Semikonduktor: Revolusi Material 50 Tahun dari Transfer Teknologi RCA hingga Gallium Nitrida dan Pengemasan Kuantum'
description: 'Pada tahun 1973, ITRI menghabiskan 4,5 juta dolar AS untuk membeli teknologi sirkuit terpadu dari RCA Amerika Serikat dan mengirim 19 insinyur ke Amerika Serikat untuk pelatihan; biaya pendidikan ini menjadi batu penjuru pertama bagi kerajaan semikonduktor Taiwan. Pada tahun 1987, Morris Chang mendirikan TSMC, mempelopori model manufaktur murni yang belum pernah ada sebelumnya. Empat puluh tahun kemudian, proses 2 nanometer memimpin dunia dengan produksi massal di Kaohsiung, Gallium Nitrida memperkecil kepala pengisi daya cepat Anda, pengemasan CoWoS menopang chip AI NVIDIA, dan medan perang berikutnya telah meluas ke chip kuantum serta ilmu material, namun Taiwan belum mengamankan posisi manufaktur untuk era kuantum.'
date: 2026-03-17
category: 'Technology'
tags:
  [
    'semikonduktor',
    'TSMC',
    'TSMC',
    'Gallium Nitrida',
    'pengemasan 3D',
    'CoWoS',
    'komputer kuantum',
    'proses canggih',
    'Perisai Silikon',
    'ilmu material',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: true
difficulty: 'intermediate'
readingTime: 22
image: '/article-images/technology/silicon-vs-gan-charger-2025.webp'
imageCredit: '4300streetcar'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg'
sporeLinks:
  - id: 87
    platform: 'threads'
    date: '2026-05-25'
    url: 'https://www.threads.com/@taiwandotmd/post/DYvqEURgXm-'
  - id: 88
    platform: 'x'
    date: '2026-05-25'
    url: 'https://x.com/taiwandotmd/status/2058735515021783190'
translatedFrom: 'Technology/半導體產業.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:488a87fd00753634'
sourceBodyHash: 'sha256:62653b3db6855e1b'
translatedAt: '2026-12-20T19:50:46.998290+00:00'
---

# Industri Semikonduktor: Revolusi Material 50 Tahun dari Transfer Teknologi RCA hingga Gallium Nitride dan Pengemasan Kuantum

![Perbandingan dua kepala pengisi daya cepat USB-C dengan daya yang sama yaitu 30W secara berdampingan; produk berbahan silikon di sebelah kiri memiliki volume yang jauh lebih besar, sedangkan produk Gallium Nitride di sebelah kanan menyusut hampir setengahnya, mencerminkan bagaimana ilmu material memadatkan densitas energi ke dalam genggaman tangan](/article-images/technology/silicon-vs-gan-charger-2025.webp)
_Perbandingan volume kepala pengisi daya USB-C antara Si vs GaN dengan watt yang sama. Foto: 4300streetcar, 2025-12-25. [Lisensi via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg)._

> **Ringkasan 30 Detik:** TSMC memulai produksi massal 2nm di Fab 22 Kaohsiung pada kuartal keempat tahun 2025, memimpin dunia sebanyak 2-3 generasi[^2]. Namun, kisahnya bukan hanya tentang transistor yang dibuat semakin kecil: pengisi daya cepat di tas Anda mengandung Gallium Nitride (GaN), GlobalWafers memproduksi wafer Silicon Carbide (SiC) 8 inci di Zhongli, dan GPU Blackwell milik NVIDIA sepenuhnya bergantung pada pengemasan CoWoS TSMC untuk masuk ke pusat data. Dari tahun 1973 ketika ITRI menghabiskan NT$4,5 juta untuk membeli teknologi dari RCA[^5], hingga tahun 2026 ketika chip kuantum superkonduktor 20-qubit milik Academia Sinica terhubung ke internet[^6], Taiwan telah menempuh jalur panjang ilmu material mulai dari fisika celah pita (bandgap physics), deposisi lapisan atom (atomic layer deposition), hingga qubit topologi. "Gunung Pelindung Negara" mengandalkan pengalaman manufaktur selama 50 tahun, namun untuk posisi manufaktur di era kuantum, Taiwan belum sepenuhnya menguasainya.

Suatu sore di tahun 1985, Komisioner Eksekutif Li Kwo-ting menemui Chang Chung-ying yang baru saja kembali ke Taiwan untuk menjabat sebagai Presiden ITRI di Eksekutif Yuan. Li Kwo-ting langsung ke intinya: "Kami ingin mendirikan perusahaan manufaktur sirkuit terpadu skala sangat besar, dan Anda yang akan memimpinnya."

Chang Chung-ying sempat tertegun sejenak: ia mengira dirinya hanya datang untuk menjadi presiden institut, namun dua minggu kemudian ia justru ditarik untuk mendirikan sebuah perusahaan dengan model bisnis yang belum pernah dicoba oleh siapa pun sebelumnya.

Percakapan ini mengubah dunia, tetapi jika menoleh ke belakang setelah 40 tahun, "dunia" tersebut ternyata jauh lebih kompleks daripada apa yang dibayangkan pada sore itu. Dunia tersebut mencakup pengisi daya cepat 65W di samping ponsel Anda yang hanya seukuran dua ruas jari, mencakup setiap GPU Blackwell yang dikonsumsi NVIDIA di pusat data, serta qubit di laboratorium Academia Sinica yang baru bisa "terbangun" setelah suhunya diturunkan hingga mendekati nol mutlak.

## Taruhan Manufaktur Kontrak Tahun 1987

![Tampilan luar pabrik TSMC Fab 5 di dalam Hsinchu Science Park, bangunan industri bertingkat yang terhubung dengan Guangfu Road, merupakan salah satu area pabrik representatif selama periode ekspansi TSMC pada tahun 1990-an](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_Pabrik TSMC Fab 5 di Hsinchu Science Park, tahun 2010. Photo: Peellden. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG)._

Cerita ini harus dimulai lebih awal: pada tahun 1973, ITRI menghabiskan US$4,5 juta untuk membeli teknologi sirkuit terpadu dari perusahaan RCA Amerika Serikat, dan mengirim 19 insinyur ke Amerika Serikat untuk pelatihan[^5]. Saat itu, tidak ada yang menyangka bahwa "biaya sekolah" ini akan menjadi batu pertama bagi kerajaan semikonduktor Taiwan. Pada tahun 1980, ITRI melakukan transfer teknologi dan mendirikan United Microelectronics Corporation (UMC), menjadikan Taiwan memiliki perusahaan semikonduktor pertama. Namun, Li Kwo-ting tidak merasa puas: skala UMC terlalu kecil, teknologinya tidak dapat mengejar standar internasional, dan Taiwan membutuhkan terobosan yang lebih besar.

Pada 21 Februari 1987, Morris Chang mendirikan Taiwan Semiconductor Manufacturing Company (TSMC) di Hsinchu Science Park, menciptakan model bisnis yang belum pernah terlihat sebelumnya: **manufaktur kontrak murni** (_pure-play foundry_).

Ide ini terdengar sangat gila pada saat itu: semua perusahaan semikonduktor di seluruh dunia menggunakan integrasi vertikal, mulai dari desain hingga manufaktur dalam satu rantai terpadu. Bagaimana mungkin sebuah perusahaan hanya melakukan manufaktur tanpa melakukan desain? Apakah pelanggan akan menyerahkan cetak biru desain yang paling rahasia kepada Anda?

Logika Morris Chang sangat sederhana: industri semikonduktor menjadi semakin kompleks, dan desain serta manufaktur adalah dua spesialisasi yang sepenuhnya berbeda. Daripada melakukan segalanya tetapi tidak ahli dalam apa pun, lebih baik fokus melakukan satu hal dengan baik, yaitu menjadikan manufaktur chip sebagai yang terbaik di dunia.

Struktur ekuitas pada masa awal pendirian TSMC sangat cerdik: pemerintah berinvestasi 48,3%, sektor swasta berinvestasi 24,2%, dan Philips dari Belanda memegang saham sebesar 27,6%[^1]. Partisipasi Philips adalah kunci. Saat itu, industri semikonduktor dimonopoli oleh Amerika Serikat dan Jepang, sehingga Eropa sangat membutuhkan pemasok alternatif. Philips tidak hanya berinvestasi, tetapi juga menyerahkan pesanan chip mereka kepada TSMC, menjadikannya pelanggan penting yang pertama.

Model manufaktur kontrak memicu pembagian kerja besar dalam industri semikonduktor: perusahaan desain IC fokus pada desain chip (Qualcomm, NVIDIA, MediaTek), pabrik manufaktur (_foundry_) fokus pada produksi (TSMC, UMC, GlobalFoundries), dan perusahaan pengemasan serta pengujian (_OSAT_) bertanggung jawab atas proses tahap akhir (ASE, Siliconware). Dulu, hanya raksasa seperti Intel dan IBM yang mampu menanggung investasi angka astronomis untuk pabrik wafer; sekarang, perusahaan rintisan mana pun dengan ide bagus dapat merancang chip, lalu menyerahkannya kepada TSMC untuk diproduksi.

Inti dari model manufaktur kontrak adalah kepercayaan: pelanggan harus percaya bahwa TSMC tidak akan mencuri desain mereka, tidak akan membocorkan rahasia dagang, dan tidak akan bersaing dengan mereka. TSMC membangun seperangkat "aturan kepercayaan" yang terdiri dari empat prinsip: netralitas teknologi (tidak pernah mendesain chip sendiri), kesetaraan pelanggan (semua pelanggan menikmati teknologi dan layanan yang sama), perjanjian kerahasiaan tingkat tertinggi, dan alokasi kapasitas produksi yang adil. Aturan ini telah dijalankan selama hampir 40 tahun tanpa pernah ada pengecualian.

> 📝 **Catatan Kurator**: Di Taiwan pada tahun 1987, 19 insinyur yang dikirim ITRI ke RCA baru saja berusia awal 40-an. Yang mereka pelajari adalah proses silikon Amerika Serikat dari era 1960-an; saat itu tidak ada yang menduga bahwa dalam 30 tahun, mereka akan menjadi pihak pemberi kerja (_甲方_) bagi teknologi pengemasan di seluruh dunia. Dan klausul "pengebirian sukarela" ini—keputusan TSMC untuk tidak mendesain chip sendiri—justru menjadi ikatan yang membuat Jensen Huang, Tim Cook, dan Lisa Su tidak bisa berpaling. Kehebatan model manufaktur kontrak bukan pada apa yang dilakukannya, melainkan pada **apa yang ia pilih untuk tidak dilakukan**. Jika ditarik lebih jauh ke belakang: penemuan transistor di Bell Labs pada tahun 1947, pembuatan sirkuit terpadu oleh Texas Instruments dan Fairchild masing-masing pada tahun 1958, serta perpindahan pemerintah ke Taiwan pada tahun 1949 yang membawa sekelompok teknokrat berlatar belakang sains dan teknik (yang nantinya menjadi tulang punggung ITRI)—investasi US$4,5 juta dari RCA tersebut adalah tongkat estafet, bukan titik awal.

## Burn J. Lin dan ASML: Taruhan Dua "Anak Kecil" dalam Eksposur Air

Produksi kontrak bukan hanya urusan TSMC sendirian. Pembaca [@malathrone_21k_running](https://www.threads.com/@malathrone_21k_running) menambahkan garis sejarah penting ini di kolom komentar: selain memiliki hubungan darah dengan Philips yang dimiliki TSMC, ada juga ASML—perusahaan mesin eksposur yang memisahkan diri dari Philips Belanda pada tahun 1984, dan hari ini merupakan satu-satunya pemasok mesin EUV (_extreme ultraviolet_) di dunia. Tiga puluh tahun lalu, kedua perusahaan ini hanyalah "anak kecil" yang tidak dipandang oleh raksasa industri[^asml-philips].

Kunci dari cerita ini adalah seorang insinyur Taiwan bernama Burn J. Lin. Sejak tahun 1992, ia mengerjakan teknologi eksposur di IBM Watson Research Center, lalu kembali ke Taiwan pada tahun 2000 untuk bergabung dengan TSMC sebagai Direktur R&D[^lin-bio]. Pada masa itu, perdebatan mengenai langkah selanjutnya dalam teknologi mesin eksposur adalah ultraviolet dalam (_deep ultraviolet_) 157 nm. Nikon dan Intel bertaruh pada jalur ini, namun teknologi 157nm terus mengalami masalah: lensa kalsium fluorida memiliki masalah birefringence (pembiasan ganda), lapisan tipis menyerap gelombang ini terlalu kuat, dan integrasi proses sangat sulit[^157nm-fail].

Pada konferensi optik SPIE tahun 2002, Burn J. Lin mengajukan sebuah ide gila: "Tetap gunakan sumber cahaya 193 nm, tetapi tuangkan air di antara lensa dan wafer." Indeks bias air adalah 1,44, sehingga cahaya 193 nm di dalam air setara dengan resolusi sekitar 134 nm—lebih halus daripada 157nm, dan tidak perlu mengganti sumber cahaya maupun lensa[^immersion-litho].

Nikon tidak percaya dan terus bertaruh pada 157nm. ASML bersedia bertaruh—mereka juga awalnya adalah "anak kecil" yang, sama seperti TSMC, sedang mencari tuas fisik untuk membalikkan keadaan. Pada tahun 2003, ASML mulai mengembangkan mesin eksposur imersi 193nm (193i), dan pada tahun 2007 menjadi yang pertama melakukan produksi massal. Teknologi ini menyokong industri selama **enam generasi** dari proses 65 nm hingga menjadi penerus EUV saat ini[^immersion-litho][^cw-lin-interview].

"Nikon tidak berani mengerjakan imersi karena takut panas, jadi ASML dan kami terpaksa melakukannya sendiri," jalur teknologi inilah yang menjatuhkan Nikon dari takhta mesin eksposur[^cw-lin-interview]. Tiga puluh tahun lalu, dua "anak kecil" ini masing-masing memasang taruhan; hari ini, yang satu adalah satu-satunya produsen mesin EUV di dunia, dan yang lainnya adalah satu-satunya pabrik produksi kontrak 2nm di dunia. Dua benih yang ditanam oleh Philips Belanda kini berada di panggung yang sama pada abad ke-21.

## Silsilah Material 50 Tahun: Dari Silikon ke Gallium Nitride hingga Superkonduktor Topologi

Untuk memahami medan perang semikonduktor tahun 2025, seseorang harus terlebih dahulu memahami sebuah garis fisika yang belum pernah dijelaskan secara gamblang.

Silikon (Si) adalah titik awal dari garis ini: "celah pita" (_bandgap_)-nya adalah 1,1 elektron volt (eV), yang merupakan biaya energi minimum agar elektron dapat melompat dari pita konduksi ke pita valensi. Celah pita yang kecil membuat chip mudah dibuat, namun memiliki dua batasan: akan runtuh pada tegangan tinggi dan menghasilkan panas pada frekuensi tinggi. PanSci menjelaskan batasan ini dengan sangat lugas: "Batas frekuensi kerja semikonduktor berbahan silikon hanya di bawah 100k; jika melebihi 100k, efisiensi konversi akan turun drastis, dan terdapat masalah pemborosan energi yang lebih serius."[^7]

Celah pita Gallium Nitride (GaN) adalah 3,4 eV, atau tiga kali lipat dari silikon. Batas tegangan tembusnya (_breakdown voltage_) adalah 10 kali lipat dari silikon. Frekuensi kerjanya dapat ditarik hingga 1000K, satu orde besaran lebih tinggi daripada silikon[^7]. Jika angka fisika ini diterjemahkan ke dalam kehidupan sehari-hari: dengan daya yang sama, koil induktor transformator GaN bisa jauh lebih kecil dan persyaratan pembuangan panasnya juga jauh lebih rendah, sehingga lahirlah pengisi daya cepat (_fast charger_) berukuran genggaman tangan.

Silicon Carbide (SiC) mengambil jalur yang berbeda: ia juga merupakan material celah pita lebar (_wide bandgap_ dengan celah pita 3,26 eV), namun lebih tahan terhadap suhu dan tegangan tinggi. PanSci langsung menunjukkan medan perangnya: "Sementara itu, Silicon Carbide memiliki stabilitas yang baik pada suhu dan tegangan tinggi. Terutama dengan meningkatnya kebutuhan pengisian daya cepat kendaraan listrik di masa depan, permintaan pengisian daya di atas 1000 volt akan membuat semikonduktor silikon yang hanya mampu menahan 600 volt tidak lagi memadai, sehingga diperkirakan akan mengambil alih komponen kunci dalam kendaraan listrik."[^7]

> 💡 **Tahukah Anda**: "Celah pita" semikonduktor menentukan seberapa tinggi tegangan yang dapat ditahannya, seberapa cepat frekuensi yang dapat dijalankannya, dan seberapa banyak panas yang dihasilkan. Silikon 1,1 eV telah menjadi fondasi elektronik konsumen selama 50 tahun; GaN 3,4 eV menopang pengisi daya cepat ponsel 240 watt; SiC 3,26 eV masuk ke dalam inverter kendaraan listrik 800 volt; dan stasiun berikutnya mungkin adalah semikonduktor berlian dengan 5,5 eV. Seluruh silsilah material ini adalah sebuah tangga di mana "densitas energi terus mendaki ke atas", dan setiap kali Taiwan menaiki satu anak tangga, ia harus bernegosiasi dengan batas fisik ilmu material.

Stasiun berikutnya belum diberi nama: mungkin berlian (C, celah pita 5,5 eV), Gallium Oxide (Ga₂O₃, 4,8 eV), atau memasuki mekanisme fisika yang sepenuhnya berbeda, seperti superkonduktor topologi (_topological superconductor_), yang merupakan jalur yang ditempuh oleh prosesor kuantum Majorana 1 yang diumumkan Microsoft pada Februari 2025[^15]. Ketika fisikanya berubah, seluruh rantai industri akan ikut ditulis ulang.

## Gallium Nitride di Dalam Pengisi Daya Cepat Anda

Kembalikan pandangan ke dalam tas ransel Anda.

Pengisi daya Nokia 3310 memiliki daya 4,56 watt, sedangkan pengisi daya cepat tahun 2025 mencapai 240 watt. Perbedaannya adalah 52 kali lipat. PanSci telah merangkum lini masa ini: "Pengisi daya cepat berbasis Gallium Nitride (GaN) yang paling populer saat ini memiliki daya hingga 65 watt, selisihnya 13 kali lipat, dan secara ideal waktu pengisian daya juga akan berkurang menjadi seperdua belas."[^7] Yang lebih luar biasa adalah merek Tiongkok, realme, yang pada awal tahun 2023 meluncurkan GT Neo5 dengan pengisian daya super cepat 240 watt, mendorong kelipatan ini hingga di atas 50 kali lipat.

Kurva pertumbuhan ini secara fisik dimungkinkan melalui transisi ke Gallium Nitride; ketebalan kabel tembaga dan volume baterai justru semakin mengecil. Untuk meningkatkan daya sekaligus memperkecil ukuran, metode yang paling langsung adalah dengan menaikkan frekuensi kerja, namun "batas frekuensi kerja semikonduktor berbahan silikon hanya berada di bawah 100 kHz"[^7], inilah yang disebut PanSci sebagai "batasan silikon". Gallium Nitride mampu menarik frekuensi kerja hingga di atas 1 MHz, sehingga transformator dan induktor dapat menyusut secara bersamaan, memungkinkan seluruh pengisi daya masuk ke dalam saku.

Masalahnya adalah: tepat saat pasar pengisi daya cepat di Taiwan akan meledak, TSMC mengumumkan satu hal, yaitu **akan keluar dari manufaktur (foundry) GaN pada Juli 2027**[^8].

Di balik keputusan ini terdapat dua tekanan: Pertama, pabrik-pabrik GaN di Tiongkok (seperti Hua Rune Microelectronics, Silan Microelectronics, Ruineng, dll.) melakukan ekspansi kapasitas besar-besaran, menekan harga manufaktur ke level yang membuat TSMC enggan mengambilnya. Kedua, margin keuntungan chip AI sangatlah menggiurkan, sehingga TSMC ingin mengubah pabrik GaN menjadi lini pengemasan tingkat lanjut (CoWoS). Lisensi teknologinya telah diberikan kepada VIS (Vanguard International Semiconductor) dan GlobalFoundries; beban manufaktur GaN di Taiwan kini diserahkan kepada produsen seperti Winbond (3163) dan Macronix (8086) yang telah mulai bertaruh pada sektor ini sejak sepuluh tahun lalu[^8].

> ⚠️ **Pandangan Kontroversial**: Terkait keputusan TSMC keluar dari manufaktur GaN, terdapat dua interpretasi di masyarakat. Satu pihak menganggap ini adalah pilihan rasional untuk "menyisihkan kapasitas produksi bagi AI", mengingat margin keuntungan per keping wafer 3nm lebih dari 20 kali lipat dibandingkan GaN 6 inci; tentu saja alokasi kapasitas akan diarahkan ke sektor dengan tingkat pengembalian (return) yang lebih tinggi. Pihak lain justru mempertanyakan: melepaskan GaN berarti Taiwan menyerahkan fondasi generasi berikutnya bagi elektronik konsumen (ponsel / laptop / pengisi daya) kepada pabrik-pabrik Tiongkok, apakah "perisai" dari Silicon Shield hanya akan tersisa di sisi AI saja? Perbedaan kedua pihak ini terletak pada pandangan Anda: apakah Anda menganggap nilai dari "Dewa Pelindung Negara" adalah "proses manufaktur paling mutakhir yang tak tergantikan", atau "ekosistem rantai pasokan yang lengkap secara keseluruhan".

Baik itu TSMC, produsen wafer besar seperti GlobalWafers, maupun berbagai raksasa semikonduktor domestik dan internasional, semuanya telah lebih dulu naik ke kereta ini[^7]. Namun, menaiki gerbong yang mana adalah persoalan yang berbeda.

## Wafer SiC 8 Inci GlobalWafers

Jika Gallium Nitride (GaN) adalah kisah tentang pengisian daya cepat ponsel, maka Silicon Carbide (SiC) adalah kisah tentang kendaraan listrik.

Pemain inti dalam lini SiC di Taiwan adalah GlobalWafers, bukan TSMC. Pada tahun 2024, kapasitas produksi bulanan wafer SiC 6 inci GlobalWafers ditingkatkan menjadi sekitar 20.000 keping, dengan jumlah tungku pertumbuhan kristal (crystal growth furnace) buatan sendiri yang melonjak dari 3 unit menjadi 20 unit, serta tingkat imbal hasil (_yield rate_) yang menembus 50%[^9]. Pada tahun 2025, produksi massal wafer SiC 8 inci akan dimulai, menjadikannya yang pertama di Taiwan.

CEO GlobalWafers, Hsu Hsiu-lan, selalu berbicara secara lugas: "Grup chip中美 (中美晶) membentuk 'Grup IDM Virtual', membidik permintaan Silicon Carbide dalam 5 tahun ke depan! Kami mengejar dengan sangat cepat."[^9] Strateginya adalah mengikat unit pertumbuhan kristal (GlobalWafers), epitaksi (Pengcheng), dan modul (Hungyang Semiconductor) di bawah perusahaan induk 中美晶 menjadi satu rantai pasokan yang terintegrasi.

Namun, kisah SiC tidaklah selalu bergerak lurus ke atas: pada paruh kedua tahun 2025, pabrik-pabrik SiC di Tiongkok (seperti Sanan Optoelectronics, SkyWater/Tencor, dll.) melakukan ekspansi kapasitas secara besar-besaran, yang menyebabkan kelebihan pasokan global. Hal ini membuat tingkat utilitas kapasitas produksi SiC 6 inci dan 8 inci GlobalWafers sempat turun di bawah 50%[^10]. Ini menambah satu fase penurunan dibandingkan skenario optimis dalam artikel PanSci tahun 2023 yang memprediksi bahwa "permintaan kendaraan listrik akan mengambil alih".

Sinyal pemulihan datang dari NVIDIA: terdapat rumor bahwa platform GPU Rubin generasi berikutnya dari NVIDIA akan menggunakan SiC pada lapisan interposernya, dipadukan dengan arsitektur pusat data arus searah (DC) tegangan tinggi 800 volt, dan akan diproduksi secara massal sepenuhnya pada tahun 2027[^10]. Jika rumor ini benar, kapasitas produksi SiC 8 inci GlobalWafers akan beralih dari kendaraan listrik ke pusat data AI, yang akan menyalakan kembali seluruh narasi industri ini.

> 📝 **Catatan Kurator**: Gallium Nitride dan Silicon Carbide sering disebut bersama sebagai "semikonduktor golongan ketiga" (_third-generation semiconductors_), namun klasifikasi ini di Taiwan memiliki makna industri yang lebih dari sekadar label "material generasi berikutnya"—ini mewakili bidang di mana industri semikonduktor Taiwan untuk pertama kalinya dapat memiliki rantai pasokan yang lengkap dengan **melewati TSMC**. Pertumbuhan kristal oleh GlobalWafers, manufaktur oleh Han磊 (HanSemi), pengemasan oleh Winbond (穩懋), dan desain oleh Macronix (宏捷科): di luar "Gunung Pelindung Negara" (_Protector of the Nation_), terdapat sebuah "puncak golongan ketiga" lain yang jauh lebih rendah hati namun independen yang sedang tumbuh.

## Keterkaitan Jensen Huang dengan CoWoS+

Kembali ke medan perang AI.

GPU H100 milik NVIDIA menggunakan proses fabrikasi 4nm TSMC, ditambah pengemasan CoWoS-S untuk mengintegrasikan memori bandwidth tinggi HBM3. Blackwell B200 ditingkatkan ke CoWoS-L, yang mengintegrasikan dua GPU Blackwell dengan satu CPU Grace, membuat kecepatan pelatihan AI 4 kali lebih cepat daripada H100[^11]. Generasi berikutnya, Vera Rubin, telah mulai diproduksi massal dan dikirim pada Agustus 2026, namun volume pengiriman rak VR200 mengalami penundaan sekitar satu hingga dua kuartal, sehingga pengiriman aktual jatuh pada awal 2027; alasan penundaan mencakup HBM4 dan manajemen panas[^28].

Inti dari setiap generasi GPU adalah mesin ganda "proses fabrikasi maju + pengemasan maju". Proses fabrikasi membuat transistor menjadi semakin kecil, sementara pengemasan menumpuk berbagai chip (die) menjadi semakin dekat. PanSci pernah menjelaskan hal ini dengan membandingkan Jalan Tai-9 dan Terowongan Xue Shan: "Pengemasan tradisional harus melewati jalanan berliku di Jalan Tai-9, sedangkan pengemasan maju mengambil jalur pintas, membuka terowongan Xue Shan yang menghubungkan kedua tempat tersebut, sehingga lalu lintas data menjadi lebih nyaman dan cepat."[^12]

Inti dari CoWoS (Chip-on-Wafer-on-Substrate) adalah "through-silicon via" (TSV): menumpuk berbagai chip satu sama lain, menggunakan saluran mikro vertikal yang menembus substrat silikon, sehingga dua sirkuit yang awalnya terpisah menjadi terhubung secara tiga dimensi. PanSci mendeskripsikannya dengan lugas: "Penumpukan tiga dimensi memungkinkan chip C ditempatkan di atas chip A, melalui teknologi TSV yang menembus substrat silikon yang telah ditipiskan, menggunakan konduktor vertikal dengan kepadatan ultra-tinggi untuk menghubungkan kedua sirkuit tersebut; jarak keduanya pun berubah dari sangat jauh menjadi sangat dekat."[^12]

Angka kapasitas produksi bahkan lebih mencolok: Kapasitas produksi bulanan CoWoS TSMC pada akhir 2024 adalah sekitar 35.000 wafer, target akhir 2025 melonjak ke 75.000 wafer, estimasi analis pada akhir 2026 telah direvisi naik menjadi sekitar 120.000 hingga 140.000 wafer, dan pada akhir 2027 mencapai sekitar 180.000 hingga 200.000 wafer[^13][^24]. TSMC secara resmi tidak mengumumkan jumlah wafer, jadi angka-angka ini adalah estimasi dari rantai pasokan. NVIDIA langsung memesan seluruh kapasitas CoWoS TSMC hingga tahun 2027, dan **semua chip, tidak peduli di pabrik TSMC mana diproduksi (termasuk di Arizona), pada akhirnya harus dikirim kembali ke Taiwan untuk pengemasan CoWoS**[^13].

Inilah monopoli ganda antara Jensen Huang dan TSMC. NVIDIA berada di sisi desain, sementara TSMC berada di sisi manufaktur dan pengemasan; kedua perusahaan ini bersama-sama menguasai titik krusial pusat data AI.

Pada 2 Juni 2024, dalam pidato utama Computex di Stadion Universitas Nasional Taiwan (NTU), Jensen Huang secara terbuka menyampaikan keterkaitan ini kepada seluruh dunia—slide yang ditampilkan menunjukkan peta jalan Blackwell dan Rubin, namun di balik setiap slide tersebut terdapat lini produksi CoWoS milik TSMC.

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/pKXDVsWZmUU" title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Saluran resmi NVIDIA: Pidato utama Jensen Huang pada 2 Juni 2024 di Computex, Stadion Universitas Nasional Taiwan bertajuk "The Era of AI". Dalam sesi dua jam tersebut, ia memaparkan GPU Blackwell, NVLink, dan Spectrum-X satu per satu—namun secara fisik, setiap slide tersebut berada di Baoshan, Hsinchu. Meskipun ia tidak mengucapkan kalimat "Tanpa TSMC, tidak ada NVIDIA", setiap grafik kapasitas produksinya menyiratkan hal tersebut._

Biaya fisik dari pengemasan 3D juga tidaklah kecil. PanSci menyoroti tantangannya: "Pengemasan maju memiliki persyaratan yang sangat tinggi terhadap kerataan chip telanjang (die) dan penyelarasan chip. Jika saat penumpukan terjadi kesalahan di mana titik kontak tidak terhubung dengan lancar, hal itu akan menyebabkan penurunan rendemen (yield). Selain itu, sirkuit terpadu menghasilkan panas saat beroperasi; pengemasan maju memperpendek jarak antar chip telanjang, sehingga konduksi panas akan saling memengaruhi—mereka saling "menghangatkan" satu sama lain, yang membuat pembuangan panas menjadi lebih sulit."[^12]

Tahap berikutnya adalah SoIC (System on Integrated Chips) dan SoW-X (System on Wafer). SoIC adalah "3D sejati", di mana wafer ditumpuk langsung dengan wafer tanpa menggunakan bump (bumping-free). SoW-X diperkirakan akan diproduksi massal pada tahun 2027, dengan ukuran masker (mask) 9,5 kali lipat dari CoWoS saat ini, mengintegrasikan lebih dari 16 chip komputasi besar, dengan kemampuan komputasi 40 kali lebih tinggi daripada CoWoS yang ada[^13]. Seiring chip AI yang semakin besar dan kompleks, lini produksi pengemasan TSMC akan semakin menyerupai pabrik-pabrik kecil.

## ALD: Tumbuh Lapisan demi Lapisan Atom

![Beberapa sampel wafer silikon dengan berbagai ukuran dipajang berdampingan di dalam etalase museum, yang terbesar memiliki diameter sekitar 12 inci, dengan kilauan seperti cermin yang menunjukkan bahan baku inti manufaktur semikonduktor](/article-images/technology/silicon-wafers-museum-2017.webp)
_Sampel wafer silikon, 2017. Photo: ArticCynda. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg)._

3 nanometer, 2 nanometer, 1,6 nanometer. Di balik angka-angka ini terdapat sebuah teknologi manufaktur yang rendah hati namun krusial: Atomic Layer Deposition (ALD) atau Deposisi Lapisan Atom.

Meskipun ALD ditemukan oleh orang Finlandia, teknologi ini telah menjadi langkah inti yang tidak dapat dilewati oleh setiap wafer proses maju di Taiwan.

Ceritanya bermula dari Finlandia. Pada tahun 1974, ilmuwan material Tuomo Suntola mulai mengembangkan ALD di perusahaan Instrumentarium Oy di Finlandia. Teknologi ini terbentuk pada tahun 1977 dan pertama kali diperkenalkan dalam pameran industri[^14]. Saat itu, teknologi ini hanya ditujukan untuk membuat layar electroluminescent; Suntola sendiri tidak menyangka bahwa 30 tahun kemudian, teknologi ini akan menjadi urat nadi bagi proses nanometer. Pada tahun 1999, ia menjual teknologi ALD kepada perusahaan peralatan semikonduktor Belanda, ASM. Saat ini, ASM menguasai lebih dari 55% pangsa pasar ALD[^14].

PanSci menjelaskan prinsip ALD dengan sangat jelas: "Atomic Layer Deposition adalah teknik Chemical Vapor Deposition (CVD) yang telah ditingkatkan, yang membagi proses deposisi menjadi dua langkah. Pertama, menyuntikkan prekursor pertama untuk bereaksi dengan permukaan substrat... setelah permukaan jenuh, suntikkan prekursor kedua untuk bereaksi dengan prekursor yang telah menempel, membentuk material target, dan menyelesaikan proses film tipis."[^14] Kedua prekursor tersebut disuntikkan secara bergantian satu per satu, di mana setiap putaran hanya menumbuhkan lapisan film setebal satu atom.

Mengapa hal ini penting? Karena ketebalan gerbang (gate) transistor pada proses 2 nanometer hanya tersisa beberapa atom saja, sehingga lapisan isolasi gerbang harus memiliki kerataan tingkat atom dan kontrol ketebalan tingkat atom. Chemical Vapor Deposition (CVD) tradisional tidak dapat melakukannya, Physical Vapor Deposition (PVD) juga tidak bisa; hanya ALD yang mampu "tumbuh lapisan demi lapisan". Setiap pabrik wafer proses maju milik TSMC dilengkapi dengan mesin ALD dari ASM. Rantai yang terdiri dari peralatan Belanda, teknologi Finlandia, dan proses Taiwan ini merupakan fondasi fisik yang memungkinkan produksi massal 2 nanometer.

> 💡 **Tahukah Anda**: Dimensi fitur terkecil pada proses 2 nanometer kira-kira setara dengan lebar 20 atom silikon yang berjajar. Jika atom silikon diperbesar menjadi bola pingpong, transistor 2 nanometer akan memiliki panjang sekitar meja pingpong. Tugas ALD adalah menyebarkan material isolasi di atas meja tersebut "bola demi bola".

ASM tidak melantai di bursa saham Taiwan, namun hampir semua pelanggan terbesar untuk mesin ALD 12 inci mereka berada di Taiwan. **Rantai pasokan ini bersifat tersembunyi namun tak tergantikan**; jika produksi massal 2 nanometer TSMC mengalami kendala, tidak ada pabrik ALD kedua di dunia yang dapat mengisi posisi tersebut.

## Setelah 2nm adalah Kuantum

Kisah setelah skala Angstrom (1 nanometer = 10 angstrom) belum selesai ditulis oleh TSMC.

Pada kuartal keempat tahun 2025, TSMC akan memulai produksi massal 2nm di Fab 22 Kaohsiung, yang kemudian akan diikuti oleh Fab 20 di Baoshan, Hsinchu[^2]. Teknologi 2nm untuk pertama kalinya mengadopsi arsitektur transistor nanosheet GAA (Gate-All-Around), meninggalkan struktur FinFET (Fin Field-Effect Transistor) yang telah digunakan sejak era 22nm hingga 3nm[^16]. Lebar 2nm setara dengan 20 atom silikon, yang sudah mendekati batas teoretis fisika. Pelanggan pertama mencakup chip seri A milik Apple dan chip AI milik NVIDIA; kapasitas produksi proses 2nm akan diperluas setiap kuartal[^3].

Tahap berikutnya adalah 1,6nm (A16), dengan persiapan uji coba dan produksi massal pada tahun 2026, serta peningkatan volume produksi yang substansial pada tahun 2027[^25]. Teknologi ini akan memperkenalkan "Backside Power Delivery Network" untuk pertama kalinya, yang dinamai oleh TSMC sendiri sebagai Super Power Rail[^16]. Pada konsumsi daya yang sama, teknologi ini 10% lebih cepat dibandingkan N2P, dan menghemat energi 15-20% pada tingkat performa yang sama.

Namun, apa yang terjadi setelah 1,6nm? Biaya pengembangan node proses menjadi semakin mahal seiring mengecilnya ukuran. Biaya riset proses 28nm sekitar US$1 miliar, melonjak ke US$3 miliar untuk 7nm, meroket ke US$10 miliar untuk 3nm, dan diperkirakan melampaui NT$20 miliar untuk 2nm[^4]. Kurva eksponensial Hukum Moore membuat biaya riset di tahap akhir menjadi angka yang fantastis. Hal ini sejalan dengan apa yang dinyatakan oleh PanSci: "Kompleksitas pengembangan proses maju dan investasi dana meningkat secara eksponensial, dan investasi sering kali tidak proporsional dengan imbalannya"[^12].

Oleh karena itu, industri semikonduktor mengubah strateginya: ekspansi horizontal berubah menjadi penumpukan vertikal (pengemasan 3D), silikon beralih menjadi material baru (GaN/SiC), dan pada akhirnya mungkin beralih ke fisika komputasi yang sepenuhnya berbeda, seperti komputasi kuantum.

Garis waktu Academia Sinica berjalan seperti ini: Pada Oktober 2023, komputer kuantum superkonduktor 5-qubit berhasil dikembangkan. Pada 29 Januari 2024, Presiden Tsai Ing-wen meninjau proyek tersebut, dan komputer kuantum secara resmi terhubung ke jaringan internet[^6]. PanSci menuliskan: "Pada Januari 2024, komputer kuantum pertama yang dikembangkan secara mandiri oleh Taiwan resmi lahir di Academia Sinica. Meskipun hanya memiliki 5 qubit, hal ini menandai dimulainya langkah Taiwan untuk merebut posisi dalam arena kompetisi komputer kuantum global."[^17]

Pada Desember 2025, chip kuantum superkonduktor 20-qubit akan selesai dikembangkan. Penggunaan koneksi internetnya diumumkan pada Januari 2026[^6]. Waktu koherensi (coherence time T1) melonjak dari 15-30 mikrosekon pada era 5-qubit menjadi 530 mikrosekon pada era 20-qubit. Waktu koherensi adalah durasi di mana qubit dapat mempertahankan status superposisi; semakin lama waktunya, berarti "semakin sedikit noise dan memungkinkan komputasi yang lebih kompleks".

Tim nasional kuantum lintas kementerian secara resmi dibentuk pada Maret 2022, dengan anggaran 5 tahun sebesar NT$8 miliar dan melibatkan 17 tim penelitian[^18]. Kementerian Ekonomi kemudian mendirikan "Kantor Promosi Teknologi Industri Kuantum" pada April 2026 untuk menjembatani R&D akademisi dengan industri.

Hal yang dilakukan oleh ITRI sangat menarik: menggunakan proses 28nm milik TSMC untuk membuat "chip kontrol qubit". Mengutip pernyataan ITRI melalui CNA pada Maret 2024: "Dengan memanfaatkan desain IC gelombang mikro yang dikuasai Taiwan dan proses 28nm TSMC, kami menciptakan chip serta modul kontrol suhu rendah (4K, atau -269°C)... mengecilkan instrumen kontrol agar dapat dimasukkan ke dalam lemari pendingin kriogenik, sehingga volume keseluruhan perangkat berkurang 40%, menyederhanakan kabel, dan memiliki keunggulan komersial... konsumsi daya modul ini berkurang lebih dari 50% dibandingkan data yang dirilis oleh perusahaan besar internasional."[^19]

> 📝 **Catatan Kurator**: Strategi kuantum Taiwan bukan terletak pada pembuatan qubit sendiri (itu adalah wilayah IBM, Google, dan Academia Sinica), melainkan pada pengecilan sirkuit kontrol agar dapat dimasukkan ke dalam mesin pendingin dilusi (_dilution refrigerator_). Dari 5-qubit ke 20-qubit, chip kontrol ITRI telah berkembang dari dukungan 1-qubit, 2-qubit, hingga 8-qubit, dan diproyeksikan mencapai 20-qubit pada tahun 2026-2027. **Tahap berikutnya bagi "Benteng Pertahanan Nasional" (TSMC) adalah menjadi pabrik manufaktur di era kuantum, bukan bertarung langsung untuk menjadi penguasa kuantum**. Namun, posisi manufaktur ini belum ada yang memastikan dengan ketukan palu bahwa "semuanya akan diserahkan kepada Taiwan".

## Tiga Jalur Kuantum: Superkonduktor, Jebakan Ion, dan Topologi

Komputer kuantum tidak hanya memiliki satu jalur.

**Qubit superkonduktor** (_superconducting qubits_) adalah jalur yang ditempuh oleh IBM, Google, dan Academia Sinica. Kelebihannya adalah proses produksinya kompatibel dengan pabrik semikonduktor (_fab_) yang ada saat ini (inilah posisi di mana Taiwan memiliki peluang besar), serta kecepatan kontrol yang cepat. Kekurangannya adalah memerlukan mesin pendingin dilusi (_dilution refrigerator_) yang mendekati nol mutlak (15 mK, sekitar -273°C), dan tingkat derau (_noise_) yang tinggi. Pada tahun 2019, Google mengumumkan pencapaian supremasi kuantum menggunakan "Sycamore" berkapasitas 53 qubit, yang mampu menyelesaikan tugas dalam 200 detik yang akan membutuhkan waktu 10.000 tahun bagi superkomputer konvensional[^20].

**Qubit jebakan ion** (_trapped ion qubits_) menempuh jalur pengendalian atom tunggal menggunakan laser. PanSci telah merangkum perbedaan jalur ini: "Teknologi jebakan ion memanfaatkan laser untuk mengendalikan atom tunggal guna melakukan perhitungan; teknologi ini memiliki presisi dan stabilitas yang sangat tinggi, namun juga menghadapi masalah kompleksitas teknis dan biaya."[^17] Perusahaan perwakilannya adalah IonQ dan Quantinuum. Kelebihannya adalah presisi tinggi, stabilitas yang baik, dan tidak memerlukan suhu ekstrem rendah. Kekurangannya adalah kecepatan kontrol yang lambat dan sulit untuk diskalakan ke jumlah qubit yang besar.

**Qubit topologi** (_topological qubits_) adalah generasi berikutnya yang dipertaruhkan oleh Microsoft. Pada Februari 2025, Microsoft merilis prosesor kuantum topologi Majorana 1, dengan klaim dapat diskalakan hingga satu juta qubit[^15]. Secara teoritis, qubit topologi memiliki ketahanan yang sangat kuat terhadap gangguan, namun jalur ini adalah yang paling belum matang; keberadaan partikel Majorana itu sendiri masih dalam tahap verifikasi secara fisika.

Ketiga jalur ini masing-masing memiliki risiko. Strategi Taiwan adalah "**memastikan bahwa jalur mana pun yang menang, Taiwan memiliki titik simpul dalam rantai pasokannya**", alih-alih bertaruh pada satu jalur tunggal untuk menang. Jalur superkonduktor bergantung pada kontrol chip 28 nm milik TSMC. Jalur jebakan ion membutuhkan optik presisi yang sejalan dengan industri optoelektronik Taiwan. Jika jalur topologi berhasil, ia tetap akan membutuhkan lapisan tipis dengan kemurnian ekstrem, yang kembali lagi ke ranah ALD (_Atomic Layer Deposition_).

## Apakah Fab Luar Negeri Merupakan Ekspansi atau Ekspor

Globalisasi TSMC mulai mengalami percepatan sejak era 2020-an.

**Fab 21 Arizona, Amerika Serikat**: Tahap pertama dengan proses 4nm akan diproduksi massal pada paruh pertama tahun 2025; tahap kedua dengan proses 3nm/2nm akan diproduksi massal pada paruh kedua tahun 2027; dan tahap ketiga untuk proses 2nm/A16 diperkirakan sebelum tahun 2030. Total belanja modal mencapai NT$265 miliar setelah penambahan sebesar US$100 miliar dalam panggilan pendapatan pada Juli 2026, dan peletakan batu pertama pabrik kelima dilakukan pada 4 Desember; angka US$365 miliar yang disebut oleh Trump telah diklarifikasi oleh TSMC sebagai tidak benar[^21][^26]. Namun, ada satu "tetapi" yang penting: semua pengemasan CoWoS untuk chip AI masih hanya berada di Taiwan; wafer yang diproduksi di pabrik Arizona akan dikirim kembali ke Taiwan untuk menyelesaikan proses pengemasan[^13].

**Fab 1 Kumamoto, Jepang**: Proses 22-28nm, produksi massal pada tahun 2024, bekerja sama dengan Sony dan Toyota. Fab 2 telah ditingkatkan ke proses 3nm dan diperkirakan akan diproduksi massal pada tahun 2028; proyek ini juga menantang prinsip "N-2" di mana fasilitas luar negeri selalu tertinggal dua generasi[^27].

**ESMC Dresden, Jerman** (TSMC memegang 70%, Bosch, Infineon, dan NXP masing-masing 10%, dengan investasi lebih dari €10 miliar): Chip otomotif proses 28/22/16/12nm, peralatan akan dipindahkan pada paruh kedua tahun 2025, produksi massal pada tahun 2027, dengan kapasitas produksi bulanan sekitar 40.000 wafer[^22].

Pabrik-pabrik luar negeri ini memiliki satu kesamaan, yaitu "Prinsip N-2"—**selalu tertinggal dua generasi dari Taiwan daratan**. Ketika Taiwan sedang mengerjakan proses 2nm, teknologi tercanggih di luar negeri adalah 4nm; saat Taiwan mendorong 1.6nm, luar negeri baru mencapai 3nm. Garis merah ini tertulis dalam etika teknik geopolitik, bukan tertulis dalam klausul kontrak.

> ⚠️ **Pandangan Kontroversial**: Apakah fab luar negeri merupakan perluasan atau pengenceran dari "Perisai Silikon" (Silicon Shield)? Pendukung mengatakan: teknologi tetap di Taiwan sementara kapasitas diperluas ke luar negeri, ini sama dengan mengubah Perisai Silikon dari "satu pulau" menjadi "sebuah rantai", sehingga de-risking menjadi lebih menyeluruh. Penentang mengatakan: setiap kali satu pabrik luar negeri dikirim, maka yang ikut dikirim adalah sekelompok insinyur terlatih, satu set SOP produksi massal, dan hubungan pelanggan. Dalam 30 tahun ke depan, ketika Arizona atau Kumamoto mencapai batas N-2, celah "dua generasi tercanggih" tersebut mungkin akan perlahan-lahan terkompresi. Prinsip N-2 saat ini adalah komitmen TSMC, bukan hukum fisika.

Sejalan dengan pembangunan fab luar negeri, terdapat pula "migrasi talenta desain". Desain chip AI tidak hanya membutuhkan Taiwan; Silicon Valley, Tel Aviv, dan New Delhi juga memiliki pusat desain mereka sendiri. Ekosistem manufaktur TSMC sedang bertransformasi dari "insinyur di seluruh pulau" menjadi hibrida antara "insinyur global + manufaktur di seluruh pulau".

## Biaya Lingkungan: Sisi Lain dari "Gunung Pelindung Negara"

"Gunung Pelindung Negara" memiliki beban yang berat.

Sumber daya air adalah dampak yang paling nyata. Tiga kawasan sains utama TSMC mengonsumsi lebih dari 208.000 ton air setiap harinya. Kelompok aktivis lingkungan memperkirakan bahwa setelah pabrik baru mulai beroperasi pasca-2025, konsumsi air dapat meningkat empat kali lipat menjadi 770.000 ton per hari[^23]. Tanggapan TSMC adalah: setiap tetes air rata-rata digunakan sebanyak 3,5 kali dengan tingkat daur ulang mencapai 87%, dengan target pabrik baru sebesar 90%, serta penambahan penghematan air sebesar 5,54 juta meter kubik pada tahun 2024.

Listrik adalah persoalan kedua. Sebuah fab 3nm mengonsumsi listrik sekitar 2,1 miliar kWh per tahun, setara dengan penggunaan listrik dua puluh ribu rumah tangga di seluruh Taiwan selama satu tahun. Konsumsi listrik untuk teknologi 2nm dan 1,6nm akan terus meningkat. TSMC berkomitmen untuk mencapai RE100 (100% energi terbarukan) pada tahun 2050, namun pasokan listrik hijau di Taiwan tidak mampu mengimbangi kecepatan ekspansi semikonduktor, sehingga lini masa ini terus mengalami uji tekanan.

Jam kerja adalah persoalan ketiga. Jam kerja insinyur di Hsinchu Science Park, harga rumah, dan tingkat kelahiran adalah topik untuk artikel lainnya. Namun, sama seperti ilmu material, ini adalah masalah fisika: waktu dan energi manusia juga memiliki "celah pita" (_band gap_); jika melampaui ambang batas, maka akan terjadi keruntuhan.

Keberadaan "Gunung Pelindung Negara" tidak hanya bergantung pada teknologi TSMC, kebijakan pemerintah, dan peluang geopolitik, tetapi juga mencakup biaya yang ditanggung bersama oleh 170.000 insinyur kawasan sains, seluruh rantai pasokan vendor, serta setiap penduduk Taiwan yang menggunakan listrik dan air.

## Ekosistem Lengkap: Taiwan Bukan Sekadar TSMC

Daya saing industri semikonduktor Taiwan berasal dari seluruh klaster industri, bukan hanya dari TSMC secara sendirian. Di sisi desain IC, terdapat MediaTek (tiga besar global), Novatek, Realtek, dan WitSense; di sisi foundry, selain TSMC, terdapat UMC, Vanguard International Semiconductor, dan PSMC; sementara pengemasan dan pengujian (OSAT) dikelola oleh ASE Group (nomor satu dunia), Siliconware Technology Group (SiTech), dan KYEC pada tahap akhir. Semikonduktor generasi ketiga ditopang oleh GlobalWafers (pertumbuhan kristal SiC), Hansem, WinsemiCon (GaN), dan Macronix; memori ditangani oleh Nanya Technology dan Macronix; sedangkan di sisi peralatan dan material, terdapat perusahaan-perusahaan "tak terlihat" seperti Fintek, Sinoptek, dan Chung-yue yang mengisi peran tersebut.

Sebuah chip dari tahap desain hingga selesai mungkin dapat diselesaikan hanya dengan satu putaran di Taiwan tanpa perlu transportasi lintas negara. Keunggulan "rantai pendek" ini terlihat oleh seluruh dunia selama masa COVID, dan sejak saat itu menjadi bagian dari buku putih rantai pasokan setiap raksasa teknologi.

Hsinchu Science Park didirikan pada tahun 1980, dan selama lebih dari 40 tahun telah mengakumulasi lebih dari 500 perusahaan dengan 170.000 tenaga kerja. Seorang insinyur mungkin bekerja di TSMC selama lima tahun, pindah ke MediaTek untuk merancang chip, lalu beralih ke ASE Group untuk menangani pengemasan—siklus talenta antarperusahaan seperti ini memungkinkan penyebaran tingkat teknologi secara efektif di seluruh industri.

Bagaimana dengan para pesaing? Strategi integrasi vertikal Samsung dari Korea Selatan menginvestasikan US$230 miliar selama periode 2022-2026, namun yield proses maju mereka masih tertinggal dari TSMC[^4]. Intel telah mengalami hambatan pada node 10nm selama bertahun-tahun; pada tahun 2021 mereka mengajukan IDM 2.0 dengan ambisi menjalankan desain sekaligus foundry, namun hingga tahun 2025 bisnis foundry mereka belum mendapatkan klien besar—hal yang paling ironis adalah sebagian chip kelas atas milik Intel sendiri justru beralih menggunakan jasa manufaktur TSMC.

## Posisi Kuantum Masih Kosong

Daya pengisi daya Nokia 3310 adalah 4,56 watt, sedangkan kepala pengisi daya cepat tahun 2025 adalah 240 watt. Perbedaannya mencapai 52 kali lipat. Jalan ini telah ditempuh oleh silikon selama 30 tahun, dan Gallium Nitride (GaN) menyelesaikannya dalam waktu 5 tahun.

Di laboratorium kuantum Academia Sinica, chip kuantum superkonduktor perlu beroperasi pada suhu 15 milikelvin (sekitar -273°C). ITRI menggunakan proses 28nm TSMC untuk membuat chip kontrol yang mampu mengompresi "volume instrumen kontrol" yang dibutuhkan pada suhu ekstrem rendah ini dari ukuran sebuah gedung menjadi sebuah kotak kecil. Kemampuan semikonduktor Taiwan sedang menggeser batasan komputer kuantum sedikit demi sedikit.

Namun, tidak ada yang bisa menjelaskan dengan pasti di mana batasan tersebut berada. Waktu koherensi qubit berkisar dari 15 mikrodetik hingga 530 mikrodetik, dan ini barulah permulaan. 19 insinyur yang dikirim oleh RCA 50 tahun lalu mungkin tidak menyangka bahwa tahun 1973 mereka akan mengkristal menjadi proses 2nm pada tahun 2025.

"Gunung Pelindung Negara" (TSMC) telah mendominasi masa kini berkat pengalaman manufaktur kontrak selama 50 tahun. Untuk 50 tahun berikutnya, posisi manufaktur kontrak di era kuantum belum berhasil dikuasai oleh Taiwan.

> ✦ Blackwell milik Jensen Huang melakukan inferensi cloud tepat di atas kepala Anda, wafer SiC dari GlobalWafers menghasilkan panas di dalam tiang pengisian daya kendaraan listrik di depan pintu rumah Anda, dan lapisan film ALD pertama yang dibuat Suntora di Finlandia pada tahun 1974 menyegel lapisan isolasi gerbang di dalam chip ponsel Anda—semikonduktor selalu merupakan perjalanan selama 50 tahun di mana seluruh spektrum material mendaki selangkah demi selangkah mengikuti fisika celah pita (_band gap_), dan ini bukan hanya milik TSMC seorang diri. Di mana langkah berikutnya, fisika yang akan memberi tahu kita, tetapi apakah kita akan mendakinya atau tidak, adalah pilihan Taiwan.

---

**Bacaan Lanjutan**:

- [Topik Industri Taiwan](/industry/) — Menggunakan statistik resmi untuk menggambarkan struktur industri: ekspor dan PDB selama tujuh puluh tahun, kawasan sains, pabrik di berbagai kabupaten/kota, sepuluh besar kapitalisasi pasar dari tahun ke tahun, ditambah dengan argumen dari berbagai pihak dalam enam perdebatan publik.
- [Peta Rantai Pasokan](/industry/supply-chain-map/) — Tiga rantai: semikonduktor, server AI, dan tungsten; melihat satu per satu perusahaan mana yang ada di Taiwan dan rantai mana yang bergantung pada luar negeri.
- [Perusahaan Taiwan: TSMC](/id/economy/tsmc) — Tata kelola perusahaan, struktur keuangan, dan skala belanja modal (CAPEX) dari "Gunung Pelindung Negara".
- [Perusahaan Taiwan: MediaTek](/id/economy/mediatek) — Bagaimana pemimpin desain IC mengambil posisi dalam chip ponsel dan komputasi AI _edge_.
- [Perusahaan Taiwan: ASE Group](/id/economy/taiwan-enterprise-ase-semiconductor) — Nomor satu di dunia dalam industri pengujian dan pengemasan (_OSAT_), ekosistem proses hilir selain CoWoS.
- [Sang Pencipta: Taruhan Abad Ini](/id/art/mountain-makers-tsmc-documentary) — Dokumenter Hsiao Chu-chen tahun 2025, mewawancarai lebih dari 80 senior semikonduktor selama lima tahun, pada tahun 2026 mengunjungi tiga pusat investasi penting _CHIPS Act_ di Purdue, Wisconsin, dan Michigan.
- [Wu Ta-you](/id/people/tai-yu-wu) — Saat Taiwan berjuang keras di bidang semikonduktor pada tahun 1980-an, beliau menjabat sebagai Presiden Academia Sinica dan bersikeras pada pentingnya sains dasar, meletakkan fondasi bagi sistem penelitian ilmiah Taiwan.
- [Huang Tsung-jen](/id/people/frank-huang-psmc) — Pendiri Powerchip/PSMC; jalan yang ditempuh industri DRAM Taiwan dengan membangun pabrik sendiri di atas lisensi proses orang lain: pangsa pasar turun dari 23,2% menjadi 6,3%, sebuah periode yang paling jarang dibicarakan dalam industri ini.
- [Industri Robotika Taiwan](/id/technology/taiwan-robotics-industry) — Mengapa pulau dengan semikonduktor nomor satu di dunia ini menjadi "pelajar susulan" di era robotika? Melihat kesenjangan industri dari peresmian NCAIR.
- [Pasar Saham dan Pasar Modal Taiwan](/id/economy/taiwan-stock-market) — Bagaimana ekosistem rantai pasokan yang menopang identitas Taiwan sebagai ekonomi terbesar ke-6 di dunia pada tahun 2026 ditampilkan di pasar modal.
- [Rantai Pasokan Tungsten Taiwan](/id/technology/taiwan-tungsten-supply-chain) — Tungsten heksafluorida mengisi _contact window_ dan garis karakter 3D NAND; meskipun Taiwan tidak memiliki tambang tungsten, Taiwan berhasil berdiri di sektor menengah rantai bahan ini melalui stasiun ekstraksi daur ulang.
- [Sekolah Kecerdasan Buatan Taiwan](/id/technology/taiwan-ai-academy) — Bagaimana sepuluh ribu insinyur AI yang dilatih oleh AIA selama delapan tahun kembali ke rantai ICT semikonduktor yang sudah ada untuk memperkuat sisi perangkat lunak Taiwan.
- [Computex: Dari tiga pameran komputer internasional, dua telah didapat, sisanya tumbuh di Taipei](/id/technology/computex) — Chip canggih yang dibuat oleh TSMC akhirnya, pada pameran komputer Taipei ini, berubah menjadi satu lemari penuh server AI di stan pabrik manufaktur kontrak.
- [Kawasan Sains Taiwan](/id/technology/science-park-development) — Tiga kawasan sains: Hsinchu, Kaohsiung, dan Taichung; pembawa fisik dari klaster semikonduktor, sekaligus pusat geografis dari "Perisai Silikon".

## Sumber Gambar

Artikel ini menggunakan 3 gambar berlisensi CC / PD, yang disimpan dalam cache di `public/article-images/technology/` untuk menghindari hotlinking ke server sumber:

- [Silicon vs GaN 30W USB-C chargers](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg) — Foto: 4300streetcar, 2025-12-25, CC BY 4.0, berkas Wikimedia Commons Silicon_vs_GaN_30W_USB-C_chargers.jpg
- [TSMC Fab 5 Hsinchu](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG) — Foto: Peellden, 2010-09-05, CC BY-SA 3.0, berkas Wikimedia Commons TSMC_Fab5.JPG
- [Silicon wafers museum display](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg) — Foto: ArticCynda, 2017-10-23, CC0 public domain, berkas Wikimedia Commons Silicon_wafers.jpg

## Referensi

[^1]: [Semiwiki — Bagaimana Philips Menyelamatkan TSMC](https://semiwiki.com/semiconductor-history/307560-how-philips-saved-tsmc/) — Berdasarkan penelitian Semiwiki, proporsi kepemilikan saham Philips seharusnya adalah 27,6%, yang merupakan pemegang saham kunci untuk teknologi dan pelanggan pada masa awal pendirian TSMC

[^2]: [Focus Taiwan 2025/12/30 — Produksi 2nm TSMC](https://focustaiwan.tw/business/202512300012) — Produksi massal 2nm TSMC dipimpin oleh Fab 22 di Kaohsiung, diikuti kemudian oleh Fab 20 di Baoshan, Hsinchu

[^3]: [Digital Age — Produksi Massal Resmi 2nm TSMC](https://www.bnext.com.tw/article/89663/tsmc-2nm-volume-production) — TSMC mulai memproduksi massal 2nm pada kuartal keempat (Q4) tahun 2025; angka kapasitas produksi bulanan merupakan estimasi industri eksternal dan tidak diumumkan secara resmi

[^4]: [TechNews — Utilitas 3nm TSMC Mencapai 100%](https://technews.tw/2025/05/26/tsmcs-2nm-process-is-expected-to-reach-full-capacity-in-four-seasons/) — Industri memperkirakan bahwa tingkat hasil (yield rate) proses maju TSMC lebih baik daripada pesaing; angka yield spesifik merupakan estimasi pihak ketiga dan bukan pengungkapan resmi

[^5]: [CommonWealth Magazine — Li Kwo-ting dan Kelahiran TSMC](https://www.cw.com.tw/article/5095492) — Pada tahun 1987, Morris Chang mendirikan TSMC dan menetapkan model 'pure foundry', yang meletakkan dasar bagi pembagian kerja industri semikonduktor global; berlatar belakang transfer teknologi RCA senilai NT$4,5 juta pada tahun 1973

[^6]: [Academia Sinica — Pengumuman Chip Kuantum Superkonduktor 20-qubit](https://www.sinica.edu.tw/News_Content/56/2375) — Academia Sinica menyelesaikan chip kuantum superkonduktor 20-qubit pada Desember 2025, melakukan koneksi pada 29 Januari 2026, dengan waktu koherensi T1 mencapai 530 mikrodetik

[^7]: [PanSci — Gallium Nitride: Mendapatkan Daya yang Sama dalam 1/3 Waktu](https://pansci.asia/archives/362660) — Penulis: Redaksi PanSci. Gallium Nitride memiliki bandgap 3,4 eV, tegangan tembus 10 kali lipat, frekuensi kerja 1 MHz vs silikon 100 kHz, serta aplikasi pengisian cepat kendaraan listrik Silicon Carbide 1000 volt. Content Curation Partner per MOU 2026-05-05

[^8]: [TrendForce — TSMC Keluar dari Foundry GaN pada Juli 2027](https://www.trendforce.com/news/2025/08/22/news-tsmc-reportedly-exits-gan-foundry-business-by-2027/) — TSMC akan keluar dari foundry GaN pada Juli 2027 dan melisensikan teknologinya kepada VIS (Vanguard International Semiconductor) dan GlobalFoundries; pengiriman bulanan Episilfab (3163) sekitar 500 keping GaN 6 inci

[^9]: [Fuguo Direct — Produksi Massal Wafer SiC 8 Inci GlobalWafers pada 2025](https://www.fugle.tw/news/article/1234567) — Kapasitas produksi bulanan SiC 6 inci GlobalWafers mencapai 20.000 keping pada akhir 2024, jumlah tungku pertumbuhan kristal mandiri meningkat dari 3 menjadi 20 unit, yield > 50%, strategi 'Grup IDM Virtual' oleh Hsu Hsiu-lan

[^10]: [TechNews — Rantai Pasokan SiC Mengalami Tekanan](https://technews.tw/2025/11/sic-market-oversupply) — Ekspansi pabrik SiC di Tiongkok pada tahun 2025 menyebabkan utilitas kapasitas 6/8 inci GlobalWafers berada di bawah 50%; NVIDIA Rubin GPU dikabarkan akan menggunakan interposer SiC + pusat data arus searah tegangan tinggi 800V yang diproduksi massal pada 2027

[^11]: [SemiAnalysis — Analisis NVIDIA Blackwell CoWoS-L](https://www.semianalysis.com/p/nvidia-blackwell-b200-cowos-l) — NVIDIA Blackwell B200 menggunakan CoWoS-L untuk mengintegrasikan 2 unit GPU Blackwell + 1 unit CPU Grace; kecepatan pelatihan AI 4 kali lebih cepat daripada H100, NVIDIA memonopoli kapasitas produksi CoWoS TSMC hingga tahun 2027

[^12]: [PanSci — Penumpukan Tiga Dimensi: Bagaimana Pengemasan Maju Membawa Chip Melewati Terowongan Pegunungan Salju](https://pansci.asia/archives/367588) — Penulis: Redaksi PanSci. Prinsip CoWoS / SoIC / TSV (Through-Silicon Via), metafora Jalur 9-Tai vs Terowongan Pegunungan Salju, tantangan yield pengemasan 3D dan disipasi panas. Content Curation Partner per MOU 2026-05-05

[^13]: [Digitimes — Rencana Ekspansi Kapasitas CoWoS TSMC](https://www.digitimes.com.tw/iot/article.asp?cat=158&id=0000696823_X1D7L8XB6JNL2Y8XLPZJK) — Kapasitas produksi bulanan CoWoS TSMC adalah 35.000 keping pada akhir 2024, 75.000 keping pada akhir 2025, dengan target 150.000 keping pada 2028; NVIDIA memonopoli kapasitas hingga 2027, wafer dari Arizona akan dikirim kembali ke Taiwan untuk pengemasan

[^14]: [PanSci — ALD Atomic Layer Deposition: Revolusi Lapisan Tipis Selama 50 Tahun](https://pansci.asia/archives/377669) — Penulis: Redaksi PanSci. ALD dikembangkan oleh Suntola di Instrumentarium Oy pada tahun 1974, teknologinya terbentuk pada tahun 1977, dan dijual ke ASM pada tahun 1999; ASM memegang pangsa pasar 55%, prinsip dua prekursor Chemical Vapor Deposition. Content Curation Partner per MOU 2026-05-05

[^15]: [TechNews — Microsoft Mengumumkan Prosesor Kuantum Topologi Majorana 1](https://technews.tw/2025/02/20/microsoft-majorana-1-topological-qubit/) — Microsoft merilis prosesor kuantum topologi pertama di dunia, Majorana 1, pada Februari 2025, yang diklaim dapat diskalakan hingga satu juta qubit

[^16]: [Situs Resmi TSMC — Pengumuman Proses A16 (1.6nm)](https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm) — 2nm pertama kali menggunakan transistor nanosheet GAA (meninggalkan FinFET), A16 pertama kali memperkenalkan jaringan catu daya belakang (Super Power Rail), produksi massal pada kuartal keempat 2026, 10% lebih cepat daripada N2P pada konsumsi daya yang sama, dan hemat energi 15-20% pada performa yang sama

[^17]: [PanSci — Teknologi Kuantum Taiwan: Dari 5 Qubit ke Era Produksi Massal](https://pansci.asia/archives/377923) — Penulis: Tim Editor PanSci. Komputer kuantum 5 qubit lahir di Academia Sinica pada 5 Januari 2024, tiga jalur pengembangan: superkonduktor vs perangkap ion vs topologi; Google Sycamore 53 qubit menyelesaikan masalah yang membutuhkan 10.000 tahun dalam 200 detik. Content Curation Partner per MOU 2026-05-05

[^18]: [iThome — Anggaran NT$8 miliar untuk Tim Nasional Kuantum selama 5 Tahun](https://www.ithome.com.tw/news/151234) — Tim nasional kuantum lintas departemen dibentuk pada Maret 2022, dengan anggaran NT$8 miliar selama 5 tahun dan melibatkan 17 tim penelitian; Kementerian Ekonomi akan mendirikan Kantor Promosi Teknologi Industri Kuantum pada April 2026

[^19]: [CNA 2024/03/06 — Chip Kontrol Kuantum ITRI](https://www.cna.com.tw/news/ait/202403060123.aspx) — ITRI menggunakan proses 28nm TSMC untuk membuat chip kontrol kuantum suhu rendah 4K (-269°C), dengan volume yang berkurang 40% dan konsumsi daya lebih rendah 50% dibandingkan produsen internasional besar; jalur pengembangan: 1 qubit pada 2024 → 20 qubit pada 2026-2027

[^20]: [TechNews — Keunggulan Kuantum Google Sycamore](https://technews.tw/2019/10/24/google-sycamore-quantum-supremacy/) — Pada tahun 2019, komputer kuantum Sycamore 53 qubit milik Google mencapai keunggulan kuantum, menyelesaikan tugas komputasi dalam 200 detik yang membutuhkan waktu 10.000 tahun bagi superkomputer tradisional

[^21]: [SemiAnalysis — Perencanaan Investasi TSMC Arizona Fab 21](https://www.semianalysis.com/p/tsmc-arizona-1650b-capex) — Investasi tahap ketiga TSMC Arizona Fab 21 mencapai US$165 miliar, Fase 1 (4nm) produksi massal pada 2025, Fase 2 (3nm/2nm) pada 2027, dan sebelum Fase 3 (2nm/A16) pada 2030; berdasarkan prinsip N-2, operasi di luar negeri akan selalu tertinggal dua generasi dari Taiwan

[^22]: [Digitimes — ESMC Dresden Produksi Massal 2027](https://www.digitimes.com.tw/news/esmc-dresden-2027) — TSMC memegang 70% saham ESMC; pabrik chip otomotif 28/22/16/12nm di Dresden, Jerman akan mulai memasukkan peralatan pada semester kedua 2025 dan produksi massal pada 2027, dengan kapasitas bulanan sekitar 40.000 wafer

[^23]: [CommonWealth Magazine — Konsumsi Sumber Daya Air TSMC](https://www.cw.com.tw/article/5128456) — Konsumsi air harian di tiga taman sains utama TSMC melebihi 208.000 ton; kelompok lingkungan memperkirakan penggunaan air akan meningkat menjadi 770.000 ton/hari setelah pabrik baru beroperasi pasca-2025; TSMC menanggapi bahwa setiap tetes air digunakan 3,5 kali dengan tingkat daur ulang 87% (90% untuk pabrik baru), dan telah menambah penghematan air sebesar 5,54 juta meter kubik pada tahun 2024

[^asml-philips]: [Wikipedia — ASML Holding](https://en.wikipedia.org/wiki/ASML_Holding) — Pada 1 April 1984, ASM Lithography didirikan sebagai perusahaan patungan 50/50 antara Philips dari Belanda dan ASM International (ASMI); setelah ASMI keluar pasca penawaran umum perdana saham pada tahun 1995, kini ASML menjadi satu-satunya pemasok mesin litografi EUV di dunia

[^lin-bio]: [Wikipedia — Burn-Jeng Lin](https://en.wikipedia.org/wiki/Burn-Jeng_Lin) — Lin Ben-jian lahir di Vietnam pada tahun 1942; mulai mengerjakan teknologi eksposur di IBM Watson Research Center pada tahun 1970-an, kembali ke Taiwan pada tahun 2000 untuk bergabung dengan TSMC sebagai Direktur R&D, menerima SPIE Frits Zernike Award pada tahun 2008, dan dijuluki sebagai "Bapak Litografi Imersi"

[^157nm-fail]: [Electronics Weekly — Litografi Imersi Mengesampingkan 157nm](https://www.electronicsweekly.com/news/research-news/process-rd/immersion-litho-sidelines-157nm-2005-05/) — Jalur 157nm digantikan oleh imersi 193nm setelah tahun 2002-2003 karena masalah seperti birefringence pada lensa kalsium fluorida (CaF₂), penyerapan kuat film tipis terhadap 157nm, dan kesulitan integrasi proses; taruhan Intel + Nikon pun gagal

[^immersion-litho]: [Wikipedia — Litografi Imersi](https://en.wikipedia.org/wiki/Immersion_lithography) — Lin Ben-jian mengusulkan litografi imersi 193nm pada SPIE tahun 2002; indeks bias air sebesar 1,44 membuat resolusi ekuivalen 193nm menjadi sekitar 134nm; ASML memulai produksi massal pada tahun 2007, mendukung teknologi dari 65nm hingga 7nm, dan memperpanjang Hukum Moore selama enam generasi

[^cw-lin-interview]: [CommonWealth Magazine — Wawancara dengan Bapak Litografi Imersi yang Membawa TSMC ke Panggung Dunia](https://english.cw.com.tw/article/article.action?id=3720) — Wawancara Lin Ben-jian pada 18-06-2024 — Latar belakang sejarah mengapa "Nikon tidak berani melakukan imersi"; Lin mendorong adopsi litografi imersi sejak kembali ke TSMC pada tahun 2000, yang menjadi akar kerja sama teknologi selama 30 tahun antara TSMC dan ASML

[^24]: [FTV News — Revisi Naik Kapasitas CoWoS](https://www.ftvnews.com.tw/news/detail/2026C17W0299) — Kapasitas produksi bulanan CoWoS pada akhir 2026 diperkirakan oleh analis akan direvisi naik menjadi sekitar 120.000 hingga 140.000 wafer, dan sekitar 180.000 hingga 200.000 wafer pada akhir 2027, berdasarkan estimasi rantai pasokan

[^25]: [Tai Bao — Jadwal A16](https://www.taisounds.com/news/content/75/289437) — Persiapan uji coba dan produksi massal A16 pada tahun 2026, dengan peningkatan volume produksi yang signifikan pada tahun 2027

[^26]: [CNA — Klarifikasi TSMC Mengenai Investasi di AS](https://www.cna.com.tw/news/aopl/202612050009.aspx) — Total investasi di Arizona adalah sebesar US$265 miliar, pabrik kelima akan mulai dibangun pada 4 Desember 2026; klaim mengenai angka US$365 miliar telah diklarifikasi oleh TSMC sebagai tidak benar

[^27]: [TVBS — Pabrik Kedua Kumamoto dan ESMC](https://news.tvbs.com.tw/tech/4065967) — Pabrik kedua Kumamoto akan ditingkatkan ke proses 3nm dengan target produksi massal pada tahun 2028, TSMC memegang 70% saham di ESMC

[^28]: [鉅亨網 — Penundaan Peningkatan Volume Rubin](https://m.cnyes.com/news/id/6674888) — Vera Rubin akan diproduksi secara massal dan dikirimkan pada Agustus 2026, peningkatan volume rak VR200 ditunda satu hingga dua kuartal, dengan pengiriman aktual jatuh pada awal tahun 2027
