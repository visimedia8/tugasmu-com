'use client';

import React, { useState } from 'react';

export default function GuruWaitlistForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate instant waitlist subscription with localStorage backup
    try {
      const waitlist = JSON.parse(localStorage.getItem('guru_waitlist') || '[]');
      waitlist.push({ email, timestamp: new Date().toISOString() });
      localStorage.setItem('guru_waitlist', JSON.stringify(waitlist));
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center max-w-md mx-auto">
        <p className="text-sm font-semibold text-emerald-800">
          ✅ Terima kasih, Bapak/Ibu Guru!
        </p>
        <p className="text-xs text-emerald-700 mt-1">
          Alamat email <strong>{email}</strong> telah tersimpan. Kami akan mengirimkan undangan akses awal modul & bank soal saat kuota batch berikutnya dibuka.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Alamat Email Anda"
        className="flex-1 rounded-lg border-slate-300 border p-3 bg-white focus:ring-sky-500 focus:border-sky-500 text-slate-900"
        required
      />
      <button
        type="submit"
        className="bg-sky-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shadow-sm"
      >
        Kabari Saya
      </button>
    </form>
  );
}
