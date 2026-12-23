'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Sparkles,
  Save,
  Plus,
  Trash2,
  RefreshCw,
  Share2,
  Copy,
  Check,
  Printer,
  FileDown,
  Upload,
  Camera,
  BarChart3,
  GraduationCap,
  Home,
  BookOpen,
  Settings,
} from 'lucide-react';
import FilterUniversal, { FilterState } from '@/components/tools/FilterUniversal';
import UsageLimitModal from '@/components/shared/UsageLimitModal';

const apiBase = process.env.NEXT_PUBLIC_API_URL || 'https://tugasmu-api.johananggo.workers.dev';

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

interface QuizSettings {
  exam_mode: boolean;
  shuffle: boolean;
  time_limit_min: number;
  show_answers_after: boolean;
  school_header: string;
}

type PresetRole = 'guru' | 'ortu' | 'siswa';

const PRESET_CONFIG: Record<
  PresetRole,
  {
    label: string;
    desc: string;
    settings: QuizSettings;
    includeKisi: boolean;
  }
> = {
  guru: {
    label: 'Guru / Tutor',
    desc: 'Mode ujian, timer, kisi-kisi & rekap nilai kelas',
    includeKisi: true,
    settings: {
      exam_mode: true,
      shuffle: true,
      time_limit_min: 30,
      show_answers_after: false,
      school_header: '',
    },
  },
  ortu: {
    label: 'Orang Tua (SD/SMP)',
    desc: 'Siap cetak LKS rapi dengan kunci terpisah di belakang',
    includeKisi: false,
    settings: {
      exam_mode: false,
      shuffle: false,
      time_limit_min: 0,
      show_answers_after: true,
      school_header: 'Latihan Mandiri di Rumah',
    },
  },
  siswa: {
    label: 'Siswa / Mandiri',
    desc: 'Latihan cepat dengan pembahasan langsung keluar',
    includeKisi: false,
    settings: {
      exam_mode: false,
      shuffle: false,
      time_limit_min: 0,
      show_answers_after: true,
      school_header: '',
    },
  },
};

export default function BuatSoalStudioClient() {
  const { data: session } = useSession();
  const [presetRole, setPresetRole] = useState<PresetRole>('guru');
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<FilterState>({
    jenjang: 'SMP',
    kelas: '8',
    kurikulum: 'merdeka',
    mata_pelajaran: 'Matematika',
  });

  const [modeInput, setModeInput] = useState<'topik' | 'teks'>('topik');
  const [topik, setTopik] = useState('');
  const [sumberTeks, setSumberTeks] = useState('');
  const [tipeSoal, setTipeSoal] = useState<'pilgan' | 'essay' | 'campuran'>('pilgan');
  const [tingkatKesulitan, setTingkatKesulitan] = useState<'mudah' | 'sedang' | 'hots'>('sedang');
  const [jumlahSoal, setJumlahSoal] = useState<number>(10);
  const [sertakanKisi, setSertakanKisi] = useState<boolean>(true);

  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [kisiKisi, setKisiKisi] = useState<KisiItem[]>([]);
  const [settings, setSettings] = useState<QuizSettings>(PRESET_CONFIG.guru.settings);

  const [quizId, setQuizId] = useState<string | null>(null);
  const [shortCode, setShortCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [regenIndex, setRegenIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [error, setError] = useState('');

  const [limitModal, setLimitModal] = useState<{ open: boolean; title?: string; message?: string }>({
    open: false,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const getToken = async (): Promise<string | null> => {
    if (!session) return null;
    try {
      const r = await fetch('/api/auth/token');
      const d = await r.json();
      return d.token || null;
    } catch {
      return null;
    }
  };

  // Load handoff draft from /tools/generator-soal OR editId from /akun
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const draftRaw = sessionStorage.getItem('tugasmu_quiz_draft');
    if (draftRaw) {
      try {
        const draft = JSON.parse(draftRaw) as {
          title?: string;
          filter?: Partial<FilterState>;
          pov?: string;
          structured?: { questions?: QuestionItem[]; kisi_kisi?: KisiItem[] };
        };
        if (draft.title) setTitle(draft.title);
        if (draft.filter) {
          setFilter((prev) => ({ ...prev, ...draft.filter }));
        }
        if (draft.pov === 'guru' || draft.pov === 'siswa') {
          setPresetRole(draft.pov);
          setSettings(PRESET_CONFIG[draft.pov].settings);
          setSertakanKisi(PRESET_CONFIG[draft.pov].includeKisi);
        }
        if (draft.structured?.questions && Array.isArray(draft.structured.questions)) {
          setQuestions(draft.structured.questions);
        }
        if (draft.structured?.kisi_kisi && Array.isArray(draft.structured.kisi_kisi)) {
          setKisiKisi(draft.structured.kisi_kisi);
        }
        toast.success('Draf soal berhasil dimuat ke Studio!');
      } catch {
        // ignore invalid draft
      } finally {
        sessionStorage.removeItem('tugasmu_quiz_draft');
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !session) return;
    const editId = sessionStorage.getItem('tugasmu_quiz_edit_id');
    if (!editId) return;
    sessionStorage.removeItem('tugasmu_quiz_edit_id');

    (async () => {
      const token = await getToken();
      if (!token) return;
      try {
        const res = await fetch(`${apiBase}/api/quizzes/${editId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (json.success && json.data) {
          const d = json.data;
          setQuizId(d.id);
          setShortCode(d.short_code);
          setTitle(d.title || '');
          setFilter({
            jenjang: d.jenjang || 'SMP',
            kelas: d.kelas || '',
            kurikulum: d.kurikulum || 'merdeka',
            mata_pelajaran: d.mata_pelajaran || '',
          });
          setPresetRole(d.preset_role === 'guru' || d.preset_role === 'ortu' ? d.preset_role : 'siswa');
          setQuestions(Array.isArray(d.questions) ? d.questions : []);
          setKisiKisi(Array.isArray(d.kisi_kisi) ? d.kisi_kisi : []);
          setSettings({
            exam_mode: Boolean(d.settings?.exam_mode),
            shuffle: Boolean(d.settings?.shuffle),
            time_limit_min: Number(d.settings?.time_limit_min) || 0,
            show_answers_after: d.settings?.show_answers_after !== false,
            school_header: d.settings?.school_header || '',
          });
          toast.success('Paket soal dimuat untuk diedit.');
        }
      } catch {
        toast.error('Gagal memuat paket soal untuk diedit.');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const handleSelectPreset = (role: PresetRole) => {
    setPresetRole(role);
    setSertakanKisi(PRESET_CONFIG[role].includeKisi);
    setSettings((prev) => ({
      ...PRESET_CONFIG[role].settings,
      school_header: prev.school_header || PRESET_CONFIG[role].settings.school_header,
    }));
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!filter.jenjang || !filter.mata_pelajaran) {
      setError('Mohon lengkapi pilihan jenjang dan mata pelajaran.');
      return;
    }
    if (modeInput === 'topik' && !topik.trim()) {
      setError('Masukkan topik soal terlebih dahulu.');
      return;
    }
    if (modeInput === 'teks' && sumberTeks.trim().length < 30) {
      setError('Tempelkan teks materi minimal 30 karakter.');
      return;
    }

    setError('');
    setIsGenerating(true);

    try {
      const token = await getToken();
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
          sertakan_kisi_kisi: sertakanKisi,
          pov: presetRole === 'guru' ? 'guru' : 'siswa',
        }),
      });
      const data = await res.json();
      if (res.status === 429 && data.code === 'RATE_LIMITED') {
        setLimitModal({
          open: true,
          title: 'Kuota Generate Harian Habis',
          message: data.message,
        });
        return;
      }
      if (!res.ok || !data.success) throw new Error(data.message || 'Gagal membuat soal.');

      const structured = data.data?.structured;
      if (structured?.questions && Array.isArray(structured.questions)) {
        setQuestions(structured.questions);
        setKisiKisi(Array.isArray(structured.kisi_kisi) ? structured.kisi_kisi : []);
        if (!title.trim()) {
          setTitle(
            modeInput === 'topik'
              ? `Latihan ${filter.mata_pelajaran} ${filter.jenjang}: ${topik.trim().slice(0, 60)}`
              : `Latihan ${filter.mata_pelajaran} ${filter.jenjang}`
          );
        }
        toast.success(`${structured.questions.length} soal berhasil dibuat!`);
      } else {
        throw new Error('Format soal AI tidak terbaca. Coba klik buat ulang.');
      }
    } catch (err) {
      setError((err as Error).message || 'Terjadi kesalahan saat generate soal.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerateOne = async (idx: number) => {
    if (!session) {
      toast.info('Login dulu untuk regenerate 1 nomor soal.');
      return;
    }
    const q = questions[idx];
    setRegenIndex(idx);
    try {
      const token = await getToken();
      const res = await fetch(`${apiBase}/api/quizzes/regenerate-one`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jenjang: filter.jenjang,
          kelas: filter.kelas,
          mata_pelajaran: filter.mata_pelajaran,
          topik: topik || title,
          type: q.type,
          no: idx + 1,
          old_question: q.question,
        }),
      });
      const json = await res.json();
      if (res.status === 429) {
        setLimitModal({ open: true, title: 'Kuota Harian Habis', message: json.message });
        return;
      }
      if (!res.ok || !json.success) throw new Error(json.message);
      setQuestions((prev) => prev.map((item, i) => (i === idx ? json.data.question : item)));
      toast.success(`Soal nomor ${idx + 1} berhasil diganti!`);
    } catch (err) {
      toast.error((err as Error).message || 'Gagal mengganti soal.');
    } finally {
      setRegenIndex(null);
    }
  };

  const handleAddManualQuestion = (type: 'pilgan' | 'essay') => {
    const isFive = filter.jenjang === 'SMA' || filter.jenjang === 'SMK';
    const nextNo = questions.length + 1;
    const newQ: QuestionItem =
      type === 'pilgan'
        ? {
            no: nextNo,
            type: 'pilgan',
            question: '',
            options: isFive
              ? { A: '', B: '', C: '', D: '', E: '' }
              : { A: '', B: '', C: '', D: '' },
            answer: 'A',
            explanation: '',
          }
        : {
            no: nextNo,
            type: 'essay',
            question: '',
            answer: '',
            explanation: '',
          };
    setQuestions((prev) => [...prev, newQ]);
  };

  const handleUpdateQuestion = (idx: number, patch: Partial<QuestionItem>) => {
    setQuestions((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const handleUpdateOption = (idx: number, key: string, val: string) => {
    setQuestions((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, options: { ...(item.options || {}), [key]: val } } : item
      )
    );
  };

  const handleRemoveQuestion = (idx: number) => {
    setQuestions((prev) =>
      prev.filter((_, i) => i !== idx).map((item, newIdx) => ({ ...item, no: newIdx + 1 }))
    );
  };

  const handleSaveQuiz = async () => {
    if (!session) {
      toast.info('Silakan masuk akun Google dulu untuk menyimpan & dapat link kuis WA.');
      return;
    }
    if (!title.trim()) {
      toast.error('Isi judul paket soal terlebih dahulu.');
      return;
    }
    if (questions.length === 0) {
      toast.error('Belum ada soal. Generate dengan AI atau tambah manual dulu.');
      return;
    }

    setIsSaving(true);
    try {
      const token = await getToken();
      const payload = {
        title: title.trim(),
        jenjang: filter.jenjang || 'Umum',
        kelas: filter.kelas || '',
        kurikulum: filter.kurikulum || 'merdeka',
        mata_pelajaran: filter.mata_pelajaran || '',
        preset_role: presetRole,
        questions: questions.map((q, idx) => ({ ...q, no: idx + 1 })),
        kisi_kisi: kisiKisi.length > 0 ? kisiKisi : null,
        settings,
      };

      const url = quizId ? `${apiBase}/api/quizzes/${quizId}` : `${apiBase}/api/quizzes`;
      const method = quizId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (res.status === 403 && json.code === 'TIER_LIMIT') {
        setLimitModal({
          open: true,
          title: 'Batas Penyimpanan Paket Tercapai',
          message: json.message,
        });
        return;
      }
      if (!res.ok || !json.success) throw new Error(json.message);

      if (!quizId && json.data) {
        setQuizId(json.data.id);
        setShortCode(json.data.short_code);
        toast.success('Paket soal tersimpan! Link kuis siap dibagikan.');
      } else {
        toast.success('Perubahan paket soal berhasil disimpan!');
      }
    } catch (err) {
      toast.error((err as Error).message || 'Gagal menyimpan paket soal.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadTextFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.name.toLowerCase().endsWith('.txt') || file.name.toLowerCase().endsWith('.md')) {
      const text = await file.text();
      setSumberTeks(text.slice(0, 8000));
      setModeInput('teks');
      toast.success('Teks dari file berhasil dimuat!');
    } else {
      toast.info('Untuk file PDF, salin teks materinya ke kolom "Dari Teks Materi" atau gunakan scan foto catatan.');
    }
    e.target.value = '';
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!session) {
      toast.info('Login dulu untuk memakai fitur scan foto catatan.');
      e.target.value = '';
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast.error('Ukuran foto maksimal 4 MB.');
      e.target.value = '';
      return;
    }
    setIsExtracting(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Gagal membaca file'));
        reader.readAsDataURL(file);
      });
      const token = await getToken();
      const res = await fetch(`${apiBase}/api/quizzes/extract-image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ imageBase64: base64, mimeType: file.type }),
      });
      const json = await res.json();
      if (res.status === 403 && json.code === 'TIER_LIMIT') {
        setLimitModal({
          open: true,
          title: 'Fitur Scan Foto Catatan (Pro)',
          message: json.message,
        });
        return;
      }
      if (!res.ok || !json.success) throw new Error(json.message);
      setSumberTeks(json.data.text);
      setModeInput('teks');
      toast.success('Teks berhasil dibaca dari foto catatan!');
    } catch (err) {
      toast.error((err as Error).message || 'Gagal membaca teks dari foto.');
    } finally {
      setIsExtracting(false);
      e.target.value = '';
    }
  };

  const shareUrl = shortCode ? `https://tugasmu.com/k/${shortCode}` : '';

  const handleCopyShareLink = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    toast.success('Link kuis berhasil disalin!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadWord = () => {
    if (questions.length === 0) return;
    const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const header = settings.school_header ? `<p style="font-weight:bold;margin:0;">${esc(settings.school_header)}</p>` : '';
    const soalHtml = questions
      .map((q, idx) => {
        const opts =
          q.type === 'pilgan' && q.options
            ? `<div style="margin-left:18px;margin-top:4px;">${Object.entries(q.options)
                .map(([k, v]) => `<div>${k}. ${esc(v)}</div>`)
                .join('')}</div>`
            : `<div style="margin-left:18px;margin-top:14px;border-bottom:1px solid #aaa;height:24px;"></div><div style="margin-left:18px;border-bottom:1px solid #aaa;height:24px;"></div>`;
        return `<div style="margin-bottom:14px;"><strong>${idx + 1}. ${esc(q.question)}</strong>${opts}</div>`;
      })
      .join('');
    const kunciHtml = questions
      .map(
        (q, idx) =>
          `<div style="margin-bottom:8px;"><strong>${idx + 1}. ${esc(q.answer)}</strong><br/><span>${esc(q.explanation)}</span></div>`
      )
      .join('');

    const docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title || 'Latihan Soal TugasMu')}</title></head><body style="font-family:Calibri,Arial,sans-serif;line-height:1.5;">
      ${header}
      <h1 style="margin:6px 0;">${esc(title || 'Lembar Latihan Soal')}</h1>
      <p>Mapel: ${esc(filter.mata_pelajaran)} | Jenjang: ${esc(filter.jenjang)} Kelas ${esc(filter.kelas)} | Nama: ___________________ | Kelas: ________</p>
      <hr/>
      ${soalHtml}
      <div style="page-break-before:always;"></div>
      <h2>Kunci Jawaban &amp; Pembahasan</h2>
      ${kunciHtml}
    </body></html>`;

    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title || 'latihan-soal').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <UsageLimitModal
        isOpen={limitModal.open}
        onClose={() => setLimitModal({ open: false })}
        userTier={session ? 'free' : null}
        customTitle={limitModal.title}
        customMessage={limitModal.message}
      />

      {/* Interactive Studio UI (hidden when printing LKS) */}
      <div className="space-y-8 no-print">
        {/* Step 1: Persona Preset */}
        <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-200 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            1. Pilih Peran / Kebutuhanmu
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(
              [
                { id: 'guru', icon: GraduationCap },
                { id: 'ortu', icon: Home },
                { id: 'siswa', icon: BookOpen },
              ] as const
            ).map(({ id, icon: Icon }) => {
              const active = presetRole === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectPreset(id)}
                  className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                    active
                      ? 'bg-brand-navy text-white border-brand-navy shadow-md'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-brand-navy/40'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? 'bg-brand-lime text-brand-navy' : 'bg-white text-brand-navy border'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm">{PRESET_CONFIG[id].label}</div>
                    <div className={`text-xs mt-0.5 ${active ? 'text-slate-200' : 'text-slate-500'}`}>
                      {PRESET_CONFIG[id].desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: AI Generator Form */}
        <form
          onSubmit={handleGenerate}
          className="bg-white rounded-3xl p-5 md:p-7 border border-slate-200 shadow-xs space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              2. Buat Draf Soal Otomatis dengan AI (atau langsung tambah manual di bawah)
            </p>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.pdf"
                onChange={handleUploadTextFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700"
              >
                <Upload className="w-3.5 h-3.5" /> File Teks
              </button>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadImage}
                className="hidden"
              />
              <button
                type="button"
                disabled={isExtracting}
                onClick={() => imageInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 disabled:opacity-60"
              >
                <Camera className="w-3.5 h-3.5" /> {isExtracting ? 'Membaca Foto...' : 'Scan Foto (Pro)'}
              </button>
            </div>
          </div>

          <FilterUniversal value={filter} onChange={setFilter} disabled={isGenerating} />

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-700">Sumber Materi</label>
              <div className="inline-flex bg-slate-100 p-0.5 rounded-lg text-xs">
                <button
                  type="button"
                  onClick={() => setModeInput('topik')}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    modeInput === 'topik' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Dari Topik
                </button>
                <button
                  type="button"
                  onClick={() => setModeInput('teks')}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    modeInput === 'teks' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Dari Teks / Catatan
                </button>
              </div>
            </div>

            {modeInput === 'topik' ? (
              <input
                type="text"
                value={topik}
                onChange={(e) => setTopik(e.target.value)}
                placeholder="Contoh: Pecahan Senilai, Teorema Pythagoras, Teks Eksposisi..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy"
              />
            ) : (
              <textarea
                rows={4}
                maxLength={8000}
                value={sumberTeks}
                onChange={(e) => setSumberTeks(e.target.value)}
                placeholder="Tempelkan ringkasan bab, catatan buku, atau hasil scan foto di sini (min 30 karakter)..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Tipe Soal</label>
              <select
                value={tipeSoal}
                onChange={(e) => setTipeSoal(e.target.value as 'pilgan' | 'essay' | 'campuran')}
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm bg-white"
              >
                <option value="pilgan">Pilihan Ganda</option>
                <option value="essay">Essay / Uraian</option>
                <option value="campuran">Campuran (PG + Essay)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Kesulitan</label>
              <select
                value={tingkatKesulitan}
                onChange={(e) => setTingkatKesulitan(e.target.value as 'mudah' | 'sedang' | 'hots')}
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm bg-white"
              >
                <option value="mudah">Mudah (C1–C2)</option>
                <option value="sedang">Sedang (C3)</option>
                <option value="hots">Sulit / HOTS (C4–C6)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Jumlah Soal</label>
              <select
                value={jumlahSoal}
                onChange={(e) => setJumlahSoal(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm bg-white"
              >
                <option value={5}>5 Soal</option>
                <option value={10}>10 Soal</option>
                <option value={15}>15 Soal</option>
                <option value={20}>20 Soal</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={sertakanKisi}
              onChange={(e) => setSertakanKisi(e.target.checked)}
              className="rounded border-slate-300 text-brand-navy"
            />
            Sertakan tabel kisi-kisi indikator Taksonomi Bloom
          </label>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isGenerating}
              className="flex-1 min-w-[200px] h-12 rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4 text-brand-lime" />
              {isGenerating ? 'Menyusun Paket Soal...' : 'Generate Draf Soal dengan AI'}
            </button>
            <button
              type="button"
              onClick={() => handleAddManualQuestion('pilgan')}
              className="h-12 px-5 rounded-2xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Tambah Manual
            </button>
          </div>
        </form>

        {/* Share Banner (Shown after saving) */}
        {shortCode && quizId && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                Link Kuis Live Siap Dibagikan!
              </p>
              <p className="font-mono text-base md:text-lg font-bold text-emerald-950 break-all">
                {shareUrl}
              </p>
              <p className="text-xs text-emerald-800 mt-1">
                Peserta tidak perlu login. Nilai langsung masuk ke halaman rekap kamu.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-semibold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-emerald-100"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedLink ? 'Tersalin' : 'Salin Link'}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Halo! Kerjakan latihan soal "${title}" di link ini (tanpa perlu login):\n${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5"
              >
                <Share2 className="w-4 h-4" /> Kirim ke WA
              </a>
              <Link
                href={`/latihan-soal/rekap/${quizId}`}
                className="px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5"
              >
                <BarChart3 className="w-4 h-4 text-brand-lime" /> Lihat Rekap Nilai
              </Link>
            </div>
          </div>
        )}

        {/* Step 3: Editor & Settings */}
        {questions.length > 0 && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Settings className="w-4 h-4" /> 3. Judul &amp; Pengaturan Kuis
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Judul Paket Soal</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: Ulangan Harian Matematika Bab Pecahan"
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kop / Header Cetak LKS (Opsional)
                  </label>
                  <input
                    type="text"
                    value={settings.school_header}
                    onChange={(e) => setSettings((p) => ({ ...p, school_header: e.target.value }))}
                    placeholder="Contoh: SMP Negeri 1 Jakarta / Latihan di Rumah"
                    className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.exam_mode}
                    onChange={(e) => setSettings((p) => ({ ...p, exam_mode: e.target.checked }))}
                  />
                  <span>Mode Ujian (sembunyikan kunci dari API)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.shuffle}
                    onChange={(e) => setSettings((p) => ({ ...p, shuffle: e.target.checked }))}
                  />
                  <span>Acak urutan soal</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.show_answers_after}
                    onChange={(e) => setSettings((p) => ({ ...p, show_answers_after: e.target.checked }))}
                  />
                  <span>Tampilkan pembahasan setelah submit</span>
                </label>
                <div className="flex items-center gap-2">
                  <span>Timer (menit):</span>
                  <input
                    type="number"
                    min={0}
                    max={180}
                    value={settings.time_limit_min}
                    onChange={(e) =>
                      setSettings((p) => ({ ...p, time_limit_min: Math.max(0, Number(e.target.value) || 0) }))
                    }
                    className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleSaveQuiz}
                  className="px-5 py-2.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 disabled:opacity-60"
                >
                  <Save className="w-4 h-4 text-brand-lime" />
                  {isSaving ? 'Menyimpan...' : quizId ? 'Simpan Perubahan' : 'Simpan & Buat Link Kuis'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadWord}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm flex items-center gap-1.5"
                >
                  <FileDown className="w-4 h-4" /> Word (.doc)
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" /> Cetak LKS / PDF
                </button>
              </div>
            </div>

            {/* Question List Inline Editor */}
            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      Soal #{idx + 1} · {q.type === 'pilgan' ? 'Pilihan Ganda' : 'Essay'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={regenIndex === idx}
                        onClick={() => handleRegenerateOne(idx)}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 flex items-center gap-1 disabled:opacity-60"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regenIndex === idx ? 'animate-spin' : ''}`} />
                        Ganti 1 Soal
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(idx)}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 flex items-center gap-1"
                        aria-label={`Hapus soal ${idx + 1}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={q.question}
                    onChange={(e) => handleUpdateQuestion(idx, { question: e.target.value })}
                    placeholder="Tulis teks pertanyaan di sini..."
                    className="w-full rounded-xl border border-slate-300 p-3 text-sm font-medium text-slate-900"
                  />

                  {q.type === 'pilgan' && q.options && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {Object.entries(q.options).map(([k, v]) => (
                        <div key={k} className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center shrink-0">
                            {k}
                          </span>
                          <input
                            type="text"
                            value={v}
                            onChange={(e) => handleUpdateOption(idx, k, e.target.value)}
                            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                            placeholder={`Opsi ${k}`}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Kunci Jawaban</label>
                      {q.type === 'pilgan' && q.options ? (
                        <select
                          value={q.answer.trim().charAt(0).toUpperCase() || 'A'}
                          onChange={(e) => handleUpdateQuestion(idx, { answer: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white font-bold text-emerald-700"
                        >
                          {Object.keys(q.options).map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={q.answer}
                          onChange={(e) => handleUpdateQuestion(idx, { answer: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                          placeholder="Poin rubrik"
                        />
                      )}
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-xs font-bold text-slate-600 mb-1">Pembahasan</label>
                      <input
                        type="text"
                        value={q.explanation}
                        onChange={(e) => handleUpdateQuestion(idx, { explanation: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        placeholder="Penjelasan langkah demi langkah..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleAddManualQuestion('pilgan')}
                className="px-4 py-2.5 rounded-xl border border-dashed border-slate-400 hover:border-brand-navy text-slate-700 text-sm font-semibold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Tambah Pilihan Ganda
              </button>
              <button
                type="button"
                onClick={() => handleAddManualQuestion('essay')}
                className="px-4 py-2.5 rounded-xl border border-dashed border-slate-400 hover:border-brand-navy text-slate-700 text-sm font-semibold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Tambah Essay
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Print-Only LKS / Worksheet Layout */}
      <div className="print-lks-only p-4 text-black font-sans">
        {settings.school_header && (
          <p className="font-bold text-sm uppercase tracking-wide mb-1">{settings.school_header}</p>
        )}
        <div className="text-2xl font-bold mb-2">{title || 'Lembar Latihan Soal'}</div>
        <div className="border-y border-black py-2 mb-6 text-sm grid grid-cols-2 gap-2">
          <div>Mata Pelajaran: {filter.mata_pelajaran}</div>
          <div>Nama: ____________________________</div>
          <div>Jenjang/Kelas: {filter.jenjang} Kelas {filter.kelas}</div>
          <div>Kelas / No: ______________________</div>
        </div>
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div key={idx} className="break-inside-avoid">
              <p className="font-semibold text-sm">
                {idx + 1}. {q.question}
              </p>
              {q.type === 'pilgan' && q.options ? (
                <div className="pl-5 mt-1 space-y-0.5 text-sm">
                  {Object.entries(q.options).map(([k, v]) => (
                    <div key={k}>
                      {k}. {v}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="pl-5 mt-3 space-y-5">
                  <div className="border-b border-gray-400 h-4" />
                  <div className="border-b border-gray-400 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lks-answer-break pt-6">
          <h2 className="text-xl font-bold mb-4">Kunci Jawaban &amp; Pembahasan</h2>
          <div className="space-y-2 text-sm">
            {questions.map((q, idx) => (
              <div key={idx}>
                <strong>
                  {idx + 1}. {q.answer}
                </strong>{' '}
                — {q.explanation}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
