import { notFound } from 'next/navigation';
import { getKamusBySlug, getKamusSlugs } from '@/lib/kamus';
import { KAMUS_WIKIDATA_MAP } from '@/lib/kamus-wikidata';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { KAMUS_TO_PSEO_SPOKES } from '@/lib/seo/semantic-mesh';

type Props = {
  params: { slug: string } | Promise<{ slug: string }>;
};

const KAMUS_TOOL_BRIDGE: Record<string, { toolName: string; toolHref: string; ctaTitle: string; ctaDesc: string }> = {
  // Parafrase & Grammar
  'parafrase': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Mau Parafrase Teks Bebas Plagiat?', ctaDesc: 'Gunakan AI TugasMu untuk menyusun ulang struktur kalimat dengan variasi kosakata kaya dan sesuai kaidah EYD V.' },
  'plagiarisme': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Hindari Plagiarisme pada Tugasmu', ctaDesc: 'Tulis ulang referensi ilmiah menggunakan teknik parafrase mendalam dengan asisten AI.' },
  'sinonim': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Cari Variasi Sinonim Kalimat?', ctaDesc: 'Kembangkan variasi diksi tulisanmu agar tidak repetitif dan lebih enak dibaca.' },
  'kalimat-pasif': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Ubah Kalimat Aktif ke Pasif Otomatis', ctaDesc: 'Variasikan susunan kalimat makalahmu menjadi bentuk aktif atau pasif dengan sekali klik.' },
  
  // Grammar EYD
  'kalimat-efektif': { toolName: 'Pengecek Ejaan EYD & PUEBI', toolHref: '/tools/grammar-bahasa-indonesia', ctaTitle: 'Cek Efektivitas Kalimatmu', ctaDesc: 'Singkirkan kata mubazir dan perbaiki struktur SPOK sesuai kaidah ejaan terbaru.' },
  'puebi': { toolName: 'Pengecek Ejaan EYD & PUEBI', toolHref: '/tools/grammar-bahasa-indonesia', ctaTitle: 'Koreksi Ejaan Sesuai PUEBI/EYD', ctaDesc: 'Pindai seluruh typo, tanda baca koma, dan huruf kapital pada tugasmu secara otomatis.' },
  'kata-baku': { toolName: 'Pengecek Ejaan EYD & PUEBI', toolHref: '/tools/grammar-bahasa-indonesia', ctaTitle: 'Cek Kata Baku Sesuai KBBI', ctaDesc: 'Pastikan diksi dalam laporan atau makalahmu menggunakan kata baku resmi.' },
  'spok': { toolName: 'Pengecek Ejaan EYD & PUEBI', toolHref: '/tools/grammar-bahasa-indonesia', ctaTitle: 'Sempurnakan Susunan Kalimat SPOK', ctaDesc: 'Susun kalimat yang tertata rapi dengan pola Subjek-Predikat-Objek-Keterangan yang jelas.' },
  'majas': { toolName: 'Pengecek Ejaan EYD & PUEBI', toolHref: '/tools/grammar-bahasa-indonesia', ctaTitle: 'Analisis Gaya Bahasa & Majas', ctaDesc: 'Identifikasi majas personifikasi, metafora, dan hiperbola dalam teks sastra.' },
  'majas-personifikasi': { toolName: 'Pengecek Ejaan EYD & PUEBI', toolHref: '/tools/grammar-bahasa-indonesia', ctaTitle: 'Koreksi dan Analisis Gaya Bahasa', ctaDesc: 'Pelajari gaya bahasa personifikasi dan implementasikan dalam tulisan kreatifmu.' },

  // Math Solver
  'persamaan-kuadrat': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Pecahkan Soal Persamaan Kuadrat', ctaDesc: 'Dapatkan penyelesaian rumus kuadrat dan pemfaktoran aljabar baris demi baris.' },
  'logaritma': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Selesaikan Soal Logaritma', ctaDesc: 'Pahami sifat-sifat logaritma dengan kalkulator penjelasan bertahap.' },
  'trigonometri': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Sudut Trigonometri (Sin, Cos, Tan)', ctaDesc: 'Masukkan soal trigonometrimu dan pahami konsep kuadran secara visual.' },
  'matriks': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Determinan & Invers Matriks', ctaDesc: 'Pecahkan operasi penjumlahan, perkalian, dan invers matriks lengkap dengan rumus.' },
  'pecahan-campuran': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Pecahan Campuran', ctaDesc: 'Ubah dan operasikan pecahan campuran ke desimal atau pecahan biasa dengan mudah.' },
  'aljabar': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Selesaikan Operasi Aljabar', ctaDesc: 'Pahami aturan pindah ruas dan eliminasi variabel pada aljabar sekolah.' },
  'bilangan-prima': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Cek & Uji Bilangan Prima', ctaDesc: 'Pelajari faktor prima dan uji kelayakan bilangan prima secara instan.' },

  // Makalah & KTI Builder
  'makalah': { toolName: 'Pembuat Struktur Makalah AI', toolHref: '/tools/makalah-builder', ctaTitle: 'Bingung Cara Menyusun Makalah?', ctaDesc: 'Buat kerangka Bab 1 hingga Bab 3 makalah ilmiah lengkap dengan latar belakang dan rumusan masalah.' },
  'latar-belakang': { toolName: 'Pembuat Struktur Makalah AI', toolHref: '/tools/makalah-builder', ctaTitle: 'Buat Paragraf Latar Belakang Masalah', ctaDesc: 'AI TugasMu membantu merangkai kalimat pembuka Bab 1 yang tajam dan logis.' },
  'daftar-pustaka': { toolName: 'Pembuat Struktur Makalah AI', toolHref: '/tools/makalah-builder', ctaTitle: 'Format Daftar Pustaka APA/MLA Otomatis', ctaDesc: 'Susun referensi buku, jurnal ilmiah, dan situs web sesuai standar sitasi akademik.' },
  'abstrak': { toolName: 'Pembuat Struktur Makalah AI', toolHref: '/tools/makalah-builder', ctaTitle: 'Buat Ringkasan Abstrak Karya Ilmiah', ctaDesc: 'Ekstraksi intisari metodologi dan kesimpulan penelitianmu menjadi satu halaman abstrak padat.' },

  // Sastra & Puisi
  'pantun': { toolName: 'Generator Pantun & Puisi AI', toolHref: '/tools/pantun-puisi', ctaTitle: 'Buat Pantun Berima Otomatis', ctaDesc: 'Hasilkan pantun nasihat, jenaka, atau adat dengan rima a-b-a-b yang sempurna.' },
  'puisi': { toolName: 'Generator Pantun & Puisi AI', toolHref: '/tools/pantun-puisi', ctaTitle: 'Tulis Puisi Estetik & Puitis', ctaDesc: 'Ekspresikan tema tugas seni sastramu dengan bait puisi penuh majas yang indah.' },
  'gurindam': { toolName: 'Generator Pantun & Puisi AI', toolHref: '/tools/pantun-puisi', ctaTitle: 'Pelajari Ciri Khas Gurindam', ctaDesc: 'Rangkai larik gurindam berisi petuah moral dua baris berima sama.' },
  'syair': { toolName: 'Generator Pantun & Puisi AI', toolHref: '/tools/pantun-puisi', ctaTitle: 'Pelajari Struktur Syair Klasik', ctaDesc: 'Bimbingan AI untuk memahami sajak puisi lama dan menganalisis maknanya.' },

  // Pidato
  'pidato': { toolName: 'Pembuat Naskah Pidato AI', toolHref: '/tools/pidato', ctaTitle: 'Susun Naskah Pidato Persuasif', ctaDesc: 'Buat pidato sambutan sekolah, orasi OSIS, atau perpisahan dengan struktur pembuka-isi-penutup mantap.' },
  'orasi': { toolName: 'Pembuat Naskah Pidato AI', toolHref: '/tools/pidato', ctaTitle: 'Buat Teks Orasi Semangat', ctaDesc: 'Susun argumen orasi kepemudaan yang membakar semangat audiens.' },
  'retorika': { toolName: 'Pembuat Naskah Pidato AI', toolHref: '/tools/pidato', ctaTitle: 'Kuasai Seni Berbicara Retorika', ctaDesc: 'Gunakan teknik Ethos, Pathos, dan Logos dalam teks pidatomu.' },

  // Cerpen
  'cerpen': { toolName: 'Generator Cerita Pendek AI', toolHref: '/tools/cerita-pendek', ctaTitle: 'Tulis Cerita Pendek Menarik', ctaDesc: 'Rangkai alur cerita seru untuk tugas cerpen Bahasa Indonesia dengan berbagai genre.' },
  'alur-cerita': { toolName: 'Generator Cerita Pendek AI', toolHref: '/tools/cerita-pendek', ctaTitle: 'Rancang Plot & Alur Narasi', ctaDesc: 'Bangun konflik maju, mundur, atau campuran untuk novel dan cerpenmu.' },
  'tokoh-protagonis': { toolName: 'Generator Cerita Pendek AI', toolHref: '/tools/cerita-pendek', ctaTitle: 'Karakterisasi Tokoh Cerita', ctaDesc: 'Ciptakan karakter protagonis dan antagonis yang berkarakter kuat.' },

  // CV & Lamaran
  'curriculum-vitae': { toolName: 'Pembuat CV & Lamaran (ATS)', toolHref: '/tools/cv-lamaran', ctaTitle: 'Buat CV Lulusan SMK/SMA Standar ATS', ctaDesc: 'Format dokumen riwayat hidup profesional yang mudah lolos seleksi HRD.' },
  'surat-lamaran-kerja': { toolName: 'Pembuat CV & Lamaran (ATS)', toolHref: '/tools/cv-lamaran', ctaTitle: 'Tulis Surat Lamaran Kerja Sopan', ctaDesc: 'Susun surat lamaran resmi untuk melamar kerja atau magang (PKL).' },

  // Sains / Rangkuman
  'fotosintesis': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pahami Reaksi Fotosintesis', ctaDesc: 'Ringkas proses reaksi terang dan gelap biologi tumbuhan secara gamblang.' },
  'mitokondria': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pahami Struktur Sel & Mitokondria', ctaDesc: 'Pelajari organel penghasil energi sel dengan bantuan rangkuman AI.' },
  'hukum-newton': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Kuasai Hukum Newton I, II, dan III', ctaDesc: 'Pecahkan contoh soal gerak dan gaya fisika mekanika dengan langkah mudah.' },
  'litosfer': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pelajari Lapisan Kulit Bumi (Litosfer)', ctaDesc: 'Rangkum konsep batuan, lempeng tektonik, dan vulkanisme geografi.' },
  'tabel-periodik': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Hafal Unsur Tabel Periodik Kimia', ctaDesc: 'Pahami nomor atom, konfigurasi elektron, dan golongan kimia praktis.' },
  'pancasila': { toolName: 'Generator Soal & Kuis PPKn', toolHref: '/tools/generator-soal', ctaTitle: 'Uji Pemahaman Nilai-Nilai Pancasila', ctaDesc: 'Buat kuis simulasi pemahaman butir-butir Pancasila sila ke-1 sampai ke-5.' },
  'teks-prosedur': { toolName: 'Pembuat CV & Lamaran (ATS)', toolHref: '/tools/cv-lamaran', ctaTitle: 'Susun Teks Langkah Demi Langkah', ctaDesc: 'Buat teks petunjuk teknis atau prosedur pelaksanaan kerja dengan teratur.' },

  // --- BIOLOGI (NEW) ---
  'osmosis': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pelajari Mekanisme Osmosis & Difusi', ctaDesc: 'Rangkum konsep larutan hipotonik, hipertonik, dan plasmolisis biologi sel.' },
  'enzim': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Kuasai Cara Kerja & Sifat Enzim', ctaDesc: 'Pahami teori lock and key serta faktor denaturasi enzim biokimia.' },
  'dna': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Bedah Struktur DNA & Sintesis Protein', ctaDesc: 'Pelajari heliks ganda, pasangan basa nukleotida, dan replikasi genetik sel.' },
  'meiosis': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pahami Tahapan Pembelahan Meiosis', ctaDesc: 'Bandingkan profase, metafase, anafase, dan crossing over pembelahan sel gamet.' },
  'ekosistem': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pelajari Komponen Ekosistem & Trofik', ctaDesc: 'Rangkum jaring-jaring makanan dan daur biogeokimia ekologi dengan mudah.' },
  'klorofil': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Kuasai Pigmen Klorofil & Tilakoid', ctaDesc: 'Pelajari penyerapan spektrum foton cahaya pada reaksi terang fotosintesis.' },

  // --- FISIKA (NEW) ---
  'hukum-kekekalan-energi': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Energi Mekanik & Potensial', ctaDesc: 'Gunakan kalkulator AI untuk memecah rumus Em = Ep + Ek langkah demi langkah.' },
  'gaya-gravitasi': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Gaya Gravitasi Newton', ctaDesc: 'Pecahkan perhitungan konstanta G dan perbandingan kuadrat jarak benda.' },
  'tekanan-hidrostatis': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Tekanan Hidrostatis Zat Cair', ctaDesc: 'Masukkan massa jenis fluida dan kedalaman untuk menghitung rumus P = rho x g x h.' },
  'efek-doppler': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Pecahkan Soal Frekuensi Efek Doppler', ctaDesc: 'Pahami aturan tanda positif-negatif kelajuan sumber dan pendengar gelombang bunyi.' },
  'hukum-archimedes': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Gaya Apung Hukum Archimedes', ctaDesc: 'Selesaikan soal benda terapung, melayang, dan tenggelam secara akurat.' },
  'energi-kinetik': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Energi Kinetik Benda', ctaDesc: 'Hitung rumus Ek = 1/2 m v^2 dan teorema usaha-energi secara bertahap.' },

  // --- KIMIA (NEW) ---
  'larutan-elektrolit': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Rangkum Karakteristik Elektrolit', ctaDesc: 'Bedakan daya hantar listrik larutan asam kuat, basa, dan non-elektrolit.' },
  'ikatan-kovalen': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Pahami Struktur Ikatan Kovalen', ctaDesc: 'Pelajari kaidah oktet, duplet, dan struktur Lewis pasangan elektron ikatan.' },
  'ph-derajat-keasaman': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Perhitungan pH Asam Basa', ctaDesc: 'Hitung nilai logaritma konsentrasi H+ dan OH- larutan kimia dengan cepat.' },
  'reaksi-redoks': { toolName: 'Rangkuman Materi Sains AI', toolHref: '/tools/rangkuman', ctaTitle: 'Kuasai Penyetaraan Reaksi Redoks', ctaDesc: 'Pahami penentuan bilangan oksidasi, zat reduktor, dan oksidator kimia.' },
  'larutan-penyangga': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung pH Larutan Penyangga (Buffer)', ctaDesc: 'Pecahkan rumus Ka dan perbandingan mol asam lemah dan basa konjugasi.' },
  'stoikiometri': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Konsep Mol & Stoikiometri', ctaDesc: 'Selesaikan perbandingan koefisien reaksi, massa molar, dan volume gas STP.' },

  // --- EKONOMI (NEW) ---
  'inflasi': { toolName: 'Kalkulator & Solver Akuntansi SMK', toolHref: '/tools/akuntansi-solver', ctaTitle: 'Pahami Dampak Inflasi pada Bisnis', ctaDesc: 'Pelajari analisis kenaikan harga barang dan penurunan daya beli uang.' },
  'hukum-permintaan-dan-penawaran': { toolName: 'Pembuat Proposal Usaha AI', toolHref: '/tools/proposal-usaha', ctaTitle: 'Analisis Permintaan Pasar Produkmu', ctaDesc: 'Susun kurva ekuilibrium harga dan estimasi permintaan konsumen tugas kewirausahaan.' },
  'kebijakan-fiskal': { toolName: 'Pembuat Proposal Usaha AI', toolHref: '/tools/proposal-usaha', ctaTitle: 'Pahami Anggaran Fiskal & Pajak', ctaDesc: 'Pelajari peran belanja APBN dan insentif pajak dalam perekonomian nasional.' },
  'elastisitas-harga': { toolName: 'Kalkulator & Solver Akuntansi SMK', toolHref: '/tools/akuntansi-solver', ctaTitle: 'Hitung Koefisien Elastisitas Harga', ctaDesc: 'Tentukan sifat elastis atau inelastis permintaan komoditas bisnismu.' },
  'produk-domestik-bruto': { toolName: 'Pembuat Proposal Usaha AI', toolHref: '/tools/proposal-usaha', ctaTitle: 'Pahami Komponen PDB (C + I + G + NX)', ctaDesc: 'Rangkum indikator pertumbuhan makroekonomi dan pendapatan nasional.' },
  'biaya-peluang': { toolName: 'Pembuat Proposal Usaha AI', toolHref: '/tools/proposal-usaha', ctaTitle: 'Analisis Biaya Peluang (Opportunity Cost)', ctaDesc: 'Hitung nilai pilihan alternatif yang dikorbankan dalam rencana anggaran usahamu.' },

  // --- SOSIOLOGI (NEW) ---
  'stratifikasi-sosial': { toolName: 'Generator Karya Tulis Ilmiah (KTI)', toolHref: '/tools/kti-builder', ctaTitle: 'Riset Stratifikasi Sosial KTI SMA', ctaDesc: 'Susun latar belakang dan rumusan masalah sosiologi tentang kelas sosial masyarakat.' },
  'interaksi-sosial': { toolName: 'Pembuat Presentasi & Slide Outline', toolHref: '/tools/slide-outline', ctaTitle: 'Buat Slide Presentasi Interaksi Sosial', ctaDesc: 'Rancang outline presentasi bentuk-bentuk kontak sosial asosiatif dan disosiatif.' },
  'konflik-sosial': { toolName: 'Generator Karya Tulis Ilmiah (KTI)', toolHref: '/tools/kti-builder', ctaTitle: 'Analisis Resolusi Konflik Sosial', ctaDesc: 'Kembangkan bab pembahasan KTI mengenai mediasi dan akomodasi konflik masyarakat.' },
  'sosialisasi': { toolName: 'Generator Karya Tulis Ilmiah (KTI)', toolHref: '/tools/kti-builder', ctaTitle: 'Riset Agen Sosialisasi Remaja', ctaDesc: 'Kaji peranan keluarga, sekolah, dan media sosial dalam pembentukan kepribadian.' },
  'mobilitas-sosial': { toolName: 'Generator Karya Tulis Ilmiah (KTI)', toolHref: '/tools/kti-builder', ctaTitle: 'Analisis Saluran Mobilitas Sosial', ctaDesc: 'Teliti faktor pendorong gerak sosial vertikal dan horizontal melalui pendidikan.' },
  'anomi': { toolName: 'Generator Karya Tulis Ilmiah (KTI)', toolHref: '/tools/kti-builder', ctaTitle: 'Kaji Teori Anomi & Penyimpangan', ctaDesc: 'Bedah konsep pudarnya norma sosial Emile Durkheim dan Robert Merton untuk karya ilmiah.' },

  // --- 30 NEW TERMS BRIDGE ---
  'item-response-theory': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Uji Kemampuan IRT pada Simulasi UTBK', ctaDesc: 'Latih kemampuan penalaranmu dengan ribuan paket soal tryout berbobot IRT akurat.' },
  'silogisme': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Latihan Soal Silogisme & Logika Analitik', ctaDesc: 'Uji ketajaman berpikir logis dengan paket soal penalaran deduktif berstandar nasional.' },
  'penalaran-deduktif': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Asah Penalaran Deduktif & Logika Formal', ctaDesc: 'Tingkatkan akurasi penyimpulan silogisme dan modus ponens pada subtes TPS.' },
  'penalaran-induktif': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Latih Deteksi Pola Barisan & Grafik', ctaDesc: 'Kuasai penalaran induktif berbasis deret bilangan dan data statistik di TugasMu.' },
  'daya-pembeda': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Pecahkan Soal Daya Pembeda Tinggi', ctaDesc: 'Incar nomor-nomor berbobot pembeda tinggi untuk melontarkan skormu ke 700+.' },
  'tingkat-kesukaran': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Kenali Trik Menjawab Soal Sukar', ctaDesc: 'Pelajari strategi eliminasi opsi terarah pada soal-soal berkategori sukar tanpa penalti minus.' },
  'modus-ponens': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Latihan Soal Logika Modus Ponens', ctaDesc: 'Kuasai aturan inferensi penegasan anteseden dan hindari jebakan fallacy di UTBK.' },
  'modus-tollens': { toolName: 'Simulasi UTBK SNBT', toolHref: '/tools/simulasi-utbk', ctaTitle: 'Latihan Soal Logika Modus Tollens', ctaDesc: 'Pahami hukum kontraposisi dan pengingkaran konsekuen dengan simulasi interaktif.' },
  'probabilitas': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Peluang & Kombinatorika Cepat', ctaDesc: 'Pecahkan soal peluang dadu, koin, kartu, dan permutasi dengan rumus bertahap.' },
  'statistika': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Mean, Median, & Modus', ctaDesc: 'Hitung ukuran pemusatan dan simpangan baku data tunggal maupun kelompok seketika.' },
  'teorema-pythagoras': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Sisi Miring Pythagoras', ctaDesc: 'Hitung panjang sisi segitiga siku-siku dan tripel Pythagoras secara otomatis.' },
  'fungsi-komposisi': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Selesaikan Fungsi Komposisi & Invers', ctaDesc: 'Pahami langkah substitusi bundaran fungsi f(g(x)) baris demi baris.' },
  'matriks-invers': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Invers & Determinan Matriks', ctaDesc: 'Temukan nilai determinan dan matriks adjoin berordo 2x2 dan 3x3 dengan rumus terurai.' },
  'sudut-sehadap': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Besar Sudut Garis Sejajar', ctaDesc: 'Pecahkan persamaan sudut sehadap, berseberangan, dan sepihak secara presisi.' },
  'aritmetika-sosial': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Hitung Diskon Bertingkat & Bunga Bank', ctaDesc: 'Gunakan kalkulator finansial untuk membedah harga jual, tara-netto, dan persentase laba.' },
  'rata-rata-gabungan': { toolName: 'Math Solver Step-by-Step', toolHref: '/tools/math-solver', ctaTitle: 'Kalkulator Rata-Rata Gabungan', ctaDesc: 'Selesaikan soal cerita perbandingan jumlah siswa dan nilai rata-rata campuran.' },
  'capaian-pembelajaran': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Buat Soal Sesuai Capaian Pembelajaran', ctaDesc: 'Hasilkan instrumen asesmen pilihan ganda dan esai selaras dengan Fase Kurikulum Merdeka.' },
  'alur-tujuan-pembelajaran': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Kembangkan Bank Soal Runtun Sesuai ATP', ctaDesc: 'Susun kisi-kisi dan butir soal bertahap dari level LOTS hingga HOTS.' },
  'modul-ajar': { toolName: 'Pembuat Outline Presentasi AI', toolHref: '/tools/slide-outline', ctaTitle: 'Buat Media Ajar & Slide Pembelajaran', ctaDesc: 'Rancang materi visual presentasi kelas yang interaktif untuk melengkapi modul ajarmu.' },
  'asesmen-diagnostik': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Buat Kuis Diagnostik Awal Bab', ctaDesc: 'Petakan kesiapan materi prasyarat siswa sebelum memulai bab baru secara instan.' },
  'profil-pelajar-pancasila': { toolName: 'Pembuat Outline Presentasi AI', toolHref: '/tools/slide-outline', ctaTitle: 'Susun Slide Presentasi Projek P5', ctaDesc: 'Buat kerangka presentasi laporan kegiatan projek penguatan karakter siswa dengan mudah.' },
  'diferensiasi-pembelajaran': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Buat Soal Bertingkat (Diferensiasi)', ctaDesc: 'Hasilkan variasi paket soal mudah, sedang, dan menantang untuk kelompok kesiapan berbeda.' },
  'asesmen-formatif': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Buat Exit Ticket & Kuis Formatif', ctaDesc: 'Dapatkan 3-5 pertanyaan pemantik pemahaman di akhir jam pelajaran.' },
  'asesmen-sumatif': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Buat Paket Ujian Sumatif & Kunci Jawaban', ctaDesc: 'Susun naskah soal penilaian akhir semester lengkap dengan rubrik penilaian otomatis.' },
  'taksonomi-bloom': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Rancang Soal Penalaran Kritis HOTS (C4-C6)', ctaDesc: 'Susun stimulus analitis untuk melatih keterampilan berpikir tingkat tinggi siswa.' },
  'kriteria-ketercapaian-tujuan-pembelajaran': { toolName: 'Generator Soal & Kuis AI', toolHref: '/tools/generator-soal', ctaTitle: 'Evaluasi Ketuntasan Belajar Siswa', ctaDesc: 'Uji ketercapaian kompetensi minimum dengan instrumen soal terstandar.' },
  'paragraf-deduktif': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Kembangkan Paragraf Deduktif yang Kuat', ctaDesc: 'Rangkai kalimat tesis pembuka yang tajam diikuti argumen pendukung logis.' },
  'paragraf-induktif': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Susun Kesimpulan Induktif Menarik', ctaDesc: 'Satukan data dan bukti observasi menjadi paragraf simpulan yang meyakinkan.' },
  'integritas-akademik': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Jaga Integritas Karyamu Bebas Plagiat', ctaDesc: 'Tulis ulang rujukan literatur menggunakan teknik parafrase mendalam yang sah secara ilmiah.' },
  'turnitin': { toolName: 'Tool Parafrase AI', toolHref: '/tools/parafrase', ctaTitle: 'Perbaiki Struktur Kalimat & Sitasi Ilmiah', ctaDesc: 'Pelajari teknik penyusunan ulang kalimat yang efektif serta biasakan mencantumkan sitasi sumber rujukan asli secara tepat.' },
};

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const entry = getKamusBySlug(resolvedParams.slug);
  
  if (!entry) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: `${entry.title}: Pengertian & Definisi | Kamus TugasMu`,
    description: entry.description,
    alternates: {
      canonical: `/kamus/${resolvedParams.slug}`,
    },
    openGraph: {
      title: `${entry.title}: Pengertian & Definisi | Kamus TugasMu`,
      description: entry.description,
      type: 'article',
      publishedTime: entry.date,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(entry.title)}&category=Glosarium`,
          width: 1200,
          height: 630,
          alt: entry.title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  const slugs = getKamusSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export default async function KamusEntryPage({ params }: Props) {
  const resolvedParams = await params;
  const entry = getKamusBySlug(resolvedParams.slug);

  if (!entry) {
    notFound();
  }

  const sameAsList = KAMUS_WIKIDATA_MAP[resolvedParams.slug] || [];
  const relatedSpokes = KAMUS_TO_PSEO_SPOKES[resolvedParams.slug] || [];

  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "name": entry.title,
    "description": entry.description,
    "url": `https://tugasmu.com/kamus/${resolvedParams.slug}`,
    "inDefinedTermSet": "https://tugasmu.com/kamus",
    ...(sameAsList.length > 0 ? { "sameAs": sameAsList } : {})
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://tugasmu.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Glosarium",
        "item": "https://tugasmu.com/kamus"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": entry.title,
        "item": `https://tugasmu.com/kamus/${resolvedParams.slug}`
      }
    ]
  };

  const bridge = KAMUS_TOOL_BRIDGE[resolvedParams.slug] || {
    toolName: 'Tools Asisten AI TugasMu',
    toolHref: '/tools',
    ctaTitle: 'Pusing Ngerjain Tugas Sekolah?',
    ctaDesc: 'Biar AI TugasMu bantu jelasin materi dan bantu ngerjain tugasmu dengan cara yang pintar.'
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="bg-surface-container-lowest min-h-screen">
        {/* Navigation Breadcrumb */}
        <div className="bg-surface-container-lowest border-b border-surface-container/50 sticky top-[72px] z-30">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <Link 
              href="/kamus"
              className="inline-flex items-center gap-2 text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Glosarium
            </Link>
          </div>
        </div>

        {/* Content Area */}
        <article className="max-w-3xl mx-auto px-4 py-12 md:py-16">
          <header className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10 inline-block mb-3">
              Glosarium Pelajaran
            </span>
            <h1 className="text-display-lg-mobile md:text-display-lg font-heading font-bold text-primary mb-4 leading-tight">
              {entry.title}
            </h1>
            <p className="text-headline-sm text-on-surface-variant leading-relaxed">
              {entry.description}
            </p>
          </header>

          <div 
            className="prose prose-lg md:prose-xl prose-slate max-w-none 
            prose-headings:font-heading prose-headings:text-primary prose-headings:font-bold 
            prose-a:text-primary-container hover:prose-a:text-primary 
            prose-strong:text-on-surface prose-strong:font-bold
            prose-img:rounded-2xl prose-img:shadow-sm"
            dangerouslySetInnerHTML={{ __html: entry.html || entry.content }}
          />
          
          {/* Studi Kasus & Pembahasan Terkait (Semantic Mesh) */}
          {relatedSpokes.length > 0 && (
            <div className="mt-12 pt-8 border-t border-surface-container">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10 inline-block mb-2">
                  Studi Kasus & Pembahasan Terkait
                </span>
                <h2 className="text-2xl font-heading font-bold text-slate-900">
                  Penerapan Praktis & Panduan Belajar
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Pelajari cara menyelesaikan soal atau contoh implementasi nyata dari konsep {entry.title}:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedSpokes.map((spoke, idx) => (
                  <Link
                    key={idx}
                    href={`/tools/${spoke.toolId}/${spoke.slug}`}
                    className="group block p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-primary/50 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200/60">
                        {spoke.badge}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h3 className="font-heading font-bold text-slate-900 group-hover:text-primary transition-colors text-base line-clamp-2">
                      {spoke.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Internal Linking Bridge - Targeted Tool Conversion */}
          <div className="mt-16 pt-8 border-t border-surface-container">
            <div className="bg-gradient-to-r from-sky-50 to-indigo-50 p-6 md:p-8 rounded-2xl border border-sky-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-xl">
                <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Asisten Belajar Terkait</span>
                <h3 className="font-heading text-headline-sm font-bold text-slate-900 mt-1 mb-2">
                  {bridge.ctaTitle}
                </h3>
                <p className="text-body-md text-slate-600">
                  {bridge.ctaDesc}
                </p>
              </div>
              <Link 
                href={bridge.toolHref} 
                className="inline-flex items-center justify-center bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                Coba {bridge.toolName} →
              </Link>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
