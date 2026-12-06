import Link from 'next/link';
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import GeneratorSoalClient from './GeneratorSoalClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedTools from '@/components/tools/RelatedTools';
import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

export const metadata = {
  title: 'Generator Soal AI & Soal Generator Online Gratis (Siswa & Guru)',
  description:
    'Soal generator AI gratis untuk belajar dan mengajar: buat soal pilihan ganda (A-E), essay, kisi-kisi HOTS Kurikulum Merdeka, kuis interaktif, dan export Word.',
  alternates: { canonical: '/tools/generator-soal' },
  openGraph: {
    url: '/tools/generator-soal',
    type: 'website',
  },
};

export default function GeneratorSoalPage() {
  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <ToolSchema toolId="generator-soal" />
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Generator Soal AI &amp; Soal Generator Online
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Soal generator AI TugasMu membantu siswa berlatih kuis interaktif dan membantu guru menyusun naskah soal Pilihan Ganda (A–E), Essay, hingga kisi-kisi HOTS Kurikulum Merdeka dalam hitungan detik.
        </p>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 mb-6 mt-6">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <CheckCircle className="w-4 h-4 text-emerald-600" /> Freemium Siswa &amp; Guru
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <Zap className="w-4 h-4 text-amber-500" /> Dari Topik / Teks Materi
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-slate-700" /> Level HOTS (C1–C6)
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <Users className="w-4 h-4 text-sky-600" /> Sesuai Kurikulum Merdeka &amp; Pendidik
          </span>
        </div>
      </div>

      <GeneratorSoalClient />

      <RelatedTools toolIds={["rangkuman", "math-solver", "simulasi-utbk"]} />

      {/* Server-Rendered Semantic SEO Section (Thick Content & Dual-Intent Coverage) */}
      <section className="mt-12 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600">
        <h2>Cara Kerja Soal Generator AI untuk Belajar &amp; Mengajar</h2>
        <p>
          <strong>Soal generator</strong> berbasis AI di TugasMu dirancang untuk dua kebutuhan sekaligus tanpa membedakan biaya akses (freemium setara): siswa yang ingin menguji pemahaman lewat latihan soal mandiri, serta guru atau tutor yang perlu menyusun draf asesmen ulangan harian, PTS, dan PAS dengan cepat. Cukup pilih jenjang (SD, SMP, SMA, SMK, atau Madrasah), masukkan topik atau tempelkan teks materi pelajaran, lalu atur tingkat kesulitan dari C1–C2 hingga{' '}
          <Link href="/kamus/taksonomi-bloom" className="text-primary font-medium hover:underline">
            Taksonomi Bloom
          </Link>{' '}
          level HOTS (C4–C6).
        </p>

        <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
              Mode Siswa: Kuis Interaktif &amp; Pembahasan
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cocok untuk persiapan ulangan harian, AKM, dan UTBK. Kamu bisa langsung menjawab pilihan ganda di layar, melihat skor otomatis, dan mempelajari alasan jawaban yang benar langkah demi langkah.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/70">
            <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
              Mode Guru: Naskah Siap Cetak &amp; Kisi-Kisi
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Butuh membuat soal kelas dengan cepat? Aktifkan Mode Guru atau kunjungi{' '}
              <Link href="/guru" className="text-sky-700 font-semibold hover:underline">
                halaman Guru TugasMu
              </Link>{' '}
              untuk mendapatkan tabel kisi-kisi indikator, naskah soal bersih terpisah dari kunci jawaban, dan tombol unduh Word (.doc).
            </p>
          </div>
        </div>

        <h2>Perbandingan Menyusun Soal Manual vs Soal Generator AI</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Aspek</th>
                <th className="p-3.5 border-b font-bold">Cara Manual</th>
                <th className="p-3.5 border-b font-bold">Soal Generator AI TugasMu</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Waktu Penyusunan 10 Soal</td>
                <td className="p-3.5">45–90 menit mencari referensi &amp; pengecoh</td>
                <td className="p-3.5">Sekitar 10–15 detik siap review</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Sumber Materi</td>
                <td className="p-3.5">Terbatas pada buku paket cetak</td>
                <td className="p-3.5">Bisa dari topik bebas atau tempel teks materi sendiri</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Opsi Pilihan Ganda</td>
                <td className="p-3.5">Memikirkan pengecoh (distractor) satu per satu</td>
                <td className="p-3.5">Otomatis 4 opsi (SD/SMP) atau 5 opsi A–E (SMA/SMK)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Kisi-Kisi &amp; Pembahasan</td>
                <td className="p-3.5">Harus disusun terpisah di dokumen lain</td>
                <td className="p-3.5">Otomatis disertai indikator Bloom &amp; pembahasan</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiblingSpokes
        toolId="generator-soal"
        title="Panduan Soal Generator & Bank Soal Populer"
        description="Pilih mode pembuatan soal spesifik atau latihan ujian per jenjang berikut ini:"
        showKamus={false}
      />

      <RelatedBlogArticles kategori="kurikulum-merdeka" categoryLabel="Kurikulum Merdeka" />
      <RelatedKamusTerms
        toolId="generator-soal"
        title="Glosarium Kurikulum Merdeka & Asesmen"
        description="Pahami istilah capaian pembelajaran (CP), alur tujuan pembelajaran (ATP), dan taksonomi Bloom:"
      />

      <FAQAccordion
        title="Panduan & FAQ: Generator Soal AI & Soal Generator"
        description="Pertanyaan seputar pembuatan soal otomatis untuk latihan siswa maupun ulangan harian guru tingkat SD-SMA."
        faqs={[
          {
            question: "Bagaimana cara membuat soal HOTS untuk Kurikulum Merdeka?",
            answer: (
              <p>
                Pilih jenjang dan mata pelajaran, masukkan topik atau tempelkan teks materi, lalu pilih tingkat kesulitan <strong>Sulit / HOTS (C4–C6)</strong>. AI akan menyusun pertanyaan penalaran kritis yang selaras dengan standar Kurikulum Merdeka.
              </p>
            ),
          },
          {
            question: "Apakah guru bisa menggunakan soal generator AI ini untuk ulangan harian?",
            answer: (
              <p>
                Tentu. Aktifkan <strong>Mode Guru (Mengajar)</strong> untuk membuat naskah soal ulangan harian, PTS, atau PAS lengkap dengan tabel kisi-kisi, kunci jawaban terpisah, serta tombol salin soal bersih dan unduh format Word (.doc).
              </p>
            ),
          },
          {
            question: "Bisakah membuat soal langsung dari teks atau catatan materi?",
            answer: (
              <p>
                Ya. Klik tombol <strong>Dari Teks Materi</strong> pada form di atas, tempelkan ringkasan bab atau artikel pelajaran, dan soal generator kami akan menyusun pertanyaan pilihan ganda maupun essay langsung dari teks tersebut.
              </p>
            ),
          },
          {
            question: "Apakah siswa bisa langsung mengerjakan soal secara interaktif?",
            answer: (
              <p>
                Ya. Di <strong>Mode Siswa (Kuis Interaktif)</strong>, kamu bisa langsung mengklik jawaban A–D (SD/SMP) atau A–E (SMA/SMK), lalu memeriksa skor dan membaca pembahasan langkah demi langkah.
              </p>
            ),
          },
          {
            question: "Apakah fitur Mode Guru dan Mode Siswa sama-sama gratis?",
            answer: (
              <p>
                Ya, keduanya menggunakan skema freemium yang sama persis: bisa dicoba langsung tanpa login, mendapatkan kuota harian lebih besar setelah daftar akun gratis, dan opsi Pro untuk kebutuhan intensif.
              </p>
            ),
          },
        ]}
      />
    </div>
  );
}
