import { getAllKamusMeta, type KamusMetaEntry } from '@/lib/kamus-meta';
import KamusHubClient, { type EnrichedKamusEntry } from './KamusHubClient';

export const metadata = {
  title: 'Kamus & Glosarium Belajar Siswa',
  description:
    'Glosarium lengkap definisi istilah pelajaran SD, SMP, SMA di Indonesia. Cari istilah berdasarkan mata pelajaran dan pahami konsepnya dengan mudah.',
  alternates: {
    canonical: '/kamus',
  },
  openGraph: {
    title: 'Kamus & Glosarium Belajar Siswa | TugasMu',
    description: 'Glosarium lengkap istilah pelajaran sekolah di Indonesia.',
    url: '/kamus',
    type: 'website',
    images: [
      {
        url: '/api/og?title=Kamus%20%26%20Glosarium%20Pelajaran&category=Glosarium',
        width: 1200,
        height: 630,
        alt: 'Kamus TugasMu',
      },
    ],
  },
};

function classifySubject(entry: KamusMetaEntry): string {
  const txt = `${entry.slug} ${entry.title} ${entry.description}`.toLowerCase();

  if (
    /(kurikulum|asesmen|modul-ajar|capaian-pembelajaran|alur-tujuan|taksonomi-bloom|diferensiasi|profil-pelajar|kriteria-ketercapaian|item-response|daya-pembeda|tingkat-kesukaran)/.test(
      txt
    )
  ) {
    return 'Kurikulum & Asesmen';
  }
  if (
    /(aljabar|aritmetika|bilangan|fungsi-komposisi|logaritma|matriks|modus-ponens|modus-tollens|pecahan|penalaran-deduktif|penalaran-induktif|persamaan|probabilitas|rata-rata|silogisme|statistika|sudut-sehadap|pythagoras|trigonometri)/.test(
      txt
    )
  ) {
    return 'Matematika & Logika';
  }
  if (
    /(dna|efek-doppler|ekosistem|energi-kinetik|enzim|fotosintesis|gaya-gravitasi|archimedes|kekekalan-energi|hukum-newton|kovalen|klorofil|larutan|litosfer|meiosis|mitokondria|osmosis|derajat-keasaman|reaksi-redoks|stoikiometri|tabel-periodik|hidrostatis)/.test(
      txt
    )
  ) {
    return 'Sains (IPA)';
  }
  if (
    /(anomi|biaya-peluang|elastisitas|permintaan|penawaran|inflasi|interaksi-sosial|kebijakan-fiskal|konflik-sosial|mobilitas-sosial|pancasila|produk-domestik|sosialisasi|stratifikasi)/.test(
      txt
    )
  ) {
    return 'Ekonomi & Sosial';
  }
  return 'Bahasa & Sastra';
}

export default function KamusIndexPage() {
  const rawEntries = getAllKamusMeta();
  const enrichedEntries: EnrichedKamusEntry[] = rawEntries.map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    description: entry.description,
    subject: classifySubject(entry),
  }));

  const definedTermSetSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Kamus & Glosarium Belajar TugasMu',
    description: 'Glosarium istilah edukasi kurikulum sekolah dasar dan menengah di Indonesia.',
    url: 'https://tugasmu.com/kamus',
    hasDefinedTerm: rawEntries.map((entry) => ({
      '@type': 'DefinedTerm',
      name: entry.title,
      description: entry.description,
      url: `https://tugasmu.com/kamus/${entry.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }}
      />
      <KamusHubClient entries={enrichedEntries} />
    </>
  );
}
