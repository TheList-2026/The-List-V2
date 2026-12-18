import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const recipients = ['Ben@thelist.studio', 'projects@thelist.studio']
const recent = new Map<string, { count: number; until: number }>()
const windowMs = 10 * 60 * 1000

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 403 })
  }

  let data: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 24000) return NextResponse.json({ error: 'Message is too long.' }, { status: 413 })
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid')
    data = parsed
  } catch {
    return NextResponse.json({ error: 'Invalid enquiry.' }, { status: 400 })
  }

  const { name, email, message, website } = data
  if (website) return NextResponse.json({ error: 'Unable to send enquiry.' }, { status: 400 })
  if (
    typeof name !== 'string' || !name.trim() || name.length > 120 ||
    typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof message !== 'string' || !message.trim() || message.length > 5000
  ) {
    return NextResponse.json({ error: 'Please check your name, email address and message.' }, { status: 400 })
  }

  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) {
    return NextResponse.json({ error: 'Email is temporarily unavailable. Please contact projects@thelist.studio directly.' }, { status: 503 })
  }

  // Best-effort per-instance throttling; a production WAF can enforce a shared limit.
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim()
    || request.headers.get('x-forwarded-for')?.split(',')[0].trim()
    || 'unknown'
  const now = Date.now()
  for (const [address, entry] of recent) if (entry.until <= now) recent.delete(address)
  const entry = recent.get(ip)
  if (entry && entry.count >= 5) {
    return NextResponse.json({ error: 'Too many enquiries. Please try again in a few minutes.' }, { status: 429 })
  }
  recent.set(ip, { count: (entry?.count ?? 0) + 1, until: entry?.until ?? now + windowMs })

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: email.trim(),
        subject: 'The List — Work With Us',
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) {
      console.error('Enquiry email provider returned HTTP', response.status)
      return NextResponse.json({ error: 'Unable to send your enquiry. Please try again or email projects@thelist.studio directly.' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Unable to send your enquiry. Please try again or email projects@thelist.studio directly.' }, { status: 502 })
  }
}
