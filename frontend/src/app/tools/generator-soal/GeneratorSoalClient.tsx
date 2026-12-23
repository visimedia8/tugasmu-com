"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import FilterUniversal, { FilterState } from '@/components/tools/FilterUniversal';
import HasilOutput from '@/components/tools/HasilOutput';
import UsageLimitModal from '@/components/shared/UsageLimitModal';
import { useSession } from 'next-auth/react';

const apiBase = process.env.NEXT_PUBLIC_API_URL || "https://tugasmu-api.johananggo.workers.dev";

interface KisiItem {
  no: number;
  indikator: string;
  level_kognitif: string;
  bentuk: string;
}

interface QuestionItem {
  no: number;
  type: 'pilgan' | 'essay';
  question: string;
  options?: Record<string, string>;
  answer: string;
  explanation: string;
}

interface StructuredSoal {
  kisi_kisi?: KisiItem[];
  questions: QuestionItem[];
}

export default function GeneratorSoalClient() {
  const { data: session } = useSession();
  const router = useRouter();
  const [pov, setPov] = useState<'siswa' | 'guru'>('siswa');
  const [filter, setFilter] = useState<FilterState>({
    jenjang: '',
    kelas: '',
    kurikulum: 'merdeka',
    mata_pelajaran: '',
  });

  const [modeInput, setModeInput] = useState<'topik' | 'teks'>('topik');
  const [topik, setTopik] = useState('');
  const [sumberTeks, setSumberTeks] = useState('');
  const [tipeSoal, setTipeSoal] = useState('pilgan');
  const [tingkatKesulitan, setTingkatKesulitan] = useState<'mudah' | 'sedang' | 'hots'>('sedang');
  const [jumlahSoal, setJumlahSoal] = useState<number>(10);
  const [sertakanKisiKisi, setSertakanKisiKisi] = useState<boolean>(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [hasil, setHasil] = useState('');
  const [structured, setStructured] = useState<StructuredSoal | null>(null);
  const [error, setError] = useState('');
  const [showLimitModal, setShowLimitModal] = useState(false);

  // Output view state
  const [activeTab, setActiveTab] = useState<'kuis' | 'naskah' | 'teks'>('kuis');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [copiedAction, setCopiedAction] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'guru') {
        setPov('guru');
        setSertakanKisiKisi(true);
        setActiveTab('naskah');
      }
    }
  }, []);

  const handlePovChange = (nextPov: 'siswa' | 'guru') => {
    setPov(nextPov);
    if (nextPov === 'guru') {
      setSertakanKisiKisi(true);
      if (structured) setActiveTab('naskah');
    } else {
      setSertakanKisiKisi(false);
      if (structured) setActiveTab('kuis');
    }
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!filter.jenjang || !filter.kelas || !filter.mata_pelajaran) {
      setError('Mohon lengkapi pilihan jenjang, kelas, dan mata pelajaran.');
      return;
    }

    if (modeInput === 'topik' && !topik.trim()) {
      setError('Topik soal tidak boleh kosong.');
      return;
    }

    if (modeInput === 'teks' && sumberTeks.trim().length < 30) {
      setError('Tempelkan teks materi minimal 30 karakter agar AI bisa menyusun soal.');
      return;
    }

    setError('');
    setIsGenerating(true);
    setSelectedAnswers({});
    setQuizSubmitted(false);

    try {
      let token: string | null = null;
      if (session) {
        try {
          const tokenRes = await fetch('/api/auth/token');
          const tokenData = await tokenRes.json();
          token = tokenData.token;
        } catch (err) {
          console.error(err);
        }
      }

      const res = await fetch(`${apiBase}/api/tools/generator-soal`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ...filter,
          topik,
          tipe_soal: tipeSoal,
          mode_input: modeInput,
          sumber_teks: modeInput === 'teks' ? sumberTeks : '',
          tingkat_kesulitan: tingkatKesulitan,
          jumlah_soal: jumlahSoal,
          sertakan_kisi_kisi: sertakanKisiKisi,
          pov,
        }),
      });

      const data = await res.json();

      if (res.status === 429 && data.code === 'RATE_LIMITED') {
        setShowLimitModal(true);
        return;
      }

      if (!res.ok || !data.success) throw new Error(data.message);

      setHasil(data.data.hasil);
      const nextStructured: StructuredSoal | null = data.data.structured || null;
      setStructured(nextStructured);
      if (nextStructured) {
        setActiveTab(pov === 'guru' ? 'naskah' : 'kuis');
      }
    } catch (err: unknown) {
      setError((err as Error).message || 'Sistem sedang sibuk. Coba lagi dalam beberapa saat.');
    } finally {
      setIsGenerating(false);
    }
  };

  const buildQuestionsOnlyText = () => {
    if (!structured) return hasil;
    return structured.questions
      .map((q, idx) => {
        const num = q.no || idx + 1;
        const opts =
          q.type === 'pilgan' && q.options
            ? '\n' +
              Object.entries(q.options)
                .map(([k, v]) => `   ${k}. ${v}`)
                .join('\n')
            : '';
        return `${num}. ${q.question}${opts}`;
      })
      .join('\n\n');
  };

  const buildKeysOnlyText = () => {
    if (!structured) return '';
    return structured.questions
      .map((q, idx) => {
        const num = q.no || idx + 1;
        return `${num}. Jawaban: ${q.answer}\n   Pembahasan: ${q.explanation}`;
      })
      .join('\n\n');
  };

  const handleCopyCustom = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAction(label);
      setTimeout(() => setCopiedAction(''), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenInStudio = () => {
    if (!structured) return;
    try {
      sessionStorage.setItem(
        'tugasmu_quiz_draft',
        JSON.stringify({
          title:
            modeInput === 'topik' && topik.trim()
              ? `Latihan ${filter.mata_pelajaran} ${filter.jenjang}: ${topik.trim().slice(0, 60)}`
              : `Latihan ${filter.mata_pelajaran} ${filter.jenjang}`,
          filter,
          pov,
          structured,
        })
      );
      router.push('/latihan-soal/buat');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadWord = () => {
    if (!structured) return;
    const escapeHtml = (str: string) =>
      str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const kisiRows =
      structured.kisi_kisi && structured.kisi_kisi.length > 0
        ? `<h2>Kisi-Kisi Soal</h2>
           <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%;margin-bottom:20px;">
             <tr><th>No</th><th>Indikator</th><th>Level Kognitif</th><th>Bentuk</th></tr>
             ${structured.kisi_kisi
               .map(
                 (k) =>
                   `<tr><td>${k.no}</td><td>${escapeHtml(k.indikator)}</td><td>${escapeHtml(k.level_kognitif)}</td><td>${escapeHtml(k.bentuk)}</td></tr>`
               )
               .join('')}
           </table>`
        : '';

    const soalHtml = structured.questions
      .map((q, idx) => {
        const num = q.no || idx + 1;
        const optsHtml =
          q.type === 'pilgan' && q.options
            ? `<div style="margin-left:18px;margin-top:4px;">${Object.entries(q.options)
                .map(([k, v]) => `<div>${k}. ${escapeHtml(v)}</div>`)
                .join('')}</div>`
            : `<div style="margin-left:18px;margin-top:8px;color:#666;">[Ruang Jawaban Uraian]</div>`;
        return `<div style="margin-bottom:14px;"><strong>${num}. ${escapeHtml(q.question)}</strong>${optsHtml}</div>`;
      })
      .join('');

    const keysHtml = structured.questions
      .map((q, idx) => {
        const num = q.no || idx + 1;
        return `<div style="margin-bottom:8px;"><strong>${num}. ${escapeHtml(q.answer)}</strong><br/><span>${escapeHtml(q.explanation)}</span></div>`;
      })
      .join('');

    const docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Naskah Soal TugasMu</title></head><body style="font-family:Calibri,Arial,sans-serif;line-height:1.5;">
      <h1>Naskah Soal ${escapeHtml(filter.mata_pelajaran || '')} (${escapeHtml(filter.jenjang || '')} Kelas ${escapeHtml(filter.kelas || '')})</h1>
      <p>Topik: ${escapeHtml(modeInput === 'topik' ? topik : 'Materi Teks')} | Kurikulum: ${filter.kurikulum === 'merdeka' ? 'Kurikulum Merdeka' : 'K13'}</p>
      ${kisiRows}
      <h2>Naskah Soal</h2>
      ${soalHtml}
      <hr style="margin:24px 0;" />
      <h2>Kunci Jawaban &amp; Pembahasan</h2>
      ${keysHtml}
    </body></html>`;

    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `soal-${(filter.mata_pelajaran || 'tugasmu').toLowerCase().replace(/\s+/g, '-')}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const pilganQuestions = structured?.questions.filter((q) => q.type === 'pilgan') || [];
  const correctCount = pilganQuestions.filter(
    (q, idx) => (selectedAnswers[q.no || idx + 1] || '').toUpperCase() === q.answer.trim().charAt(0).toUpperCase()
  ).length;

  const isSubmitDisabled =
    isGenerating || (modeInput === 'topik' ? !topik.trim() : sumberTeks.trim().length < 30);

  return (
    <>
      <UsageLimitModal isOpen={showLimitModal} onClose={() => setShowLimitModal(false)} />
      <div>
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 mb-10">
          {/* POV Switcher: Siswa (Belajar) vs Guru (Mengajar) — Freemium Parity */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Pilih Mode Penggunaan
              </span>
              <p className="text-xs text-slate-500">
                Gratis &amp; kuota freemium sama untuk belajar mandiri maupun menyusun soal mengajar.
              </p>
            </div>
            <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/70 self-start">
              <button
                type="button"
                onClick={() => handlePovChange('siswa')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  pov === 'siswa'
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Mode Siswa (Kuis)
              </button>
              <button
                type="button"
                onClick={() => handlePovChange('guru')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  pov === 'guru'
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Mode Guru (Mengajar)
              </button>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="bg-white border rounded-2xl p-4 md:p-6 shadow-sm">
            <FilterUniversal value={filter} onChange={setFilter} disabled={isGenerating} />

            {/* Mode Input Toggle: Dari Topik vs Dari Teks Materi */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-bold text-slate-700">
                  Sumber Pembuatan Soal
                </label>
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setModeInput('topik')}
                    className={`px-3 py-1 rounded-md font-semibold transition-all ${
                      modeInput === 'topik' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Dari Topik
                  </button>
                  <button
                    type="button"
                    onClick={() => setModeInput('teks')}
                    className={`px-3 py-1 rounded-md font-semibold transition-all ${
                      modeInput === 'teks' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Dari Teks Materi
                  </button>
                </div>
              </div>

              {modeInput === 'topik' ? (
                <input
                  id="topik"
                  type="text"
                  className="w-full rounded-xl border-slate-300 border p-3 focus:ring-sky-500 focus:border-sky-500"
                  placeholder="Contoh: Sistem Pencernaan Manusia, Hukum Newton, Teks Eksposisi..."
                  value={topik}
                  onChange={(e) => setTopik(e.target.value)}
                  disabled={isGenerating}
                  required
                />
              ) : (
                <div>
                  <textarea
                    id="sumberTeks"
                    rows={5}
                    maxLength={8000}
                    className="w-full rounded-xl border-slate-300 border p-3 text-sm focus:ring-sky-500 focus:border-sky-500"
                    placeholder="Tempelkan ringkasan bab, artikel, atau catatan materi pelajaran di sini (minimal 30 karakter)..."
                    value={sumberTeks}
                    onChange={(e) => setSumberTeks(e.target.value)}
                    disabled={isGenerating}
                    required
                  />
                  <div className="text-right text-xs text-slate-400 mt-1">
                    {sumberTeks.length} / 8.000 karakter
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <div>
                <label htmlFor="tipeSoal" className="block text-sm font-bold text-slate-700 mb-2">
                  Tipe Soal
                </label>
                <select
                  id="tipeSoal"
                  className="w-full rounded-xl border-slate-300 border p-3 focus:ring-sky-500 focus:border-sky-500 bg-white text-sm"
                  value={tipeSoal}
                  onChange={(e) => setTipeSoal(e.target.value)}
                  disabled={isGenerating}
                >
                  <option value="pilgan">Pilihan Ganda</option>
                  <option value="essay">Essay / Uraian</option>
                  <option value="campuran">Campuran (PG + Essay)</option>
                </select>
              </div>

              <div>
                <label htmlFor="tingkatKesulitan" className="block text-sm font-bold text-slate-700 mb-2">
                  Tingkat Kesulitan
                </label>
                <select
                  id="tingkatKesulitan"
                  className="w-full rounded-xl border-slate-300 border p-3 focus:ring-sky-500 focus:border-sky-500 bg-white text-sm"
                  value={tingkatKesulitan}
                  onChange={(e) => setTingkatKesulitan(e.target.value as 'mudah' | 'sedang' | 'hots')}
                  disabled={isGenerating}
                >
                  <option value="mudah">Mudah (C1–C2 Dasar)</option>
                  <option value="sedang">Sedang (C3 Penerapan)</option>
                  <option value="hots">Sulit / HOTS (C4–C6 Analisis)</option>
                </select>
              </div>

              <div>
                <label htmlFor="jumlahSoal" className="block text-sm font-bold text-slate-700 mb-2">
                  Jumlah Soal
                </label>
                <select
                  id="jumlahSoal"
                  className="w-full rounded-xl border-slate-300 border p-3 focus:ring-sky-500 focus:border-sky-500 bg-white text-sm"
                  value={jumlahSoal}
                  onChange={(e) => setJumlahSoal(Number(e.target.value))}
                  disabled={isGenerating}
                >
                  <option value={5}>5 Soal</option>
                  <option value={10}>10 Soal</option>
                  <option value={15}>15 Soal</option>
                  <option value={20}>20 Soal</option>
                </select>
              </div>
            </div>

            {/* Opsi Kisi-Kisi (Visible di Mode Guru atau jika user centang) */}
            <label className="flex items-center gap-2.5 text-sm text-slate-700 mb-6 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={sertakanKisiKisi}
                onChange={(e) => setSertakanKisiKisi(e.target.checked)}
                disabled={isGenerating}
                className="w-4 h-4 rounded border-slate-300 text-brand-navy focus:ring-brand-navy"
              />
              <span>
                Sertakan <strong>Kisi-Kisi &amp; Level Kognitif (Taksonomi Bloom)</strong> — cocok untuk arsip guru
              </span>
            </label>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitDisabled}
              className="w-full h-14 rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-semibold text-base transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Menyusun Paket Soal...
                </>
              ) : pov === 'guru' ? (
                '📋 Buat Naskah Soal & Kisi-Kisi'
              ) : (
                '📝 Buat Soal Latihan'
              )}
            </button>
          </form>
        </div>

        {/* Dual-POV Output Tabs */}
        {structured && !isGenerating ? (
          <div className="space-y-6 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('kuis')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'kuis' ? 'bg-brand-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  🎯 Kuis Interaktif (Siswa)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('naskah')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'naskah' ? 'bg-brand-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  📄 Naskah &amp; Export (Guru)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('teks')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'teks' ? 'bg-brand-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  🔗 Teks Lengkap &amp; Bagikan
                </button>
              </div>
              <button
                type="button"
                onClick={handleOpenInStudio}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
              >
                💾 Simpan, Edit &amp; Bagikan Link Kuis →
              </button>
            </div>

            {activeTab === 'kuis' && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
                {quizSubmitted && pilganQuestions.length > 0 && (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Hasil Latihanmu</p>
                      <p className="text-2xl font-heading font-bold text-emerald-950">
                        Skor: {correctCount} / {pilganQuestions.length} ({Math.round((correctCount / pilganQuestions.length) * 100)}%)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAnswers({});
                        setQuizSubmitted(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-sm font-semibold hover:bg-emerald-100"
                    >
                      Ulangi Kuis
                    </button>
                  </div>
                )}

                {structured.questions.map((q, idx) => {
                  const qNum = q.no || idx + 1;
                  const userAns = selectedAnswers[qNum] || '';
                  const correctLetter = q.answer.trim().charAt(0).toUpperCase();

                  return (
                    <div key={qNum} className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/40">
                      <p className="font-semibold text-slate-900 mb-4 leading-relaxed">
                        {qNum}. {q.question}
                      </p>

                      {q.type === 'pilgan' && q.options ? (
                        <div className="space-y-2">
                          {Object.entries(q.options).map(([optKey, optText]) => {
                            const isSelected = userAns === optKey;
                            const isCorrectOpt = optKey.toUpperCase() === correctLetter;
                            let optStyle = 'bg-white border-slate-200 hover:border-brand-sky text-slate-700';

                            if (quizSubmitted) {
                              if (isCorrectOpt) {
                                optStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected && !isCorrectOpt) {
                                optStyle = 'bg-red-50 border-red-400 text-red-900';
                              }
                            } else if (isSelected) {
                              optStyle = 'bg-sky-50 border-brand-navy text-brand-navy font-semibold';
                            }

                            return (
                              <button
                                key={optKey}
                                type="button"
                                disabled={quizSubmitted}
                                onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qNum]: optKey }))}
                                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-start gap-3 ${optStyle}`}
                              >
                                <span className="font-bold shrink-0">{optKey}.</span>
                                <span>{optText}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-xs text-slate-500 italic bg-white p-3 rounded-xl border border-slate-200">
                          Soal uraian — kerjakan di buku catatanmu lalu klik &quot;Periksa Jawaban&quot; untuk melihat poin kunci jawaban.
                        </div>
                      )}

                      {quizSubmitted && (
                        <div className="mt-4 p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 text-sm text-slate-700">
                          <p className="font-bold text-amber-950 mb-1">Kunci Jawaban: {q.answer}</p>
                          <p className="leading-relaxed">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}

                {!quizSubmitted && (
                  <button
                    type="button"
                    onClick={() => setQuizSubmitted(true)}
                    className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base transition-colors"
                  >
                    ✅ Periksa Jawaban &amp; Lihat Pembahasan
                  </button>
                )}
              </div>
            )}

            {activeTab === 'naskah' && (
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleCopyCustom('soal', buildQuestionsOnlyText())}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
                  >
                    {copiedAction === 'soal' ? '✓ Soal Tersalin' : 'Salin Soal Saja'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyCustom('kunci', buildKeysOnlyText())}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
                  >
                    {copiedAction === 'kunci' ? '✓ Kunci Tersalin' : 'Salin Kunci & Pembahasan'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadWord}
                    className="px-4 py-2 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold"
                  >
                    ⬇️ Download Word (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold"
                  >
                    🖨️ Cetak / PDF
                  </button>
                </div>

                {structured.kisi_kisi && structured.kisi_kisi.length > 0 && (
                  <div>
                    <h3 className="text-lg font-heading font-bold text-slate-900 mb-3">Kisi-Kisi Soal</h3>
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-700">
                          <tr>
                            <th className="p-3 border-b">No</th>
                            <th className="p-3 border-b">Indikator Pencapaian</th>
                            <th className="p-3 border-b">Level Kognitif</th>
                            <th className="p-3 border-b">Bentuk</th>
                          </tr>
                        </thead>
                        <tbody>
                          {structured.kisi_kisi.map((k) => (
                            <tr key={k.no} className="border-b last:border-b-0">
                              <td className="p-3 font-semibold">{k.no}</td>
                              <td className="p-3 text-slate-700">{k.indikator}</td>
                              <td className="p-3 text-slate-600">{k.level_kognitif}</td>
                              <td className="p-3 text-slate-600">{k.bentuk}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-3">Naskah Soal (Siap Bagikan)</h3>
                  <div className="space-y-4 text-slate-800">
                    {structured.questions.map((q, idx) => (
                      <div key={q.no || idx + 1}>
                        <p className="font-medium">
                          {q.no || idx + 1}. {q.question}
                        </p>
                        {q.type === 'pilgan' && q.options && (
                          <div className="pl-5 mt-1 space-y-1 text-sm text-slate-700">
                            {Object.entries(q.options).map(([k, v]) => (
                              <div key={k}>
                                {k}. {v}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-3">Kunci Jawaban &amp; Pembahasan</h3>
                  <div className="space-y-2 text-sm text-slate-700">
                    {structured.questions.map((q, idx) => (
                      <div key={q.no || idx + 1}>
                        <strong>
                          {q.no || idx + 1}. {q.answer}
                        </strong>{' '}
                        — {q.explanation}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'teks' && (
              <HasilOutput
                hasil={hasil}
                isGenerating={isGenerating}
                onRegenerate={() => handleGenerate()}
              />
            )}
          </div>
        ) : (
          <HasilOutput
            hasil={hasil}
            isGenerating={isGenerating}
            onRegenerate={() => handleGenerate()}
          />
        )}
      </div>
    </>
  );
}
