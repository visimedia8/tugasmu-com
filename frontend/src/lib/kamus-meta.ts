import kamusMetaData from './generated-kamus-meta.json';

export type KamusMetaEntry = {
  slug: string;
  title: string;
  description: string;
  kategori: string;
  date: string;
};

export function getAllKamusMeta(): KamusMetaEntry[] {
  return [...(kamusMetaData as KamusMetaEntry[])].sort((a, b) => a.title.localeCompare(b.title));
}
