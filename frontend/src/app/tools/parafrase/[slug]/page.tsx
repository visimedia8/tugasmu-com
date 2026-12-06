
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PSEO_DATA } from '@/lib/seo/pseo-data';
import ParafraseClient from '../ParafraseClient';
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
    .filter((item) => item.toolId === 'parafrase')
    .map((item) => ({
      slug: item.slug,
    }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const data = PSEO_DATA.find(
    (item) => item.slug === params.slug && item.toolId === 'parafrase'
  );

  if (!data) return {};

  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/tools/parafrase/${data.slug}` },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `/tools/parafrase/${data.slug}`,
      type: 'website',
    },
  };
}

export default function ParafrasePseoPage({ params }: PageProps) {
  const data = PSEO_DATA.find(
    (item) => item.slug === params.slug && item.toolId === 'parafrase'
  );

  if (!data) {
    notFound();
  }

  return (
    <div className="container py-8 md:py-12 max-w-6xl">
      <ToolSchema toolId={data.toolId} slug={data.slug} name={data.title} description={data.description} />
      
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          {data.h1}
        </h1>
        <p className="text-slate-600 text-lg">
          {data.subtitle}
        </p>
      </div>

      <ParafraseClient initialInputText={data.initialPrompt} />

      
      {/* Solusi Interaktif Terverifikasi & Schema HowTo (Anti-Doorway Thick Content) */}
      <PseoSolutionSection
        toolId={data.toolId}
        title={data.title}
        initialPrompt={data.initialPrompt}
        solution={data.solution}
        precomputedOutput={data.precomputedOutput}
      />

      {/* Teks Unik untuk mencegah Thin Content (SEO) */}
      <div className="mt-12 prose prose-slate max-w-none prose-h2:text-2xl prose-h2:text-slate-800 prose-p:text-slate-600 prose-strong:text-slate-800"
           dangerouslySetInnerHTML={{ __html: data.explanation }} />

      <div className="max-w-4xl mt-16">
        <SiblingSpokes toolId={data.toolId} currentSlug={data.slug} />
        <RelatedTools toolIds={["grammar-eyd", "rangkuman", "makalah-builder"]} />
        <RelatedBlogArticles kategori="bahasa-indonesia" categoryLabel="Penulisan & Parafrase Akademik" />


        <FAQAccordion
          title={`FAQ: ${data.h1}`}
          description="Pertanyaan umum seputar teknik penyusunan ulang kalimat dan etika akademik."
          faqs={[
            {
              question: "Bagaimana cara menjaga orisinalitas saat menggunakan alat parafrase?",
              answer: (
                <p>AI TugasMu menyusun kembali struktur sintaksis kalimat (SPOK) dan menyarankan sinonim baku yang tepat. Agar orisinalitas tetap terjaga secara akademik, gunakan hasil teks sebagai draf pembanding dan selalu cantumkan sumber rujukan asli pada daftar pustaka.</p>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}
