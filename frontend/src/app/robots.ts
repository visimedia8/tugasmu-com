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
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'ClaudeBot',
          'anthropic-ai',
          'PerplexityBot',
          'YouBot',
          'Applebot-Extended',
          'Google-Extended',
        ],
        allow: ['/', '/llms.txt', '/api/og'],
        disallow: ['/api/', '/admin/', '/akun/', '/s/', '/k/', '/latihan-soal/rekap/', '/*?*'],
      },
      {
        userAgent: [
          'Bytespider',
          'CCBot',
          'Amazonbot',
          'Amzn-SearchBot',
          'PetalBot',
          'SemrushBot',
          'AhrefsBot',
          'DotBot',
          'meta-webindexer',
          'Reflectionbot',
        ],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://tugasmu.com/sitemap.xml',
  };
}
