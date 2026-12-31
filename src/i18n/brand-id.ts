/**
 * brand-id.ts — /id/brand Identity Manual strings (Indonesian). Same keys and
 * order as brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary: majolica tiles = ubin majolika (short: ubin) · Identity Manual =
 * Panduan Identitas · mark = logo · wordmark = logotipe · topic tiles = ubin
 * topik · corner flower = bunga sudut · crackle = retak seribu · glaze = glasir ·
 * raised lines = garis timbul · Row Island = Pulau Baris · terrain rows = baris
 * topografi · gene strip = pita gen · preset = setelan ·
 * Japanese colonial period = periode kolonial Jepang ·
 * work titles: <i>Myriad Tiles</i>, <i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Quotations use straight double quotes, as in brand-en.ts; values that go into
 * alt / aria-label / data motif and glaze names must not contain any double quote.
 */
export const brandId = {
  id: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Panduan Identitas',
    'brand.meta.description':
      'Panduan Identitas Taiwan.md: pulau utama Taiwan ditanamkan di tengah sebuah ubin majolika, dengan seperempat bunga di setiap sudut yang baru mekar utuh ketika ubin-ubin disusun menjadi dinding. Spesifikasi dan unduhan untuk logo, logotipe, warna, jenis huruf, ikon, elemen grafis, dan ubin topik.',
    'brand.manualName': 'Panduan Identitas Taiwan.md',
    'brand.list.sep': ', ',
    'brand.plate': 'Gambar {n}',
    'brand.lockup.aria': 'Gabungan logo dan logotipe Taiwan.md',
    'brand.spec.useIn': 'Gunakan untuk',
    'brand.spec.notIn': 'Bukan untuk',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'Pulau utama Taiwan ditanamkan di tengah sebuah ubin majolika, dengan seperempat bunga di setiap sudutnya; baru ketika ubin disusun satu per satu, bunga itu mekar utuh.',
    'brand.cover.wall.alt':
      'Dinding ubin majolika: {cols} × {rows}, {tiles} keping',
    'brand.cover.plate.caption':
      'Dinding ubin majolika {cols} × {rows}, {tiles} keping, {kinds} motif',
    'brand.cover.nav.aria': 'Bab panduan',
    'brand.ch.origin': 'Asal-usul dan Konsep',
    'brand.ch.mark': 'Logo',
    'brand.ch.wordmark': 'Logotipe',
    'brand.ch.color': 'Warna',
    'brand.ch.type': 'Jenis Huruf',
    'brand.ch.icons': 'Ikon',
    'brand.ch.graphics': 'Elemen Grafis',
    'brand.ch.categories': 'Ubin Topik',
    'brand.ch.layout': 'Tata Letak dan Gaya Bahasa',
    'brand.ch.sources': 'Tingkat Sumber dan Skor Sumber',
    'brand.ch.apps': 'Penerapan',
    'brand.ch.use': 'Pedoman Penggunaan',
    'brand.ch.downloads': 'Unduhan',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Identitas Taiwan.md berasal dari karya seni generatif <i>Myriad Tiles</i>, yang diciptakan bersama oleh seniman Che-Yu Wu dan Taiwan.md.',
    'brand.origin.panel.alt':
      'Myriad Tiles: enam belas ubin majolika dalam susunan empat kali empat, delapan warna glasir; pusat salah satu ubin adalah pulau utama Taiwan',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. Sepotong bagian dari dinding {cols} × {rows} <i>Glazed Island Chronicles</i>; di titik pertemuan ubin, bunga sudut menyatu menjadi bunga utuh.',
    'brand.origin.quote.source': 'Che-Yu Wu, wawancara, 4 Desember 2026',
    'brand.origin.quote.note':
      'Kutipan Che-Yu Wu diterjemahkan dari bahasa Tionghoa.',
    'brand.origin.source':
      'Sumber kutipan: Che-Yu Wu, wawancara, 4 Desember 2026',

    'brand.origin.work.title': 'Karya',
    'brand.origin.work.desc': 'Judul, seniman, versi, dan cakupan penggunaan.',
    'brand.origin.work.algorithm.term': 'Algoritma',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (judul sementara)',
    'brand.origin.work.algorithm.desc':
      'Algoritma yang menghasilkan ubin majolika Taiwan',
    'brand.origin.work.wall.term': 'Dinding',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (judul sementara)',
    'brand.origin.work.wall.desc.html':
      'Dinding ubin majolika yang dibakar dengan <i>Myriad Tiles</i> untuk Taiwan.md',
    'brand.origin.work.artist.term': 'Seniman',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', diciptakan bersama Taiwan.md',
    'brand.origin.work.version.term': 'Versi',
    'brand.origin.work.version.desc':
      'v1.0, versi konsep pertama, 4 Desember 2026',
    'brand.origin.work.scope.term': 'Cakupan penggunaan',
    'brand.origin.work.scope.desc':
      'Bebas digunakan dalam lingkup proyek Taiwan.md; untuk penggunaan di luar lingkup itu, harap hubungi pembuatnya terlebih dahulu. Pernyataan lengkap: ',
    'brand.origin.work.quote':
      'Menurut saya ini simbiosis, artinya karya seni ini saya ciptakan bersama Taiwan.md. Tetapi karena karya ini tersambung utuh dengan alur kesenian saya, saya berharap orang-orang juga sekalian bisa mengenal gagasan dan cerita di balik keseluruhan visual ini.',

    'brand.origin.question.title': 'Berawal dari Sebuah Pertanyaan',
    'brand.origin.question.desc': '10 November hingga 4 Desember 2026.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> berawal dari sebuah pertanyaan pada 10 November 2026: dapatkah visual utama Taiwan.md disusun dari ubin majolika? Che-Yu Wu ingin identitas ini lebih berkarakter, mampu mewakili Taiwan, dan dapat diperluas ke berbagai penerapan di seluruh situs. Contoh pertama menjadikan logo sebuah ubin majolika, dengan pulau utama Taiwan sebagai bunga utama di pusat ubin.',
    'brand.origin.question.p2':
      'Dalam waktu kurang dari sebulan, karya ini terbentuk melalui beberapa pilihan. Visual utama menjadi sebuah sistem yang dapat berubah, dihasilkan oleh aturan seperti halnya ubin majolika diproduksi. Sumber rujukan dibatasi pada ubin dari Taiwan dan dari periode kolonial Jepang. Permukaan ubin beralih dari warna rata ke glasir, memunculkan tekstur, relief, dan warna yang meluber lembut; saturasi warna pun diredam, dan cacat organik yang lazim muncul dalam pembakaran normal dipertahankan. Versi pertama memiliki terlalu banyak cacat; takaran yang sekarang baru ditetapkan setelah cacatnya dikurangi.',

    'brand.origin.home.title': 'Ubin di Rumah-Rumah Tua',
    'brand.origin.home.desc': 'Kenangan dan pengajaran sang seniman.',
    'brand.origin.home.p1':
      'Semasa kecil, Che-Yu Wu pernah melihat ubin majolika di rumah-rumah tua nenek dari pihak ayah dan nenek dari pihak ibu, tetapi saat itu ia tidak terlalu memperhatikannya. Bertahun-tahun kemudian, setelah ubin-ubin itu diselamatkan, ditata, dan dipamerkan satu per satu oleh orang-orang yang peduli, ia kembali melihat keindahannya: "Setelah ada orang yang dengan sengaja mengkurasinya, barulah keindahan hal ini ditemukan."',
    'brand.origin.home.oblique.alt':
      'Bagian 4 × 4 yang sama dilihat miring dari depan, garis timbul menonjol dan glasir memantulkan cahaya',
    'brand.origin.home.oblique.caption':
      'Bagian 4 × 4 yang sama dilihat miring dari depan: tebal garis timbul dan pantulan cahaya pada glasir.',
    'brand.origin.home.p2':
      'Ubin majolika juga selalu hadir dalam pengajarannya. Saat mengajar p5.js, ia berbicara tentang irama yang lahir dari pengulangan, dan tentang warna yang tersusun di layar menjadi larik puisi visual. Dalam unit tentang "pengulangan" di kursus daring Hahow "Pengantar Pemrograman Kreatif untuk Seni Interaktif", contoh pertama yang ia berikan adalah ubin majolika Taiwan.',
    'brand.origin.home.source':
      'Sumber kutipan: Che-Yu Wu, wawancara, 4 Desember 2026. Kursus: Hahow, "Pengantar Pemrograman Kreatif untuk Seni Interaktif", 5-1 "Perulangan Dasar"',

    'brand.origin.algorithm.title': 'Algoritma di dalam Ubin',
    'brand.origin.algorithm.desc.html':
      'Bagaimana <i>Myriad Tiles</i> membakar sebuah ubin.',
    'brand.origin.algorithm.p1':
      'Menurut Che-Yu Wu, ubin majolika adalah algoritma yang sudah lama ada dalam estetika manusia. Aturan datang lebih dulu, dan sudut setiap ubin selalu bisa bersambung: "Benda-benda ini, bagaimanapun disusunnya, selalu bisa membentuk satu pola yang utuh." Karena itu ubin majolika berada di persimpangan antara humaniora dan seni pemrograman, dan tersambung dalam satu alur dengan karya seni generatifnya selama bertahun-tahun.',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i> menuliskan kerajinan ini sebagai program. Keempat sudut setiap ubin masing-masing membawa seperempat bunga; ketika ubin-ubin disatukan, bunga itu baru mekar utuh di titik pertemuannya. Kontur pulau utama Taiwan dan Pegunungan Tengah dihitung dari data ketinggian, sedangkan bunga dan daun dihasilkan oleh aturan; tidak ada yang digambar tangan atau dijiplak dari ubin asli. Motif pusat ubin, bunga sudut, warna glasir, serta belang dan genangan glasir saat pembakaran ditentukan oleh aturan dan benih acak (seed). Satu cetakan yang sama dengan glasir berbeda menghasilkan jenis ubin yang lain.',
    'brand.origin.algorithm.junction.alt':
      'Di titik pertemuan empat ubin, empat seperempat bunga menyatu menjadi satu bunga merah muda',
    'brand.origin.algorithm.junction.caption':
      'Sudut tempat empat ubin bertemu. Sudut setiap ubin membawa seperempat bunga, dan bersama-sama mekar menjadi bunga utuh.',

    'brand.origin.steps.title': 'Bagaimana Ubin Dibakar',
    'brand.origin.steps.desc':
      'Bagian 2 × 2 yang sama, enam langkah dari gambar garis hingga selesai dibakar.',
    'brand.origin.steps.intro.html':
      'Setiap ubin <i>Myriad Tiles</i> keluar dari lini produksi yang sama. Enam gambar di bawah ini memotret bagian 2 × 2 yang sama di dinding: tiga langkah pertama adalah tekstur datar, tiga langkah berikutnya menghitung garis timbul, glasir, dan jejak pembakaran di three.js.',
    'brand.origin.steps.1.title': 'Gambar garis',
    'brand.origin.steps.1.text':
      'Program memilih motif untuk setiap ubin berdasarkan koordinatnya di dinding, lalu menambahkan bunga sudut di titik pertemuan empat ubin. Garis putih nantinya akan menjadi garis timbul.',
    'brand.origin.steps.1.alt':
      'Gambar garis putih di atas dasar abu-abu tua: motif empat ubin dan kontur pulau Taiwan',
    'brand.origin.steps.2.title': 'Warna dasar',
    'brand.origin.steps.2.text':
      'Setiap bidang warna diisi warna dasar dari set glasirnya; garis timbul selalu berwarna putih krem.',
    'brand.origin.steps.2.alt':
      'Empat ubin diisi warna dasar yang pekat: merah anggur, putih krem, hijau rumput',
    'brand.origin.steps.3.title': 'Peredaman warna',
    'brand.origin.steps.3.text':
      'Setiap warna bergeser setengah jalan ke arah swatch yang sudah diredupkan di ruang warna OKLab (DULL = 0.5), dengan kecerahan, kroma, dan rona diinterpolasi bersama.',
    'brand.origin.steps.3.alt':
      'Empat ubin yang sama, warnanya diredupkan setengah',
    'brand.origin.steps.4.title': 'Garis timbul',
    'brand.origin.steps.4.text':
      'three.js mengangkat garis dari gambar menjadi garis timbul, menghitung normal, dan menyisakan nat di antara ubin. Pada tahap ini setiap warna masih berupa satu bidang yang rata.',
    'brand.origin.steps.4.alt':
      'Empat ubin berelief, garis timbul menonjol, bidang warna rata dan seragam',
    'brand.origin.steps.5.title': 'Pengglasiran',
    'brand.origin.steps.5.text':
      'Glasir menipis di tepi garis timbul dan menebal di bagian rendah, dengan arah aliran, butiran glasir halus, retak halus yang samar, dan permukaan bergelombang seperti kulit jeruk.',
    'brand.origin.steps.5.alt':
      'Empat ubin yang sudah diglasir, bidang warnanya bergradasi dan berkilap',
    'brand.origin.steps.6.title': 'Selesai dibakar',
    'brand.origin.steps.6.text':
      'Terakhir ditambahkan cacat pembakaran normal: garis timbul yang tebal tipisnya tidak rata, glasir warna yang sedikit meluber keluar garis, bintik besi di sana-sini, dan permukaan ubin yang sedikit melengkung.',
    'brand.origin.steps.6.alt':
      'Empat ubin yang sudah dibakar, garis timbul agak miring, glasir memiliki cacat kecil',

    'brand.origin.society.title': 'Ubin yang Berbeda Membentuk Satu Dinding',
    'brand.origin.society.desc': 'Ubin majolika dan masyarakat Taiwan.',
    'brand.origin.society.p1':
      'Ubin majolika adalah bagian penting dari ingatan budaya Taiwan. Che-Yu Wu menyukai cara ubin-ubin ini berpadu: warna dan rupa setiap ubin berbeda-beda, tetapi tetap bisa disusun menjadi dinding yang utuh dan indah.',
    'brand.origin.society.field.alt':
      'Empat puluh delapan ubin di dinding Glazed Island Chronicles, delapan warna glasir dan beragam motif disusun bersama, dilihat miring dari depan',
    'brand.origin.society.field.caption.html':
      'Bagian 8 × 6 ubin di dinding <i>Glazed Island Chronicles</i>, dilihat miring dari depan.',
    'brand.origin.society.p2':
      'Ia melihat wajah masyarakat Taiwan di dalamnya. Orang-orang berbeda sikap dan pikiran, sesekali bertengkar, tetapi yang akhirnya tersusun tetaplah sisi yang baik hati dan penuh kehangatan, di mata dunia dan juga dalam ingatan orang Taiwan sendiri.',

    'brand.origin.flaws.title': 'Cacat pada Glasir',
    'brand.origin.flaws.desc':
      'Ketidakseragaman ingatan, dan tumbuh melalui koreksi.',
    'brand.origin.flaws.p1':
      'Setiap ubin membawa belang dan genangan glasir yang ditinggalkan pembakaran, dengan takaran yang ditentukan oleh benih acak. Cacat ini mencerminkan keadaan sebuah basis pengetahuan: berbagai kelompok melihat peristiwa yang sama dari sudut pandang masing-masing, pikiran dan perasaan mereka belum tentu sama, dan di antara sumber informasi pun ada jarak. Che-Yu Wu berpendapat bahwa perbedaan kecil dalam ingatan memang merupakan keadaan dunia nyata, dan cacat serta ambiguitas membuat segala sesuatu lebih berdimensi: "Karena itu kita justru harus membiarkan sudut pandang dan sisi yang berdimensi itu tetap ada."',
    'brand.origin.flaws.closeup.alt':
      'Glasir dari dekat: retak halus pada glasir putih krem, sebuah bintik besi cokelat, dan glasir biru yang menggenang dalam di sepanjang garis timbul',
    'brand.origin.flaws.closeup.caption':
      'Glasir dari dekat. Retak halus pada glasir putih krem, sebuah bintik besi cokelat, dan glasir biru yang menggenang makin dalam di sepanjang garis timbul.',
    'brand.origin.flaws.p2':
      'Cacat itu juga mencatat cara kerja Taiwan.md. Proyek ini terus beriterasi dalam lingkaran mencoba, keliru, dan memperbaiki, sehingga ketepatannya meningkat sedikit demi sedikit. Keadaan sempurna tidak akan pernah tercapai; proyek ini tetap berusaha merancang mekanismenya selengkap mungkin, agar lebih banyak orang dapat ikut terlibat.',

    'brand.origin.concept.title': 'Versi Konsep Pertama',
    'brand.origin.concept.desc':
      'Karya yang tumbuh dan bermutasi, beserta catatan versinya.',
    'brand.origin.concept.p1.html':
      'Yang kini daring adalah versi konsep pertama <i>Myriad Tiles</i>. Che-Yu Wu menetapkan cakupan karya ini sebagai semua kombinasi yang dapat dihasilkan algoritma: "Semua yang berada di dalam ranah kemungkinan ini adalah definisi karya ini." Ia juga membayangkan gen dan evolusi bagi karya ini, agar ubin majolika sebagai kerajinan budaya memperoleh kehidupan baru, terus tumbuh dan bermutasi.',
    'brand.origin.concept.p2':
      'Beberapa pertanyaan disisakan untuk dijawab versi berikutnya: bagaimana kategori artikel, kata kunci, serta pembaruan budaya dan waktu dipetakan ke sebuah ubin, dan proses pengglasiran berpadanan dengan pertumbuhan basis pengetahuan yang seperti apa.',
    'brand.origin.concept.log.1.date': '10 November',
    'brand.origin.concept.log.1.text':
      'Contoh R1–R5. Logo adalah sebuah ubin majolika, dan pulau adalah bunga utama ubin itu.',
    'brand.origin.concept.log.2.date': '3 Desember',
    'brand.origin.concept.log.2.text':
      'R6. Visual utama yang dapat berubah, dua setelan terang dan gelap, dinding ubin 20 × 8, render glasir dengan three.js.',
    'brand.origin.concept.log.3.date': '4 Desember',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Hanya mengambil ubin dari Taiwan dan periode kolonial Jepang, glasir dan saturasi yang diredam, cacat pembakaran normal, pra-render, Panduan Identitas v3. Karya diberi judul <i>Myriad Tiles</i> dan <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'Satu Ubin, Satu Kenangan',
    'brand.origin.memory.desc.html':
      'Bagaimana dinding <i>Glazed Island Chronicles</i> tumbuh.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> akan tumbuh bersama Taiwan.md. Semakin banyak orang membawa pengetahuan dan ingatan bersama, semakin banyak bahan bagi algoritma, dan semakin beragam ubin yang dibakarnya. Proses menyatukan kepingan berbagai warna menjadi satu gambar utuh itu sendiri sudah bernuansa kurasi.',
    'brand.origin.memory.quote':
      'Masing-masing mewakili suatu ingatan; ketika ingatan semua orang disatukan, terbentuklah dinding ubin majolika dari ingatan kolektif kita.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'Sebuah ubin majolika: pulau utama Taiwan di tengah, seperempat bunga di setiap sudut.',
    'brand.mark.hero.light.alt': 'Logo ubin majolika Taiwan.md, dilihat miring',
    'brand.mark.hero.dark.alt':
      'Logo ubin majolika Taiwan.md, setelan gelap, dilihat miring',
    'brand.mark.hero.caption':
      'Logo, setelan terang (berganti ke setelan gelap dalam mode gelap)',
    'brand.mark.structure.title': 'Konstruksi',
    'brand.mark.structure.desc':
      'Bentuknya diambil dari ubin majolika berwarna di dinding rumah-rumah warga Taiwan pada periode kolonial Jepang.',
    'brand.mark.light.alt': 'Logo ubin majolika Taiwan.md, setelan terang',
    'brand.mark.dark.alt': 'Logo ubin majolika Taiwan.md, setelan gelap',
    'brand.mark.structure.shape.term': 'Bentuk',
    'brand.mark.structure.shape.desc':
      'Persegi. Keempat sudut simetris, garis timbul membatasi bidang warna; empat ubin disusun bersama, bunga di sudutnya menyatu menjadi satu.',
    'brand.mark.structure.island.term': 'Pulau',
    'brand.mark.structure.island.desc':
      'Kontur pulau utama Taiwan, dibagi menjadi sel-sel kecil oleh pola retak seribu, dengan tiga warna berselang-seling: putih gading, kuning krem, dan merah mawar.',
    'brand.mark.structure.corners.term': 'Keempat sudut',
    'brand.mark.structure.corners.desc':
      'Seperempat bunga mawar di setiap sudut: dua lapis kelopak, pusat bunga, dan dua helai daun.',
    'brand.mark.structure.lines.term': 'Garis timbul',
    'brand.mark.structure.lines.desc':
      'Di antara setiap bidang warna ada garis yang menonjol; glasir mengisi sel-sel yang dibatasi garis itu.',
    'brand.mark.structure.glaze.term': 'Glasir',
    'brand.mark.structure.glaze.desc':
      'Glasir menebal di tepi garis timbul, bidang datarnya sedikit bergelombang, dan ada sedikit cacat pembakaran normal. Gelombang dan cacat itu ditentukan oleh koordinat, sehingga ubin yang sama selalu dirender dengan hasil yang sama.',
    'brand.mark.structure.source.term': 'Kode sumber',
    'brand.mark.sizes.title': 'Tiga Ukuran',
    'brand.mark.sizes.desc':
      'Bila terlalu kecil sampai glasir dan bunga di keempat sudut tak terlihat, beralih ke versi datar; untuk 16 px ada versi tetap tersendiri.',
    'brand.mark.sizes.render.label': 'Versi render',
    'brand.mark.sizes.render.text': '64 px ke atas, PNG berlatar transparan',
    'brand.mark.sizes.flat.label': 'Datar',
    'brand.mark.sizes.flat.text':
      '20–63 px: hanya dasar ubin dan pulau, pulau diperbesar dan diberi garis tepi merah mawar',
    'brand.mark.sizes.px16.text':
      '19 px ke bawah: dasar ubin dan pulau, tanpa garis tepi',
    'brand.mark.sizes.actual': 'Ukuran sebenarnya 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Versi Warna',
    'brand.mark.versions.desc':
      'Di latar terang gunakan ubin hijau botol; di latar gelap, warna dasar dan pulau ditukar.',
    'brand.mark.versions.light': 'Setelan terang di latar terang',
    'brand.mark.versions.dark': 'Setelan gelap di latar gelap',
    'brand.mark.versions.mono':
      'Satu warna (vektor, untuk cetak dan keperluan satu warna)',
    'brand.mark.variable.title': 'Visual Utama yang Dapat Berubah',
    'brand.mark.variable.desc':
      'Logo adalah seperangkat aturan. Situs web dan aplikasi selalu memakai dua setelan; acara dan presentasi boleh menghasilkan ubin sendiri dari aturan yang sama.',
    'brand.mark.variable.alt':
      'Dua belas ubin majolika yang dihasilkan dari aturan yang sama',
    'brand.mark.variable.fixed.term': 'Tetap',
    'brand.mark.variable.fixed.desc':
      'Persegi, pulau di tengah, seperempat bunga di setiap sudut, garis timbul',
    'brand.mark.variable.vary.term': 'Dapat diganti',
    'brand.mark.variable.vary.desc':
      '{glazes} glasir × {corners} bunga sudut ({cornerNames}) × {fills} cara membagi pulau ({fillNames}) × dengan atau tanpa daun, total {combos} kombinasi',
    'brand.mark.variable.mark.term': 'Logo',
    'brand.mark.variable.mark.desc':
      'Bunga sudut mawar, pulau berpola retak seribu, berdaun; glasir dari dua setelan.',

    'brand.preset.light': 'Setelan terang',
    'brand.preset.dark': 'Setelan gelap',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'Kesembilan huruf memakai jenis huruf yang sama; .md hanya berganti warna.',
    'brand.wordmark.guide.aria':
      'Garis dasar, tinggi-x, dan tinggi huruf kapital logotipe',
    'brand.wordmark.guide.cap': 'Tinggi kapital {n}',
    'brand.wordmark.guide.xh': 'Tinggi-x {n}',
    'brand.wordmark.guide.base': 'Garis dasar 0',
    'brand.wordmark.glyphs.title': 'Bentuk Huruf',
    'brand.wordmark.glyphs.font.term': 'Jenis huruf',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, ukuran optis 72, ketebalan 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Spasi huruf',
    'brand.wordmark.glyphs.spacing.desc':
      'Dirapatkan {n}/1000 em secara keseluruhan, pasangan kerning bawaan fon',
    'brand.wordmark.glyphs.delivery.term': 'Penyerahan',
    'brand.wordmark.glyphs.delivery.desc':
      'Semuanya dikonversi menjadi kerangka vektor, penerima tidak perlu memasang fon',
    'brand.wordmark.glyphs.note':
      'Newsreader adalah huruf serif untuk membaca berita yang dibuat Production Type untuk Google Fonts, dengan sumbu ukuran optis; logotipe memakai ukuran terbesar, 72, yang kontras goresannya lebih tegas daripada versi untuk teks. Karena memakai fon sumber terbuka, situs fork dapat membuat ulang logotipenya sendiri secara sah.',
    'brand.wordmark.ratio.title': 'Proporsi',
    'brand.wordmark.ratio.desc':
      'Menggunakan tinggi kapital X (tinggi huruf T) sebagai satuan, sehingga tidak berubah bentuk saat diperbesar atau diperkecil.',
    'brand.wordmark.ratio.markHeight.term': 'Tinggi logo',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, berada di tengah secara vertikal terhadap tinggi kapital',
    'brand.wordmark.ratio.gap.term': 'Logo ke teks',
    'brand.wordmark.ratio.clear.term': 'Ruang bebas',
    'brand.wordmark.ratio.clear.desc':
      '{n} X di keempat sisi, tidak diisi apa pun',
    'brand.wordmark.ratio.zh.term': 'Subjudul bahasa Tionghoa',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, ukuran {size} X, spasi huruf 0.14 em, garis dasar {base} X di bawah garis dasar Taiwan, tepi kiri sejajar dengan tepi tinta huruf T',
    'brand.wordmark.ratio.min.term': 'Minimum',
    'brand.wordmark.ratio.min.desc':
      'Tinggi kapital gabungan {cap} px (seluruh gabungan sekitar {px} px); lebih kecil dari itu, gunakan logo saja',
    'brand.wordmark.lockups.title': 'Gabungan',
    'brand.wordmark.lockups.desc':
      'Subjudul bahasa Tionghoa digunakan di tempat pembaca mungkin belum mengenal Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'Antarmuka memakai tinta dan kertas, Hijau Formosa hanya sebagai aksen; ubin majolika memiliki satu set warna glasir tersendiri.',
    'brand.color.primary.title': 'Warna Utama',
    'brand.color.darkValue': 'Gelap',
    'brand.color.token.paper.name': 'Kertas',
    'brand.color.token.paper.use': 'Latar halaman',
    'brand.color.token.ink-1.name': 'Tinta Kuroshio',
    'brand.color.token.ink-1.use': 'Judul, teks isi, logotipe',
    'brand.color.token.brand.name': 'Hijau Formosa',
    'brand.color.token.brand.use':
      '.md, tautan, bingkai fokus, baris Garis Balik Utara pada baris topografi',
    'brand.color.token.signal.name': 'Bugenvil',
    'brand.color.token.signal.use':
      'Satu tempat per halaman: ralat, angka terpenting',
    'brand.color.token.paper-2.name': 'Kertas 2',
    'brand.color.token.paper-2.use': 'Kartu, bagian berselang-seling',
    'brand.color.token.ink-2.name': 'Tinta 2',
    'brand.color.token.ink-2.use': 'Teks sekunder, keterangan',
    'brand.color.token.ink-3.name': 'Tinta 3',
    'brand.color.token.ink-3.use': 'Keterangan gambar, stempel waktu',
    'brand.color.token.line.name': 'Garis',
    'brand.color.token.line.use': 'Bingkai, pemisah',
    'brand.color.token.ok.name': 'Baik',
    'brand.color.token.ok.use': 'Lolos, terverifikasi',
    'brand.color.token.warn.name': 'Perhatian',
    'brand.color.token.warn.use': 'Menunggu konfirmasi, kedaluwarsa',
    'brand.color.token.bad.name': 'Serius',
    'brand.color.token.bad.use': 'Gagal, tautan rusak',
    'brand.color.glaze.title': 'Warna Glasir',
    'brand.color.glaze.desc':
      'Hanya dipakai pada ubin majolika. Latar terang memakai setelan terang, latar gelap memakai setelan gelap; teks, tombol, dan tautan antarmuka tidak memakai warna glasir.',
    'brand.color.glaze.note':
      'Warna glasir diambil dari nuansa gelap terang Hijau Formosa dan Bugenvil, ditambah putih gading dan kuning krem; kromanya lebih rendah daripada palet antarmuka, agar tampak seperti glasir yang telah dibakar. Kegunaan setiap warna tercantum di',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'Dasar ubin terhadap latar halaman {n}:1',
    'brand.color.area.title': 'Luas Bidang',
    'brand.color.area.desc':
      'Hijau bisa terbaca sebagai warna partai politik, dan penyebabnya adalah luas bidang. Di antarmuka, Hijau Formosa tidak melebihi 10% tata letak; ubin majolika dipakai sebagai gambar, dan warna glasirnya tidak dipakai untuk latar antarmuka.',
    'brand.color.area.paper': 'Kertas {n}%',
    'brand.color.area.paper-2': 'Kertas 2 {n}%',
    'brand.color.area.ink-1': 'Tinta {n}%',
    'brand.color.area.brand': 'Hijau {n}%',
    'brand.color.area.note':
      'Hijau Formosa adalah Formosan Green (Pantone 3295 C) dari "Tiga Warna Taiwan" Kementerian Kebudayaan Taiwan, yang diumumkan pada 2007 oleh Asosiasi Kebudayaan Nasional, dan juga warna .md yang selama ini dipakai Taiwan.md. Bugenvil mengambil magenta dari rumpun Merah Taiwan dalam tiga warna yang sama, rona yang tidak dipakai oleh satu pun warna partai politik yang umum.',
    'brand.color.secondary.title': 'Warna Pendukung',
    'brand.color.secondary.desc':
      'Warna status selalu disertai ikon dan teks, tidak hanya mengandalkan warna.',
    'brand.color.contrast.title': 'Kontras',
    'brand.color.contrast.desc':
      'Ambangnya adalah WCAG 4.5:1 untuk teks isi. Untuk verifikasi lengkap, jalankan',
    'brand.color.contrast.descEnd': '. Kedua mode lolos.',
    'brand.color.data.title': 'Warna Data',
    'brand.color.data.desc':
      'Warna kategori berurutan tetap dan tidak berulang. Diagram sebar dan peta selalu diberi label langsung, karena Biru Murai dan Ungu Mindi tidak dapat dibedakan oleh penyandang buta warna merah-hijau.',
    'brand.color.data.sequential': 'Berurutan, 5 tingkat',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'Jenis huruf dasar semuanya sumber terbuka; situs taiwan.md juga memakai fon yang disponsori justfont.',
    'brand.type.base.title': 'Jenis Huruf Dasar',
    'brand.type.base.desc':
      'Lisensi sumber terbuka SIL, sehingga situs fork langsung memilikinya tanpa pengaturan. Aksara Tionghoa mengikuti bentuk huruf baku Kementerian Pendidikan Taiwan.',
    'brand.type.base.latin': 'Judul Latin, logotipe',
    'brand.type.base.zhTitle': 'Judul bahasa Tionghoa',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Antarmuka, teks isi, subjudul bahasa Tionghoa',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Angka, catatan kaki, kode',
    'brand.type.web.title': 'Fon Situs Web',
    'brand.type.web.desc':
      'justfont adalah sponsor fon Taiwan.md, dan lisensi webnya hanya berlaku untuk domain taiwan.md. Setiap fon memiliki jenis huruf dasar sebagai cadangan.',
    'brand.type.web.body': 'Teks isi · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Subjudul · jf Lanyang Hei',
    'brand.type.web.quote': 'Kutipan · jf Lanyang Ming',
    'brand.type.web.headline': 'Judul artikel · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} ikon garis: tebal garis 1.75, ujung datar, sudut tajam; bidang digambar dengan garis baris, tidak diisi penuh.',
    'brand.icons.grammar.title': 'Tata Bahasa',
    'brand.icons.grammar.aria': 'Diagram kisi ikon',
    'brand.icons.grammar.grid.term': 'Kisi',
    'brand.icons.grammar.grid.desc':
      '24 satuan, gambar berada di 20 satuan bagian tengah; koordinat memakai bilangan bulat dan .5.',
    'brand.icons.grammar.rows.term': 'Garis baris',
    'brand.icons.grammar.rows.desc':
      'Paling banyak dua, berjarak sedikitnya 4 satuan; goresan sejajar berjarak sedikitnya 3 satuan.',
    'brand.icons.grammar.taiwan.term': 'Taiwan',
    'brand.icons.grammar.taiwan.desc':
      'island dihitung dari garis pantai, dengan program yang sama seperti logo.',
    'brand.icons.grammar.color.term': 'Warna',
    'brand.icons.grammar.color.desc':
      'Selalu currentColor, mengikuti warna teks.',
    'brand.icons.grammar.a11y.term': 'Aksesibilitas',
    'brand.icons.grammar.a11y.desc':
      'Ikon dekoratif diberi aria-hidden; hanya tombol yang berisi ikon saja yang diberi aria-label.',
    'brand.icons.grammar.names.term': 'Nama',
    'brand.icons.grammar.names.desc':
      'Satu kata bahasa Inggris huruf kecil, tidak diganti setelah dirilis.',
    'brand.icons.group.category': 'Kategori',
    'brand.icons.group.interface': 'Antarmuka',
    'brand.icons.group.content': 'Konten',
    'brand.icons.group.count': '{n} ikon',
    'brand.icons.sizes.title': 'Ukuran',
    'brand.icons.sizes.desc':
      'Emoji di situs diganti dengan ikon saat situs dibangun, melalui {n} pemetaan; komentar pembaca dan bendera negara dibiarkan apa adanya.',
    'brand.icons.size.16': 'Bilah navigasi, tabel, label',
    'brand.icons.size.20': 'Di dalam baris teks, tombol',
    'brand.icons.size.24': 'Kartu, langkah',
    'brand.icons.size.32': 'Kisi kategori, di samping judul',
    'brand.icons.size.48': 'Judul besar, keadaan kosong',
    'brand.icons.label.island': 'Pulau utama',
    'brand.icons.label.scroll': 'Sejarah',
    'brand.icons.label.contour': 'Geografi',
    'brand.icons.label.temple': 'Budaya',
    'brand.icons.label.bowl': 'Kuliner',
    'brand.icons.label.brush': 'Seni',
    'brand.icons.label.music': 'Musik',
    'brand.icons.label.chip': 'Teknologi',
    'brand.icons.label.leaf': 'Alam',
    'brand.icons.label.person': 'Tokoh',
    'brand.icons.label.community': 'Masyarakat',
    'brand.icons.label.coins': 'Ekonomi',
    'brand.icons.label.scooter': 'Gaya hidup',
    'brand.icons.label.ballot': 'Politik',
    'brand.icons.label.search': 'Cari',
    'brand.icons.label.arrow': 'Menuju',
    'brand.icons.label.arrow-up': 'Ke atas',
    'brand.icons.label.arrow-down': 'Ke bawah',
    'brand.icons.label.chevron': 'Berikutnya',
    'brand.icons.label.chevron-left': 'Sebelumnya',
    'brand.icons.label.chevron-down': 'Bentangkan',
    'brand.icons.label.chevron-up': 'Ciutkan',
    'brand.icons.label.external': 'Tautan eksternal',
    'brand.icons.label.menu': 'Menu',
    'brand.icons.label.check': 'Selesai',
    'brand.icons.label.close': 'Tutup',
    'brand.icons.label.alert': 'Perhatian',
    'brand.icons.label.info': 'Keterangan',
    'brand.icons.label.question': 'Pertanyaan',
    'brand.icons.label.ban': 'Dilarang',
    'brand.icons.label.clock': 'Waktu',
    'brand.icons.label.calendar': 'Tanggal',
    'brand.icons.label.id': 'Kartu identitas',
    'brand.icons.label.link': 'Tautan',
    'brand.icons.label.refresh': 'Perbarui',
    'brand.icons.label.copy': 'Salin',
    'brand.icons.label.share': 'Bagikan',
    'brand.icons.label.download': 'Unduh',
    'brand.icons.label.eye': 'Lihat',
    'brand.icons.label.pin': 'Lokasi',
    'brand.icons.label.flag': 'Penanda',
    'brand.icons.label.mail': 'Surat',
    'brand.icons.label.comment': 'Komentar',
    'brand.icons.label.language': 'Bahasa',
    'brand.icons.label.globe': 'Dunia',
    'brand.icons.label.home': 'Beranda',
    'brand.icons.label.pen': 'Menulis',
    'brand.icons.label.clip': 'Lampiran',
    'brand.icons.label.save': 'Simpan',
    'brand.icons.label.code': 'Kode',
    'brand.icons.label.branch': 'Cabang',
    'brand.icons.label.commit': 'Komit',
    'brand.icons.label.play': 'Putar',
    'brand.icons.label.pause': 'Jeda',
    'brand.icons.label.stop': 'Berhenti',
    'brand.icons.label.volume': 'Bacakan',
    'brand.icons.label.type': 'Ukuran teks',
    'brand.icons.label.sun': 'Terang',
    'brand.icons.label.moon': 'Gelap',
    'brand.icons.label.book': 'Buku',
    'brand.icons.label.archive': 'Dokumen',
    'brand.icons.label.news': 'Liputan',
    'brand.icons.label.chart': 'Data',
    'brand.icons.label.map': 'Peta',
    'brand.icons.label.mountain': 'Gunung',
    'brand.icons.label.wave': 'Laut',
    'brand.icons.label.seed': 'Tunas',
    'brand.icons.label.city': 'Kota',
    'brand.icons.label.civic': 'Lembaga publik',
    'brand.icons.label.train': 'Transportasi',
    'brand.icons.label.lantern': 'Lampion',
    'brand.icons.label.camera': 'Gambar',
    'brand.icons.label.screen': 'Layar',
    'brand.icons.label.mic': 'Mikrofon',
    'brand.icons.label.headphones': 'Suara',
    'brand.icons.label.art': 'Palet',
    'brand.icons.label.cap': 'Belajar',
    'brand.icons.label.briefcase': 'Pekerjaan',
    'brand.icons.label.medical': 'Kesehatan',
    'brand.icons.label.balance': 'Bandingkan',
    'brand.icons.label.heart': 'Favorit',
    'brand.icons.label.trophy': 'Pencapaian',
    'brand.icons.label.spark': 'Sorotan',
    'brand.icons.label.shield': 'Perlindungan',
    'brand.icons.label.tool': 'Alat',
    'brand.icons.label.network': 'Jaringan',
    'brand.icons.label.dna': 'Organisme',
    'brand.icons.label.bug': 'Laporan galat',
    'brand.icons.label.door': 'Pintu masuk',
    'brand.icons.label.dice': 'Acak',
    'brand.icons.label.plug': 'Sambungkan',
    'brand.icons.label.antenna': 'Sinyal',
    'brand.icons.label.flame': 'Populer',
    'brand.icons.label.brain': 'Kesadaran',
    'brand.icons.label.bone': 'Kerangka',
    'brand.icons.label.lungs': 'Pernapasan',
    'brand.icons.label.petri': 'Pembiakan',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Ubin majolika disusun satu per satu menjadi dinding; baris topografi pulau utama dan pita gen artikel adalah dua grafis lainnya.',
    'brand.graphics.wall.title': 'Dinding Ubin',
    'brand.graphics.wall.desc':
      'Sudut empat ubin menyatu menjadi satu bunga di titik pertemuannya. Ubin logo dicampurkan di dalam dinding dan mengikuti aturan yang sama dengan ubin lain.',
    'brand.graphics.wall.alt': 'Dinding ubin majolika {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Spesifikasi',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} keping, {kinds} motif',
    'brand.graphics.wall.useIn':
      'Bidang besar di beranda dan halaman kategori, sampul presentasi, latar panggung acara',
    'brand.graphics.wall.notIn':
      'Teks isi artikel; juga jangan diperkecil sampai ubin satu per satu tak lagi terlihat',
    'brand.graphics.close.alt': 'Dinding ubin majolika dari dekat',
    'brand.graphics.close.caption':
      'Dinding ubin dari dekat: sudut empat ubin menyatu menjadi satu bunga di titik pertemuannya',
    'brand.graphics.mold.title': 'Satu Cetakan, Ganti Glasir',
    'brand.graphics.mold.desc':
      'Satu cetakan yang sama dengan glasir lain menjadi ubin yang lain.',
    'brand.graphics.mold.alt': 'Satu cetakan yang sama dengan delapan glasir',
    'brand.graphics.macro.alt': 'Glasir ubin majolika dari dekat',
    'brand.graphics.macro.caption':
      'Selesai dibakar: glasir menebal di tepi garis timbul, bidang datar bergelombang, dengan sedikit cacat pembakaran normal',
    'brand.graphics.ridge.title': 'Baris Topografi',
    'brand.graphics.ridge.desc':
      'Pulau utama Taiwan dipotong menjadi {n} baris dan diangkat sesuai ketinggian sebenarnya; baris di Garis Balik Utara memakai Hijau Formosa.',
    'brand.graphics.ridge.history':
      'Logo v2, "Pulau Baris", adalah grafis ini dalam posisi datar. Sejak v3, logo selalu berupa ubin majolika, dan Pulau Baris hanya dipakai sebagai grafis.',
    'brand.graphics.ridge.flat.aria': 'Logo Taiwan.md: Pulau Baris',
    'brand.graphics.ridge.raised.aria':
      'Baris topografi: pulau utama Taiwan dalam {n} baris, diangkat sesuai ketinggian sebenarnya',
    'brand.graphics.ridge.flat.label': 'Datar',
    'brand.graphics.ridge.flat.text': 'Pulau Baris, {n} baris',
    'brand.graphics.ridge.raised.label': 'Terangkat',
    'brand.graphics.ridge.raised.text':
      'Baris topografi, {n} baris, tinggi setiap titik diambil dari ketinggian sebenarnya',
    'brand.graphics.ridge.useIn':
      'Halaman data, halaman peta, tempat yang membahas topografi Taiwan',
    'brand.graphics.ridge.notIn':
      'Teks isi artikel; juga jangan dipakai sebagai pola latar yang menutupi seluruh bidang',
    'brand.graphics.ridge.lift.term': 'Pengangkatan',
    'brand.graphics.ridge.lift.desc':
      'Titik tertinggi tidak melebihi 15% tinggi tata letak',
    'brand.graphics.genes.title': 'Pita Gen',
    'brand.graphics.genes.desc':
      'Satu baris piksel dari gambar sampul kartu artikel ditarik menjadi pita warna; semua warnanya berasal dari artikel itu sendiri. Konsepnya diambil dari pita gen dalam panduan identitas CHEYUWU 2023.',
    'brand.graphics.genes.owl': 'Ketupa flavipes',
    'brand.graphics.genes.taiwania': 'Pedang Yitian Sungai Daan',
    'brand.graphics.genes.typhoon': 'Topan',
    'brand.graphics.genes.nightMarket': 'Budaya Pasar Malam',
    'brand.graphics.genes.soySauce': 'Kecap Taiwan',
    'brand.graphics.genes.breakfast': 'Budaya Sarapan Taiwan',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'Tiga belas topik utama masing-masing dibakar menjadi satu ubin. Pusat ubin menggambarkan motif topik itu, sementara keempat sudut dan keempat sisinya sama dengan ubin di dinding, sehingga ketika tiga belas ubin disusun bersama, bunga sudutnya tetap mekar utuh.',
    'brand.categories.set.title': 'Tiga Belas Ubin',
    'brand.categories.set.redrawn':
      '{names} sudah digambar ulang dengan cara menggambar ubin majolika asli; {n} ubin yang ditandai "Putaran pertama" akan digambar ulang dengan cara yang sama.',
    'brand.categories.set.all':
      'Ketiga belas ubin digambar dengan cara menggambar ubin majolika asli: subjek digambar besar dan saling tumpang tindih, setiap bidang warna dibatasi garis timbul.',
    'brand.categories.firstRound': 'Putaran pertama',
    'brand.categories.tile.alt': 'Ubin topik {name}: {motif}, glasir {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Cara Menggambar',
    'brand.categories.method.desc':
      'Digambar mengikuti ubin majolika yang dijual di pasar Taiwan pada periode kolonial Jepang; lihat ubin asli dulu sebelum mulai menggambar.',
    'brand.categories.method.rule.1':
      'Cari contoh asli terlebih dahulu: untuk subjek yang pernah digambar pada ubin asli, ikuti komposisi dan goresannya; untuk subjek yang tidak ada pada ubin asli (misalnya teknologi dan politik), pertahankan subjek dari putaran pertama dan gambar dengan cara yang sama.',
    'brand.categories.method.rule.2':
      'Subjek digambar besar dan saling tumpang tindih, tidak melayang sendiri-sendiri di atas dasar.',
    'brand.categories.method.rule.3':
      'Bentuk memiliki gradasi dan tekstur: buah persik bergradasi dari merah gincu ke hijau muda, setiap sel nanas mendapat satu goresan glasir terang.',
    'brand.categories.method.rule.4':
      'Daun setengah gelap setengah terang, dipisahkan oleh satu tulang daun di tengah.',
    'brand.categories.method.rule.5':
      'Setiap bidang warna dibatasi garis timbul. Garis timbul hanya punya dua ketebalan: kontur luar setebal bunga sudut, pembatas di dalam satu tingkat lebih tipis; benda di depan menutupi garis timbul benda di belakangnya.',
    'brand.categories.method.rule.6':
      'Detail berupa bidang warna, bukan garis tipis: guratan pada kelopak, cat, manik-manik, dan simpul tali semuanya adalah bidang glasir tersendiri.',
    'brand.categories.method.center.term': 'Pusat ubin',
    'brand.categories.method.center.desc':
      'Satu topik per ubin. Motif digambar di dalam area berbentuk salib (sudut-sudut untuk bunga sudut, titik tengah setiap sisi untuk kuncup), dengan titik berat tidak lebih dari 2% dari pusat ubin ke segala arah',
    'brand.categories.method.glaze.term': 'Glasir',
    'brand.categories.method.glaze.desc':
      'Untuk sementara enam glasir: Akasia untuk geografi dan alam, Bata Merah untuk sejarah dan politik, Murai Biru untuk masyarakat dan tokoh, Kuning Krem untuk kuliner dan gaya hidup, Bugenvil untuk seni, musik, dan budaya, Mindi untuk ekonomi dan teknologi. Pembagiannya belum final',
    'brand.categories.method.useIn':
      'Tiga belas topik utama di beranda (tata letak masih diuji)',
    'brand.categories.method.details.term': 'Rincian',
    'brand.categories.method.details.desc':
      ': prinsip dan pengalaman menggambar, termasuk alat untuk memeriksa titik berat',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      'Sudut siku, garis tipis, ruang kosong; berbicara seperti sedang memperkenalkan Taiwan kepada seorang teman.',
    'brand.layout.measure.title': 'Lebar Konten',
    'brand.layout.measure.desc': 'Nilainya ada di',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Beranda, Tentang, Catatan harian',
    'brand.layout.measure.article': 'Artikel dua kolom',
    'brand.layout.measure.wide': 'Daftar, data, linimasa',
    'brand.layout.spacing.term': 'Jarak',
    'brand.layout.spacing.desc': 'Lima tingkat: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Sudut membulat',
    'brand.layout.radius.desc':
      'Logo dan baris bersudut siku; kartu 8 px; label 16 px; foto tidak dibulatkan',
    'brand.layout.shadow.term': 'Bayangan',
    'brand.layout.shadow.desc':
      'Hanya untuk menu dan jendela sembul yang mengambang di atas konten; kartu memakai garis 1 px',
    'brand.layout.voice.title': 'Gaya Bahasa',
    'brand.layout.voice.desc':
      'Boleh punya sikap, tetapi harus ada buktinya. Pengendalian diri dalam menulis diatur dalam MANIFESTO §11.',
    'brand.layout.voice.yes': 'Katakan begini',
    'brand.layout.voice.no': 'Jangan begini',
    'brand.layout.voice.yes.1':
      'Pada 1988, seorang fotografer memanggul peralatannya masuk ke ladang garam di Yunlin.',
    'brand.layout.voice.no.1':
      'Selamat datang di Taiwan, Pulau Harta yang indah, mari kita jelajahi bersama…',
    'brand.layout.voice.yes.2':
      'Sepasang Ketupa flavipes membutuhkan enam kilometer aliran sungai agar bisa bertahan hidup.',
    'brand.layout.voice.no.2':
      'Terus berbenah demi membangun ekosistem pengetahuan yang lebih baik.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Setiap kutipan mendapat satu tingkat dan setiap artikel mendapat skor sumber. Tingkat ditandai sekaligus dengan warna, simbol, dan teks, supaya tetap terbaca bila salah satunya hilang.',
    'brand.sources.grades.title': 'Empat tingkat',
    'brand.sources.grades.desc':
      'Satu keluarga hijau dari gelap ke terang, supaya pembaca buta warna tetap bisa membedakan tingkat lewat terang-gelapnya. Teks selalu berwarna tinta dan lolos WCAG AA. Definisinya mengikuti tabel di SOURCES.md.',
    'brand.sources.col.sample': 'Contoh',
    'brand.sources.col.glyph': 'Simbol',
    'brand.sources.col.color': 'Warna (terang / gelap)',
    'brand.sources.col.def': 'Definisi',
    'brand.sources.glyph.h': 'Tiga batang penuh',
    'brand.sources.glyph.m': 'Dua batang penuh',
    'brand.sources.glyph.l': 'Satu batang penuh',
    'brand.sources.glyph.u': 'Tiga batang kosong, garis luar putus-putus',
    'brand.sources.unrated.title': 'Beda Belum dinilai dan Rendah',
    'brand.sources.unrated.desc':
      'Rendah adalah penilaian yang sudah dibuat: blog pribadi, unggahan ulang, dan situs tanpa penanggung jawab yang jelas. Belum dinilai berarti tabel belum memuat situs itu. Untuk sementara bobotnya sama dengan Rendah, tetapi halaman tidak boleh melabelinya Rendah, jadi dipakai batang kosong dan garis putus-putus, bukan satu batang penuh.',
    'brand.sources.score.title': 'Skor sumber',
    'brand.sources.score.desc':
      'Kotak ringkasan menonjolkan skor; batang di sebelahnya menunjukkan komposisi, dan "Cara sumber dinilai" terbuka menjadi satu baris per tingkat. Aturan hitung dan catatan ada di akhir dengan huruf kecil.',
    'brand.sources.score.color':
      'Skor selalu berwarna tinta dan tidak berganti warna menurut rentang. Skor merangkum komposisi; merah, kuning, dan hijau akan terbaca sebagai vonis. Untuk tahu asal angkanya, lihat batangnya.',
    'brand.sources.use.title': 'Penggunaan',
    'brand.sources.use.1':
      'Daftar referensi: satu label berbingkai di awal setiap catatan kaki.',
    'brand.sources.use.2':
      'Kotak ringkasan: angka tanpa bingkai di samping batang, label berbingkai di keterangan.',
    'brand.sources.use.3':
      'Kartu catatan kaki saat diarahkan: label pindah ke baris teratas kartu, judul sumber tetap utuh.',
    'brand.sources.use.code.before': 'Ketiganya memanggil komponen yang sama, ',
    'brand.sources.use.code.after': '; jangan menulis label secara manual.',
    'brand.sources.dont.title': 'Jangan begini',
    'brand.sources.dont.color.title': 'Hanya warna',
    'brand.sources.dont.color.desc':
      'Tanpa simbol dan teks, pembaca buta warna tidak bisa membedakan tingkat.',
    'brand.sources.dont.traffic.title': 'Skor berwarna lampu lalu lintas',
    'brand.sources.dont.traffic.desc':
      'Skor merangkum komposisi; mewarnainya terbaca sebagai vonis.',
    'brand.sources.dont.bare.title': 'Teks polos menempel di judul',
    'brand.sources.dont.bare.desc':
      'Tampilkan tingkat dengan komponen supaya kartu catatan kaki bisa memindahkannya.',
    'brand.sources.dont.alarm.title':
      'Rendah atau Belum dinilai sebagai peringatan',
    'brand.sources.dont.alarm.desc':
      'Rendah adalah jenis sumber dan Belum dinilai belum diperiksa; keduanya tidak berarti artikelnya salah.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Ubin di bawah 64 px memakai versi datar; bidang besar diserahkan kepada dinding ubin; logo dan teks selalu diletakkan di atas latar polos.',
    'brand.apps.web.title': 'Situs Web',
    'brand.apps.web.desc':
      'Ubin di kepala halaman hanya 22 px, sehingga memakai versi datar. Bidang besar di beranda diserahkan kepada dinding ubin; judul diletakkan di atas kertas di bawah dinding, tidak menimpa dinding.',
    'brand.apps.web.home.label': 'Beranda',
    'brand.apps.web.home.text':
      'Dinding ubin selebar layar, tingginya sekitar sepertiga layar pertama; judul dan tombol berada di atas kertas di bawah dinding',
    'brand.apps.web.header.label': 'Kepala halaman, ukuran sebenarnya',
    'brand.apps.web.header.text':
      'Tinggi kapital gabungan 13 px, ubin 22 px memakai versi datar; mode gelap berganti ke versi datar gelap',
    'brand.apps.web.card.label': 'Kartu artikel',
    'brand.apps.web.card.text':
      'Gambar sampul dan pita gen, tanpa ubin majolika: warna artikel itu sendiri didahulukan',
    'brand.apps.share.title': 'Berbagi',
    'brand.apps.share.desc':
      'Gambar berbagi harus membuat ubin cukup besar agar bunganya terlihat: tinggi kapital gabungan sedikitnya 38 px, ubin 64 px atau lebih, dengan versi render.',
    'brand.apps.share.og.label': 'Gambar berbagi OG',
    'brand.apps.share.og.text':
      '1200 × 630, dinding meluber hingga melewati tepi kanan',
    'brand.apps.share.spore.label': 'Unggahan media sosial (spora), persegi',
    'brand.apps.share.spore.text':
      '1080 × 1080, dinding di atas, teks di bawah',
    'brand.apps.devices.title': 'Aplikasi dan Tab Peramban',
    'brand.apps.devices.desc':
      'Ikon aplikasi adalah ubin itu seutuhnya, tanpa tambahan warna latar; tab peramban memakai versi tetap 16 px.',
    'brand.apps.devices.appLight.alt': 'Ikon aplikasi, terang',
    'brand.apps.devices.appDark.alt': 'Ikon aplikasi, gelap',
    'brand.apps.devices.homeLight': 'Layar utama, terang',
    'brand.apps.devices.homeDark': 'Layar utama, gelap',
    'brand.apps.devices.tabs.label':
      'Tab dan jenjang ukuran ikon, ukuran sebenarnya',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 versi render, 32 datar, 16 tetap',
    'brand.apps.print.title': 'Presentasi dan Cetak',
    'brand.apps.print.desc':
      'Sampul presentasi memakai dinding sebagai latar, dengan konten di atas kartu kertas; stiker dipotong mengikuti tepi luar ubin, dengan menyisakan bingkai putih.',
    'brand.apps.print.slide.label': 'Sampul presentasi',
    'brand.apps.print.stickerLight.alt': 'Stiker, terang',
    'brand.apps.print.stickerDark.alt': 'Stiker, gelap',
    'brand.apps.print.sticker.label': 'Stiker',
    'brand.apps.print.sticker.text':
      'Dipotong mengikuti tepi ubin, bingkai putih 3 mm',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'Konten berlisensi CC BY-SA 4.0, kode berlisensi MIT, dan aset identitas juga terbuka; nama Taiwan.md perlu izin terlebih dahulu.',
    'brand.use.rights.title': 'Siapa Boleh Memakai dan Bagaimana',
    'brand.use.free.title': 'Tidak perlu bertanya',
    'brand.use.free.1':
      'Menyebut Taiwan.md dalam liputan, ulasan, pengajaran, atau penelitian',
    'brand.use.free.2':
      'Tombol, lencana, dan slide presentasi yang menautkan ke taiwan.md',
    'brand.use.free.3': 'Memakai berkas di bagian Unduhan apa adanya',
    'brand.use.free.4': 'Ikon garis (MIT)',
    'brand.use.credit.title': 'Cantumkan sumber',
    'brand.use.credit.1':
      'Situs fork yang memakai kembali tata letak, ikon, atau cara menghasilkan baris topografi',
    'brand.use.credit.2':
      'Tulis "Built on Taiwan.md" di kaki halaman atau README, dengan tautan kembali',
    'brand.use.ask.title': 'Tanyakan dulu',
    'brand.use.ask.1': 'Menyiratkan status resmi, dukungan, atau kemitraan',
    'brand.use.ask.2':
      'Barang dagangan, penggalangan dana, pemilu, atau kampanye politik',
    'brand.use.ask.3': 'Versi yang diubah tetapi masih memakai nama Taiwan.md',
    'brand.use.ask.4':
      'Memakai generator ubin atau gambar ubin di luar Taiwan.md, termasuk situs fork dan produk komersial',
    'brand.use.ask.tile.before':
      'Generator ubin dan gambar ubin: terlebih dahulu hubungi pembuatnya, Che-Yu Wu, melalui',
    'brand.use.ask.tile.after': '(lisensi: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Nama Taiwan.md dan penggunaan merek lainnya:',
    'brand.use.forkbar.title': 'Bilah Atribusi Fork',
    'brand.use.forkbar.desc':
      'Untuk situs fork, diletakkan di bagian paling atas atau di kaki halaman. Jika ingin membuat logo sendiri dengan generator ubin, mintalah izin pembuatnya, Che-Yu Wu, terlebih dahulu (cheyuwu.com).',
    'brand.use.forkbar.before':
      'Japan.md memakai arsitektur basis pengetahuan sumber terbuka',
    'brand.use.forkbar.after': 'sebagai fondasinya',
    'brand.use.misuse.title': 'Penggunaan yang Salah',
    'brand.use.misuse.glaze.title': 'Glasir di luar palet',
    'brand.use.misuse.glaze.desc':
      'Glasir hanya dipilih dari dua setelan dan delapan glasir dalam tata bahasa.',
    'brand.use.misuse.stretch.title': 'Ditarik melebar atau dipipihkan',
    'brand.use.misuse.stretch.desc': 'Ubin majolika berbentuk persegi.',
    'brand.use.misuse.rotate.title': 'Diputar',
    'brand.use.misuse.rotate.desc': 'Pulau selalu menghadap utara ke atas.',
    'brand.use.misuse.dark.title': 'Setelan terang di latar gelap',
    'brand.use.misuse.dark.desc':
      'Dasar ubin hijau botol kehilangan tepinya di latar gelap; di latar gelap gunakan setelan gelap.',
    'brand.use.misuse.flat.title': 'Versi datar dalam ukuran besar',
    'brand.use.misuse.flat.desc':
      'Versi datar hanya untuk 32 px ke bawah; 64 px ke atas memakai versi render.',
    'brand.use.misuse.crop.title': 'Memotong bunga di keempat sudut',
    'brand.use.misuse.crop.desc':
      'Setiap sudut adalah seperempat bunga; jika dipotong, ubin tidak lagi bisa disusun menjadi dinding.',
    'brand.use.misuse.flag.title': 'Bendera negara sebagai pengganti logo',
    'brand.use.misuse.flag.desc':
      'Taiwan.md bukan pemerintah dan bukan partai politik.',
    'brand.use.misuse.photo.title': 'Diletakkan langsung di atas foto',
    'brand.use.misuse.photo.desc':
      'Letakkan ubin di atas latar polos, dengan ruang bebas di sekelilingnya.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'Berkas bawaan yang diberikan ke pihak luar adalah dua PNG, "Logo, terang" dan "Logo, gelap". Berkas vektor tidak memiliki tekstur glasir dan dipakai untuk cetak serta pemotongan.',
    'brand.downloads.render.title': 'Logo, versi render',
    'brand.downloads.render.note':
      'Gunakan set ini untuk 64 px ke atas, PNG berlatar transparan.',
    'brand.downloads.render.light': 'Logo, terang {n}',
    'brand.downloads.render.dark': 'Logo, gelap {n}',
    'brand.downloads.vector.title': 'Logo, vektor',
    'brand.downloads.vector.note':
      'Untuk cetak dan pemotongan laser; tanpa tekstur glasir.',
    'brand.downloads.vector.light': 'Vektor, terang',
    'brand.downloads.vector.dark': 'Vektor, gelap',
    'brand.downloads.vector.mono': 'Vektor, satu warna',
    'brand.downloads.vector.wordmark': 'Logotipe',
    'brand.downloads.small.title': 'Ukuran kecil',
    'brand.downloads.small.note': '32 px datar, 16 px versi tetap.',
    'brand.downloads.small.light': '{n} px, terang',
    'brand.downloads.small.dark': '{n} px, gelap',
    'brand.downloads.wall.title': 'Dinding ubin dan warna',
    'brand.downloads.wall.wall': 'Dinding ubin 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Token warna glasir',
    'brand.downloads.wall.uiTokens': 'Token warna antarmuka',
    'brand.downloads.ridge.title': 'Baris topografi',
    'brand.downloads.ridge.note':
      'Elemen grafis, untuk halaman data dan halaman peta. Logo Pulau Baris v2 sudah tidak dipakai.',
    'brand.downloads.ridge.light': 'Baris topografi, latar terang',
    'brand.downloads.ridge.dark': 'Baris topografi, latar gelap',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'Logo diganti menjadi ubin majolika: pulau utama Taiwan ditanamkan di tengah, pola retak seribu tiga warna, seperempat bunga mawar di setiap sudut. Ditambahkan dua setelan glasir, visual utama yang dapat berubah, dan dinding ubin; gambar render dibakar terlebih dahulu sebelum dimuat ke halaman. Logo Pulau Baris dihentikan dan disimpan sebagai elemen grafis (baris topografi).',
    'brand.colophon.v2_2':
      'Logotipe diganti ke satu keluarga Newsreader, subjudul bahasa Tionghoa ke Source Han Sans, logo menjadi {n} baris.',
    'brand.colophon.v2_0':
      'Logo Pulau Baris, token warna untuk dua mode, ikon garis, panduan ini.',
    'brand.colophon.v1_0':
      'Logo di kepala halaman untuk pertama kalinya dipisahkan menjadi aset yang dapat diserahkan.',
    'brand.colophon.credits.before':
      'Metode merujuk pada sistem identitas basis pengetahuan ICID Universitas Nasional Cheng Kung (NCKU) dan panduan identitas CHEYUWU 2023. Riset desain: ',
    'brand.colophon.credits.mid': '. Kode sumber dan lisensi fon: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'Dasar glasir',
    'brand.data.role.tile-island': 'Badan pulau',
    'brand.data.role.tile-island2': 'Warna kedua pulau',
    'brand.data.role.tile-petal': 'Kelopak',
    'brand.data.role.tile-petal2': 'Lingkar luar pusat bunga',
    'brand.data.role.tile-core': 'Pusat bunga',
    'brand.data.role.tile-leaf': 'Daun',
    'brand.data.role.tile-line': 'Garis timbul',
    'brand.data.corner.rose': 'mawar',
    'brand.data.corner.fan': 'kipas bundar',
    'brand.data.corner.round-petal': 'kelopak bundar',
    'brand.data.corner.cross-leaf': 'daun silang',
    'brand.data.fill.two-tone': 'dua warna',
    'brand.data.fill.scale': 'sisik',
    'brand.data.fill.vein': 'urat',
    'brand.data.fill.crackle': 'retak',
    'brand.data.glaze.mark-light': 'Logo, terang',
    'brand.data.glaze.mark-dark': 'Logo, gelap',
    'brand.data.glaze.magpie': 'Murai Biru',
    'brand.data.glaze.brick': 'Bata Merah',
    'brand.data.glaze.bougainvillea': 'Bugenvil',
    'brand.data.glaze.acacia': 'Akasia',
    'brand.data.glaze.cream': 'Kuning Krem',
    'brand.data.glaze.chinaberry': 'Mindi',
    'brand.data.motif.history': 'Gulungan naskah',
    'brand.data.motif.geography': 'Garis kontur (gunung)',
    'brand.data.motif.culture': 'Kelenteng',
    'brand.data.motif.food': 'Nanas, persik, pisang',
    'brand.data.motif.art': 'Palet',
    'brand.data.motif.music': 'Yueqin (kecapi bulan)',
    'brand.data.motif.technology': 'Cip, anggrek bulan',
    'brand.data.motif.nature': 'Lili Taiwan',
    'brand.data.motif.people': 'Relief wajah dari samping',
    'brand.data.motif.society': 'Orang membentuk lingkaran',
    'brand.data.motif.economy': 'Koin kuno',
    'brand.data.motif.lifestyle': 'Skuter',
    'brand.data.motif.politics': 'Kotak suara',
    'brand.data.datacolor.formosan-green': 'Hijau Formosa',
    'brand.data.datacolor.magpie-blue': 'Biru Murai',
    'brand.data.datacolor.bougainvillea': 'Bugenvil',
    'brand.data.datacolor.acacia-green': 'Hijau Akasia',
    'brand.data.datacolor.chinaberry-purple': 'Ungu Mindi',
    'brand.data.datacolor.brick-orange': 'Oranye Bata',
  },
} as const;
