import { notFound } from 'next/navigation';
import { getPostBySlug, getPostSlugs } from '@/lib/mdx';
import { getAllCategories, getAllPostsMeta } from '@/lib/mdx-meta';
import { processArticleContent } from '@/lib/toc';
import Link from 'next/link';
import RelatedKamusTerms from '@/components/tools/RelatedKamusTerms';

type Props = {
  params: { kategori: string; slug: string } | Promise<{ kategori: string; slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await Promise.resolve(params);
  const post = getPostBySlug(resolvedParams.kategori, resolvedParams.slug);
  
  if (!post) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${resolvedParams.kategori}/${resolvedParams.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${resolvedParams.kategori}/${resolvedParams.slug}`,
      type: 'article',
      publishedTime: post.date,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(post.title)}&category=${encodeURIComponent(resolvedParams.kategori)}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  const paths: { kategori: string; slug: string }[] = [];

  categories.forEach((kategori) => {
    const slugs = getPostSlugs(kategori);
    slugs.forEach((slug) => {
      paths.push({
        kategori,
        slug: slug.replace(/\.mdx$/, ''),
      });
    });
  });

  return paths;
}




const CATEGORY_AUTHOR_MAP: Record<string, { name: string; jobTitle: string; roleTag: string; initials: string; bio: string }> = {
  'bahasa-indonesia': {
    name: 'Nurul Hidayati, M.Pd.',
    jobTitle: 'Spesialis Bahasa Indonesia & Tata Ejaan EYD',
    roleTag: 'Spesialis Bahasa & EYD',
    initials: 'NH',
    bio: 'Magister pendidikan bahasa yang berfokus pada standardisasi kaidah penulisan ilmiah, pedoman ejaan resmi Badan Bahasa Kemendikbudristek, dan etika parafrase pencegahan plagiarisme.',
  },
  'matematika': {
    name: 'Bambang Prakoso, S.Si.',
    jobTitle: 'Lead Reviewer Matematika & Sains (STEM)',
    roleTag: 'Pakar Matematika & STEM',
    initials: 'BP',
    bio: 'Alumnus Sains Matematika Murni ITB dan mentor olimpiade yang menguji validasi logika pemecahan rumus step-by-step Math Solver TugasMu.',
  },
  'ipa': {
    name: 'Bambang Prakoso, S.Si.',
    jobTitle: 'Lead Reviewer Matematika & Sains (STEM)',
    roleTag: 'Pakar Matematika & STEM',
    initials: 'BP',
    bio: 'Alumnus Sains Matematika Murni ITB dan mentor olimpiade yang menguji validasi logika pemecahan rumus step-by-step Math Solver TugasMu.',
  },
  'smk': {
    name: 'Dimas Arya Pratama, S.Kom.',
    jobTitle: 'Spesialis Vokasi SMK & Karir Industri',
    roleTag: 'Praktisi Vokasi SMK',
    initials: 'DA',
    bio: 'Praktisi industri teknologi dan konsultan pendamping program vokasi SMK Pusat Keunggulan, mengkurasi panduan laporan magang industri dan CV ATS.',
  },
  'agama': {
    name: 'Siti Rahmawati, S.Pd.I.',
    jobTitle: 'Konsultan Materi PAI & Kajian Keagamaan',
    roleTag: 'Konsultan PAI',
    initials: 'SR',
    bio: 'Pendidik agama Islam yang menelaah keabsahan kaidah bacaan tajwid latin, konteks penulisan hadits tematik, dan fikih ibadah praktis sekolah.',
  },
};

const DEFAULT_AUTHOR = {
  name: 'Ahmad Fauzi, S.Pd.',
  jobTitle: 'Lead Content Specialist & Kurikulum Merdeka',
  roleTag: 'Lead Kurikulum Nasional',
  initials: 'AF',
  bio: 'Praktisi kurikulum nasional dan pengembang perangkat ajar dengan pengalaman lebih dari 8 tahun dalam pemetaan capaian pembelajaran (CP) dan modul P5.',
};

const CATEGORY_TOOL_MAP: Record<string, { name: string; href: string; desc: string }> = {
  'bahasa-indonesia': {
    name: 'Tool Parafrase & Cek EYD',
    href: '/tools/parafrase',
    desc: 'Ubah susunan kalimat tugas agar natural, santun, dan bebas plagiasi PUEBI.'
  },
  'bahasa-inggris': {
    name: 'English Grammar Checker',
    href: '/tools/grammar-bahasa-inggris',
    desc: 'Koreksi tenses, grammar, dan struktur esai Bahasa Inggris secara instan.'
  },
  'matematika': {
    name: 'Math Solver Step-by-Step',
    href: '/tools/math-solver',
    desc: 'Pecahkan rumus aljabar, matriks, dan geometri lengkap dengan langkahnya.'
  },
  'agama': {
    name: 'Tafsir & Tajwid AI',
    href: '/tools/tafsir-quran',
    desc: 'Pelajari hukum tajwid, arti hadits, dan intisari materi PAI dengan bimbingan AI.'
  },
  'smk': {
    name: 'Pembuat Laporan PKL & CV',
    href: '/tools/laporan-pkl',
    desc: 'Susun bab laporan magang industri dan surat lamaran kerja standar kejuruan.'
  },
  'sejarah': {
    name: 'Rangkuman & Timeline Sejarah',
    href: '/tools/rangkuman',
    desc: 'Ekstraksi poin peristiwa penting dan ringkas bab materi sejarah tebal.'
  },
  'ppkn': {
    name: 'Generator Soal & Ringkasan PPKn',
    href: '/tools/generator-soal',
    desc: 'Buat latihan soal konstitusi, Pancasila, dan rangkuman sistem hukum nasional.'
  },
  'ipa': {
    name: 'Rangkuman Materi Sains IPA',
    href: '/tools/rangkuman',
    desc: 'Pahami konsep biologi, fisika, dan kimia dengan penjelasan praktis.'
  },
  'ips': {
    name: 'Rangkuman Geografi & Sosiologi',
    href: '/tools/rangkuman',
    desc: 'Rangkum materi ekonomi, geografi, dan sosiologi sekolah menengah.'
  },
  'seni-budaya': {
    name: 'Generator Pantun & Seni',
    href: '/tools/pantun-puisi',
    desc: 'Hasilkan pantun, puisi berima indah, dan telaah karya seni rupa atau tari daerah.'
  },
  'kurikulum-merdeka': {
    name: 'Rangkuman Kurikulum Merdeka',
    href: '/tools/rangkuman',
    desc: 'Sarikan materi fase capaian belajar, modul projek P5, dan kriteria KKTP rapor.'
  },
  'persiapan-ujian': {
    name: 'Simulasi UTBK & Ujian AI',
    href: '/tools/simulasi-utbk',
    desc: 'Latih kemampuan penalaran skolastik dan simulasi try out ujian sekolah.'
  },
  'tips-belajar': {
    name: 'Rangkuman Belajar Cepat',
    href: '/tools/rangkuman',
    desc: 'Ringkas buku materi tebal dan terapkan teknik belajar Feynman secara efektif.'
  }
};

export default async function BlogPost({ params }: Props) {
  const resolvedParams = await Promise.resolve(params);
  const post = getPostBySlug(resolvedParams.kategori, resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const { processedHtml, toc, faqs } = processArticleContent(post.html || post.content);
  const authorInfo = CATEGORY_AUTHOR_MAP[resolvedParams.kategori] || DEFAULT_AUTHOR;
  const ogImageUrl = `https://tugasmu.com/api/og?title=${encodeURIComponent(post.title)}&category=${encodeURIComponent(resolvedParams.kategori)}`;

  // Get related posts (same category, exclude current)
  const allPosts = getAllPostsMeta();
  const relatedPosts = allPosts
    .filter(p => p.kategori === resolvedParams.kategori && p.slug !== resolvedParams.slug)
    .slice(0, 3);

  return (
    <div className="w-full max-w-[1200px] mx-auto px-margin md:px-margin-desktop py-space-lg md:py-space-xl">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm mb-space-lg overflow-x-auto whitespace-nowrap scrollbar-none">
        <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
          <span className="material-symbols-outlined text-[16px]">home</span>
          <span>Home</span>
        </Link>
        <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
        <Link className="hover:text-primary transition-colors" href="/blog">Blog</Link>
        <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
        <Link className="hover:text-primary transition-colors capitalize" href={`/blog/${resolvedParams.kategori}`}>
          {resolvedParams.kategori.replace('-', ' ')}
        </Link>
        <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
        <span className="text-primary truncate max-w-[200px] md:max-w-none font-medium">{post.title}</span>
      </nav>

      {/* Layout Grid: Left Content Column + Right Sticky Utility Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        {/* Left Column: Main Article Body */}
        <article className="lg:col-span-8 flex flex-col min-w-0">
          {/* Category Pill & Estimated Speed Read */}
          <div className="flex flex-wrap items-center gap-space-sm mb-space-md">
            <span className="px-space-md py-1 rounded-xl bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm tracking-wide uppercase">
              {resolvedParams.kategori.replace('-', ' ')}
            </span>
            <span className="px-space-md py-1 rounded-xl bg-surface-container text-on-surface-variant font-label-sm text-label-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-primary">schedule</span>
              5 menit baca
            </span>
          </div>

          <h1 className="font-headline-lg text-headline-lg md:text-display-lg text-on-surface tracking-tight mb-space-lg leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-md md:p-space-lg rounded-xl bg-surface-container-low mb-space-xl border border-slate-100">
            <div className="flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary font-headline-sm text-headline-sm flex items-center justify-center font-bold shadow-sm ring-2 ring-primary-fixed">
                {authorInfo.initials}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-label-lg text-label-lg text-on-surface font-bold">{authorInfo.name}</span>
                  <span className="material-symbols-outlined text-primary text-[16px]" title="Reviewer Terverifikasi">verified</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {authorInfo.jobTitle} • {new Date(post.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 pt-space-xs sm:pt-0">
              <Link
                href="/redaksi"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container-lowest hover:bg-surface-container text-primary text-xs font-semibold border border-slate-200 transition-all shadow-xs"
              >
                <span>Standar E-E-A-T Redaksi</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Table of Contents (Daftar Isi) */}
          {toc.length >= 2 && (
            <nav aria-label="Daftar Isi Materi" className="mb-space-xl p-space-md md:p-space-lg rounded-2xl bg-surface-container-low border border-slate-100 shadow-xs">
              <div className="flex items-center gap-2 mb-3 text-slate-900 font-bold font-headline-sm text-headline-sm">
                <span className="material-symbols-outlined text-primary text-[20px]">list_alt</span>
                <span>Daftar Isi Pembahasan</span>
              </div>
              <ol className="space-y-1.5 text-sm text-slate-700">
                {toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? "pl-5 border-l-2 border-slate-200" : ""}>
                    <a
                      href={'#' + item.id}
                      className="hover:text-primary transition-colors flex items-center gap-1.5 leading-snug py-0.5"
                    >
                      <span className="text-slate-400 font-mono text-xs">{item.level === 2 ? '•' : '–'}</span>
                      <span className="line-clamp-1">{item.text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div 
            className="prose-content prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-on-surface prose-headings:font-bold prose-a:text-sky-600 prose-a:font-semibold prose-a:underline prose-a:decoration-sky-300 hover:prose-a:text-sky-800 hover:prose-a:decoration-sky-600 prose-a:transition-colors prose-p:leading-relaxed prose-p:text-slate-700 prose-strong:text-slate-900 prose-strong:font-bold prose-li:text-slate-700 flex flex-col gap-space-lg text-on-surface font-body-lg text-body-lg leading-relaxed bg-surface-container-lowest p-space-lg md:p-space-xl rounded-2xl shadow-sm border border-slate-100"
            dangerouslySetInnerHTML={{ __html: processedHtml }}
          />

          <section className="mt-space-xl p-space-lg md:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-space-lg border border-slate-100">
            <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-lg text-headline-lg font-bold shrink-0 shadow-md ring-4 ring-primary-fixed">
              {authorInfo.initials}
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">{authorInfo.name}</h4>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm">
                  {authorInfo.roleTag}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {authorInfo.bio}
              </p>
              <div className="mt-1">
                <Link href="/redaksi" className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1">
                  <span>Lihat profil lengkap Dewan Redaksi & Tim Kurasi Edukasi</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </section>

          <RelatedKamusTerms kategori={resolvedParams.kategori} title="Glosarium & Konsep Kunci Terkait" description="Pahami istilah teknis, rumus pembentuk, dan contoh soal yang mendasari pembahasan ini:" limit={4} />

          {relatedPosts.length > 0 && (
            <section className="mt-space-xl pt-space-xl border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-space-lg">
                <h3 className="font-headline-md text-headline-md text-on-surface font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">auto_stories</span>
                  Baca Juga di Kategori Ini
                </h3>
                <Link href={`/blog/${resolvedParams.kategori}`} className="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-primary-container transition-colors">
                  <span>Lihat Semua {resolvedParams.kategori.replace('-', ' ')}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                {relatedPosts.map(rp => (
                  <Link key={rp.slug} href={`/blog/${rp.kategori}/${rp.slug}`} className="group p-space-md rounded-xl bg-surface-container-lowest border border-slate-100 shadow-sm hover:shadow-md hover:border-primary-container transition-all">
                    <h4 className="font-label-lg text-label-lg text-on-surface font-bold group-hover:text-primary mb-1 line-clamp-2">{rp.title}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">{rp.description}</p>
                  </Link>
                ))}
              </div>
</section>
          )}
        </article>

        {/* Right Column - Contextual Silo Bridge */}
        <aside className="lg:col-span-4 flex flex-col gap-space-lg lg:sticky lg:top-24">
          {(() => {
            const targetTool = CATEGORY_TOOL_MAP[resolvedParams.kategori] || {
              name: 'Generator Soal & Tugas AI',
              href: '/tools/generator-soal',
              desc: 'Gunakan asisten AI TugasMu untuk buat soal latihan dan pecahkan tugas sekolahmu.'
            };
            return (
              <div className="p-space-lg rounded-2xl bg-gradient-to-b from-surface-container to-surface-container-high shadow-sm flex flex-col gap-space-md border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">auto_awesome</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Rekomendasi Alat Belajar</span>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-0.5">{targetTool.name}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {targetTool.desc}
                  </p>
                </div>
                <Link href={targetTool.href} className="w-full inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary py-2.5 px-4 rounded-xl font-label-md text-label-md transition-all shadow-sm font-semibold">
                  <span>Coba {targetTool.name}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <Link href="/tools" className="text-center text-xs text-on-surface-variant hover:text-primary transition-colors">
                  Atau telusuri semua 29 tools gratis →
                </Link>
              </div>
            );
          })()}
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Article"],
            "headline": post.title,
            "description": post.description,
            "image": [ogImageUrl],
            "datePublished": post.date,
            "dateModified": post.date,
            "inLanguage": "id-ID",
            "articleSection": resolvedParams.kategori.replace('-', ' '),
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://tugasmu.com/blog/${resolvedParams.kategori}/${resolvedParams.slug}`
            },
            "author": {
              "@type": "Person",
              "name": authorInfo.name,
              "jobTitle": authorInfo.jobTitle,
              "url": "https://tugasmu.com/redaksi",
              "worksFor": {
                "@type": "Organization",
                "name": "TugasMu",
                "url": "https://tugasmu.com"
              }
            },
            "publisher": {
              "@type": "Organization",
              "name": "TugasMu",
              "url": "https://tugasmu.com",
              "logo": {
                "@type": "ImageObject",
                "url": "https://tugasmu.com/logo.png"
              }
            }
          })
        }}
      />
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            })
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Beranda",
                "item": "https://tugasmu.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://tugasmu.com/blog"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": resolvedParams.kategori.replace('-', ' '),
                "item": `https://tugasmu.com/blog/${resolvedParams.kategori}`
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": post.title,
                "item": `https://tugasmu.com/blog/${resolvedParams.kategori}/${resolvedParams.slug}`
              }
            ]
          })
        }}
      />
    </div>
  );
}
