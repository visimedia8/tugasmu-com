/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async rewrites() {
    return {
      fallback: [
        {
          source: '/api/:path*',
          destination: process.env.NODE_ENV === 'development' 
            ? 'http://127.0.0.1:8787/api/:path*' 
            : 'https://tugasmu-api.johananggo.workers.dev/api/:path*',
        },
      ]
    };
  },
  async redirects() {
    return [
      // Host canonicalization (www to non-www) - Root
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'www.tugasmu.com',
          },
        ],
        destination: 'https://tugasmu.com/',
        permanent: true,
      },
      // Host canonicalization (www to non-www) - Subpaths
      {
        source: '/:path+',
        has: [
          {
            type: 'host',
            value: 'www.tugasmu.com',
          },
        ],
        destination: 'https://tugasmu.com/:path+',
        permanent: true,
      },
      // Cannibalization 301 Redirects (Consolidating into Koray Topical Authority nodes)
      {
        source: '/blog/bahasa-indonesia/perbedaan-kalimat-aktif-pasif',
        destination: '/blog/bahasa-indonesia/perbedaan-kalimat-aktif-dan-pasif',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/macam-macam-majas-dan-contoh',
        destination: '/blog/bahasa-indonesia/jenis-jenis-majas-bahasa-indonesia',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/cara-melakukan-parafrase-kalimat',
        destination: '/blog/bahasa-indonesia/teknik-parafrase-menghindari-plagiarisme',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/cara-menulis-makalah-yang-benar',
        destination: '/blog/bahasa-indonesia/struktur-makalah-ilmiah-baik-benar',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/ciri-teks-argumentasi',
        destination: '/blog/bahasa-indonesia/perbedaan-teks-eksposisi-argumentasi',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/struktur-teks-eksposisi',
        destination: '/blog/bahasa-indonesia/perbedaan-teks-eksposisi-argumentasi',
        permanent: true,
      },
      {
        source: '/blog/bahasa-inggris/report-text-vs-descriptive-text',
        destination: '/blog/bahasa-inggris/perbedaan-descriptive-dan-report-text',
        permanent: true,
      },
      {
        source: '/blog/bahasa-inggris/kalimat-pasif-passive-voice-inggris',
        destination: '/blog/bahasa-inggris/aturan-penggunaan-passive-voice',
        permanent: true,
      },
      {
        source: '/blog/bahasa-inggris/pengertian-simple-present-tense',
        destination: '/blog/bahasa-inggris/cara-menggunakan-simple-present-tense',
        permanent: true,
      },
      {
        source: '/blog/bahasa-inggris/narrative-text-dongeng-dan-legenda',
        destination: '/blog/bahasa-inggris/jenis-narrative-text-struktur',
        permanent: true,
      },
      // Legacy dead tools and cannibalized post routes
      {
        source: '/tools/tanya-ai',
        destination: '/tools',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/struktur-teks-artikel-ilmiah-populer',
        destination: '/blog/bahasa-indonesia/struktur-makalah-ilmiah-baik-benar',
        permanent: true,
      },
      {
        source: '/blog/bahasa-inggris/strategi-membaca-reading-comprehension-efektif',
        destination: '/blog/bahasa-inggris/panduan-soal-reading-comprehension-utbk',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/struktur-teks-argumentasi-ciri-contoh-analisis',
        destination: '/blog/bahasa-indonesia/perbedaan-teks-eksposisi-argumentasi',
        permanent: true,
      },
      {
        source: '/blog/matematika/soal-cerita-matematika-pemodelan-aljabar',
        destination: '/blog/matematika/tips-menjawab-soal-cerita',
        permanent: true,
      },
      {
        source: '/blog/matematika/persamaan-kuadrat-akar-rumus-abc',
        destination: '/blog/matematika/persamaan-kuadrat-rumus-dan-akar',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/struktur-teks-laporan-hasil-observasi-lho',
        destination: '/blog/bahasa-indonesia/struktur-ciri-teks-laporan-observasi',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/struktur-teks-pantun-syair-gurindam',
        destination: '/blog/bahasa-indonesia/jenis-puisi-lama-pantun-syair-gurindam',
        permanent: true,
      },
      {
        source: '/tools/grammar-eyd',
        destination: '/tools/grammar-bahasa-indonesia',
        permanent: true,
      },
      {
        source: '/tools/grammar-eyd/:slug',
        destination: '/tools/grammar-bahasa-indonesia/:slug',
        permanent: true,
      },
      {
        source: '/tools/grammar-checker',
        destination: '/tools/grammar-bahasa-inggris',
        permanent: true,
      },
      {
        source: '/tools/grammar-checker/:slug',
        destination: '/tools/grammar-bahasa-inggris/:slug',
        permanent: true,
      },
      {
        source: '/kamus/turnitin',
        destination: '/kamus/integritas-akademik',
        permanent: true,
      },
      // Fallback 301 Redirects for legacy mock homepage URLs
      {
        source: '/blog/bahasa-indonesia/cara-membuat-teks-eksplanasi-fenomena-alam',
        destination: '/blog/bahasa-indonesia',
        permanent: true,
      },
      {
        source: '/blog/bahasa-indonesia/contoh-majas-hiperbola-dan-pengertiannya',
        destination: '/blog/bahasa-indonesia/jenis-jenis-majas-bahasa-indonesia',
        permanent: true,
      },
      {
        source: '/blog/sejarah/materi-sejarah-kelas-10-kurikulum-merdeka-bab-1',
        destination: '/blog/sejarah',
        permanent: true,
      },
      // Common keyword & route aliases (Prevent 404s from direct typing / external links)
      {
        source: '/tools/soal-generator',
        destination: '/tools/generator-soal',
        permanent: true,
      },
      {
        source: '/tools/soal-generator/:slug',
        destination: '/tools/generator-soal/:slug',
        permanent: true,
      },
      {
        source: '/login',
        destination: '/masuk',
        permanent: true,
      },
      {
        source: '/register',
        destination: '/daftar',
        permanent: true,
      },
      {
        source: '/pricing',
        destination: '/harga',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/tentang',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/kontak',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/privasi',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/syarat',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // 1. PUBLIC SEO & DIRECTORY CONTENT (Edge Cached 4 Hours at Cloudflare Edge PoP)
      {
        source: '/:path(blog|kamus|tools|latihan-soal|harga|tentang|kontak|kebijakan-editorial|redaksi|privasi|syarat|peta-situs)/:subpath*',
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=14400, stale-while-revalidate=86400',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=14400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/:path(blog|kamus|tools|latihan-soal|harga|tentang|kontak|kebijakan-editorial|redaksi|privasi|syarat|peta-situs)',
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=14400, stale-while-revalidate=86400',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=14400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/',
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=86400',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/feed.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=86400',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      // 2. AUTH, USER PORTAL & API (Strict No-Store Bypass to protect dynamic user session)
      {
        source: '/latihan-soal/buat',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/latihan-soal/rekap/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/k/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/:path(admin|akun|guru|api|masuk|daftar)/:subpath*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/:path(admin|akun|guru|masuk|daftar)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
