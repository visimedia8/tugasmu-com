import { CheckCircle, Zap, ShieldCheck, Users } from 'lucide-react';
import PidatoClient from './PidatoClient';
import FAQAccordion from '@/components/shared/FAQAccordion';
import Link from 'next/link';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';

export const metadata = {
  title: 'Generator Teks Pidato Otomatis — Semua Acara & Jenjang',
  description: 'Buat teks pidato untuk 17 Agustus, Hari Guru, Perpisahan, dan acara sekolah lainnya secara otomatis. Pilih tema, durasi, dan gaya bahasa.',
  alternates: { canonical: '/tools/pidato' },
  openGraph: {
    url: '/tools/pidato',
    type: 'website',
  },
};

export default function PidatoPage() {
  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <ToolSchema toolId="pidato" />
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Generator Teks Pidato
        </h1>
        <p className="text-slate-600 text-lg">
          Buat teks pidato lengkap untuk berbagai acara sekolah — dari 17 Agustus hingga perpisahan — dalam hitungan detik.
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

      <PidatoClient />

      <RelatedTools toolIds={["cerita-pendek","kamus-anak","pantun-puisi"]} />

      {/* Server-Rendered Semantic SEO Thick Content */}
      <section className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed">
        <h2>Struktur Naskah Pidato Persuasif yang Rapi &amp; Siap Tampil di Depan Kelas</h2>
        <p>
          Ditunjuk jadi perwakilan kelas untuk pidato perpisahan sekolah, peringatan Hari Guru, atau tugas praktik Bahasa Indonesia? Kuncinya bukan cuma di suara yang lantang, tapi di <strong>alur naskah yang jelas sejak kalimat pembuka</strong>. Generator Teks Pidato TugasMu menyusun naskah lengkap dengan salam pembuka, sapaan kehormatan, pengantar topik, isi argumen persuasif, hingga penutup yang berkesan.
        </p>
        <p>
          Setelah draf pidatomu jadi, kamu bisa langsung memoles pilihan katanya menggunakan tool{' '}
          <Link href="/tools/grammar-bahasa-indonesia" className="text-sky-600 font-semibold hover:underline">
            Cek Grammar &amp; EYD V
          </Link>{' '}
          atau memperkaya kalimat persuasif sesuai kaidah{' '}
          <Link href="/kamus/kalimat-efektif" className="text-sky-600 font-semibold hover:underline">
            kalimat efektif
          </Link>{' '}
          agar mudah diucapkan tanpa terasa kaku saat tampil di podium.
        </p>

        <h2>4 Bagian Wajib dalam Naskah Pidato Sekolah</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Bagian</th>
                <th className="p-3.5 border-b font-bold">Fungsi Utama</th>
                <th className="p-3.5 border-b font-bold">Porsi Durasi</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">1. Pembukaan</td>
                <td className="p-3.5">Salam, sapaan kepala sekolah/guru, &amp; kalimat pemikat (hook)</td>
                <td className="p-3.5">~15%</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">2. Isi &amp; Argumen</td>
                <td className="p-3.5">Penjelasan topik, fakta pendukung, &amp; contoh nyata di sekolah</td>
                <td className="p-3.5">~60%</td>
              </tr>
              <tr className="border-b">
                <td className="p-3.5 font-semibold text-slate-800">3. Ajakan (Persuasi)</td>
                <td className="p-3.5">Kalimat ajakan konkret yang ingin dilakukan pendengar</td>
                <td className="p-3.5">~15%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-slate-800">4. Penutup</td>
                <td className="p-3.5">Simpulan singkat, permohonan maaf, &amp; salam penutup</td>
                <td className="p-3.5">~10%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiblingSpokes toolId="pidato" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" />

      <RelatedBlogArticles kategori="bahasa-indonesia" categoryLabel="Naskah Pidato & Bahasa Indonesia" />


      <FAQAccordion
        title="Panduan & FAQ: Generator Teks Pidato"
        description="Pertanyaan seputar pembuatan teks pidato otomatis untuk siswa dan guru SD, SMP, SMA."
        faqs={[
          {
            question: 'Bisakah generator ini membuat pidato untuk acara 17 Agustus yang panjang?',
            answer: (
              <>
                <p>Bisa. Gunakan slider durasi untuk mengatur panjang pidato hingga 15 menit (sekitar 2.000 kata). Sistem AI TugasMu akan otomatis menyesuaikan jumlah poin isi dan elaborasi berdasarkan durasi yang kamu pilih. Untuk pidato resmi upacara, pilih gaya bahasa <strong>Formal</strong>.</p>
              </>
            )
          },
          {
            question: 'Apakah hasil pidato ini bisa langsung dibacakan di acara sekolah?',
            answer: (
              <>
                <p>Ya, teks pidato yang dihasilkan sudah memiliki struktur lengkap: pembuka (salam + ucapan terima kasih), isi (minimal 3 poin utama), dan penutup (kesimpulan + doa). Kamu hanya perlu mengganti bagian <strong>[nama pembicara]</strong> dan <strong>[nama sekolah]</strong> sesuai dengan identitasmu.</p>
              </>
            )
          },
          {
            question: 'Bagaimana cara membuat pidato perpisahan yang menyentuh hati?',
            answer: (
              <>
                <p>Pilih acara <strong>Perpisahan Sekolah</strong> dan gaya bahasa <strong>Semi-Formal</strong>. Isi tema dengan detail spesifik, misalnya: &quot;Kenangan tiga tahun bersama, harapan untuk masa depan yang cerah.&quot; Semakin spesifik tema yang kamu tuliskan, semakin personal dan menyentuh hasil pidatonya.</p>
              </>
            )
          },
          {
            question: 'Apakah generator ini bisa digunakan oleh guru untuk membuat naskah MC?',
            answer: (
              <>
                <p>Tentu saja. Guru dapat menggunakan fitur ini untuk membuat naskah pembawa acara (MC) dengan memilih acara yang sesuai dan mengatur tema pada format acara yang diinginkan. Untuk naskah MC, disarankan memilih gaya <strong>Semi-Formal</strong> agar terdengar natural saat dibawakan.</p>
              </>
            )
          },
        ]}
      />
    </div>
  );
}
