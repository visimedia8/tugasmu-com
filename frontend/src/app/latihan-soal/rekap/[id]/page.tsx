import type { Metadata } from 'next';
import RekapClient from './RekapClient';

export const metadata: Metadata = {
  title: 'Rekap Nilai Kuis | TugasMu',
  description: 'Ringkasan nilai peserta dan analisis kesulitan soal.',
  robots: { index: false, follow: false },
};

export default function RekapPage({ params }: { params: { id: string } }) {
  return <RekapClient quizId={params.id} />;
}
