import { Hono } from 'hono'
import type { Bindings } from '../index'
import { authMiddleware, type AuthUser } from '../middleware/auth'
import { callOpenRouter } from '../services/ai'
import { checkRateLimit } from '../services/rateLimit'

export const quizzes = new Hono<{ Bindings: Bindings; Variables: { authUser: AuthUser | null } }>()

quizzes.use('*', authMiddleware)

export interface KisiItem {
  no: number
  indikator: string
  level_kognitif: string
  bentuk: string
}

export interface QuestionItem {
  no: number
  type: 'pilgan' | 'essay'
  question: string
  options?: Record<string, string>
  answer: string
  explanation: string
}

export interface QuizSettings {
  exam_mode?: boolean
  shuffle?: boolean
  time_limit_min?: number
  show_answers_after?: boolean
  max_participants?: number
  require_unique_name?: boolean
  school_header?: string
}

const SHORT_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

const SAVED_QUIZ_LIMITS: Record<string, number> = {
  free: 5,
  trial: 30,
  pro: 30,
  guru: 500,
  kelas: 500,
}

const PARTICIPANT_LIMITS: Record<string, number | null> = {
  free: 30,
  trial: 50,
  pro: 50,
  guru: null,
  kelas: null,
}

function canUseProFeature(tier: string): boolean {
  return tier === 'trial' || tier === 'pro' || tier === 'guru' || tier === 'kelas'
}

function generateShortCode(length = 6): string {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  let out = ''
  for (let i = 0; i < length; i++) {
    out += SHORT_CODE_CHARS[bytes[i] % SHORT_CODE_CHARS.length]
  }
  return out
}

function normalizeQuestions(raw: unknown): QuestionItem[] {
  if (!Array.isArray(raw)) return []
  return raw
    .map((item, idx) => {
      const q = item as Record<string, unknown>
      const type: 'pilgan' | 'essay' = q.type === 'essay' ? 'essay' : 'pilgan'
      const question = typeof q.question === 'string' ? q.question.trim() : ''
      if (!question) return null
      const answer = typeof q.answer === 'string' ? q.answer.trim() : ''
      const explanation = typeof q.explanation === 'string' ? q.explanation.trim() : ''
      const options: Record<string, string> | undefined =
        type === 'pilgan' && q.options && typeof q.options === 'object'
          ? Object.fromEntries(
              Object.entries(q.options as Record<string, unknown>)
                .filter(([, v]) => typeof v === 'string' && v.trim().length > 0)
                .map(([k, v]) => [k.trim().toUpperCase(), String(v).trim()])
            )
          : undefined
      return {
        no: Number.isFinite(Number(q.no)) ? Number(q.no) : idx + 1,
        type,
        question,
        ...(options ? { options } : {}),
        answer,
        explanation,
      } as QuestionItem
    })
    .filter((q): q is QuestionItem => q !== null)
}

function parseJsonSafe<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

// 1. POST /api/quizzes — Save new quiz set
quizzes.post('/', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Login dulu untuk menyimpan paket soal.' }, 401)
  }

  try {
    const body = await c.req.json()
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 160) : ''
    const jenjang = typeof body.jenjang === 'string' ? body.jenjang.trim().slice(0, 32) : 'Umum'
    const kelas = typeof body.kelas === 'string' ? body.kelas.trim().slice(0, 32) : ''
    const kurikulum = typeof body.kurikulum === 'string' ? body.kurikulum.trim().slice(0, 32) : 'merdeka'
    const mata_pelajaran = typeof body.mata_pelajaran === 'string' ? body.mata_pelajaran.trim().slice(0, 80) : ''
    const preset_role = body.preset_role === 'guru' || body.preset_role === 'ortu' ? body.preset_role : 'siswa'
    const questions = normalizeQuestions(body.questions)
    const kisi_kisi = Array.isArray(body.kisi_kisi) ? (body.kisi_kisi as KisiItem[]) : null
    const settings: QuizSettings = body.settings && typeof body.settings === 'object' ? body.settings : {}

    if (!title) {
      return c.json({ success: false, code: 'INVALID_INPUT', message: 'Judul paket soal wajib diisi.' }, 400)
    }
    if (questions.length === 0) {
      return c.json({ success: false, code: 'INVALID_INPUT', message: 'Minimal harus ada 1 soal sebelum menyimpan.' }, 400)
    }
    if (questions.length > 50) {
      return c.json({ success: false, code: 'INVALID_INPUT', message: 'Maksimal 50 soal per paket.' }, 400)
    }

    const maxSaved = SAVED_QUIZ_LIMITS[authUser.tier] ?? 5
    const countRow = await c.env.DB.prepare(
      `SELECT COUNT(*) as total FROM quiz_sets WHERE user_id = ? AND status != 'archived'`
    ).bind(authUser.userId).first<{ total: number }>()
    const currentCount = countRow?.total ?? 0

    if (currentCount >= maxSaved) {
      return c.json({
        success: false,
        code: 'TIER_LIMIT',
        required_tier: authUser.tier === 'free' ? 'pro' : 'guru',
        message: `Batas penyimpanan paket soal untuk paket ${authUser.tier} (${maxSaved} paket) sudah penuh. Upgrade untuk menyimpan lebih banyak.`,
      }, 403)
    }

    const id = crypto.randomUUID()
    let shortCode = ''
    let inserted = false

    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate = generateShortCode(6)
      try {
        await c.env.DB.prepare(`
          INSERT INTO quiz_sets (
            id, short_code, user_id, title, jenjang, kelas, kurikulum,
            mata_pelajaran, preset_role, questions_json, kisi_kisi_json, settings_json, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
        `).bind(
          id,
          candidate,
          authUser.userId,
          title,
          jenjang,
          kelas || null,
          kurikulum,
          mata_pelajaran || null,
          preset_role,
          JSON.stringify(questions),
          kisi_kisi ? JSON.stringify(kisi_kisi) : null,
          JSON.stringify(settings)
        ).run()
        shortCode = candidate
        inserted = true
        break
      } catch (err) {
        const msg = String(err)
        if (!msg.includes('UNIQUE') && !msg.includes('short_code')) {
          throw err
        }
      }
    }

    if (!inserted) {
      return c.json({ success: false, code: 'CODE_COLLISION', message: 'Gagal membuat kode kuis unik, coba lagi.' }, 500)
    }

    return c.json({
      success: true,
      data: {
        id,
        short_code: shortCode,
        shareUrl: `https://tugasmu.com/k/${shortCode}`,
      },
    })
  } catch (err) {
    console.error('Create quiz error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal menyimpan paket soal.' }, 500)
  }
})

// 2. GET /api/quizzes/mine — List user's saved quiz sets (metadata only)
quizzes.get('/mine', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Silakan login terlebih dahulu.' }, 401)
  }

  try {
    const { results } = await c.env.DB.prepare(`
      SELECT
        q.id, q.short_code, q.title, q.jenjang, q.kelas, q.kurikulum,
        q.mata_pelajaran, q.preset_role, q.status, q.play_count, q.created_at, q.updated_at,
        (SELECT COUNT(*) FROM quiz_attempts a WHERE a.quiz_id = q.id) as attempt_count
      FROM quiz_sets q
      WHERE q.user_id = ? AND q.status != 'archived'
      ORDER BY q.created_at DESC
      LIMIT 50
    `).bind(authUser.userId).all()

    return c.json({
      success: true,
      data: {
        quizzes: results || [],
        tier: authUser.tier,
        limit: SAVED_QUIZ_LIMITS[authUser.tier] ?? 5,
      },
    })
  } catch (err) {
    console.error('List quizzes error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal memuat daftar paket soal.' }, 500)
  }
})

// 6. POST /api/quizzes/regenerate-one — Regenerate a single question
quizzes.post('/regenerate-one', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Login untuk regenerate soal.' }, 401)
  }

  const rateLimitResult = await checkRateLimit(c.env, c.req.raw, authUser)
  if (!rateLimitResult.allowed) {
    return c.json({
      success: false,
      code: 'RATE_LIMITED',
      message: `Batas harian kamu (${rateLimitResult.limit}x) sudah habis.`,
    }, 429)
  }

  try {
    const body = await c.req.json()
    const { jenjang = 'SMP', kelas = '', mata_pelajaran = 'Umum', topik = '', type = 'pilgan', no = 1, old_question = '' } = body
    const isFiveOptions = jenjang === 'SMA' || jenjang === 'SMK'
    const systemPrompt = `Kamu adalah ahli pembuat soal pendidikan Indonesia. Buat tepat 1 soal pengganti yang BERBEDA namun setara topik dan kesulitannya.
Jenjang: ${jenjang} ${kelas ? `Kelas ${kelas}` : ''}
Mata Pelajaran: ${mata_pelajaran}
Tipe: ${type === 'essay' ? 'Essay/Uraian' : `Pilihan Ganda (${isFiveOptions ? 'A-E' : 'A-D'})`}
KEMBALIKAN HANYA JSON VALID tanpa teks lain:
{
  "no": ${Number(no) || 1},
  "type": "${type === 'essay' ? 'essay' : 'pilgan'}",
  "question": "...",
  ${type === 'essay' ? '' : `"options": { "A": "...", "B": "...", "C": "...", "D": "..."${isFiveOptions ? ', "E": "..."' : ''} },`}
  "answer": "${type === 'essay' ? 'Poin rubrik jawaban' : 'A'}",
  "explanation": "Pembahasan singkat langkah demi langkah"
}`

    const userPrompt = `Topik: ${topik || old_question}. Ganti soal lama berikut dengan soal baru yang lebih segar:\n${old_question}`
    const aiRes = await callOpenRouter(systemPrompt, userPrompt, c.env)
    const match = aiRes.hasil.match(/\{[\s\S]*\}/)
    if (!match) {
      return c.json({ success: false, code: 'AI_PARSE_ERROR', message: 'Gagal memproses respons AI.' }, 500)
    }
    const parsed = JSON.parse(match[0])
    const normalized = normalizeQuestions([parsed])
    if (normalized.length === 0) {
      return c.json({ success: false, code: 'AI_PARSE_ERROR', message: 'Soal pengganti tidak valid.' }, 500)
    }
    normalized[0].no = Number(no) || 1

    return c.json({ success: true, data: { question: normalized[0] } })
  } catch (err) {
    console.error('Regenerate one error:', err)
    return c.json({ success: false, code: 'AI_ERROR', message: 'Gagal membuat ulang soal.' }, 500)
  }
})

// 7. POST /api/quizzes/extract-image — Extract study notes text from photo (Pro/Guru)
quizzes.post('/extract-image', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Login terlebih dahulu untuk scan foto catatan.' }, 401)
  }

  if (!canUseProFeature(authUser.tier)) {
    return c.json({
      success: false,
      code: 'TIER_LIMIT',
      required_tier: 'pro',
      message: 'Fitur scan foto catatan / buku tersedia untuk paket Pro Pelajar dan Pro Guru.',
    }, 403)
  }

  const rateLimitResult = await checkRateLimit(c.env, c.req.raw, authUser)
  if (!rateLimitResult.allowed) {
    return c.json({
      success: false,
      code: 'RATE_LIMITED',
      message: `Batas harian kamu (${rateLimitResult.limit}x) sudah habis.`,
    }, 429)
  }

  try {
    const body = await c.req.json()
    const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : ''
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType : 'image/jpeg'
    if (!imageBase64 || imageBase64.length > 5_600_000) {
      return c.json({ success: false, code: 'INVALID_IMAGE', message: 'Gambar tidak valid atau melebihi batas 4 MB.' }, 400)
    }

    const dataUrl = imageBase64.startsWith('data:') ? imageBase64 : `data:${mimeType};base64,${imageBase64}`
    const aiResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${c.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://tugasmu.com',
        'X-Title': 'TugasMu',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Salin seluruh teks materi pelajaran dari gambar ini dengan rapi dalam bahasa Indonesia. Jangan tambahkan komentar pembuka atau penutup.',
              },
              {
                type: 'image_url',
                image_url: { url: dataUrl },
              },
            ],
          },
        ],
      }),
      signal: AbortSignal.timeout(25000),
    })

    if (!aiResponse.ok) {
      return c.json({ success: false, code: 'VISION_ERROR', message: 'Gagal membaca teks dari gambar.' }, 502)
    }

    const resData = (await aiResponse.json()) as { choices?: Array<{ message?: { content?: string } }> }
    const text = (resData.choices?.[0]?.message?.content || '').trim().slice(0, 8000)
    if (!text) {
      return c.json({ success: false, code: 'EMPTY_OCR', message: 'Tidak ada teks yang terbaca dari foto tersebut.' }, 400)
    }

    return c.json({ success: true, data: { text } })
  } catch (err) {
    console.error('Extract image error:', err)
    return c.json({ success: false, code: 'AI_ERROR', message: 'Terjadi kesalahan saat memproses foto.' }, 500)
  }
})

// 8. GET /api/quizzes/play/:code — Public quiz loader (STRIPS answer & explanation in exam_mode)
quizzes.get('/play/:code', async (c) => {
  const code = c.req.param('code').trim().toUpperCase()
  if (!code || code.length < 4) {
    return c.json({ success: false, code: 'NOT_FOUND', message: 'Kode kuis tidak valid.' }, 404)
  }

  try {
    const row = await c.env.DB.prepare(`
      SELECT id, short_code, title, jenjang, kelas, kurikulum, mata_pelajaran,
             preset_role, questions_json, settings_json, status, play_count
      FROM quiz_sets
      WHERE short_code = ?
    `).bind(code).first<{
      id: string
      short_code: string
      title: string
      jenjang: string
      kelas: string | null
      kurikulum: string
      mata_pelajaran: string | null
      preset_role: string
      questions_json: string
      settings_json: string
      status: string
      play_count: number
    }>()

    if (!row || row.status !== 'active') {
      return c.json({ success: false, code: 'NOT_FOUND', message: 'Kuis tidak ditemukan atau sudah ditutup.' }, 404)
    }

    const settings = parseJsonSafe<QuizSettings>(row.settings_json, {})
    const questions = parseJsonSafe<QuestionItem[]>(row.questions_json, [])
    const hideAnswers = settings.exam_mode === true || settings.show_answers_after === false

    const safeQuestions = questions.map((q) => {
      if (hideAnswers) {
        return {
          no: q.no,
          type: q.type,
          question: q.question,
          ...(q.options ? { options: q.options } : {}),
        }
      }
      return {
        no: q.no,
        type: q.type,
        question: q.question,
        ...(q.options ? { options: q.options } : {}),
      }
    })

    return c.json({
      success: true,
      data: {
        id: row.id,
        short_code: row.short_code,
        title: row.title,
        jenjang: row.jenjang,
        kelas: row.kelas,
        kurikulum: row.kurikulum,
        mata_pelajaran: row.mata_pelajaran,
        preset_role: row.preset_role,
        settings: {
          exam_mode: Boolean(settings.exam_mode),
          shuffle: Boolean(settings.shuffle),
          time_limit_min: Number(settings.time_limit_min) || 0,
          show_answers_after: settings.show_answers_after !== false,
          school_header: settings.school_header || '',
        },
        questions: safeQuestions,
      },
    })
  } catch (err) {
    console.error('Play quiz error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal memuat kuis.' }, 500)
  }
})

// 9. POST /api/quizzes/play/:code/submit — Server-side grading & save attempt
quizzes.post('/play/:code/submit', async (c) => {
  const code = c.req.param('code').trim().toUpperCase()
  const authUser = c.get('authUser')

  try {
    const body = await c.req.json()
    const participant_name = typeof body.participant_name === 'string' ? body.participant_name.trim().slice(0, 100) : ''
    const participant_class = typeof body.participant_class === 'string' ? body.participant_class.trim().slice(0, 60) : ''
    const answers = body.answers && typeof body.answers === 'object' ? (body.answers as Record<string, string>) : {}
    const duration_sec = Math.max(0, Math.min(18000, Math.round(Number(body.duration_sec) || 0)))

    if (!participant_name) {
      return c.json({ success: false, code: 'INVALID_INPUT', message: 'Nama lengkap wajib diisi sebelum mengirim jawaban.' }, 400)
    }

    const row = await c.env.DB.prepare(`
      SELECT q.id, q.user_id, q.questions_json, q.settings_json, q.status,
             u.tier as owner_tier
      FROM quiz_sets q
      LEFT JOIN users u ON u.id = q.user_id
      WHERE q.short_code = ?
    `).bind(code).first<{
      id: string
      user_id: string
      questions_json: string
      settings_json: string
      status: string
      owner_tier: string | null
    }>()

    if (!row || row.status !== 'active') {
      return c.json({ success: false, code: 'NOT_FOUND', message: 'Kuis tidak ditemukan atau sudah ditutup.' }, 404)
    }

    const ownerTier = row.owner_tier || 'free'
    const participantCap = PARTICIPANT_LIMITS[ownerTier] !== undefined ? PARTICIPANT_LIMITS[ownerTier] : 30

    if (participantCap !== null) {
      const attCount = await c.env.DB.prepare(
        `SELECT COUNT(*) as total FROM quiz_attempts WHERE quiz_id = ?`
      ).bind(row.id).first<{ total: number }>()
      if ((attCount?.total ?? 0) >= participantCap) {
        return c.json({
          success: false,
          code: 'PARTICIPANT_LIMIT',
          message: `Batas peserta untuk kuis ini (${participantCap} peserta) sudah penuh. Hubungi pembuat soal untuk upgrade paket.`,
        }, 403)
      }
    }

    const questions = parseJsonSafe<QuestionItem[]>(row.questions_json, [])
    const settings = parseJsonSafe<QuizSettings>(row.settings_json, {})

    let score = 0
    let maxScore = 0
    const review: Array<{
      no: number
      question: string
      type: 'pilgan' | 'essay'
      user_answer: string
      correct_answer: string
      is_correct: boolean | null
      explanation: string
    }> = []

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      const key = String(q.no || i + 1)
      const userAns = typeof answers[key] === 'string' ? answers[key].trim() : ''

      if (q.type === 'pilgan') {
        maxScore += 1
        const correctLetter = (q.answer || '').trim().charAt(0).toUpperCase()
        const isCorrect = userAns.toUpperCase() === correctLetter
        if (isCorrect) score += 1
        review.push({
          no: q.no || i + 1,
          question: q.question,
          type: 'pilgan',
          user_answer: userAns,
          correct_answer: q.answer,
          is_correct: isCorrect,
          explanation: q.explanation,
        })
      } else {
        review.push({
          no: q.no || i + 1,
          question: q.question,
          type: 'essay',
          user_answer: userAns,
          correct_answer: q.answer,
          is_correct: null,
          explanation: q.explanation,
        })
      }
    }

    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0
    const attemptId = crypto.randomUUID()

    await c.env.DB.prepare(`
      INSERT INTO quiz_attempts (
        id, quiz_id, participant_name, participant_class, user_id,
        answers_json, score, max_score, percentage, duration_sec
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      attemptId,
      row.id,
      participant_name,
      participant_class || null,
      authUser?.userId || null,
      JSON.stringify(answers),
      score,
      maxScore,
      percentage,
      duration_sec
    ).run()

    c.executionCtx.waitUntil(
      c.env.DB.prepare(`UPDATE quiz_sets SET play_count = play_count + 1 WHERE id = ?`).bind(row.id).run()
    )

    return c.json({
      success: true,
      data: {
        attempt_id: attemptId,
        score,
        max_score: maxScore,
        percentage,
        show_answers_after: settings.show_answers_after !== false,
        review: settings.show_answers_after !== false ? review : null,
      },
    })
  } catch (err) {
    console.error('Submit quiz error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal mengirim jawaban kuis.' }, 500)
  }
})

// 3. GET /api/quizzes/:id — Get full quiz set (owner only)
quizzes.get('/:id', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Silakan login terlebih dahulu.' }, 401)
  }

  const id = c.req.param('id')
  try {
    const row = await c.env.DB.prepare(`
      SELECT id, short_code, user_id, title, jenjang, kelas, kurikulum,
             mata_pelajaran, preset_role, questions_json, kisi_kisi_json,
             settings_json, status, play_count, created_at, updated_at
      FROM quiz_sets
      WHERE id = ? AND user_id = ?
    `).bind(id, authUser.userId).first<{
      id: string
      short_code: string
      user_id: string
      title: string
      jenjang: string
      kelas: string | null
      kurikulum: string
      mata_pelajaran: string | null
      preset_role: string
      questions_json: string
      kisi_kisi_json: string | null
      settings_json: string
      status: string
      play_count: number
      created_at: string
      updated_at: string
    }>()

    if (!row) {
      return c.json({ success: false, code: 'NOT_FOUND', message: 'Paket soal tidak ditemukan.' }, 404)
    }

    return c.json({
      success: true,
      data: {
        id: row.id,
        short_code: row.short_code,
        title: row.title,
        jenjang: row.jenjang,
        kelas: row.kelas || '',
        kurikulum: row.kurikulum,
        mata_pelajaran: row.mata_pelajaran || '',
        preset_role: row.preset_role,
        questions: parseJsonSafe<QuestionItem[]>(row.questions_json, []),
        kisi_kisi: parseJsonSafe<KisiItem[]>(row.kisi_kisi_json, []),
        settings: parseJsonSafe<QuizSettings>(row.settings_json, {}),
        status: row.status,
        play_count: row.play_count,
        created_at: row.created_at,
        updated_at: row.updated_at,
      },
    })
  } catch (err) {
    console.error('Get quiz error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal memuat paket soal.' }, 500)
  }
})

// 4. PATCH /api/quizzes/:id — Update quiz set (owner only)
quizzes.patch('/:id', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Silakan login terlebih dahulu.' }, 401)
  }

  const id = c.req.param('id')
  try {
    const existing = await c.env.DB.prepare(
      `SELECT id FROM quiz_sets WHERE id = ? AND user_id = ?`
    ).bind(id, authUser.userId).first<{ id: string }>()

    if (!existing) {
      return c.json({ success: false, code: 'NOT_FOUND', message: 'Paket soal tidak ditemukan.' }, 404)
    }

    const body = await c.req.json()
    const updates: string[] = []
    const binds: unknown[] = []

    if (typeof body.title === 'string' && body.title.trim()) {
      updates.push('title = ?')
      binds.push(body.title.trim().slice(0, 160))
    }
    if (typeof body.jenjang === 'string') {
      updates.push('jenjang = ?')
      binds.push(body.jenjang.trim().slice(0, 32))
    }
    if (typeof body.kelas === 'string') {
      updates.push('kelas = ?')
      binds.push(body.kelas.trim().slice(0, 32) || null)
    }
    if (typeof body.kurikulum === 'string') {
      updates.push('kurikulum = ?')
      binds.push(body.kurikulum.trim().slice(0, 32))
    }
    if (typeof body.mata_pelajaran === 'string') {
      updates.push('mata_pelajaran = ?')
      binds.push(body.mata_pelajaran.trim().slice(0, 80) || null)
    }
    if (body.preset_role === 'siswa' || body.preset_role === 'guru' || body.preset_role === 'ortu') {
      updates.push('preset_role = ?')
      binds.push(body.preset_role)
    }
    if (Array.isArray(body.questions)) {
      const normalized = normalizeQuestions(body.questions)
      if (normalized.length === 0) {
        return c.json({ success: false, code: 'INVALID_INPUT', message: 'Minimal harus ada 1 soal.' }, 400)
      }
      updates.push('questions_json = ?')
      binds.push(JSON.stringify(normalized))
    }
    if (body.kisi_kisi !== undefined) {
      updates.push('kisi_kisi_json = ?')
      binds.push(Array.isArray(body.kisi_kisi) ? JSON.stringify(body.kisi_kisi) : null)
    }
    if (body.settings && typeof body.settings === 'object') {
      updates.push('settings_json = ?')
      binds.push(JSON.stringify(body.settings))
    }
    if (body.status === 'active' || body.status === 'closed' || body.status === 'archived') {
      updates.push('status = ?')
      binds.push(body.status)
    }

    if (updates.length === 0) {
      return c.json({ success: false, code: 'INVALID_INPUT', message: 'Tidak ada perubahan yang dikirim.' }, 400)
    }

    updates.push('updated_at = CURRENT_TIMESTAMP')
    binds.push(id, authUser.userId)

    await c.env.DB.prepare(
      `UPDATE quiz_sets SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`
    ).bind(...binds).run()

    return c.json({ success: true, message: 'Paket soal berhasil diperbarui.' })
  } catch (err) {
    console.error('Update quiz error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal memperbarui paket soal.' }, 500)
  }
})

// 5. DELETE /api/quizzes/:id — Delete quiz set and its attempts (owner only)
quizzes.delete('/:id', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Silakan login terlebih dahulu.' }, 401)
  }

  const id = c.req.param('id')
  try {
    const existing = await c.env.DB.prepare(
      `SELECT id FROM quiz_sets WHERE id = ? AND user_id = ?`
    ).bind(id, authUser.userId).first<{ id: string }>()

    if (!existing) {
      return c.json({ success: false, code: 'NOT_FOUND', message: 'Paket soal tidak ditemukan.' }, 404)
    }

    await c.env.DB.batch([
      c.env.DB.prepare(`DELETE FROM quiz_attempts WHERE quiz_id = ?`).bind(id),
      c.env.DB.prepare(`DELETE FROM quiz_sets WHERE id = ? AND user_id = ?`).bind(id, authUser.userId),
    ])

    return c.json({ success: true, message: 'Paket soal berhasil dihapus.' })
  } catch (err) {
    console.error('Delete quiz error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal menghapus paket soal.' }, 500)
  }
})

// 10. GET /api/quizzes/:id/attempts — Attempts & per-question stats (owner only)
quizzes.get('/:id/attempts', async (c) => {
  const authUser = c.get('authUser')
  if (!authUser) {
    return c.json({ success: false, code: 'UNAUTHORIZED', message: 'Silakan login terlebih dahulu.' }, 401)
  }

  const id = c.req.param('id')
  try {
    const quiz = await c.env.DB.prepare(`
      SELECT id, short_code, title, jenjang, kelas, mata_pelajaran, questions_json, status, play_count, created_at
      FROM quiz_sets
      WHERE id = ? AND user_id = ?
    `).bind(id, authUser.userId).first<{
      id: string
      short_code: string
      title: string
      jenjang: string
      kelas: string | null
      mata_pelajaran: string | null
      questions_json: string
      status: string
      play_count: number
      created_at: string
    }>()

    if (!quiz) {
      return c.json({ success: false, code: 'NOT_FOUND', message: 'Paket soal tidak ditemukan.' }, 404)
    }

    const { results } = await c.env.DB.prepare(`
      SELECT id, participant_name, participant_class, answers_json, score, max_score, percentage, duration_sec, submitted_at
      FROM quiz_attempts
      WHERE quiz_id = ?
      ORDER BY submitted_at DESC
      LIMIT 100
    `).bind(id).all<{
      id: string
      participant_name: string
      participant_class: string | null
      answers_json: string
      score: number
      max_score: number
      percentage: number
      duration_sec: number
      submitted_at: string
    }>()

    const attempts = results || []
    const questions = parseJsonSafe<QuestionItem[]>(quiz.questions_json, [])

    const questionStats = questions
      .filter((q) => q.type === 'pilgan')
      .map((q, idx) => {
        const key = String(q.no || idx + 1)
        const correctLetter = (q.answer || '').trim().charAt(0).toUpperCase()
        let correctCount = 0
        let wrongCount = 0
        for (const att of attempts) {
          const ansMap = parseJsonSafe<Record<string, string>>(att.answers_json, {})
          const userAns = (ansMap[key] || '').trim().toUpperCase()
          if (userAns === correctLetter) correctCount += 1
          else wrongCount += 1
        }
        const total = correctCount + wrongCount
        return {
          no: q.no || idx + 1,
          question: q.question,
          correct_answer: q.answer,
          correct_count: correctCount,
          wrong_count: wrongCount,
          accuracy_pct: total > 0 ? Math.round((correctCount / total) * 100) : 0,
        }
      })

    const totalAttempts = attempts.length
    const avgScore =
      totalAttempts > 0
        ? Math.round(attempts.reduce((acc, a) => acc + a.percentage, 0) / totalAttempts)
        : 0
    const highest = totalAttempts > 0 ? Math.max(...attempts.map((a) => a.percentage)) : 0
    const lowest = totalAttempts > 0 ? Math.min(...attempts.map((a) => a.percentage)) : 0

    return c.json({
      success: true,
      data: {
        quiz: {
          id: quiz.id,
          short_code: quiz.short_code,
          title: quiz.title,
          jenjang: quiz.jenjang,
          kelas: quiz.kelas,
          mata_pelajaran: quiz.mata_pelajaran,
          status: quiz.status,
          play_count: quiz.play_count,
          created_at: quiz.created_at,
        },
        summary: {
          total_attempts: totalAttempts,
          average_pct: avgScore,
          highest_pct: highest,
          lowest_pct: lowest,
        },
        question_stats: questionStats,
        attempts: attempts.map((a) => ({
          id: a.id,
          participant_name: a.participant_name,
          participant_class: a.participant_class || '-',
          score: a.score,
          max_score: a.max_score,
          percentage: a.percentage,
          duration_sec: a.duration_sec,
          submitted_at: a.submitted_at,
        })),
        can_export_csv: canUseProFeature(authUser.tier),
      },
    })
  } catch (err) {
    console.error('Get attempts error:', err)
    return c.json({ success: false, code: 'SERVER_ERROR', message: 'Gagal memuat rekap nilai.' }, 500)
  }
})
