import Link from 'next/link';
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import MathSolverClient from './MathSolverClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedTools from '@/components/tools/RelatedTools';
import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

export const metadata = {
  title: 'Penjelas Soal Matematika Step-by-Step — Cara Mengerjakan Soal Cerita',
  description: 'Pahami cara mengerjakan soal matematika SD, SMP, SMA secara bertahap. AI menjelaskan setiap langkah dengan rumus, alasan, dan tips agar tidak salah lagi.',
  alternates: { canonical: '/tools/math-solver' },
  openGraph: {
    url: '/tools/math-solver',
    type: 'website',
  },
};

export default function MathSolverPage() {
  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <ToolSchema toolId="math-solver" />
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Penjelas Soal Matematika Step-by-Step
        </h1>
        <p className="text-slate-600 text-lg">
          Ketik soal matematikamu — AI akan menjelaskan setiap langkah penyelesaian secara detail, lengkap dengan rumus dan alasannya.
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

      <MathSolverClient />

      <RelatedTools toolIds={["generator-soal","rangkuman","simulasi-utbk"]} />

      {/* Server-Rendered Semantic SEO Thick Content */}
      <section className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed">
        <h2>Belajar Konsep Matematika Step-by-Step, Bukan Sekadar Nyalin Angka</h2>
        <p>
          Banyak siswa macet mengerjakan PR matematika bukan karena nggak bisa berhitung, tapi karena bingung menentukan <strong>rumus mana yang harus dipakai dulu</strong> saat ketemu soal cerita. Penjelas Soal Matematika TugasMu dirancang khusus seperti kakak kelas yang sabar: AI kami membongkar soal menjadi langkah <em>Diketahui → Ditanya → Rumus → Hitung → Kesimpulan</em> agar kamu paham alur berpikirnya.
        </p>
        <p>
          Dengan memahami logika di balik rumus — mulai dari{' '}
          <Link href="/kamus/teorema-pythagoras" className="text-sky-600 font-semibold hover:underline">
            Teorema Pythagoras
          </Link>, persamaan linear, hingga{' '}
          <Link href="/kamus/probabilitas" className="text-sky-600 font-semibold hover:underline">
            peluang dan statistika
          </Link>{' '}
          — kamu tidak akan panik lagi saat angka di soal ulangan harian atau UTBK diubah oleh guru.
        </p>

        <details className="not-prose group my-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between cursor-pointer list-none font-heading font-bold text-slate-900 text-sm sm:text-base">
            <span>Lihat Contoh Penjelasan Soal Cerita (Alur 4 Langkah)</span>
            <span className="material-symbols-outlined text-slate-500 group-open:-rotate-180 transition-transform">keyboard_arrow_down</span>
          </summary>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200">
              <strong className="text-slate-900 block mb-1">Contoh Soal:</strong>
              Sebuah tangga sepanjang 5 meter disandarkan ke dinding. Jika jarak ujung bawah tangga ke dinding adalah 3 meter, berapa tinggi dinding yang dicapai tangga?
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1.5">
              <p><strong className="text-slate-900">1. Diketahui:</strong> Sisi miring (c) = 5 m, alas (a) = 3 m.</p>
              <p><strong className="text-slate-900">2. Rumus:</strong> b = √(c² − a²) (karena yang dicari sisi tegak, bukan sisi miring).</p>
              <p><strong className="text-slate-900">3. Hitung:</strong> b = √(25 − 9) = √16 = 4 meter.</p>
              <p><strong className="text-slate-900">4. Tips Ujian:</strong> Hafalkan tripel Pythagoras populer seperti (3, 4, 5) dan (5, 12, 13) supaya hemat waktu!</p>
            </div>
          </div>
        </details>

        <h2>Jebakan Umum Saat Mengerjakan Soal Matematika &amp; Cara Menghindarinya</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Kesalahan Umum</th>
                <th className="p-3.5 border-b font-bold">Penyebab</th>
                <th className="p-3.5 border-b font-bold">Cara Menghindari</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Satuan tidak sama</td>
                <td className="p-3.5">Mencampur cm dan meter langsung di rumus</td>
                <td className="p-3.5">Samakan semua satuan di langkah &ldquo;Diketahui&rdquo;</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Salah tanda negatif</td>
                <td className="p-3.5">Lupa mengubah tanda saat pindah ruas aljabar</td>
                <td className="p-3.5">Cek ulang substitusi hasil ke persamaan awal</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Urutan operasi keliru</td>
                <td className="p-3.5">Menjumlahkan sebelum mengalikan (lupa KABATAKU)</td>
                <td className="p-3.5">Kerjakan kurung, pangkat, kali/bagi, lalu tambah/kurang</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiblingSpokes toolId="math-solver" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />

      <RelatedBlogArticles kategori="matematika" categoryLabel="Matematika & Rumus" />

      <RelatedKamusTerms toolId="math-solver" title="Glosarium & Rumus Matematika Terkait" description="Pahami istilah teorema pythagoras, fungsi komposisi, dan konsep aljabar yang mendasari perhitungan ini:" />
      <FAQAccordion
        title="Panduan & FAQ: Penjelas Soal Matematika"
        description="Pertanyaan seputar cara menggunakan AI untuk memahami langkah pengerjaan soal matematika."
        faqs={[
          {
            question: 'Jenis soal matematika apa saja yang bisa dijelaskan?',
            answer: (
              <>
                <p>Tool ini bisa menjelaskan hampir semua jenis soal matematika SD hingga SMA, termasuk: <strong>soal cerita</strong> (volume, luas, jarak-waktu-kecepatan), <strong>aljabar</strong> (persamaan linear, kuadrat, sistem persamaan), <strong>geometri</strong> (bangun datar dan ruang), <strong>statistika</strong> (rata-rata, median, modus), <strong>trigonometri</strong>, dan <strong>matriks</strong>. Sertakan semua angka dan konteks dalam soal agar penjelasan lebih akurat.</p>
              </>
            )
          },
          {
            question: 'Kenapa AI membutuhkan waktu lebih lama dari tools lain?',
            answer: (
              <>
                <p>Tool ini menggunakan <strong>AI model reasoning khusus</strong> yang dirancang untuk berpikir langkah demi langkah sebelum menjawab — mirip cara guru matematika memeriksa soal sebelum menjelaskan. Proses ini membutuhkan waktu 10–30 detik, tetapi hasilnya jauh lebih akurat dan terstruktur dibanding model AI biasa.</p>
              </>
            )
          },
          {
            question: 'Apakah penjelasan ini bisa digunakan untuk memahami, bukan sekadar menyalin jawaban?',
            answer: (
              <>
                <p>Inilah tujuan utama TugasMu. Setiap penjelasan mencakup: (1) apa yang diketahui, (2) apa yang ditanya, (3) rumus yang digunakan beserta penjelasan konsepnya, (4) langkah perhitungan bertahap, dan (5) tips agar tidak salah di soal serupa. Pahami konsepnya dulu — baru kerjakan sendiri soal latihan berikutnya.</p>
              </>
            )
          },
          {
            question: 'Bisakah soal dengan foto atau gambar dikirim ke tool ini?',
            answer: (
              <>
                <p>Saat ini tool hanya menerima <strong>input teks</strong>. Jika soalmu berupa foto, ketik ulang teks soalnya secara lengkap termasuk semua angka dan keterangan gambar. Fitur input foto (OCR) sedang dalam pengembangan untuk versi berikutnya.</p>
              </>
            )
          },
        ]}
      />
    </div>
  );
}
