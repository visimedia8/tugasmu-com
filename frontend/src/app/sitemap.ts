import { MetadataRoute } from 'next';
import { getAllPostsMeta, getAllCategories } from '@/lib/mdx-meta';
import { getAllKamusMeta } from '@/lib/kamus-meta';
import { PSEO_SLUGS } from '@/lib/seo/pseo-slugs';
import { TOOLS } from '@/data/tools';
import { BANK_SOAL_JENJANG, BANK_SOAL_PACKS } from '@/data/bank-soal';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://tugasmu.com';
  const CORE_UPDATE_DATE = new Date('2026-12-14T00:00:00.000Z');
  const SPOKE_UPDATE_DATE = new Date('2026-12-14T00:00:00.000Z');

  // 1. Core Pages
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/tools`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/harga`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/kamus`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/tentang`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/redaksi`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/kebijakan-editorial`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/peta-situs`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/kontak`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privasi`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/syarat`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/guru`, lastModified: CORE_UPDATE_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/latihan-soal`, lastModified: new Date('2026-12-23T00:00:00.000Z'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/latihan-soal/buat`, lastModified: new Date('2026-12-23T00:00:00.000Z'), changeFrequency: 'weekly', priority: 0.9 },
  ];

  // 1b. Bank Soal Jenjang Hubs & Curated Spokes
  const bankSoalJenjangRoutes: MetadataRoute.Sitemap = BANK_SOAL_JENJANG.map((j) => ({
    url: `${baseUrl}/latihan-soal/${j.slug}`,
    lastModified: new Date('2026-12-23T00:00:00.000Z'),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const bankSoalPackRoutes: MetadataRoute.Sitemap = BANK_SOAL_PACKS.map((p) => ({
    url: `${baseUrl}/latihan-soal/${p.jenjang}/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // 2. Tool Hub Pages
  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    lastModified: CORE_UPDATE_DATE,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // 3. Category Hub Pages
  let categoryRoutes: MetadataRoute.Sitemap = [];
  try {
    const categories = getAllCategories();
    categoryRoutes = categories.map((cat) => ({
      url: `${baseUrl}/blog/${cat}`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));
  } catch (error) {
    console.error('Error generating category sitemap:', error);
  }

  // 4. Kamus Entries
  let kamusRoutes: MetadataRoute.Sitemap = [];
  try {
    const kamusEntries = getAllKamusMeta();
    kamusRoutes = kamusEntries.map((entry) => ({
      url: `${baseUrl}/kamus/${entry.slug}`,
      lastModified: new Date(entry.date || '2026-11-01T00:00:00.000Z'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));
  } catch (error) {
    console.error('Error generating kamus sitemap:', error);
  }

  // 5. Blog Articles
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = getAllPostsMeta();
    blogRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.kategori}/${post.slug}`,
      lastModified: new Date(post.date || '2026-11-01T00:00:00.000Z'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));
  } catch (error) {
    console.error('Error generating blog sitemap:', error);
  }

  // 6. PSEO Spokes
  const spokeRoutes: MetadataRoute.Sitemap = PSEO_SLUGS.map((item) => ({
    url: `${baseUrl}/tools/${item.toolId}/${item.slug}`,
    lastModified: SPOKE_UPDATE_DATE,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...coreRoutes,
    ...bankSoalJenjangRoutes,
    ...bankSoalPackRoutes,
    ...toolRoutes,
    ...categoryRoutes,
    ...kamusRoutes,
    ...blogRoutes,
    ...spokeRoutes,
  ];
}
