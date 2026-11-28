'use client';

import React, { useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_URL || 'https://api.tugasmu.com';

export default function GuruWaitlistForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/api/public/guru-waitlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json() as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Gagal mendaftarkan email.');
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setError((err as Error).message || 'Terjadi kesalahan koneksi. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center max-w-md mx-auto">
        <p className="text-sm font-semibold text-emerald-800">
          ✅ Terima kasih, Bapak/Ibu Guru!
        </p>
        <p className="text-xs text-emerald-700 mt-1">
          Alamat email <strong>{email}</strong> telah terdaftar di sistem kami. Tim redaksi akan mengirimkan undangan akses awal modul & bank soal saat batch berikutnya dibuka.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      {error && (
        <p className="text-xs text-red-600 mb-2 text-center">{error}</p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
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
          disabled={isSubmitting}
          className="bg-sky-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-sky-700 disabled:opacity-60 transition-colors whitespace-nowrap shadow-sm"
        >
          {isSubmitting ? 'Mendaftar...' : 'Kabari Saya'}
        </button>
      </form>
    </div>
  );
}
