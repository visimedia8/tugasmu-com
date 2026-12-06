import Link from 'next/link';
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import GrammarEYDClient from './GrammarEYDClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedTools from '@/components/tools/RelatedTools';
import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

export const metadata = {
  title: 'Cek Grammar & EYD Bahasa Indonesia Online — Koreksi Otomatis',
  description: 'Periksa ejaan, tanda baca, kata baku, dan EYD tulisanmu secara otomatis. Setiap koreksi disertai penjelasan aturan agar kamu benar-benar paham.',
  alternates: { canonical: '/tools/grammar-bahasa-indonesia' },
  openGraph: {
    url: '/tools/grammar-bahasa-indonesia',
    type: 'website',
  },
};

export default function GrammarEYDPage() {
  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <ToolSchema toolId="grammar-bahasa-indonesia" />
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Cek Grammar & EYD Bahasa Indonesia Online
        </h1>
        <p className="text-slate-600 text-lg">
          Periksa ejaan, tanda baca, dan kata baku dalam tulisanmu. Setiap koreksi disertai penjelasan aturan PUEBI agar kamu paham — bukan sekadar diperbaiki.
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

      <GrammarEYDClient />

      <RelatedTools toolIds={["kti-builder","makalah-builder","parafrase"]} />

      {/* Server-Rendered Semantic SEO Thick Content */}
      <section className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed">
        <h2>Koreksi Ejaan Bahasa Indonesia Sesuai Kaidah PUEBI &amp; EYD V</h2>
        <p>
          Sering kena coretan merah guru gara-gara salah menulis <em>di rumah</em> vs <em>dirumah</em>, lupa tanda koma sebelum kata hubung, atau masih pakai kata tidak baku di dalam makalah? Cek Grammar &amp; EYD TugasMu bekerja layaknya kakak kelas yang teliti: AI kami memeriksa tulisanmu kalimat demi kalimat, menandai bagian yang keliru, lalu menjelaskan alasannya supaya kamu nggak mengulangi kesalahan yang sama.
        </p>
        <p>
          Pemeriksaan ini mengacu pada pedoman resmi{' '}
          <Link href="/kamus/kalimat-efektif" className="text-sky-600 font-semibold hover:underline">
            kalimat efektif
          </Link>,{' '}
          <Link href="/kamus/kata-baku" className="text-sky-600 font-semibold hover:underline">
            kata baku KBBI
          </Link>, serta aturan Ejaan Yang Disempurnakan Edisi V (EYD V) dan PUEBI. Cocok untuk memeriksa naskah pidato, laporan PKL, esai bahasa Indonesia, hingga bab pendahuluan karya tulis ilmiah.
        </p>

        <details className="not-prose group my-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between cursor-pointer list-none font-heading font-bold text-slate-900 text-sm sm:text-base">
            <span>Lihat Contoh Koreksi EYD V (Before → After)</span>
            <span className="material-symbols-outlined text-slate-500 group-open:-rotate-180 transition-transform">keyboard_arrow_down</span>
          </summary>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-rose-600 mb-1.5">Sebelum Dikoreksi</span>
              <p className="text-slate-600 leading-relaxed">
                &ldquo;Kegiatan praktek kerja lapangan ini di lakukan disekolah dan di kantor, namun demikian hasilnya belum maksimal.&rdquo;
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-1.5">Sesudah Koreksi EYD V</span>
              <p className="text-slate-700 leading-relaxed">
                &ldquo;Kegiatan <strong>praktik</strong> kerja lapangan ini <strong>dilakukan</strong> <strong>di sekolah</strong> dan di kantor. <strong>Namun</strong>, hasilnya belum maksimal.&rdquo;
              </p>
            </div>
          </div>
        </details>

        <h2>5 Kesalahan PUEBI &amp; EYD V yang Paling Sering Muncul di Tugas Siswa</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Jenis Kesalahan</th>
                <th className="p-3.5 border-b font-bold">Salah</th>
                <th className="p-3.5 border-b font-bold">Benar (EYD V)</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Kata depan &ldquo;di&rdquo; vs imbuhan</td>
                <td className="p-3.5">disana, di lakukan</td>
                <td className="p-3.5">di sana, dilakukan</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Kata baku serapan</td>
                <td className="p-3.5">praktek, analisa, resiko</td>
                <td className="p-3.5">praktik, analisis, risiko</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Konjungsi antarkalimat</td>
                <td className="p-3.5">Oleh karena itu maka...</td>
                <td className="p-3.5">Oleh karena itu, ...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiblingSpokes toolId="grammar-bahasa-indonesia" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />

      <RelatedBlogArticles kategori="bahasa-indonesia" categoryLabel="Bahasa Indonesia & EYD" />
      <RelatedKamusTerms toolId="grammar-bahasa-indonesia" title="Glosarium Tata Bahasa PUEBI & EYD" description="Pahami pola SPOK, kalimat efektif, kata baku, serta ragam majas bahasa Indonesia:" />

      <FAQAccordion
        title="Panduan & FAQ: Cek Grammar & EYD"
        description="Pertanyaan seputar pemeriksaan ejaan dan tanda baca Bahasa Indonesia."
        faqs={[
          {
            question: 'Apa perbedaan EYD dan PUEBI dalam pengecekan ini?',
            answer: (
              <>
                <p>EYD (Ejaan yang Disempurnakan) adalah versi lama yang sudah digantikan oleh <strong>PUEBI (Pedoman Umum Ejaan Bahasa Indonesia)</strong> sejak 2015. Tool TugasMu menggunakan standar PUEBI terbaru. Perbedaan utama ada pada penggunaan huruf kapital, tanda hubung, dan penulisan kata serapan dari bahasa asing.</p>
              </>
            )
          },
          {
            question: 'Apakah tool ini bisa memeriksa karya ilmiah atau makalah panjang?',
            answer: (
              <>
                <p>Tool ini mendukung teks hingga <strong>3.000 karakter per pemeriksaan</strong>. Untuk makalah panjang, pecah tulisanmu per paragraf atau per halaman, lalu periksa satu per satu. Metode ini justru lebih efektif karena kamu bisa fokus memperbaiki bagian demi bagian secara menyeluruh.</p>
              </>
            )
          },
          {
            question: 'Jenis kesalahan apa saja yang bisa terdeteksi?',
            answer: (
              <>
                <p>Tool ini mendeteksi: (1) <strong>Kesalahan ejaan</strong> — huruf kapital, penulisan kata serapan; (2) <strong>Kata tidak baku</strong> — seperti &quot;nggak&quot; vs &quot;tidak&quot;, &quot;udah&quot; vs &quot;sudah&quot;; (3) <strong>Kata depan</strong> — penulisan &quot;di&quot; sebagai kata depan vs awalan; (4) <strong>Tanda baca</strong> — koma, titik, tanda tanya; (5) <strong>Imbuhan</strong> — penulisan me-, di-, ber- yang benar.</p>
              </>
            )
          },
          {
            question: 'Apakah hasilnya sudah menyertakan teks yang sudah dikoreksi?',
            answer: (
              <>
                <p>Ya. Output tool ini terdiri dari dua bagian: pertama, <strong>daftar koreksi</strong> dengan format [SALAH] → [BENAR] beserta alasannya; dan kedua, <strong>teks lengkap yang sudah diperbaiki</strong> yang bisa langsung kamu salin dan gunakan.</p>
              </>
            )
          },
        ]}
      />
    </div>
  );
}
