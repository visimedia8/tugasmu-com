import type { BankSoalPack } from './types';

const UPDATED_AT = '2026-12-23T00:00:00.000Z';

export const SD_PACKS: BankSoalPack[] = [
  {
    slug: 'pecahan-kelas-5',
    jenjang: 'sd',
    jenjangLabel: 'SD',
    kelas: '5',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Pecahan Kelas 5 SD & Pembahasan',
    title: 'Soal Latihan Pecahan Kelas 5 SD & Kunci Jawaban Lengkap | TugasMu',
    description:
      'Kerjakan 10 soal latihan pecahan kelas 5 SD interaktif: penjumlahan, pengurangan, pecahan senilai, desimal, dan soal cerita lengkap pembahasan.',
    targetKeyword: 'soal latihan pecahan kelas 5 SD',
    directAnswer:
      'Paket soal latihan pecahan kelas 5 SD ini berisi 10 soal pilihan ganda (A–D) yang dirancang sesuai Kurikulum Merdeka. Materi mencakup pecahan senilai, penyederhanaan pecahan, penjumlahan dan pengurangan beda penyebut, perkalian sederhana, konversi ke desimal, serta soal cerita sehari-hari. Setiap soal dilengkapi kunci jawaban dan pembahasan langkah demi langkah supaya kamu atau anak di rumah cepat paham.',
    proseSections: [
      {
        heading: 'Konsep Penting Pecahan yang Sering Keluar di Ujian Kelas 5',
        paragraphs: [
          'Di kelas 5 SD, pecahan mulai terasa menantang karena penyebutnya tidak lagi sama. Sebelum menjumlahkan atau mengurangkan, kamu wajib menyamakan penyebut terlebih dahulu menggunakan KPK (Kelipatan Persekutuan Terkecil). Kebiasaan menjumlahkan pembilang dengan pembilang dan penyebut dengan penyebut adalah kesalahan paling sering terjadi saat ulangan harian.',
          'Selain operasi hitung dasar, guru juga suka menguji kemampuan mengubah bentuk pecahan biasa menjadi pecahan campuran atau desimal. Cara termudah adalah membagi pembilang dengan penyebut atau mengubah penyebut menjadi 10, 100, atau 1000. Setelah kamu menguasai konsep dasar ini, soal cerita menjadi jauh lebih gampang dikerjakan.',
        ],
      },
      {
        heading: 'Cara Cepat Menghindari Jebakan Soal Cerita Pecahan',
        paragraphs: [
          'Jebakan utama pada soal cerita pecahan terletak pada kata kunci seperti "sisa", "digunakan", atau "diberikan kepada". Biasanya kamu perlu membaca kalimat terakhir dulu untuk tahu apakah soal meminta bagian yang terpakai atau bagian yang tersisa. Dengan latihan 10 soal di atas secara bertahap, kemampuanmu membaca pola soal cerita akan terasah dengan sendirinya.',
          'Jika kamu orang tua yang mendampingi belajar di rumah, biarkan anak mengerjakan seluruh nomor tanpa melihat kunci terlebih dahulu. Setelah skor muncul, bahas hanya nomor yang salah menggunakan benda nyata seperti potongan kue atau garis bilangan. Kalau butuh variasi angka baru, kamu bisa langsung menduplikasi paket ini ke Studio Buat Soal TugasMu.',
        ],
      },
    ],
    tableIntro: 'Berikut rangkuman indikator dan fokus materi dalam paket 10 soal pecahan kelas 5 SD:',
    summaryTable: [
      { indikator: 'Menentukan pecahan senilai dan bentuk paling sederhana', konsep: 'Bagi/kali pembilang & penyebut dengan bilangan sama', level: 'C2 (Memahami)' },
      { indikator: 'Menjumlahkan dan mengurangkan pecahan beda penyebut', konsep: 'Samakan penyebut dengan KPK terlebih dahulu', level: 'C3 (Menerapkan)' },
      { indikator: 'Mengubah pecahan biasa ke campuran dan desimal', konsep: 'Pembagian bersusun atau penyebut 10/100', level: 'C3 (Menerapkan)' },
      { indikator: 'Menyelesaikan soal cerita sisa dan bagian pecahan', konsep: 'Pemodelan matematika sehari-hari', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Pecahan yang senilai dengan 3/4 adalah...', options: { A: '6/10', B: '9/12', C: '12/15', D: '6/12' }, answer: 'B', explanation: 'Kalikan pembilang dan penyebut dengan 3: (3×3)/(4×3) = 9/12.' },
      { no: 2, type: 'pilgan', question: 'Bentuk paling sederhana dari pecahan 18/24 adalah...', options: { A: '9/12', B: '6/8', C: '3/4', D: '2/3' }, answer: 'C', explanation: 'FPB dari 18 dan 24 adalah 6. Maka 18:6 = 3 dan 24:6 = 4, hasilnya 3/4.' },
      { no: 3, type: 'pilgan', question: 'Hasil dari 1/3 + 1/6 adalah...', options: { A: '2/9', B: '1/2', C: '2/6', D: '3/9' }, answer: 'B', explanation: 'KPK dari 3 dan 6 adalah 6. Ubah 1/3 menjadi 2/6, lalu 2/6 + 1/6 = 3/6 = 1/2.' },
      { no: 4, type: 'pilgan', question: 'Hasil dari 3/4 - 1/2 adalah...', options: { A: '2/2', B: '1/4', C: '2/4', D: '1/6' }, answer: 'B', explanation: 'Ubah 1/2 menjadi 2/4. Lalu 3/4 - 2/4 = 1/4.' },
      { no: 5, type: 'pilgan', question: 'Bentuk pecahan campuran dari 11/4 adalah...', options: { A: '2 1/4', B: '2 3/4', C: '3 1/4', D: '1 3/4' }, answer: 'B', explanation: '11 dibagi 4 mendapat 2 dengan sisa 3, sehingga ditulis 2 3/4.' },
      { no: 6, type: 'pilgan', question: 'Bentuk desimal dari pecahan 3/5 adalah...', options: { A: '0,3', B: '0,5', C: '0,6', D: '0,75' }, answer: 'C', explanation: 'Kalikan pembilang dan penyebut dengan 2 menjadi 6/10 = 0,6.' },
      { no: 7, type: 'pilgan', question: 'Ibu membeli 2/3 kg gula dan membeli lagi 1/4 kg. Total gula Ibu adalah... kg.', options: { A: '3/7', B: '11/12', C: '3/12', D: '9/12' }, answer: 'B', explanation: 'KPK dari 3 dan 4 adalah 12. 2/3 = 8/12 dan 1/4 = 3/12. Total = 11/12 kg.' },
      { no: 8, type: 'pilgan', question: 'Hasil dari 2/5 × 15 adalah...', options: { A: '3', B: '5', C: '6', D: '10' }, answer: 'C', explanation: '15 dibagi 5 sama dengan 3, lalu dikalikan 2 hasilnya 6.' },
      { no: 9, type: 'pilgan', question: 'Urutan pecahan dari yang terkecil ke terbesar adalah 1/2, 1/4, 3/4. Urutan yang benar adalah...', options: { A: '1/2, 1/4, 3/4', B: '1/4, 1/2, 3/4', C: '3/4, 1/2, 1/4', D: '1/4, 3/4, 1/2' }, answer: 'B', explanation: 'Ubah ke perempat: 1/4, 2/4, 3/4. Jadi urutan terkecil adalah 1/4, 1/2, 3/4.' },
      { no: 10, type: 'pilgan', question: 'Rani memiliki pita sepanjang 1 meter. Sebanyak 3/8 meter digunakan untuk menghias kado. Sisa pita Rani adalah... meter.', options: { A: '3/8', B: '4/8', C: '5/8', D: '7/8' }, answer: 'C', explanation: '1 meter sama dengan 8/8 meter. Maka 8/8 - 3/8 = 5/8 meter.' },
    ],
    faqs: [
      { question: 'Bagaimana cara menyamakan penyebut pecahan dengan cepat?', answer: 'Cari KPK dari kedua penyebutnya. Kalau salah satu penyebut merupakan kelipatan penyebut lain (misal 3 dan 6), cukup pakai penyebut yang lebih besar.' },
      { question: 'Apakah soal pecahan ini bisa dicetak jadi LKS di rumah?', answer: 'Bisa! Klik tombol Duplikat & Edit di Studio untuk langsung mencetak sebagai LKS rapi dengan kunci jawaban terpisah di halaman belakang.' },
      { question: 'Apakah materi ini sesuai Kurikulum Merdeka kelas 5?', answer: 'Ya, seluruh indikator soal mengikuti Capaian Pembelajaran bilangan pecahan fase C (kelas 5–6 SD).' },
    ],
    relatedKamusSlugs: [{ slug: 'pecahan-campuran', label: 'Pecahan Campuran' }, { slug: 'bilangan-prima', label: 'Bilangan Prima' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'bangun-datar-kelas-4',
    jenjang: 'sd',
    jenjangLabel: 'SD',
    kelas: '4',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Bangun Datar Kelas 4 SD',
    title: 'Latihan Soal Bangun Datar Kelas 4 SD (Keliling & Luas) | TugasMu',
    description:
      'Paket 10 soal latihan bangun datar kelas 4 SD interaktif: ciri persegi, persegi panjang, segitiga, keliling, dan luas lengkap pembahasan.',
    targetKeyword: 'latihan soal bangun datar kelas 4 SD',
    directAnswer:
      'Latihan soal bangun datar kelas 4 SD ini memuat 10 soal pilihan ganda lengkap dengan pembahasan mudah dipahami. Cakupannya meliputi ciri-ciri bangun datar (persegi, persegi panjang, segitiga, jajargenjang), rumus keliling dan luas dasar, serta penerapan sederhana pada benda sekitar seperti ubin dan papan tulis.',
    proseSections: [
      {
        heading: 'Memahami Perbedaan Keliling dan Luas pada Bangun Datar',
        paragraphs: [
          'Banyak siswa kelas 4 SD masih tertukar antara rumus keliling dan luas. Cara gampang mengingatnya: keliling adalah panjang pagar yang mengitari seluruh sisi luar bangun, sehingga satuannya tetap cm atau m. Sementara luas adalah isi permukaan bagian dalam yang ditutup ubin, sehingga satuannya pakai persegi (cm² atau m²).',
          'Begitu kamu paham bedanya, kamu tidak akan mudah salah rumus meski soalnya dibalik. Misalnya saat diketahui keliling persegi dan kamu diminta mencari panjang sisinya.',
        ],
      },
      {
        heading: 'Tips Mengerjakan Soal Ciri Bangun Datar Tanpa Menghafal Kaku',
        paragraphs: [
          'Daripada menghafal tabel panjang, coba gambar bangun datarnya di kertas coretan sambil menandai sisi yang sama panjang dan sudut siku-siku. Persegi punya 4 sisi sama panjang dan 4 sudut siku-siku, sedangkan belah ketupat punya 4 sisi sama panjang tapi sudutnya tidak harus siku-siku.',
          'Gunakan latihan 10 soal di atas untuk mengecek penguasaan konsep. Setelah selesai, baca pembahasan pada nomor yang masih keliru supaya semakin mantap menghadapi ulangan harian.',
        ],
      },
    ],
    tableIntro: 'Ringkasan rumus inti yang diujikan pada 10 soal bangun datar kelas 4 SD:',
    summaryTable: [
      { indikator: 'Menghitung keliling dan luas persegi', konsep: 'K = 4 × s | L = s × s', level: 'C3 (Menerapkan)' },
      { indikator: 'Menghitung keliling dan luas persegi panjang', konsep: 'K = 2 × (p + l) | L = p × l', level: 'C3 (Menerapkan)' },
      { indikator: 'Mengidentifikasi ciri-ciri segitiga dan segi empat', konsep: 'Jumlah sisi, sudut siku-siku, simetri', level: 'C2 (Memahami)' },
      { indikator: 'Menghitung luas segitiga siku-siku sederhana', konsep: 'L = 1/2 × alas × tinggi', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Bangun datar yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku adalah...', options: { A: 'Persegi panjang', B: 'Persegi', C: 'Jajargenjang', D: 'Trapesium' }, answer: 'B', explanation: 'Persegi memiliki 4 sisi sama panjang dan keempat sudutnya siku-siku (90°).' },
      { no: 2, type: 'pilgan', question: 'Keliling sebuah persegi dengan panjang sisi 9 cm adalah...', options: { A: '18 cm', B: '27 cm', C: '36 cm', D: '81 cm' }, answer: 'C', explanation: 'Keliling persegi = 4 × sisi = 4 × 9 = 36 cm.' },
      { no: 3, type: 'pilgan', question: 'Luas sebuah persegi dengan panjang sisi 7 cm adalah...', options: { A: '14 cm²', B: '28 cm²', C: '42 cm²', D: '49 cm²' }, answer: 'D', explanation: 'Luas persegi = sisi × sisi = 7 × 7 = 49 cm².' },
      { no: 4, type: 'pilgan', question: 'Sebuah buku berbentuk persegi panjang memiliki panjang 12 cm dan lebar 8 cm. Keliling buku tersebut adalah...', options: { A: '20 cm', B: '40 cm', C: '48 cm', D: '96 cm' }, answer: 'B', explanation: 'K = 2 × (p + l) = 2 × (12 + 8) = 2 × 20 = 40 cm.' },
      { no: 5, type: 'pilgan', question: 'Luas persegi panjang dengan panjang 10 cm dan lebar 6 cm adalah...', options: { A: '16 cm²', B: '32 cm²', C: '60 cm²', D: '64 cm²' }, answer: 'C', explanation: 'L = p × l = 10 × 6 = 60 cm².' },
      { no: 6, type: 'pilgan', question: 'Keliling sebuah persegi adalah 40 cm. Panjang sisi persegi tersebut adalah...', options: { A: '8 cm', B: '10 cm', C: '12 cm', D: '20 cm' }, answer: 'B', explanation: 'sisi = Keliling : 4 = 40 : 4 = 10 cm.' },
      { no: 7, type: 'pilgan', question: 'Segitiga yang ketiga sisinya sama panjang disebut segitiga...', options: { A: 'Sama kaki', B: 'Sama sisi', C: 'Siku-siku', D: 'Sembarang' }, answer: 'B', explanation: 'Segitiga sama sisi memiliki tiga sisi sama panjang dan tiga sudut masing-masing 60°.' },
      { no: 8, type: 'pilgan', question: 'Sebuah segitiga memiliki alas 8 cm dan tinggi 5 cm. Luas segitiga tersebut adalah...', options: { A: '13 cm²', B: '20 cm²', C: '40 cm²', D: '80 cm²' }, answer: 'B', explanation: 'L = 1/2 × alas × tinggi = 1/2 × 8 × 5 = 20 cm².' },
      { no: 9, type: 'pilgan', question: 'Besar sudut siku-siku adalah...', options: { A: '45°', B: '60°', C: '90°', D: '180°' }, answer: 'C', explanation: 'Sudut siku-siku membentuk huruf L dengan besar tepat 90°.' },
      { no: 10, type: 'pilgan', question: 'Keliling segitiga sama sisi dengan panjang sisi 11 cm adalah...', options: { A: '22 cm', B: '33 cm', C: '44 cm', D: '121 cm' }, answer: 'B', explanation: 'Keliling segitiga sama sisi = 3 × sisi = 3 × 11 = 33 cm.' },
    ],
    faqs: [
      { question: 'Apa satuan yang benar untuk luas dan keliling?', answer: 'Keliling memakai satuan panjang biasa (cm, m), sedangkan luas memakai satuan persegi (cm², m²).' },
      { question: 'Apakah bisa dipakai untuk latihan persiapan PTS kelas 4 SD?', answer: 'Ya, soal-soal ini mencakup kompetensi inti bangun datar semester 1 dan 2 sesuai Kurikulum Merdeka.' },
      { question: 'Bagaimana cara membuat soal tambahan dengan angka berbeda?', answer: 'Klik tombol Duplikat & Edit di Studio untuk meminta AI menyusun variasi soal baru dalam hitungan detik.' },
    ],
    relatedKamusSlugs: [{ slug: 'sudut-sehadap', label: 'Sudut Sehadap' }, { slug: 'teorema-pythagoras', label: 'Teorema Pythagoras' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'ekosistem-dan-rantai-makanan-kelas-5',
    jenjang: 'sd',
    jenjangLabel: 'SD',
    kelas: '5',
    mapel: 'IPA',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Ekosistem Kelas 5 SD',
    title: 'Soal Latihan Ekosistem & Rantai Makanan Kelas 5 SD | TugasMu',
    description:
      'Kerjakan 10 soal latihan IPA ekosistem dan rantai makanan kelas 5 SD interaktif lengkap pembahasan: biotik, abiotik, produsen, konsumen, dan simbiosis.',
    targetKeyword: 'soal latihan ekosistem kelas 5 SD',
    directAnswer:
      'Paket soal latihan ekosistem kelas 5 SD ini berisi 10 soal pilihan ganda IPA (IPAS Kurikulum Merdeka) yang membahas komponen biotik dan abiotik, peran produsen, konsumen, dan pengurai dalam rantai makanan, serta jenis simbiosis. Setiap soal disertai pembahasan singkat agar kamu memahami hubungan antar makhluk hidup secara utuh.',
    proseSections: [
      {
        heading: 'Komponen Biotik, Abiotik, dan Aliran Energi dalam Rantai Makanan',
        paragraphs: [
          'Ekosistem terbentuk dari interaksi antara komponen biotik (makhluk hidup seperti tumbuhan, hewan, dan jamur) dengan komponen abiotik (benda tak hidup seperti air, cahaya matahari, tanah, dan udara). Jika salah satu komponen terganggu, keseimbangan ekosistem ikut berubah.',
          'Dalam rantai makanan, tumbuhan selalu menjadi produsen karena mampu membuat makanannya sendiri lewat fotosintesis. Energi lalu berpindah ke konsumen tingkat 1 (pemakan tumbuhan), konsumen tingkat 2, hingga akhirnya diuraikan kembali oleh dekomposer seperti bakteri dan jamur.',
        ],
      },
      {
        heading: 'Mengenal Tiga Jenis Simbiosis di Alam Sekitar',
        paragraphs: [
          'Selain rantai makanan, soal ujian IPA kelas 5 juga sering menanyakan simbiosis. Mutualisme terjadi saat keduanya untung (contoh: kupu-kupu dan bunga). Komensalisme saat satu untung dan satu tidak dirugikan (contoh: anggrek di pohon mangga). Parasitisme saat satu untung dan satu dirugikan (contoh: benalu di pohon inang).',
          'Kerjakan 10 soal di atas untuk menguji ingatanmu, lalu simpan atau cetak jika kamu ingin mengulanginya menjelang penilaian akhir semester.',
        ],
      },
    ],
    tableIntro: 'Daftar topik IPA yang tercakup pada paket soal ekosistem kelas 5 SD ini:',
    summaryTable: [
      { indikator: 'Membedakan komponen biotik dan abiotik', konsep: 'Makhluk hidup vs benda tak hidup', level: 'C2 (Memahami)' },
      { indikator: 'Menentukan peran dalam rantai makanan', konsep: 'Produsen, konsumen I–III, pengurai', level: 'C3 (Menerapkan)' },
      { indikator: 'Menganalisis dampak perubahan populasi', konsep: 'Keseimbangan ekosistem sawah/hutan', level: 'C4 (Menganalisis)' },
      { indikator: 'Mengklasifikasikan jenis simbiosis', konsep: 'Mutualisme, komensalisme, parasitisme', level: 'C2 (Memahami)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Berikut ini yang termasuk komponen abiotik dalam ekosistem kolam adalah...', options: { A: 'Ikan mas', B: 'Tanaman teratai', C: 'Air dan batu', D: 'Katak' }, answer: 'C', explanation: 'Komponen abiotik adalah benda tak hidup, seperti air, batu, tanah, dan cahaya matahari.' },
      { no: 2, type: 'pilgan', question: 'Dalam rantai makanan di sawah: Padi → Belalang → Katak → Ular. Organisme yang berperan sebagai produsen adalah...', options: { A: 'Belalang', B: 'Katak', C: 'Padi', D: 'Ular' }, answer: 'C', explanation: 'Padi adalah tumbuhan hijau yang mampu membuat makanan sendiri melalui fotosintesis.' },
      { no: 3, type: 'pilgan', question: 'Hewan yang hanya memakan tumbuhan disebut...', options: { A: 'Karnivora', B: 'Herbivora', C: 'Omnivora', D: 'Pengurai' }, answer: 'B', explanation: 'Herbivora adalah pemakan tumbuhan, contohnya sapi, kambing, dan belalang.' },
      { no: 4, type: 'pilgan', question: 'Jamur dan bakteri dalam ekosistem berperan sebagai...', options: { A: 'Produsen', B: 'Konsumen puncak', C: 'Dekomposer (pengurai)', D: 'Herbivora' }, answer: 'C', explanation: 'Jamur dan bakteri menguraikan sisa makhluk hidup yang mati menjadi zat hara bagi tanah.' },
      { no: 5, type: 'pilgan', question: 'Jika populasi ular di sawah berkurang drastis, dampak yang paling mungkin terjadi adalah...', options: { A: 'Populasi tikus meningkat', B: 'Populasi padi meningkat', C: 'Populasi tikus habis', D: 'Tidak terjadi perubahan' }, answer: 'A', explanation: 'Ular memangsa tikus, sehingga jika ular berkurang maka jumlah tikus akan melonjak.' },
      { no: 6, type: 'pilgan', question: 'Hubungan antara lebah dan bunga yang saling menguntungkan disebut simbiosis...', options: { A: 'Parasitisme', B: 'Komensalisme', C: 'Mutualisme', D: 'Kompetisi' }, answer: 'C', explanation: 'Lebah mendapat nektar dan bunga terbantu penyerbukannya, sehingga keduanya diuntungkan.' },
      { no: 7, type: 'pilgan', question: 'Benalu yang menempel pada pohon mangga merupakan contoh simbiosis...', options: { A: 'Mutualisme', B: 'Komensalisme', C: 'Parasitisme', D: 'Netralisme' }, answer: 'C', explanation: 'Benalu menyerap makanan dari pohon mangga sehingga pohon mangga dirugikan.' },
      { no: 8, type: 'pilgan', question: 'Sumber energi utama bagi seluruh ekosistem di bumi adalah...', options: { A: 'Bulan', B: 'Angin', C: 'Cahaya matahari', D: 'Batu bara' }, answer: 'C', explanation: 'Cahaya matahari dibutuhkan tumbuhan untuk fotosintesis yang menjadi awal aliran energi.' },
      { no: 9, type: 'pilgan', question: 'Kumpulan beberapa rantai makanan yang saling berhubungan disebut...', options: { A: 'Populasi', B: 'Jaring-jaring makanan', C: 'Habitat', D: 'Komunitas' }, answer: 'B', explanation: 'Jaring-jaring makanan adalah gabungan banyak rantai makanan dalam satu ekosistem.' },
      { no: 10, type: 'pilgan', question: 'Anggrek yang menumpang hidup di batang pohon besar tanpa merugikan pohon tersebut adalah contoh simbiosis...', options: { A: 'Mutualisme', B: 'Parasitisme', C: 'Komensalisme', D: 'Predasi' }, answer: 'C', explanation: 'Anggrek mendapat tempat tumbuh yang cukup cahaya, sementara pohon inang tidak dirugikan.' },
    ],
    faqs: [
      { question: 'Apa perbedaan rantai makanan dan jaring-jaring makanan?', answer: 'Rantai makanan hanya menunjukkan satu jalur aliran energi lurus, sedangkan jaring-jaring makanan menggabungkan banyak rantai makanan yang saling bercabang.' },
      { question: 'Apakah soal ini cocok untuk IPAS Kurikulum Merdeka?', answer: 'Ya, materi ekosistem termasuk dalam topik utama IPAS SD kelas 5 Kurikulum Merdeka.' },
      { question: 'Bisakah saya menambahkan soal tentang ekosistem laut atau hutan?', answer: 'Bisa, cukup klik tombol Duplikat & Edit di Studio lalu tambah soal baru atau generate ulang dengan AI.' },
    ],
    relatedKamusSlugs: [{ slug: 'ekosistem', label: 'Ekosistem' }, { slug: 'fotosintesis', label: 'Fotosintesis' }],
    relatedBlogCategory: 'ipa',
    relatedBlogLabel: 'IPA',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'ide-pokok-paragraf-kelas-6',
    jenjang: 'sd',
    jenjangLabel: 'SD',
    kelas: '6',
    mapel: 'Bahasa Indonesia',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Ide Pokok Kelas 6 SD',
    title: 'Latihan Soal Ide Pokok Paragraf Kelas 6 SD & Kunci Jawaban | TugasMu',
    description:
      'Uji kemampuan membaca dengan 10 soal latihan ide pokok paragraf kelas 6 SD: kalimat utama, deduktif, induktif, dan simpulan bacaan lengkap pembahasan.',
    targetKeyword: 'latihan soal ide pokok kelas 6 SD',
    directAnswer:
      'Halaman ini menyediakan 10 soal latihan ide pokok paragraf kelas 6 SD dengan kunci jawaban dan penjelasan langsung. Materi mencakup cara menemukan kalimat utama, membedakan paragraf deduktif dan induktif, serta menentukan simpulan yang tepat dari teks informasi pendek.',
    proseSections: [
      {
        heading: 'Langkah Cepat Menemukan Ide Pokok Tanpa Bingung',
        paragraphs: [
          'Ide pokok adalah inti pembahasan dalam sebuah paragraf. Untuk menemukannya, cari dulu kalimat utama—biasanya terletak di kalimat pertama (paragraf deduktif) atau kalimat terakhir (paragraf induktif). Kalimat lain yang berisi contoh, angka rincian, atau alasan disebut kalimat penjelas.',
          'Setelah kalimat utama ketemu, ringkas maknanya menjadi frasa yang padat. Hati-hati dengan pilihan jawaban yang terlalu sempit (hanya menyebut satu contoh) atau terlalu luas (membahas hal di luar teks).',
        ],
      },
      {
        heading: 'Ciri Paragraf Deduktif dan Induktif pada Ujian Sekolah',
        paragraphs: [
          'Paragraf induktif sangat mudah dikenali dari kata penghubung kesimpulan di kalimat terakhir, seperti "oleh karena itu", "jadi", atau "dengan demikian". Sebaliknya, paragraf deduktif langsung menyatakan topik umum di awal lalu dijelaskan satu per satu pada kalimat berikutnya.',
          'Latih kepekaan membaca cepatmu lewat 10 soal di atas. Jika masih ada yang salah, baca pembahasan di bawah setiap nomor untuk melihat letak kalimat utamanya.',
        ],
      },
    ],
    tableIntro: 'Peta materi Bahasa Indonesia pada latihan soal ide pokok kelas 6 SD:',
    summaryTable: [
      { indikator: 'Menentukan kalimat utama dalam paragraf', konsep: 'Cek kalimat awal atau akhir', level: 'C2 (Memahami)' },
      { indikator: 'Menemukan ide pokok paragraf', konsep: 'Intisari kalimat utama secara ringkas', level: 'C3 (Menerapkan)' },
      { indikator: 'Membedakan deduktif dan induktif', konsep: 'Posisi kalimat utama di awal vs akhir', level: 'C2 (Memahami)' },
      { indikator: 'Menyimpulkan isi teks informasi', konsep: 'Gabungan fakta utama tanpa opini baru', level: 'C4 (Menganalisis)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Ide pokok sebuah paragraf adalah...', options: { A: 'Kalimat paling panjang', B: 'Gagasan utama yang menjadi inti paragraf', C: 'Contoh yang ada di tengah paragraf', D: 'Judul bacaan secara keseluruhan' }, answer: 'B', explanation: 'Ide pokok merupakan gagasan utama atau inti permasalahan yang dibahas dalam satu paragraf.' },
      { no: 2, type: 'pilgan', question: 'Paragraf yang kalimat utamanya terletak di awal paragraf disebut paragraf...', options: { A: 'Induktif', B: 'Deduktif', C: 'Campuran', D: 'Naratif' }, answer: 'B', explanation: 'Deduktif berasal dari pola umum ke khusus, sehingga kalimat utamanya berada di awal.' },
      { no: 3, type: 'pilgan', question: '"Olahraga pagi sangat baik untuk kesehatan tubuh. Berlari kecil selama 20 menit dapat melancarkan peredaran darah dan meningkatkan kebugaran." Ide pokok paragraf tersebut adalah...', options: { A: 'Cara berlari pagi', B: 'Manfaat olahraga pagi bagi kesehatan', C: 'Durasi tidur malam', D: 'Jenis sepatu lari' }, answer: 'B', explanation: 'Kalimat pertama adalah kalimat utama yang menyatakan manfaat olahraga pagi.' },
      { no: 4, type: 'pilgan', question: 'Kalimat yang berfungsi menjelaskan kalimat utama disebut kalimat...', options: { A: 'Utama', B: 'Penjelas', C: 'Tanya', D: 'Perintah' }, answer: 'B', explanation: 'Kalimat penjelas berisi rincian, alasan, atau contoh yang mendukung kalimat utama.' },
      { no: 5, type: 'pilgan', question: 'Kata penghubung yang sering menandai kalimat utama di akhir paragraf (induktif) adalah...', options: { A: 'Misalnya', B: 'Selain itu', C: 'Oleh karena itu', D: 'Pertama' }, answer: 'C', explanation: '"Oleh karena itu", "jadi", dan "dengan demikian" adalah penanda simpulan di akhir paragraf.' },
      { no: 6, type: 'pilgan', question: '"Air bersih mulai sulit ditemukan di beberapa daerah saat kemarau. Banyak sumur warga mengering. Akibatnya, warga harus mengantre untuk membeli air." Ide pokok paragraf ini adalah...', options: { A: 'Warga suka mengantre', B: 'Kesulitan air bersih saat kemarau', C: 'Musim hujan telah tiba', D: 'Harga air turun' }, answer: 'B', explanation: 'Seluruh kalimat menjelaskan dampak sulitnya air bersih saat musim kemarau.' },
      { no: 7, type: 'pilgan', question: 'Dalam satu paragraf yang baik biasanya terdapat... ide pokok.', options: { A: 'Satu', B: 'Tiga', C: 'Lima', D: 'Tak terbatas' }, answer: 'A', explanation: 'Satu paragraf yang padu hanya memuat satu ide pokok agar pembahasan tetap fokus.' },
      { no: 8, type: 'pilgan', question: 'Simpulan yang baik dari sebuah teks harus berdasarkan...', options: { A: 'Pendapat pribadi pembaca', B: 'Fakta dan informasi yang ada di dalam teks', C: 'Judul saja tanpa membaca isi', D: 'Cerita dari teman' }, answer: 'B', explanation: 'Simpulan wajib merujuk pada informasi yang tertulis di dalam paragraf.' },
      { no: 9, type: 'pilgan', question: 'Kalimat berikut yang bersifat sebagai kalimat penjelas adalah...', options: { A: 'Sampah plastik berbahaya bagi laut.', B: 'Contohnya, penyu sering mengira kantong plastik sebagai ubur-ubur.', C: 'Lingkungan bersih membuat kita nyaman.', D: 'Membaca buku menambah wawasan.' }, answer: 'B', explanation: 'Kata "contohnya" menandakan kalimat tersebut memberi rincian pendukung.' },
      { no: 10, type: 'pilgan', question: '"Pohon menghasilkan oksigen yang dibutuhkan manusia. Akar pohon juga membantu menyerap air hujan agar tidak banjir. Jadi, menanam pohon sangat penting bagi kelestarian lingkungan." Jenis paragraf tersebut adalah...', options: { A: 'Deduktif', B: 'Induktif', C: 'Ineratif', D: 'Deskriptif' }, answer: 'B', explanation: 'Kalimat utama berupa simpulan berada di akhir paragraf (ditandai kata "jadi").' },
    ],
    faqs: [
      { question: 'Apa beda kalimat utama dan ide pokok?', answer: 'Kalimat utama adalah satu kalimat utuh di dalam paragraf, sedangkan ide pokok adalah ringkasan inti makna dari kalimat utama tersebut.' },
      { question: 'Apakah satu paragraf boleh punya dua ide pokok?', answer: 'Sebaiknya tidak. Paragraf yang baik hanya memiliki satu ide pokok agar pembaca tidak bingung.' },
      { question: 'Bagaimana cara melatih anak kelas 6 cepat paham ide pokok?', answer: 'Minta anak membaca kalimat pertama dan terakhir setiap paragraf, lalu ceritakan intinya dengan 1 kalimat pendek.' },
    ],
    relatedKamusSlugs: [{ slug: 'paragraf-deduktif', label: 'Paragraf Deduktif' }, { slug: 'paragraf-induktif', label: 'Paragraf Induktif' }],
    relatedBlogCategory: 'bahasa-indonesia',
    relatedBlogLabel: 'Bahasa Indonesia',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'operasi-hitung-campuran-kelas-6',
    jenjang: 'sd',
    jenjangLabel: 'SD',
    kelas: '6',
    mapel: 'Matematika',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Soal Latihan Operasi Hitung Campuran Kelas 6',
    title: 'Soal Latihan Operasi Hitung Campuran Kelas 6 SD & Kunci Jawaban | TugasMu',
    description:
      'Latihan 10 soal operasi hitung campuran kelas 6 SD interaktif: aturan kurung, kali bagi sebelum tambah kurang, bilangan bulat negatif, dan pembahasan.',
    targetKeyword: 'soal latihan operasi hitung campuran kelas 6',
    directAnswer:
      'Paket 10 soal latihan operasi hitung campuran kelas 6 SD ini melatih ketelitian urutan pengerjaan matematika sesuai standar Kurikulum Merdeka. Materi meliputi operasi dalam tanda kurung, perkalian dan pembagian sebelum penjumlahan dan pengurangan, operasi bilangan bulat negatif, serta soal cerita sehari-hari lengkap dengan pembahasan.',
    proseSections: [
      {
        heading: 'Urutan Wajib Operasi Hitung Campuran (KaBaTaKu)',
        paragraphs: [
          'Kunci utama supaya tidak salah hitung adalah disiplin mengikuti urutan prioritas: pertama kerjakan semua operasi di dalam tanda kurung, kedua kerjakan perkalian dan pembagian dari kiri ke kanan, ketiga baru kerjakan penjumlahan dan pengurangan dari kiri ke kanan.',
          'Jika kamu melihat soal seperti 10 + 4 × 3, hasilnya bukan 42 melainkan 22 karena perkalian harus dikerjakan lebih dulu daripada penjumlahan.',
        ],
      },
      {
        heading: 'Aturan Tanda pada Bilangan Bulat Negatif',
        paragraphs: [
          'Saat masuk ke bilangan negatif, ingat aturan sederhana untuk perkalian dan pembagian: tanda sama hasilnya positif (negatif × negatif = positif), tanda berbeda hasilnya negatif (negatif × positif = negatif). Untuk penjumlahan dan pengurangan, bayangkan garis bilangan atau hutang dan uang yang kamu punya.',
          'Setelah mengerjakan 10 soal di atas, cek lagi nomor yang salah untuk melihat apakah kekeliruan ada di urutan operasi atau di tanda negatifnya.',
        ],
      },
    ],
    tableIntro: 'Prioritas aturan yang diujikan pada soal operasi hitung campuran kelas 6:',
    summaryTable: [
      { indikator: 'Prioritas tanda kurung', konsep: 'Kerjakan isi (...) paling pertama', level: 'C2 (Memahami)' },
      { indikator: 'Perkalian & pembagian setara', konsep: 'Urut dari kiri ke kanan', level: 'C3 (Menerapkan)' },
      { indikator: 'Penjumlahan & pengurangan setara', konsep: 'Dikerjakan paling akhir dari kiri ke kanan', level: 'C3 (Menerapkan)' },
      { indikator: 'Bilangan bulat negatif', konsep: 'Tanda sama (+), tanda beda (−)', level: 'C3 (Menerapkan)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Hasil dari 12 + 8 × 3 adalah...', options: { A: '60', B: '36', C: '24', D: '48' }, answer: 'B', explanation: 'Kerjakan perkalian dulu: 8 × 3 = 24. Lalu 12 + 24 = 36.' },
      { no: 2, type: 'pilgan', question: 'Hasil dari (15 + 5) × 4 adalah...', options: { A: '35', B: '60', C: '80', D: '100' }, answer: 'C', explanation: 'Kerjakan dalam kurung dulu: 15 + 5 = 20. Lalu 20 × 4 = 80.' },
      { no: 3, type: 'pilgan', question: 'Hasil dari 40 - 24 : 6 adalah...', options: { A: '2', B: '16', C: '36', D: '34' }, answer: 'C', explanation: 'Kerjakan pembagian dulu: 24 : 6 = 4. Lalu 40 - 4 = 36.' },
      { no: 4, type: 'pilgan', question: 'Hasil dari -8 + 15 adalah...', options: { A: '-23', B: '-7', C: '7', D: '23' }, answer: 'C', explanation: 'Berangkat dari -8 lalu maju 15 langkah ke kanan menghasilkan 7.' },
      { no: 5, type: 'pilgan', question: 'Hasil dari (-6) × (-5) adalah...', options: { A: '-30', B: '-11', C: '11', D: '30' }, answer: 'D', explanation: 'Bilangan negatif dikali bilangan negatif menghasilkan bilangan positif: 30.' },
      { no: 6, type: 'pilgan', question: 'Hasil dari 36 : (-4) + 12 adalah...', options: { A: '3', B: '21', C: '-3', D: '-21' }, answer: 'A', explanation: '36 : (-4) = -9. Lalu -9 + 12 = 3.' },
      { no: 7, type: 'pilgan', question: 'Hasil dari 100 - (25 + 15) × 2 adalah...', options: { A: '20', B: '40', C: '60', D: '120' }, answer: 'A', explanation: 'Dalam kurung: 40. Kali: 40 × 2 = 80. Kurang: 100 - 80 = 20.' },
      { no: 8, type: 'pilgan', question: 'Hasil dari 18 : 3 × 2 adalah...', options: { A: '3', B: '6', C: '9', D: '12' }, answer: 'D', explanation: 'Bagi dan kali setara, kerjakan dari kiri: (18 : 3) × 2 = 6 × 2 = 12.' },
      { no: 9, type: 'pilgan', question: 'Suhu di dalam kulkas -4°C. Setelah listrik padam, suhu naik 9°C. Suhu kulkas sekarang adalah...', options: { A: '-13°C', B: '-5°C', C: '5°C', D: '13°C' }, answer: 'C', explanation: '-4 + 9 = 5°C.' },
      { no: 10, type: 'pilgan', question: 'Budi membeli 3 kotak pensil. Tiap kotak berisi 12 pensil. Lalu 8 pensil diberikan kepada adiknya. Sisa pensil Budi adalah...', options: { A: '24', B: '28', C: '36', D: '44' }, answer: 'B', explanation: '(3 × 12) - 8 = 36 - 8 = 28 pensil.' },
    ],
    faqs: [
      { question: 'Antara perkalian dan pembagian, mana yang dikerjakan duluan?', answer: 'Keduanya setara. Kerjakan saja mana yang muncul lebih dulu dari sebelah kiri.' },
      { question: 'Mengapa negatif dikali negatif hasilnya positif?', answer: 'Itu aturan kesepakatan tanda dalam operasi bilangan bulat: dua tanda negatif saling meniadakan sehingga menjadi positif.' },
      { question: 'Bisa dijadikan tugas kuis kelas?', answer: 'Bisa banget! Klik Duplikat & Edit di Studio untuk langsung dapat link kuis WhatsApp.' },
    ],
    relatedKamusSlugs: [{ slug: 'bilangan-prima', label: 'Bilangan Prima' }, { slug: 'aljabar', label: 'Aljabar' }],
    relatedBlogCategory: 'matematika',
    relatedBlogLabel: 'Matematika',
    updatedAt: UPDATED_AT,
  },
  {
    slug: 'sifat-cahaya-dan-bunyi-kelas-4',
    jenjang: 'sd',
    jenjangLabel: 'SD',
    kelas: '4',
    mapel: 'IPA',
    kurikulum: 'Kurikulum Merdeka',
    h1: 'Latihan Soal Sifat Cahaya Kelas 4 SD',
    title: 'Latihan Soal Sifat Cahaya & Bunyi Kelas 4 SD | TugasMu',
    description:
      'Kerjakan 10 soal latihan IPA sifat cahaya dan bunyi kelas 4 SD interaktif lengkap pembahasan: merambat lurus, pemantulan, pembiasan, dan bunyi.',
    targetKeyword: 'latihan soal sifat cahaya kelas 4 SD',
    directAnswer:
      'Paket soal latihan sifat cahaya dan bunyi kelas 4 SD ini terdiri dari 10 soal pilihan ganda IPAS sesuai Kurikulum Merdeka. Topik mencakup sifat cahaya (merambat lurus, menembus benda bening, dipantulkan, dibiaskan, diuraikan) serta sifat dasar bunyi seperti medium perambatan dan bunyi pantul.',
    proseSections: [
      {
        heading: 'Lima Sifat Utama Cahaya yang Wajib Kamu Tahu',
        paragraphs: [
          'Cahaya punya sifat unik yang gampang dilihat sehari-hari. Pertama, cahaya merambat lurus seperti sorot lampu senter. Kedua, cahaya menembus benda bening seperti kaca jendela. Ketiga, cahaya dapat dipantulkan seperti saat kamu bercermin.',
          'Keempat, cahaya dapat dibiaskan ketika berpindah dari udara ke air sehingga sedotan dalam gelas tampak bengkok. Kelima, cahaya dapat diuraikan menjadi spektrum warna pelangi ketika melewati titik air hujan atau prisma.',
        ],
      },
      {
        heading: 'Mengenal Perambatan dan Pemantulan Bunyi',
        paragraphs: [
          'Berbeda dengan cahaya yang bisa merambat di ruang hampa, bunyi membutuhkan medium (benda padat, cair, atau gas) untuk sampai ke telinga kita. Selain itu, bunyi juga bisa memantul pada dinding keras membentuk gema atau gaung.',
          'Uji pemahamanmu lewat 10 soal pilihan ganda di atas dan perhatikan contoh peristiwa sehari-hari di tiap pembahasannya.',
        ],
      },
    ],
    tableIntro: 'Daftar sifat cahaya dan bunyi yang muncul pada 10 soal latihan ini:',
    summaryTable: [
      { indikator: 'Mengidentifikasi sifat cahaya merambat lurus', konsep: 'Sorot senter, celah jendela', level: 'C2 (Memahami)' },
      { indikator: 'Membedakan pemantulan dan pembiasan cahaya', konsep: 'Cermin vs sedotan tampak bengkok', level: 'C3 (Menerapkan)' },
      { indikator: 'Menjelaskan penguraian cahaya', konsep: 'Terbentuknya warna pelangi', level: 'C2 (Memahami)' },
      { indikator: 'Menjelaskan medium perambatan bunyi', konsep: 'Padat, cair, gas (tidak di hampa udara)', level: 'C2 (Memahami)' },
    ],
    questions: [
      { no: 1, type: 'pilgan', question: 'Sinar senter yang lurus di malam hari membuktikan bahwa cahaya...', options: { A: 'Dapat dibiaskan', B: 'Merambat lurus', C: 'Dapat diuraikan', D: 'Tidak bisa dipantulkan' }, answer: 'B', explanation: 'Sorotan lurus dari lampu senter menunjukkan sifat cahaya merambat lurus.' },
      { no: 2, type: 'pilgan', question: 'Pensil yang dimasukkan ke dalam gelas berisi air tampak patah karena cahaya...', options: { A: 'Dipantulkan', B: 'Dibiaskan', C: 'Diserap', D: 'Dihasilkan' }, answer: 'B', explanation: 'Pembelokan arah rambat cahaya saat melewati udara ke air disebut pembiasan.' },
      { no: 3, type: 'pilgan', question: 'Benda yang tidak dapat ditembus cahaya disebut benda...', options: { A: 'Bening', B: 'Transparan', C: 'Gelap', D: 'Cair' }, answer: 'C', explanation: 'Benda gelap seperti kayu, tembok, dan besi menghalangi cahaya sehingga membentuk bayangan.' },
      { no: 4, type: 'pilgan', question: 'Terbentuknya pelangi setelah hujan adalah contoh sifat cahaya dapat...', options: { A: 'Diuraikan', B: 'Diserap', C: 'Dihentikan', D: 'Didinginkan' }, answer: 'A', explanation: 'Cahaya matahari diuraikan oleh titik air hujan menjadi berbagai warna.' },
      { no: 5, type: 'pilgan', question: 'Cermin datar pada kamar mandi memanfaatkan sifat cahaya dapat...', options: { A: 'Dibiaskan', B: 'Dipantulkan', C: 'Diuraikan', D: 'Menembus benda' }, answer: 'B', explanation: 'Cermin memantulkan cahaya kembali ke mata sehingga kita bisa melihat bayangan sendiri.' },
      { no: 6, type: 'pilgan', question: 'Bunyi dihasilkan oleh benda yang...', options: { A: 'Diam', B: 'Bergetar', C: 'Membeku', D: 'Menguap' }, answer: 'B', explanation: 'Semua sumber bunyi (seperti senar gitar atau pita suara) menghasilkan suara karena bergetar.' },
      { no: 7, type: 'pilgan', question: 'Bunyi TIDAK dapat merambat di...', options: { A: 'Udara', B: 'Air', C: 'Besi', D: 'Ruang hampa' }, answer: 'D', explanation: 'Bunyi memerlukan zat perantara (padat, cair, atau gas), sehingga tidak merambat di ruang hampa.' },
      { no: 8, type: 'pilgan', question: 'Bunyi merambat paling cepat melalui zat...', options: { A: 'Gas (udara)', B: 'Cair (air)', C: 'Padat (besi/kayu)', D: 'Ruang hampa' }, answer: 'C', explanation: 'Partikel pada zat padat paling rapat sehingga getaran bunyi berpindah paling cepat.' },
      { no: 9, type: 'pilgan', question: 'Bunyi pantul yang terdengar jelas setelah bunyi asli selesai disebut...', options: { A: 'Gaung', B: 'Gema', C: 'Resonansi', D: 'Frekuensi' }, answer: 'B', explanation: 'Gema terjadi pada dinding pantul yang jauh sehingga bunyi pantul terdengar utuh setelah bunyi asli.' },
      { no: 10, type: 'pilgan', question: 'Bagian telinga yang berfungsi menangkap gelombang bunyi dari luar adalah...', options: { A: 'Daun telinga', B: 'Koklea', C: 'Saraf pendengaran', D: 'Tulang sanggurdi' }, answer: 'A', explanation: 'Daun telinga mengumpulkan gelombang bunyi dan mengarahkannya masuk ke lubang telinga.' },
    ],
    faqs: [
      { question: 'Kenapa astronot di luar angkasa memakai radio untuk bicara?', answer: 'Karena luar angkasa adalah ruang hampa tanpa udara, sehingga bunyi tidak bisa merambat secara langsung.' },
      { question: 'Apa contoh benda bening di rumah?', answer: 'Kaca jendela bening, gelas kaca, dan plastik transparan.' },
      { question: 'Apakah soal ini sudah termasuk kunci jawaban?', answer: 'Ya, seluruh 10 soal dilengkapi kunci dan pembahasan yang muncul setelah kamu menekan tombol Periksa Jawaban.' },
    ],
    relatedKamusSlugs: [{ slug: 'efek-doppler', label: 'Efek Doppler' }, { slug: 'energi-kinetik', label: 'Energi Kinetik' }],
    relatedBlogCategory: 'ipa',
    relatedBlogLabel: 'IPA',
    updatedAt: UPDATED_AT,
  },
];
