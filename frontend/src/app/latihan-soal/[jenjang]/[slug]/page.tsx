import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Sparkles, ArrowRight } from 'lucide-react';
import { BANK_SOAL_PACKS, getPackBySlug, getPacksByJenjang } from '@/data/bank-soal';
import InteractiveBankSoalPlayer from '@/components/latihan-soal/InteractiveBankSoalPlayer';
import FAQAccordion from '@/components/shared/FAQAccordion';

interface PageProps {
  params: { jenjang: string; slug: string };
}

export function generateStaticParams() {
  return BANK_SOAL_PACKS.map((p) => ({
    jenjang: p.jenjang,
    slug: p.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const pack = getPackBySlug(params.jenjang, params.slug);
  if (!pack) return {};

  const cleanTitle = pack.title.replace(/\s*\|\s*TugasMu$/i, '');
  const ogUrl = `/api/og?title=${encodeURIComponent(pack.h1)}&category=${encodeURIComponent(`${pack.jenjangLabel} · ${pack.mapel}`)}`;

  return {
    title: cleanTitle,
    description: pack.description,
    alternates: { canonical: `/latihan-soal/${pack.jenjang}/${pack.slug}` },
    openGraph: {
      title: cleanTitle,
      description: pack.description,
      url: `/latihan-soal/${pack.jenjang}/${pack.slug}`,
      type: 'article',
      images: [{ url: ogUrl, width: 1200, height: 630, alt: pack.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: cleanTitle,
      description: pack.description,
      images: [ogUrl],
    },
  };
}

export default function BankSoalSpokePage({ params }: PageProps) {
  const pack = getPackBySlug(params.jenjang, params.slug);
  if (!pack) {
    notFound();
  }

  const siblings = getPacksByJenjang(pack.jenjang).filter((p) => p.slug !== pack.slug);

  const quizSchema = {
    '@context': 'https://schema.org',
    '@type': ['Quiz', 'LearningResource'],
    name: pack.h1,
    description: pack.description,
    url: `https://tugasmu.com/latihan-soal/${pack.jenjang}/${pack.slug}`,
    inLanguage: 'id-ID',
    educationalLevel: `${pack.jenjangLabel} Kelas ${pack.kelas}`,
    learningResourceType: 'Practice Quiz',
    about: {
      '@type': 'Thing',
      name: `${pack.mapel} ${pack.jenjangLabel} Kelas ${pack.kelas}`,
    },
    hasPart: pack.questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${q.answer}. ${q.explanation}`,
      },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pack.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="container py-8 md:py-12 max-w-4xl mx-auto px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(quizSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Top Declarative H1 + Direct Answer Block + Money Page CTA in Top 20% */}
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Link
            href={`/latihan-soal/${pack.jenjang}`}
            className="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-800 hover:bg-sky-100"
          >
            Bank Soal {pack.jenjangLabel}
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
            Kelas {pack.kelas} · {pack.mapel}
          </span>
          <span className="text-xs font-semibold text-slate-500">{pack.kurikulum}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4 leading-tight">
          {pack.h1}
        </h1>

        <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-5">
          {pack.directAnswer}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/latihan-soal/buat"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
          >
            <Sparkles className="w-4 h-4 text-brand-lime" /> Buat Versi Soal Sendiri dengan AI
          </Link>
          <Link
            href={`/latihan-soal/${pack.jenjang}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Semua Soal {pack.jenjangLabel}
          </Link>
        </div>
      </header>

      {/* Pre-Computed Interactive Quiz */}
      <InteractiveBankSoalPlayer pack={pack} />

      {/* Server-Rendered Semantic Prose + Summary Table (Koray Document Model Rule 10.8) */}
      <article className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs prose prose-slate max-w-none prose-h2:text-2xl prose-h2:font-heading prose-h2:text-slate-900 prose-p:text-slate-600 my-10">
        {pack.proseSections.map((sec) => (
          <section key={sec.heading}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </section>
        ))}

        <h2>Kisi-Kisi &amp; Ringkasan Materi</h2>
        <p>{pack.tableIntro}</p>
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-4">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th className="p-3.5 border-b font-bold">Indikator</th>
                <th className="p-3.5 border-b font-bold">Konsep / Rumus Kunci</th>
                <th className="p-3.5 border-b font-bold">Level Kognitif</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {pack.summaryTable.map((row) => (
                <tr key={row.indikator} className="border-b last:border-b-0">
                  <td className="p-3.5 font-medium text-slate-800">{row.indikator}</td>
                  <td className="p-3.5">{row.konsep}</td>
                  <td className="p-3.5">{row.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* Contextual Level 1 (Kamus) & Blog Cluster Bridges */}
      <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs mb-10 space-y-4">
        <h2 className="text-lg font-heading font-bold text-slate-900">
          Referensi Istilah &amp; Materi Terkait
        </h2>
        <div className="flex flex-wrap gap-2">
          {pack.relatedKamusSlugs.map((k) => (
            <Link
              key={k.slug}
              href={`/kamus/${k.slug}`}
              className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-950 text-xs sm:text-sm font-semibold hover:bg-amber-100"
            >
              Kamus: {k.label}
            </Link>
          ))}
          <Link
            href={`/blog/${pack.relatedBlogCategory}`}
            className="px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs sm:text-sm font-semibold hover:bg-sky-100"
          >
            Materi {pack.relatedBlogLabel} →
          </Link>
        </div>
      </section>

      {/* Sibling Spokes */}
      {siblings.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-heading font-bold text-slate-900 mb-4">
            Latihan Soal {pack.jenjangLabel} Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {siblings.map((sib) => (
              <Link
                key={sib.slug}
                href={`/latihan-soal/${sib.jenjang}/${sib.slug}`}
                className="group bg-white rounded-2xl p-4 border border-slate-200 hover:border-brand-navy/40 flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-bold text-slate-500">
                    Kelas {sib.kelas} · {sib.mapel}
                  </span>
                  <p className="font-semibold text-sm text-slate-900 group-hover:text-brand-navy">
                    {sib.h1}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-navy shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <FAQAccordion
        title={`FAQ: ${pack.h1}`}
        description="Pertanyaan umum seputar latihan soal dan pembahasan topik ini."
        faqs={pack.faqs.map((f) => ({
          question: f.question,
          answer: <p>{f.answer}</p>,
        }))}
      />
    </div>
  );
}
