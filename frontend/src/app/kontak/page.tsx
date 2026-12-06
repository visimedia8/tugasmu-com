import ContactForm from './ContactForm';

export const metadata = {
  title: 'Kontak',
  description: 'Hubungi tim TugasMu untuk pertanyaan, saran, atau laporan masalah.',
  alternates: { canonical: '/kontak' },
  openGraph: {
    url: '/kontak',
    type: 'website',
  },
};

export default function KontakPage() {
  return (
    <div className="container py-12 md:py-20 max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl font-heading font-bold text-slate-900 mb-6">Hubungi Kami</h1>
          <p className="text-slate-600 mb-8 text-lg">
            Ada pertanyaan, masalah, atau ingin memberi saran fitur baru? Jangan ragu untuk menghubungi kami.
          </p>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-slate-900">Email</h3>
              <p className="text-slate-600">halo@tugasmu.com</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Telepon / WhatsApp</h3>
              <p className="text-slate-600">089501988223</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Alamat</h3>
              <p className="text-slate-600">Jakarta, Indonesia</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Waktu Operasional</h3>
              <p className="text-slate-600">Senin - Jumat: 09:00 - 17:00 WIB</p>
              <p className="text-sm text-slate-500 mt-1">Kami berusaha membalas pesanmu dalam 1-2 hari kerja.</p>
            </div>
            <div className="pt-6 border-t">
              <h3 className="font-bold text-slate-900 mb-2">Untuk Kemitraan & Media</h3>
              <p className="text-slate-600">
                Tertarik bekerja sama atau meliput TugasMu? Email kami di <span className="font-medium">halo@tugasmu.com</span>.
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-heading font-bold mb-6">Kirim Pesan</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
