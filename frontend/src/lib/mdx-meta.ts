import postsMetaData from './generated-posts-meta.json';

export type BlogPostMeta = {
  slug: string;
  kategori: string;
  title: string;
  description: string;
  date: string;
  draft: boolean;
};

export function getAllPostsMeta(): BlogPostMeta[] {
  return (postsMetaData as BlogPostMeta[])
    .filter((post) => {
      if (process.env.NODE_ENV === 'production') {
        if (post.draft) return false;
        if (new Date(post.date) > new Date()) return false;
      }
      return true;
    })
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
}

export function getPostsMetaByCategory(kategori: string, limit: number = 3): BlogPostMeta[] {
  return getAllPostsMeta()
    .filter((p) => p.kategori === kategori)
    .slice(0, limit);
}

export function getAllCategories(): string[] {
  return Array.from(new Set((postsMetaData as BlogPostMeta[]).map((p) => p.kategori)));
}
