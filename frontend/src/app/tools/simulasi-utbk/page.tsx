/* eslint-disable react/no-unescaped-entities */
import SimulasiUTBKClient from './SimulasiUTBKClient';
import { School, CheckCircle , Zap , ShieldCheck , Users } from 'lucide-react';
import RelatedTools from '@/components/tools/RelatedTools';
import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';
import Link from 'next/link';
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import FAQAccordion from '@/components/shared/FAQAccordion';

export const metadata = {
  title: 'Simulasi Soal UTBK SNBT - Penalaran & Literasi',
  description: 'Latihan soal UTBK SNBT terbaru dengan kunci jawaban dan pembahasan cerdas ala tutor bimbel.',
  alternates: { canonical: '/tools/simulasi-utbk' },
  openGraph: {
    url: '/tools/simulasi-utbk',
    type: 'website',
  },
};

export default function SimulasiUTBKPage() {
  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <ToolSchema toolId="simulasi-utbk" />
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Simulasi UTBK & Try Out Instan
        </h1>
        <p className="text-slate-600 text-lg">
          Latih logika dan kecepatanmu untuk SNBT! Pilih subtes yang ingin dikerjakan, dan AI kami akan langsung membuatkan simulasi soal tipe penalaran lengkap dengan pembahasan ala tutor bimbel.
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

      <SimulasiUTBKClient />

      <RelatedTools toolIds={["generator-soal","rangkuman","math-solver"]} />

      <div className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-sm">
        <div className="prose prose-slate max-w-none prose-headings:font-heading prose-a:text-sky-600">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <School className="w-6 h-6 text-sky-500 shrink-0" />
            Strategi &amp; Cara Menaklukkan Soal Penalaran UTBK SNBT
          </h2>
          <p>
            Format seleksi masuk PTN (SNBT) sekarang sangat berbeda dengan SBMPTN zaman dulu. Tidak ada lagi hafalan murni Fisika, Kimia, atau Sejarah (TKA). Semuanya bertumpu pada <strong>Tes Potensi Skolastik (TPS)</strong> dan <strong>Literasi</strong>. Intinya, ujian ini murni mengetes logika dan kemampuan bernalarmu di bawah tekanan waktu.
          </p>
          <p>
            Selain latihan soal rutin, kamu juga perlu memahami cara kerja sistem penilaian{' '}
            <Link href="/kamus/item-response-theory" className="text-sky-600 font-semibold hover:underline">
              Item Response Theory (IRT)
            </Link>{' '}
            serta logika dasar seperti{' '}
            <Link href="/kamus/silogisme" className="text-sky-600 font-semibold hover:underline">
              silogisme
            </Link>{' '}
            dan penalaran deduktif-induktif agar tidak terjebak pengecoh.
          </p>
          
          <h3>Fokus Utama di TPS &amp; Literasi</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Penalaran Matematika:</strong> Bukan sekadar hafal rumus, tapi mengaplikasikan angka ke dalam cerita dunia nyata (misal: menghitung diskon campuran atau probabilitas peluang kejadian majemuk).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Literasi Bahasa Indonesia &amp; Inggris:</strong> Soal panjang-panjang. Triknya: jangan baca teksnya dulu. <strong>Baca soalnya duluan</strong>, temukan kata kunci, baru cari di dalam teks (metode <em>Skimming</em> &amp; <em>Scanning</em>).</span>
            </li>
          </ul>

          <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-5">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th className="p-3.5 border-b font-bold">Komponen SNBT</th>
                  <th className="p-3.5 border-b font-bold">Fokus Penilaian</th>
                  <th className="p-3.5 border-b font-bold">Tips Cepat</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b">
                  <td className="p-3.5 font-semibold text-slate-800">Penalaran Umum (PU)</td>
                  <td className="p-3.5">Logika deduktif, induktif, &amp; kuantitatif dasar</td>
                  <td className="p-3.5">Gambar diagram himpunan/panah untuk silogisme</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3.5 font-semibold text-slate-800">Pengetahuan Kuantitatif (PK)</td>
                  <td className="p-3.5">Aljabar, geometri, fungsi, &amp; kecukupan data</td>
                  <td className="p-3.5">Uji angka kecil (0, 1, -1) pada soal P vs Q</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-slate-800">Literasi B. Indo &amp; Inggris</td>
                  <td className="p-3.5">Ide pokok, inferensi, &amp; sikap penulis</td>
                  <td className="p-3.5">Baca pertanyaan dulu sebelum baca wacana</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Biasakan dirimu mengerjakan soal HOTS (High Order Thinking Skills) setiap hari. Semakin sering logika otakmu dipaksa untuk memecahkan masalah, semakin cepat kamu menemukan pola jebakan soal saat hari H UTBK.
          </p>
        </div>
      </div>

      <SiblingSpokes toolId="simulasi-utbk" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />

      <RelatedBlogArticles kategori="persiapan-ujian" categoryLabel="Persiapan Ujian & UTBK" />

      <RelatedKamusTerms toolId="simulasi-utbk" title="Glosarium & Konsep Ujian UTBK Terkait" description="Pahami istilah penilaian IRT, pola silogisme, dan logika deduktif yang mendasari soal-soal SNBT:" />

      <FAQAccordion
        title="Panduan & FAQ: Simulasi UTBK SNBT TugasMu"
        description="Pertanyaan yang sering diajukan seputar latihan soal TPS, Literasi, dan sistem penilaian SNBT."
        faqs={[
          {
            question: "Apakah simulasi UTBK di TugasMu sudah sesuai format SNBT terbaru?",
            answer: (
              <p>Ya! Soal-soal disusun mengikuti kisi-kisi SNBT terbaru yang fokus pada Tes Potensi Skolastik (TPS), Penalaran Matematika, serta Literasi Bahasa Indonesia dan Bahasa Inggris.</p>
            ),
          },
          {
            question: "Bagaimana sistem penilaian UTBK SNBT (IRT) bekerja?",
            answer: (
              <p>UTBK SNBT menggunakan sistem <strong>Item Response Theory (IRT)</strong>, di mana bobot nilai tiap soal bergantung pada tingkat kesulitannya berdasarkan jawaban seluruh peserta. Tidak ada sistem pengurangan nilai untuk jawaban salah, jadi pastikan semua soal terisi.</p>
            ),
          },
          {
            question: "Apakah setiap soal simulasi dilengkapi pembahasan?",
            answer: (
              <p>Ya, setiap paket simulasi yang dibuat AI langsung menyertakan kunci jawaban dan pembahasan langkah demi langkah ala tutor bimbel agar kamu paham alasan di balik pilihan yang benar.</p>
            ),
          },
          {
            question: "Subtes mana yang paling efektif dilatih setiap hari?",
            answer: (
              <p>Mulailah dari <strong>Penalaran Umum</strong> dan <strong>Pengetahuan Kuantitatif</strong> karena polanya cepat dikuasai lewat latihan rutin 10–15 soal per hari, lalu lanjutkan dengan latihan kecepatan membaca untuk subtes Literasi.</p>
            ),
          },
        ]}
      />
    </div>
  );
}
