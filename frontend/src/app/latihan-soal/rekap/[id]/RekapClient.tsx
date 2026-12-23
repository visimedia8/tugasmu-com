'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Download, ArrowLeft, Users, Award, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import UsageLimitModal from '@/components/shared/UsageLimitModal';

const apiBase = process.env.NEXT_PUBLIC_API_URL || 'https://tugasmu-api.johananggo.workers.dev';

interface RekapData {
  quiz: {
    id: string;
    short_code: string;
    title: string;
    jenjang: string;
    kelas: string | null;
    mata_pelajaran: string | null;
    play_count: number;
  };
  summary: {
    total_attempts: number;
    average_pct: number;
    highest_pct: number;
    lowest_pct: number;
  };
  question_stats: Array<{
    no: number;
    question: string;
    correct_answer: string;
    correct_count: number;
    wrong_count: number;
    accuracy_pct: number;
  }>;
  attempts: Array<{
    id: string;
    participant_name: string;
    participant_class: string;
    score: number;
    max_score: number;
    percentage: number;
    duration_sec: number;
    submitted_at: string;
  }>;
  can_export_csv: boolean;
}

export default function RekapClient({ quizId }: { quizId: string }) {
  const { data: session, status } = useSession();
  const [data, setData] = useState<RekapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      setLoading(false);
      setError('Silakan login untuk melihat rekap nilai paket soalmu.');
      return;
    }

    (async () => {
      try {
        const tokenRes = await fetch('/api/auth/token');
        const tokenData = await tokenRes.json();
        const res = await fetch(`${apiBase}/api/quizzes/${encodeURIComponent(quizId)}/attempts`, {
          headers: { Authorization: `Bearer ${tokenData.token}` },
        });
        const json = await res.json();
        if (!res.ok || !json.success) {
          setError(json.message || 'Gagal memuat rekap nilai.');
          return;
        }
        setData(json.data as RekapData);
      } catch {
        setError('Terjadi kesalahan saat mengambil data rekap.');
      } finally {
        setLoading(false);
      }
    })();
  }, [session, status, quizId]);

  const handleExportCsv = () => {
    if (!data) return;
    if (!data.can_export_csv) {
      setShowUpgrade(true);
      return;
    }
    const header = ['Nama Peserta', 'Kelas', 'Benar', 'Total Soal', 'Nilai (%)', 'Durasi (detik)', 'Waktu Submit'];
    const rows = data.attempts.map((a) => [
      `"${a.participant_name.replace(/"/g, '""')}"`,
      `"${a.participant_class.replace(/"/g, '""')}"`,
      a.score,
      a.max_score,
      a.percentage,
      a.duration_sec,
      `"${a.submitted_at}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-${data.quiz.short_code}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyLink = async () => {
    if (!data) return;
    await navigator.clipboard.writeText(`https://tugasmu.com/k/${data.quiz.short_code}`);
    setCopied(true);
    toast.success('Link kuis disalin!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center text-slate-600 text-sm">
        Memuat rekap nilai...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center space-y-4">
        <h1 className="text-2xl font-heading font-bold text-slate-900">Rekap Nilai</h1>
        <p className="text-sm text-slate-600">{error || 'Data tidak ditemukan.'}</p>
        <Link
          href="/akun"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-navy text-white text-sm font-semibold"
        >
          Kembali ke Akun
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 md:py-12 px-4 space-y-8">
      <UsageLimitModal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        userTier="free"
        customTitle="Export CSV Khusus Paket Pro & Guru"
        customMessage="Upgrade ke paket Pro Pelajar (Rp29rb) atau Pro Guru (Rp99rb) untuk mengunduh rekap nilai ke Excel/CSV."
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/akun"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-brand-navy mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Akun
          </Link>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-slate-900">
            Rekap Nilai: {data.quiz.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Kode Kuis: <strong className="font-mono">{data.quiz.short_code}</strong> · {data.quiz.jenjang}{' '}
            {data.quiz.kelas ? `Kelas ${data.quiz.kelas}` : ''} · {data.quiz.mata_pelajaran || 'Umum'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Disalin' : 'Salin Link Kuis'}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 text-brand-lime" />
            Export CSV {!data.can_export_csv && '(Pro)'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold mb-1">
            <Users className="w-4 h-4" /> Total Peserta
          </div>
          <p className="text-3xl font-heading font-bold text-slate-900">{data.summary.total_attempts}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold mb-1">
            <Award className="w-4 h-4" /> Rata-Rata
          </div>
          <p className="text-3xl font-heading font-bold text-brand-navy">{data.summary.average_pct}%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-semibold mb-1">Nilai Tertinggi</p>
          <p className="text-3xl font-heading font-bold text-emerald-600">{data.summary.highest_pct}%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-semibold mb-1">Nilai Terendah</p>
          <p className="text-3xl font-heading font-bold text-amber-600">{data.summary.lowest_pct}%</p>
        </div>
      </div>

      {/* Question Difficulty Breakdown */}
      {data.question_stats.length > 0 && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
          <h2 className="text-lg font-heading font-bold text-slate-900 mb-4">
            Analisis Akurasi Per Soal
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="p-3 border-b">No</th>
                  <th className="p-3 border-b">Pertanyaan</th>
                  <th className="p-3 border-b">Benar / Salah</th>
                  <th className="p-3 border-b">Akurasi</th>
                </tr>
              </thead>
              <tbody>
                {data.question_stats.map((q) => (
                  <tr key={q.no} className="border-b last:border-b-0">
                    <td className="p-3 font-bold">{q.no}</td>
                    <td className="p-3 text-slate-700 max-w-md truncate">{q.question}</td>
                    <td className="p-3 text-slate-600">
                      <span className="text-emerald-700 font-semibold">{q.correct_count}</span> /{' '}
                      <span className="text-red-600 font-semibold">{q.wrong_count}</span>
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          q.accuracy_pct < 50
                            ? 'bg-red-100 text-red-700'
                            : q.accuracy_pct < 75
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {q.accuracy_pct}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Participant Score Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
        <h2 className="text-lg font-heading font-bold text-slate-900 mb-4">
          Daftar Nilai Peserta ({data.attempts.length})
        </h2>
        {data.attempts.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Belum ada peserta yang mengerjakan. Bagikan link{' '}
            <strong className="font-mono">tugasmu.com/k/{data.quiz.short_code}</strong> ke grup WhatsApp kelas!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="p-3 border-b">Nama</th>
                  <th className="p-3 border-b">Kelas</th>
                  <th className="p-3 border-b">Skor</th>
                  <th className="p-3 border-b">Nilai</th>
                  <th className="p-3 border-b">Durasi</th>
                </tr>
              </thead>
              <tbody>
                {data.attempts.map((a) => (
                  <tr key={a.id} className="border-b last:border-b-0">
                    <td className="p-3 font-semibold text-slate-900">{a.participant_name}</td>
                    <td className="p-3 text-slate-600">{a.participant_class}</td>
                    <td className="p-3 text-slate-600">
                      {a.score} / {a.max_score}
                    </td>
                    <td className="p-3 font-bold text-brand-navy">{a.percentage}%</td>
                    <td className="p-3 text-slate-500">{Math.max(1, Math.round(a.duration_sec / 60))} mnt</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
