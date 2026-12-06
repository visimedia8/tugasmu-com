/* eslint-disable react/no-unescaped-entities */
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PSEO_DATA } from '@/lib/seo/pseo-data';
import TranslatorArabClient from '../TranslatorArabClient';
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
    .filter((item) => item.toolId === 'translator-arab')
    .map((item) => ({
      slug: item.slug,
    }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const data = PSEO_DATA.find(
    (item) => item.slug === params.slug && item.toolId === 'translator-arab'
  );

  if (!data) return {};

  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/tools/translator-arab/${data.slug}` },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `/tools/translator-arab/${data.slug}`,
      type: 'website',
    },
  };
}

export default function TranslatorArabPseoPage({ params }: PageProps) {
  const data = PSEO_DATA.find(
    (item) => item.slug === params.slug && item.toolId === 'translator-arab'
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

      <TranslatorArabClient initialPrompt={data.initialPrompt} />

      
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
        <RelatedTools toolIds={["kitab-kuning", "nahwu-shorof", "penerjemah-daerah"]} />
        <RelatedBlogArticles kategori="agama" categoryLabel="Bahasa Arab & Pendidikan Agama" />


        <FAQAccordion
          title="Penerjemah Bahasa Arab-Indonesia Akademik"
          description="Pertanyaan umum siswa seputar materi, rumus kaidah dasar, dan cara penyelesaian tugas."
          faqs={[
            {
              question: "Apakah terjemahan dilengkapi dengan tanda harakat lengkap?",
              answer: (
                <p>
                  Ya. AI dapat menyertakan harakat lengkap (syakal) pada kata-kata Arab yang diterjemahkan agar mempermudah siswa dan santri membaca dan melafalkannya dengan fasih.
                </p>
              )
            },
            {
              question: "Apakah bisa menerjemahkan istilah idiomatis bahasa Arab?",
              answer: (
                <p>
                  Bisa. Penerjemah ini dilatih untuk membedakan ungkapan kiasan (uslub balaghah) dan istilah ta'bir modern sehingga terjemahan bahasa Indonesia terdengar natural dan bermakna tepat.
                </p>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}
