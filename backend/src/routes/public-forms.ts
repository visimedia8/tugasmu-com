import { Hono } from 'hono'
import type { Bindings } from '../index'

export const publicForms = new Hono<{ Bindings: Bindings }>()

publicForms.post('/contact', async (c) => {
  try {
    const body = await c.req.json() as { name?: string; email?: string; subject?: string; message?: string }
    const name = (body.name || '').trim()
    const email = (body.email || '').trim()
    const subject = (body.subject || 'Pertanyaan Umum').trim()
    const message = (body.message || '').trim()

    if (!name || !email || !email.includes('@') || message.length < 5) {
      return c.json({ success: false, message: 'Mohon lengkapi nama, email valid, dan pesan Anda.' }, 400)
    }

    if (c.env.DISCORD_WEBHOOK_URL) {
      c.executionCtx.waitUntil(
        fetch(c.env.DISCORD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: `📩 **Pesan Kontak Baru**\n**Nama:** ${name}\n**Email:** ${email}\n**Subjek:** ${subject}\n**Pesan:** ${message.slice(0, 1000)}`
          })
        }).catch((err) => console.error('Discord contact webhook error:', err))
      )
    }

    return c.json({
      success: true,
      message: 'Pesan Anda telah diterima oleh tim redaksi TugasMu.'
    })
  } catch (err) {
    console.error('Contact form error:', err)
    return c.json({ success: false, message: 'Gagal memproses pesan.' }, 500)
  }
})

publicForms.post('/guru-waitlist', async (c) => {
  try {
    const body = await c.req.json() as { email?: string }
    const email = (body.email || '').trim().toLowerCase()

    if (!email || !email.includes('@')) {
      return c.json({ success: false, message: 'Masukkan alamat email yang valid.' }, 400)
    }

    if (c.env.DISCORD_WEBHOOK_URL) {
      c.executionCtx.waitUntil(
        fetch(c.env.DISCORD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: `👩‍🏫 **Pendaftar Program Guru Kontributor:** ${email}`
          })
        }).catch((err) => console.error('Discord guru webhook error:', err))
      )
    }

    return c.json({
      success: true,
      message: 'Email Anda telah terdaftar untuk program Guru Kontributor.'
    })
  } catch (err) {
    console.error('Guru waitlist error:', err)
    return c.json({ success: false, message: 'Gagal mendaftarkan email.' }, 500)
  }
})
