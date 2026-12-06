import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import PantunPuisiClient from './PantunPuisiClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import Link from 'next/link';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';

export const metadata = {
  title: 'Generator Pantun & Puisi',
  description: 'Buat pantun dan puisi seru untuk tugas sastramu otomatis dengan AI TugasMu.',
  alternates: { canonical: '/tools/pantun-puisi' },
  openGraph: {
    url: '/tools/pantun-puisi',
    type: 'website',
  },
};

export default function PantunPuisiPage() {
  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <ToolSchema toolId="pantun-puisi" />
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Generator Pantun & Puisi
        </h1>
        <p className="text-slate-600 text-lg">
          Tugas bahasa Indonesia membuat pantun atau puisi? Masukkan temanya, dan AI kami akan membuat karya sastra indah sesuai keinginanmu.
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

      <PantunPuisiClient />

      <RelatedTools toolIds={["cerita-pendek","kamus-anak","pidato"]} />

      {/* Server-Rendered Semantic SEO Thick Content */}
      <section className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed">
        <h2>Cara Membuat Pantun &amp; Puisi Sesuai Kaidah Sastra Indonesia</h2>
        <p>
          Tugas Bahasa Indonesia sering meminta kamu membuat{' '}
          <Link href="/kamus/pantun" className="text-sky-600 font-semibold hover:underline">
            pantun
          </Link>{' '}
          nasihat,{' '}
          <Link href="/kamus/puisi" className="text-sky-600 font-semibold hover:underline">
            puisi
          </Link>{' '}
          tema pahlawan, atau gurindam dengan rima yang pas. Masalahnya, mencari kata sampiran yang cocok rima akhirnya (a-b-a-b) dan tetap nyambung secara irama sering bikin buntu di tengah jalan. Generator Pantun &amp; Puisi TugasMu membantu menyusun bait demi bait dengan pilihan rima, diksi, dan majas yang enak dibaca.
        </p>
        <p>
          Setiap karya yang dihasilkan juga bisa kamu jadikan bahan belajar untuk memahami struktur sastra lama dan modern — mulai dari jumlah suku kata per baris (8–12 suku kata pada pantun) hingga penggunaan majas personifikasi dan metafora pada puisi bebas.
        </p>

        <h2>Perbedaan Struktur Pantun, Syair, Gurindam &amp; Puisi Modern</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Jenis Karya</th>
                <th className="p-3.5 border-b font-bold">Jumlah Baris / Bait</th>
                <th className="p-3.5 border-b font-bold">Pola Rima &amp; Ciri Khas</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Pantun</td>
                <td className="p-3.5">4 baris</td>
                <td className="p-3.5">Rima a-b-a-b; baris 1–2 sampiran, baris 3–4 isi</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Syair</td>
                <td className="p-3.5">4 baris</td>
                <td className="p-3.5">Rima a-a-a-a; semua baris adalah isi cerita/nasihat</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Puisi Modern</td>
                <td className="p-3.5">Bebas</td>
                <td className="p-3.5">Tidak terikat rima baku; fokus pada diksi &amp; majas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiblingSpokes toolId="pantun-puisi" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" />

      <RelatedBlogArticles kategori="seni-budaya" categoryLabel="Sastra & Seni Budaya" />


      <FAQAccordion 
        title="Panduan & FAQ: Generator Pantun & Puisi"
        description="Pelajari cara membuat karya sastra instan yang orisinil untuk tugas Bahasa Indonesia dan kesenianmu."
        faqs={[
          {
            question: "Bagaimana cara membuat pantun pendidikan dengan AI secara instan?",
            answer: (
              <>
                <p>Cukup pilih tipe sastra &quot;Pantun&quot;, lalu tuliskan topik yang kamu inginkan (contoh: &quot;Pantun tentang rajin belajar agar disayang guru&quot;). Sistem kami akan langsung membuatkan 4 baris pantun yang terdiri dari 2 baris sampiran (pembuka) dan 2 baris isi yang nyambung secara makna dan berirama indah.</p>
              </>
            )
          },
          {
            question: "Bisakah membuat puisi tentang guru, sekolah, atau perpisahan dengan gaya bahasa tertentu?",
            answer: (
              <>
                <p>Bisa banget! Pilih opsi &quot;Puisi&quot; dan tuliskan instruksi spesifikmu (contoh: &quot;Puisi perpisahan sekolah SMP 4 bait, gaya bahasa sedih dan menyentuh hati&quot;). Kamu juga bisa meminta AI menyisipkan majas-majas tertentu seperti personifikasi atau metafora agar nilaimu semakin bagus di mata guru Bahasa Indonesia.</p>
              </>
            )
          },
          {
            question: "Apakah AI ini bisa menghasilkan rima pantun a-b-a-b yang sempurna?",
            answer: (
              <>
                <p>Tentu saja. Berbeda dengan AI generik dari luar negeri, model AI TugasMu telah dilatih khusus menggunakan literatur sastra Indonesia. Sehingga struktur rima <strong>a-b-a-b</strong> khas pantun Melayu dan Indonesia dapat dipenuhi dengan akhiran suku kata yang pas dan tidak terkesan dipaksakan.</p>
              </>
            )
          },
          {
            question: "Apakah hasil puisi atau pantun dari TugasMu murni karya original AI?",
            answer: (
              <>
                <p>Ya. Setiap bait pantun dan puisi yang dihasilkan (di-generate) secara langsung pada saat itu juga (real-time) sehingga peluang kesamaan dengan karya temanmu sangat kecil. Namun, kami selalu menyarankanmu untuk memodifikasi kembali 1 atau 2 baris sesuai dengan gaya bahasamu sendiri agar terasa lebih personal.</p>
              </>
            )
          }
        ]}
      />
    </div>
  );
}
