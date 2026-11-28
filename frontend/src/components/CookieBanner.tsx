'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie_consent_given');
      if (!consent) {
        setShow(true);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('cookie_consent_given', 'true');
    } catch {
      // Ignore storage error
    }
    setShow(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem('cookie_consent_given', 'declined');
    } catch {
      // Ignore storage error
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl transition-all animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-slate-600 text-xs sm:text-sm leading-relaxed text-center md:text-left">
          <span className="font-semibold text-slate-900">🍪 Pemberitahuan Privasi & Cookie:</span>{' '}
          TugasMu menggunakan cookie fungsional dan analitik (Google Analytics & Google AdSense) untuk meningkatkan pengalaman belajar dan menampilkan konten relevan. Rincian lengkap dapat Anda baca di{' '}
          <Link href="/privasi" className="text-sky-600 underline font-medium hover:text-sky-800">
            Kebijakan Privasi
          </Link>.
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleDecline}
            className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200"
          >
            Tolak Opsional
          </button>
          <button
            onClick={handleAccept}
            className="px-5 py-2 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 transition-colors shadow-sm"
          >
            Setujui Semua
          </button>
        </div>
      </div>
    </div>
  );
}
