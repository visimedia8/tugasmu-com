# Implementation Plan — Google AdSense Compliance & Rejection Remediation (`tugasmu.com`)

## Section A: Context & Goal
**Workspace**: `E:\general workspace\tugasmu.com`  
**Goal**: Menghilangkan seluruh pemicu penolakan Google AdSense (*Dishonest Behavior / Bypass Turnitin*, *Low Value / Scaled pSEO Content*, *Broken Forms & Under-Construction UI*, *Consent & Trust Signals*) pada `tugasmu.com`, lalu melakukan build, deploy ke Cloudflare Workers, dan verifikasi HTTP 200 live di production.  
**Relevant Scripts & Commands**:
- `node frontend/scripts/generate-mdx.js` — Kompilasi ulang MDX blog & kamus ke JSON statis (`generated-posts.json`, `generated-kamus.json`).
- `cd frontend && npx next build` — Validasi kompilasi Next.js (700+ routes).
- `cd frontend && npx @opennextjs/cloudflare build --dangerouslyUseUnsupportedNextVersion` — Bundel OpenNext Cloudflare Worker.
- `cd frontend && npx wrangler deploy` — Deploy worker & static assets ke production (`https://tugasmu.com`).

---

## Section B: Audit Summary

| Component | Expected State | Actual State | Gap? |
|-----------|---------------|--------------|------|
| Policy Compliance (Turnitin / Plagiarism Framing) | 0 klaim bypass deteksi plagiarisme ("Lolos Turnitin", "Penghindar Deteksi Similarity") | Ditemukan di `Navbar.tsx`, `ToolsGrid.tsx`, `parafrase/page.tsx`, `parafrase/[slug]/page.tsx`, `makalah-builder/page.tsx`, `kamus/[slug]/page.tsx`, `tools-schema-data.ts`, `pseo-data.ts` | ❌ YES (BLOCKER) |
| pSEO Spoke Solutions (`pseo-data.ts`) | Setiap dari 295 spoke memiliki `solution.result` & `solution.steps` unik sesuai topik | **220/295 spoke** memakai template identik `"Penyelesaian tugas untuk topik ..."` dan 4 langkah boilerplate yang sama persis | ❌ YES (BLOCKER) |
| Kamus Content Depth (`generated-kamus.json`) | Seluruh 100 entri kamus >= 300 kata | 16 entri kamus < 250 kata (min: 200 kata, avg: 289 kata) | ❌ YES (GAP) |
| Form `/kontak` & `/guru` | Form berfungsi (submit ke endpoint atau `mailto:` + feedback UI) | `<form>` tanpa `onSubmit` maupun `action` — reload halaman tanpa aksi | ❌ YES (GAP) |
| Tombol `"Panduan Tool"` di `/tools/parafrase` | Berfungsi scroll ke panduan atau membuka section panduan | `<button>` tanpa `onClick` / `href` | ❌ YES (GAP) |
| Label `"Segera Hadir"` di `/harga` | Tidak ada fitur setengah jadi / under construction | `PricingClient.tsx:126` mencantumkan `Fitur "Kelas" (Segera Hadir)` | ❌ YES (GAP) |
| Cookie Consent / Privacy Notice | Banner persetujuan cookie (GA4 & AdSense) tersedia | Tidak ada komponen Cookie Consent di `layout.tsx` | ❌ YES (GAP) |
| AdSense `ads.txt`, `<meta>`, `<script>`, `robots.txt` | Terpasang aktif & HTTP 200 | Sudah terpasang aktif & HTTP 200 (`ca-pub-4090835276472949`) | ✅ CLEAN |

---

## Section C: Ordered Fix Items

### 1. 🔴 CRITICAL / BLOCKER — Hapus Seluruh Klaim "Lolos Turnitin" & Bypass Plagiarisme (UI & Komponen)

**Files & Components**:
1. `frontend/src/components/home/ToolsGrid.tsx` (Baris 25, 35)
   - **Current**: `desc: 'Ubah kalimat tugas agar natural, santun, dan lolos uji orisinalitas tanpa mengubah inti materi.'`, `badge: 'Lolos Turnitin'`
   - **Required**: `desc: 'Susun ulang kalimat agar lebih efektif, santun, dan sesuai kaidah EYD V tanpa mengubah makna.'`, `badge: 'EYD V & Akademik'`
2. `frontend/src/components/layout/Navbar.tsx` (Baris 59–60, 199)
   - **Current**: `desc: 'Tulis ulang teks tugas agar natural & lolos Turnitin'`, `badge: 'Turnitin'`, dan di `BENTO_QUICK_TOOLS` `desc: 'Lolos Turnitin'`
   - **Required**: `desc: 'Sempurnakan gaya bahasa & tata kalimat akademik'`, `badge: 'Akademik'`, dan di `BENTO_QUICK_TOOLS` `desc: 'Gaya Bahasa Baku'`
3. `frontend/src/app/tools/parafrase/page.tsx` (Baris 13, 74, 119, 134, 137)
   - **Current**: `description` menyebut `anti-plagiat`; badge `Lolos Turnitin`; `<RelatedKamusTerms description="...dan teknik lolos Turnitin:" />`; FAQ `"Bagaimana cara memparafrase teks tugas agar lolos Turnitin dan tidak plagiat?"`
   - **Required**: Ubah seluruhnya menjadi fokus **penyuntingan kalimat efektif, variasi kosakata baku, dan etika sitasi ilmiah** (tanpa kata `lolos Turnitin` atau `anti-plagiat`).
4. `frontend/src/app/tools/parafrase/[slug]/page.tsx` (Baris 85, 88, 91)
   - **Current**: `description="...mengenai algoritma anti-plagiarisme kami."` dan FAQ `"Apakah hasil teks aman dari deteksi Turnitin?"` dengan jawaban menekan *similarity* Turnitin.
   - **Required**: Ganti FAQ menjadi `"Bagaimana cara menjaga orisinalitas dan sitasi saat menggunakan alat parafrase?"` dengan jawaban edukatif tentang penyuntingan gaya bahasa dan kewajiban mencantumkan sumber kutipan asli.
5. `frontend/src/app/tools/makalah-builder/page.tsx` (Baris 108)
   - **Current**: `Karena AI ini melakukan generasi kata demi kata yang unik, hasilnya kemungkinan besar lolos dari deteksi plagiarisme (Turnitin).`
   - **Required**: `Gunakan kerangka yang dihasilkan sebagai referensi struktur penulisan, lalu kembangkan dengan analisis pribadi dan cantumkan daftar pustaka resmi dari buku atau jurnal rujukan.`
6. `frontend/src/app/kamus/[slug]/page.tsx` (Baris 14, 141)
   - **Current**: `'parafrase'` menyebut `dan lolos Turnitin`; `'turnitin'` memiliki `ctaTitle: 'Turunkan Skor Similaritas Turnitin'` dan `ctaDesc` tentang lolos uji plagiasi.
   - **Required**: Ubah `'parafrase'` menjadi `variasi kosakata baku sesuai EYD V`; ubah `'turnitin'` menjadi `ctaTitle: 'Perbaiki Struktur Kalimat & Kutipan Ilmiah'` dan `ctaDesc: 'Pelajari teknik penyusunan ulang kalimat yang efektif serta biasakan mencantumkan sitasi sumber asli secara tepat.'`.
7. `frontend/src/lib/seo/tools-schema-data.ts` (Baris 165–167)
   - **Current**: `"Tulis ulang kalimat, paragraf, atau artikel untuk menghindari plagiarisme..."` dan FAQ `"Apakah hasil parafrase bisa lolos Turnitin?"`.
   - **Required**: Ubah ke `"Susun ulang kalimat dan paragraf agar lebih efektif, runtut, dan sesuai kaidah penulisan akademik."` dan FAQ `"Apakah alat ini mendukung gaya bahasa formal akademik?"`.
8. `frontend/src/lib/seo/pseo-data.ts` (Baris 285–339, 6587–6835)
   - **Current**: Judul/penjelasan/steps mengandung `"Anti Plagiarisme Turnitin"`, `"Teknik Sintaksis Penghindar Deteksi Similarity"`, `"Lolos Uji Turnitin"`, `"Pastikan rangkaian kata yang identik berturut-turut tidak melebihi 3-4 kata untuk lolos uji Turnitin."`.
   - **Required**: Refactor teks pada entri `parafrase` di `pseo-data.ts` (menggunakan skrip Python `re.sub`) agar berfokus pada **sintaksis SPOK, kohesi paragraf, dan etika sitasi** tanpa klaim menghindari deteksi Turnitin.

**Why**: Kebijakan *Google Publisher Policies (Enabling Dishonest Behavior)* menolak situs yang mempromosikan cara mengakali sistem deteksi plagiarisme akademik.  
**How**: Gunakan `edit_file` pada komponen TSX/TS dan skrip Python untuk membersihkan `pseo-data.ts`, lalu verifikasi dengan grep bahwa `lolos turnitin`, `penghindar deteksi`, `aman dari deteksi turnitin` berjumlah `0`.

---

### 2. 🔴 CRITICAL / BLOCKER — Hilangkan Boilerplate Identik pada 220/295 Halaman pSEO (`pseo-data.ts`)

**File**: `frontend/src/lib/seo/pseo-data.ts`  
**Component**: Objek `PSEO_DATA` (`solution.result` dan `solution.steps`)  
**Current state**: 220 dari 295 spoke memiliki `solution.result` diawali `"Penyelesaian tugas untuk topik ..."` dan mengulang 4 string `steps` yang 100% identik kata per kata.  
**Required state**: 0 spoke memakai `"Penyelesaian tugas untuk topik ..."` dan 0 duplikasi massal 4-step boilerplate. Setiap spoke memiliki `solution.result` dan `solution.steps` spesifik sesuai `toolId`, `h1`, dan `initialPrompt` masing-masing (minimal 3 langkah konkret yang relevan dengan topik/mata pelajaran).  
**Why**: Google AdSense mengklasifikasikan ratusan URL pSEO dengan pola solusi identik sebagai *Low Value Content / Scaled Content Abuse*.  
**How**:
1. Tulis skrip Python di `scratch/` untuk membaca seluruh 295 entri `PSEO_DATA`.
2. Untuk setiap entri yang `solution.result` diawali `"Penyelesaian tugas untuk topik"`, generate `solution.result` dan `solution.steps` (4 langkah) yang spesifik mengacu pada `item['toolId']`, `item['h1']`, dan `item['initialPrompt']` (atau kategori mata pelajaran) sehingga tidak ada dua entri dengan teks langkah yang identik massal.
3. Jalankan audit ulang `python scratch/audit_pseo.py` untuk memastikan `"Results starting with 'Penyelesaian tugas untuk topik': 0 / 295"`.

---

### 3. 🟡 GAP — Perdalam 16 Entri Kamus di Bawah 250 Kata

**File**: Berkas MDX kamus di `frontend/src/content/kamus/*.mdx` (entri dengan < 250 kata, termasuk `majas-personifikasi`, `fotosintesis`, `aljabar`, `trigonometri`, `pecahan-campuran`, `bilangan-prima`, `asesmen-diagnostik`, `asesmen-formatif`, `asesmen-sumatif`, `hukum-newton`, dan 6 entri lainnya).  
**Component**: Konten MDX kamus + `frontend/src/lib/generated-kamus.json`  
**Current state**: 16 entri kamus < 250 kata (min 200 kata).  
**Required state**: Seluruh 100 entri kamus >= 300 kata (tambahkan bagian contoh soal/penerapan nyata dan kesalahan umum siswa pada masing-masing berkas `.mdx`), lalu kompilasi ulang dengan `node frontend/scripts/generate-mdx.js`.  
**Why**: Halaman glosarium tipis (~200 kata) di `sitemap.xml` menurunkan rata-rata kualitas konten di mata reviewer AdSense.  
**How**: Identifikasi 16 berkas `.mdx` via Python word-count check, perkaya bagian contoh & miskonsepsi di masing-masing `.mdx`, lalu jalankan `node frontend/scripts/generate-mdx.js`.

---

### 4. 🟡 GAP — Perbaiki Dead Forms (`/kontak`, `/guru`), Tombol Mati (`/tools/parafrase`), & Label `"Segera Hadir"` (`/harga`)

1. **Form `/kontak`** — `frontend/src/app/kontak/page.tsx` (Baris 47–72)
   - **Current**: `<form className="space-y-4">` tanpa `onSubmit` / `action`.
   - **Required**: Ekstrak form ke Client Component `frontend/src/app/kontak/ContactForm.tsx` yang menangani `onSubmit` (validasi input, buka `mailto:halo@tugasmu.com?subject=...&body=...` atau kirim ke endpoint, dan tampilkan status sukses toast/alert).
2. **Form `/guru`** — `frontend/src/app/guru/page.tsx` (Baris 131–144)
   - **Current**: `<form>` tanpa `onSubmit` / `action`.
   - **Required**: Ekstrak ke Client Component `frontend/src/app/guru/GuruWaitlistForm.tsx` dengan `onSubmit` yang memvalidasi email, menyimpan/mengonfirmasi pendaftaran waitlist (toast sukses `"Email terdaftar untuk undangan gelombang berikutnya"` + reset input), dan mencegah page reload.
3. **Tombol `"Panduan Tool"`** — `frontend/src/app/tools/parafrase/page.tsx` (Baris 86–89)
   - **Current**: `<button className="...">Panduan Tool</button>` tanpa handler.
   - **Required**: Ubah menjadi `<a href="#panduan-parafrase" ...>` yang mengarah ke `id="panduan-parafrase"` pada section panduan/FAQ di halaman yang sama.
4. **Label `"(Segera Hadir)"`** — `frontend/src/app/harga/PricingClient.tsx` (Baris 126)
   - **Current**: `Fitur &quot;Kelas&quot; (Segera Hadir)`
   - **Required**: Ganti dengan fitur yang sudah aktif/tersedia saat ini: `Akses penuh bank soal & modul ajar prioritas`.

**Why**: Form mati, tombol tanpa aksi, dan label *"Segera Hadir"* memicu penolakan AdSense (*Site Under Construction / Broken Navigation*).

---

### 5. 🟡 GAP — Tambahkan Cookie Consent Banner & Audit Klaim Statistik

1. **Cookie Consent Banner** — Buat `frontend/src/components/CookieBanner.tsx` (`'use client'`) dan pasang di `frontend/src/app/layout.tsx` di dalam `<body>`.
   - **Required**: Banner ringan di bagian bawah layar (muncul hanya jika `localStorage.getItem('cookie_consent')` belum diset) dengan informasi penggunaan cookie Google Analytics & Google AdSense serta tautan ke `/privasi` dan tombol `"Mengerti / Setuju"`.
2. **Audit Klaim Angka Statis** — `frontend/src/components/home/StatsCounter.tsx` & `frontend/src/app/harga/page.tsx`
   - **Required**: Pada `harga/page.tsx` baris 78–115, hapus `aggregateRating` dan `review` statis jika tidak berasal dari ulasan pengguna terverifikasi (untuk mencegah penalti *Review Snippet / Misleading Claims*). Pada `StatsCounter.tsx`, pastikan label bersifat deskriptif akurat (misal `"Ribuan Siswa"`, `"Puluhan Ribu Soal"`, `"Kurikulum Merdeka & K13"`).

---

## Section D: Files to Modify Summary

| File | What Changes | Risk |
|------|-------------|------|
| `frontend/src/components/home/ToolsGrid.tsx` | Hapus badge `"Lolos Turnitin"` -> `"EYD V & Akademik"` | Low |
| `frontend/src/components/layout/Navbar.tsx` | Hapus teks `"lolos Turnitin"` & `"Turnitin"` | Low |
| `frontend/src/app/tools/parafrase/page.tsx` | Hapus klaim Turnitin/anti-plagiat, perbaiki tombol `Panduan Tool` | Low |
| `frontend/src/app/tools/parafrase/[slug]/page.tsx` | Ganti FAQ Turnitin ke etika sitasi | Low |
| `frontend/src/app/tools/makalah-builder/page.tsx` | Hapus klaim lolos Turnitin pada FAQ | Low |
| `frontend/src/app/kamus/[slug]/page.tsx` | Hapus CTA Turnitin pada bridge map | Low |
| `frontend/src/lib/seo/tools-schema-data.ts` | Hapus FAQ Turnitin pada schema parafrase | Low |
| `frontend/src/lib/seo/pseo-data.ts` | Bersihkan teks Turnitin + replace 220 boilerplate `solution` | Medium |
| `frontend/src/content/kamus/*.mdx` (16 files) | Perluas konten kamus < 250 kata menjadi >= 300 kata | Low |
| `frontend/src/lib/generated-kamus.json` | Regenerasi via `node frontend/scripts/generate-mdx.js` | Low |
| `frontend/src/app/kontak/page.tsx` (+ `ContactForm.tsx`) | Fungsikan form kirim pesan | Low |
| `frontend/src/app/guru/page.tsx` (+ `GuruWaitlistForm.tsx`) | Fungsikan form waitlist guru | Low |
| `frontend/src/app/harga/PricingClient.tsx` & `harga/page.tsx` | Hapus `(Segera Hadir)` & hapus static `aggregateRating` | Low |
| `frontend/src/components/CookieBanner.tsx` & `layout.tsx` | Tambah Cookie Consent Banner ringan | Low |

---

## Section E: Verification Protocol

**Definition of Done**: Plan dinyatakan selesai HANYA jika seluruh langkah verifikasi berikut lulus tanpa error:

### Step 1: Audit Keyword Turnitin & Boilerplate pSEO
Command:
```powershell
python -c "
import re
with open('frontend/src/lib/seo/pseo-data.ts', encoding='utf-8') as f: t = f.read()
print('Boilerplate results:', len(re.findall(r'Penyelesaian tugas untuk topik', t)))
print('Turnitin mentions:', len(re.findall(r'lolos.*?turnitin|penghindar deteksi', t, re.I)))
"
```
Expected output:
```
Boilerplate results: 0
Turnitin mentions: 0
```

### Step 2: Audit Word Count Kamus
Command:
```powershell
node frontend/scripts/generate-mdx.js && python -c "
import json, re
k = json.load(open('frontend/src/lib/generated-kamus.json', encoding='utf-8'))
short = [x['slug'] for x in k if len(re.sub(r'<[^>]+>', ' ', x.get('htmlContent','')).split()) < 280]
print('Kamus < 280 words:', len(short), short)
"
```
Expected output: `Kamus < 280 words: 0 []`

### Step 3: Local Next.js Build & OpenNext Cloudflare Bundle
Commands:
```powershell
cd frontend
npx next build
npx @opennextjs/cloudflare build --dangerouslyUseUnsupportedNextVersion
```
Expected output: Exit code `0` pada kedua perintah, dan `Worker saved in .open-next\worker.js`.

### Step 4: Explicit Git Commit, Push & Wrangler Deploy
Commands (hanya stage file yang dimodifikasi untuk task ini — **DILARANG `git add .`**):
```powershell
git add frontend/src/... # daftar file eksplisit dari Section D
git commit -m "fix(adsense): resolve policy compliance, pSEO boilerplate, dead forms, and trust signals"
git push origin main
cd frontend && npx wrangler deploy
```
Expected output: Push ke `origin/main` sukses & `Uploaded tugasmu-frontend`.

### Step 5: Live HTTP Post-Deploy Verification
Command:
```powershell
python -c "
import urllib.request, ssl
ctx = ssl.create_default_context()
for url in ['https://tugasmu.com/', 'https://tugasmu.com/ads.txt', 'https://tugasmu.com/tools/parafrase', 'https://tugasmu.com/kontak', 'https://tugasmu.com/guru', 'https://tugasmu.com/harga']:
    r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mediapartners-Google'}), context=ctx)
    body = r.read().decode('utf-8', errors='ignore')
    assert r.status == 200, f'{url} status {r.status}'
    assert 'Lolos Turnitin' not in body, f'Found Lolos Turnitin on {url}'
    assert 'Segera Hadir' not in body, f'Found Segera Hadir on {url}'
    print(f'PASS: {url} -> HTTP {r.status}')
"
```
Expected output: Semua URL mencetak `PASS: ... -> HTTP 200`.

---

## Section F: Agent Rules (SSOT Global Rules)
> [!IMPORTANT]
> 1. **Zero-Delete Quarantine**: DILARANG menjalankan `rm -rf`, `Remove-Item -Recurse -Force`, atau penghapusan permanen. Pindahkan ke `.trash/` jika perlu menghapus file.
> 2. **Anti-Piggyback Commit**: DILARANG keras `git add .` atau `git commit -am`. Di workspace ini terdapat file WIP lain (`backend/src/routes/generator-soal.ts`, `frontend/src/app/tools/generator-soal/*`). Stage HANYA file pada Section D.
> 3. **Anti-Naive String Patching**: Gunakan `edit_file` atau skrip Python `re.sub` untuk file TSX/TS kompleks; hindari JS `String.replace()` massal yang merusak JSX.
> 4. **CRLF Awareness**: File di repo ini memakai line-ending CRLF; gunakan Python `newline=''` atau `edit_file` yang presisi.
> 5. **No Blind Deploy**: Wajib jalankan `npx next build` + `npx @opennextjs/cloudflare build --dangerouslyUseUnsupportedNextVersion` sebelum `npx wrangler deploy`, lalu verifikasi HTTP 200 live.
