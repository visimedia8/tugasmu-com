import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { BANK_SOAL_JENJANG, getJenjangInfo, getPacksByJenjang } from '@/data/bank-soal';
import type { JenjangSlug } from '@/data/bank-soal/types';

interface PageProps {
  params: { jenjang: string };
}

export function generateStaticParams() {
  return BANK_SOAL_JENJANG.map((j) => ({ jenjang: j.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const info = getJenjangInfo(params.jenjang);
  if (!info) return {};

  const cleanTitle = info.seoTitle.replace(/\s*\|\s*TugasMu$/i, '');
  const ogUrl = `/api/og?title=${encodeURIComponent(`Bank Soal ${info.label} (${info.kelasRange})`)}&category=Latihan%20Soal`;

  return {
    title: cleanTitle,
    description: info.seoDescription,
    alternates: { canonical: `/latihan-soal/${info.slug}` },
    openGraph: {
      title: cleanTitle,
      description: info.seoDescription,
      url: `/latihan-soal/${info.slug}`,
      type: 'website',
      images: [{ url: ogUrl, width: 1200, height: 630, alt: cleanTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: cleanTitle,
      description: info.seoDescription,
      images: [ogUrl],
    },
  };
}

export default function JenjangBankSoalPage({ params }: PageProps) {
  const info = getJenjangInfo(params.jenjang);
  if (!info) {
    notFound();
  }

  const packs = getPacksByJenjang(info.slug as JenjangSlug);
  const siblings = BANK_SOAL_JENJANG.filter((j) => j.slug !== info.slug);

  return (
    <div className="container py-8 md:py-12 max-w-5xl mx-auto px-4">
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs mb-10">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
          Bank Soal {info.label} · {info.kelasRange}
        </span>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-3">
          Bank Soal Latihan {info.fullName}
        </h1>
        <p className="text-slate-600 text-base leading-relaxed max-w-3xl mb-6">
          {info.description} Saat ini tersedia <strong>{packs.length} paket soal pilihan ganda</strong> yang bisa langsung kamu kerjakan di layar lengkap dengan skor otomatis dan pembahasan tiap nomor.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/latihan-soal/buat"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-navy hover:bg-slate-800 text-white font-semibold text-sm transition-colors"
          >
            <Sparkles className="w-4 h-4 text-brand-lime" /> Buat Soal {info.label} Pakai AI
          </Link>
          <Link
            href="/latihan-soal"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
          >
            ← Semua Jenjang
          </Link>
        </div>
      </div>

      <h2 className="text-2xl font-heading font-bold text-slate-900 mb-5">
        Daftar Paket Soal {info.label} Siap Kerjakan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {packs.map((pack) => (
          <Link
            key={pack.slug}
            href={`/latihan-soal/${pack.jenjang}/${pack.slug}`}
            className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-navy/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  Kelas {pack.kelas}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  {pack.mapel}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-brand-navy mb-2">
                {pack.h1}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pack.description}</p>
            </div>
            <span className="mt-4 text-sm font-semibold text-brand-navy inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> Kerjakan 10 Soal <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>

      <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
        <h2 className="text-lg font-heading font-bold text-slate-900 mb-4">
          Jelajahi Bank Soal Jenjang Lainnya
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {siblings.map((s) => (
            <Link
              key={s.slug}
              href={`/latihan-soal/${s.slug}`}
              className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-navy/40 text-sm font-semibold text-slate-800"
            >
              Bank Soal {s.label} ({s.kelasRange})
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
