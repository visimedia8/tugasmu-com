import CookieBanner from '@/components/CookieBanner';
/* eslint-disable @next/next/no-page-custom-font */
import { DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';
import 'katex/dist/katex.min.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });

const defaultOgImages = [
  {
    url: '/api/og?title=AI%20Yang%20Ngerti%20Pelajaran%20Kamu&category=Platform%20Edukasi',
    width: 1200,
    height: 630,
    alt: 'TugasMu Banner',
  },
];

export const metadata = {
  metadataBase: new URL('https://tugasmu.com'),
  title: {
    template: '%s | TugasMu',
    default: 'TugasMu | AI yang ngerti pelajaran kamu',
  },
  description: 'Platform AI Gratis untuk Bantu Belajar Siswa Indonesia',
  alternates: {
    types: {
      'application/rss+xml': [
        {
          url: 'https://tugasmu.com/feed.xml',
          title: 'Blog Edukasi TugasMu RSS Feed',
        },
      ],
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'TugasMu | AI yang ngerti pelajaran kamu',
    description: 'Platform AI Gratis untuk Bantu Belajar Siswa Indonesia',
    siteName: 'TugasMu',
    locale: 'id_ID',
    type: 'website',
    images: defaultOgImages,
  },
  other: {
    'google-adsense-account': 'ca-pub-4090835276472949',
  },
};

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { cn } from "@/lib/utils";
import Providers from '@/components/Providers';
import { Toaster } from 'sonner';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="alternate" type="application/rss+xml" title="Blog Edukasi TugasMu RSS Feed" href="https://tugasmu.com/feed.xml" />
        {/* Preconnect & DNS-Prefetch for Speed */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4090835276472949"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />

        {/* Google Tag Manager (GTM / GA) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-N8KTGBS3"
        />
        <script
          id="gtm-init"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />

        {/* Global WebSite & Organization Schemas (Koray SSOT Foundation) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "TugasMu",
              "url": "https://tugasmu.com",
              "description": "Platform AI Gratis untuk Bantu Belajar Siswa Indonesia"
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "TugasMu",
              "url": "https://tugasmu.com",
              "logo": "https://tugasmu.com/logo.png",
              "description": "Platform AI Edukasi Gratis untuk Siswa SD, SMP, SMA/SMK di Indonesia.",
              "email": "halo@tugasmu.com"
            })
          }}
        />
      </head>
      <body className={cn("font-sans bg-brand-cream text-brand-navy flex flex-col min-h-[100dvh] overflow-x-clip", dmSans.variable, fraunces.variable)}>
        <Providers>
          <Navbar />
          <Breadcrumb />
          <main className="flex-1 w-full min-w-0">
            {children}
          </main>
          <Footer />
          <Toaster richColors position="top-center" />
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}

