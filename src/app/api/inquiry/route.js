export async function POST(request) {
  let data
  try {
    data = await request.json()
  } catch {
    return Response.json({ error: 'invalid_request' }, { status: 400 })
  }

  const str = (value) =>
    typeof value === 'string' ? value.trim() : ''

  // Collapse line breaks so a name can't spill into the email subject.
  const name = str(data?.name).replace(/[\r\n]+/g, ' ').slice(0, 120)
  const email = str(data?.email).slice(0, 254)
  const message = str(data?.message).slice(0, 5000)
  const honeypot = str(data?.company_website)

  if (honeypot) {
    return Response.json({ ok: true })
  }

  if (!name || !email || !message) {
    return Response.json({ error: 'missing_fields' }, { status: 400 })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'invalid_email' }, { status: 400 })
  }

  const to = process.env.INQUIRY_TO_EMAIL || 'malek@malekhammoud.com'
  const from =
    process.env.INQUIRY_FROM_EMAIL || 'Website <website@malekhammoud.com>'
  const subject = `Website note from ${name}`
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    message,
  ].join('\n')

  const resendKey = process.env.RESEND_API_KEY
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL

  if (!resendKey && !webhookUrl) {
    return Response.json({ error: 'not_configured' }, { status: 501 })
  }

  try {
    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject,
          text,
        }),
      })
      if (!res.ok) {
        console.error('[inquiry] Resend error', res.status, await res.text())
        return Response.json({ error: 'send_failed' }, { status: 502 })
      }
      return Response.json({ ok: true })
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, to, subject }),
    })
    if (!res.ok) {
      console.error('[inquiry] webhook error', res.status)
      return Response.json({ error: 'send_failed' }, { status: 502 })
    }
    return Response.json({ ok: true })
  } catch (error) {
    console.error('[inquiry] delivery failed', error)
    return Response.json({ error: 'send_failed' }, { status: 502 })
  }
}
