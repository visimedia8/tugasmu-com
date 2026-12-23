export type JenjangSlug = 'sd' | 'smp' | 'sma' | 'smk' | 'madrasah';

export interface BankSoalJenjangInfo {
  slug: JenjangSlug;
  label: string;
  fullName: string;
  kelasRange: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export interface BankSoalQuestion {
  no: number;
  type: 'pilgan';
  question: string;
  options: Record<string, string>;
  answer: string;
  explanation: string;
}

export interface BankSoalProseSection {
  heading: string;
  paragraphs: string[];
}

export interface BankSoalSummaryRow {
  indikator: string;
  konsep: string;
  level: string;
}

export interface BankSoalFaq {
  question: string;
  answer: string;
}

export interface BankSoalPack {
  slug: string;
  jenjang: JenjangSlug;
  jenjangLabel: string;
  kelas: string;
  mapel: string;
  kurikulum: string;
  h1: string;
  title: string;
  description: string;
  targetKeyword: string;
  directAnswer: string;
  proseSections: BankSoalProseSection[];
  tableIntro: string;
  summaryTable: BankSoalSummaryRow[];
  questions: BankSoalQuestion[];
  faqs: BankSoalFaq[];
  relatedKamusSlugs: Array<{ slug: string; label: string }>;
  relatedBlogCategory: string;
  relatedBlogLabel: string;
  updatedAt: string;
}
