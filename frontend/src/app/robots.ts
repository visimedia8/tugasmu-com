import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Bingbot', 'Mediapartners-Google'],
        allow: ['/', '/api/og'],
        disallow: ['/api/', '/admin/', '/akun/', '/s/', '/k/', '/latihan-soal/rekap/', '/*?*'],
      },
      {
        userAgent: '*',
        allow: ['/', '/api/og'],
        disallow: ['/api/', '/admin/', '/akun/', '/s/', '/k/', '/latihan-soal/rekap/', '/*?*'],
      },
      {
        userAgent: [
          'Bytespider',
          'GPTBot',
          'OAI-SearchBot',
          'CCBot',
          'ClaudeBot',
          'anthropic-ai',
          'Amazonbot',
          'Amzn-SearchBot',
          'PetalBot',
          'SemrushBot',
          'AhrefsBot',
          'DotBot',
          'meta-webindexer',
          'Reflectionbot',
          'PerplexityBot',
          'Applebot-Extended',
          'YouBot',
        ],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://tugasmu.com/sitemap.xml',
  };
}
