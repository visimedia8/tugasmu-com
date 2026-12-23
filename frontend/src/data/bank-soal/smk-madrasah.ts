import type { BankSoalPack } from './types';

const UPDATED_AT = '2026-12-23T00:00:00.000Z';

export const SMK_MADRASAH_PACKS: BankSoalPack[] = [
  {
    slug: 'jurnal-umum-akuntansi-kelas-10',
    jenjang: 'smk',
    jenjangLabel: 'SMK',
    kelas: '10',
    mapel: 'Akuntansi',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Jurnal Umum Akuntansi SMK',
    title: 'Latihan Soal Jurnal Umum Akuntansi Kelas 10 SMK & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan jurnal umum akuntansi SMK opsi A-E: saldo normal debit kredit, setoran modal, beban, pendapatan, dan prive.',
    targetKeyword: 'latihan soal jurnal umum akuntansi SMK',
    directAnswer:
      'Paket 10 soal latihan jurnal umum akuntansi SMK ini berisi pilihan ganda A–E yang melatih mekanisme debit dan kredit perusahaan jasa. Materi mencakup saldo normal akun (aset, liabilitas, ekuitas, pendapatan, beban), pencatatan setoran modal, pembelian peralatan tunai/kredit, pembayaran beban, serta penarikan prive.',
    proseSections: [
      {
        heading: 'Rumus Cepat Saldo Normal Debit dan Kredit',
        paragraphs: [
          'Agar tidak pernah terbalik saat menjurnal, ingat aturan lima jari: Aset (Harta) dan Beban bertambah di sebelah Debit. Sementara Liabilitas (Utang), Ekuitas (Modal), dan Pendapatan bertambah di sebelah Kredit.',
          'Jika terjadi kebalikan (misalnya kas berkurang untuk membayar sewa), otomatis posisi kas dicatat di sebelah Kredit dan beban sewa dicatat di sebelah Debit.',
        ],
      },
      {
        heading: 'Kesalahan Umum Siswa SMK Saat Membuat Jurnal Umum',
        paragraphs: [
          'Jebakan yang sering terjadi adalah tertukar antara pembelian "secara tunai" (mengurangi Kas) dengan "secara kredit" (menambah Utang Usaha). Selain itu, jangan lupa total kolom Debit dan Kredit di setiap transaksi harus selalu seimbang (balance).',
          'Kerjakan 10 soal di atas dan periksa analisis jurnal di pembahasannya.',
        ],
      },
    ],
    tableIntro: 'Ringkasan aturan saldo normal akun pada 10 soal jurnal umum akuntansi:',
    summaryTable: [
      { indikator: 'Aset (Kas, Piutang, Peralatan)', konsep: 'Bertambah Debit | Berkurang Kredit', level: 'C2 (Memahami)' },
      { indikator: 'Liabilitas (Utang Usaha)', konsep: 'Bertambah Kredit | Berkurang Debit', level: 'C2 (Memahami)' },
      { indikator: 'Ekuitas (Modal) & Pendapatan', konsep: 'Bertambah Kredit | Berkurang Debit', level: 'C3 (Menerapkan)' },
      { indikator: 'Beban & Prive', konsep: 'Bertambah Debit | Berkurang Kredit', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Saldo normal untuk akun Aset (seperti Kas dan Peralatan) berada di sebelah...', options: { A: 'Kredit', B: 'Debit', C: 'Saldo nol', D: 'Laba rugi', E: 'Neraca saja' }, answer: 'B', explanation: 'Kelompok aset bertambah di sebelah Debit.' },
      { no: 2, type: 'pilgan', question: 'Pemilik menyetor uang tunai Rp10.000.000 sebagai modal awal. Jurnal yang benar adalah...', options: { A: 'Modal (D), Kas (K)', B: 'Kas (D), Modal (K)', C: 'Kas (D), Utang (K)', D: 'Beban (D), Kas (K)', E: 'Prive (D), Kas (K)' }, answer: 'B', explanation: 'Kas bertambah di Debit dan Modal bertambah di Kredit.' },
      { no: 3, type: 'pilgan', question: 'Perusahaan membeli perlengkapan kantor secara tunai Rp500.000. Jurnalnya adalah...', options: { A: 'Perlengkapan (D), Kas (K)', B: 'Kas (D), Perlengkapan (K)', C: 'Perlengkapan (D), Utang Usaha (K)', D: 'Beban (D), Utang (K)', E: 'Modal (D), Kas (K)' }, answer: 'A', explanation: 'Perlengkapan bertambah (Debit) dan Kas berkurang (Kredit).' },
      { no: 4, type: 'pilgan', question: 'Pembelian peralatan kantor secara kredit akan dicatat...', options: { A: 'Peralatan (D), Kas (K)', B: 'Peralatan (D), Utang Usaha (K)', C: 'Utang Usaha (D), Peralatan (K)', D: 'Kas (D), Peralatan (K)', E: 'Beban (D), Kas (K)' }, answer: 'B', explanation: 'Peralatan bertambah (Debit) dan Utang Usaha bertambah (Kredit).' },
      { no: 5, type: 'pilgan', question: 'Perusahaan membayar beban listrik sebesar Rp300.000 tunai. Jurnalnya adalah...', options: { A: 'Kas (D), Beban Listrik (K)', B: 'Beban Listrik (D), Kas (K)', C: 'Beban Listrik (D), Utang (K)', D: 'Modal (D), Kas (K)', E: 'Prive (D), Kas (K)' }, answer: 'B', explanation: 'Beban bertambah di Debit dan Kas berkurang di Kredit.' },
      { no: 6, type: 'pilgan', question: 'Diterima pendapatan jasa secara tunai Rp2.000.000. Akun yang dikredit adalah...', options: { A: 'Kas', B: 'Modal', C: 'Pendapatan Jasa', D: 'Piutang', E: 'Beban' }, answer: 'C', explanation: 'Kas bertambah di Debit, sedangkan Pendapatan Jasa bertambah di Kredit.' },
      { no: 7, type: 'pilgan', question: 'Saldo normal akun Utang Usaha berada di sebelah...', options: { A: 'Debit', B: 'Kredit', C: 'Prive', D: 'Beban', E: 'Kas' }, answer: 'B', explanation: 'Utang (liabilitas) bertambah di sebelah Kredit.' },
      { no: 8, type: 'pilgan', question: 'Pemilik mengambil uang perusahaan Rp400.000 untuk keperluan pribadi. Akun yang didebit adalah...', options: { A: 'Kas', B: 'Prive', C: 'Pendapatan', D: 'Utang', E: 'Peralatan' }, answer: 'B', explanation: 'Pengambilan pribadi pemilik dicatat pada Prive di sebelah Debit.' },
      { no: 9, type: 'pilgan', question: 'Perusahaan melunasi utang usaha Rp1.000.000 secara tunai. Jurnalnya adalah...', options: { A: 'Kas (D), Utang Usaha (K)', B: 'Utang Usaha (D), Kas (K)', C: 'Utang Usaha (D), Modal (K)', D: 'Beban (D), Kas (K)', E: 'Piutang (D), Kas (K)' }, answer: 'B', explanation: 'Utang berkurang (Debit) dan Kas berkurang (Kredit).' },
      { no: 10, type: 'pilgan', question: 'Dalam setiap pencatatan jurnal umum, jumlah sisi Debit dan Kredit harus...', options: { A: 'Debit lebih besar', B: 'Kredit lebih besar', C: 'Selalu seimbang (sama)', D: 'Selalu nol', E: 'Tidak perlu sama' }, answer: 'C', explanation: 'Prinsip double-entry bookkeeping mewajibkan Debit = Kredit.' },
    ],
    faqs: [
      { question: 'Apa beda perlengkapan dan peralatan dalam akuntansi?', answer: 'Perlengkapan habis pakai (kertas, tinta), sedangkan peralatan berumur panjang dan bisa dipakai berulang (komputer, meja).' },
      { question: 'Apakah akun Prive mengurangi Modal?', answer: 'Ya, pengambilan pribadi pemilik (prive) pada akhirnya mengurangi saldo ekuitas/modal.' },
      { question: 'Ada tool bantu jurnal akuntansi di TugasMu?', answer: 'Ya! Kamu bisa coba Akuntansi Solver di menu Tools untuk simulasi transaksi lainnya.' },
    ],
    relatedKamusSlugs: [{ slug: 'biaya-peluang', label: 'Biaya Peluang' }, { slug: 'inflasi', label: 'Inflasi' }],
    relatedBlogCategory: 'ips',
    relatedBlogLabel: 'IPS & Ekonomi',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'jaringan-dasar-tkj-kelas-10',
    jenjang: 'smk',
    jenjangLabel: 'SMK',
    kelas: '10',
    mapel: 'Kejuruan TKJ',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Jaringan Dasar TKJ SMK',
    title: 'Soal Latihan Jaringan Dasar TKJ Kelas 10 SMK & Kunci Jawaban | TugasMu',
    description:
      'Kerjakan 10 soal latihan jaringan dasar TKJ kelas 10 SMK opsi A-E: LAN/WAN, IP Address, kabel UTP, topologi, dan perangkat jaringan.',
    targetKeyword: 'soal latihan jaringan dasar TKJ SMK',
    directAnswer:
      'Paket 10 soal latihan jaringan dasar TKJ kelas 10 SMK ini memuat pilihan ganda A–E seputar jenis jaringan (LAN, MAN, WAN), fungsi perangkat (router, switch, modem), topologi jaringan, pengkabelan UTP (straight dan cross), serta konsep dasar alamat IPv4.',
    proseSections: [
      {
        heading: 'Fungsi Perangkat Inti dalam Jaringan Komputer',
        paragraphs: [
          'Di ruang lab TKJ, tiga perangkat paling sering dijumpai adalah switch, router, dan access point. Switch menghubungkan banyak komputer dalam satu jaringan lokal (LAN) memakai alamat MAC. Router menghubungkan dua jaringan yang berbeda segmen atau menuju internet menggunakan alamat IP.',
          'Sementara access point memancarkan sinyal Wi-Fi agar perangkat nirkabel seperti laptop dan HP bisa terhubung ke jaringan lokal.',
        ],
      },
      {
        heading: 'Kabel UTP Straight vs Crossover',
        paragraphs: [
          'Kabel straight dipakai untuk menghubungkan perangkat yang berbeda jenis (contoh: PC ke Switch atau Switch ke Router). Kabel crossover dipakai untuk perangkat yang sama jenisnya (PC ke PC atau Switch ke Switch pada perangkat lama tanpa auto-MDIX).',
          'Kerjakan 10 soal di atas untuk menguji kesiapanmu sebelum ujian teori atau praktik lab.',
        ],
      },
    ],
    tableIntro: 'Daftar topik kejuruan TKJ yang tercakup pada paket soal ini:',
    summaryTable: [
      { indikator: 'Membedakan cakupan LAN, MAN, WAN', konsep: 'Ruang lingkup geografis jaringan', level: 'C2 (Memahami)' },
      { indikator: 'Menentukan fungsi switch, router, AP', konsep: 'Layer 2 (MAC) vs Layer 3 (IP)', level: 'C3 (Menerapkan)' },
      { indikator: 'Mengidentifikasi topologi jaringan', konsep: 'Star, Bus, Ring, Mesh', level: 'C2 (Memahami)' },
      { indikator: 'Dasar IPv4 & pengkabelan UTP', konsep: '32-bit, straight vs cross', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Jaringan komputer yang mencakup area satu gedung atau laboratorium sekolah disebut...', options: { A: 'LAN', B: 'MAN', C: 'WAN', D: 'PAN', E: 'VPN' }, answer: 'A', explanation: 'LAN (Local Area Network) melayani area lokal kecil seperti satu ruangan atau gedung.' },
      { no: 2, type: 'pilgan', question: 'Perangkat yang berfungsi menghubungkan dua jaringan berbeda segmen dan meneruskan paket IP adalah...', options: { A: 'Hub', B: 'Switch', C: 'Router', D: 'Repeater', E: 'Konektor RJ-45' }, answer: 'C', explanation: 'Router bekerja di Layer 3 (Network) untuk merutekan lalu lintas antar jaringan.' },
      { no: 3, type: 'pilgan', question: 'Topologi jaringan yang menggunakan satu perangkat pusat (switch) sebagai titik kumpul seluruh komputer adalah...', options: { A: 'Bus', B: 'Ring', C: 'Star', D: 'Tree saja', E: 'Point-to-point' }, answer: 'C', explanation: 'Topologi Star paling umum dipakai karena mudah dikelola jika salah satu kabel putus.' },
      { no: 4, type: 'pilgan', question: 'Kabel UTP dengan konektor RJ-45 standar untuk menghubungkan PC ke Switch adalah tipe...', options: { A: 'Straight-through', B: 'Crossover', C: 'Rollover', D: 'Coaxial', E: 'Fiber optic' }, answer: 'A', explanation: 'Perangkat berbeda jenis (PC ke Switch) menggunakan susunan kabel straight-through.' },
      { no: 5, type: 'pilgan', question: 'Alamat IP versi 4 (IPv4) memiliki panjang total sebesar...', options: { A: '16 bit', B: '32 bit', C: '48 bit', D: '64 bit', E: '128 bit' }, answer: 'B', explanation: 'IPv4 terdiri dari 4 oktet × 8 bit = 32 bit.' },
      { no: 6, type: 'pilgan', question: 'Perintah di Command Prompt untuk menguji konektivitas ke sebuah alamat IP adalah...', options: { A: 'ipconfig', B: 'ping', C: 'dir', D: 'cls', E: 'mkdir' }, answer: 'B', explanation: 'Perintah ping mengirim paket ICMP untuk mengecek apakah host tujuan merespons.' },
      { no: 7, type: 'pilgan', question: 'Berikut ini yang merupakan alamat IP kelas C standar adalah...', options: { A: '10.0.0.1', B: '127.0.0.1', C: '172.16.0.1', D: '192.168.1.1', E: '224.0.0.1' }, answer: 'D', explanation: 'Oktet pertama kelas C berada pada rentang 192–223.' },
      { no: 8, type: 'pilgan', question: 'Layanan jaringan yang otomatis memberikan alamat IP kepada klien adalah...', options: { A: 'DNS', B: 'DHCP', C: 'HTTP', D: 'FTP', E: 'SMTP' }, answer: 'B', explanation: 'DHCP (Dynamic Host Configuration Protocol) membagi IP secara otomatis.' },
      { no: 9, type: 'pilgan', question: 'Protokol yang bertugas menerjemahkan nama domain (misal tugasmu.com) menjadi alamat IP adalah...', options: { A: 'DNS', B: 'DHCP', C: 'SSH', D: 'Telnet', E: 'ICMP' }, answer: 'A', explanation: 'DNS (Domain Name System) bertindak sebagai buku telepon internet.' },
      { no: 10, type: 'pilgan', question: 'Alat yang digunakan untuk memasang konektor RJ-45 ke kabel UTP disebut...', options: { A: 'Tang potong', B: 'Crimping tool', C: 'Obeng plus', D: 'Multimeter', E: 'Solder' }, answer: 'B', explanation: 'Crimping tool dipakai menjepit pin RJ-45 ke ujung kabel UTP.' },
    ],
    faqs: [
      { question: 'Apa beda subnet mask default kelas C?', answer: 'Subnet mask default IP kelas C adalah 255.255.255.0 (/24).' },
      { question: 'Kenapa kabel fiber optic lebih cepat dari UTP?', answer: 'Karena fiber optic mentransmisikan data menggunakan pulsa cahaya yang minim gangguan elektromagnetik.' },
      { question: 'Bisa dijadikan bahan kuis SMK?', answer: 'Bisa, klik Duplikat & Edit di Studio untuk langsung share link ke kelas.' },
    ],
    relatedKamusSlugs: [{ slug: 'statistika', label: 'Statistika' }, { slug: 'probabilitas', label: 'Probabilitas' }],
    relatedBlogCategory: 'informatika',
    relatedBlogLabel: 'Informatika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'ilmu-tajwid-nun-mati-tanwin',
    jenjang: 'madrasah',
    jenjangLabel: 'Madrasah',
    kelas: '7',
    mapel: 'Tajwid / Quran Hadis',
    kurikulum: 'Kurikulum Madrasah',
    h1: 'Latihan Soal Tajwid Nun Mati & Tanwin',
    title: 'Latihan Soal Tajwid Nun Mati & Tanwin (MTs/Madrasah) | TugasMu',
    description:
      'Kerjakan 10 soal latihan ilmu tajwid hukum nun mati dan tanwin: idzhar halqi, idgham bighunnah, bilaghunnah, iqlab, dan ikhfa haqiqi.',
    targetKeyword: 'latihan soal tajwid nun mati dan tanwin',
    directAnswer:
      'Paket 10 soal latihan ilmu tajwid hukum nun mati dan tanwin ini dirancang untuk siswa MTs, Madrasah, dan santri. Materi mencakup 5 hukum dasar: Idzhar Halqi, Idgham Bighunnah, Idgham Bilaghunnah, Iqlab, dan Ikhfa Haqiqi beserta huruf-hurufnya lengkap dengan pembahasan.',
    proseSections: [
      {
        heading: 'Lima Hukum Nun Mati dan Tanwin yang Wajib Dikuasai',
        paragraphs: [
          'Ketika nun sukun (نْ) atau tanwin bertemu huruf hijaiyah, bacaannya terbagi menjadi 5 hukum utama. Idzhar Halqi (dibaca jelas) punya 6 huruf tenggorokan. Idgham Bighunnah (melebur dengan dengung) punya 4 huruf: ي ن م و.',
          'Idgham Bilaghunnah (melebur tanpa dengung) punya 2 huruf: ل ر. Iqlab (berubah menjadi mim dengung) hanya punya 1 huruf: ب. Sisa 15 huruf lainnya masuk ke hukum Ikhfa Haqiqi (dibaca samar-samar disertai dengung).',
        ],
      },
      {
        heading: 'Tips Cepat Menjawab Soal Tajwid Tanpa Keliru',
        paragraphs: [
          'Hafalkan saja yang paling sedikit dulu: Iqlab (1 huruf: Ba), Bilaghunnah (2 huruf: Lam, Ra), Bighunnah (4 huruf: Yanmu), dan Idzhar (6 huruf tenggorokan). Jika hurufnya tidak ada di keempat kelompok itu, otomatis jawabannya Ikhfa Haqiqi.',
          'Uji pemahamanmu lewat 10 soal di atas.',
        ],
      },
    ],
    tableIntro: 'Ringkasan 5 hukum nun mati dan tanwin yang diujikan:',
    summaryTable: [
      { indikator: 'Idzhar Halqi (jelas tanpa dengung)', konsep: '6 huruf: ء ه ع ح غ خ', level: 'C2 (Memahami)' },
      { indikator: 'Idgham Bighunnah (lebur + dengung)', konsep: '4 huruf: ي ن م و (yanmu)', level: 'C2 (Memahami)' },
      { indikator: 'Idgham Bilaghunnah (lebur tanpa dengung)', konsep: '2 huruf: ل ر', level: 'C2 (Memahami)' },
      { indikator: 'Iqlab & Ikhfa Haqiqi', konsep: 'Iqlab: ب | Ikhfa: 15 huruf sisa', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Jumlah hukum bacaan nun mati dan tanwin ada...', options: { A: '3', B: '4', C: '5', D: '6' }, answer: 'C', explanation: 'Terdiri dari Idzhar Halqi, Idgham Bighunnah, Idgham Bilaghunnah, Iqlab, dan Ikhfa Haqiqi.' },
      { no: 2, type: 'pilgan', question: 'Arti kata "Idzhar" dalam ilmu tajwid adalah...', options: { A: 'Samar-samar', B: 'Memasukkan / melebur', C: 'Jelas / terang', D: 'Membalik' }, answer: 'C', explanation: 'Idzhar berarti membaca nun mati atau tanwin secara jelas tanpa dengung.' },
      { no: 3, type: 'pilgan', question: 'Huruf Iqlab hanya ada satu, yaitu...', options: { A: 'م', B: 'ب', C: 'ن', D: 'ل' }, answer: 'B', explanation: 'Iqlab terjadi saat nun mati/tanwin bertemu huruf Ba (ب).' },
      { no: 4, type: 'pilgan', question: 'Huruf-huruf Idgham Bighunnah disingkat menjadi...', options: { A: 'ل ر', B: 'ي ن م و', C: 'ب ج د', D: 'أ ح خ' }, answer: 'B', explanation: 'Keempat hurufnya tergabung dalam kata "Yanmu" (ي ن م و).' },
      { no: 5, type: 'pilgan', question: 'Huruf Idgham Bilaghunnah adalah...', options: { A: 'ل dan ر', B: 'م dan و', C: 'ع dan غ', D: 'ت dan ث' }, answer: 'A', explanation: 'Bilaghunnah berarti tanpa dengung, hanya untuk huruf Lam (ل) dan Ra (ر).' },
      { no: 6, type: 'pilgan', question: 'Jumlah huruf Ikhfa Haqiqi adalah...', options: { A: '6 huruf', B: '10 huruf', C: '15 huruf', D: '28 huruf' }, answer: 'C', explanation: 'Terdapat 15 huruf yang menyebabkan bacaan ikhfa (samar-samar).' },
      { no: 7, type: 'pilgan', question: 'Apabila nun mati bertemu huruf ه (Ha), hukum bacaannya adalah...', options: { A: 'Idzhar Halqi', B: 'Ikhfa Haqiqi', C: 'Iqlab', D: 'Idgham Bighunnah' }, answer: 'A', explanation: 'Ha (ه) adalah salah satu huruf tenggorokan sehingga dibaca Idzhar Halqi.' },
      { no: 8, type: 'pilgan', question: 'Cara membaca hukum Iqlab adalah...', options: { A: 'Dibaca jelas tanpa dengung', B: 'Bunyi nun diubah menjadi mim disertai dengung', C: 'Dihilangkan seluruhnya', D: 'Dipanjangkan 6 harakat' }, answer: 'B', explanation: 'Iqlab berarti membalik bunyi nun mati/tanwin menjadi mim (م) dengan dengung.' },
      { no: 9, type: 'pilgan', question: 'Huruf berikut ini yang termasuk huruf Ikhfa Haqiqi adalah...', options: { A: 'ب', B: 'ل', C: 'ف', D: 'ع' }, answer: 'C', explanation: 'Fa (ف) bukan huruf idzhar, idgham, maupun iqlab, sehingga masuk ke ikhfa.' },
      { no: 10, type: 'pilgan', question: 'Idgham yang dibaca melebur TANPA dengung disebut...', options: { A: 'Idgham Bighunnah', B: 'Idgham Bilaghunnah', C: 'Idzhar Syafawi', D: 'Ikhfa Syafawi' }, answer: 'B', explanation: '"Bila" artinya tanpa, dan "ghunnah" artinya dengung.' },
    ],
    faqs: [
      { question: 'Kenapa disebut Idzhar Halqi?', answer: 'Karena keenam hurufnya keluar dari tenggorokan (halq).' },
      { question: 'Ada alat belajar Tajwid di TugasMu?', answer: 'Ya! Cek tool Ilmu Tajwid & Tahsin di menu Madrasah & Pesantren.' },
      { question: 'Bisa dipakai untuk kuis santri TPQ/MTs?', answer: 'Bisa, klik Duplikat & Edit di Studio untuk langsung share link WA.' },
    ],
    relatedKamusSlugs: [{ slug: 'integritas-akademik', label: 'Integritas Akademik' }],
    relatedBlogCategory: 'ujian',
    relatedBlogLabel: 'Persiapan Ujian',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'nahwu-mubtada-khobar',
    jenjang: 'madrasah',
    jenjangLabel: 'Madrasah',
    kelas: '8',
    mapel: 'Bahasa Arab / Nahwu',
    kurikulum: 'Kurikulum Madrasah',
    h1: 'Soal Latihan Nahwu Mubtada & Khobar',
    title: 'Soal Latihan Nahwu Mubtada dan Khobar & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan ilmu nahwu dasar: pengertian mubtada dan khobar, hukum irob rafa, kesesuaian mudzakkar/muannats, dan mufrad/jamak.',
    targetKeyword: 'soal latihan mubtada khobar nahwu',
    directAnswer:
      'Paket 10 soal latihan ilmu nahwu tentang Mubtada dan Khobar ini disusun untuk siswa MTs, MA, dan santri pemula. Materi meliputi definisi jumlah ismiyah, hukum i\'rob rafa pada mubtada dan khobar, syarat kesesuaian jenis dan jumlah, serta jenis-jenis khobar lengkap dengan pembahasannya.',
    proseSections: [
      {
        heading: 'Pengertian Mubtada dan Khobar dalam Jumlah Ismiyah',
        paragraphs: [
          'Kalimat dalam bahasa Arab yang diawali isim (kata benda) disebut Jumlah Ismiyah. Dua tiang utamanya adalah Mubtada (pokok kalimat/subjek yang berada di awal) dan Khobar (penjelas/predikat yang menyempurnakan makna kalimat).',
          'Keduanya wajib ber-i\'rob rafa (tanda aslinya dhommah untuk isim mufrad). Tanpa khobar, kalimat menjadi menggantung dan belum sempurna dipahami.',
        ],
      },
      {
        heading: 'Aturan Kesesuaian (Muthabaqah) yang Sering Diujikan',
        paragraphs: [
          'Khobar wajib mengikuti mubtada dalam dua hal: jenis (mudzakkar ikut mudzakkar, muannats ikut muannats) dan jumlah (mufrad, mutsanna, atau jamak). Selain itu, mubtada umumnya berbentuk isim ma\'rifah sedangkan khobar berbentuk nakirah.',
          'Latih penguasaan kaidah nahwu dasar kamu melalui 10 soal di atas.',
        ],
      },
    ],
    tableIntro: 'Ringkasan kaidah Nahwu pada paket soal Mubtada & Khobar:',
    summaryTable: [
      { indikator: 'Definisi Mubtada dan Khobar', konsep: 'Subjek & predikat jumlah ismiyah', level: 'C2 (Memahami)' },
      { indikator: 'Hukum i\'rob dasar', konsep: 'Keduanya wajib Rafa\' (dhommah)', level: 'C2 (Memahami)' },
      { indikator: 'Kesesuaian jenis & jumlah', konsep: 'Mudzakkar/muannats, mufrad/jamak', level: 'C3 (Menerapkan)' },
      { indikator: 'Bentuk ma\'rifah vs nakirah', konsep: 'Mubtada umumnya ber-alif lam (ال)', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Kalimat dalam bahasa Arab yang diawali oleh isim disebut...', options: { A: 'Jumlah Fi\'liyah', B: 'Jumlah Ismiyah', C: 'Syibhul Jumlah', D: 'Idhafah' }, answer: 'B', explanation: 'Jumlah Ismiyah diawali kata benda (isim), sedangkan Fi\'liyah diawali kata kerja.' },
      { no: 2, type: 'pilgan', question: 'Hukum i\'rob bagi Mubtada dan Khobar adalah...', options: { A: 'Nashab', B: 'Jar', C: 'Rafa\'', D: 'Jazm' }, answer: 'C', explanation: 'Mubtada dan khobar termasuk marfu\'atul asma (isim-isim yang wajib rafa\').' },
      { no: 3, type: 'pilgan', question: 'Tanda rafa\' asli untuk isim mufrad adalah...', options: { A: 'Fathah', B: 'Kasrah', C: 'Dhommah', D: 'Sukun' }, answer: 'C', explanation: 'Isim mufrad (tunggal) ditandai rafa\' dengan harakat dhommah.' },
      { no: 4, type: 'pilgan', question: 'Bagian kalimat yang berfungsi menyempurnakan makna mubtada disebut...', options: { A: 'Fa\'il', B: 'Maf\'ul bih', C: 'Khobar', D: 'Na\'at' }, answer: 'C', explanation: 'Khobar memberi keterangan agar kalimat menjadi bermakna sempurna.' },
      { no: 5, type: 'pilgan', question: 'Jika mubtada berbentuk muannats, maka khobarnya harus...', options: { A: 'Mudzakkar', B: 'Muannats', C: 'Selalu jamak', D: 'Selalu ber-alif lam' }, answer: 'B', explanation: 'Khobar harus sesuai (muthabaqah) jenisnya dengan mubtada.' },
      { no: 6, type: 'pilgan', question: 'Pada umumnya, mubtada berbentuk isim...', options: { A: 'Nakirah', B: 'Ma\'rifah', C: 'Fi\'il', D: 'Huruf' }, answer: 'B', explanation: 'Mubtada biasanya sudah jelas/tertentu (ma\'rifah), misalnya memakai alif lam (ال).' },
      { no: 7, type: 'pilgan', question: 'Tanda rafa\' bagi isim mutsanna (berjumlah dua) adalah...', options: { A: 'Dhommah', B: 'Alif', C: 'Wawu', D: 'Ya\'' }, answer: 'B', explanation: 'Isim mutsanna dirafa\'kan dengan huruf Alif (contoh: الطالبان).' },
      { no: 8, type: 'pilgan', question: 'Tanda rafa\' bagi jamak mudzakkar salim adalah...', options: { A: 'Dhommah', B: 'Alif', C: 'Wawu', D: 'Fathah' }, answer: 'C', explanation: 'Jamak mudzakkar salim ditandai rafa\' dengan Wawu (contoh: المسلمون).' },
      { no: 9, type: 'pilgan', question: 'Jenis khobar yang hanya terdiri dari satu kata (bukan kalimat) disebut khobar...', options: { A: 'Mufrad', B: 'Jumlah ismiyah', C: 'Jumlah fi\'liyah', D: 'Syibhul jumlah' }, answer: 'A', explanation: 'Khobar mufrad adalah khobar berupa kata tunggal (tidak berbentuk kalimat).' },
      { no: 10, type: 'pilgan', question: 'Dalam ilmu nahwu, posisi asal mubtada berada di...', options: { A: 'Akhir kalimat', B: 'Awal kalimat', C: 'Setelah huruf jar', D: 'Setelah fi\'il' }, answer: 'B', explanation: 'Secara bahasa mubtada berarti "yang dimulai", sehingga letak asalnya di awal kalimat.' },
    ],
    faqs: [
      { question: 'Apa contoh sederhana mubtada dan khobar?', answer: 'Al-kitabu jadiidun (buku itu baru): Al-kitabu adalah mubtada, jadiidun adalah khobar.' },
      { question: 'Bisa belajar Nahwu & Shorof lain di TugasMu?', answer: 'Ya! Gunakan tool Nahwu & Shorof di menu Madrasah & Pesantren.' },
      { question: 'Apakah soal ini dilengkapi kunci jawaban?', answer: 'Ya, klik Periksa Jawaban untuk langsung melihat skor dan pembahasannya.' },
    ],
    relatedKamusSlugs: [{ slug: 'kalimat-efektif', label: 'Kalimat Efektif' }],
    relatedBlogCategory: 'ujian',
    relatedBlogLabel: 'Persiapan Ujian',
    updatedAt: UPDATED_AT,
  },
];
