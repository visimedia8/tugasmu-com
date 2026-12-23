# Master Implementation Plan — Studio & Bank Soal Latihan TugasMu

> **Standard:** Precision Planning (Phase 0–3), Koray Semantic SEO Framework (SaaS Primary + Publisher Secondary), GSC Zero-Leak Guardrails, Cloudflare Edge/D1 Hard Locks  
> **Status:** Ready for Autonomous Execution (Zero-Ambiguity Spec)  
> **Last Audited Commit:** `00d451a` (Graphify baseline: `bba1d34d` — stale, update scheduled post-build)

---

## Section A: Context, Goal & Brand SSOT Alignment

**Workspace:** `e:\general workspace\tugasmu.com`  
**Goal:** Membangun section **3-in-1 Studio & Bank Soal Latihan** (`/latihan-soal`, `/latihan-soal/buat`, `/k/[code]`, `/latihan-soal/rekap/[id]`, `/latihan-soal/[jenjang]`, `/latihan-soal/[jenjang]/[slug]`) untuk **Guru/Tutor**, **Orang Tua**, dan **Siswa** yang mampu:
1. Menangkap **main keywords** (*soal latihan*, *buat soal latihan*, *latihan soal online*) dan **long-tail keywords** (*soal latihan [mapel] kelas [X] [topik]*) tanpa kanibalisasi terhadap `/tools/generator-soal`.
2. Menciptakan **viral loop B2B2C** lewat link kuis WhatsApp (`/k/[code]`) tanpa login peserta + rekap nilai pembuat.
3. Mengonversi user gratis ke paket `pro` (Rp29.000/bln) dan `guru` (Rp99.000/bln) via Duitku.

### Brand SSOT Alignment (`.agents/rules/brand-lexicon.md`)
| Atribut | Nilai SSOT | Implikasi pada Section Baru |
| :--- | :--- | :--- |
| **Brand Name** | `TugasMu` | Sapaan wajib: **kamu / tugasmu** |
| **Central Entity** | `Alat Belajar AI Gratis` | Setiap halaman harus menonjolkan fungsi alat belajar aktif |
| **Source Context** | Membantu siswa memahami pelajaran, bukan sekadar memberi jawaban instan | Pembahasan langkah demi langkah + mode belajar mandiri |
| **Primary Playbook** | `SaaS` | `/latihan-soal/buat` & `/harga` adalah Money Pages |
| **Secondary Playbook** | `Publisher` | `/latihan-soal`, `/latihan-soal/[jenjang]/[slug]` & `/blog/*` menangkap traffic organik |
| **Tone / Persona** | Kakak kelas yang pintar, sabar, dan selalu siap bantu | Dilarang: *alat joki tugas*, *cheat sheet*, *curang*, jargon akademis kaku |

### Relevant Scripts & Gates
- `cd frontend && npm run test:seo` (`frontend/scripts/verify-seo.js`)
- `cd frontend && npm run lint:persona` (`frontend/scripts/lint-persona.py --strict`)
- `python "C:\Users\johan\.gemini\config\skills\gsc-zero-leak-guardrails\scripts\verify_gsc_zero_leak.py" .`
- `cd backend && npx wrangler d1 migrations apply <DB_NAME> --local` (dan `--remote` saat deploy)
- `graphify update .` (sinkronisasi knowledge graph pasca perubahan kode)

---

## Section B: Phase 0 Ground-Truth Audit Summary

Audit langsung terhadap codebase, Graphify (`graphify-out/`), dan global SSOT rules menghasilkan tabel gap berikut:

| Component | Expected State | Actual State | Gap? |
| :--- | :--- | :--- | :--- |
| `backend/src/index.ts` (L53–56) | CORS `allowMethods` mendukung `PATCH` & `DELETE` untuk CRUD kuis | `allowMethods: ['POST', 'GET', 'OPTIONS']` | **YES** |
| `backend/migrations/` | Tabel `quiz_sets` & `quiz_attempts` dengan composite indexes | Migrasi terakhir `0012_add_password.sql`; hanya ada `shared_outputs` (`0007`) & `classes`/`assignments` (`0005`) | **YES** |
| `frontend/src/app/tools/generator-soal/GeneratorSoalClient.tsx` | Bisa simpan paket soal, edit per nomor, share link kuis live, rekap nilai | Stateless AI generator (hilang saat refresh, kuis lokal saja, export `.doc` statis) | **YES** |
| `backend/src/middleware/auth.ts` | Enum `tier` konsisten untuk paywall | `'anonymous' \| 'free' \| 'pro' \| 'guru' \| 'kelas' \| 'trial'` (`TIER_LIMITS`: `free: 20, trial: 150, pro: 500, guru: 1000, kelas: 2000`) | **OK (Reuse)** |
| `frontend/src/app/robots.ts` | Memblokir `/k/` dan `/latihan-soal/rekap/` + `/*?*` + 17-AI-Bot Shield | Disallow `/api/`, `/admin/`, `/akun/`, `/s/`, `/*?*` (belum ada `/k/`, `/latihan-soal/rekap/`) | **YES** |
| `frontend/next.config.mjs` | Public `latihan-soal` ter-cache CDN 4 jam; `/latihan-soal/buat`, `/latihan-soal/rekap/*`, `/k/*` wajib `no-store` | Belum memuat `latihan-soal` atau `k` di aturan `headers()` | **YES** |
| `frontend/src/app/sitemap.ts` | Mencakup `/latihan-soal`, `/latihan-soal/buat`, `/latihan-soal/[jenjang]`, & curated `/latihan-soal/[jenjang]/[slug]` | Static `force-static` (`CORE_UPDATE_DATE`), 662 URL, belum ada route `latihan-soal` | **YES** |
| `frontend/src/app/tools/generator-soal/[slug]/page.tsx` (L90) | `kategori="ujian"` (sesuai 13 kategori di `brand-lexicon.md`) | `kategori="persiapan-ujian"` (tidak match klaster blog resmi) | **YES** |
| `graphify-out/GRAPH_REPORT.md` & `graph.json` | Sinkron dengan HEAD (`00d451a`) | Dibangun pada commit `bba1d34d`; blast radius matched **62 nodes & 370 edges** (`index.ts`, `generator-soal`, `sitemap.ts`, `robots.ts`, `Navbar.tsx`, `Footer.tsx`, `share.ts`, `assignments.ts`) | **YES (Update post-build)** |

---

## Section C: Product Strategy, 3-Persona Engine & Monetization Matrix

Satu mesin backend & editor yang sama melayani 3 persona melalui **Preset Konfigurasi** di `/latihan-soal/buat`:

| Persona | Job-to-be-Done | Preset Default | Viral Loop | Monetisasi Target |
| :--- | :--- | :--- | :--- | :--- |
| **Guru & Tutor Bimbel** *(Primary Monetization)* | Buat 15–20 soal HOTS + kisi-kisi + bagikan link ulangan ke grup WA kelas + rekap nilai otomatis | `preset_role: 'guru'`, `kisi_kisi: on`, `exam_mode: on`, timer aktif, sembunyikan pembahasan | **B2B2C:** 1 guru -> 30 murid lewat `/k/[code]` | `guru` (Rp99rb/bln) |
| **Orang Tua (SD/SMP)** *(Hidden Demand)* | Buat 10 soal dari bab buku/catatan anak -> print LKS PDF rapi dengan kunci terpisah atau kerjakan di HP | `preset_role: 'ortu'`, format LKS siap print + kunci di halaman terakhir | Share ke grup WA wali murid | `pro` (Rp29rb/bln) |
| **Siswa / Pejuang Ujian** *(Volume & SEO/AdSense)* | Latihan aktif (active recall) dari bank soal publik atau catatan sendiri + skor & pembahasan instan | `preset_role: 'siswa'`, pembahasan langsung tampil setelah submit | Share tantangan skor ke teman | `pro` (Rp29rb/bln) + AdSense |

### Exact Tier Limit Matrix (Mapped to `backend/src/middleware/auth.ts`)
| Fitur | `anonymous` | `free` | `trial` / `pro` (Rp29rb) | `guru` / `kelas` (Rp99rb+) |
| :--- | :--- | :--- | :--- | :--- |
| Kerjakan bank soal publik `/latihan-soal/*` | Unlimited | Unlimited | Unlimited | Unlimited |
| Generate AI soal/hari | 3x (IP limit) | 20x/hari | 150x / 500x/hari | 1.000x / 2.000x/hari |
| Simpan paket soal (`quiz_sets`) | Tidak (wajib login) | Max **5** paket | Max **30** paket | **Unlimited** (soft cap 500) |
| Share link kuis `/k/[code]` | Tidak | Max **30** peserta/kuis | Max **50** peserta/kuis | **Unlimited** |
| Mode Ujian (timer, acak soal, sembunyikan kunci) | Tidak | Ya (basic) | Ya | Ya + Lock 1x submit/nama |
| Export Rekap Nilai CSV/Excel | Tidak | Lihat di web saja | Download CSV | Download CSV + Analisis soal tersulit |
| Input dari Upload PDF (client-side) | Tidak | Tidak | Ya (max 5 MB) | Ya (max 15 MB) |
| Input dari Foto Catatan (`extract-image` OCR) | Tidak | Tidak | Ya (max 5/hari) | Ya (max 30/hari) |
| Print LKS / Word `.doc` | Basic (watermark) | Basic (watermark) | Tanpa watermark | Tanpa watermark + Header sekolah kustom |

---

## Section D: Koray Semantic SEO & Keyword Ranking Architecture

### 1. Prompt 8 Cannibalization Audit (15 Existing `/tools/generator-soal/[slug]` Spokes)
Semua 15 spoke existing di `frontend/src/lib/seo/pseo-slugs.ts` telah diaudit:
1. `latihan-soal-akm-numerasi-smp`
2. `contoh-soal-pat-matematika-kelas-10`
3. `latihan-soal-biologi-sel-sma`
4. `soal-kuis-sejarah-pergerakan-nasional`
5. `latihan-soal-bahasa-inggris-tenses-smk`
6. `latihan-soal-pat-bahasa-inggris-kelas-10-sma`
7. `soal-olimpiade-sains-nasional-osn-matematika-smp`
8. `kisi-kisi-soal-ujian-madrasah-fiqih-mts`
9. `latihan-soal-hots-fisika-hukum-newton-gerak`
10. `soal-asesmen-kompetensi-minimum-akm-literasi-sma`
11. `soal-generator-pilihan-ganda-ai`
12. `soal-generator-dari-teks-materi`
13. `soal-generator-essay-dan-rubrik`
14. `soal-generator-hots-kurikulum-merdeka`
15. `soal-generator-ulangan-harian-guru`

**Pemisahan Intent & URL (Zero Cannibalization):**
| URL Pattern | Level | Target Keyword Intent | Peran |
| :--- | :--- | :--- | :--- |
| `/tools/generator-soal` (+ 15 spokes) | Tool Money Page | *generator soal AI*, *soal generator online*, *membuat soal dari teks* | Quick AI generator (stateless -> handoff ke Studio) |
| `/latihan-soal` | **Main Pillar Hub** | *soal latihan*, *latihan soal online*, *bank soal SD SMP SMA* | Direktori bank soal interaktif + pintu masuk ke Studio |
| `/latihan-soal/buat` | **SaaS Money Page** | *buat soal latihan*, *cara buat soal latihan online*, *aplikasi pembuat kuis gratis* | Studio CRUD, edit, simpan, share WA, print LKS. **Rule 10.1:** 0 link outbound ke blog! |
| `/latihan-soal/[jenjang]` | Level 2 Hub | *soal latihan SD*, *soal latihan SMP*, *soal latihan SMA*, *SMK*, *Madrasah* | Hub jenjang (5 URL: `sd`, `smp`, `sma`, `smk`, `madrasah`) |
| `/latihan-soal/[jenjang]/[slug]` | Level 3 Spoke | *soal latihan [mapel] kelas [X] [topik]* (non-overlapping dengan 15 spoke di atas) | Bank soal interaktif kurasi (thick SSR + pre-computed quiz) |
| `/k/[code]` | Private/UGC | — | Player kuis WA (`noindex, nofollow`, `Disallow: /k/`, `no-store`) |
| `/latihan-soal/rekap/[id]` | Private/Utility | — | Rekap nilai pembuat (`noindex, nofollow`, `Disallow: /latihan-soal/rekap/`, `no-store`) |

### 2. Conversion Intent Stack (Hybrid SaaS + Publisher)
- **Layer 1 (Problem Awareness — Existing Blog/Kamus):** `/blog/[kategori]/[slug]` & `/kamus/[slug]` -> link kontekstual ke `/latihan-soal/[jenjang]/[slug]` atau `/latihan-soal`.
- **Layer 2 (Consideration / Quality Nodes — 3 Artikel Baru):**
  1. `/blog/kurikulum-merdeka/alternatif-quizizz-google-forms-guru-indonesia`
  2. `/blog/kurikulum-merdeka/aplikasi-pembuat-soal-ulangan-harian-terbaik`
  3. `/blog/tips-belajar/cara-membuat-soal-latihan-anak-sd-di-rumah`
- **Layer 3 (Evaluation / Money Pages):** `/latihan-soal/buat`, `/guru`, `/tools/generator-soal`.
  - **Koray Rule 10.1 (Hard Ban):** `/latihan-soal/buat` **DILARANG** memiliki link keluar ke `/blog/*`. Hanya boleh menaut ke `/harga`, `/guru`, `/tools/generator-soal`, `/tentang`, `/privasi`, `/syarat`.
- **Layer 4 (Conversion):** `/harga` (Duitku checkout QRIS, E-Wallet, VA).

### 3. Seed 20-Node Initial Curated Topical Map (Zero Overlap dengan 15 Spoke Existing)
| # | URL Slug (`/latihan-soal/[jenjang]/[slug]`) | Target Long-Tail KW | Jenjang / Kelas / Mapel | Reciprocal Inbound Link Source |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `/latihan-soal/sd/pecahan-kelas-5` | soal latihan pecahan kelas 5 SD | SD / 5 / Matematika | `/blog/matematika` |
| 2 | `/latihan-soal/sd/bangun-datar-kelas-4` | latihan soal bangun datar kelas 4 SD | SD / 4 / Matematika | `/blog/matematika` |
| 3 | `/latihan-soal/sd/ekosistem-dan-rantai-makanan-kelas-5` | soal latihan ekosistem kelas 5 SD | SD / 5 / IPA | `/blog/ipa` |
| 4 | `/latihan-soal/sd/ide-pokok-paragraf-kelas-6` | latihan soal ide pokok kelas 6 SD | SD / 6 / B. Indonesia | `/blog/bahasa-indonesia` |
| 5 | `/latihan-soal/sd/operasi-hitung-campuran-kelas-6` | soal latihan operasi hitung campuran kelas 6 | SD / 6 / Matematika | `/blog/matematika` |
| 6 | `/latihan-soal/sd/sifat-cahaya-dan-bunyi-kelas-4` | latihan soal sifat cahaya kelas 4 SD | SD / 4 / IPA | `/blog/ipa` |
| 7 | `/latihan-soal/smp/aljabar-dasar-kelas-7` | soal latihan aljabar kelas 7 SMP | SMP / 7 / Matematika | `/blog/matematika` |
| 8 | `/latihan-soal/smp/sistem-pencernaan-kelas-8` | latihan soal sistem pencernaan kelas 8 | SMP / 8 / IPA | `/blog/ipa` |
| 9 | `/latihan-soal/smp/teks-eksposisi-kelas-8` | soal latihan teks eksposisi kelas 8 | SMP / 8 / B. Indonesia | `/blog/bahasa-indonesia` |
| 10 | `/latihan-soal/smp/teorema-pythagoras-kelas-8` | latihan soal teorema pythagoras kelas 8 | SMP / 8 / Matematika | `/blog/matematika` |
| 11 | `/latihan-soal/smp/simple-present-tense-kelas-7` | soal latihan simple present tense kelas 7 | SMP / 7 / B. Inggris | `/blog/bahasa-inggris` |
| 12 | `/latihan-soal/sma/persamaan-kuadrat-kelas-10` | soal latihan persamaan kuadrat kelas 10 | SMA / 10 / Matematika | `/blog/matematika` |
| 13 | `/latihan-soal/sma/ikatan-kimia-kelas-10` | latihan soal ikatan kimia kelas 10 | SMA / 10 / Kimia | `/blog/ipa` |
| 14 | `/latihan-soal/sma/turunan-fungsi-aljabar-kelas-11` | soal latihan turunan fungsi kelas 11 | SMA / 11 / Matematika | `/blog/matematika` |
| 15 | `/latihan-soal/sma/passive-voice-kelas-11` | latihan soal passive voice kelas 11 | SMA / 11 / B. Inggris | `/blog/bahasa-inggris` |
| 16 | `/latihan-soal/sma/barisan-deret-aritmatika-kelas-10` | soal latihan barisan dan deret kelas 10 | SMA / 10 / Matematika | `/blog/matematika` |
| 17 | `/latihan-soal/smk/jurnal-umum-akuntansi-kelas-10` | latihan soal jurnal umum akuntansi SMK | SMK / 10 / Akuntansi | `/tools/akuntansi-solver` |
| 18 | `/latihan-soal/smk/jaringan-dasar-tkj-kelas-10` | soal latihan jaringan dasar TKJ SMK | SMK / 10 / Kejuruan | `/blog/informatika` |
| 19 | `/latihan-soal/madrasah/ilmu-tajwid-nun-mati-tanwin` | latihan soal tajwid nun mati dan tanwin | Madrasah / 7 / Fikih/Quran | `/tools/tajwid` |
| 20 | `/latihan-soal/madrasah/nahwu-mubtada-khobar` | soal latihan mubtada khobar nahwu | Madrasah / 8 / Bahasa Arab | `/tools/nahwu-shorof` |

### 4. Koray Momentum Calendar (Rule 10.5)
- **Wave 1 (Day 1 Launch — Simultaneous Publish):** Rilis `/latihan-soal`, 5 hub `/latihan-soal/[jenjang]`, dan **20 Bank Soal spokes secara bersamaan** untuk memicu re-evaluasi algoritma Google.
- **Wave 2 (Weeks 2–4):** Rilis 3 artikel Layer-2 Quality Nodes (dengan interval acak: hari ke-9, ke-17, ke-24).
- **Content Bench:** Selalu simpan cadangan **10 paket Bank Soal** siap terbit.
- **Wave 3 (Bulan 2+):** Drip paket soal tambahan pada **interval acak (patternless)**; hindari push besar selama periode Core Update + 2–3 minggu pasca-update.

### 5. Koray Document Model Mandate (Rule 10.8) untuk `/latihan-soal/[jenjang]/[slug]`
Setiap halaman spoke **WAJIB** di-render SSR oleh Server Component (BUKAN `'use client'` kosong):
1. **Declarative `<h1>`** (`<= 60` karakter, non-Boolean).
2. **Direct Answer Block** (`>= 50` kata sebelum `<h2>` pertama, memuat fakta kurikulum, jumlah soal, cakupan sub-topik, dan tingkat kesulitan).
3. **Money Page CTA di Top 20%:** Tombol/link ke `/latihan-soal/buat` ("Buat Versi Soal Sendiri dengan AI").
4. **Pre-Computed Interactive Quiz:** Client component langsung menampilkan 10 soal nyata (bukan form kosong) yang bisa langsung dikerjakan + skor & pembahasan instan.
5. **Minimal 2 `<h2>` Semantik** (urutan atribut: *Unique -> Root -> Rare*) dengan kalimat transisi **H2→H2 Bridge** dan `>= 350` kata narasi unik per topik (**DILARANG** variable swap!).
6. **Minimal 1 Tabel Terstruktur:** Ringkasan kisi-kisi / indikator / rumus kunci dengan kalimat pengantar lengkap + titik dua sebelum list/tabel (Rule 23).
7. **Contextual Internal Links:** `>= 1` link ke Level 1 (`/kamus/[slug]`), `>= 1` link ke Level 2 (`/latihan-soal/[jenjang]`), dan sibling spokes.
8. **JSON-LD Schema (serialized via `JSON.stringify`):** `Quiz` + `LearningResource` + `FAQPage` (3–5 Q&A) + `BreadcrumbList` (deduplikasi: jangan render `BreadcrumbList` ganda jika komponen `<Breadcrumb />` sudah merender).

---

## Section E: Ordered Technical Implementation Plan

### PHASE 1 — MVP (Studio CRUD, Live Quiz `/k/[code]`, Rekap Nilai & GSC Lockdown)

#### 1. 🔴 CRITICAL — D1 Schema Migration
- **File:** `backend/migrations/0013_quiz_sets.sql` *(Create)*
- **Component:** Tabel `quiz_sets` dan `quiz_attempts` + composite indexes
- **Current state:** Tidak ada tabel penyimpanan paket soal atau hasil pengerjaan kuis (terakhir `0012_add_password.sql`).
- **Required state:** Dua tabel SQLite/D1 dengan strict B-tree index (nol `OR LIKE`).
- **Why:** Tanpa tabel persisten, paket soal hilang saat refresh dan guru/ortu tidak bisa membagikan link kuis `/k/[code]`.
- **How:** Tulis DDL persis berikut lalu jalankan `npx wrangler d1 migrations apply`:
```sql
-- 0013_quiz_sets.sql
CREATE TABLE IF NOT EXISTS quiz_sets (
  id              TEXT PRIMARY KEY,
  short_code      TEXT NOT NULL UNIQUE,
  user_id         TEXT NOT NULL,
  title           TEXT NOT NULL,
  jenjang         TEXT NOT NULL,
  kelas           TEXT,
  kurikulum       TEXT NOT NULL DEFAULT 'merdeka',
  mata_pelajaran  TEXT,
  preset_role     TEXT NOT NULL DEFAULT 'siswa', -- 'siswa' | 'guru' | 'ortu'
  questions_json  TEXT NOT NULL,                 -- JSON array of QuestionItem
  kisi_kisi_json  TEXT,                          -- JSON array of KisiItem (nullable)
  settings_json   TEXT NOT NULL DEFAULT '{}',    -- { exam_mode, shuffle, time_limit_min, show_answers_after, max_participants, require_unique_name, school_header }
  status          TEXT NOT NULL DEFAULT 'active', -- 'active' | 'closed' | 'archived'
  play_count      INTEGER NOT NULL DEFAULT 0,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_quiz_sets_user_created
  ON quiz_sets (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_sets_code
  ON quiz_sets (short_code);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id                TEXT PRIMARY KEY,
  quiz_id           TEXT NOT NULL,
  participant_name  TEXT NOT NULL,
  participant_class TEXT,
  user_id           TEXT,                        -- nullable (guest allowed)
  answers_json      TEXT NOT NULL,               -- JSON map { "1": "A", "2": "C" }
  score             INTEGER NOT NULL DEFAULT 0,  -- jumlah benar pilgan
  max_score         INTEGER NOT NULL DEFAULT 0,  -- total soal pilgan
  percentage        INTEGER NOT NULL DEFAULT 0,
  duration_sec      INTEGER NOT NULL DEFAULT 0,
  submitted_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (quiz_id) REFERENCES quiz_sets(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_quiz_submitted
  ON quiz_attempts (quiz_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user
  ON quiz_attempts (user_id, submitted_at DESC);
```

#### 2. 🔴 CRITICAL — Backend CORS & Route Mounting
- **File:** `backend/src/index.ts` *(Modify)*
- **Component:** `cors(...)` middleware (L53–56) & router mount
- **Current state:** `allowMethods: ['POST', 'GET', 'OPTIONS']` dan belum ada route `/api/quizzes`.
- **Required state:** `allowMethods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS']` dan `app.route('/api/quizzes', quizzes)`.
- **Why:** Browser preflight akan memblokir `PATCH` (edit soal) dan `DELETE` (hapus paket soal) tanpa ini.
- **How:** Update config `cors` di L53–56, import `{ quizzes } from './routes/quizzes'`, dan daftarkan `app.route('/api/quizzes', quizzes)` di bawah `app.route('/api/share', share)`.

#### 3. 🔴 CRITICAL — Backend Quizzes API (9 Endpoints + Server-Side Grading)
- **File:** `backend/src/routes/quizzes.ts` *(Create)*
- **Component:** Hono router `quizzes`
- **Current state:** Belum ada.
- **Required state:** 9 endpoint lengkap dengan validasi input, ownership check, tier enforcement, dan **zero answer leak** saat `exam_mode: true`:
  1. `POST /api/quizzes` *(Auth)* — Simpan paket soal baru. Cek batas jumlah `quiz_sets` aktif sesuai tier (`free: 5`, `trial`/`pro: 30`, `guru`/`kelas: 500`). Generate `short_code` 6 karakter unambiguous (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`, retry max 5x jika UNIQUE collision).
  2. `GET /api/quizzes/mine` *(Auth)* — List paket soal milik `authUser.userId`, bounded `LIMIT 50`, `ORDER BY created_at DESC`, gunakan kolom eksplisit (jangan kembalikan `questions_json` penuh di list agar hemat bandwidth/CPU).
  3. `GET /api/quizzes/:id` *(Auth + Owner)* — Detail paket soal lengkap untuk diedit di Studio.
  4. `PATCH /api/quizzes/:id` *(Auth + Owner)* — Update `title`, `questions_json`, `kisi_kisi_json`, `settings_json`, `status`, `updated_at = CURRENT_TIMESTAMP`.
  5. `DELETE /api/quizzes/:id` *(Auth + Owner)* — Soft-archive atau delete paket soal beserta `quiz_attempts`.
  6. `POST /api/quizzes/regenerate-one` *(Auth + RateLimit)* — Regenerate **1 butir soal** saja menggunakan `callOpenRouter` (kirim konteks mapel/jenjang/topik/soal nomor tsb, kembalikan JSON 1 `QuestionItem`).
  7. `GET /api/quizzes/play/:code` *(Public — Guest OK)* — Ambil metadata & daftar soal untuk player `/k/[code]`. **SECURITY LOCK:** Jika `settings.exam_mode === true` atau `!settings.show_answers_after`, **strip** field `answer` dan `explanation` dari response JSON agar murid tidak bisa mengintip kunci lewat DevTools Network!
  8. `POST /api/quizzes/play/:code/submit` *(Public — Guest OK)* — Terima `{ participant_name, participant_class, answers, duration_sec }`. Cek `status === 'active'` & `max_participants` (sesuai tier pemilik jika tidak unlimited). **Server-side grading:** hitung `score`, `max_score`, `percentage` dari `questions_json` di D1. Simpan ke `quiz_attempts`, increment `play_count = play_count + 1` via `waitUntil`. Kembalikan skor, plus `review` (kunci & pembahasan) hanya jika `show_answers_after !== false`.
  9. `GET /api/quizzes/:id/attempts` *(Auth + Owner)* — Return daftar `quiz_attempts` (`LIMIT 100`, `ORDER BY submitted_at DESC`) + agregasi `question_stats` (`no`, `correct_count`, `wrong_count`, `accuracy_pct`) yang dihitung in-memory dari JSON attempts.

#### 4. 🔴 CRITICAL — Creator Studio (Money Page)
- **File:** `frontend/src/app/latihan-soal/buat/page.tsx` & `frontend/src/app/latihan-soal/buat/BuatSoalStudioClient.tsx` *(Create)*
- **Component:** Server Component wrapper + Client Studio editor
- **Current state:** Belum ada (hanya `/tools/generator-soal` stateless).
- **Required state:**
  - `page.tsx`: Self-referencing `alternates.canonical: '/latihan-soal/buat'`, `openGraph.url: '/latihan-soal/buat'`. SSR H1 (*Buat Soal Latihan & Kuis Online Gratis*), Direct Answer Block `>= 50` kata, `SoftwareApplication` + `FAQPage` JSON-LD. **Koray Rule 10.1:** 0 link outbound ke `/blog/*`.
  - `BuatSoalStudioClient.tsx`:
    - **3 Preset Persona Switcher:** `Guru / Tutor`, `Orang Tua (SD/SMP)`, `Siswa`.
    - **Mode Input:** Generate AI (reuse `/api/tools/generator-soal`), Paste Teks Materi, atau Tambah Manual.
    - **Inline Question Editor:** Edit teks soal, edit opsi A–E, pilih kunci benar, edit pembahasan, hapus nomor, tambah nomor, atau tombol **Regenerate 1 Soal**.
    - **Pengaturan Kuis:** Judul, `exam_mode`, acak urutan soal, timer (menit), tampilkan pembahasan setelah selesai, header sekolah kustom (untuk print).
    - **Save & Share:** Simpan ke `POST /api/quizzes` -> tampilkan `https://tugasmu.com/k/[short_code]`, tombol Salin Link, **Bagikan ke WhatsApp** (`https://wa.me/?text=...`), tombol Lihat Rekap (`/latihan-soal/rekap/[id]`), Download Word `.doc`, dan Print LKS.
    - **Handoff Receiver:** Saat mount, baca `sessionStorage.getItem('tugasmu_quiz_draft')` (dikirim dari `/tools/generator-soal`), muat ke editor, lalu hapus key tersebut.

#### 5. 🔴 CRITICAL — Live Quiz Player (`/k/[code]`)
- **File:** `frontend/src/app/k/[code]/page.tsx` & `frontend/src/app/k/[code]/QuizPlayerClient.tsx` *(Create)*
- **Component:** Public zero-login player
- **Current state:** Belum ada.
- **Required state:**
  - `metadata`: `robots: { index: false, follow: false }` (Zero-Leak Private/UGC).
  - `QuizPlayerClient.tsx`: Ambil `GET /api/quizzes/play/:code` -> form Nama Lengkap + Kelas (no login required) -> countdown timer (jika aktif) -> tombol Ragu-ragu & navigasi nomor -> submit ke `POST /api/quizzes/play/:code/submit` -> layar hasil (skor, persentase, dan pembahasan jika diizinkan).
  - Mobile-first `dvh`, hitbox `>= 44px`.

#### 6. 🔴 CRITICAL — Rekap Nilai & Analisis Soal (`/latihan-soal/rekap/[id]`)
- **File:** `frontend/src/app/latihan-soal/rekap/[id]/page.tsx` & `frontend/src/app/latihan-soal/rekap/[id]/RekapClient.tsx` *(Create)*
- **Component:** Creator analytics dashboard
- **Current state:** Belum ada.
- **Required state:**
  - `metadata`: `robots: { index: false, follow: false }`.
  - Ringkasan: Total Peserta, Rata-rata Nilai, Nilai Tertinggi/Terendah.
  - Tabel **Analisis Soal Tersulit** (persentase benar per nomor, highlight `< 50%` merah).
  - Tabel **Daftar Nilai Peserta** (Nama, Kelas, Skor, Waktu Submit, Durasi).
  - Tombol **Export CSV** (gated ke `pro`/`guru`/`kelas`; user `free` melihat tombol upgrade ke `/harga`).

#### 7. 🟡 GAP — Handoff dari `/tools/generator-soal` ke Studio
- **File:** `frontend/src/app/tools/generator-soal/GeneratorSoalClient.tsx` *(Modify)*
- **Component:** Action bar di tab `kuis` & `naskah`
- **Current state:** Hasil hanya bisa disalin atau diunduh `.doc`.
- **Required state:** Tambahkan tombol **"Simpan, Edit & Bagikan Link Kuis"** yang menyimpan `{ title, filter, structured }` ke `sessionStorage.setItem('tugasmu_quiz_draft', ...)` lalu memanggil `router.push('/latihan-soal/buat')` (ZERO `?query=` HTML hrefs).

#### 8. 🟡 GAP — Integrasi Akun, Navbar, Footer & Halaman Guru
- **Files:** `frontend/src/app/akun/page.tsx`, `frontend/src/components/layout/Navbar.tsx`, `frontend/src/components/layout/Footer.tsx`, `frontend/src/app/guru/page.tsx` *(Modify)*
- **Required state:**
  - `akun/page.tsx`: Tambah tab **"Paket Soal Saya"** memanggil `GET /api/quizzes/mine` dengan aksi Edit, Salin Link WA, Rekap, Hapus.
  - `Navbar.tsx`: Tambah link `Bank Soal Latihan` (`/latihan-soal`) dan `Buat Soal & Kuis` (`/latihan-soal/buat`) di kategori `Pelajaran & Ujian` (tanpa menambah bloated mega-menu >50 link).
  - `Footer.tsx`: Tambah link `Bank Soal Latihan` (`/latihan-soal`) di kolom `Layanan`.
  - `guru/page.tsx`: Tambah kartu CTA utama ke `/latihan-soal/buat` (tanpa `?mode=` href; gunakan `QueryRouterButton` jika perlu state).

#### 9. 🔴 CRITICAL — GSC Zero-Leak (`robots.ts` & `next.config.mjs`)
- **File:** `frontend/src/app/robots.ts` *(Modify)*
  - **Current state:** `disallow: ['/api/', '/admin/', '/akun/', '/s/', '/*?*']`
  - **Required state:** `disallow: ['/api/', '/admin/', '/akun/', '/s/', '/k/', '/latihan-soal/rekap/', '/*?*']`
- **File:** `frontend/next.config.mjs` *(Modify)*
  - **Current state:** CDN 4h cache hanya pada `blog|kamus|tools|harga|tentang|kontak|kebijakan-editorial|redaksi|privasi|syarat|peta-situs`; `no-store` hanya pada `admin|akun|guru|api|masuk|daftar`.
  - **Required state:**
    - Tambahkan `latihan-soal` ke CDN cache public routes (khusus hub & `[jenjang]/[slug]`).
    - Tambahkan rule `no-store` untuk `/latihan-soal/buat`, `/latihan-soal/rekap/:path*`, dan `/k/:path*`.

---

### PHASE 2 — Persona Polish, Upload PDF/Foto & Monetisasi

#### 10. 🟡 GAP — Print-Ready LKS / Worksheet Mode
- **File:** `frontend/src/app/latihan-soal/buat/BuatSoalStudioClient.tsx` & `frontend/src/app/globals.css` *(Modify)*
- **Required state:** Styling `@media print` khusus yang menyembunyikan navbar/footer/sidebar, menampilkan **Kop LKS** (Nama Sekolah/Judul, Nama Siswa, Kelas, Tanggal, Nilai), jarak jawaban rapi, dan `page-break-before: always` sebelum bagian **Kunci Jawaban & Pembahasan** (sangat dicari Orang Tua SD & Guru).

#### 11. 🟡 GAP — Input Materi dari Upload PDF (Client-Side) & Foto Catatan (OCR)
- **Files:** `frontend/src/app/latihan-soal/buat/BuatSoalStudioClient.tsx` *(Modify)*, `backend/src/routes/quizzes.ts` *(Modify)*
- **Required state:**
  - **PDF:** Ekstrak teks di browser via dynamic import `pdfjs-dist` (0 beban CPU Cloudflare Worker, potong max 8.000 karakter) — gated ke `trial`/`pro`/`guru`/`kelas`.
  - **Foto Catatan:** Endpoint `POST /api/quizzes/extract-image` (max 4 MB base64 image, gated ke `trial`/`pro`/`guru`/`kelas`, panggil vision model via OpenRouter untuk ekstrak teks pelajaran).

#### 12. 🟡 GAP — Paywall Enforcement & Upgrade Modal
- **File:** `backend/src/routes/quizzes.ts` & `frontend/src/components/shared/UsageLimitModal.tsx` *(Modify)*
- **Required state:** Kembalikan kode error terstandar `{ success: false, code: 'TIER_LIMIT', message, required_tier }` (HTTP `403`) saat user melewati batas `quiz_sets`, `max_participants`, atau fitur CSV/PDF/Foto, lalu tampilkan modal upgrade langsung ke `/harga`.

---

### PHASE 3 — SEO Growth Engine (Bank Soal Publik, Main & Long-Tail KW)

#### 13. 🔴 CRITICAL — Static Curated Bank Soal Data SSOT (0 D1 Reads)
- **File:** `frontend/src/data/bank-soal/types.ts` & `frontend/src/data/bank-soal/index.ts` *(Create)*
- **Current state:** Belum ada.
- **Required state:** Export `BANK_SOAL_JENJANG` (`sd`, `smp`, `sma`, `smk`, `madrasah`) dan `BANK_SOAL_PACKS` (20 paket kurasi dari Section D.3). Setiap item memiliki: `slug`, `jenjang`, `kelas`, `mapel`, `kurikulum`, `h1`, `title`, `description`, `directAnswer` (`>= 50` kata unik), `proseSections` (`>= 2` H2 unik, total `>= 350` kata, H2->H2 bridge), `summaryTable` (indikator/rumus), `questions` (10 soal nyata + kunci + pembahasan), `faqs` (3–5 Q&A), `relatedKamusSlugs`, `relatedBlogCategory`, `updatedAt` (ISO-8601 deterministik).

#### 14. 🔴 CRITICAL — Public Hub & Spokes (Koray Document Model)
- **Files *(Create)*:**
  - `frontend/src/app/latihan-soal/page.tsx` (Main Pillar Hub — *soal latihan*, *latihan soal online*)
  - `frontend/src/app/latihan-soal/[jenjang]/page.tsx` (Level 2 Hub — `generateStaticParams` hanya 5 jenjang valid; `notFound()` selain itu)
  - `frontend/src/app/latihan-soal/[jenjang]/[slug]/page.tsx` (Level 3 Spoke — `generateStaticParams` dari `BANK_SOAL_PACKS`; `notFound()` jika slug tidak valid)
  - `frontend/src/components/latihan-soal/InteractiveBankSoalPlayer.tsx` (Client component untuk mengerjakan 10 soal kurasi langsung di halaman — **pre-computed, tidak pernah kosong**)
- **Required state:**
  - Zero-DB `generateMetadata()` (100% dari static `BANK_SOAL_PACKS`).
  - Self-referencing `alternates.canonical` & `openGraph.url` di semua halaman.
  - Rethrow guard `NEXT_NOT_FOUND` / `NEXT_REDIRECT` jika ada `try/catch`.
  - JSON-LD `Quiz` + `LearningResource` + `FAQPage` + `BreadcrumbList`.

#### 15. 🟡 GAP — Perbaikan Kategori Blog Rusak di Generator Soal Spoke
- **File:** `frontend/src/app/tools/generator-soal/[slug]/page.tsx` (L90) *(Modify)*
- **Current state:** `<RelatedBlogArticles kategori="persiapan-ujian" categoryLabel="Latihan Soal & Ujian" />`
- **Required state:** `<RelatedBlogArticles kategori="ujian" categoryLabel="Latihan Soal & Ujian" />`
- **Why:** Menyelaraskan dengan 13 kategori resmi di `brand-lexicon.md` agar tidak merender list kosong.

#### 16. 🔴 CRITICAL — Sitemap, Semantic Mesh, Layer-2 Articles & Graphify Update
- **Files *(Modify/Create)*:**
  - `frontend/src/app/sitemap.ts`: Tambahkan `/latihan-soal`, `/latihan-soal/buat`, 5 hub `/latihan-soal/[jenjang]`, dan 20 spoke `/latihan-soal/[jenjang]/[slug]` dengan `<lastmod>` deterministik (`new Date(pack.updatedAt)` — **DILARANG** `new Date()` kosong).
  - `frontend/src/lib/seo/semantic-mesh.ts`: Tambahkan bridge dari blog/kamus ke `/latihan-soal` dan spoke terkait.
  - 3 artikel Layer-2 Quality Nodes di folder MDX blog (via pipeline Koray 3-Pass Prompt 3 -> 4 -> 6, target skor `>= 40/48`, `>= 1.000` kata sesuai SSOT lokal).
  - Jalankan `graphify update .` untuk memperbarui `graphify-out/graph.json` dari commit lama `bba1d34d`.

---

## Section F: Files to Create & Modify Summary

| File | Action | Phase | What Changes | Risk |
| :--- | :--- | :--- | :--- | :--- |
| `backend/migrations/0013_quiz_sets.sql` | Create | 1 | Tabel `quiz_sets` & `quiz_attempts` + composite indexes | Low |
| `backend/src/index.ts` | Modify | 1 | CORS `PATCH`/`DELETE` + mount `/api/quizzes` | Low |
| `backend/src/routes/quizzes.ts` | Create | 1–2 | 9 CRUD/play/grade/analytics endpoints + OCR image | Medium |
| `frontend/src/app/latihan-soal/buat/page.tsx` | Create | 1 | SSR Money Page Studio (Rule 10.1: 0 blog links) | Low |
| `frontend/src/app/latihan-soal/buat/BuatSoalStudioClient.tsx` | Create | 1–2 | 3-persona studio, inline editor, share WA, print LKS, PDF | Medium |
| `frontend/src/app/k/[code]/page.tsx` & `QuizPlayerClient.tsx` | Create | 1 | Public guest quiz player (`noindex, nofollow`) | Low |
| `frontend/src/app/latihan-soal/rekap/[id]/page.tsx` & `RekapClient.tsx` | Create | 1 | Creator score table, item analysis, CSV export (`noindex`) | Low |
| `frontend/src/app/tools/generator-soal/GeneratorSoalClient.tsx` | Modify | 1 | Handoff `sessionStorage` -> `/latihan-soal/buat` | Low |
| `frontend/src/app/akun/page.tsx` | Modify | 1 | Tab "Paket Soal Saya" | Low |
| `frontend/src/components/layout/Navbar.tsx` & `Footer.tsx` | Modify | 1 | Navigasi `/latihan-soal` & `/latihan-soal/buat` | Low |
| `frontend/src/app/guru/page.tsx` | Modify | 1 | CTA ke `/latihan-soal/buat` | Low |
| `frontend/src/app/robots.ts` | Modify | 1 | Disallow `/k/` & `/latihan-soal/rekap/` | Low |
| `frontend/next.config.mjs` | Modify | 1 | CDN cache `latihan-soal` + `no-store` privat | Medium |
| `frontend/src/data/bank-soal/*` | Create | 3 | 20 curated static Bank Soal packs (0 D1 reads) | Low |
| `frontend/src/app/latihan-soal/page.tsx` | Create | 3 | Main Pillar Hub SSR | Low |
| `frontend/src/app/latihan-soal/[jenjang]/page.tsx` | Create | 3 | 5 Level 2 Jenjang Hubs SSR | Low |
| `frontend/src/app/latihan-soal/[jenjang]/[slug]/page.tsx` | Create | 3 | 20 Level 3 Bank Soal Spokes SSR + pre-computed quiz | Low |
| `frontend/src/components/latihan-soal/InteractiveBankSoalPlayer.tsx` | Create | 3 | Interactive quiz player for curated packs | Low |
| `frontend/src/app/tools/generator-soal/[slug]/page.tsx` | Modify | 3 | Fix `kategori="persiapan-ujian"` -> `"ujian"` | Low |
| `frontend/src/app/sitemap.ts` | Modify | 3 | Tambah seluruh URL publik `latihan-soal` (deterministik) | Low |
| `frontend/src/lib/seo/semantic-mesh.ts` | Modify | 3 | Reciprocal link mesh | Low |

---

## Section G: Verification Protocol & Definition of Done

**Definition of Done:** Plan ini selesai HANYA jika SEMUA check di bawah lulus hijau:

### 1. Backend Migration, Typecheck & Full CRUD Lifecycle E2E
```powershell
cd backend
npx wrangler d1 migrations apply DB --local
npx tsc --noEmit
```
- **Expected:** 0 migration errors, 0 TS errors.
- Jalankan script E2E Node (`POST /api/quizzes` -> `GET /mine` -> `GET /:id` -> `PATCH /:id` -> `GET /play/:code` [pastikan `answer` ter-strip saat `exam_mode: true`] -> `POST /play/:code/submit` [verifikasi skor server-side] -> `GET /:id/attempts` -> `DELETE /:id`).

### 2. Frontend Typecheck, Lint, Persona & Build
```powershell
cd frontend
npx tsc --noEmit
npx eslint <all_changed_files>
npm run test:seo
npm run lint:persona
python "C:\Users\johan\.gemini\config\skills\gsc-zero-leak-guardrails\scripts\verify_gsc_zero_leak.py" .
npm run build
```
- **Expected:** 0 TS/ESLint errors, 0 `[FAIL]` pada `verify_gsc_zero_leak.py`, build sukses tanpa warning broken routes.

### 3. Raw SSR HTML & Robots Verification (Local)
- `curl` raw HTML pada `/latihan-soal`, `/latihan-soal/buat`, dan `/latihan-soal/sd/pecahan-kelas-5`:
  - Harus memuat `<h1>`, Direct Answer Block, dan `>= 2` `<h2>` langsung di HTML mentah (bukan post-JS).
  - `/latihan-soal/buat`: **0** outbound link `<a href="/blog/...">`.
  - Seluruh halaman publik: **0** `<a href="...?...">` query links.
- `curl` raw HTML pada `/k/TEST01` dan `/latihan-soal/rekap/test-id`:
  - Harus memuat `<meta name="robots" content="noindex, nofollow"/>` dan header `Cache-Control: no-store`.

### 4. Post-Deploy Live Gate & Graphify Sync
```powershell
python "C:\Users\johan\.gemini\config\skills\gsc-zero-leak-guardrails\scripts\verify_gsc_zero_leak.py" . --live https://tugasmu.com
graphify update .
```
- **Expected:** `sitemap.xml` HTTP 200 dengan seluruh URL baru mengembalikan HTTP 200 (bukan 308/404/500); `/robots.txt` memuat `/k/` dan `/latihan-soal/rekap/`; Graphify ter-update ke commit terbaru.

---

## Section H: Domain-Specific Guardrails (Wajib Dipatuhi Agent Eksekutor)

> [!IMPORTANT]
> 1. **Zero `?query=` HTML Links:** Karena `robots.txt` memblokir `/*?*`, DILARANG menulis `<Link href="/latihan-soal/buat?mode=guru">`. Gunakan `sessionStorage` + `router.push(...)` atau `<QueryRouterButton>`.
> 2. **Money Page Link-Back Ban (Koray Rule 10.1):** `/latihan-soal/buat` tidak boleh memiliki link outbound ke `/blog/*`.
> 3. **Zero-DB `generateMetadata()`:** Metadata di semua halaman Next.js wajib murni deterministik dari params/static TS data (0 query D1).
> 4. **Anti-Cheat Server-Side Grading:** Saat `exam_mode: true`, endpoint `GET /api/quizzes/play/:code` wajib men-strip `answer` dan `explanation`. Penilaian dilakukan 100% di server saat `POST /play/:code/submit`.
> 5. **Zero Unindexed `OR LIKE` di D1:** Semua query `quiz_sets` & `quiz_attempts` wajib memakai exact B-tree index (`user_id`, `short_code`, `quiz_id`).
> 6. **Strict Edge Cache Split:** `latihan-soal` hub & spokes boleh CDN cache 4 jam, tetapi `/latihan-soal/buat`, `/latihan-soal/rekap/*`, dan `/k/*` wajib `no-store`.
> 7. **Zero-Delete Quarantine:** Jangan gunakan `rm -rf` atau `del /s /q` — pindahkan file tak terpakai ke `.trash/`.
> 8. **No Fake `<lastmod>`:** `sitemap.ts` dilarang memakai `new Date()` kosong. Gunakan ISO-8601 deterministik dari masing-masing record/snapshot.
