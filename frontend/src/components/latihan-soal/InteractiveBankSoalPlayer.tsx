'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, XCircle, RotateCcw, Sparkles } from 'lucide-react';
import type { BankSoalPack } from '@/data/bank-soal/types';

export default function InteractiveBankSoalPlayer({ pack }: { pack: BankSoalPack }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(selected).length;
  const correctCount = pack.questions.filter(
    (q) => (selected[q.no] || '').toUpperCase() === q.answer.toUpperCase()
  ).length;
  const scorePct = Math.round((correctCount / pack.questions.length) * 100);

  const handleDuplicateToStudio = () => {
    try {
      sessionStorage.setItem(
        'tugasmu_quiz_draft',
        JSON.stringify({
          title: `${pack.h1} (Versi Edit)`,
          filter: {
            jenjang: pack.jenjangLabel,
            kelas: pack.kelas,
            kurikulum: pack.kurikulum.toLowerCase().includes('madrasah') ? 'merdeka' : 'merdeka',
            mata_pelajaran: pack.mapel,
          },
          pov: 'guru',
          structured: {
            questions: pack.questions,
            kisi_kisi: [],
          },
        })
      );
      router.push('/latihan-soal/buat');
    } catch {
      router.push('/latihan-soal/buat');
    }
  };

  return (
    <section className="space-y-6 my-8">
      <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Kuis Interaktif · {pack.questions.length} Soal Pilihan Ganda
          </span>
          <p className="text-sm text-slate-600 mt-0.5">
            Terjawab: <strong>{answeredCount}</strong> / {pack.questions.length} soal
          </p>
        </div>
        <button
          type="button"
          onClick={handleDuplicateToStudio}
          className="px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-brand-lime" /> Duplikat &amp; Edit di Studio
        </button>
      </div>

      {submitted && (
        <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Hasil Latihanmu</p>
            <p className="text-3xl font-heading font-bold text-emerald-950 mt-0.5">
              Nilai: {scorePct} ({correctCount}/{pack.questions.length} benar)
            </p>
            <p className="text-sm text-emerald-800 mt-1">
              {scorePct >= 80
                ? 'Mantap! Pemahamanmu sudah kuat.'
                : scorePct >= 60
                ? 'Bagus, cek pembahasan nomor yang keliru biar makin mantap.'
                : 'Yuk pelajari pembahasannya di bawah lalu coba ulangi.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelected({});
              setSubmitted(false);
            }}
            className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-900 text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-emerald-100"
          >
            <RotateCcw className="w-4 h-4" /> Ulangi Latihan
          </button>
        </div>
      )}

      <div className="space-y-4">
        {pack.questions.map((q) => {
          const userAns = selected[q.no] || '';
          const isCorrect = userAns.toUpperCase() === q.answer.toUpperCase();
          return (
            <div
              key={q.no}
              className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-slate-900 leading-relaxed text-sm md:text-base">
                  {q.no}. {q.question}
                </p>
                {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                {submitted && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
              </div>

              <div className="space-y-2">
                {Object.entries(q.options).map(([optKey, optText]) => {
                  const isPicked = userAns === optKey;
                  const isAnswer = optKey.toUpperCase() === q.answer.toUpperCase();
                  let style = 'bg-slate-50/70 border-slate-200 hover:border-brand-navy/40 text-slate-800';
                  if (submitted) {
                    if (isAnswer) {
                      style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                    } else if (isPicked && !isAnswer) {
                      style = 'bg-red-50 border-red-400 text-red-900';
                    } else {
                      style = 'bg-white border-slate-200 text-slate-500';
                    }
                  } else if (isPicked) {
                    style = 'bg-sky-50 border-brand-navy text-brand-navy font-semibold';
                  }

                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelected((prev) => ({ ...prev, [q.no]: optKey }))}
                      className={`w-full min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-all flex items-start gap-3 ${style}`}
                    >
                      <span className="font-bold shrink-0">{optKey}.</span>
                      <span>{optText}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 text-sm text-slate-700">
                  <p className="font-bold text-amber-950 mb-1">Kunci Jawaban: {q.answer}</p>
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-md transition-colors"
        >
          Periksa Jawaban &amp; Lihat Pembahasan
        </button>
      )}
    </section>
  );
}
