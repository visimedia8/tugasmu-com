import Link from 'next/link';
import { Sparkles, BookOpen, ArrowRight, CheckCircle } from 'lucide-react';
import { BANK_SOAL_JENJANG, BANK_SOAL_PACKS } from '@/data/bank-soal';
import FAQAccordion from '@/components/shared/FAQAccordion';

export const metadata = {
  title: 'Bank Soal Latihan Online SD, SMP, SMA, SMK & Madrasah',
  description:
    'Kumpulan soal latihan online interaktif lengkap kunci jawaban dan pembahasan untuk SD, SMP, SMA, SMK, dan Madrasah. Kerjakan langsung atau buat soal sendiri dengan AI.',
  alternates: { canonical: '/latihan-soal' },
  openGraph: {
    title: 'Bank Soal Latihan Online SD, SMP, SMA, SMK & Madrasah',
    description:
      'Latihan soal interaktif Kurikulum Merdeka lengkap pembahasan langkah demi langkah. Gratis untuk siswa, orang tua, dan guru.',
    url: '/latihan-soal',
    type: 'website',
    images: [
      {
        url: '/api/og?title=Bank%20Soal%20Latihan%20Online&category=Latihan%20Soal',
        width: 1200,
        height: 630,
        alt: 'Bank Soal Latihan Online TugasMu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bank Soal Latihan Online SD, SMP, SMA, SMK & Madrasah',
    description:
      'Latihan soal interaktif Kurikulum Merdeka lengkap pembahasan langkah demi langkah.',
    images: ['/api/og?title=Bank%20Soal%20Latihan%20Online&category=Latihan%20Soal'],
  },
};

export default function LatihanSoalHubPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Bank Soal Latihan Online TugasMu',
    url: 'https://tugasmu.com/latihan-soal',
    description:
      'Kumpulan 20 paket soal latihan interaktif lengkap kunci jawaban dan pembahasan untuk jenjang SD, SMP, SMA, SMK, dan Madrasah.',
    inLanguage: 'id-ID',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Apakah soal latihan di TugasMu bisa dikerjakan gratis?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ya, seluruh 20 paket bank soal latihan publik dapat dikerjakan langsung secara gratis tanpa login lengkap dengan skor otomatis dan pembahasan.',
        },
      },
      {
        '@type': 'Question',
        name: 'Bagaimana cara guru atau orang tua membuat versi soal latihan sendiri?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Buka Studio Buat Soal Latihan di TugasMu, pilih peran Guru atau Orang Tua, buat soal otomatis dari topik atau catatan, edit per nomor, lalu bagikan link kuis WhatsApp atau cetak sebagai LKS rapi.',
        },
      },
      {
        '@type': 'Question',
        name: 'Apakah siswa perlu membuat akun untuk mengerjakan link kuis dari guru?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tidak perlu. Peserta cukup membuka link pendek yang dibagikan guru, mengisi nama dan kelas, lalu mengerjakan soal secara langsung.',
        },
      },
    ],
  };

  return (
    <div className="container py-8 md:py-12 max-w-6xl mx-auto px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero + Direct Answer Block + Money Page CTA in Top 20% */}
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-xs mb-10">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-lime text-brand-navy text-xs font-bold uppercase tracking-wider mb-4">
          {BANK_SOAL_PACKS.length} Paket Soal Interaktif · Kurikulum Merdeka
        </span>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-slate-900 mb-4 leading-tight">
          Bank Soal Latihan Online SD, SMP, SMA &amp; SMK
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl mb-6">
          Bank soal latihan TugasMu menyediakan {BANK_SOAL_PACKS.length} paket soal pilihan ganda terkurasi lengkap dengan kunci jawaban dan pembahasan langkah demi langkah. Kamu bisa langsung mengerjakan latihan untuk jenjang SD, SMP, SMA, SMK, hingga Madrasah secara gratis tanpa login—atau membuat paket soal buatanmu sendiri menggunakan Studio AI lalu membagikannya lewat link WhatsApp.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/latihan-soal/buat"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-navy hover:bg-slate-800 text-white font-semibold text-sm shadow-sm transition-colors"
          >
            <Sparkles className="w-4 h-4 text-brand-lime" /> Buat Soal Latihan Sendiri (AI)
          </Link>
          <Link
            href="/tools/generator-soal"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors"
          >
            Buka Quick Soal Generator <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Level 2 Jenjang Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-heading font-bold text-slate-900 mb-5">
          Pilih Jenjang Pendidikanmu
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BANK_SOAL_JENJANG.map((j) => {
            const count = BANK_SOAL_PACKS.filter((p) => p.jenjang === j.slug).length;
            return (
              <Link
                key={j.slug}
                href={`/latihan-soal/${j.slug}`}
                className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-navy/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold">
                      {j.label} · {j.kelasRange}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{count} Paket</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-brand-navy mb-2">
                    {j.fullName}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{j.description}</p>
                </div>
                <span className="mt-4 text-sm font-semibold text-brand-navy inline-flex items-center gap-1">
                  Buka Soal {j.label} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Complete SSR Directory of All 20 Packs (Depth <= 2 from /latihan-soal, 0 Orphans) */}
      <section className="mb-14">
        <h2 className="text-2xl font-heading font-bold text-slate-900 mb-5">
          Semua Paket Soal Latihan Siap Kerjakan ({BANK_SOAL_PACKS.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BANK_SOAL_PACKS.map((pack) => (
            <Link
              key={`${pack.jenjang}/${pack.slug}`}
              href={`/latihan-soal/${pack.jenjang}/${pack.slug}`}
              className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-brand-navy/40 shadow-xs transition-all flex items-start justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {pack.jenjangLabel} Kelas {pack.kelas}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {pack.mapel}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-slate-900 group-hover:text-brand-navy leading-snug">
                  {pack.h1}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{pack.description}</p>
              </div>
              <BookOpen className="w-5 h-5 text-slate-400 group-hover:text-brand-navy shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* Koray Semantic Prose Section + Structured Table */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none mb-12">
        <h2>Mengapa Latihan Soal Aktif Lebih Efektif daripada Membaca Ulang?</h2>
        <p>
          Saat kamu hanya membaca buku catatan berulang-ulang, otak sering merasa sudah paham padahal sebenarnya hanya akrab dengan teksnya. Metode <strong>latihan soal aktif</strong> (active recall) memaksa otak menarik kembali rumus, konsep, dan kosakata tanpa melihat kunci jawaban terlebih dahulu. Itulah sebabnya 10 menit mengerjakan kuis biasanya jauh lebih membekas daripada 1 jam membaca pasif.
        </p>
        <p>
          Di TugasMu, setiap paket soal dilengkapi pembahasan langkah demi langkah supaya kamu paham <em>kenapa</em> sebuah jawaban benar dan di mana jebakan yang sering mengecoh saat ulangan harian, PTS, maupun PAS. Setelah mencoba paket yang tersedia, kamu juga bisa melangkah ke pembuatan soal kustom di Studio.
        </p>

        <h2>Perbandingan Peran: Siswa, Orang Tua, dan Guru di TugasMu</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Pengguna</th>
                <th className="p-3.5 border-b font-bold">Fitur Utama yang Dipakai</th>
                <th className="p-3.5 border-b font-bold">Hasil Akhir</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Siswa</td>
                <td className="p-3.5">Bank soal interaktif &amp; pembahasan instan</td>
                <td className="p-3.5">Siap ulangan &amp; paham konsep</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Orang Tua (SD/SMP)</td>
                <td className="p-3.5">Studio Buat Soal + Cetak LKS PDF</td>
                <td className="p-3.5">Lembar latihan rapi &amp; kunci terpisah</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Guru &amp; Tutor</td>
                <td className="p-3.5">Link kuis WA tanpa login + Mode Ujian</td>
                <td className="p-3.5">Rekap nilai &amp; analisis soal tersulit</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="not-prose mt-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-700">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Pelajari juga istilah asesmen di</span>
          <Link href="/kamus/taksonomi-bloom" className="text-sky-700 font-semibold hover:underline">
            Kamus Taksonomi Bloom
          </Link>
          <span>dan panduan belajar di</span>
          <Link href="/blog/ujian" className="text-sky-700 font-semibold hover:underline">
            Kategori Persiapan Ujian
          </Link>
          .
        </div>
      </section>

      <FAQAccordion
        title="Pertanyaan Umum Bank Soal Latihan TugasMu"
        description="Informasi penggunaan bank soal gratis dan pembuatan paket soal kustom."
        faqs={[
          {
            question: 'Apakah soal latihan di TugasMu bisa dikerjakan gratis?',
            answer: <p>Ya, seluruh bank soal latihan publik dapat dikerjakan langsung secara gratis tanpa perlu login.</p>,
          },
          {
            question: 'Bagaimana cara guru atau orang tua membuat versi soal sendiri?',
            answer: (
              <p>
                Buka <Link href="/latihan-soal/buat" className="text-sky-700 font-semibold hover:underline">Studio Buat Soal Latihan</Link>, pilih peran Guru atau Orang Tua, buat draf dengan AI atau manual, lalu bagikan link WhatsApp atau cetak sebagai LKS.
              </p>
            ),
          },
          {
            question: 'Apakah siswa perlu akun untuk mengerjakan link kuis dari guru?',
            answer: <p>Tidak perlu. Cukup isi nama lengkap dan kelas di link kuis pendek yang dibagikan.</p>,
          },
        ]}
      />
    </div>
  );
}
