'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';

export interface EnrichedKamusEntry {
  slug: string;
  title: string;
  description: string;
  subject: string;
}

interface KamusHubClientProps {
  entries: EnrichedKamusEntry[];
}

const ITEMS_PER_PAGE = 24;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const SUBJECT_BADGE_STYLES: Record<string, string> = {
  'Matematika & Logika': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Sains (IPA)': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Bahasa & Sastra': 'bg-sky-50 text-sky-700 border-sky-200',
  'Ekonomi & Sosial': 'bg-amber-50 text-amber-700 border-amber-200',
  'Kurikulum & Asesmen': 'bg-purple-50 text-purple-700 border-purple-200',
};

const POPULAR_TERMS = [
  { slug: 'teorema-pythagoras', label: 'Teorema Pythagoras' },
  { slug: 'fotosintesis', label: 'Fotosintesis' },
  { slug: 'capaian-pembelajaran', label: 'Capaian Pembelajaran' },
  { slug: 'parafrase', label: 'Parafrase' },
  { slug: 'inflasi', label: 'Inflasi' },
  { slug: 'hukum-newton', label: 'Hukum Newton' },
];

export default function KamusHubClient({ entries }: KamusHubClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Semua');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'az'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [jumpInput, setJumpInput] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const resultsTopRef = useRef<HTMLDivElement>(null);

  // Sync URL query params on initial mount (safe for static SSG without Suspense issues)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      const mapel = params.get('mapel');
      const huruf = params.get('huruf');
      const mode = params.get('mode');
      const page = parseInt(params.get('page') || '1', 10);

      if (q) setSearchQuery(q);
      if (mapel) setSelectedSubject(mapel);
      if (huruf && /^[A-Z]$/.test(huruf)) setSelectedLetter(huruf);
      if (mode === 'az') setViewMode('az');
      if (!isNaN(page) && page > 1) setCurrentPage(page);
    } catch {
      // ignore URL parse errors
    }
  }, []);

  // Update URL search params when filters/page change
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set('q', searchQuery.trim());
      if (selectedSubject !== 'Semua') params.set('mapel', selectedSubject);
      if (selectedLetter) params.set('huruf', selectedLetter);
      if (viewMode === 'az') params.set('mode', 'az');
      if (viewMode === 'grid' && currentPage > 1) params.set('page', String(currentPage));

      const qs = params.toString();
      const newUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, '', newUrl);
    } catch {
      // ignore history errors
    }
  }, [searchQuery, selectedSubject, selectedLetter, viewMode, currentPage]);

  // Keyboard shortcut '/' to focus search & scroll listener for Back-to-Top
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Subject counts
  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: entries.length };
    for (const e of entries) {
      counts[e.subject] = (counts[e.subject] || 0) + 1;
    }
    return counts;
  }, [entries]);

  const subjects = useMemo(() => {
    const order = [
      'Semua',
      'Matematika & Logika',
      'Sains (IPA)',
      'Bahasa & Sastra',
      'Ekonomi & Sosial',
      'Kurikulum & Asesmen',
    ];
    return order.filter((s) => (subjectCounts[s] || 0) > 0);
  }, [subjectCounts]);

  // Filter by search + subject (before letter filter so A-Z bar reflects available letters)
  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesSubject = selectedSubject === 'Semua' || entry.subject === selectedSubject;
      if (!matchesSubject) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.slug.toLowerCase().includes(q) ||
        entry.subject.toLowerCase().includes(q)
      );
    });
  }, [entries, searchQuery, selectedSubject]);

  // Available first letters from baseFiltered
  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const e of baseFiltered) {
      const ch = e.title.charAt(0).toUpperCase();
      if (ch) set.add(ch);
    }
    return set;
  }, [baseFiltered]);

  // Apply letter filter in grid mode
  const finalFiltered = useMemo(() => {
    if (viewMode === 'grid' && selectedLetter) {
      return baseFiltered.filter((e) => e.title.charAt(0).toUpperCase() === selectedLetter);
    }
    return baseFiltered;
  }, [baseFiltered, viewMode, selectedLetter]);

  // Pagination math
  const totalPages = Math.max(1, Math.ceil(finalFiltered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEntries = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return finalFiltered.slice(start, start + ITEMS_PER_PAGE);
  }, [finalFiltered, safePage]);

  // Grouped A-Z for Directory view
  const groupedAZ = useMemo(() => {
    const acc: Record<string, EnrichedKamusEntry[]> = {};
    for (const e of baseFiltered) {
      const letter = e.title.charAt(0).toUpperCase();
      if (!acc[letter]) acc[letter] = [];
      acc[letter].push(e);
    }
    return acc;
  }, [baseFiltered]);

  const scrollToResults = () => {
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePageChange = (page: number) => {
    const target = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(target);
    scrollToResults();
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!isNaN(num) && num >= 1 && num <= totalPages) {
      handlePageChange(num);
      setJumpInput('');
    }
  };

  const handleLetterClick = (letter: string) => {
    if (!availableLetters.has(letter)) return;
    if (viewMode === 'az') {
      const el = document.getElementById(`huruf-${letter}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      setSelectedLetter((prev) => (prev === letter ? null : letter));
      setCurrentPage(1);
    }
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedSubject('Semua');
    setSelectedLetter(null);
    setCurrentPage(1);
  };

  // Build pagination page numbers with ellipsis
  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('ellipsis');
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push('ellipsis');
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  const startIdx = finalFiltered.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, finalFiltered.length);

  return (
    <div className="bg-surface-container-lowest min-h-screen pb-24">
      {/* Hero + Search Header */}
      <section className="bg-primary text-on-primary py-14 md:py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-5"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary rounded-full filter blur-[120px] opacity-20"></div>
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-surface/10 text-surface-bright font-label-md text-label-md mb-5 border border-surface/20">
            <span className="material-symbols-outlined text-[16px]">menu_book</span>
            Semantic Knowledge Hub • {entries.length} Istilah Terkurasi
          </span>
          <h1 className="font-heading text-display-lg-mobile md:text-display-lg font-bold mb-4 max-w-4xl mx-auto leading-tight">
            Kamus &amp; Glosarium Pelajaran
          </h1>
          <p className="text-body-lg text-surface-dim max-w-2xl mx-auto opacity-90 leading-relaxed mb-8">
            Cari istilah sulit? Pahami definisi, contoh soal, dan miskonsepsi umum per mata pelajaran secara terstruktur.
          </p>

          {/* Search Input Box */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative flex items-center bg-white rounded-2xl shadow-lg border border-white/20 overflow-hidden">
              <span className="material-symbols-outlined text-slate-400 text-[22px] pl-4 shrink-0">
                search
              </span>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Cari istilah pelajaran (misal: Pythagoras, Fotosintesis, Majas)..."
                aria-label="Cari istilah pelajaran"
                className="w-full py-4 px-3 text-slate-900 placeholder:text-slate-400 text-sm md:text-base focus:outline-none bg-transparent"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Hapus pencarian"
                  className="p-2 mr-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              ) : (
                <span className="hidden sm:inline-flex items-center px-2 py-1 mr-3 rounded-md bg-slate-100 text-slate-500 text-xs font-mono border border-slate-200">
                  /
                </span>
              )}
            </div>

            {/* Popular Quick Links */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-surface-dim/80 font-medium">Sering dicari:</span>
              {POPULAR_TERMS.map((term) => (
                <Link
                  key={term.slug}
                  href={`/kamus/${term.slug}`}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  {term.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky A-Z Jump Bar */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1 hidden sm:inline">
            Indeks A–Z:
          </span>
          {viewMode === 'grid' && selectedLetter && (
            <button
              type="button"
              onClick={() => {
                setSelectedLetter(null);
                setCurrentPage(1);
              }}
              className="px-2.5 h-8 rounded-lg bg-sky-100 text-sky-800 text-xs font-semibold shrink-0 hover:bg-sky-200 transition-colors"
            >
              Semua Huruf
            </button>
          )}
          <div className="flex items-center gap-1">
            {ALPHABET.map((letter) => {
              const isAvailable = availableLetters.has(letter);
              const isActive = viewMode === 'grid' && selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => handleLetterClick(letter)}
                  aria-label={`Lompat ke huruf ${letter}`}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center justify-center ${
                    isActive
                      ? 'bg-primary text-white shadow-xs'
                      : isAvailable
                      ? 'text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                      : 'text-slate-300 cursor-not-allowed'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <section ref={resultsTopRef} className="px-4 py-8 md:py-12 scroll-mt-28">
        <div className="max-w-6xl mx-auto">
          {/* Subject Filter Pills & View Mode Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200/80">
            {/* Subject Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {subjects.map((subject) => {
                const active = selectedSubject === subject;
                return (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => {
                      setSelectedSubject(subject);
                      setSelectedLetter(null);
                      setCurrentPage(1);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border ${
                      active
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-slate-900'
                    }`}
                  >
                    {subject} ({subjectCounts[subject] || 0})
                  </button>
                );
              })}
            </div>

            {/* View Toggle & Result Summary */}
            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <span className="text-xs sm:text-sm text-slate-500 font-medium">
                {viewMode === 'grid' && finalFiltered.length > 0
                  ? `Menampilkan ${startIdx}–${endIdx} dari ${finalFiltered.length} istilah`
                  : `${finalFiltered.length} istilah ditemukan`}
              </span>
              <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">grid_view</span>
                  <span>Halaman</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('az');
                    setSelectedLetter(null);
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    viewMode === 'az'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">view_list</span>
                  <span>Indeks A–Z</span>
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Badges */}
          {(searchQuery.trim() || selectedSubject !== 'Semua' || selectedLetter) && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs text-slate-500">Filter aktif:</span>
              {searchQuery.trim() && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-medium border border-sky-200">
                  Kata kunci: &ldquo;{searchQuery.trim()}&rdquo;
                </span>
              )}
              {selectedSubject !== 'Semua' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-medium border border-indigo-200">
                  Mapel: {selectedSubject}
                </span>
              )}
              {selectedLetter && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200">
                  Huruf: {selectedLetter}
                </span>
              )}
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold text-rose-600 hover:text-rose-800 underline ml-1"
              >
                Reset semua filter
              </button>
            </div>
          )}

          {/* Results Display */}
          {finalFiltered.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 text-center max-w-2xl mx-auto my-8 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                <span className="material-symbols-outlined text-[30px]">search_off</span>
              </div>
              <h2 className="font-heading text-xl font-bold text-slate-900 mb-2">
                Istilah &ldquo;{searchQuery || selectedLetter}&rdquo; Belum Tersedia
              </h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Istilah tersebut belum masuk dalam kurasi kamus kami. Anda bisa langsung meminta asisten AI TugasMu menjelaskan konsep dan contoh soalnya secara bertahap.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  Lihat Semua Istilah
                </button>
                <Link
                  href="/tools/rangkuman"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                  <span>Tanya AI TugasMu</span>
                </Link>
              </div>
            </div>
          ) : viewMode === 'grid' ? (
            <>
              {/* Paginated Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {paginatedEntries.map((entry) => {
                  const badgeStyle =
                    SUBJECT_BADGE_STYLES[entry.subject] || 'bg-slate-100 text-slate-700 border-slate-200';
                  return (
                    <Link
                      key={entry.slug}
                      href={`/kamus/${entry.slug}`}
                      className="group bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-sky-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeStyle}`}>
                            {entry.subject}
                          </span>
                          <span className="text-xs font-bold text-slate-300 group-hover:text-sky-400 transition-colors">
                            {entry.title.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <h2 className="font-heading text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors mb-2 line-clamp-2">
                          {entry.title}
                        </h2>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
                          {entry.description}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 group-hover:text-sky-800 mt-auto pt-3 border-t border-slate-100">
                        <span>Pelajari konsep &amp; contoh soal</span>
                        <span className="material-symbols-outlined text-[15px] group-hover:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Pagination + Jump-to-Page Bar */}
              {totalPages > 1 && (
                <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Page Controls */}
                  <nav aria-label="Navigasi Halaman Kamus" className="flex items-center gap-1.5 flex-wrap justify-center">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => handlePageChange(safePage - 1)}
                      aria-label="Halaman sebelumnya"
                      className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold flex items-center gap-1 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    {pageNumbers.map((p, idx) =>
                      p === 'ellipsis' ? (
                        <span key={`el-${idx}`} className="px-2 text-slate-400 text-sm">
                          ...
                        </span>
                      ) : (
                        <button
                          key={p}
                          type="button"
                          onClick={() => handlePageChange(p)}
                          aria-current={safePage === p ? 'page' : undefined}
                          className={`min-w-[40px] h-10 px-3 rounded-xl text-sm font-bold transition-all ${
                            safePage === p
                              ? 'bg-primary text-white shadow-sm'
                              : 'bg-white border border-slate-200 text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                          }`}
                        >
                          {p}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => handlePageChange(safePage + 1)}
                      aria-label="Halaman berikutnya"
                      className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold flex items-center gap-1 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                    </button>
                  </nav>

                  {/* Jump-to-Page Form */}
                  <form onSubmit={handleJumpSubmit} className="flex items-center gap-2 text-sm">
                    <label htmlFor="jump-page-input" className="text-slate-600 text-xs sm:text-sm font-medium">
                      Lompat ke hal:
                    </label>
                    <input
                      id="jump-page-input"
                      type="number"
                      min={1}
                      max={totalPages}
                      value={jumpInput}
                      onChange={(e) => setJumpInput(e.target.value)}
                      placeholder={`1–${totalPages}`}
                      className="w-16 h-10 px-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-center text-sm focus:outline-none focus:border-sky-500"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors"
                    >
                      Buka
                    </button>
                  </form>
                </div>
              )}
            </>
          ) : (
            /* Directory A-Z View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.keys(groupedAZ)
                .sort()
                .map((letter) => (
                  <div
                    key={letter}
                    id={`huruf-${letter}`}
                    className="mb-4 scroll-mt-36 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs"
                  >
                    <div className="flex items-center justify-between border-b-2 border-primary/10 pb-2 mb-4">
                      <h2 className="text-headline-lg font-heading text-primary font-bold">
                        {letter}
                      </h2>
                      <span className="text-xs font-semibold text-slate-400">
                        {groupedAZ[letter].length} istilah
                      </span>
                    </div>
                    <ul className="space-y-3.5">
                      {groupedAZ[letter].map((entry) => (
                        <li key={entry.slug}>
                          <Link href={`/kamus/${entry.slug}`} className="group block">
                            <span className="text-body-md font-semibold text-on-surface group-hover:text-sky-700 transition-colors duration-200">
                              {entry.title}
                            </span>
                            <span className="block text-xs text-on-surface-variant line-clamp-1 mt-0.5">
                              {entry.description}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* SSR Complete Crawl Directory (All Terms Reachable in 1 Click) */}
      <nav
        aria-label="Indeks Lengkap Glosarium A-Z"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-slate-200/80"
      >
        <h2 className="font-heading text-lg font-bold text-slate-900 mb-3">
          Indeks Lengkap Glosarium ({entries.length} Istilah)
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
          {entries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/kamus/${entry.slug}`}
              className="hover:text-sky-700 hover:underline transition-colors"
            >
              {entry.title}
            </Link>
          ))}
        </div>
      </nav>

      {/* Back to Top Floating Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-primary text-white shadow-lg hover:scale-105 transition-transform flex items-center justify-center overflow-hidden"
        >
          <span className="material-symbols-outlined text-[22px]">vertical_align_top</span>
        </button>
      )}
    </div>
  );
}
