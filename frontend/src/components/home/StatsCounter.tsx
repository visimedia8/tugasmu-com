export default function StatsCounter() {
  return (
    <section id="statistik" className="py-10 md:py-16 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stat 1 */}
          <div className="p-6 md:p-8 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center gap-5 hover:border-sky-200 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
                <path d="M2 12l10 5 10-5"></path>
              </svg>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-heading">
                29 Tools AI
              </div>
              <div className="text-sm sm:text-base text-slate-500 font-medium mt-0.5">
                Pendamping Belajar Terarah
              </div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="p-6 md:p-8 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center gap-5 hover:border-sky-200 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 11 3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-heading">
                99+ Glosarium
              </div>
              <div className="text-sm sm:text-base text-slate-500 font-medium mt-0.5">
                Konsep &amp; Pembahasan Soal
              </div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="p-6 md:p-8 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center gap-5 hover:border-sky-200 transition-colors">
            <div className="w-14 h-14 rounded-xl bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-heading">
                SD – SMA/SMK
              </div>
              <div className="text-sm sm:text-base text-slate-500 font-medium mt-0.5">
                Kurikulum Merdeka &amp; K13
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
