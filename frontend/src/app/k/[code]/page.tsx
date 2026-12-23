import type { Metadata } from 'next';
import QuizPlayerClient from './QuizPlayerClient';

export const metadata: Metadata = {
  title: 'Kerjakan Kuis Latihan | TugasMu',
  description: 'Halaman pengerjaan kuis latihan interaktif TugasMu.',
  robots: { index: false, follow: false },
};

export default function QuizPlayPage({ params }: { params: { code: string } }) {
  return <QuizPlayerClient code={params.code} />;
}
