'use client';

import React, { useState } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Pertanyaan Umum');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Direct to mailto for instant zero-loss communication
    const mailtoUrl = `mailto:halo@tugasmu.com?subject=${encodeURIComponent(`[${subject}] Dari ${name}`)}&body=${encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\nSubjek: ${subject}\n\nPesan:\n${message}`
    )}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-lg text-emerald-900 mb-1">Pesan Sedang Disiapkan</h3>
        <p className="text-sm text-emerald-800 leading-relaxed mb-4">
          Aplikasi email Anda telah dibuka dengan draf pesan siap kirim ke <strong>halo@tugasmu.com</strong>. Tim redaksi kami akan membalas dalam 1–2 hari kerja.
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
        className="w-full bg-sky-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-sky-700 transition-colors shadow-sm"
      >
        Kirim Pesan ke Redaksi
      </button>
    </form>
  );
}
