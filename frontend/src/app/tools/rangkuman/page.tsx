import Link from 'next/link';
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import RangkumanClient from './RangkumanClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';

export const metadata = {
  title: 'Buat Rangkuman Otomatis',
  description: 'Ubah materi panjang jadi poin-poin penting yang gampang dihafal dengan AI TugasMu.',
  alternates: { canonical: '/tools/rangkuman' },
  openGraph: {
    url: '/tools/rangkuman',
    type: 'website',
  },
};

export default function RangkumanPage() {
  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <ToolSchema toolId="rangkuman" />
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Buat Rangkuman
        </h1>
        <p className="text-slate-600 text-lg">
          Materi kepanjangan? Copy paste ke sini dan dapatkan poin-poin utama yang siap untuk dicatat atau dihafal.
        </p>
      </div>
      
      
        {/* Trust Badges */}
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 mb-8 mt-6">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <CheckCircle className="w-4 h-4 text-emerald-600" /> 100% Gratis
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <Zap className="w-4 h-4 text-amber-500" /> AI Super Cepat
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-slate-700" /> Privasi Aman
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
            <Users className="w-4 h-4 text-sky-600" /> Sesuai Kurikulum Merdeka
          </span>
        </div>

      <RangkumanClient />

      <RelatedTools toolIds={["generator-soal","math-solver","simulasi-utbk"]} />

      {/* Server-Rendered Semantic SEO Thick Content */}
      <section className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed">
        <h2>Cara Cepat Merangkum Materi Pelajaran Tanpa Kehilangan Konsep Inti</h2>
        <p>
          Membaca puluhan halaman buku paket IPA, IPS, atau Sejarah menjelang ulangan sering bikin kewalahan. Tool Perangkum Materi TugasMu membantu kamu menyaring teks panjang menjadi poin-poin inti yang terstruktur — mirip catatan rapi milik kakak kelas yang paling rajin di kelas. AI kami tidak sekadar memotong kalimat awal dan akhir, melainkan mencari gagasan utama di setiap paragraf (baik{' '}
          <Link href="/kamus/paragraf-deduktif" className="text-sky-600 font-semibold hover:underline">
            paragraf deduktif
          </Link>{' '}
          maupun induktif).
        </p>
        <p>
          Untuk pelajaran hafalan dan pemahaman konsep seperti{' '}
          <Link href="/kamus/fotosintesis" className="text-sky-600 font-semibold hover:underline">
            fotosintesis
          </Link>, organel sel, atau kronologi peristiwa sejarah, hasil rangkuman langsung dipisahkan menjadi definisi kunci, urutan proses, dan kata penting yang sering muncul di soal pilihan ganda.
        </p>

        <details className="not-prose group my-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between cursor-pointer list-none font-heading font-bold text-slate-900 text-sm sm:text-base">
            <span>Lihat Tips Format Rangkuman Paling Efektif untuk Hafalan</span>
            <span className="material-symbols-outlined text-slate-500 group-open:-rotate-180 transition-transform">keyboard_arrow_down</span>
          </summary>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-slate-600">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200">
              <strong className="text-slate-900 block mb-1">1. Bullet Points</strong>
              Cocok untuk ciri-ciri makhluk hidup, faktor sejarah, dan syarat hukum.
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200">
              <strong className="text-slate-900 block mb-1">2. Poin Kronologis</strong>
              Cocok untuk tahapan reaksi biologi, siklus air, dan linimasa sejarah.
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200">
              <strong className="text-slate-900 block mb-1">3. Peta Konsep</strong>
              Setelah dirangkum, uji dirimu pakai{' '}
              <Link href="/tools/generator-soal" className="text-sky-600 font-semibold hover:underline">Generator Soal</Link>.
            </div>
          </div>
        </details>

        <h2>Perbandingan Merangkum Manual vs AI Perangkum TugasMu</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Aspek</th>
                <th className="p-3.5 border-b font-bold">Merangkum Manual</th>
                <th className="p-3.5 border-b font-bold">AI Perangkum TugasMu</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Waktu per Bab</td>
                <td className="p-3.5">30–60 menit membaca &amp; mencatat</td>
                <td className="p-3.5">Sekitar 10 detik jadi poin hafalan</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Kesesuaian Kurikulum</td>
                <td className="p-3.5">Rawan melewatkan indikator penting</td>
                <td className="p-3.5">Disesuaikan dengan jenjang SD, SMP, SMA/SMK</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiblingSpokes toolId="rangkuman" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />

      <RelatedBlogArticles kategori="ipa" categoryLabel="Rangkuman Materi Sains IPA" />


      <RelatedKamusTerms toolId="rangkuman" title="Glosarium Sains & Konsep Kunci Terkait" description="Pahami konsep reaksi fotosintesis, organel sel, dan hukum gerak fisika yang sering diujikan:" />

      <FAQAccordion 
        title="Panduan & FAQ: AI Perangkum Teks"
        description="Pelajari cara terbaik menyingkat materi sekolah, artikel, atau bab buku panjang tanpa kehilangan inti pembahasan."
        faqs={[
          {
            question: "Cara cepat merangkum buku paket sekolah SD, SMP, dan SMA?",
            answer: (
              <>
                <p>Tidak perlu membaca ratusan halaman secara manual. Kamu cukup memfoto atau menyalin teks dari buku digital (PDF) / artikel sumber lalu menempelkannya ke kotak input AI Perangkum Teks TugasMu. Sistem kami akan segera mengekstrak poin-poin utama menjadi daftar ringkas yang langsung bisa dipindahkan ke buku catatan.</p>
              </>
            )
          },
          {
            question: "Apakah AI Perangkum Teks ini bisa meringkas PDF atau materi panjang?",
            answer: (
              <>
                <p>Saat ini kamu bisa mem-paste teks panjang langsung ke kolom yang disediakan. Meskipun upload PDF belum didukung secara langsung, kamu dapat menyalin (copy-paste) bab per bab secara bertahap. Ini lebih disarankan agar poin penting tidak terlewat dan struktur ringkasan tetap jelas sesuai dengan pokok bahasan setiap babnya.</p>
              </>
            )
          },
          {
            question: "Apa keunggulan merangkum materi sejarah atau biologi menggunakan AI?",
            answer: (
              <>
                <p>Mata pelajaran hafalan seperti Sejarah, Biologi, atau Geografi biasanya penuh dengan teks narasi deskriptif. AI Perangkum TugasMu dilatih untuk memisahkan &quot;kata-kata pengisi&quot; dari &quot;konsep esensial&quot;. Untuk Biologi, AI akan langsung membuatkan list tahapan fotosintesis. Untuk Sejarah, AI akan membuatkan garis waktu (timeline) kejadian tanpa membuang tahun dan nama tokoh penting.</p>
              </>
            )
          },
          {
            question: "Apakah hasil rangkuman tetap mempertahankan poin penting Kurikulum Merdeka?",
            answer: (
              <>
                <p>Kurikulum Merdeka menekankan pada pemahaman literasi dan gagasan pokok. Tool ini tidak sekadar &quot;memotong teks di awal dan akhir&quot;, melainkan menganalisis ide pokok setiap paragraf (deduktif/induktif) dan menyajikannya dalam format <em>bullet points</em>. Sehingga konsep esensial yang ingin diuji oleh gurumu dipastikan tidak akan hilang.</p>
              </>
            )
          }
        ]}
      />
    </div>
  );
}
