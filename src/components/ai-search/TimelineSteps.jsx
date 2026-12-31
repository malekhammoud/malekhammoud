'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

export function TimelineSteps({ steps }) {
  const [seen, setSeen] = useState(() => steps.map(() => false))
  const refs = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduce || typeof window.IntersectionObserver !== 'function') {
      const timer = window.setTimeout(
        () => setSeen(steps.map(() => true)),
        0,
      )
      return () => window.clearTimeout(timer)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setSeen((previous) => {
          let changed = false
          const next = [...previous]
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            const index = Number(entry.target.getAttribute('data-step'))
            if (!Number.isNaN(index) && !next[index]) {
              next[index] = true
              changed = true
            }
            observer.unobserve(entry.target)
          }
          return changed ? next : previous
        })
      },
      { threshold: 0.35 },
    )
    refs.current.forEach((node) => {
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [steps])

  return (
    <ol className="border-t-2 border-ink">
      {steps.map((step, index) => (
        <li
          key={step.when}
          ref={(node) => {
            refs.current[index] = node
          }}
          data-step={index}
          className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
        >
          <div className="flex items-start gap-3 sm:pt-0.5">
            <span
              aria-hidden="true"
              className={clsx(
                'mt-1 h-2.5 w-2.5 shrink-0 border transition-colors duration-500',
                seen[index]
                  ? 'border-accent bg-accent'
                  : 'border-edge bg-transparent',
              )}
            />
            <span
              className={clsx(
                'font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-500',
                seen[index] ? 'text-accent' : 'text-mute',
              )}
            >
              {step.when}
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-[1.35rem] font-semibold leading-snug text-ink">
                {step.title}
              </h3>
              <span className="font-mono text-[10px] text-mute">
                {step.output}
              </span>
            </div>
            <p className="mt-1.5 max-w-[60ch] text-[15.5px] leading-relaxed text-mute">
              {step.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
