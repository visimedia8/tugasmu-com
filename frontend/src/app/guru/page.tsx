import GuruWaitlistForm from './GuruWaitlistForm';
import Link from 'next/link';
import QueryRouterButton from '@/components/shared/QueryRouterButton';

export const metadata = {
  title: 'Workspace Guru & Pendidik AI Gratis (Freemium)',
  description:
    'Buat soal ulangan harian, PTS, kisi-kisi Taksonomi Bloom, dan rangkuman materi ajar dengan soal generator AI TugasMu. Kuota freemium setara siswa, siap export Word (.doc).',
  alternates: { canonical: '/guru' },
  openGraph: {
    url: '/guru',
    type: 'website',
  },
};

export default function GuruHubPage() {
  const guruTools = [
    {
      title: 'Studio Buat Soal & Kuis Live (Rekap Nilai)',
      desc: 'Edit soal per nomor, simpan ke akun, bagikan link kuis WhatsApp tanpa login murid, cetak LKS rapi, dan lihat analisis soal tersulit.',
      href: '/latihan-soal/buat',
      badge: 'Baru · Favorit Guru',
    },
    {
      title: 'Soal Generator & Kisi-Kisi (Mode Guru)',
      desc: 'Susun 5–20 soal Pilihan Ganda (A–E) atau Essay dari topik maupun teks modul ajar, lengkap dengan kisi-kisi Bloom C1–C6 dan export Word (.doc).',
      href: '/tools/generator-soal?mode=guru',
      badge: 'Paling Populer',
    },
    {
      title: 'Rangkuman Materi & Bab Ajar',
      desc: 'Ubah bahan bacaan panjang atau draf materi menjadi poin ringkas siap presentasi dan bahan review sebelum kelas dimulai.',
      href: '/tools/rangkuman',
      badge: 'Hemat Waktu',
    },
    {
      title: 'Generator Materi PAI (Fikih/SKI)',
      desc: 'Susun bahan ajar Pendidikan Agama Islam beserta dalil rujukan dan studi kasus kontekstual untuk tingkat SD hingga Madrasah/SMA.',
      href: '/tools/materi-pai',
      badge: 'PAI & Madrasah',
    },
    {
      title: 'Penjelas Materi Kejuruan SMK',
      desc: 'Sederhanakan konsep teknis jurusan RPL, TKJ, Akuntansi, atau Otomotif menjadi penjelasan praktis yang mudah dipahami siswa.',
      href: '/tools/penjelas-kejuruan',
      badge: 'Khusus SMK',
    },
  ];

  return (
    <div className="container py-12 md:py-20 max-w-5xl">
      <div className="text-center mb-14">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full inline-block mb-4">
          AI untuk Belajar &amp; Mengajar · Freemium Gratis
        </span>
        <h1 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-5 leading-tight">
          Asisten AI Guru untuk Menyusun Soal &amp; Bahan Ajar Lebih Cepat
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          Gunakan akun dan kuota freemium yang sama dengan siswa—tanpa biaya khusus di awal. Susun draf naskah ulangan harian, kisi-kisi HOTS, hingga kunci jawaban terpisah siap unduh ke Microsoft Word.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <QueryRouterButton
            href="/tools/generator-soal?mode=guru"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-navy hover:bg-slate-800 text-white font-semibold text-base shadow-md transition-all"
          >
            Buka Soal Generator (Mode Guru) →
          </QueryRouterButton>
          <Link
            href="/tools/generator-soal/soal-generator-ulangan-harian-guru"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-base transition-all"
          >
            Lihat Panduan Ulangan Harian
          </Link>
        </div>
      </div>

      {/* Active Teaching Tools Grid */}
      <div className="mb-16">
        <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 text-center">
          Tools Siap Pakai untuk Pendidik &amp; Tutor
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guruTools.map((item) => {
            const cardInner = (
              <>
                <div>
                  <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 mb-3">
                    {item.badge}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-brand-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                </div>
                <span className="text-sm font-semibold text-brand-navy group-hover:translate-x-1 transition-transform inline-block">
                  Gunakan Sekarang →
                </span>
              </>
            );
            const cardClass =
              'group text-left bg-white border border-slate-200 hover:border-brand-navy/40 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between';

            return item.href.includes('?') ? (
              <QueryRouterButton key={item.href} href={item.href} className={cardClass}>
                {cardInner}
              </QueryRouterButton>
            ) : (
              <Link key={item.href} href={item.href} className={cardClass}>
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Value Props */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white border rounded-2xl p-6 text-center shadow-xs">
          <div className="text-3xl mb-3">📋</div>
          <h3 className="font-heading font-bold text-lg mb-2">Kisi-Kisi &amp; Naskah Terpisah</h3>
          <p className="text-sm text-slate-600">
            Salin naskah soal bersih tanpa kunci jawaban tercampur, atau unduh file Word (.doc) lengkap dengan tabel kisi-kisi.
          </p>
        </div>
        <div className="bg-white border rounded-2xl p-6 text-center shadow-xs">
          <div className="text-3xl mb-3">⚖️</div>
          <h3 className="font-heading font-bold text-lg mb-2">Freemium Setara Siswa</h3>
          <p className="text-sm text-slate-600">
            Tidak ada paywall khusus guru. Coba gratis langsung, atau daftar akun gratis untuk kuota harian lebih besar.
          </p>
        </div>
        <div className="bg-white border rounded-2xl p-6 text-center shadow-xs">
          <div className="text-3xl mb-3">🎯</div>
          <h3 className="font-heading font-bold text-lg mb-2">Dukung Kuis Siswa</h3>
          <p className="text-sm text-slate-600">
            Rekomendasikan Mode Siswa ke peserta didik untuk latihan remedial mandiri dengan pembahasan langkah demi langkah.
          </p>
        </div>
      </div>

      {/* Waitlist Program Guru Kontributor */}
      <div className="bg-sky-50 border border-sky-100 rounded-2xl p-8 text-center max-w-2xl mx-auto">
        <span className="bg-sky-100 text-sky-800 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-3">
          Komunitas Kontributor
        </span>
        <h2 className="text-2xl font-heading font-bold text-slate-900 mb-3">
          Gabung Program Guru Kontributor
        </h2>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
          Ingin ikut memvalidasi bank soal dan modul ajar TugasMu agar semakin akurat untuk sekolah di seluruh Indonesia? Tinggalkan email Anda untuk undangan gelombang berikutnya.
        </p>
        <GuruWaitlistForm />
      </div>
    </div>
  );
}
