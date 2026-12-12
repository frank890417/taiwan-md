---
title: 'Laboratorium Kecerdasan Buatan Taiwan (Taiwan AI Labs)'
description: "Didirikan pada Maret 2017 oleh Du Yijin, 'Bapak PTT', sebagai lembaga penelitian AI nirlaba. Bersama mitra strategis Yating Intelligence, mengembangkan model bahasa tingkat perusahaan FedGPT, dilatih dengan korpus bahasa Mandarin tradisional lebih dari 60 miliar token. Berfokus pada kecerdasan medis dan pencegahan perang kognitif. Aplikasi jarak sosial COVID (Bluetooth terdesentralisasi)."
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Kecerdasan Buatan',
    'Kecerdasan Medis',
    'Du Yijin',
    'Inovasi Teknologi',
    'Pencegahan Perang Informasi',
    'FedGPT',
    'PTT',
  ]
subcategory: '人工智慧'
author: 'idlccp02'
featured: true
lastVerified: 2026-05-07
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/台灣人工智慧實驗室.md'
sourceCommitSha: 'e3d1865a43'
sourceContentHash: 'sha256:040f2785a0ba186c'
sourceBodyHash: 'sha256:e277ffd533540e06'
translatedAt: '2026-12-12T12:15:08.349240+00:00'
---

# Taiwan AI Labs

> **Ringkasan 30 detik:** Taiwan AI Labs didirikan oleh "Bapak PTT" Tu I-Chin pada Maret 2017, sebagai lembaga penelitian AI non-profit pertama di Asia. [^1] Latar belakang Tu I-Chin: pada 1995 saat mahasiswa tahun kedua, ia mendirikan PTT menggunakan komputer 486 di asrama; 2006 bergabung dengan Microsoft; 2012 masuk divisi AI Microsoft (deskripsi jabatan Asia-Pasifik lihat P0⚠️). [^2] Model bahasa: bersama mitra strategis Yating Intelligence mengembangkan FedGPT kelas enterprise, dilatih dengan lebih dari 60 miliar token korpus bahasa Tionghoa tradisional. [^3] Bidang inti: kesehatan cerdas, pencegahan perang kognitif, aplikasi jarak sosial COVID-19 (Bluetooth terdesentralisasi). [^4]

---

## Latar Belakang Pendirian dan Konsep Inti

Taiwan AI Labs didirikan oleh Tu I-Chin pada Maret 2017. [^1] Pada saat itu, perkembangan AI global banyak didominasi oleh raksasa teknologi multinasional besar. Tu I-Chin melihat keunggulan unik Taiwan dalam hal perangkat keras semikonduktor, talenta perangkat lunak, dan basis data asuransi kesehatan nasional, sehingga memutuskan untuk kembali ke Taiwan untuk mendirikan laboratorium ini.

Jabatan Tu I-Chin: Dalam siaran pers TSMC dan sebagian media, ia disebut sebagai "Mantan Direktur Riset Wilayah Asia Pasifik Microsoft AI", namun Wikipedia mencatatnya sebagai "Departemen AI Microsoft". Deskripsi jabatan yang tepat (P0⚠️) memiliki perbedaan, disarankan untuk merujuk pada LinkedIn resmi atau pengumuman situs web Taiwan AI Labs. [^2]

Konsep inti: "Teknologi untuk Kebaikan (Tech for Good)" dan "Semangat Open Source" — tidak menjadikan keuntungan komersial sebagai satu-satunya tujuan, tetapi berfokus pada titik nyeri sosial, dan berbagi hasil penelitian dengan sektor industri, pemerintah, dan akademis melalui metode open source atau kolaborasi.

---

## Tiga Bidang Penelitian Inti

### Kesehatan Pintar (Smart Healthcare)

Memanfaatkan data Asuransi Kesehatan Nasional Taiwan dan data klinis untuk mengembangkan aplikasi AI medis — seperti pengenalan gambar medis (tumor otak, lesi paru-paru), analisis sekuensing gen AI, dan lain-lain.

Untuk mengatasi masalah privasi data medis, mereka menerapkan "Federated Learning" (Pembelajaran Federasi): Model AI dilatih secara lokal di server masing-masing rumah sakit, hanya parameter model yang dikirim kembali, data pasien asli tidak pernah meninggalkan rumah sakit, sehingga memecah isolasi data antar institusi medis.

### Kota Pintar dan Antarmuka Manusia-Mesin

Termasuk sistem inspeksi drone, analisis lalu lintas pintar, serta AI suara dan musik "Yating" — yang mampu melakukan pengenalan suara bahasa Tionghoa yang tepat dan terlokalisasi (termasuk Mandarin Taiwan dan campuran bahasa Tionghoa-Inggris), serta mampu melakukan komposisi musik.

### Pencegahan Perang Informasi dan Perang Kognitif

Taiwan dianggap sebagai salah satu wilayah yang paling parah diserang oleh informasi palsu di dunia. Proyek "Infodemic" menggunakan AI untuk menganalisis perilaku koheren yang tidak autentik (Coordinated Inauthentic Behavior) di media sosial, dan secara teratur merilis laporan observasi lingkungan informasi.

---

## Model Bahasa Mandarin Tradisional: FedGPT

Taiwan AI Labs bersama mitra strategis Yating Intelligence mengembangkan model bahasa tingkat perusahaan **FedGPT**, situs web resmi mencatat bahwa model ini dilatih menggunakan teknologi LLM buatan Taiwan sendiri dan korpus Mandarin Tradisional lebih dari 60 miliar token, jawaban didasarkan pada basis pengetahuan internal organisasi, dan melalui pembelajaran terpadu (federated learning) menjaga rahasia bisnis dan privasi pelanggan tetap di dalam organisasi.[^3] Tu I-Chin juga pernah memperkenalkan model bahasa open-source buatan Taiwan sendiri, TAIDE dan TAME, di pameran Nasional AI Expo for National Competitiveness perdana di Amerika Serikat, di mana TAIDE adalah proyek Dewan Ilmu Pengetahuan Nasional (NSTC) (lihat 〈[TAIDE](/technology/TAIDE)〉). Model-model ini bersama-sama menjawab masalah proporsi korpus Mandarin Tradisional yang sangat rendah dalam data pelatihan AI global, serta kesulitan struktural untuk menghindari sudut pandang default Mandarin Disederhanakan.

## Praktik Pencegahan Pandemi COVID-19

Selama pandemi yang dimulai pada tahun 2020, Taiwan AI Labs bekerja sama dengan pemerintah untuk meluncurkan "Aplikasi Jarak Sosial Taiwan": Menggunakan teknologi Bluetooth terdesentralisasi, tidak mengumpulkan lokasi GPS pribadi, membantu pelacakan kontak epidemiologis dengan memastikan privasi, menjadi contoh internasional dalam pencegahan pandemi berbasis teknologi [^4]. Produk ini juga merupakan contoh konkret dari jalur penelitian "Federated Learning" dan "Privasi Prioritas" yang beralih dari konsep ke implementasi publik skala besar.

---

## Bacaan Lanjutan

- [Miin: Tu I-Chin Mengajarkan AI untuk Menangkap Akun yang Mengarahkan Arah Opini, Sendiri Digugat Karena Mencuri Berita](/id/technology/miin-music-app) — Produk bendera laboratorium yang ditujukan untuk masyarakat umum, menggunakan AI untuk menangkap akun operasi terkoordinasi, pada akhir 2025 terlibat dalam sengkensi hak cipta karena agregasi berita.
- [Perkembangan dan Strategi Masa Depan Kecerdasan Buatan Taiwan: Dari Nobel Ganda 2024 ke Pasar Malam Ningxia](/id/technology/artificial-intelligence-development-strategy) — Menempatkan Taiwan AI Labs kembali ke papan catur keseluruhan hegemoni perangkat keras + Nobel Ganda 2024, melihat jarak TAIDE dengan penelitian dasar AI global.
- [Mengapa Taiwan Membutuhkan Basis Pengetahuan Sendiri](/id/about/why-taiwan-needs-its-own-knowledge-base) — Sisi lain dari pembangunan kemampuan AI secara mandiri oleh masyarakat: kesenjangan korpus untuk memberi makan model, dan penolakan respons AI terhadap topik Taiwan sebenarnya dapat diukur.
- [Situs Web Resmi Taiwan AI Labs](https://ailabs.tw/)
- [Tu I-Chin — Wikipedia](https://zh.wikipedia.org/zh-tw/杜奕瑾)
- [BNext: Tu I-Chin Kembali ke Taiwan untuk Mendirikan Lab AI](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab)
- [IORG Pusat Riset Lingkungan Informasi Taiwan](https://iorg.tw/)

---

## Referensi

---

_Artikel ini ditulis oleh kontributor komunitas @idlccp02, diperbarui pada 2026-05-07 dengan tambahan hasil pemeriksaan fakta P0 (hedge jabatan Du Yijin di Microsoft)._

[^1]: [Taiwan AI Labs: Tentang Kami](https://ailabs.tw/zh/關於我們/) — Mengonfirmasi Du Yijin mendirikan pada Maret 2017, posisi sebagai institusi penelitian AI nirlaba pertama di Asia.

[^2]: [Wikipedia: Du Yijin](https://zh.wikipedia.org/zh-tw/杜奕瑾) — Mengonfirmasi mendirikan PTT dengan komputer 486 di asrama tahun kedua kuliah 1995; masuk Microsoft 2006; masuk divisi AI Microsoft 2012 (jabatan pasti 'Direktur Penelitian Asia-Pasifik' deskripsi P0⚠️ memiliki perbedaan).

[^3]: [Laboratorium Kecerdasan Buatan Taiwan: Tentang Kami](https://ailabs.tw/zh/%E9%97%9C%E6%96%BC%E6%88%91%E5%80%91/) — Milestone situs web mencatat FedGPT dilatih dengan korpus bahasa Cina tradisional lebih dari 60 miliar token, dikembangkan oleh mitra strategis Yating Intelligence, serta Du Yijin berbagi model bahasa open-source buatan Taiwan sendiri TAIDE, TAME di AI Expo AS.

[^4]: [CDC Taiwan: Penjelasan Aplikasi Jarak Sosial Taiwan](https://www.cdc.gov.tw/) — Mengonfirmasi aplikasi jarak sosial COVID-19 menggunakan teknologi Bluetooth terdesentralisasi, tidak mengumpulkan lokasi GPS.

[^5]: [BNext: Du Yijin Kembali ke Taiwan Mendirikan AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab) — Laporan latar belakang dan motivasi Du Yijin kembali ke Taiwan mendirikan Taiwan AI Labs.
