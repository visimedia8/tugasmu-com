'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Clock, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

const apiBase = process.env.NEXT_PUBLIC_API_URL || 'https://tugasmu-api.johananggo.workers.dev';

interface PlayQuestion {
  no: number;
  type: 'pilgan' | 'essay';
  question: string;
  options?: Record<string, string>;
}

interface PlayQuizData {
  id: string;
  short_code: string;
  title: string;
  jenjang: string;
  kelas: string | null;
  mata_pelajaran: string | null;
  settings: {
    exam_mode: boolean;
    shuffle: boolean;
    time_limit_min: number;
    show_answers_after: boolean;
    school_header: string;
  };
  questions: PlayQuestion[];
}

interface ReviewItem {
  no: number;
  question: string;
  type: 'pilgan' | 'essay';
  user_answer: string;
  correct_answer: string;
  is_correct: boolean | null;
  explanation: string;
}

interface SubmitResult {
  attempt_id: string;
  score: number;
  max_score: number;
  percentage: number;
  show_answers_after: boolean;
  review: ReviewItem[] | null;
}

export default function QuizPlayerClient({ code }: { code: string }) {
  const [quiz, setQuiz] = useState<PlayQuizData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [started, setStarted] = useState(false);
  const [name, setName] = useState('');
  const [kelas, setKelas] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${apiBase}/api/quizzes/play/${encodeURIComponent(code.toUpperCase())}`);
        const json = await res.json();
        if (!active) return;
        if (!res.ok || !json.success) {
          setError(json.message || 'Kuis tidak ditemukan atau sudah ditutup.');
          return;
        }
        const data = json.data as PlayQuizData;
        if (data.settings.shuffle) {
          data.questions = [...data.questions].sort(() => Math.random() - 0.5);
        }
        setQuiz(data);
        if (data.settings.time_limit_min > 0) {
          setTimeLeft(data.settings.time_limit_min * 60);
        }
      } catch {
        if (active) setError('Gagal memuat kuis. Periksa koneksi internetmu.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [code]);

  const handleSubmit = async () => {
    if (!quiz || submitting || result) return;
    setSubmitting(true);
    setError('');
    const elapsedSec = startTimeRef.current
      ? Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000))
      : 0;
    try {
      const res = await fetch(`${apiBase}/api/quizzes/play/${encodeURIComponent(code.toUpperCase())}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participant_name: name.trim() || 'Peserta',
          participant_class: kelas.trim(),
          answers,
          duration_sec: elapsedSec,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || 'Gagal mengirim jawaban.');
        return;
      }
      setResult(json.data as SubmitResult);
    } catch {
      setError('Gagal terhubung ke server saat mengirim jawaban.');
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!started || result || !quiz?.settings.time_limit_min) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, result, quiz?.settings.time_limit_min]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-[60dvh] flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-brand-navy border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-slate-600">Memuat soal kuis...</p>
        </div>
      </div>
    );
  }

  if (error && !quiz) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center space-y-4">
        <h1 className="text-2xl font-heading font-bold text-slate-900">Kuis Tidak Tersedia</h1>
        <p className="text-slate-600 text-sm">{error}</p>
        <Link
          href="/latihan-soal"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-navy text-white text-sm font-semibold"
        >
          Lihat Bank Soal Publik <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  if (!quiz) return null;

  // Screen 1: Pre-start identity form
  if (!started) {
    return (
      <div className="max-w-xl mx-auto py-10 md:py-16 px-4">
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
          <div>
            {quiz.settings.school_header && (
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1">
                {quiz.settings.school_header}
              </p>
            )}
            <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-brand-lime text-brand-navy mb-3">
              Kode: {quiz.short_code}
            </span>
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-slate-900 leading-tight">
              {quiz.title}
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              {quiz.jenjang} {quiz.kelas ? `Kelas ${quiz.kelas}` : ''} · {quiz.mata_pelajaran || 'Umum'} ·{' '}
              <strong>{quiz.questions.length} Soal</strong>
              {quiz.settings.time_limit_min > 0 && ` · Waktu ${quiz.settings.time_limit_min} Menit`}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) {
                setError('Masukkan nama lengkapmu dulu ya.');
                return;
              }
              setError('');
              startTimeRef.current = Date.now();
              setStarted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-brand-navy/20"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Kelas / Sekolah (Opsional)
              </label>
              <input
                type="text"
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                placeholder="Contoh: VIII-A"
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-brand-navy/20"
              />
            </div>
            {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
            <button
              type="submit"
              className="w-full h-12 rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              Mulai Kerjakan Kuis <ArrowRight className="w-4 h-4 text-brand-lime" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Screen 3: Results
  if (result) {
    return (
      <div className="max-w-3xl mx-auto py-8 md:py-12 px-4 space-y-6">
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm text-center space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
            Jawaban Terkirim
          </span>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-slate-900">
            Hebat, {name}!
          </h1>
          {result.max_score > 0 ? (
            <div className="py-3">
              <p className="text-5xl font-heading font-black text-brand-navy">{result.percentage}</p>
              <p className="text-sm text-slate-600 mt-1">
                Skor Pilgan: <strong>{result.score}</strong> benar dari <strong>{result.max_score}</strong> soal
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-600">Jawaban uraian kamu sudah direkam untuk dinilai pengajar.</p>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold flex items-center gap-1.5 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" /> Kerjakan Ulang
            </button>
            <Link
              href="/latihan-soal/buat"
              className="px-5 py-2.5 rounded-xl bg-brand-navy text-white text-sm font-semibold flex items-center gap-1.5"
            >
              Buat Soal Latihan Sendiri →
            </Link>
          </div>
        </div>

        {result.review && (
          <div className="space-y-4">
            <h2 className="text-xl font-heading font-bold text-slate-900">Pembahasan Jawaban</h2>
            {result.review.map((item) => (
              <div
                key={item.no}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-slate-900 text-sm md:text-base">
                    {item.no}. {item.question}
                  </p>
                  {item.is_correct === true && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {item.is_correct === false && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  Jawabanmu: <strong>{item.user_answer || '(kosong)'}</strong> · Kunci:{' '}
                  <strong className="text-emerald-700">{item.correct_answer}</strong>
                </p>
                {item.explanation && (
                  <p className="text-xs sm:text-sm text-slate-700 bg-amber-50/70 border border-amber-200/80 rounded-xl p-3">
                    {item.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Screen 2: Active Quiz Player
  const answeredCount = Object.keys(answers).filter((k) => answers[k]?.trim()).length;

  return (
    <div className="max-w-3xl mx-auto py-6 md:py-10 px-4 space-y-6">
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-heading font-bold text-slate-900 text-sm sm:text-base truncate max-w-[260px] sm:max-w-md">
            {quiz.title}
          </p>
          <p className="text-xs text-slate-500">
            {name} · Terjawab {answeredCount}/{quiz.questions.length}
          </p>
        </div>
        {quiz.settings.time_limit_min > 0 && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-sm font-bold ${
              timeLeft < 60 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-800'
            }`}
          >
            <Clock className="w-4 h-4" /> {formatTimer(timeLeft)}
          </span>
        )}
      </div>

      <div className="space-y-4">
        {quiz.questions.map((q, idx) => {
          const key = String(q.no || idx + 1);
          const selected = answers[key] || '';
          return (
            <div key={key} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <p className="font-semibold text-slate-900 leading-relaxed text-sm md:text-base">
                {idx + 1}. {q.question}
              </p>
              {q.type === 'pilgan' && q.options ? (
                <div className="space-y-2">
                  {Object.entries(q.options).map(([optKey, optText]) => {
                    const isSelected = selected === optKey;
                    return (
                      <button
                        key={optKey}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [key]: optKey }))}
                        className={`w-full min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-sky-50 border-brand-navy text-brand-navy font-semibold'
                            : 'bg-white border-slate-200 hover:border-slate-400 text-slate-700'
                        }`}
                      >
                        <span className="font-bold shrink-0">{optKey}.</span>
                        <span>{optText}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  rows={3}
                  value={selected}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [key]: e.target.value }))}
                  placeholder="Tulis jawaban uraianmu di sini..."
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              )}
            </div>
          );
        })}
      </div>

      {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

      <button
        type="button"
        disabled={submitting}
        onClick={handleSubmit}
        className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-md disabled:opacity-60"
      >
        {submitting ? 'Mengirim Jawaban...' : 'Kirim Jawaban & Lihat Hasil'}
      </button>
    </div>
  );
}
