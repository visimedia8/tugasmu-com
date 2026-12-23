import type { BankSoalPack } from './types';

const UPDATED_AT = '2026-12-23T00:00:00.000Z';

export const SMP_PACKS: BankSoalPack[] = [
  {
    slug: 'aljabar-dasar-kelas-7',
    jenjang: 'smp',
    jenjangLabel: 'SMP',
    kelas: '7',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Aljabar Kelas 7 SMP',
    title: 'Soal Latihan Aljabar Dasar Kelas 7 SMP & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan aljabar kelas 7 SMP interaktif: suku sejenis, koefisien, konstanta, penjumlahan, pengurangan, perkalian, dan substitusi.',
    targetKeyword: 'soal latihan aljabar kelas 7 SMP',
    directAnswer:
      'Paket soal latihan aljabar kelas 7 SMP ini menyajikan 10 soal pilihan ganda (A–D) sesuai Kurikulum Merdeka. Materi mencakup identifikasi variabel, koefisien, dan konstanta, pengelompokan suku sejenis, operasi penjumlahan dan pengurangan bentuk aljabar, sifat distributif, serta substitusi nilai. Setiap nomor disertai pembahasan runtut agar kamu makin percaya diri.',
    proseSections: [
      {
        heading: 'Mengenal Suku Sejenis Sebelum Menghitung Aljabar',
        paragraphs: [
          'Aturan emas dalam aljabar sangat sederhana: hanya suku sejenis yang boleh dijumlahkan atau dikurangkan. Suku sejenis berarti punya variabel dan pangkat yang persis sama, misalnya 3x dan -5x. Kamu tidak bisa menggabungkan 2x + 3y menjadi 5xy karena variabelnya berbeda.',
          'Saat melakukan pengurangan bentuk aljabar yang memakai tanda kurung, pastikan tanda minus di depan kurung dikalikan ke seluruh suku di dalam kurung. Ini adalah jebakan paling sering muncul pada ulangan kelas 7 SMP.',
        ],
      },
      {
        heading: 'Strategi Cepat Menguasai Sifat Distributif dan Substitusi',
        paragraphs: [
          'Pada perkalian seperti 3(2x - 4), kalikan angka 3 ke setiap suku di dalam kurung sehingga menjadi 6x - 12. Untuk soal substitusi, ganti variabel dengan angka yang diketahui menggunakan tanda kurung agar tanda negatifnya tidak tertukar.',
          'Kerjakan 10 soal di atas terlebih dahulu. Jika masih ada yang keliru, baca pembahasannya lalu coba ubah angkanya sendiri atau klik Duplikat & Edit di Studio.',
        ],
      },
    ],
    tableIntro: 'Komponen kompetensi yang diuji dalam 10 soal aljabar dasar kelas 7 SMP:',
    summaryTable: [
      { indikator: 'Mengidentifikasi variabel, koefisien, dan konstanta', konsep: 'Bentuk ax + b', level: 'C2 (Memahami)' },
      { indikator: 'Menyederhanakan penjumlahan/pengurangan suku sejenis', konsep: 'Kelompokkan variabel sama', level: 'C3 (Menerapkan)' },
      { indikator: 'Menerapkan sifat distributif perkalian', konsep: 'a(b + c) = ab + ac', level: 'C3 (Menerapkan)' },
      { indikator: 'Menghitung nilai bentuk aljabar dengan substitusi', konsep: 'Ganti huruf dengan nilai angka', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Pada bentuk aljabar 5x - 3y + 7, koefisien dari y adalah...', options: { A: '5', B: '3', C: '-3', D: '7' }, answer: 'C', explanation: 'Koefisien adalah angka di depan variabel beserta tandanya. Di depan y tertulis -3.' },
      { no: 2, type: 'pilgan', question: 'Konstanta dari bentuk aljabar 4a + 2b - 9 adalah...', options: { A: '4', B: '2', C: '9', D: '-9' }, answer: 'D', explanation: 'Konstanta adalah suku berupa angka saja tanpa variabel, yaitu -9.' },
      { no: 3, type: 'pilgan', question: 'Bentuk sederhana dari 6x + 4y - 2x + y adalah...', options: { A: '4x + 5y', B: '8x + 5y', C: '4x + 3y', D: '9xy' }, answer: 'A', explanation: 'Kelompokkan suku sejenis: (6x - 2x) + (4y + y) = 4x + 5y.' },
      { no: 4, type: 'pilgan', question: 'Hasil penjumlahan (3x + 5) + (2x - 8) adalah...', options: { A: '5x + 3', B: '5x - 3', C: 'x - 3', D: '5x - 13' }, answer: 'B', explanation: '(3x + 2x) + (5 - 8) = 5x - 3.' },
      { no: 5, type: 'pilgan', question: 'Hasil pengurangan (7x - 2) - (3x - 5) adalah...', options: { A: '4x - 7', B: '4x + 3', C: '4x - 3', D: '10x + 3' }, answer: 'B', explanation: '7x - 2 - 3x + 5 = 4x + 3 (ingat: minus kali minus jadi plus).' },
      { no: 6, type: 'pilgan', question: 'Hasil dari 4(2x - 3) adalah...', options: { A: '8x - 3', B: '6x - 7', C: '8x - 12', D: '8x + 12' }, answer: 'C', explanation: 'Kalikan 4 ke kedua suku: (4×2x) - (4×3) = 8x - 12.' },
      { no: 7, type: 'pilgan', question: 'Jika x = 3, maka nilai dari 2x + 5 adalah...', options: { A: '10', B: '11', C: '13', D: '16' }, answer: 'B', explanation: '2(3) + 5 = 6 + 5 = 11.' },
      { no: 8, type: 'pilgan', question: 'Pasangan suku yang sejenis di bawah ini adalah...', options: { A: '3x dan 3y', B: '2x² dan 2x', C: '5ab dan -2ab', D: '4p dan 4' }, answer: 'C', explanation: 'Suku sejenis harus memiliki variabel dan pangkat identik, yaitu ab.' },
      { no: 9, type: 'pilgan', question: 'Keliling sebuah persegi dengan panjang sisi (x + 3) cm adalah...', options: { A: '4x + 3 cm', B: '4x + 12 cm', C: 'x + 12 cm', D: '2x + 6 cm' }, answer: 'B', explanation: 'Keliling = 4 × sisi = 4(x + 3) = 4x + 12 cm.' },
      { no: 10, type: 'pilgan', question: 'Hasil dari 2a(3a + 4) adalah...', options: { A: '6a + 8a', B: '6a² + 8a', C: '5a² + 6a', D: '6a² + 4' }, answer: 'B', explanation: '(2a×3a) + (2a×4) = 6a² + 8a.' },
    ],
    faqs: [
      { question: 'Kenapa tanda di depan koefisien harus ikut?', answer: 'Karena tanda minus (-) menempel pada suku di belakangnya dan menentukan operasi pengurangan atau nilai negatif.' },
      { question: 'Apakah x dan x² termasuk suku sejenis?', answer: 'Tidak. Variabelnya memang sama-sama x, tetapi pangkatnya berbeda sehingga tidak bisa dijumlahkan langsung.' },
      { question: 'Bisakah saya membuat latihan aljabar yang lebih sulit?', answer: 'Bisa! Klik Duplikat & Edit di Studio dan ubah level kesulitan menjadi HOTS.' },
    ],
    relatedKamusSlugs: [{ slug: 'aljabar', label: 'Aljabar' }, { slug: 'persamaan-kuadrat', label: 'Persamaan Kuadrat' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'sistem-pencernaan-kelas-8',
    jenjang: 'smp',
    jenjangLabel: 'SMP',
    kelas: '8',
    mapel: 'IPA',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Sistem Pencernaan Kelas 8',
    title: 'Latihan Soal Sistem Pencernaan Kelas 8 SMP & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan IPA sistem pencernaan manusia kelas 8 SMP: organ pencernaan, enzim lambung, usus halus, dan gangguan pencernaan.',
    targetKeyword: 'latihan soal sistem pencernaan kelas 8',
    directAnswer:
      'Paket 10 soal latihan sistem pencernaan kelas 8 SMP ini membahas urutan organ pencernaan manusia dari mulut hingga anus, perbedaan pencernaan mekanik dan kimiawi, fungsi enzim (amilase, pepsin, lipase, tripsin), penyerapan sari makanan di usus halus, serta gangguan umum seperti maag dan diare. Lengkap dengan kunci dan pembahasan.',
    proseSections: [
      {
        heading: 'Urutan Organ dan Peran Enzim Pencernaan Utama',
        paragraphs: [
          'Makanan melewati jalur berurutan: mulut → kerongkongan → lambung → usus halus → usus besar → anus. Di mulut, gigi mencerna secara mekanik sedangkan enzim amilase (ptialin) mengubah karbohidrat menjadi gula sederhana secara kimiawi.',
          'Di lambung, asam klorida (HCl) membunuh kuman dan mengaktifkan pepsin untuk memecah protein. Selanjutnya di usus halus, cairan empedu membantu mengemulsi lemak, lalu vili (jonjot usus) menyerap sari makanan ke dalam pembuluh darah.',
        ],
      },
      {
        heading: 'Cara Mudah Menghafal Pasangan Enzim dan Zat Makanan',
        paragraphs: [
          'Gunakan singkatan sederhana: Amilase untuk Amilum (karbohidrat), Pepsin/Tripsin untuk Protein, dan Lipase untuk Lipid (lemak). Trik ini sangat ampuh untuk menjawab soal pilihan ganda IPA kelas 8 tanpa tertukar.',
          'Kerjakan 10 soal di atas dan perhatikan pembahasan nomor yang membahas gangguan pencernaan karena sering keluar dalam soal studi kasus.',
        ],
      },
    ],
    tableIntro: 'Ringkasan organ dan enzim utama dalam paket soal sistem pencernaan kelas 8:',
    summaryTable: [
      { indikator: 'Pencernaan di mulut', konsep: 'Gigi (mekanik) & Amilase (amilum → maltosa)', level: 'C2 (Memahami)' },
      { indikator: 'Fungsi lambung', konsep: 'HCl (bunuh kuman) & Pepsin (protein → pepton)', level: 'C3 (Menerapkan)' },
      { indikator: 'Penyerapan sari makanan', konsep: 'Vili di usus halus (ileum)', level: 'C2 (Memahami)' },
      { indikator: 'Fungsi usus besar', konsep: 'Penyerapan air & pembusukan oleh E. coli', level: 'C2 (Memahami)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Urutan saluran pencernaan manusia yang benar adalah...', options: { A: 'Mulut - lambung - kerongkongan - usus halus - usus besar', B: 'Mulut - kerongkongan - lambung - usus halus - usus besar', C: 'Mulut - kerongkongan - usus halus - lambung - usus besar', D: 'Mulut - tenggorokan - lambung - usus besar - usus halus' }, answer: 'B', explanation: 'Makanan turun melalui kerongkongan menuju lambung, lalu usus halus, kemudian usus besar.' },
      { no: 2, type: 'pilgan', question: 'Enzim amilase (ptialin) di dalam mulut berfungsi untuk mengubah...', options: { A: 'Protein menjadi pepton', B: 'Lemak menjadi asam lemak', C: 'Amilum menjadi maltosa', D: 'Susu menjadi kasein' }, answer: 'C', explanation: 'Amilase memecah karbohidrat kompleks (amilum) menjadi gula sederhana (maltosa).' },
      { no: 3, type: 'pilgan', question: 'Gerakan meremas-remas dinding kerongkongan untuk mendorong makanan ke lambung disebut gerak...', options: { A: 'Peristaltik', B: 'Brown', C: 'Rotasi', D: 'Refleks' }, answer: 'A', explanation: 'Gerak peristaltik adalah kontraksi otot polos berirama pada kerongkongan.' },
      { no: 4, type: 'pilgan', question: 'Asam klorida (HCl) di dalam lambung berfungsi untuk...', options: { A: 'Menyerap air', B: 'Membunuh kuman yang masuk bersama makanan', C: 'Mencerna amilum', D: 'Menyimpan vitamin' }, answer: 'B', explanation: 'HCl membuat suasana lambung asam sehingga kuman mati dan pepsinogen aktif menjadi pepsin.' },
      { no: 5, type: 'pilgan', question: 'Enzim pepsin yang dihasilkan lambung berperan dalam pencernaan...', options: { A: 'Karbohidrat', B: 'Protein', C: 'Lemak', D: 'Vitamin' }, answer: 'B', explanation: 'Pepsin memecah molekul protein menjadi pepton.' },
      { no: 6, type: 'pilgan', question: 'Penyerapan sari-sari makanan ke dalam aliran darah terutama terjadi di...', options: { A: 'Lambung', B: 'Usus besar', C: 'Usus halus', D: 'Kerongkongan' }, answer: 'C', explanation: 'Dinding usus halus memiliki jonjot (vili) untuk memperluas bidang penyerapan sari makanan.' },
      { no: 7, type: 'pilgan', question: 'Enzim lipase berfungsi memecah lemak menjadi...', options: { A: 'Glukosa', B: 'Asam amino', C: 'Asam lemak dan gliserol', D: 'Pepton' }, answer: 'C', explanation: 'Lipase menghidrolisis lemak menjadi asam lemak dan gliserol.' },
      { no: 8, type: 'pilgan', question: 'Fungsi utama usus besar dalam sistem pencernaan adalah...', options: { A: 'Menghasilkan empedu', B: 'Mengatur kadar air pada sisa makanan', C: 'Memecah protein', D: 'Menghancurkan makanan secara mekanik' }, answer: 'B', explanation: 'Usus besar menyerap kelebihan air dan garam mineral serta membentuk feses.' },
      { no: 9, type: 'pilgan', question: 'Cairan empedu yang membantu mengemulsi lemak dihasilkan oleh organ...', options: { A: 'Pankreas', B: 'Hati', C: 'Lambung', D: 'Ginjal' }, answer: 'B', explanation: 'Empedu diproduksi oleh hati dan disimpan sementara di kantong empedu.' },
      { no: 10, type: 'pilgan', question: 'Gangguan pencernaan akibat kekurangan serat sehingga feses menjadi keras disebut...', options: { A: 'Diare', B: 'Konstipasi (sembelit)', C: 'Maag', D: 'Apendisitis' }, answer: 'B', explanation: 'Kurangnya serat dan air menyebabkan gerak usus melambat sehingga timbul sembelit.' },
    ],
    faqs: [
      { question: 'Apa beda pencernaan mekanik dan kimiawi?', answer: 'Mekanik mengubah ukuran makanan secara fisik (gigi, otot lambung), sedangkan kimiawi memecah molekul makanan menggunakan enzim.' },
      { question: 'Apakah hati dan pankreas dilewati makanan secara langsung?', answer: 'Tidak. Keduanya adalah kelenjar pencernaan yang menghasilkan cairan/enzim dan menyalurkannya ke usus halus.' },
      { question: 'Apakah paket soal ini sesuai Kurikulum Merdeka?', answer: 'Ya, sesuai materi struktur dan fungsi tubuh makhluk hidup IPA SMP kelas 8.' },
    ],
    relatedKamusSlugs: [{ slug: 'enzim', label: 'Enzim' }, { slug: 'mitokondria', label: 'Mitokondria' }],
    relatedBlogCategory: 'ipa',
    relatedBlogLabel: 'IPA',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'teks-eksposisi-kelas-8',
    jenjang: 'smp',
    jenjangLabel: 'SMP',
    kelas: '8',
    mapel: 'Bahasa Indonesia',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Teks Eksposisi Kelas 8',
    title: 'Soal Latihan Teks Eksposisi Kelas 8 SMP & Pembahasan | TugasMu',
    description:
      'Kerjakan 10 soal latihan teks eksposisi kelas 8 SMP: struktur tesis, rangkaian argumen, penegasan ulang, fakta vs opini, dan kebahasaan.',
    targetKeyword: 'soal latihan teks eksposisi kelas 8',
    directAnswer:
      'Latihan soal teks eksposisi kelas 8 SMP ini memuat 10 soal pilihan ganda lengkap pembahasan. Cakupan materi meliputi tujuan teks eksposisi, struktur utama (tesis, rangkaian argumen, penegasan ulang), perbedaan kalimat fakta dan opini, serta kaidah kebahasaan seperti konjungsi kausalitas dan kata teknis.',
    proseSections: [
      {
        heading: 'Struktur Tiga Bagian Wajib pada Teks Eksposisi',
        paragraphs: [
          'Teks eksposisi bertujuan memaparkan informasi dan pendapat agar pembaca memahami suatu isu beserta alasan logisnya. Strukturnya selalu tersusun atas tiga bagian: Tesis (pernyataan pendapat awal), Rangkaian Argumen (bukti dan fakta pendukung), dan Penegasan Ulang (simpulan yang memperkuat tesis).',
          'Jangan sampai tertukar antara eksposisi dengan persuasi. Eksposisi fokus meyakinkan dengan data dan logika, sementara persuasi menambahkan ajakan langsung agar pembaca bertindak.',
        ],
      },
      {
        heading: 'Membedakan Fakta dan Opini Secara Cepat',
        paragraphs: [
          'Fakta selalu bersifat objektif, sudah terjadi, dan bisa dibuktikan (biasanya ada angka, tanggal, atau tempat nyata). Opini berisi penilaian, saran, atau dugaan yang ditandai kata seperti "sebaiknya", "menurut saya", "harus", atau "mungkin".',
          'Uji kemampuan analisis teksmu melalui 10 soal di atas, lalu bandingkan jawabanmu dengan pembahasannya.',
        ],
      },
    ],
    tableIntro: 'Komponen utama Bahasa Indonesia yang diujikan pada teks eksposisi kelas 8:',
    summaryTable: [
      { indikator: 'Menentukan struktur teks eksposisi', konsep: 'Tesis → Argumen → Penegasan Ulang', level: 'C2 (Memahami)' },
      { indikator: 'Membedakan kalimat fakta dan opini', konsep: 'Data terukur vs penilaian subjektif', level: 'C3 (Menerapkan)' },
      { indikator: 'Mengidentifikasi konjungsi kausalitas', konsep: 'Karena, sebab, akibatnya, sehingga', level: 'C2 (Memahami)' },
      { indikator: 'Menemukan kata teknis (istilah khusus)', konsep: 'Istilah bidang ilmu dalam teks', level: 'C2 (Memahami)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Tujuan utama teks eksposisi adalah...', options: { A: 'Menghibur pembaca dengan cerita fiksi', B: 'Menjelaskan informasi dan pendapat disertai alasan logis', C: 'Menceritakan pengalaman pribadi liburan', D: 'Menggambarkan keindahan suatu tempat secara puitis' }, answer: 'B', explanation: 'Teks eksposisi bersifat informatif dan argumentatif untuk menambah pengetahuan pembaca.' },
      { no: 2, type: 'pilgan', question: 'Bagian awal teks eksposisi yang berisi pengenalan isu dan pendapat umum penulis disebut...', options: { A: 'Tesis', B: 'Orientasi', C: 'Resolusi', D: 'Koda' }, answer: 'A', explanation: 'Tesis adalah pernyataan pendapat awal yang nantinya diperkuat oleh argumen.' },
      { no: 3, type: 'pilgan', question: 'Urutan struktur teks eksposisi yang benar adalah...', options: { A: 'Orientasi - Komplikasi - Resolusi', B: 'Tesis - Rangkaian Argumen - Penegasan Ulang', C: 'Judul - Bahan - Langkah-langkah', D: 'Pernyataan Umum - Deretan Penjelas - Interpretasi' }, answer: 'B', explanation: 'Struktur baku eksposisi terdiri dari tesis, rangkaian argumen, dan penegasan ulang.' },
      { no: 4, type: 'pilgan', question: 'Kalimat di bawah ini yang merupakan contoh FAKTA adalah...', options: { A: 'Menurut saya, sampah plastik sangat jelek dipandang.', B: 'Sebaiknya siswa membawa botol minum sendiri.', C: 'Indonesia memiliki lebih dari 17.000 pulau berdasarkan data resmi.', D: 'Olahraga lari mungkin menjadi tren terbaik tahun ini.' }, answer: 'C', explanation: 'Jumlah pulau merupakan data objektif yang dapat dibuktikan kebenarannya.' },
      { no: 5, type: 'pilgan', question: 'Kata yang sering menandai kalimat OPINI adalah...', options: { A: 'Pada tahun 2024', B: 'Sebanyak 45%', C: 'Sebaiknya', D: 'Terletak di Jakarta' }, answer: 'C', explanation: 'Kata "sebaiknya" menunjukkan saran atau penilaian subjektif penulis.' },
      { no: 6, type: 'pilgan', question: 'Konjungsi kausalitas (sebab-akibat) yang tepat dalam teks eksposisi adalah...', options: { A: 'Sedangkan', B: 'Oleh karena itu', C: 'Kemudian', D: 'Atau' }, answer: 'B', explanation: '"Oleh karena itu", "sebab", dan "karena" menandai hubungan sebab-akibat.' },
      { no: 7, type: 'pilgan', question: 'Bagian penutup teks eksposisi yang merangkum kembali pendapat awal disebut...', options: { A: 'Tesis', B: 'Penegasan ulang', C: 'Rangkaian argumen', D: 'Abstrak' }, answer: 'B', explanation: 'Penegasan ulang menegaskan kembali tesis berdasarkan argumen yang sudah dibahas.' },
      { no: 8, type: 'pilgan', question: 'Dalam teks bertema lingkungan, kata "deforestasi" dan "emisi karbon" termasuk...', options: { A: 'Kata kerja mental', B: 'Kata teknis (istilah bidang)', C: 'Kata ganti orang', D: 'Kata sambung waktu' }, answer: 'B', explanation: 'Istilah khusus yang relevan dengan topik tertentu disebut kata teknis.' },
      { no: 9, type: 'pilgan', question: 'Rangkaian argumen dalam teks eksposisi berfungsi untuk...', options: { A: 'Memperkuat tesis dengan fakta dan alasan', B: 'Membuka konflik antar tokoh', C: 'Memberi langkah memasak', D: 'Mengkritik tanpa dasar' }, answer: 'A', explanation: 'Argumen berisi alasan logis dan data yang mendukung pendapat penulis.' },
      { no: 10, type: 'pilgan', question: 'Kata yang menunjukkan kata kerja mental adalah...', options: { A: 'Berlari', B: 'Menulis', C: 'Meyakini', D: 'Menendang' }, answer: 'C', explanation: 'Kata kerja mental berkaitan dengan pikiran atau perasaan, seperti meyakini, menyimpulkan, atau menganggap.' },
    ],
    faqs: [
      { question: 'Apakah teks eksposisi boleh memuat opini?', answer: 'Boleh! Bahkan tesis adalah opini penulis, namun wajib diperkuat dengan fakta dan data pada bagian argumen.' },
      { question: 'Apa beda teks eksposisi dengan teks laporan hasil observasi?', answer: 'LHO murni melaporkan hasil pengamatan faktual, sedangkan eksposisi menyampaikan sudut pandang disertai argumen.' },
      { question: 'Bisa dijadikan kuis ulangan Bahasa Indonesia?', answer: 'Bisa, klik Duplikat & Edit di Studio untuk langsung dapat link WA.' },
    ],
    relatedKamusSlugs: [{ slug: 'kalimat-efektif', label: 'Kalimat Efektif' }, { slug: 'kata-baku', label: 'Kata Baku' }],
    relatedBlogCategory: 'bahasa-indonesia',
    relatedBlogLabel: 'Bahasa Indonesia',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'teorema-pythagoras-kelas-8',
    jenjang: 'smp',
    jenjangLabel: 'SMP',
    kelas: '8',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Teorema Pythagoras Kelas 8',
    title: 'Latihan Soal Teorema Pythagoras Kelas 8 SMP & Kunci Jawaban | TugasMu',
    description:
      'Kerjakan 10 soal latihan teorema Pythagoras kelas 8 SMP interaktif: mencari sisi miring, sisi siku-siku, tripel Pythagoras, dan soal cerita.',
    targetKeyword: 'latihan soal teorema pythagoras kelas 8',
    directAnswer:
      'Paket 10 soal latihan teorema Pythagoras kelas 8 SMP ini menguji rumus c² = a² + b² pada segitiga siku-siku, cara cepat mengenali tripel Pythagoras (3-4-5, 5-12-13, 8-15-17), penentuan jenis segitiga, serta soal cerita tangga dan jarak diagonal. Seluruh soal dilengkapi pembahasan langkah demi langkah.',
    proseSections: [
      {
        heading: 'Rumus Inti & Cara Mengenali Sisi Miring (Hipotenusa)',
        paragraphs: [
          'Teorema Pythagoras hanya berlaku untuk segitiga siku-siku. Sisi miring (hipotenusa, simbol c) selalu berada tepat di depan sudut 90° dan merupakan sisi terpanjang. Jika kamu mencari sisi miring, kuadratnya dijumlahkan: c² = a² + b².',
          'Sebaliknya, jika kamu mencari salah satu sisi siku-siku, kurangkan kuadrat sisi miring dengan kuadrat sisi lainnya: a² = c² - b². Jangan lupa menarik akar kuadrat di langkah terakhir.',
        ],
      },
      {
        heading: 'Hafalan Tripel Pythagoras Biar Hitungan Makin Cepat',
        paragraphs: [
          'Menghafal 4 tripel dasar—(3, 4, 5), (5, 12, 13), (7, 24, 25), dan (8, 15, 17)—serta kelipatannya seperti (6, 8, 10) akan menghemat banyak waktu saat ujian. Kamu tidak perlu menghitung akar besar untuk soal-soal standar.',
          'Silakan kerjakan 10 soal di atas untuk menguji ketepatanmu menghitung dan mengenali tripel Pythagoras.',
        ],
      },
    ],
    tableIntro: 'Ringkasan konsep Pythagoras dalam paket soal kelas 8 SMP ini:',
    summaryTable: [
      { indikator: 'Menghitung panjang sisi miring (hipotenusa)', konsep: 'c = √(a² + b²)', level: 'C3 (Menerapkan)' },
      { indikator: 'Menghitung panjang sisi siku-siku', konsep: 'a = √(c² - b²)', level: 'C3 (Menerapkan)' },
      { indikator: 'Mengidentifikasi tripel Pythagoras', konsep: '3-4-5, 5-12-13, 8-15-17, kelipatan', level: 'C2 (Memahami)' },
      { indikator: 'Menyelesaikan soal cerita jarak/tangga', konsep: 'Modelkan ke segitiga siku-siku', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Pada segitiga siku-siku dengan sisi siku-siku 6 cm dan 8 cm, panjang sisi miringnya adalah...', options: { A: '9 cm', B: '10 cm', C: '12 cm', D: '14 cm' }, answer: 'B', explanation: 'c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.' },
      { no: 2, type: 'pilgan', question: 'Sisi terpanjang pada segitiga siku-siku disebut...', options: { A: 'Sisi tegak', B: 'Hipotenusa', C: 'Alas', D: 'Diameter' }, answer: 'B', explanation: 'Hipotenusa adalah sisi miring yang berada tepat di depan sudut siku-siku.' },
      { no: 3, type: 'pilgan', question: 'Kelompok bilangan berikut yang merupakan tripel Pythagoras adalah...', options: { A: '3, 4, 6', B: '5, 12, 13', C: '4, 5, 7', D: '6, 8, 12' }, answer: 'B', explanation: '5² + 12² = 25 + 144 = 169 = 13².' },
      { no: 4, type: 'pilgan', question: 'Sebuah segitiga siku-siku memiliki hipotenusa 15 cm dan salah satu sisi 9 cm. Panjang sisi lainnya adalah...', options: { A: '6 cm', B: '10 cm', C: '12 cm', D: '18 cm' }, answer: 'C', explanation: 'a = √(15² - 9²) = √(225 - 81) = √144 = 12 cm.' },
      { no: 5, type: 'pilgan', question: 'Sebuah tangga panjang 5 m disandarkan pada dinding. Jarak kaki tangga ke dinding 3 m. Tinggi dinding yang dicapai ujung tangga adalah...', options: { A: '2 m', B: '3 m', C: '4 m', D: '6 m' }, answer: 'C', explanation: 't = √(5² - 3²) = √(25 - 9) = √16 = 4 m.' },
      { no: 6, type: 'pilgan', question: 'Jika diketahui a² + b² < c², maka segitiga tersebut adalah segitiga...', options: { A: 'Siku-siku', B: 'Lancip', C: 'Tumpul', D: 'Sama sisi' }, answer: 'C', explanation: 'Apabila kuadrat sisi terpanjang lebih besar dari jumlah kuadrat dua sisi lain, sudutnya tumpul.' },
      { no: 7, type: 'pilgan', question: 'Panjang diagonal sebuah persegi panjang berukuran 12 cm × 5 cm adalah...', options: { A: '13 cm', B: '15 cm', C: '17 cm', D: '19 cm' }, answer: 'A', explanation: 'd = √(12² + 5²) = √169 = 13 cm.' },
      { no: 8, type: 'pilgan', question: 'Tripel Pythagoras kelipatan dari (3, 4, 5) adalah...', options: { A: '(6, 8, 10)', B: '(6, 9, 12)', C: '(9, 12, 16)', D: '(12, 16, 21)' }, answer: 'A', explanation: 'Mengalikan (3, 4, 5) dengan 2 menghasilkan (6, 8, 10).' },
      { no: 9, type: 'pilgan', question: 'Budi berjalan 8 m ke utara lalu 15 m ke timur. Jarak terpendek Budi dari titik awal adalah...', options: { A: '16 m', B: '17 m', C: '20 m', D: '23 m' }, answer: 'B', explanation: 'Jarak = √(8² + 15²) = √(64 + 225) = √289 = 17 m.' },
      { no: 10, type: 'pilgan', question: 'Pada segitiga siku-siku, diketahui sisi miring 25 cm dan sisi tegak 7 cm. Panjang alasnya adalah...', options: { A: '18 cm', B: '20 cm', C: '24 cm', D: '22 cm' }, answer: 'C', explanation: 'alas = √(25² - 7²) = √(625 - 49) = √576 = 24 cm.' },
    ],
    faqs: [
      { question: 'Apakah teorema Pythagoras berlaku untuk segitiga sama sisi?', answer: 'Tidak secara langsung. Kamu harus menarik garis tinggi dulu agar terbentuk dua segitiga siku-siku.' },
      { question: 'Kenapa c harus dikurangi jika mencari sisi siku-siku?', answer: 'Karena c adalah sisi terpanjang, jadi kuadratnya selalu lebih besar daripada sisi a atau b.' },
      { question: 'Apakah soal ini bisa dibuat ulang dengan angka berbeda?', answer: 'Ya, klik Duplikat & Edit di Studio untuk generate variasi baru.' },
    ],
    relatedKamusSlugs: [{ slug: 'teorema-pythagoras', label: 'Teorema Pythagoras' }, { slug: 'sudut-sehadap', label: 'Sudut Sehadap' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'simple-present-tense-kelas-7',
    jenjang: 'smp',
    jenjangLabel: 'SMP',
    kelas: '7',
    mapel: 'Bahasa Inggris',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Simple Present Tense Kelas 7',
    title: 'Soal Latihan Simple Present Tense Kelas 7 SMP & Pembahasan | TugasMu',
    description:
      'Latihan 10 soal Simple Present Tense kelas 7 SMP interaktif: aturan tambah -s/-es, do/does, kalimat negatif, tanya, dan adverbs of frequency.',
    targetKeyword: 'soal latihan simple present tense kelas 7',
    directAnswer:
      'Paket 10 soal latihan Simple Present Tense kelas 7 SMP ini menguji pemahaman pola kalimat positif, negatif, dan tanya (do/does) serta penambahan akhiran -s/-es untuk subjek tunggal (he, she, it). Setiap soal dilengkapi pembahasan bahasa Indonesia yang ringan supaya kamu cepat paham polanya.',
    proseSections: [
      {
        heading: 'Kapan Harus Pakai -s/-es dan Kapan Pakai Do/Does?',
        paragraphs: [
          'Kunci utama Simple Present Tense ada pada subjeknya. Untuk subjek I, you, we, they, kata kerja tetap bentuk dasar (Verb 1) tanpa tambahan -s/-es, dan kalimat negatif/tanya memakai "do".',
          'Sementara untuk subjek tunggal orang ketiga (he, she, it, atau nama satu orang seperti Budi), tambahkan -s/-es pada kalimat positif, dan gunakan "does" pada kalimat negatif/tanya. Ingat: begitu sudah ada "does" atau "doesn\'t", kata kerjanya kembali ke Verb 1 tanpa -s!',
        ],
      },
      {
        heading: 'Penggunaan Simple Present Tense dalam Keseharian',
        paragraphs: [
          'Tense ini dipakai untuk menceritakan rutinitas harian (daily routines), fakta umum (the sun rises in the east), dan jadwal tetap. Kata keterangan frekuensi yang sering muncul antara lain always, usually, often, sometimes, dan never.',
          'Kerjakan 10 soal di atas dan perhatikan apakah kamu masih terjebak pada kata kerja setelah "doesn\'t" atau "does".',
        ],
      },
    ],
    tableIntro: 'Ringkasan aturan tata bahasa Inggris pada latihan soal kelas 7 SMP ini:',
    summaryTable: [
      { indikator: 'Subjek I, You, We, They', konsep: 'V1 | do / do not (don\'t)', level: 'C2 (Memahami)' },
      { indikator: 'Subjek He, She, It', konsep: 'V1 + s/es | does / does not (doesn\'t)', level: 'C3 (Menerapkan)' },
      { indikator: 'Aturan verb setelah does/doesn\'t', konsep: 'Kembali ke Verb 1 dasar', level: 'C3 (Menerapkan)' },
      { indikator: 'Fungsi kalimat', konsep: 'Rutinitas, fakta umum, jadwal', level: 'C2 (Memahami)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'She ___ to school by bicycle every morning.', options: { A: 'go', B: 'goes', C: 'going', D: 'went' }, answer: 'B', explanation: 'Subjek tunggal "She" membutuhkan tambahan -es pada kata kerja "go" menjadi "goes".' },
      { no: 2, type: 'pilgan', question: 'They ___ football in the yard every Sunday.', options: { A: 'plays', B: 'playing', C: 'play', D: 'played' }, answer: 'C', explanation: 'Subjek "They" menggunakan Verb 1 dasar tanpa -s/-es: "play".' },
      { no: 3, type: 'pilgan', question: '___ your brother like spicy food?', options: { A: 'Do', B: 'Does', C: 'Is', D: 'Are' }, answer: 'B', explanation: '"Your brother" adalah subjek tunggal (he), jadi kata tanya verbalnya adalah "Does".' },
      { no: 4, type: 'pilgan', question: 'My father ___ drink coffee at night.', options: { A: 'don\'t', B: 'doesn\'t', C: 'isn\'t', D: 'aren\'t' }, answer: 'B', explanation: '"My father" adalah subjek tunggal (he), maka negatifnya memakai "doesn\'t".' },
      { no: 5, type: 'pilgan', question: 'Does Rani ___ her homework after dinner?', options: { A: 'finishes', B: 'finished', C: 'finish', D: 'finishing' }, answer: 'C', explanation: 'Karena sudah ada "Does", kata kerja wajib kembali ke bentuk dasar "finish".' },
      { no: 6, type: 'pilgan', question: 'The sun ___ in the east.', options: { A: 'rise', B: 'rises', C: 'rising', D: 'rose' }, answer: 'B', explanation: 'Fakta umum memakai Simple Present Tense; "the sun" tunggal (it) jadi memakai "rises".' },
      { no: 7, type: 'pilgan', question: 'We ___ always on time for class.', options: { A: 'is', B: 'am', C: 'are', D: 'do' }, answer: 'C', explanation: 'Kalimat nominal (tanpa kata kerja aksi) dengan subjek "We" menggunakan to be "are".' },
      { no: 8, type: 'pilgan', question: 'I usually ___ up at 5 a.m.', options: { A: 'wakes', B: 'wake', C: 'waking', D: 'woke' }, answer: 'B', explanation: 'Subjek "I" selalu memakai Verb 1 dasar tanpa -s: "wake".' },
      { no: 9, type: 'pilgan', question: 'Choose the correct negative sentence:', options: { A: 'He doesn\'t plays guitar.', B: 'He don\'t play guitar.', C: 'He doesn\'t play guitar.', D: 'He not play guitar.' }, answer: 'C', explanation: 'Pola negatif subjek "He" adalah He + doesn\'t + V1 dasar (play).' },
      { no: 10, type: 'pilgan', question: 'Rina and Dita ___ to the library every Friday.', options: { A: 'goes', B: 'go', C: 'going', D: 'gone' }, answer: 'B', explanation: '"Rina and Dita" adalah dua orang (jamak/they), sehingga memakai "go".' },
    ],
    faqs: [
      { question: 'Kenapa kalimat "He doesn\'t plays" itu salah?', answer: 'Karena huruf -s sudah pindah ke kata bantu "does". Jadi kata kerja utamanya cukup "play".' },
      { question: 'Apa beda kalimat verbal dan nominal?', answer: 'Verbal memakai kata kerja aksi (go, study, play), sedangkan nominal memakai to be (am, is, are) diikuti kata sifat/benda/tempat.' },
      { question: 'Bisa latihan grammar Inggris lain di TugasMu?', answer: 'Bisa! Cek juga tool Grammar Bahasa Inggris TugasMu untuk koreksi kalimatmu secara langsung.' },
    ],
    relatedKamusSlugs: [{ slug: 'kalimat-pasif', label: 'Kalimat Pasif' }, { slug: 'sinonim', label: 'Sinonim' }],
    relatedBlogCategory: 'bahasa-inggris',
    relatedBlogLabel: 'Bahasa Inggris',
    updatedAt: UPDATED_AT,
  },
];
