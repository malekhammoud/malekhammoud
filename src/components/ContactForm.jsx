'use client'

import { useState } from 'react'

import { Button } from '@/components/Button'
import { siteConfig } from '@/lib/site'

const fieldClass =
  'mt-2 block w-full rounded-sm border border-edge bg-panel/60 px-3.5 py-2.5 font-body text-base text-ink placeholder:text-mute/60 transition focus:border-accent'

const labelClass = 'block font-display text-sm font-semibold text-ink'

export function ContactForm() {
  const [state, setState] = useState('idle')
  const [fallback, setFallback] = useState(null)

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    if (data.company_website) return

    setState('sending')
    setFallback(null)

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error(String(response.status))
      setState('sent')
    } catch {
      setState('error')
      const subject = `Hello from ${data.name || 'your website'}`
      const body = [
        data.message || '',
        '',
        `— ${data.name || ''}`,
        data.email || '',
      ].join('\n')
      setFallback(
        `mailto:${siteConfig.email}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`,
      )
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="border-t border-rule pt-6">
        <p className="font-mono text-xs font-medium text-accent">Sent</p>
        <p className="mt-3 font-body text-2xl leading-snug text-ink">
          Thanks — I got your note.
        </p>
        <p className="mt-2 max-w-[44ch] text-base leading-relaxed text-mute">
          I read everything and usually reply within one working day.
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
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>Message</span>
        <textarea
          name="message"
          rows={6}
          required
          placeholder="A project, a role, a question about something I built — anything."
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
          Or email me directly at{' '}
          <a
            href={`mailto:${siteConfig.email}`}
            className="undraw text-ink"
          >
            {siteConfig.email}
          </a>
          .
        </span>
      </div>

      {state === 'error' && (
        <div
          role="alert"
          className="border border-edge bg-panel p-4 text-sm leading-relaxed text-ink"
        >
          <p className="font-display font-semibold">
            The form couldn’t send from here.
          </p>
          <p className="mt-1 text-mute">
            Your note is still here — open it as an email instead, or send it
            directly to {siteConfig.email}.
          </p>
          {fallback && (
            <a
              href={fallback}
              className="undraw mt-3 inline-block font-display text-sm font-semibold text-accent"
            >
              Open email draft
            </a>
          )}
        </div>
      )}
    </form>
  )
}
