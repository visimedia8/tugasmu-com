import Link from 'next/link';
import { CheckCircle, Zap, ShieldCheck, Share2, Printer } from 'lucide-react';
import BuatSoalStudioClient from './BuatSoalStudioClient';
import FAQAccordion from '@/components/shared/FAQAccordion';

export const metadata = {
  title: 'Buat Soal Latihan & Kuis Online Gratis (Guru, Ortu & Siswa)',
  description:
    'Studio buat soal latihan online gratis untuk guru, orang tua, dan siswa. Generate soal AI, edit tiap nomor, bagikan link kuis WhatsApp tanpa login peserta, cetak LKS rapi, dan rekap nilai otomatis.',
  alternates: { canonical: '/latihan-soal/buat' },
  openGraph: {
    title: 'Buat Soal Latihan & Kuis Online Gratis',
    description:
      'Susun paket soal pilihan ganda dan essay, bagikan lewat link kuis WhatsApp, dan pantau rekap nilai otomatis.',
    url: '/latihan-soal/buat',
    type: 'website',
    images: [
      {
        url: '/api/og?title=Buat%20Soal%20Latihan%20%26%20Kuis%20Online&category=Studio%20AI',
        width: 1200,
        height: 630,
        alt: 'Studio Buat Soal Latihan TugasMu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buat Soal Latihan & Kuis Online Gratis',
    description:
      'Susun paket soal pilihan ganda dan essay, bagikan lewat link kuis WhatsApp, dan pantau rekap nilai otomatis.',
    images: ['/api/og?title=Buat%20Soal%20Latihan%20%26%20Kuis%20Online&category=Studio%20AI'],
  },
};

export default function BuatSoalPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'TugasMu Studio Buat Soal Latihan',
    url: 'https://tugasmu.com/latihan-soal/buat',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All modern web browsers',
    inLanguage: 'id-ID',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'IDR',
    },
    description:
      'Aplikasi web pembuat soal latihan dan kuis online gratis untuk guru, tutor bimbel, orang tua, dan siswa di Indonesia.',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Apakah peserta kuis harus login untuk mengerjakan link soal?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tidak. Peserta cukup membuka link pendek tugasmu.com/k/KODE yang kamu bagikan lewat WhatsApp, mengisi nama lengkap dan kelas, lalu langsung mengerjakan soal di HP atau laptop.',
        },
      },
      {
        '@type': 'Question',
        name: 'Apakah soal hasil generate AI bisa diedit satu per satu sebelum dibagikan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bisa. Di Studio ini kamu dapat mengedit teks pertanyaan, mengubah opsi jawaban A-E, mengganti kunci jawaban, menambah soal manual, menghapus nomor, atau menekan tombol regenerate pada satu nomor tertentu saja.',
        },
      },
      {
        '@type': 'Question',
        name: 'Bisakah mencetak soal menjadi LKS rapi dengan kunci jawaban terpisah?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bisa. Gunakan tombol Cetak LKS / PDF atau Download Word (.doc). Halaman kunci jawaban dan pembahasan otomatis dipisahkan ke halaman belakang agar siap dibagikan ke siswa atau anak.',
        },
      },
      {
        '@type': 'Question',
        name: 'Apa perbedaan paket Gratis, Pro Pelajar, dan Pro Guru?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Akun gratis dapat menyimpan hingga 5 paket soal dengan batas 30 peserta per kuis. Paket Pro Pelajar (Rp29.000/bulan) membuka 30 paket soal, upload catatan, dan export CSV. Paket Guru (Rp99.000/bulan) membuka penyimpanan dan peserta tanpa batas.',
        },
      },
    ],
  };

  return (
    <div className="container py-8 md:py-12 max-w-5xl mx-auto px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mb-8 no-print">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-lime text-brand-navy text-xs font-bold uppercase tracking-wider">
            Studio Pembuat Kuis &amp; LKS
          </span>
          <Link
            href="/latihan-soal"
            className="text-xs font-semibold text-slate-600 hover:text-brand-navy underline underline-offset-4"
          >
            ← Lihat Bank Soal Publik
          </Link>
        </div>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4 leading-tight">
          Buat Soal Latihan &amp; Kuis Online Gratis
        </h1>

        <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl">
          TugasMu Studio membantu kamu menyusun paket soal latihan Pilihan Ganda (A–E) dan Essay dalam hitungan detik—baik untuk ulangan harian guru, lembar latihan anak di rumah, maupun latihan mandiri siswa. Setiap paket dapat kamu edit per nomor, simpan ke akun, cetak jadi LKS rapi, dan bagikan lewat link pendek WhatsApp lengkap dengan rekap nilai otomatis.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-600 mt-5">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-xs">
            <CheckCircle className="w-4 h-4 text-emerald-600" /> Edit &amp; Simpan Soal
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-xs">
            <Share2 className="w-4 h-4 text-sky-600" /> Link WA Tanpa Login Peserta
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-xs">
            <Printer className="w-4 h-4 text-slate-700" /> Cetak LKS &amp; Word (.doc)
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-xs">
            <Zap className="w-4 h-4 text-amber-500" /> Rekap Nilai Otomatis
          </span>
        </div>
      </div>

      <BuatSoalStudioClient />

      {/* Money Page Trust & Conversion Footer (Zero Outbound Links to /blog/* — Koray Rule 10.1) */}
      <section className="mt-14 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs no-print">
        <h2 className="text-2xl font-heading font-bold text-slate-900 mb-3">
          Pilih Paket Sesuai Kebutuhan Mengajar atau Belajarmu
        </h2>
        <p className="text-slate-600 text-sm md:text-base mb-6 max-w-2xl">
          Kamu bisa langsung memakai Studio ini secara gratis. Jika kelasmu punya lebih dari 30 siswa atau butuh export rekap CSV dan scan foto buku, cek pilihan paket terjangkau kami:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Gratis</p>
            <p className="text-2xl font-heading font-bold text-slate-900 mb-2">Rp0</p>
            <ul className="text-sm text-slate-600 space-y-1.5">
              <li>• Simpan hingga 5 paket soal</li>
              <li>• Link kuis max 30 peserta/kuis</li>
              <li>• Rekap nilai dasar di web</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl border border-sky-200 bg-sky-50/60">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1">Pro Pelajar / Ortu</p>
            <p className="text-2xl font-heading font-bold text-slate-900 mb-2">Rp29.000<span className="text-sm font-normal text-slate-500">/bln</span></p>
            <ul className="text-sm text-slate-700 space-y-1.5">
              <li>• Simpan hingga 30 paket soal</li>
              <li>• Upload catatan &amp; scan foto OCR</li>
              <li>• Export rekap nilai ke CSV</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl border border-brand-navy bg-brand-navy text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-lime mb-1">Pro Guru / Tutor</p>
            <p className="text-2xl font-heading font-bold mb-2">Rp99.000<span className="text-sm font-normal text-slate-300">/bln</span></p>
            <ul className="text-sm text-slate-100 space-y-1.5">
              <li>• Paket soal &amp; peserta tanpa batas</li>
              <li>• Analisis soal tersulit + CSV</li>
              <li>• Mode ujian &amp; kop sekolah kustom</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/harga"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-navy hover:bg-slate-800 text-white font-semibold text-sm transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-brand-lime" /> Lihat Detail Harga &amp; Upgrade
          </Link>
          <Link
            href="/guru"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
          >
            Halaman Khusus Guru &amp; Tutor →
          </Link>
          <Link
            href="/tools/generator-soal"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
          >
            Buka Quick AI Generator →
          </Link>
        </div>
      </section>

      <div className="no-print">
        <FAQAccordion
          title="Pertanyaan Umum Seputar Buat Soal Latihan"
          description="Panduan singkat menyimpan, mengedit, mencetak LKS, dan membagikan link kuis WhatsApp."
          faqs={[
            {
              question: 'Apakah peserta kuis harus login untuk mengerjakan link soal?',
              answer: (
                <p>
                  Tidak. Peserta cukup membuka link pendek <strong>tugasmu.com/k/KODE</strong> yang kamu bagikan lewat WhatsApp, mengisi nama lengkap dan kelas, lalu langsung mengerjakan soal di HP atau laptop.
                </p>
              ),
            },
            {
              question: 'Apakah soal hasil generate AI bisa diedit satu per satu?',
              answer: (
                <p>
                  Bisa. Kamu bebas mengubah teks pertanyaan, opsi A–E, kunci jawaban, pembahasan, menambah soal manual, menghapus nomor, atau menekan tombol <strong>Regenerate</strong> pada satu nomor saja.
                </p>
              ),
            },
            {
              question: 'Bisakah mencetak soal menjadi LKS rapi dengan kunci jawaban terpisah?',
              answer: (
                <p>
                  Bisa. Tekan tombol <strong>Cetak LKS / PDF</strong> atau <strong>Download Word (.doc)</strong>. Kunci jawaban otomatis dipisahkan ke halaman belakang agar siap dipakai di kelas atau di rumah.
                </p>
              ),
            },
            {
              question: 'Apakah ada batas jumlah peserta pada akun gratis?',
              answer: (
                <p>
                  Akun gratis mendukung hingga 5 paket soal tersimpan dan 30 peserta per kuis. Untuk kelas besar atau bimbel, kamu bisa upgrade ke paket Pro Pelajar atau Pro Guru di halaman harga.
                </p>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
