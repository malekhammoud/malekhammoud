'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

import { siteConfig } from '@/lib/site'

/**
 * Click-to-copy email address. The address lands on the clipboard and a small
 * tooltip confirms it.
 */
export function CopyEmail({ email = siteConfig.email, className }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(email)
      ok = true
    } catch {
      try {
        const input = document.createElement('textarea')
        input.value = email
        input.setAttribute('readonly', '')
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        ok = document.execCommand('copy')
        document.body.removeChild(input)
      } catch {
        ok = false
      }
    }

    if (!ok) return
    setCopied(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address ${email}`}
      className={clsx(
        'group/copy relative inline-flex max-w-full cursor-pointer items-baseline text-left align-baseline',
        className,
      )}
    >
      <span className="break-words">{email}</span>
      <span
        aria-hidden="true"
        className={clsx(
          'pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap border border-ink bg-surface px-2 py-1 font-mono text-[10px] font-normal normal-case leading-none tracking-normal text-ink no-underline opacity-0 shadow-print-sm transition-opacity duration-150 group-hover/copy:opacity-100 group-focus-visible/copy:opacity-100',
          copied && 'opacity-100',
        )}
      >
        {copied ? 'Copied' : 'Click to copy'}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </button>
  )
}
