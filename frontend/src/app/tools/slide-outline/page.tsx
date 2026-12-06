/* eslint-disable react/no-unescaped-entities */
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';
import FAQAccordion from '@/components/shared/FAQAccordion';
import SlideOutlineClient from './SlideOutlineClient';
import { Presentation, CheckCircle , Zap , ShieldCheck , Users } from 'lucide-react';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';

export const metadata = {
  title: 'Pembuat Presentasi & Slide Outline Otomatis',
  description: 'Ubah topik tugasmu menjadi susunan slide presentasi Canva/PowerPoint lengkap dengan catatan pembicara (speaker notes).',
  alternates: { canonical: '/tools/slide-outline' },
  openGraph: {
    url: '/tools/slide-outline',
    type: 'website',
  },
};

export default function SlideOutlinePage() {
  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <ToolSchema toolId="slide-outline" />
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Pembuat Outline Presentasi (Slide PPT/Canva)
        </h1>
        <p className="text-slate-600 text-lg">
          Ada tugas presentasi besok pagi tapi belum nyentuh PowerPoint atau Canva? Masukkan topik tugasmu, tentukan jumlah slide, dan AI kami akan menyusunkan apa saja isi tiap slide-nya beserta contekan naskah bicara (<em>speaker notes</em>).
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

      <SlideOutlineClient />

<RelatedTools toolIds={["generator-soal","rangkuman","math-solver"]} />

      <SiblingSpokes toolId="slide-outline" title="Panduan Materi & Contoh Tugas Populer" description="Pahami konsep, rumus, dan template tugas terkait melalui panduan praktis berikut:" showKamus={false} />
      <RelatedBlogArticles kategori="kurikulum-merdeka" categoryLabel="Presentasi Kurikulum Merdeka" />


      <div className="mt-16 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="prose prose-slate max-w-none prose-headings:font-heading prose-a:text-sky-600">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Presentation className="w-6 h-6 text-sky-500" />
            Rahasia Bikin Guru Terpukau Saat Kamu Presentasi
          </h2>
          <p>
            Masalah terbesar siswa (dan mahasiswa) saat membuat presentasi adalah memasukkan semua teks panjang dari makalah/buku cetak ke dalam slide. Ini bukan presentasi namanya, ini <strong>Slide-ument (Slide + Document)</strong>. Penonton akan sibuk membaca dan mengabaikan kamu yang sedang bicara.
          </p>
          
          <h3>Aturan Emas: Less is More</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Maksimal 6 Poin Per Slide:</strong> Jangan buat penonton membaca paragraf. Tulis poin utamanya saja. Penjelasan detailnya? Ucapkan lewat mulutmu. Itulah fungsinya fitur <em>Speaker Notes</em> yang dibuat oleh AI kami.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Visual yang Kuat:</strong> Satu gambar yang relevan jauh lebih baik daripada satu layar penuh tulisan Arial ukuran 12. Di output AI, kami memberikan saran visual apa yang sebaiknya kamu cari di Canva untuk setiap slide.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Punya Struktur Hook:</strong> Jangan buka dengan "Assalamualaikum kami dari kelompok 3 akan membahas sejarah kemerdekaan." Buka dengan kalimat <em>Hook</em> (pancingan) seperti "Tahukah kalian bahwa Indonesia hampir tidak merdeka pada tanggal 17 Agustus jika bukan karena satu kejadian ini?"</span>
            </li>
          </ul>

          <p>
            Dengan tool ini, kamu tidak perlu lagi bengong di depan layar putih Canva. Tinggal <em>copy-paste</em> instruksi yang diberikan, pilih template favoritmu, dan mulailah latihan berbicara dengan pede.
          </p>
        </div>
      </div>

      <RelatedKamusTerms
        toolId="slide-outline"
        title="Glosarium Presentasi & Projek Edukasi"
        description="Pahami istilah modul ajar, profil pelajar pancasila (P5), serta teknik retorika materi:"
      />

      <FAQAccordion
        title="Panduan & FAQ: Generator Outline Slide Presentasi"
        description="Pertanyaan seputar pembuatan kerangka PowerPoint / Canva dan speaker notes untuk presentasi sekolah."
        faqs={[
          {
            question: "Apa yang dihasilkan oleh tool Slide Outline TugasMu?",
            answer: (
              <p>AI menghasilkan kerangka slide terstruktur (Judul Slide, Maksimal 4–6 Poin Ringkas per slide, Saran Visual/Gambar untuk Canva, serta <em>Speaker Notes</em> atau naskah bicara untukmu saat presentasi).</p>
            ),
          },
          {
            question: "Kenapa isi slide sebaiknya ringkas dan tidak menyalin seluruh makalah?",
            answer: (
              <p>Slide yang penuh teks membuat teman sekelas dan guru sibuk membaca dan tidak fokus mendengarkan penjelasanmu. Poin singkat di layar + penjelasan lisan lewat <em>Speaker Notes</em> jauh lebih efektif dan dapat nilai lebih tinggi.</p>
            ),
          },
          {
            question: "Apakah outline ini bisa langsung dipakai di Canva atau PowerPoint?",
            answer: (
              <p>Ya! Kamu tinggal menyalin judul dan poin tiap slide ke template Canva, Google Slides, atau PowerPoint pilihanmu, lalu gunakan saran visualnya untuk memilih ikon atau ilustrasi yang pas.</p>
            ),
          },
        ]}
      />
    </div>
  );
}
