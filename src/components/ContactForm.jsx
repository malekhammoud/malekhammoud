'use client'

import { useRef, useState } from 'react'

import { Button } from '@/components/Button'
import { CopyEmail } from '@/components/CopyEmail'
import { siteConfig } from '@/lib/site'

const fieldClass =
  'mt-2 block w-full rounded-sm border border-edge bg-panel/60 px-3.5 py-2.5 font-body text-base text-ink placeholder:text-mute/60 transition focus:border-accent'

const labelClass = 'block font-display text-sm font-semibold text-ink'

// Require a real domain with a dot and at least a two-letter TLD, so
// something like "malek@example" is caught before the form submits.
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/

function isValidEmail(value) {
  const email = value.trim()
  if (!email || email.length > 254) return false
  const [local] = email.split('@')
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
    return false
  }
  return EMAIL_PATTERN.test(email)
}

export function ContactForm() {
  const [state, setState] = useState('idle')
  const [draft, setDraft] = useState(null)
  const [copied, setCopied] = useState(false)
  const [email, setEmail] = useState('')
  const [emailTouched, setEmailTouched] = useState(false)
  const emailRef = useRef(null)

  const emailValid = isValidEmail(email)
  const showEmailError = emailTouched && !emailValid

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    if (data.company_website) return

    if (!isValidEmail(String(data.email || ''))) {
      setEmailTouched(true)
      emailRef.current?.focus()
      return
    }

    setState('sending')
    setDraft(null)

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.status === 400) {
        const body = await response.json().catch(() => ({}))
        if (body.error === 'invalid_email') {
          setState('idle')
          setEmailTouched(true)
          emailRef.current?.focus()
          return
        }
      }
      if (!response.ok) throw new Error(String(response.status))
      setState('sent')
    } catch {
      setState('error')
      setCopied(false)
      const subject = `Website note from ${data.name || 'your site'}`
      const body = [
        data.message || '',
        '',
        `Name: ${data.name || ''}`,
        `Email: ${data.email || ''}`,
      ].join('\n')
      setDraft({ subject, body })
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="border-t border-rule pt-6">
        <p className="font-mono text-xs font-medium text-accent">Sent</p>
        <p className="mt-3 font-body text-2xl leading-snug text-ink">
          Thanks, I got your note.
        </p>
        <p className="mt-2 max-w-[44ch] text-base leading-relaxed text-mute">
          I’ll reply soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>Email</span>
          <input
            ref={emailRef}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              event.currentTarget.setCustomValidity('')
            }}
            onBlur={() => setEmailTouched(true)}
            onInvalid={(event) => {
              event.currentTarget.setCustomValidity(
                event.currentTarget.validity.valueMissing
                  ? 'Enter your email address.'
                  : 'Enter a full email address, like name@example.com.',
              )
              setEmailTouched(true)
            }}
            aria-invalid={showEmailError || undefined}
            aria-describedby={showEmailError ? 'contact-email-error' : undefined}
            className={fieldClass}
            style={
              showEmailError ? { borderColor: 'var(--accent)' } : undefined
            }
          />
          {showEmailError && (
            <span
              id="contact-email-error"
              role="alert"
              className="mt-1.5 block font-mono text-[10px] leading-relaxed text-accent"
            >
              Enter a full email, like name@example.com.
            </span>
          )}
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>Message</span>
        <textarea
          name="message"
          rows={6}
          required
          placeholder="A project, a role, or a question about something I built."
          className={fieldClass}
        />
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <Button type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send note'}
        </Button>
        <span className="text-sm text-mute">
          Or email me directly at <CopyEmail className="undraw text-ink" />.
        </span>
      </div>

      {state === 'error' && draft && (
        <div
          role="alert"
          className="border border-edge bg-panel p-4 text-sm leading-relaxed text-ink"
        >
          <p className="font-display font-semibold">
            The form couldn’t send from here.
          </p>
          <p className="mt-1 text-mute">
            Your note is still here. Open it in your email and send it to{' '}
            <CopyEmail className="undraw text-ink" />.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(siteConfig.email)}&subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-shadow inline-flex items-center rounded bg-ink px-4 py-2.5 font-display text-sm font-semibold text-surface transition hover:bg-accent"
            >
              Open in Outlook
            </a>
            <a
              href={`https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(siteConfig.email)}&subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="undraw font-display text-sm font-semibold text-accent"
            >
              Work or school Outlook
            </a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    `To: ${siteConfig.email}\nSubject: ${draft.subject}\n\n${draft.body}`,
                  )
                  setCopied(true)
                  window.setTimeout(() => setCopied(false), 2200)
                } catch {
                  setCopied(false)
                }
              }}
              className="cursor-pointer undraw font-display text-sm font-semibold text-ink"
            >
              {copied ? 'Copied' : 'Copy message'}
            </button>
          </div>
          <p className="mt-3 font-mono text-[10px] text-mute">
            Gmail user?{' '}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="undraw text-ink"
            >
              Open in Gmail
            </a>
            .
          </p>
        </div>
      )}
    </form>
  )
}
