import { Hono } from 'hono'
import type { Bindings } from '../index'
import { callOpenRouter } from '../services/ai'
import { logUsage } from '../services/usage'
import { checkRateLimit } from '../services/rateLimit'
import { authMiddleware, type AuthUser } from '../middleware/auth'

export const toolGeneratorSoal = new Hono<{ Bindings: Bindings, Variables: { authUser: AuthUser | null } }>()

toolGeneratorSoal.use('*', authMiddleware)

toolGeneratorSoal.post('/', async (c) => {
  try {
    const authUser = c.get('authUser')
    const rateLimitResult = await checkRateLimit(c.env, c.req.raw, authUser)
    if (!rateLimitResult.allowed) {
      return c.json({
        success: false,
        code: 'RATE_LIMITED',
        message: authUser
          ? `Batas harian kamu (${rateLimitResult.limit}x) sudah habis. Upgrade ke Pro untuk unlimited!`
          : 'Kamu sudah memakai 3 tools hari ini. Daftar akun gratis untuk 20x/hari.',
        used: rateLimitResult.used,
        limit: rateLimitResult.limit,
      }, 429)
    }

    const body = await c.req.json()
    const {
      jenjang,
      kelas,
      kurikulum,
      mata_pelajaran,
      topik,
      tipe_soal = 'pilgan',
      mode_input = 'topik',
      sumber_teks = '',
      tingkat_kesulitan = 'sedang',
      jumlah_soal,
      sertakan_kisi_kisi = false,
      pov = 'siswa',
    } = body

    const cleanTopik = typeof topik === 'string' ? topik.trim() : ''
    const cleanTeks = typeof sumber_teks === 'string' ? sumber_teks.trim().slice(0, 8000) : ''
    const isTeksMode = mode_input === 'teks' && cleanTeks.length > 0

    if (!jenjang || (!cleanTopik && !cleanTeks)) {
      return c.json({ success: false, code: 'INVALID_INPUT', message: 'Data tidak lengkap' }, 400)
    }

    const parsedCount = Number(jumlah_soal)
    const defaultCount = tipe_soal === 'essay' ? 5 : tipe_soal === 'campuran' ? 7 : 10
    const totalSoal = Number.isFinite(parsedCount)
      ? Math.min(20, Math.max(3, Math.round(parsedCount)))
      : defaultCount

    const isFiveOptions = jenjang === 'SMA' || jenjang === 'SMK'
    const opsiLabel = isFiveOptions ? 'A, B, C, D, E' : 'A, B, C, D'

    let detailTipe = `${totalSoal} soal Pilihan Ganda (opsi ${opsiLabel})`
    if (tipe_soal === 'essay') {
      detailTipe = `${totalSoal} soal Essay / Uraian`
    } else if (tipe_soal === 'campuran') {
      const pgCount = Math.max(2, Math.round(totalSoal * 0.7))
      const essayCount = Math.max(1, totalSoal - pgCount)
      detailTipe = `${pgCount} soal Pilihan Ganda (opsi ${opsiLabel}) dan ${essayCount} soal Essay / Uraian`
    }

    const difficultyGuide =
      tingkat_kesulitan === 'mudah'
        ? 'Mudah (Taksonomi Bloom C1-C2: mengingat dan memahami konsep dasar)'
        : tingkat_kesulitan === 'hots'
        ? 'Sulit / HOTS (Taksonomi Bloom C4-C6: menganalisis, mengevaluasi, studi kasus, dan penalaran kritis)'
        : 'Sedang (Taksonomi Bloom C3: menerapkan konsep pada situasi kontekstual)'

    const kurikulumLabel = kurikulum === 'merdeka' ? 'Kurikulum Merdeka' : 'Kurikulum 2013'
    const kisiInstruction = sertakan_kisi_kisi
      ? `Sertakan array "kisi_kisi" berisi pemetaan setiap nomor soal (no, indikator, level_kognitif seperti C1-C6, dan bentuk).`
      : `Field "kisi_kisi" boleh dikosongkan ([]).`

    const systemPrompt = `Kamu adalah ahli penyusun asesmen pendidikan Indonesia (${mata_pelajaran || 'Umum'}) untuk ${pov === 'guru' ? 'Guru / Pendidik' : 'Siswa'} sesuai ${kurikulumLabel}.
Konteks:
- Jenjang: ${jenjang} (${kelas ? `Kelas ${kelas}` : 'Semua kelas'})
- Kurikulum: ${kurikulumLabel}
- Tingkat Kesulitan: ${difficultyGuide}
- Target Output: ${detailTipe}
${isTeksMode ? '- Sumber: Berdasarkan Teks Materi yang diberikan user' : `- Topik Pembelajaran: ${cleanTopik}`}

Aturan Ketat:
1. Sesuaikan bahasa dan kedalaman materi dengan jenjang ${jenjang} kelas ${kelas || 'terkait'}.
2. Untuk Pilihan Ganda, WAJIB gunakan tepat ${isFiveOptions ? '5 opsi (A, B, C, D, E)' : '4 opsi (A, B, C, D)'} dengan pengecoh (distractor) yang masuk akal.
3. Setiap soal wajib memiliki kunci jawaban pasti ("answer") dan pembahasan singkat yang jelas ("explanation"). Untuk essay, sertakan poin rubrik jawaban di "answer".
4. ${kisiInstruction}
5. KEMBALIKAN HANYA JSON VALID tanpa teks pembuka/penutup di luar JSON dengan skema persis berikut:
{
  "kisi_kisi": [
    { "no": 1, "indikator": "Siswa dapat ...", "level_kognitif": "C4 (Menganalisis)", "bentuk": "Pilihan Ganda" }
  ],
  "questions": [
    {
      "no": 1,
      "type": "pilgan",
      "question": "Teks pertanyaan...",
      "options": { "A": "...", "B": "...", "C": "...", "D": "..."${isFiveOptions ? ', "E": "..."' : ''} },
      "answer": "A",
      "explanation": "Pembahasan langkah demi langkah..."
    }
  ]
}`

    const userPrompt = isTeksMode
      ? `Buatkan ${detailTipe} tingkat ${String(tingkat_kesulitan).toUpperCase()} berdasarkan teks materi berikut:\n\n${cleanTeks}`
      : `Buatkan ${detailTipe} tingkat ${String(tingkat_kesulitan).toUpperCase()} tentang topik: ${cleanTopik}`

    const aiRes = await callOpenRouter(systemPrompt, userPrompt, c.env)
    const rawHasil = aiRes.hasil

    // Defensive JSON extraction & markdown builder (zero crash if LLM wraps in ```json)
    let structured: {
      kisi_kisi?: Array<{ no: number; indikator: string; level_kognitif: string; bentuk: string }>
      questions: Array<{
        no: number
        type: 'pilgan' | 'essay'
        question: string
        options?: Record<string, string>
        answer: string
        explanation: string
      }>
    } | null = null

    try {
      const jsonMatch = rawHasil.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0])
        if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          structured = parsed
        }
      }
    } catch {
      structured = null
    }

    let hasil = rawHasil
    if (structured) {
      const lines: string[] = []
      if (sertakan_kisi_kisi && Array.isArray(structured.kisi_kisi) && structured.kisi_kisi.length > 0) {
        lines.push('### Kisi-Kisi Soal')
        structured.kisi_kisi.forEach((k) => {
          lines.push(`${k.no}. [${k.level_kognitif}] (${k.bentuk}) — ${k.indikator}`)
        })
        lines.push('')
      }

      lines.push('### Naskah Soal')
      structured.questions.forEach((q, idx) => {
        const num = q.no || idx + 1
        lines.push(`${num}. ${q.question}`)
        if (q.type === 'pilgan' && q.options) {
          Object.entries(q.options).forEach(([key, val]) => {
            lines.push(`   ${key}. ${val}`)
          })
        }
        lines.push('')
      })

      lines.push('### Kunci Jawaban & Pembahasan')
      structured.questions.forEach((q, idx) => {
        const num = q.no || idx + 1
        lines.push(`${num}. Jawaban: **${q.answer}**`)
        if (q.explanation) {
          lines.push(`   Pembahasan: ${q.explanation}`)
        }
      })

      hasil = lines.join('\n')
    }

    c.executionCtx.waitUntil(
      logUsage(
        c.env,
        c.req.raw,
        'generator-soal',
        { jenjang, kelas, kurikulum, mata_pelajaran, tingkat_kesulitan, pov },
        {
          model: aiRes.model,
          prompt_tokens: aiRes.usage.prompt_tokens,
          completion_tokens: aiRes.usage.completion_tokens,
        }
      )
    )

    return c.json({ success: true, data: { hasil, structured } })
  } catch (err) {
    console.error('Generator Soal error:', err)
    return c.json({
      success: false,
      code: 'AI_ERROR',
      message: 'Maaf, sistem AI TugasMu sedang sibuk atau terjadi kesalahan.',
    }, 500)
  }
})
