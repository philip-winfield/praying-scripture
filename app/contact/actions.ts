'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || name.length > 100) {
    return { status: 'error', message: 'Please enter your name.' }
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 200) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }
  if (message.length < 5 || message.length > 5000) {
    return { status: 'error', message: 'Please enter a message between 5 and 5000 characters.' }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL
  if (!apiKey || !to) {
    return {
      status: 'error',
      message: 'Email sending has not been set up yet. Please try again later.',
    }
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Website <onboarding@resend.dev>',
      to,
      reply_to: email,
      subject: `New message from ${name}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
    }),
  })

  if (!res.ok) {
    return { status: 'error', message: 'Something went wrong sending your message. Please try again.' }
  }

  return { status: 'success', message: 'Thank you. Your message has been sent.' }
}
