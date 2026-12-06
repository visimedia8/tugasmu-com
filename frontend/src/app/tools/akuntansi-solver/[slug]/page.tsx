/* eslint-disable react/no-unescaped-entities */
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PSEO_DATA } from '@/lib/seo/pseo-data';
import AkuntansiSolverClient from '../AkuntansiSolverClient';
import PseoSolutionSection from '@/components/tools/PseoSolutionSection';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedBlogArticles from '@/components/tools/RelatedBlogArticles';

import SiblingSpokes from '@/components/tools/SiblingSpokes';
import ToolSchema from '@/components/seo/ToolSchema';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return PSEO_DATA
    .filter((item) => item.toolId === 'akuntansi-solver')
    .map((item) => ({
      slug: item.slug,
    }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const data = PSEO_DATA.find(
    (item) => item.slug === params.slug && item.toolId === 'akuntansi-solver'
  );

  if (!data) return {};

  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/tools/akuntansi-solver/${data.slug}` },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `/tools/akuntansi-solver/${data.slug}`,
      type: 'website',
    },
  };
}

export default function AkuntansiSolverPseoPage({ params }: PageProps) {
  const data = PSEO_DATA.find(
    (item) => item.slug === params.slug && item.toolId === 'akuntansi-solver'
  );

  if (!data) {
    notFound();
  }

  return (
    <div className="container py-8 md:py-12 max-w-5xl mx-auto px-4">
      <ToolSchema toolId={data.toolId} slug={data.slug} name={data.title} description={data.description} />

      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          {data.h1}
        </h1>
        <p className="text-slate-600 text-lg">
          {data.subtitle}
        </p>
      </div>

      <AkuntansiSolverClient initialPrompt={data.initialPrompt} />

      
      {/* Solusi Interaktif Terverifikasi & Schema HowTo (Anti-Doorway Thick Content) */}
      <PseoSolutionSection
        toolId={data.toolId}
        title={data.title}
        initialPrompt={data.initialPrompt}
        solution={data.solution}
        precomputedOutput={data.precomputedOutput}
      />

      {/* Konten Edukatif Semantik (Pencegah Thin Content) */}
      <div 
        className="mt-12 prose prose-slate max-w-none prose-h2:text-2xl prose-h2:text-slate-900 prose-p:text-slate-600 prose-strong:text-slate-900 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xs"
        dangerouslySetInnerHTML={{ __html: data.explanation }} 
      />

      <div className="max-w-4xl mt-14">
        <SiblingSpokes toolId={data.toolId} currentSlug={data.slug} />
        <RelatedTools toolIds={["proposal-usaha", "laporan-pkl", "math-solver"]} />
        <RelatedBlogArticles kategori="smk" categoryLabel="Akuntansi & Kejuruan SMK" />


        <FAQAccordion
          title={`FAQ: ${data.h1}`}
          description="Pertanyaan umum seputar pencatatan transaksi akuntansi, jurnal umum, buku besar, dan neraca saldo."
          faqs={[
            {
              question: "Apakah perhitungan debit kredit dijamin seimbang (balance)?",
              answer: (
                <p>
                  Ya, algoritma AI TugasMu menerapkan aturan ketat Persamaan Dasar Akuntansi (Harta = Utang + Modal) sehingga seluruh mutasi debit dan kredit otomatis divalidasi keseimbangannya.
                </p>
              )
            },
            {
              question: "Apakah alat ini cocok untuk kurikulum SMK Akuntansi dan Keuangan Lembaga (AKL)?",
              answer: (
                <p>
                  Sangat cocok. Format tabel, penomoran kode akun, dan penjelasan kronologis transaksi disesuaikan dengan Standar Akuntansi Keuangan (SAK) Entitas Mikro, Kecil, dan Menengah yang diajarkan pada SMK AKL.
                </p>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}
