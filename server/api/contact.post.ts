import { Resend } from 'resend'

interface ContactBody {
  name: string
  email: string
  subject: string
  message: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  // Server-side validation
  const errors: Record<string, string> = {}

  if (!body.name?.trim() || body.name.trim().length < 2)
    errors.name = 'Имя должно содержать минимум 2 символа'

  if (!body.email?.trim() || !EMAIL_REGEX.test(body.email.trim()))
    errors.email = 'Введите корректный email'

  if (!body.message?.trim() || body.message.trim().length < 10)
    errors.message = 'Сообщение должно содержать минимум 10 символов'

  if (Object.keys(errors).length > 0) {
    throw createError({ statusCode: 422, data: { errors } })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey || apiKey.startsWith('re_xxx')) {
    throw createError({
      statusCode: 500,
      message: 'RESEND_API_KEY не настроен. Добавьте ключ в .env файл.',
    })
  }

  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from:    'Portfolio Contact <onboarding@resend.dev>',
    to:      ['shakirov.akhmed@gmail.com'],
    replyTo: body.email.trim(),
    subject: body.subject?.trim() || `Новое сообщение от ${body.name.trim()}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#111">
        <h2 style="border-bottom:2px solid #8b5cf6;padding-bottom:8px;color:#8b5cf6">
          📬 Новое сообщение с портфолио
        </h2>
        <table style="width:100%;border-collapse:collapse">
          <tr>
            <td style="padding:8px 0;color:#555;width:90px"><strong>Имя</strong></td>
            <td style="padding:8px 0">${body.name.trim()}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#555"><strong>Email</strong></td>
            <td style="padding:8px 0">
              <a href="mailto:${body.email.trim()}" style="color:#8b5cf6">${body.email.trim()}</a>
            </td>
          </tr>
          ${body.subject?.trim() ? `
          <tr>
            <td style="padding:8px 0;color:#555"><strong>Тема</strong></td>
            <td style="padding:8px 0">${body.subject.trim()}</td>
          </tr>` : ''}
        </table>
        <div style="margin-top:20px;padding:16px;background:#f9f9f9;border-radius:8px;border-left:3px solid #8b5cf6">
          <strong style="color:#555">Сообщение:</strong>
          <p style="margin:8px 0 0;white-space:pre-wrap;line-height:1.6">${body.message.trim()}</p>
        </div>
        <p style="margin-top:24px;font-size:12px;color:#aaa">
          Отправлено через портфолио · ${new Date().toLocaleString('ru-RU')}
        </p>
      </div>
    `,
  })

  if (error) {
    throw createError({ statusCode: 500, message: error.message })
  }

  return { success: true }
})
