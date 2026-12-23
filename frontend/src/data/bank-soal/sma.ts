import type { BankSoalPack } from './types';

const UPDATED_AT = '2026-12-23T00:00:00.000Z';

export const SMA_PACKS: BankSoalPack[] = [
  {
    slug: 'persamaan-kuadrat-kelas-10',
    jenjang: 'sma',
    jenjangLabel: 'SMA',
    kelas: '10',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Persamaan Kuadrat Kelas 10',
    title: 'Soal Latihan Persamaan Kuadrat Kelas 10 SMA (A–E) & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan persamaan kuadrat kelas 10 SMA opsi A-E: pemfaktoran, rumus ABC, diskriminan, serta jumlah dan hasil kali akar.',
    targetKeyword: 'soal latihan persamaan kuadrat kelas 10',
    directAnswer:
      'Paket 10 soal latihan persamaan kuadrat kelas 10 SMA ini menggunakan format 5 pilihan jawaban (A–E) sesuai standar ujian SMA/MA. Materi meliputi pemfaktoran, penentuan jenis akar menggunakan diskriminan (D = b² − 4ac), rumus kuadrat (ABC), serta sifat jumlah dan hasil kali akar (x₁ + x₂ dan x₁·x₂) lengkap dengan pembahasannya.',
    proseSections: [
      {
        heading: 'Memahami Bentuk Umum dan Diskriminan Persamaan Kuadrat',
        paragraphs: [
          'Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0 dengan a ≠ 0. Nilai diskriminan D = b² − 4ac menentukan sifat akar tanpa harus mencari angkanya terlebih dahulu: jika D > 0 terdapat dua akar real berbeda, jika D = 0 terdapat dua akar kembar, dan jika D < 0 akarnya tidak real.',
          'Saat mengerjakan soal pilihan ganda SMA, selalu rapikan dulu persamaan ke ruas kiri sama dengan nol sebelum mengambil nilai a, b, dan c.',
        ],
      },
      {
        heading: 'Rumus Cepat Jumlah dan Hasil Kali Akar (Vieta)',
        paragraphs: [
          'Kamu tidak perlu memfaktorkan persamaan setiap saat. Untuk mencari x₁ + x₂ gunakan rumus −b/a, sedangkan untuk x₁·x₂ gunakan c/a. Rumus ini sangat sering dipakai pada soal ulangan harian maupun tes masuk perguruan tinggi.',
          'Uji penguasaanmu lewat 10 soal A–E di atas, lalu periksa langkah penyelesaiannya.',
        ],
      },
    ],
    tableIntro: 'Rangkuman indikator soal persamaan kuadrat kelas 10 SMA:',
    summaryTable: [
      { indikator: 'Menentukan akar dengan pemfaktoran & rumus ABC', konsep: 'ax² + bx + c = 0', level: 'C3 (Menerapkan)' },
      { indikator: 'Menganalisis jenis akar dari diskriminan', konsep: 'D = b² − 4ac', level: 'C4 (Menganalisis)' },
      { indikator: 'Menghitung jumlah dan hasil kali akar', konsep: 'x₁+x₂ = −b/a | x₁·x₂ = c/a', level: 'C3 (Menerapkan)' },
      { indikator: 'Menyusun persamaan kuadrat baru', konsep: 'x² − (sum)x + (prod) = 0', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Akar-akar dari persamaan kuadrat x² − 5x + 6 = 0 adalah...', options: { A: '1 dan 6', B: '2 dan 3', C: '-2 dan -3', D: '2 dan -3', E: '-1 dan 6' }, answer: 'B', explanation: 'Faktorkan: (x − 2)(x − 3) = 0, sehingga x = 2 atau x = 3.' },
      { no: 2, type: 'pilgan', question: 'Nilai diskriminan dari persamaan 2x² − 4x + 2 = 0 adalah...', options: { A: '-8', B: '0', C: '8', D: '16', E: '32' }, answer: 'B', explanation: 'D = (-4)² − 4(2)(2) = 16 − 16 = 0.' },
      { no: 3, type: 'pilgan', question: 'Jika D = 0, maka persamaan kuadrat memiliki...', options: { A: 'Tidak punya akar real', B: 'Dua akar real berbeda', C: 'Dua akar real kembar', D: 'Tiga akar real', E: 'Akar tak hingga' }, answer: 'C', explanation: 'Nilai diskriminan nol menandakan dua akar real yang sama (kembar).' },
      { no: 4, type: 'pilgan', question: 'Jumlah akar-akar persamaan 3x² − 12x + 5 = 0 adalah...', options: { A: '-4', B: '4', C: '5/3', D: '-5/3', E: '12' }, answer: 'B', explanation: 'x₁ + x₂ = −b/a = −(-12)/3 = 4.' },
      { no: 5, type: 'pilgan', question: 'Hasil kali akar-akar persamaan 2x² + 7x − 10 = 0 adalah...', options: { A: '-5', B: '5', C: '-7/2', D: '7/2', E: '-10' }, answer: 'A', explanation: 'x₁·x₂ = c/a = -10/2 = -5.' },
      { no: 6, type: 'pilgan', question: 'Akar-akar dari x² − 9 = 0 adalah...', options: { A: '3 saja', B: '-3 saja', C: '3 dan -3', D: '9 dan -9', E: '0 dan 9' }, answer: 'C', explanation: 'x² = 9 sehingga x = ±3.' },
      { no: 7, type: 'pilgan', question: 'Persamaan kuadrat yang akar-akarnya 4 dan -2 adalah...', options: { A: 'x² + 2x − 8 = 0', B: 'x² − 2x − 8 = 0', C: 'x² − 6x + 8 = 0', D: 'x² + 6x + 8 = 0', E: 'x² − 2x + 8 = 0' }, answer: 'B', explanation: '(x − 4)(x + 2) = x² − 2x − 8 = 0.' },
      { no: 8, type: 'pilgan', question: 'Jika x₁ dan x₂ adalah akar dari x² − 6x + 8 = 0, maka nilai x₁² + x₂² adalah...', options: { A: '12', B: '16', C: '20', D: '28', E: '36' }, answer: 'C', explanation: 'x₁² + x₂² = (x₁+x₂)² − 2x₁x₂ = 6² − 2(8) = 36 − 16 = 20.' },
      { no: 9, type: 'pilgan', question: 'Akar-akar persamaan x² + 5x = 0 adalah...', options: { A: '0 dan 5', B: '0 dan -5', C: '1 dan -5', D: '-1 dan 5', E: '5 dan -5' }, answer: 'B', explanation: 'Faktorkan: x(x + 5) = 0, sehingga x = 0 atau x = -5.' },
      { no: 10, type: 'pilgan', question: 'Persamaan x² + kx + 9 = 0 memiliki akar kembar jika nilai k positif adalah...', options: { A: '3', B: '6', C: '9', D: '12', E: '18' }, answer: 'B', explanation: 'D = 0 → k² − 4(1)(9) = 0 → k² = 36 → k = 6.' },
    ],
    faqs: [
      { question: 'Kapan sebaiknya pakai rumus ABC daripada pemfaktoran?', answer: 'Gunakan rumus ABC jika koefisien sulit difaktorkan menjadi bilangan bulat atau menghasilkan bentuk akar.' },
      { question: 'Apakah materi ini muncul di UTBK SNBT?', answer: 'Ya, persamaan kuadrat dan sifat akarnya sangat sering muncul di subtes Pengetahuan Kuantitatif.' },
      { question: 'Bisa coba generate variasi lain?', answer: 'Bisa, gunakan tombol Duplikat & Edit di Studio untuk membuat soal serupa otomatis.' },
    ],
    relatedKamusSlugs: [{ slug: 'persamaan-kuadrat', label: 'Persamaan Kuadrat' }, { slug: 'aljabar', label: 'Aljabar' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'ikatan-kimia-kelas-10',
    jenjang: 'sma',
    jenjangLabel: 'SMA',
    kelas: '10',
    mapel: 'Kimia',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Ikatan Kimia Kelas 10 SMA',
    title: 'Latihan Soal Ikatan Kimia Kelas 10 SMA (A–E) & Pembahasan | TugasMu',
    description:
      'Uji pemahamanmu dengan 10 soal latihan ikatan kimia kelas 10 SMA opsi A-E: aturan oktet, ikatan ion, ikatan kovalen, dan struktur Lewis.',
    targetKeyword: 'latihan soal ikatan kimia kelas 10',
    directAnswer:
      'Paket 10 soal latihan ikatan kimia kelas 10 SMA ini mencakup opsi A–E sesuai standar asesmen Kurikulum Merdeka. Topiknya meliputi kestabilan atom (kaidah duplet dan oktet), perbedaan ikatan ion dan kovalen, ikatan kovalen polar dan nonpolar, serta sifat fisik senyawa yang terbentuk.',
    proseSections: [
      {
        heading: 'Membedakan Ikatan Ion dan Ikatan Kovalen Tanpa Menghafal Rumit',
        paragraphs: [
          'Aturan praktisnya cukup lihat jenis unsurnya. Ikatan ion terbentuk dari serah-terima elektron antara unsur logam (golongan IA–IIIA) dan nonlogam (golongan VA–VIIA), misalnya NaCl. Sementara ikatan kovalen terbentuk dari pemakaian elektron bersama antar unsur nonlogam dengan nonlogam, misalnya H₂O dan CO₂.',
          'Atom-atom berikatan demi mencapai susunan elektron stabil seperti gas mulia: 2 elektron valensi (duplet) atau 8 elektron valensi (oktet).',
        ],
      },
      {
        heading: 'Mengenali Kepolaran dan Sifat Senyawa di Soal Ujian',
        paragraphs: [
          'Ikatan kovalen polar terjadi saat ada perbedaan keelektronegatifan yang cukup besar atau molekulnya tidak simetris (punya pasangan elektron bebas di atom pusat seperti H₂O dan NH₃). Sebaliknya, molekul simetris seperti CH₄ dan CO₂ bersifat nonpolar.',
          'Selesaikan 10 soal di atas untuk mengecek kesiapanmu menghadapi ulangan harian Kimia.',
        ],
      },
    ],
    tableIntro: 'Peta indikator Kimia yang tercakup pada latihan ikatan kimia kelas 10:',
    summaryTable: [
      { indikator: 'Menentukan elektron valensi & aturan oktet', konsep: 'Stabil 2 (duplet) atau 8 (oktet)', level: 'C2 (Memahami)' },
      { indikator: 'Membedakan ikatan ion dan kovalen', konsep: 'Logam+nonlogam vs nonlogam+nonlogam', level: 'C3 (Menerapkan)' },
      { indikator: 'Mengklasifikasikan kovalen polar/nonpolar', konsep: 'Simetri & beda elektronegativitas', level: 'C4 (Menganalisis)' },
      { indikator: 'Menghubungkan jenis ikatan dengan sifat fisik', konsep: 'Titik leleh & daya hantar listrik', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Ikatan ion terbentuk karena adanya...', options: { A: 'Pemakaian elektron bersama', B: 'Serah-terima elektron antar atom', C: 'Gaya tarik antar inti atom logam', D: 'Pembagian proton bersama', E: 'Pemecahan inti atom' }, answer: 'B', explanation: 'Ikatan ion terjadi akibat transfer elektron dari atom logam ke nonlogam.' },
      { no: 2, type: 'pilgan', question: 'Senyawa berikut ini yang memiliki ikatan ion adalah...', options: { A: 'H₂O', B: 'CO₂', C: 'NaCl', D: 'CH₄', E: 'NH₃' }, answer: 'C', explanation: 'NaCl tersusun dari logam natrium (Na) dan nonlogam klorin (Cl).' },
      { no: 3, type: 'pilgan', question: 'Ikatan yang terbentuk pada molekul air (H₂O) adalah...', options: { A: 'Ikatan ion', B: 'Ikatan logam', C: 'Ikatan kovalen', D: 'Ikatan inti', E: 'Ikatan elektrostatis saja' }, answer: 'C', explanation: 'Hidrogen dan oksigen sama-sama nonlogam sehingga memakai elektron bersama (kovalen).' },
      { no: 4, type: 'pilgan', question: 'Jumlah elektron valensi yang harus dicapai agar atom stabil menurut kaidah oktet adalah...', options: { A: '2', B: '4', C: '6', D: '8', E: '10' }, answer: 'D', explanation: 'Kaidah oktet menyatakan kestabilan tercapai dengan 8 elektron valensi.' },
      { no: 5, type: 'pilgan', question: 'Unsur gas mulia sukar membentuk ikatan kimia karena...', options: { A: 'Nomor atomnya terlalu kecil', B: 'Konfigurasi elektronnya sudah stabil', C: 'Tidak memiliki elektron', D: 'Berbentuk padat', E: 'Memiliki muatan positif' }, answer: 'B', explanation: 'Gas mulia sudah memenuhi kaidah duplet (He) atau oktet (Ne, Ar, dst.).' },
      { no: 6, type: 'pilgan', question: 'Ikatan kovalen rangkap dua terdapat pada molekul...', options: { A: 'H₂', B: 'Cl₂', C: 'O₂', D: 'N₂', E: 'HCl' }, answer: 'C', explanation: 'Oksigen (O₂) berbagi dua pasang elektron membentuk ikatan rangkap dua.' },
      { no: 7, type: 'pilgan', question: 'Ikatan kovalen rangkap tiga dimiliki oleh molekul...', options: { A: 'N₂', B: 'O₂', C: 'F₂', D: 'H₂O', E: 'CH₄' }, answer: 'A', explanation: 'Nitrogen punya 5 elektron valensi sehingga butuh 3 pasangan elektron bersama.' },
      { no: 8, type: 'pilgan', question: 'Sifat khas senyawa ion pada umumnya adalah...', options: { A: 'Titik didih sangat rendah', B: 'Berwujud gas pada suhu ruang', C: 'Lelehan dan larutannya menghantarkan listrik', D: 'Tidak larut dalam air', E: 'Sangat lunak seperti lilin' }, answer: 'C', explanation: 'Ion-ion bebas dalam larutan/lelehan senyawa ion mampu menghantarkan arus listrik.' },
      { no: 9, type: 'pilgan', question: 'Molekul berikut ini yang bersifat kovalen nonpolar adalah...', options: { A: 'HCl', B: 'H₂O', C: 'NH₃', D: 'CH₄', E: 'HF' }, answer: 'D', explanation: 'CH₄ memiliki bentuk tetrahedral simetris tanpa PEB sehingga momen dipolnya nol.' },
      { no: 10, type: 'pilgan', question: 'Unsur X dengan nomor atom 12 cenderung membentuk ion...', options: { A: 'X⁺', B: 'X²⁺', C: 'X⁻', D: 'X²⁻', E: 'X³⁺' }, answer: 'B', explanation: 'Konfigurasi 2, 8, 2 sehingga cenderung melepas 2 elektron membentuk ion X²⁺.' },
    ],
    faqs: [
      { question: 'Kenapa gas mulia seperti Helium dan Neon stabil?', answer: 'Karena kulit terluarnya sudah terisi penuh (2 untuk He, 8 untuk Ne dan lainnya).' },
      { question: 'Apa contoh ikatan kovalen koordinasi?', answer: 'Contoh klasiknya adalah ion amonium (NH₄⁺) di mana pasangan elektron berasal hanya dari atom N.' },
      { question: 'Apakah soal ini punya pembahasan tiap nomor?', answer: 'Ya, klik Periksa Jawaban setelah mengisi pilihanmu.' },
    ],
    relatedKamusSlugs: [{ slug: 'ikatan-kovalen', label: 'Ikatan Kovalen' }, { slug: 'tabel-periodik', label: 'Tabel Periodik' }],
    relatedBlogCategory: 'ipa',
    relatedBlogLabel: 'IPA',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'turunan-fungsi-aljabar-kelas-11',
    jenjang: 'sma',
    jenjangLabel: 'SMA',
    kelas: '11',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Turunan Fungsi Kelas 11 SMA',
    title: 'Soal Latihan Turunan Fungsi Aljabar Kelas 11 SMA (A–E) | TugasMu',
    description:
      'Kerjakan 10 soal latihan turunan fungsi aljabar kelas 11 SMA: aturan pangkat, konstanta, aturan rantai sederhana, dan gradien garis singgung.',
    targetKeyword: 'soal latihan turunan fungsi kelas 11',
    directAnswer:
      'Paket 10 soal latihan turunan fungsi aljabar kelas 11 SMA ini menggunakan 5 pilihan jawaban (A–E). Materinya mencakup rumus dasar turunan pangkat f\'(x) = a·n·x^(n−1), turunan jumlah/selisih fungsi, nilai turunan di titik tertentu, gradien garis singgung kurva, serta titik stasioner sederhana.',
    proseSections: [
      {
        heading: 'Rumus Emas Turunan Fungsi Aljabar yang Wajib Kuasai',
        paragraphs: [
          'Aturan pangkat adalah fondasi seluruh soal kalkulus SMA: jika f(x) = a·xⁿ, maka turunannya adalah f\'(x) = a·n·xⁿ⁻¹. Pangkatnya diturunkan ke depan untuk dikalikan koefisien, lalu pangkat lama dikurangi satu. Turunan dari konstanta murni selalu 0.',
          'Jika soal berupa bentuk akar atau pecahan seperti 1/x², ubah dulu ke bentuk pangkat eksponen (x⁻²) sebelum diturunkan agar tidak salah hitung.',
        ],
      },
      {
        heading: 'Penerapan Turunan pada Garis Singgung dan Kecepatan',
        paragraphs: [
          'Di kelas 11, guru sering menghubungkan turunan pertama dengan gradien garis singgung kurva di titik x = a, yaitu m = f\'(a). Selain itu, turunan pertama juga dipakai untuk mencari kecepatan sesaat v(t) = s\'(t) serta nilai maksimum/minimum.',
          'Latih kecepatan berpikirmu lewat 10 soal pilihan ganda A–E di atas.',
        ],
      },
    ],
    tableIntro: 'Ringkasan aturan turunan pada paket soal kelas 11 SMA:',
    summaryTable: [
      { indikator: 'Turunan fungsi konstanta & linear', konsep: 'd/dx(c)=0 | d/dx(ax)=a', level: 'C2 (Memahami)' },
      { indikator: 'Aturan pangkat fungsi aljabar', konsep: 'd/dx(axⁿ) = anxⁿ⁻¹', level: 'C3 (Menerapkan)' },
      { indikator: 'Menghitung nilai f\'(a) dan gradien', konsep: 'Substitusi x = a ke f\'(x)', level: 'C3 (Menerapkan)' },
      { indikator: 'Aturan rantai sederhana', konsep: 'd/dx(uⁿ) = n·uⁿ⁻¹·u\'', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Turunan pertama dari f(x) = 5x³ adalah...', options: { A: '5x²', B: '15x²', C: '15x³', D: '8x²', E: '3x²' }, answer: 'B', explanation: 'f\'(x) = 5·3·x^(3−1) = 15x².' },
      { no: 2, type: 'pilgan', question: 'Turunan pertama dari f(x) = 4x² − 7x + 9 adalah...', options: { A: '8x − 7', B: '4x − 7', C: '8x + 9', D: '8x² − 7', E: '2x − 7' }, answer: 'A', explanation: 'Turunan 4x² adalah 8x, turunan -7x adalah -7, turunan konstanta 9 adalah 0.' },
      { no: 3, type: 'pilgan', question: 'Jika f(x) = x⁴ − 2x² + 1, maka nilai f\'(1) adalah...', options: { A: '-2', B: '0', C: '1', D: '2', E: '4' }, answer: 'B', explanation: 'f\'(x) = 4x³ − 4x. Saat x = 1: 4(1) − 4(1) = 0.' },
      { no: 4, type: 'pilgan', question: 'Turunan pertama dari konstanta f(x) = 12 adalah...', options: { A: '12', B: '1', C: '0', D: '12x', E: '-12' }, answer: 'C', explanation: 'Turunan dari bilangan konstanta selalu sama dengan 0.' },
      { no: 5, type: 'pilgan', question: 'Gradien garis singgung kurva y = x² + 3x di titik x = 2 adalah...', options: { A: '5', B: '6', C: '7', D: '10', E: '12' }, answer: 'C', explanation: 'y\' = 2x + 3. Di x = 2: m = 2(2) + 3 = 7.' },
      { no: 6, type: 'pilgan', question: 'Turunan pertama dari f(x) = (2x + 1)³ adalah...', options: { A: '3(2x + 1)²', B: '6(2x + 1)²', C: '6(2x + 1)³', D: '2(2x + 1)²', E: '3(2x + 1)' }, answer: 'B', explanation: 'Aturan rantai: 3(2x+1)² · 2 = 6(2x+1)².' },
      { no: 7, type: 'pilgan', question: 'Jika f(x) = 3x⁻¹, maka f\'(x) adalah...', options: { A: '3x⁻²', B: '-3x⁻²', C: '-3x⁰', D: '3', E: '-x⁻²' }, answer: 'B', explanation: 'f\'(x) = 3·(-1)·x^(-1-1) = -3x⁻².' },
      { no: 8, type: 'pilgan', question: 'Titik stasioner dari fungsi f(x) = x² − 6x + 5 terjadi saat x = ...', options: { A: '1', B: '2', C: '3', D: '5', E: '6' }, answer: 'C', explanation: 'Syarat stasioner f\'(x) = 0 → 2x − 6 = 0 → x = 3.' },
      { no: 9, type: 'pilgan', question: 'Posisi benda s(t) = t² + 4t. Kecepatan sesaat saat t = 3 adalah...', options: { A: '6', B: '8', C: '10', D: '12', E: '21' }, answer: 'C', explanation: 'v(t) = s\'(t) = 2t + 4. Saat t = 3: 2(3) + 4 = 10.' },
      { no: 10, type: 'pilgan', question: 'Turunan pertama dari f(x) = (x + 2)(x − 3) adalah...', options: { A: '2x − 1', B: '2x + 1', C: '2x − 6', D: 'x − 1', E: '2x + 5' }, answer: 'A', explanation: 'Kalikan dulu: f(x) = x² − x − 6. Maka f\'(x) = 2x − 1.' },
    ],
    faqs: [
      { question: 'Kenapa turunan x itu sama dengan 1?', answer: 'Karena x sama dengan x¹. Saat diturunkan menjadi 1·x^(1−1) = 1·x⁰ = 1.' },
      { question: 'Apa arti f\'(x) = 0 pada grafik fungsi?', answer: 'Artinya garis singgungnya mendatar (gradien nol), menandai titik puncak atau titik lembah.' },
      { question: 'Bisa dijadikan kuis kelas matematika?', answer: 'Bisa, klik Duplikat & Edit di Studio untuk share link WA ke kelas.' },
    ],
    relatedKamusSlugs: [{ slug: 'fungsi-komposisi', label: 'Fungsi Komposisi' }, { slug: 'aljabar', label: 'Aljabar' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'passive-voice-kelas-11',
    jenjang: 'sma',
    jenjangLabel: 'SMA',
    kelas: '11',
    mapel: 'Bahasa Inggris',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Passive Voice Kelas 11 SMA',
    title: 'Latihan Soal Passive Voice Kelas 11 SMA (A–E) & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan Passive Voice kelas 11 SMA opsi A-E: pola be + V3 untuk present, past, future, continuous, dan modal verb.',
    targetKeyword: 'latihan soal passive voice kelas 11',
    directAnswer:
      'Paket 10 soal latihan Passive Voice kelas 11 SMA ini menguji perubahan kalimat aktif menjadi pasif dalam format 5 pilihan (A–E). Rumus inti "to be + Verb 3" diterapkan pada Simple Present, Simple Past, Future, Continuous, Perfect, dan Modal Verbs lengkap dengan pembahasan mudah dipahami.',
    proseSections: [
      {
        heading: 'Rumus Universal Passive Voice: Be + Past Participle (V3)',
        paragraphs: [
          'Apapun tense-nya, kalimat pasif bahasa Inggris selalu memiliki dua unsur wajib: bentuk "to be" yang mengikuti tense kalimat aktif, diikuti kata kerja bentuk ketiga (Verb 3). Objek pada kalimat aktif berpindah posisi menjadi subjek pada kalimat pasif.',
          'Jika kalimat aktif menggunakan modal verb seperti can, must, atau should, polanya selalu menjadi: Modal + be + V3.',
        ],
      },
      {
        heading: 'Jebakan Tense Saat Mengubah Aktif ke Pasif',
        paragraphs: [
          'Kesalahan paling umum adalah memakai to be yang salah waktu, misalnya kalimat aktif lampau (wrote, built) tetapi pasifnya memakai "is" alih-alih "was/were". Selalu cek penanda waktu seperti yesterday, last year, atau right now sebelum memilih opsi.',
          'Kerjakan 10 soal di atas untuk menguji ketelitian tense pasifmu.',
        ],
      },
    ],
    tableIntro: 'Pola tense pasif yang diujikan pada 10 soal kelas 11 SMA ini:',
    summaryTable: [
      { indikator: 'Simple Present Passive', konsep: 'am / is / are + V3', level: 'C2 (Memahami)' },
      { indikator: 'Simple Past Passive', konsep: 'was / were + V3', level: 'C3 (Menerapkan)' },
      { indikator: 'Present Continuous Passive', konsep: 'am / is / are + being + V3', level: 'C3 (Menerapkan)' },
      { indikator: 'Modal & Perfect Passive', konsep: 'modal + be + V3 | has/have been + V3', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'The letter ___ by Budi yesterday.', options: { A: 'is sent', B: 'was sent', C: 'were sent', D: 'sends', E: 'is sending' }, answer: 'B', explanation: 'Penanda waktu "yesterday" menuntut Simple Past Passive: singular "was" + V3 (sent).' },
      { no: 2, type: 'pilgan', question: 'English ___ in many countries around the world.', options: { A: 'speak', B: 'is spoken', C: 'was spoken', D: 'speaking', E: 'spoke' }, answer: 'B', explanation: 'Fakta umum memakai Simple Present Passive: is + V3 (spoken).' },
      { no: 3, type: 'pilgan', question: 'The room ___ right now.', options: { A: 'is cleaned', B: 'was cleaned', C: 'is being cleaned', D: 'has cleaned', E: 'will clean' }, answer: 'C', explanation: '"Right now" menandakan Continuous Passive: is + being + V3.' },
      { no: 4, type: 'pilgan', question: 'All assignments must ___ before Friday.', options: { A: 'submit', B: 'submitted', C: 'be submitted', D: 'been submitted', E: 'submitting' }, answer: 'C', explanation: 'Pola pasif modal verb adalah must + be + V3.' },
      { no: 5, type: 'pilgan', question: 'A new bridge ___ in this city next year.', options: { A: 'is built', B: 'was built', C: 'will be built', D: 'built', E: 'has been built' }, answer: 'C', explanation: 'Future Passive memakai will + be + V3.' },
      { no: 6, type: 'pilgan', question: 'The window ___ by the kids last night.', options: { A: 'breaks', B: 'is broken', C: 'was broken', D: 'were broken', E: 'breaking' }, answer: 'C', explanation: 'Subjek tunggal "the window" dengan waktu lampau memakai was + V3 (broken).' },
      { no: 7, type: 'pilgan', question: 'The report ___ by the team since morning.', options: { A: 'is written', B: 'has been written', C: 'was writing', D: 'has written', E: 'will write' }, answer: 'B', explanation: 'Present Perfect Passive memakai has/have + been + V3.' },
      { no: 8, type: 'pilgan', question: 'Active: "Siti writes a poem." Passive:', options: { A: 'A poem wrote by Siti.', B: 'A poem is written by Siti.', C: 'A poem was written by Siti.', D: 'A poem is writing by Siti.', E: 'Siti is written a poem.' }, answer: 'B', explanation: 'Simple Present aktif berubah menjadi "is written by".' },
      { no: 9, type: 'pilgan', question: 'Those books ___ to the library two days ago.', options: { A: 'was returned', B: 'were returned', C: 'are returned', D: 'returned', E: 'is returned' }, answer: 'B', explanation: 'Subjek jamak "Those books" + lampau memakai "were" + V3.' },
      { no: 10, type: 'pilgan', question: 'The problem can ___ easily if we work together.', options: { A: 'solve', B: 'solving', C: 'be solved', D: 'solved', E: 'been solved' }, answer: 'C', explanation: 'Modal "can" diikuti be + V3: "can be solved".' },
    ],
    faqs: [
      { question: 'Apakah semua kalimat aktif bisa diubah jadi pasif?', answer: 'Hanya kalimat yang memiliki objek (kata kerja transitif). Kalimat seperti "She sleeps" tidak punya bentuk pasif.' },
      { question: 'Apakah "by + pelaku" selalu wajib ditulis?', answer: 'Tidak. Jika pelakunya tidak penting atau sudah jelas (misal "people", "someone"), bagian "by..." sering dihilangkan.' },
      { question: 'Bisa latihan grammar lain?', answer: 'Bisa! Kamu juga bisa cek tool Grammar Bahasa Inggris di TugasMu.' },
    ],
    relatedKamusSlugs: [{ slug: 'kalimat-pasif', label: 'Kalimat Pasif' }, { slug: 'sinonim', label: 'Sinonim' }],
    relatedBlogCategory: 'bahasa-inggris',
    relatedBlogLabel: 'Bahasa Inggris',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'barisan-deret-aritmatika-kelas-10',
    jenjang: 'sma',
    jenjangLabel: 'SMA',
    kelas: '10',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Barisan & Deret Kelas 10',
    title: 'Soal Latihan Barisan dan Deret Aritmatika Kelas 10 SMA | TugasMu',
    description:
      'Kerjakan 10 soal latihan barisan dan deret aritmatika kelas 10 SMA opsi A-E: mencari beda, suku ke-n (Un), jumlah n suku (Sn), dan soal cerita.',
    targetKeyword: 'soal latihan barisan dan deret kelas 10',
    directAnswer:
      'Paket 10 soal latihan barisan dan deret aritmatika kelas 10 SMA ini berisi 5 opsi jawaban (A–E) sesuai Kurikulum Merdeka. Materi mencakup identifikasi suku pertama (a) dan beda (b), rumus suku ke-n (Un), jumlah n suku pertama (Sn), serta soal cerita kursi gedung dan tabungan lengkap dengan pembahasannya.',
    proseSections: [
      {
        heading: 'Membedakan Barisan (Un) dan Deret (Sn) Aritmatika',
        paragraphs: [
          'Ciri khas aritmatika adalah selisih atau beda (b) antar suku berurutan yang selalu tetap. Jika soal menanyakan "nilai suku ke-15" atau "banyak kursi di baris ke-10", gunakan rumus suku ke-n: Un = a + (n − 1)b.',
          'Jika soal menanyakan "jumlah seluruh kursi" atau "total tabungan selama 12 bulan", gunakan rumus jumlah deret: Sn = (n/2)(a + Un) atau Sn = (n/2)(2a + (n − 1)b).',
        ],
      },
      {
        heading: 'Trik Menghitung Beda dari Dua Suku Berjauhan',
        paragraphs: [
          'Apabila diketahui U₅ dan U₉ tanpa mengetahui nilai a, langsung kurangkan keduanya: b = (U₉ − U₅) / (9 − 5). Cara ini menghemat waktu eliminasi di tengah ujian.',
          'Uji kemampuan hitungmu pada 10 soal di atas.',
        ],
      },
    ],
    tableIntro: 'Komponen rumus yang diuji pada paket soal barisan & deret kelas 10:',
    summaryTable: [
      { indikator: 'Menentukan suku pertama (a) dan beda (b)', konsep: 'b = Un − U(n−1)', level: 'C2 (Memahami)' },
      { indikator: 'Menghitung suku ke-n (Un)', konsep: 'Un = a + (n − 1)b', level: 'C3 (Menerapkan)' },
      { indikator: 'Menghitung jumlah n suku pertama (Sn)', konsep: 'Sn = (n/2)(a + Un)', level: 'C3 (Menerapkan)' },
      { indikator: 'Soal cerita tabungan / kursi gedung', konsep: 'Terjemahkan baris & total', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Suku ke-10 dari barisan aritmatika 3, 7, 11, 15, ... adalah...', options: { A: '35', B: '37', C: '39', D: '41', E: '43' }, answer: 'C', explanation: 'a = 3, b = 4. U₁₀ = 3 + (10−1)(4) = 3 + 36 = 39.' },
      { no: 2, type: 'pilgan', question: 'Beda dari barisan aritmatika 20, 17, 14, 11, ... adalah...', options: { A: '3', B: '-3', C: '2', D: '-2', E: '4' }, answer: 'B', explanation: 'b = 17 − 20 = -3.' },
      { no: 3, type: 'pilgan', question: 'Diketahui barisan dengan U₃ = 10 dan U₇ = 22. Beda barisan tersebut adalah...', options: { A: '2', B: '3', C: '4', D: '5', E: '6' }, answer: 'B', explanation: 'b = (22 − 10)/(7 − 3) = 12/4 = 3.' },
      { no: 4, type: 'pilgan', question: 'Jumlah 10 suku pertama dari deret 2 + 4 + 6 + 8 + ... adalah...', options: { A: '90', B: '100', C: '110', D: '120', E: '130' }, answer: 'C', explanation: 'U₁₀ = 20. S₁₀ = (10/2)(2 + 20) = 5 × 22 = 110.' },
      { no: 5, type: 'pilgan', question: 'Suku ke-15 dari barisan 5, 10, 15, 20, ... adalah...', options: { A: '65', B: '70', C: '75', D: '80', E: '85' }, answer: 'C', explanation: 'U₁₅ = 5 + 14(5) = 75.' },
      { no: 6, type: 'pilgan', question: 'Dalam gedung pertunjukan, baris pertama ada 12 kursi, baris kedua 15 kursi, dan seterusnya bertambah 3 kursi. Banyak kursi pada baris ke-8 adalah...', options: { A: '30', B: '33', C: '36', D: '39', E: '42' }, answer: 'B', explanation: 'U₈ = 12 + 7(3) = 12 + 21 = 33 kursi.' },
      { no: 7, type: 'pilgan', question: 'Diketahui a = 4 dan b = 5. Nilai suku ke-7 adalah...', options: { A: '29', B: '34', C: '39', D: '44', E: '49' }, answer: 'B', explanation: 'U₇ = 4 + 6(5) = 34.' },
      { no: 8, type: 'pilgan', question: 'Jika rumus suku ke-n adalah Un = 3n + 2, maka suku ke-6 adalah...', options: { A: '18', B: '20', C: '21', D: '22', E: '24' }, answer: 'B', explanation: 'U₆ = 3(6) + 2 = 20.' },
      { no: 9, type: 'pilgan', question: 'Jumlah 5 suku pertama dari deret 1 + 4 + 7 + 10 + ... adalah...', options: { A: '30', B: '35', C: '40', D: '45', E: '50' }, answer: 'B', explanation: '1 + 4 + 7 + 10 + 13 = 35.' },
      { no: 10, type: 'pilgan', question: 'Budi menabung Rp10.000 di bulan pertama dan tiap bulan bertambah Rp5.000. Total tabungan Budi selama 4 bulan pertama adalah...', options: { A: 'Rp50.000', B: 'Rp60.000', C: 'Rp70.000', D: 'Rp75.000', E: 'Rp80.000' }, answer: 'C', explanation: '10.000 + 15.000 + 20.000 + 25.000 = Rp70.000.' },
    ],
    faqs: [
      { question: 'Apa bedanya aritmatika dengan geometri?', answer: 'Aritmatika bertambah/berkurang tetap (beda b), sedangkan geometri dikali tetap (rasio r).' },
      { question: 'Apakah beda (b) boleh bernilai negatif?', answer: 'Boleh, jika nilai suku barisan semakin menurun.' },
      { question: 'Bisa dijadikan kuis ulangan SMA?', answer: 'Bisa! Klik Duplikat & Edit di Studio untuk langsung dapat link WA.' },
    ],
    relatedKamusSlugs: [{ slug: 'statistika', label: 'Statistika' }, { slug: 'aljabar', label: 'Aljabar' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
];
