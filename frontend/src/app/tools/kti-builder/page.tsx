/* eslint-disable react/no-unescaped-entities */
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import FAQAccordion from '@/components/shared/FAQAccordion';
import KTIBuilderClient from './KTIBuilderClient';
import { Microscope, CheckCircle , Zap , ShieldCheck , Users } from 'lucide-react';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';

export const metadata = {
  title: 'Generator Karya Tulis Ilmiah (KTI) - Bab 1 sampai Bab 3',
  description: 'Buat struktur kerangka Karya Tulis Ilmiah (KTI) otomatis untuk siswa SMA/K. Mulai dari latar belakang hingga metodologi penelitian.',
  alternates: { canonical: '/tools/kti-builder' },
  openGraph: {
    url: '/tools/kti-builder',
    type: 'website',
  },
};

export default function KTIBuilderPage() {
  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <ToolSchema toolId="kti-builder" />
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Pembuat Karya Tulis Ilmiah (KTI)
        </h1>
        <p className="text-slate-600 text-lg">
          Tugas akhir kelas 11/12 yang paling bikin pusing. Masukkan judul KTI-mu, pilih metode, dan AI akan membuatkan kerangka lengkap Latar Belakang (BAB I), Teori (BAB II), dan Metodologi (BAB III) sebagai panduan menulismu.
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

      <KTIBuilderClient />

<RelatedTools toolIds={["makalah-builder","parafrase","grammar-eyd"]} />

      <SiblingSpokes toolId="kti-builder" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />
      <RelatedBlogArticles kategori="bahasa-indonesia" categoryLabel="Karya Tulis Ilmiah & Bahasa Indonesia" />


      <div className="mt-16 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="prose prose-slate max-w-none prose-headings:font-heading prose-a:text-sky-600">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Microscope className="w-6 h-6 text-sky-500" />
            Tips Mengerjakan KTI Agar Acc Guru Pembimbing
          </h2>
          <p>
            Karya Tulis Ilmiah (KTI) berbeda jauh dengan makalah biasa. KTI menuntutmu untuk melakukan penelitian mini, mengumpulkan data, dan menganalisisnya secara objektif, bukan sekadar meringkas teori dari buku cetak.
          </p>
          
          <h3>Benang Merah Penelitian (The Golden Thread)</h3>
          <p>
            Kesalahan paling umum siswa saat sidang KTI adalah tidak adanya "Benang Merah". Benang merah berarti:
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Apa yang kamu tanyakan di <strong>Rumusan Masalah (Bab I)</strong>...</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Harus ada pisau analisis teorinya di <strong>Tinjauan Pustaka (Bab II)</strong>...</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Harus dijawab secara urut di <strong>Pembahasan (Bab IV)</strong>...</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Dan dirangkum persis urutannya di <strong>Kesimpulan (Bab V)</strong>.</span>
            </li>
          </ul>

          <p>
            Jika rumusan masalahmu ada 2, maka kesimpulanmu juga harus ada 2. Tidak boleh kurang, tidak boleh lebih. Tool ini didesain oleh Dosen Pembimbing untuk mengamankan <em>Golden Thread</em> tersebut sejak awal kamu mengajukan judul.
          </p>
        </div>
      </div>

      <RelatedKamusTerms
        toolId="kti-builder"
        title="Glosarium Karya Tulis Ilmiah (KTI)"
        description="Pahami struktur karya ilmiah, sitasi daftar pustaka, metodologi, dan telaah anomi sosial:"
      />

      <FAQAccordion
        title="Panduan & FAQ: KTI & Karya Ilmiah Builder"
        description="Pertanyaan yang sering diajukan seputar penyusunan kerangka Karya Tulis Ilmiah (KTI) dan KIR sekolah."
        faqs={[
          {
            question: "Apa bedanya KTI (Karya Tulis Ilmiah) dengan makalah biasa?",
            answer: (
              <p>Makalah umumnya berupa kajian pustaka atau ringkasan teori, sedangkan KTI menuntut adanya rumusan masalah penelitian, metode pengumpulan data (observasi/angket/eksperimen), serta analisis pembahasan yang menjawab hipotesis secara objektif.</p>
            ),
          },
          {
            question: "Bagaimana cara menjaga benang merah antar-bab di KTI?",
            answer: (
              <p>Pastikan setiap poin pada <strong>Rumusan Masalah (Bab I)</strong> memiliki landasan teori di <strong>Bab II</strong>, dibahas datanya di <strong>Bab IV</strong>, dan dijawab tuntas di <strong>Kesimpulan (Bab V)</strong> dengan jumlah poin yang sama.</p>
            ),
          },
          {
            question: "Apakah kerangka KTI dari TugasMu cocok untuk lomba KIR SMA?",
            answer: (
              <p>Ya! Struktur yang dihasilkan mengikuti format standar Karya Ilmiah Remaja (KIR) tingkat SMP/SMA dan bisa langsung kamu kembangkan dengan data lapangan hasil observasimu sendiri.</p>
            ),
          },
        ]}
      />
    </div>
  );
}
