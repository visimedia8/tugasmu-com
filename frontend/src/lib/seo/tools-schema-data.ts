export const toolsSchemaData: Record<string, { name: string; alternateName?: string[]; description: string; faqs: { q: string; a: string }[] }> = {
  "akuntansi-solver": {
    name: "Akuntansi Solver AI",
    description: "Selesaikan soal akuntansi dan laporan keuangan dengan panduan langkah demi langkah menggunakan AI.",
    faqs: [
      { q: "Apakah alat penyelesai soal akuntansi ini gratis?", a: "Ya, alat ini sepenuhnya gratis untuk membantu siswa dan mahasiswa menyelesaikan tugas akuntansi." },
      { q: "Bagaimana cara kerja Akuntansi Solver AI?", a: "Cukup masukkan soal jurnal umum, buku besar, atau neraca, dan AI akan menyelesaikannya beserta penjelasan logisnya." }
    ]
  },
  "cerita-pendek": {
    name: "Generator Cerita Pendek AI",
    description: "Buat cerita pendek (cerpen) menarik dengan berbagai genre untuk tugas Bahasa Indonesia.",
    faqs: [
      { q: "Apakah cerita yang dihasilkan bebas plagiasi?", a: "Ya, setiap cerpen dibuat unik (original) oleh AI sehingga bebas dari plagiasi." },
      { q: "Bisa pilih genre cerita?", a: "Tentu, kamu bisa memilih genre seperti fiksi, drama, komedi, hingga misteri." }
    ]
  },
  "cv-lamaran": {
    name: "Pembuat CV & Surat Lamaran Kerja",
    description: "Buat Curriculum Vitae (CV) ATS-friendly dan surat lamaran kerja profesional secara otomatis.",
    faqs: [
      { q: "Apakah CV yang dibuat ramah ATS?", a: "Ya, format teks yang dihasilkan telah dioptimalkan agar mudah dibaca oleh sistem ATS (Applicant Tracking System)." },
      { q: "Apakah bisa untuk melamar magang?", a: "Sangat bisa, alat ini dapat menyesuaikan surat lamaran untuk pelamar fresh graduate maupun anak magang (PKL)." }
    ]
  },
  "essay-english": {
    name: "English Essay Generator AI",
    description: "Generate struktur dan paragraf untuk esai Bahasa Inggris dengan tata bahasa (grammar) yang sempurna.",
    faqs: [
      { q: "Apakah grammar yang digunakan akurat?", a: "Ya, AI ini menggunakan standar grammar akademik yang sangat akurat untuk penulisan esai." },
      { q: "Bisa menentukan panjang esai?", a: "Kamu bisa menyesuaikan panjang esai mulai dari 300 kata hingga lebih." }
    ]
  },
  "generator-soal": {
    name: "Generator Soal AI & Soal Generator Online",
    alternateName: [
      "Soal Generator AI",
      "AI Pembuat Soal",
      "Generator Soal Pilihan Ganda",
      "Pembuat Soal Otomatis Kurikulum Merdeka",
    ],
    description: "Soal generator AI gratis untuk siswa dan guru di Indonesia. Buat soal pilihan ganda (A-E), essay, kisi-kisi Taksonomi Bloom, kunci jawaban, dan kuis interaktif dari topik atau teks materi.",
    faqs: [
      { q: "Bagaimana cara membuat soal HOTS untuk Kurikulum Merdeka?", a: "Pilih jenjang dan mata pelajaran, masukkan topik atau tempelkan teks materi, lalu pilih tingkat kesulitan Sulit / HOTS (C4-C6). AI akan menyusun soal penalaran kritis beserta kunci jawaban dan pembahasannya." },
      { q: "Apakah guru bisa menggunakan soal generator AI ini untuk ulangan harian?", a: "Tentu. Gunakan Mode Guru untuk membuat naskah soal ulangan harian, PTS, atau PAS lengkap dengan kisi-kisi, kunci jawaban terpisah, dan export ke format Word (.doc) atau cetak PDF secara gratis (freemium)." },
      { q: "Bisakah membuat soal langsung dari teks atau catatan materi?", a: "Ya. Pilih tab Dari Teks Materi pada form generator, tempelkan ringkasan bab atau artikel pelajaran, dan AI akan otomatis mengekstrak pertanyaan pilihan ganda maupun essay dari teks tersebut." },
      { q: "Apakah siswa bisa langsung mengerjakan soal secara interaktif?", a: "Ya. Di Mode Siswa (Kuis Interaktif), kamu bisa langsung mengklik jawaban A-D atau A-E (untuk SMA/SMK), lalu melihat skor dan pembahasan langkah demi langkah." },
      { q: "Apakah fitur Mode Guru dan Mode Siswa sama-sama gratis?", a: "Ya, keduanya menggunakan sistem freemium yang sama: bisa dicoba gratis tanpa login, mendapatkan kuota harian lebih besar dengan akun gratis, dan opsi Pro untuk kebutuhan intensif." }
    ]
  },
  "grammar-checker": {
    name: "Grammar Checker Bahasa Inggris Online",
    description: "Periksa dan perbaiki kesalahan tata bahasa (grammar), ejaan, dan struktur kalimat Bahasa Inggris.",
    faqs: [
      { q: "Apakah alat ini bisa mengoreksi kalimat yang terbalik?", a: "Ya, alat ini mampu mendeteksi dan memperbaiki struktur kalimat (syntax) yang salah kaprah." },
      { q: "Apakah hasil koreksinya dijelaskan?", a: "Selain memperbaiki, AI akan memberi tahu alasan mengapa kalimat aslimu salah." }
    ]
  },
  "grammar-bahasa-inggris": {
    name: "Grammar Checker Bahasa Inggris Online",
    description: "Periksa dan perbaiki kesalahan tata bahasa (grammar), ejaan, dan struktur kalimat Bahasa Inggris.",
    faqs: [
      { q: "Apakah alat ini bisa mengoreksi kalimat yang terbalik?", a: "Ya, alat ini mampu mendeteksi dan memperbaiki struktur kalimat (syntax) yang salah kaprah." },
      { q: "Apakah hasil koreksinya dijelaskan?", a: "Selain memperbaiki, AI akan memberi tahu alasan mengapa kalimat aslimu salah." }
    ]
  },
  "grammar-eyd": {
    name: "Cek Grammar & EYD Bahasa Indonesia Online",
    description: "Koreksi kesalahan ejaan, tanda baca, dan kata tidak baku pada tugas makalah Bahasa Indonesia.",
    faqs: [
      { q: "Apakah alat ini menggunakan pedoman PUEBI terbaru?", a: "Ya, kami merujuk pada Pedoman Umum Ejaan Bahasa Indonesia (PUEBI) dan KBBI terbaru." },
      { q: "Apakah bisa mengecek typo?", a: "Sangat bisa, alat ini secara otomatis mendeteksi dan memperbaiki salah ketik (typo)." }
    ]
  },
  "grammar-bahasa-indonesia": {
    name: "Cek Grammar & EYD Bahasa Indonesia Online",
    description: "Koreksi kesalahan ejaan, tanda baca, dan kata tidak baku pada tugas makalah Bahasa Indonesia.",
    faqs: [
      { q: "Apakah alat ini menggunakan pedoman PUEBI terbaru?", a: "Ya, kami merujuk pada Pedoman Umum Ejaan Bahasa Indonesia (PUEBI) dan KBBI terbaru." },
      { q: "Apakah bisa mengecek typo?", a: "Sangat bisa, alat ini secara otomatis mendeteksi dan memperbaiki salah ketik (typo)." }
    ]
  },
  "kamus-anak": {
    name: "Kamus Penjelas Anak",
    description: "Jelaskan konsep rumit seperti gravitasi atau inflasi menggunakan bahasa sederhana untuk anak SD.",
    faqs: [
      { q: "Berapa batas usia untuk penjelasan ini?", a: "Alat ini mengadaptasi gaya bahasa yang mudah dimengerti untuk anak usia 6-12 tahun." },
      { q: "Apakah penjelasannya aman?", a: "Tentu, seluruh penjelasan telah disaring agar aman dan relevan untuk pendidikan dasar." }
    ]
  },
  "kitab-kuning": {
    name: "Penerjemah Kitab Kuning",
    description: "Bantu terjemahkan dan pahami makna dari teks gundul kitab kuning pesantren.",
    faqs: [
      { q: "Apakah akurasinya terjamin?", a: "Alat ini menggunakan basis pengetahuan ilmu Nahwu dan Shorof dasar, sangat berguna untuk referensi awal para santri." },
      { q: "Bisa memberikan syarah (penjelasan)?", a: "Ya, selain menerjemahkan, AI juga berusaha memberikan konteks makna dari teks tersebut." }
    ]
  },
  "kti-builder": {
    name: "Pembuat Karya Tulis Ilmiah (KTI)",
    description: "Rancang struktur BAB 1 hingga BAB 5 untuk Karya Tulis Ilmiah (KIR) dengan mudah dan terstruktur.",
    faqs: [
      { q: "Apakah KTI yang dibuat orisinal dan beretika sitasi?", a: "Struktur dan gagasan yang diusulkan oleh AI sangat orisinal, namun kamu tetap wajib melakukan penelitian nyata." },
      { q: "Bisa membuat daftar pustaka?", a: "Ya, alat ini akan memandu kamu menulis rujukan dengan format APA atau MLA." }
    ]
  },
  "laporan-pkl": {
    name: "Generator Laporan PKL/Magang",
    description: "Bantu menyusun laporan kegiatan Praktik Kerja Lapangan (PKL) SMK dan mahasiswa.",
    faqs: [
      { q: "Apakah format laporan disesuaikan?", a: "Kami menyediakan struktur umum (Pendahuluan, Profil Perusahaan, Pembahasan, Penutup) yang bisa diedit sesuai format sekolahmu." },
      { q: "Bagaimana cara pakainya?", a: "Cukup masukkan kegiatan kerjamu sehari-hari, dan AI akan merangkainya menjadi paragraf formal." }
    ]
  },
  "makalah-builder": {
    name: "Pembuat Makalah Otomatis",
    description: "Buat pendahuluan, latar belakang, dan pembahasan makalah secara rapi untuk tugas sekolah.",
    faqs: [
      { q: "Apakah latar belakang makalah masuk akal?", a: "Ya, AI akan merumuskan latar belakang dengan alur logika yang deduktif (umum ke khusus)." },
      { q: "Bisa digunakan untuk makalah mahasiswa?", a: "Sangat bisa, alat ini dapat menyesuaikan tingkat akademis bahasanya." }
    ]
  },
  "materi-pai": {
    name: "Penjelas Materi PAI (Pendidikan Agama Islam)",
    description: "Pahami materi sejarah kebudayaan Islam, fikih, dan akidah akhlak untuk persiapan ujian.",
    faqs: [
      { q: "Apakah rujukan sumbernya jelas?", a: "AI menggunakan rujukan umum dari buku paket PAI Kemenag tingkat sekolah dasar hingga menengah." },
      { q: "Bisa dipakai untuk menghafal?", a: "Tentu, alat ini bisa meringkas poin-poin penting agar mudah dihafalkan." }
    ]
  },
  "math-solver": {
    name: "Penyelesai Soal Matematika",
    description: "Kalkulator AI pintar yang menyelesaikan soal matematika rumit lengkap dengan langkah-langkahnya.",
    faqs: [
      { q: "Materi apa saja yang didukung?", a: "Mulai dari aljabar, kalkulus, trigonometri, hingga persamaan linear." },
      { q: "Apakah langkahnya dijelaskan detail?", a: "Ya, setiap tahapan perhitungan dijelaskan secara runut agar kamu paham konsepnya, bukan cuma hasil akhirnya." }
    ]
  },
  "muhafazhah": {
    name: "Teman Hafalan (Muhafazhah)",
    description: "Latih dan uji hafalan teks, puisi, doa, atau materi apa pun menggunakan bantuan AI interaktif.",
    faqs: [
      { q: "Bagaimana cara kerja alat tes hafalan ini?", a: "AI akan menyembunyikan beberapa kata kunci dari teksmu dan memintamu melengkapinya." },
      { q: "Apakah cocok untuk menghafal UUD 1945?", a: "Sangat cocok untuk hafalan dokumen panjang seperti UUD 1945 atau naskah pidato." }
    ]
  },
  "nahwu-shorof": {
    name: "Penganalisis Nahwu Shorof",
    description: "Pahami kedudukan kata (I'rab) dan perubahan bentuk kata dalam tata bahasa Arab dasar.",
    faqs: [
      { q: "Apakah alat ini bisa menentukan fail dan maf'ul?", a: "Ya, AI akan menganalisis kedudukan sintaksis kata (Nahwu) secara terperinci." },
      { q: "Bisa untuk tashrif?", a: "Alat ini bisa memandu kamu mengenali wazan dan tashrif (Shorof) dari sebuah kata." }
    ]
  },
  "pantun-puisi": {
    name: "Generator Pantun & Puisi AI",
    description: "Buat pantun berbalas, puisi gombal, hingga gurindam sastra dengan rima yang sempurna.",
    faqs: [
      { q: "Apakah rima pantunnya selalu pas (a-b-a-b)?", a: "Ya, AI dirancang untuk mematuhi kaidah suku kata dan sajak a-b-a-b." },
      { q: "Bisa request tema khusus?", a: "Tentu, kamu bisa meminta tema kemerdekaan, patah hati, atau persahabatan." }
    ]
  },
  "parafrase": {
    name: "Parafrase Teks AI",
    description: "Susun ulang kalimat dan paragraf agar lebih efektif, runtut, dan sesuai kaidah penulisan akademik.",
    faqs: [
      { q: "Apakah alat ini mendukung gaya bahasa formal akademik?", a: "Ya, AI mampu menyesuaikan ragam bahasa formal untuk makalah dan jurnal sesuai pedoman EYD V." },
      { q: "Apakah gaya bahasanya bisa diubah?", a: "Bisa, kamu bisa memilih gaya formal (untuk makalah) atau kasual (untuk blog)." }
    ]
  },
  "penerjemah-daerah": {
    name: "Penerjemah Bahasa Daerah Nusantara",
    description: "Terjemahkan bahasa Indonesia ke bahasa Jawa, Sunda, Minang, Batak, dan bahasa daerah lainnya.",
    faqs: [
      { q: "Apakah mendukung terjemahan bahasa halus (Krama)?", a: "Ya, alat ini mampu membedakan tingkat tutur seperti Ngoko dan Krama Inggil untuk bahasa Jawa." },
      { q: "Seberapa banyak bahasa daerah yang didukung?", a: "Mendukung bahasa-bahasa mayoritas pulau besar di Indonesia." }
    ]
  },
  "penjelas-hadits": {
    name: "Penjelas Makna Hadits",
    description: "Pahami makna, asbabul wurud, dan pelajaran (hikmah) dari berbagai hadits populer.",
    faqs: [
      { q: "Apakah penjelasan haditsnya valid?", a: "AI menggunakan referensi syarah (penjelasan) ulama klasik yang umum diajarkan di institusi resmi." },
      { q: "Bisa untuk kultum?", a: "Sangat cocok digunakan sebagai bahan referensi menyusun kultum atau pidato agama." }
    ]
  },
  "penjelas-kejuruan": {
    name: "Materi SMK & Kejuruan AI",
    description: "Bantuan belajar teori produktif dan teori kejuruan untuk anak SMK (TKJ, RPL, Akuntansi, dll).",
    faqs: [
      { q: "Jurusan SMK apa saja yang didukung?", a: "Mendukung jurusan populer seperti Rekayasa Perangkat Lunak, Teknik Kendaraan Ringan, hingga Tata Boga." },
      { q: "Apakah bisa untuk teori praktik?", a: "Bisa, AI akan menjelaskan standar operasional prosedur (SOP) dari berbagai praktik kejuruan." }
    ]
  },
  "pidato": {
    name: "Pembuat Teks Pidato & Orasi",
    description: "Generate naskah pidato perpisahan, ceramah, atau orasi ketua OSIS dengan struktur retorika yang kuat.",
    faqs: [
      { q: "Apakah teks pidato dilengkapi mukadimah?", a: "Ya, setiap pidato sudah memiliki salam pembuka, isi, dan salam penutup yang lengkap." },
      { q: "Bisa mengatur durasi pidato?", a: "Kamu bisa meminta teks pidato pendek (2 menit) hingga panjang (10 menit)." }
    ]
  },
  "proposal-usaha": {
    name: "Generator Proposal Usaha",
    description: "Buat rancangan bisnis (business plan) dan proposal kewirausahaan untuk tugas sekolah atau kampus.",
    faqs: [
      { q: "Apakah hitungan keuangannya disertakan?", a: "AI akan memberikan format proyeksi rugi-laba dasar yang bisa kamu isi angkanya." },
      { q: "Format proposal apa yang dipakai?", a: "Format standar yang mencakup Latar Belakang, Analisis SWOT, Target Pasar, dan Rencana Pemasaran." }
    ]
  },
  "rangkuman": {
    name: "Pembuat Rangkuman Otomatis",
    description: "Ringkas artikel panjang, dokumen PDF, atau materi buku paket menjadi poin-poin singkat yang mudah dibaca.",
    faqs: [
      { q: "Apakah inti sari teks akan hilang?", a: "Tidak, AI dirancang untuk membuang kalimat bertele-tele dan hanya mengambil ide pokok utama." },
      { q: "Bisa merangkum video?", a: "Saat ini alat berfokus merangkum teks tulisan yang dimasukkan pengguna." }
    ]
  },
  "simulasi-utbk": {
    name: "Simulasi Soal UTBK SNBT",
    description: "Berlatih soal Penalaran Umum, Literasi Bahasa, dan Pengetahuan Kuantitatif ala UTBK terbaru.",
    faqs: [
      { q: "Apakah format soalnya mirip UTBK SNBT asli?", a: "Ya, formatnya mengikuti standar asesmen nasional terbaru dengan fokus pada literasi dan nalar kritis." },
      { q: "Ada pembahasannya?", a: "Tentu, setiap jawaban akan disertai penjelasan logis mengapa opsi tersebut benar." }
    ]
  },
  "slide-outline": {
    name: "Pembuat Outline Presentasi",
    description: "Susun alur cerita dan kerangka materi (outline) untuk slide presentasi PowerPoint (PPT) yang menarik.",
    faqs: [
      { q: "Apakah alat ini membuat desain PPT?", a: "Alat ini berfokus pada pembuatan teks dan struktur slide (materi), bukan desain grafisnya." },
      { q: "Berapa banyak slide yang bisa digenerate?", a: "Kamu bisa meminta outline untuk 5 slide singkat hingga 20 slide untuk presentasi besar." }
    ]
  },
  "tafsir-quran": {
    name: "Penjelas Makna Ayat Al-Quran",
    description: "Pelajari terjemahan, asbabun nuzul, dan pesan moral dari ayat-ayat suci Al-Quran.",
    faqs: [
      { q: "Tafsir apa yang digunakan sebagai referensi?", a: "AI menggunakan rujukan tafsir umum dari ulama terkemuka yang diakui secara global." },
      { q: "Cocok untuk tugas PAI?", a: "Sangat cocok untuk siswa yang mendapat tugas merangkum makna ayat-ayat pilihan." }
    ]
  },
  "tajwid": {
    name: "Pendeteksi Hukum Tajwid",
    description: "Kenali hukum bacaan (tajwid) seperti Idgham, Ikhfa, dan Mad dari teks ayat yang diberikan.",
    faqs: [
      { q: "Bagaimana cara kerja alat ini?", a: "Cukup ketik potongan ayat (dalam bahasa Arab atau latin), dan AI akan menyoroti aturan pembacaannya." },
      { q: "Apakah cocok untuk pemula?", a: "Sangat cocok bagi anak-anak dan mualaf yang sedang belajar tahsin Al-Quran." }
    ]
  },
  "translator-arab": {
    name: "Translator Arab - Indonesia",
    description: "Terjemahkan kalimat sehari-hari dari Bahasa Indonesia ke Bahasa Arab (Fusha) dengan struktur akurat.",
    faqs: [
      { q: "Apakah ini menerjemahkan kata per kata?", a: "Tidak, AI ini menerjemahkan secara kontekstual dengan memperhatikan kaidah tata bahasa Arab." },
      { q: "Apakah didukung harakat?", a: "Ya, sebagian besar hasil terjemahan akan dilengkapi harakat (baris) agar mudah dibaca." }
    ]
  }
};
