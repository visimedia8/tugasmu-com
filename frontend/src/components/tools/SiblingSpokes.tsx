import React from 'react';
import Link from 'next/link';
import { PSEO_SLUGS } from '@/lib/seo/pseo-slugs';
import RelatedKamusTerms from './RelatedKamusTerms';

interface SiblingSpokesProps {
  toolId: string;
  currentSlug?: string;
  title?: string;
  description?: string;
  showKamus?: boolean;
}

export default function SiblingSpokes({
  toolId,
  currentSlug = '',
  title = "Panduan & Contoh Terkait Lainnya",
  description = "Eksplorasi materi, rumus, dan panduan belajar lainnya yang relevan dengan topik ini:",
  showKamus = true,
}: SiblingSpokesProps) {
  // Normalize alias tool IDs if applicable
  const siblings = PSEO_SLUGS.filter((item) => {
    const isMatchingTool = item.toolId === toolId ||
      (toolId === 'grammar-bahasa-inggris' && item.toolId === 'grammar-checker') ||
      (toolId === 'grammar-checker' && item.toolId === 'grammar-bahasa-inggris') ||
      (toolId === 'grammar-bahasa-indonesia' && item.toolId === 'grammar-eyd') ||
      (toolId === 'grammar-eyd' && item.toolId === 'grammar-bahasa-indonesia');

    return isMatchingTool && item.slug !== currentSlug;
  });

  const kamusBlock = showKamus ? (
    <RelatedKamusTerms
      toolId={toolId}
      title="Glosarium & Konsep Dasar Pendukung"
      description="Pelajari definisi formal, rumus pembentuk, dan contoh soal terstandar dari konsep ini:"
      limit={4}
    />
  ) : null;

  if (siblings.length === 0) return kamusBlock;

  const topSiblings = siblings.slice(0, 3);
  const moreSiblings = siblings.slice(3);

  const renderCard = (spoke: typeof PSEO_SLUGS[0]) => (
    <Link
      key={spoke.slug}
      href={`/tools/${spoke.toolId}/${spoke.slug}`}
      className="group flex flex-col p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:border-brand-sky/40 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-brand-sky mb-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-sky"></span>
        <span>Panduan Solusi</span>
      </div>
      <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-sky transition-colors line-clamp-2 mb-1.5">
        {spoke.h1}
      </h3>
      <p className="text-xs text-slate-500 line-clamp-2 mb-3 flex-grow leading-relaxed">
        {spoke.subtitle}
      </p>
      <div className="inline-flex items-center gap-1 text-xs font-semibold text-brand-sky mt-auto pt-2 border-t border-slate-200/60">
        <span>Pelajari Konsep</span>
        <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
      </div>
    </Link>
  );

  return (
    <>
      <div className="mt-8 sm:mt-10 mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-slate-200 shadow-xs">
        <div className="mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-brand-sky text-[24px] sm:text-[26px]">menu_book</span>
            {title}
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topSiblings.map(renderCard)}
        </div>

        {moreSiblings.length > 0 && (
          <details className="group mt-4 pt-3 border-t border-slate-100 [&_summary::-webkit-details-marker]:hidden">
            <summary className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer list-none transition-colors">
              <span>Lihat {moreSiblings.length} panduan &amp; contoh lainnya</span>
              <span className="material-symbols-outlined text-[18px] group-open:-rotate-180 transition-transform duration-200">
                keyboard_arrow_down
              </span>
            </summary>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {moreSiblings.map(renderCard)}
            </div>
          </details>
        )}
      </div>
      {kamusBlock}
    </>
  );
}
