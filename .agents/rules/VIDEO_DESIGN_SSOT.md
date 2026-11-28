# VIDEO DESIGN SSOT — TugasMu Remotion Shorts Engine
Last Updated: 2026-11-28
Scope: Project Local SSOT (`e:\general workspace\tugasmu.com`)
Engine Location: `E:\general workspace\remotion-engine\` (CENTRALIZED — DILARANG install `remotion` di `tugasmu.com`)

---

## 1. MANDATORY SYSTEM & ENGINE RULES
1. **Central Remotion Engine:** Seluruh komponen, komposisi, dan tipe data WAJIB dibuat di `E:\general workspace\remotion-engine\src\components\tugasmu\` dan didaftarkan di `E:\general workspace\remotion-engine\src\Root.tsx`.
2. **Zero Audio Track (MUTE ONLY):** Semua komposisi TugasMu **TIDAK BOLEH** merender `<Audio>` atau TTS. Output wajib **mute MP4** (audio/trending sound ditambahkan manual saat upload di TikTok/IG Reels).
3. **Format & Specs:**
   - Resolusi: `1080 × 1920` (9:16 Vertical)
   - Frame Rate: `30 fps`
   - Codec: `h264` (`.mp4`)
   - Durasi Target: **15–30 detik** (`450–900 frames`) via `calculateMetadata` dinamis berdasarkan `props`.

---

## 2. TARGET MARKET, PERSONA & COPYWRITING LOCK
*(Diselaraskan 100% dengan `.agents/rules/brand-lexicon.md` & `seo-architecture-ssot.md`)*

* **Target Audiens (Batch 1 — 30 Video Pertama):**
  * **Segmen Inti:** Pelajar **SMP & SMA/SMK** Indonesia (PR harian, ulangan harian, UTBK/SNBT, Kurikulum Merdeka & K13).
  * **Niche Lanjutan (Batch 2+):** SMK (`laporan-pkl`, `penjelas-kejuruan`) & PAI/Pesantren (`nahwu-shorof`, `tajwid`, `kitab-kuning`).
* **Persona & Tone:**
  * *"Kakak kelas yang pintar, sabar, dan santai."*
  * Sapaan wajib: **`kamu`** / **`tugasmu`**.
  * DILARANG bahasa kaku/birokrat/akademis (*"pada hakikatnya"*, *"secara komprehensif"*, *"pembaca budiman"*).
* **Positioning Brand Wajib:**
  * Tagline / Identity: **`"TugasMu · Asisten AI Belajar & Mengajar"`**
  * Nilai Utama: Membantu siswa dan pengajar memahami konsep, bukan sekadar jawaban instan.
* **Lexicon Forbidden (HARAM muncul di video):**
  * `joki tugas`, `cheat sheet`, `curang`, `contekan`, `auto lulus tanpa belajar`.
* **Ending Bridge & Visual Proof CTA (3 detik terakhir):**
  * **Bridge Line:** Hubungkan langsung dengan materi/masalah barusan (mis. *"Ketemu soal bikin bingung? Jangan cuma cari jawaban."*).
  * **Mini UI Card Mockup:** Wajib merender mini interactive card (input bar *"Tulis soal, materi, atau tugasmu..."* + 3 chips: `✓ Paham Konsepnya`, `✓ Latihan & Evaluasi`, `✓ Siswa & Pengajar`).
  * **Action Pill Button:** Tombol Electric Lime `#b8ff57` dengan link jelas: `tugasmu.com` (atau URL tool).
  * **Trust Signal:** `"100% Gratis · Sesuai Kurikulum Merdeka"`.

---

## 3. BRAND DNA DESIGN TOKENS (1:1 DENGAN WEBSITE)
*(Sumber: `frontend/tailwind.config.ts`, `frontend/src/app/globals.css`, `frontend/src/app/page.tsx`)*

```ts
export const TUGASMU_THEME = {
  colors: {
    navy: '#0f1f3d',      // Hero bg, primary text, dark hook bg
    cream: '#f7f3ec',     // Main paper/canvas background
    lime: '#b8ff57',      // Primary accent, stabilo highlight, CTA pill
    limeDark: '#8acc30',  // Border/accent contrast
    coral: '#ff7c5c',     // Timer bar, warning tag
    gold: '#f5a623',      // Star/badge highlight
    sky: '#0ea5e9',       // Secondary info card/comparison
    red: '#ef4444',       // "Salah / Jebakan" border & strike-through
    white: '#ffffff',     // Card surface
    border: '#e0d9ce',    // Card border
    mutedText: '#4a5568', // Secondary/caption text
  },
  fonts: {
    heading: 'Fraunces',  // Editorial serif untuk Hook & Judul
    body: 'DM Sans',      // Clean geometric sans untuk soal, step, & CTA
  },
  radius: {
    card: 24,             // Scaled 2x from web 12px for 1080px width
    pill: 9999,
  },
} as const;
```

### Typography & Readability Hard-Caps (1080×1920)
* **Hook Heading (`Fraunces` Bold):** `68px – 84px`, `lineHeight: 1.1`, max **8 kata**.
* **Body / Soal / Step (`DM Sans` Medium/Bold):** `44px – 52px`, `lineHeight: 1.25`, max **8–12 kata per card**.
* **Sub-label / Tag (`DM Sans` Bold):** `28px – 32px`, uppercase tracking `0.06em`.
* **Safe Zone 9:16 (WAJIB):**
  * Top Margin: `>= 260px` (hindari status bar & UI atas TikTok/IG).
  * Bottom Margin: `>= 420px` (hindari caption, username, & tombol interaksi).
  * Left/Right Padding: `>= 72px` (area aman kanan dari tombol Like/Comment/Share).
  * **Active Content Box:** `x: 72..1008`, `y: 260..1500`.

---

## 4. ANTI-BORING & ANTI-SLOP MOTION RULES
1. **Zero Intro Logo:** Frame `0` langsung menampilkan Hook kontras tinggi. Watermark `tugasmu.com` kecil (`26px`, opacity `0.65`) ditempatkan di area atas (`y: 180`) atau di CTA akhir.
2. **Aturan 2.5 Detik:** Setiap maksimal **75 frames (2.5 detik)** WAJIB ada perubahan visual (card masuk, *spring* pop, stabilo `#b8ff57` menyala bertahap, *shake* opsi salah, atau *progress bar* bergerak).
3. **3 Variasi Hook Anti-Templated (`hookVariant: 1 | 2 | 3`):**
   * `1`: **Dark Navy Hero** (`bg: #0f1f3d`, teks `#f7f3ec`, kata kunci italic `#b8ff57` — identik dengan Hero `page.tsx`).
   * `2`: **Warm Cream Alert** (`bg: #f7f3ec`, pill badge merah `#ef4444` *"AWAS JEBAKAN"*, teks `#0f1f3d`).
   * `3`: **Split Contrast** (Top `#0f1f3d` pertanyaan, Bottom `#b8ff57` tag/level kelas).

---

## 5. SPESIFIKASI 3 TEMPLATE MASTER (BATCH 1: 30 VIDEO)

### Template A: `TugasmuJebakanSoal` (Durasi: 15–22 detik | 450–660 frames)
* **Target Money Pages:** `/tools/math-solver`, `/tools/simulasi-utbk`, `/tools/generator-soal`
* **Timeline Scene:**
  1. **Hook (0 – 2.5s / 75f):** `hookText` + `subjectBadge` (mis. `"Matematika SMA"` / `"UTBK"`).
  2. **Soal + Timer (2.5s – 8.5s / 180f):** Kartu soal `#ffffff` + opsi A/B/C/D (atau 2 opsi jebakan vs benar) + *countdown bar* `#ff7c5c` menyusut dari 100% → 0%.
  3. **Jebakan Shake (8.5s – 11.5s / 90f):** Opsi jebakan bergetar (*horizontal shake*), border berubah `#ef4444`, muncul label `"Jebakan! Banyak yang pilih ini"`.
  4. **Reveal & Cara Cepat (11.5s – 16.5s / 150f):** Opsi benar menyala dengan stabilo `#b8ff57` + 1–2 baris penjelasan ringkas (*"Pahami konsepnya"*).
  5. **Open-Loop CTA (16.5s – 19.5s / 90f):** Background `#0f1f3d`, pill `#b8ff57` berisi URL pendek tool + `"Gratis · Kurikulum Merdeka"`.

### Template B: `TugasmuBeforeAfter` (Durasi: 18–25 detik | 540–750 frames)
* **Target Money Pages:** `/tools/parafrase`, `/tools/grammar-bahasa-indonesia`, `/tools/grammar-bahasa-inggris`
* **Timeline Scene:**
  1. **Hook (0 – 2.5s / 75f):** Masalah penulisan (mis. `"Kalimat tugasmu masih kaku?"` / `"Grammar ini sering bikin salah!"`).
  2. **Before Card (2.5s – 8.0s / 165f):** Kartu `#ffffff` border `#ef4444`, badge `"SEBELUM"`, garis coret merah animasi muncul di bagian yang salah.
  3. **Transition Wipe (8.0s – 9.0s / 30f):** Pill `"Diproses TugasMu AI"` dengan animasi *spring* `#b8ff57`.
  4. **After Card (9.0s – 16.5s / 225f):** Kartu `#ffffff` border `#8acc30`, badge `"SESUDAH"`, kalimat rapi dengan stabilo `#b8ff57` di bagian yang diperbaiki + 1 baris alasan (*"Kenapa? ..."*).
  5. **Open-Loop CTA (16.5s – 20.0s / 105f):** `"Cek tulisanmu sendiri gratis di tugasmu.com/tools/..."`.

### Template C: `TugasmuCheatCard` (Durasi: 20–30 detik | 600–900 frames)
* **Target Money Pages:** `/tools/rangkuman`, `/tools/math-solver`, `/kamus/[slug]`
* **Timeline Scene:**
  1. **Hook (0 – 2.5s / 75f):** `"1 Menit Paham [Konsep]"` + tag kelas.
  2. **3 Step Cards Berurutan (2.5s – 21.5s / ~190f per step):**
     - Step 1: Definisi / Rumus inti (maks 10 kata).
     - Step 2: Perbandingan / Aturan penting (pakai aksen `#0ea5e9` vs `#b8ff57`).
     - Step 3: 1 Contoh kilat penerapan.
     - *Progress dots* di atas (`1 · 2 · 3`) aktif mengikuti step.
  3. **Open-Loop CTA (21.5s – 25.0s / 105f):** `"Save buat ulangan! Mau latihan soalnya? Cek tugasmu.com"`.

---

## 6. TYPESCRIPT PROPS CONTRACT (UNTUK GEMINI FLASH)
Buat di `E:\general workspace\remotion-engine\src\components\tugasmu\tugasmuTypes.ts`:

```ts
export type HookVariant = 1 | 2 | 3;

export interface TugasmuCTAConfig {
  bridge?: string;    // e.g. "Ketemu soal bikin bingung? Jangan cuma cari jawaban."
  headline: string;   // e.g. "Pahami konsepnya bareng AI"
  toolPath: string;   // e.g. "tugasmu.com"
  trustBadge: string; // e.g. "100% Gratis · Sesuai Kurikulum Merdeka"
}

export interface JebakanSoalProps {
  hookVariant: HookVariant;
  subjectBadge: string;
  hookText: string;
  question: string;
  options: [string, string, string] | [string, string];
  trapIndex: number;
  correctIndex: number;
  trapReason: string;      // Max 10 kata
  quickSolution: string;   // Max 12 kata
  cta: TugasmuCTAConfig;
}

export interface BeforeAfterProps {
  hookVariant: HookVariant;
  subjectBadge: string;
  hookText: string;
  beforeText: string;      // Max 14 kata
  errorHighlight: string;  // Substring yang dicoret merah
  afterText: string;       // Max 14 kata
  fixHighlight: string;    // Substring yang diberi stabilo #b8ff57
  whyItWorks: string;      // Max 12 kata
  cta: TugasmuCTAConfig;
}

export interface CheatCardStep {
  label: string;           // e.g. "LANGKAH 1"
  title: string;           // Max 6 kata
  body: string;            // Max 12 kata
  highlightWord?: string;  // Kata yang diberi stabilo #b8ff57
}

export interface CheatCardProps {
  hookVariant: HookVariant;
  subjectBadge: string;
  hookText: string;
  steps: [CheatCardStep, CheatCardStep, CheatCardStep];
  cta: TugasmuCTAConfig;
}
```

---

## 7. CHECKLIST IMPLEMENTASI & RENDER (BATCH WORKFLOW)
1. **Build Komponen:** Buat folder `E:\general workspace\remotion-engine\src\components\tugasmu\` berisi `theme.ts`, `tugasmuTypes.ts`, `SafeFrame.tsx`, `HookScene.tsx`, `CTAScene.tsx`, serta 3 komposisi (`JebakanSoal.tsx`, `BeforeAfter.tsx`, `CheatCard.tsx`).
2. **Register di `Root.tsx`:** Daftarkan ID `TugasmuJebakanSoal`, `TugasmuBeforeAfter`, dan `TugasmuCheatCard` dengan `width={1080}`, `height={1920}`, `fps={30}`, dan `calculateMetadata`.
3. **Verifikasi TypeScript:** Jalankan `npx tsc --noEmit` di `E:\general workspace\remotion-engine\`.
4. **Render Test & Batch:**
   ```powershell
   # Preview 1 video lokal ke folder output tugasmu.com:
   remotion-render -Composition TugasmuJebakanSoal -Output ./output/videos/test-jebakan.mp4

   # Batch render via AWS Lambda (untuk 30 video pertama):
   remotion-render -Composition TugasmuJebakanSoal -Props ./scratch/batch-01.json -Output ./output/videos/jebakan-01.mp4 -Lambda
   ```
5. **Kill-Switch Audit:** Evaluasi per **10 video** (*3s Hold Rate ≥ 30%*, *Avg Watch Time ≥ 50%*). Scale ke 100+ video hanya pada template yang lolos metrik.

---

## 8. TECHNICAL IMPLEMENTATION LOCK (ANTI-NGARANG UNTUK GEMINI FLASH)

### 8.1 Font Loading & Dependencies (`remotion-engine` Compatible)
* **Packages yang sudah terpasang di `remotion-engine`:** `remotion`, `@remotion/tailwind`, `lucide-react`. **JANGAN** import `@remotion/google-fonts` (tidak terpasang).
* **Cara Load Font Wajib (`theme.ts`):** Inject `<link>` Google Fonts (`Fraunces:ital,wght@0,700;1,700` dan `DM+Sans:wght@400;500;700`) via `delayRender()` + `document.fonts.ready.then(() => continueRender(handle))` di root komponen TugasMu, dengan fallback `'Fraunces', Georgia, serif` dan `'DM Sans', sans-serif`.

### 8.2 Exact Motion & Frame Budgets (30 fps)
* **Standard Spring Config:**
  * Card / Pill masuk: `spring({ frame, fps, config: { damping: 14, stiffness: 180, mass: 0.8 } })`
  * Stabilo `#b8ff57` swipe width: `interpolate(frame, [0, 18], [0, 100], { extrapolateRight: 'clamp' })`
  * Trap Shake (`JebakanSoal` Scene 3): `Math.sin(frame * 1.4) * 14 * interpolate(frame, [0, 24], [1, 0], { extrapolateRight: 'clamp' })`
* **Fixed Duration per Template:**
  * `TugasmuJebakanSoal`: `585 frames` (19.5 dtk) — `75 + 180 + 90 + 150 + 90`
  * `TugasmuBeforeAfter`: `600 frames` (20.0 dtk) — `75 + 165 + 30 + 225 + 105`
  * `TugasmuCheatCard`: `750 frames` (25.0 dtk) — `75 + 190 + 190 + 190 + 105`

### 8.3 Daftar Baku 30 Video Batch 1 (Jangan Mengarang Topik Baru)

#### Batch A — `TugasmuJebakanSoal` (10 Video)
1. **Aljabar SMP:** Jebakan tanda minus di kurung `-(2x - 5)` → `/tools/math-solver` (`hookVariant: 1`)
2. **Logaritma:** Salah kaprah `log(a + b)` vs `log(a) + log(b)` → `/tools/math-solver` (`hookVariant: 2`)
3. **Persamaan Kuadrat:** Lupa tanda `±` saat mengakarkan → `/tools/math-solver` (`hookVariant: 3`)
4. **Pecahan Campuran:** Urutan operasi kali vs tambah → `/tools/generator-soal` (`hookVariant: 1`)
5. **Pythagoras:** Jebakan mencari sisi tegak vs sisi miring → `/tools/math-solver` (`hookVariant: 2`)
6. **Permutasi vs Kombinasi:** Kapan urutan dianggap penting? → `/tools/simulasi-utbk` (`hookVariant: 3`)
7. **Limit Aljabar:** Jebakan hasil `0/0` langsung dianggap 0 → `/tools/math-solver` (`hookVariant: 1`)
8. **Reading UTBK:** Soal *Main Idea* vs detail teks → `/tools/simulasi-utbk` (`hookVariant: 2`)
9. **Hukum Newton:** Arah gaya gesek yang sering kebalik → `/tools/generator-soal` (`hookVariant: 3`)
10. **Mean, Median, Modus:** Lupa mengurutkan data sebelum cari median → `/tools/generator-soal` (`hookVariant: 1`)

#### Batch B — `TugasmuBeforeAfter` (10 Video)
11. **Kata Baku KBBI:** `"Apotik / Analisa / Praktek"` → versi baku → `/tools/grammar-bahasa-indonesia` (`hookVariant: 1`)
12. **Tanda Baca PUEBI:** Salah pakai koma sebelum `"dan"` / `"bahwa"` → `/tools/grammar-bahasa-indonesia` (`hookVariant: 2`)
13. **Kalimat Efektif:** Menghapus pemborosan (*"adalah merupakan"*, *"para siswa-siswa"*) → `/tools/grammar-bahasa-indonesia` (`hookVariant: 3`)
14. **Parafrase Anti-Plagiat:** Ubah kalimat copy-paste jadi natural → `/tools/parafrase` (`hookVariant: 1`)
15. **Daftar Pustaka:** Format berantakan → rapi sesuai EYD → `/tools/grammar-bahasa-indonesia` (`hookVariant: 2`)
16. **Much vs Many:** Kesalahan umum *countable/uncountable noun* → `/tools/grammar-bahasa-inggris` (`hookVariant: 3`)
17. **A, An, The:** Salah pakai `"a university"` vs `"an hour"` → `/tools/grammar-bahasa-inggris` (`hookVariant: 1`)
18. **Past Tense vs Present Perfect:** Kapan pakai *V2* vs *have + V3*? → `/tools/grammar-bahasa-inggris` (`hookVariant: 2`)
19. **Passive Voice:** Kalimat aktif diubah ke pasif tanpa salah *to be* → `/tools/grammar-bahasa-inggris` (`hookVariant: 3`)
20. **Kalimat Kesimpulan:** Dari kalimat kaku jadi kesimpulan rapi → `/tools/parafrase` (`hookVariant: 1`)

#### Batch C — `TugasmuCheatCard` (10 Video)
21. **Paragraf Deduktif vs Induktif:** 3 cara cepat cari ide pokok → `/tools/rangkuman` (`hookVariant: 1`)
22. **Simple Present Tense:** 3 aturan wajib (`s/es`, `do/does`, fakta) → `/tools/grammar-bahasa-inggris` (`hookVariant: 2`)
23. **Trigonometri Sudut Istimewa:** Cara hafal `0°–90°` pakai jari → `/tools/math-solver` (`hookVariant: 3`)
24. **Barisan Aritmatika vs Geometri:** 3 pembeda paling gampang → `/tools/math-solver` (`hookVariant: 1`)
25. **Teks Eksposisi vs Argumentasi:** 3 ciri pembeda saat ujian → `/tools/rangkuman` (`hookVariant: 2`)
26. **Conditional Sentences (Type 1–3):** Rumus 3 baris anti lupa → `/tools/grammar-bahasa-inggris` (`hookVariant: 3`)
27. **Asam, Basa, dan pH:** Skala pH & indikator kertas lakmus → `/tools/rangkuman` (`hookVariant: 1`)
28. **Hukum Mendel:** 3 langkah cepat silang monohibrid → `/tools/generator-soal` (`hookVariant: 2`)
29. **Gerund vs Infinitive:** Kapan pakai `V-ing` vs `to + V1` → `/tools/grammar-bahasa-inggris` (`hookVariant: 3`)
30. **Struktur Makalah Ilmiah:** 3 bagian wajib sebelum dikumpul → `/tools/makalah-builder` (`hookVariant: 1`)

