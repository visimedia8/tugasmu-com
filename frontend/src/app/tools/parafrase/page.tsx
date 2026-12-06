import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import Link from 'next/link';
import ParafraseClient from './ParafraseClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedTools from '@/components/tools/RelatedTools';
import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

export const metadata = {
  title: 'Tool Parafrase Teks AI Gratis',
  description: 'Tulis ulang kalimat tugasmu dengan susunan kalimat efektif, variasi kosakata baku, dan standar EYD V menggunakan AI TugasMu.',
  alternates: { canonical: '/tools/parafrase' },
  openGraph: {
    url: '/tools/parafrase',
    type: 'website',
  },
};

export default function ParafrasePage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Cara Memparafrase Teks dengan AI TugasMu",
    "description": "Langkah mudah menggunakan alat parafrase gratis dari TugasMu",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Pilih Konteks",
        "text": "Pilih jenjang, kelas, kurikulum, dan mata pelajaran."
      },
      {
        "@type": "HowToStep",
        "name": "Masukkan Teks",
        "text": "Tempel teks yang ingin diparafrase ke dalam kotak."
      },
      {
        "@type": "HowToStep",
        "name": "Generate & Salin",
        "text": "Klik tombol 'Parafrase Sekarang' dan salin hasilnya."
      }
    ]
  };

  return (
    <div className="w-full bg-surface min-h-screen">
      <ToolSchema toolId="parafrase" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      
      <section className="max-w-[1200px] mx-auto w-full px-margin md:px-margin-desktop py-space-lg">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm mb-space-md">
          <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
            <span className="material-symbols-outlined text-[16px]">home</span>
            <span>Beranda</span>
          </Link>
          <span className="text-outline-variant font-medium">/</span>
          <Link className="hover:text-primary transition-colors" href="/tools">Tools AI</Link>
          <span className="text-outline-variant font-medium">/</span>
          <span className="text-on-surface font-semibold">Parafrase Teks &amp; Makalah</span>
        </nav>

        {/* Tool Header & Badges */}
        <div className="bg-surface-container-lowest rounded-2xl p-space-lg md:p-space-xl shadow-sm mb-space-lg relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-primary-container/10 blur-2xl pointer-events-none"></div>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg relative z-10">
            <div className="space-y-space-xs max-w-3xl">
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>thumb_up</span>
                  Rekomendasi
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                  Standar EYD V
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Parafrase Teks &amp; Makalah
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Ubah susunan kalimat tugas agar terdengar natural, santun, dan sesuai kaidah penulisan akademik tanpa mengubah inti materi.
              </p>
            </div>
            {/* Tool Quick Actions */}
            <div className="flex items-center flex-wrap gap-space-xs shrink-0 self-start lg:self-center">
              <a href="#panduan-parafrase" className="inline-flex items-center gap-1.5 px-space-md py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-all shadow-sm">
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                <span>Panduan Tool</span>
              </a>
            </div>
          </div>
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

      <ParafraseClient />

      <RelatedTools toolIds={["kti-builder","makalah-builder","grammar-eyd"]} />

      {/* Server-Rendered Semantic SEO Thick Content */}
      <section className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed">
        <h2>Cara Kerja Tool Parafrase AI untuk Tugas Sekolah &amp; Makalah</h2>
        <p>
          Pernah nggak kamu sudah nemu referensi bagus dari buku paket atau artikel, tapi bingung gimana cara menulis ulangnya supaya nggak dianggap nyontek atau kena deteksi plagiarisme? Tool parafrase TugasMu membantu kamu merangkai ulang kalimat dengan susunan bahasa Indonesia yang natural, runtut, dan tetap mempertahankan ide pokok aslinya sesuai kaidah{' '}
          <Link href="/kamus/integritas-akademik" className="text-sky-600 font-semibold hover:underline">
            integritas akademik
          </Link>.
        </p>
        <p>
          Berbeda dengan alat penukar sinonim otomatis yang sering bikin kalimat jadi kaku atau aneh dibaca guru, AI kami memahami konteks pelajaran SD, SMP, SMA/SMK, hingga tugas kuliah awal. Kamu bisa memilih nada bahasa (Santai, Formal, atau Akademik) agar hasilnya pas untuk makalah,{' '}
          <Link href="/tools/kti-builder" className="text-sky-600 font-semibold hover:underline">
            karya tulis ilmiah
          </Link>, maupun teks presentasi.
        </p>

        <details className="not-prose group my-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between cursor-pointer list-none font-heading font-bold text-slate-900 text-sm sm:text-base">
            <span>Lihat Contoh Parafrase (Before → After)</span>
            <span className="material-symbols-outlined text-slate-500 group-open:-rotate-180 transition-transform">keyboard_arrow_down</span>
          </summary>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-rose-600 mb-1.5">Teks Asli (Sumber)</span>
              <p className="text-slate-600 leading-relaxed">
                &ldquo;Pemanasan global terjadi karena meningkatnya konsentrasi gas rumah kaca di atmosfer bumi akibat aktivitas manusia seperti pembakaran bahan bakar fosil.&rdquo;
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-1.5">Hasil Parafrase (Mode Akademik)</span>
              <p className="text-slate-700 leading-relaxed">
                &ldquo;Kenaikan suhu rata-rata bumi dipicu oleh penumpukan gas rumah kaca di lapisan atmosfer, yang sebagian besar berasal dari penggunaan energi fosil oleh manusia.&rdquo;
              </p>
            </div>
          </div>
        </details>

        <h2>Perbandingan Mode Parafrase &amp; Kapan Memakainya</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Mode Bahasa</th>
                <th className="p-3.5 border-b font-bold">Karakter Kalimat</th>
                <th className="p-3.5 border-b font-bold">Cocok Untuk Tugas</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Akademik (EYD V)</td>
                <td className="p-3.5">Struktur baku, objektif, dan padat makna</td>
                <td className="p-3.5">Makalah, KTI, laporan praktikum, skripsi awal</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">Formal Sekolah</td>
                <td className="p-3.5">Sopan, jelas, dan mudah dipahami guru</td>
                <td className="p-3.5">Tugas esai PPKn, Sejarah, laporan PKL SMK</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">Santai / Presentasi</td>
                <td className="p-3.5">Komunikatif dan mengalir saat diucapkan</td>
                <td className="p-3.5">Naskah presentasi kelompok &amp; rangkuman belajar</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          <strong>Tips anti-jebakan:</strong> Setelah memparafrase paragraf, pastikan kamu tetap membaca ulang hasilnya agar istilah kunci (seperti nama tokoh, rumus, atau tahun peristiwa) tidak ikut berubah, lalu cantumkan{' '}
          <Link href="/kamus/daftar-pustaka" className="text-sky-600 font-semibold hover:underline">
            daftar pustaka
          </Link>{' '}
          dari sumber rujukan aslinya.
        </p>
      </section>

      <SiblingSpokes toolId="parafrase" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />

      <RelatedBlogArticles kategori="bahasa-indonesia" categoryLabel="Bahasa Indonesia & Penulisan" />
      <RelatedKamusTerms toolId="parafrase" title="Glosarium Penulisan Akademik & Tata Bahasa" description="Pahami kaidah paragraf deduktif-induktif, integritas akademik, dan teknik penulisan kalimat efektif:" />

      <div id="panduan-parafrase">
        <FAQAccordion 
          title="Panduan & FAQ: Tool Parafrase TugasMu"
          description="Pertanyaan yang sering diajukan seputar penulisan ulang teks akademik untuk jenjang SD, SMP, SMA, dan sederajat."
          faqs={[
            {
              question: "Apa itu tool parafrase online gratis dari TugasMu?",
              answer: (
                <>
                  <p>Tool parafrase TugasMu adalah kecerdasan buatan (AI) yang dirancang khusus untuk pelajar Indonesia dalam menyusun ulang struktur kalimat dari sebuah teks atau makalah tanpa mengubah makna aslinya. Alat ini sangat cocok bagi siswa SD, SMP, dan SMA dalam mengerjakan tugas Kurikulum Merdeka agar terhindar dari plagiasi.</p>
                </>
              )
            },
            {
              question: "Bagaimana cara memparafrase teks tugas secara etis dan benar?",
              answer: (
                <>
                  <p>Untuk memparafrase secara etis, pahami ide pokok dari sumber rujukan (buku cetak, jurnal, atau modul ajar), lalu ungkapkan kembali dengan susunan kalimat sendiri. AI TugasMu membantu menyarankan variasi sinonim dan rekonstruksi struktur kalimat aktif-pasif. Tetap pastikan untuk mencantumkan sitasi atau daftar pustaka sumber asli sebagai bentuk integritas akademik.</p>
                </>
              )
            },
            {
              question: "Apakah hasil parafrase TugasMu aman untuk membuat makalah Kurikulum Merdeka?",
              answer: (
                <>
                  <p>Sangat aman! Berbeda dengan tool terjemahan atau parafrase robotik pada umumnya, TugasMu sudah dilatih untuk memahami pedoman Ejaan Yang Disempurnakan (EYD) dan konteks pendidikan Indonesia. Khusus untuk <strong>Kurikulum Merdeka</strong>, hasil teks yang dikeluarkan didesain untuk mendorong bernalar kritis dan bahasa yang santun, sehingga sangat layak diserahkan kepada guru.</p>
                </>
              )
            },
            {
              question: "Berapa batasan kata atau kalimat yang bisa diparafrase sekaligus?",
              answer: (
                <>
                  <p>Saat ini kamu dapat memparafrase paragraf, rangkuman, maupun bagian-bagian penting dari makalah dalam satu kali proses (umumnya hingga 500-1000 kata tergantung ketersediaan limit AI). Jika kamu memiliki dokumen yang sangat panjang, kami menyarankan untuk membaginya menjadi beberapa paragraf agar hasil tulisan ulang lebih akurat dan terstruktur rapi.</p>
                </>
              )
            },
            {
              question: "Apa bedanya mode santai, formal, dan akademik pada parafrase otomatis ini?",
              answer: (
                <>
                  <p>TugasMu memahami bahwa setiap tugas memiliki gaya bahasanya sendiri. Mode <strong>Formal/Akademik</strong> sangat direkomendasikan untuk pembuatan Karya Ilmiah Remaja (KIR), Laporan Praktikum, dan Makalah. Sedangkan mode <strong>Santai</strong> lebih cocok digunakan untuk menyusun skrip presentasi lisan, esai opini, atau artikel blog sekolah agar lebih mudah dipahami oleh teman sebaya.</p>
                </>
              )
            }
          ]}
        />
        </div>
      </section>
    </div>
  );
}
