import { getAllPostsMeta } from '@/lib/mdx-meta';

export const dynamic = 'force-static';

export async function GET() {
  const baseUrl = 'https://tugasmu.com';
  const posts = getAllPostsMeta().slice(0, 50);

  const itemsXml = posts
    .map((post) => {
      const postUrl = `${baseUrl}/blog/${post.kategori}/${post.slug}`;
      const pubDate = new Date(post.date || '2026-11-01T00:00:00.000Z').toUTCString();
      const cleanTitle = (post.title || '').replace(/]]>/g, ']]&gt;');
      const cleanDesc = (post.description || '').replace(/]]>/g, ']]&gt;');

      return `    <item>
      <title><![CDATA[${cleanTitle}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${cleanDesc}]]></description>
      <category>${post.kategori}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('\n');

  const latestPostDate = posts[0]?.date
    ? new Date(posts[0].date).toUTCString()
    : 'Mon, 14 Dec 2026 00:00:00 GMT';

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog Edukasi TugasMu</title>
    <link>${baseUrl}/blog</link>
    <description>Kumpulan panduan belajar, materi pelajaran Kurikulum Merdeka, rumus eksakta, dan tips belajar siswa Indonesia.</description>
    <language>id-ID</language>
    <lastBuildDate>${latestPostDate}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
    },
  });
}
