"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumb() {
  const pathname = usePathname();
  
  if (pathname === '/') return null;
  
  const segments = pathname.split('/').filter(Boolean);
  const hasCustomBreadcrumbSchema = pathname.startsWith('/blog/') || pathname.startsWith('/kamus/');

  const breadcrumbListSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Beranda",
        "item": "https://tugasmu.com"
      },
      ...segments.map((segment, index) => {
        const href = `https://tugasmu.com/${segments.slice(0, index + 1).join('/')}`;
        const title = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
        return {
          "@type": "ListItem",
          "position": index + 2,
          "name": title,
          "item": href
        };
      })
    ]
  };
  
  return (
    <>
      {!hasCustomBreadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
        />
      )}
      <div className="w-full bg-brand-cream border-b border-brand-navy/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex font-body-sm text-body-sm text-brand-navy/60 min-w-0" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-y-1">
              <li className="inline-flex items-center shrink-0">
                <Link href="/" className="hover:text-slate-900 transition-colors">
                  Home
                </Link>
              </li>
              {segments.map((segment, index) => {
                const href = `/${segments.slice(0, index + 1).join('/')}`;
                const isLast = index === segments.length - 1;
                const title = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
                
                return (
                  <li key={href} className="min-w-0">
                    <div className="flex items-center min-w-0">
                      <span className="mx-1.5 sm:mx-2 text-slate-400 shrink-0">/</span>
                      {isLast ? (
                        <span className="text-slate-900 font-medium break-words" aria-current="page">
                          {title}
                        </span>
                      ) : (
                        <Link href={href} className="hover:text-slate-900 transition-colors whitespace-nowrap">
                          {title}
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>
    </>
  );
}
