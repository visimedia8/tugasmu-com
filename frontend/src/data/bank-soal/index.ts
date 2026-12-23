import type { BankSoalJenjangInfo, BankSoalPack, JenjangSlug } from './types';
import { SD_PACKS } from './sd';
import { SMP_PACKS } from './smp';
import { SMA_PACKS } from './sma';
import { SMK_MADRASAH_PACKS } from './smk-madrasah';

export * from './types';

export const BANK_SOAL_JENJANG: BankSoalJenjangInfo[] = [
  {
    slug: 'sd',
    label: 'SD',
    fullName: 'Sekolah Dasar (SD / MI)',
    kelasRange: 'Kelas 4–6',
    description:
      'Latihan soal Matematika, IPA, dan Bahasa Indonesia tingkat SD dengan bahasa ramah anak, cocok untuk pendampingan orang tua maupun persiapan PTS/PAS.',
    seoTitle: 'Bank Soal Latihan SD (Kelas 4–6) & Pembahasan Lengkap | TugasMu',
    seoDescription:
      'Kumpulan soal latihan SD interaktif lengkap kunci jawaban dan pembahasan mudah dipahami untuk persiapan ulangan harian, PTS, dan PAS.',
  },
  {
    slug: 'smp',
    label: 'SMP',
    fullName: 'Sekolah Menengah Pertama (SMP / MTs)',
    kelasRange: 'Kelas 7–9',
    description:
      'Paket soal latihan SMP Kurikulum Merdeka mencakup Aljabar, Pythagoras, Sistem Pencernaan, Teks Eksposisi, hingga Simple Present Tense.',
    seoTitle: 'Bank Soal Latihan SMP (Kelas 7–9) & Kunci Jawaban | TugasMu',
    seoDescription:
      'Kerjakan soal latihan SMP interaktif online lengkap dengan pembahasan langkah demi langkah dan kisi-kisi indikator sesuai Kurikulum Merdeka.',
  },
  {
    slug: 'sma',
    label: 'SMA',
    fullName: 'Sekolah Menengah Atas (SMA / MA)',
    kelasRange: 'Kelas 10–12',
    description:
      'Latihan soal SMA dengan 5 opsi (A–E) mencakup Persamaan Kuadrat, Ikatan Kimia, Turunan Fungsi, Barisan & Deret, dan Passive Voice.',
    seoTitle: 'Bank Soal Latihan SMA (Kelas 10–12) A–E & Pembahasan | TugasMu',
    seoDescription:
      'Bank soal latihan SMA interaktif dengan 5 pilihan jawaban A-E, pembahasan mendalam, dan opsi buat ulang soal otomatis pakai AI.',
  },
  {
    slug: 'smk',
    label: 'SMK',
    fullName: 'Sekolah Menengah Kejuruan (SMK / MAK)',
    kelasRange: 'Kelas 10–12',
    description:
      'Soal latihan produktif dan kejuruan SMK untuk jurusan Akuntansi (jurnal umum) serta Teknik Komputer dan Jaringan (jaringan dasar TKJ).',
    seoTitle: 'Bank Soal Latihan SMK Kejuruan & Pembahasan Praktis | TugasMu',
    seoDescription:
      'Latihan soal kejuruan SMK interaktif lengkap kunci jawaban dan pembahasan untuk Akuntansi dan TKJ sesuai kebutuhan dunia industri.',
  },
  {
    slug: 'madrasah',
    label: 'Madrasah',
    fullName: 'Madrasah & Pesantren (MTs / MA / Diniyah)',
    kelasRange: 'Tingkat Dasar–Menengah',
    description:
      'Kumpulan soal latihan khas Madrasah dan Pesantren meliputi Ilmu Tajwid (Nun Mati & Tanwin) serta dasar Ilmu Nahwu (Mubtada & Khobar).',
    seoTitle: 'Bank Soal Latihan Madrasah (Tajwid & Nahwu) | TugasMu',
    seoDescription:
      'Kerjakan latihan soal Madrasah interaktif tentang Tajwid nun mati dan tanwin serta Nahwu mubtada khobar lengkap dengan pembahasan.',
  },
];

export const BANK_SOAL_PACKS: BankSoalPack[] = [
  ...SD_PACKS,
  ...SMP_PACKS,
  ...SMA_PACKS,
  ...SMK_MADRASAH_PACKS,
];

export function getJenjangInfo(slug: string): BankSoalJenjangInfo | undefined {
  return BANK_SOAL_JENJANG.find((j) => j.slug === slug);
}

export function getPacksByJenjang(jenjang: JenjangSlug): BankSoalPack[] {
  return BANK_SOAL_PACKS.filter((p) => p.jenjang === jenjang);
}

export function getPackBySlug(jenjang: string, slug: string): BankSoalPack | undefined {
  return BANK_SOAL_PACKS.find((p) => p.jenjang === jenjang && p.slug === slug);
}
