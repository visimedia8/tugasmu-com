'use client';

import React, { useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_URL || 'https://api.tugasmu.com';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Pertanyaan Umum');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 5) {
      setError('Mohon lengkapi nama, email valid, dan isi pesan minimal 5 karakter.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/api/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json() as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Gagal mengirim pesan.');
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setError((err as Error).message || 'Terjadi kesalahan. Silakan kirim langsung ke halo@tugasmu.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-lg text-emerald-900 mb-1">Pesan Berhasil Terkirim</h3>
        <p className="text-sm text-emerald-800 leading-relaxed mb-4">
          Terima kasih, <strong>{name}</strong>. Pesan Anda telah diterima tim redaksi TugasMu dan akan dibalas melalui email <strong>{email}</strong> dalam 1–2 hari kerja.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setMessage('');
          }}
          className="text-xs font-semibold text-emerald-700 underline hover:text-emerald-900"
        >
          Kirim pesan lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
          Nama Lengkap
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-sky-500 focus:border-sky-500 text-slate-900 bg-white"
          placeholder="Cth: Budi Santoso"
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-sky-500 focus:border-sky-500 text-slate-900 bg-white"
          placeholder="budi@example.com"
          required
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">
          Subjek
        </label>
        <select
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-sky-500 focus:border-sky-500 text-slate-900 bg-white"
        >
          <option>Pertanyaan Umum</option>
          <option>Laporan Bug / Error</option>
          <option>Saran Fitur Baru</option>
          <option>Pertanyaan Guru Kontributor</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
          Pesan
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-sky-500 focus:border-sky-500 text-slate-900 bg-white"
          placeholder="Tulis pesanmu di sini..."
          required
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-sky-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-sky-700 disabled:opacity-60 transition-colors shadow-sm"
      >
        {isSubmitting ? 'Mengirim Pesan...' : 'Kirim Pesan ke Redaksi'}
      </button>
    </form>
  );
}
