'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

const ROWS = [
  { year: '2024', ai: 25, search: 43 },
  { year: '2026', ai: 46, search: 24 },
]

// Plot against 60 so the 46% bar fills most of its track and the crossover
// reads at a glance instead of looking like two half-empty bars.
const AXIS_MAX = 60

export function ResearchShift() {
  const figureRef = useRef(null)
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const node = figureRef.current
    if (!node) return undefined
    if (
      typeof window.IntersectionObserver !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const timer = window.setTimeout(() => setArmed(true), 0)
      return () => window.clearTimeout(timer)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setArmed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <figure
      ref={figureRef}
      className="min-w-0 border-t-2 border-ink pt-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-mute">
            Fig. 01
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink">
            Where AI users start purchase research
          </h3>
        </div>
        <span className="font-mono text-[10px] text-mute">2024 → 2026</span>
      </div>

      <div className="mt-5 space-y-5">
        {ROWS.map((row, rowIndex) => (
          <div key={row.year}>
            <p className="font-display text-sm font-semibold text-ink">
              {row.year}
            </p>
            <div className="mt-2.5 space-y-3">
              {[
                {
                  label: 'AI platform',
                  value: row.ai,
                  delta: row.year === '2026' ? '+21 pts' : null,
                  barClass: 'bg-accent',
                  highlight: row.year === '2026',
                },
                {
                  label: 'Traditional search',
                  value: row.search,
                  delta: row.year === '2026' ? '−19 pts' : null,
                  barClass: 'bg-ink/25',
                  highlight: false,
                },
              ].map((item, barIndex) => (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] text-ink">
                    <span>
                      {item.label}
                      {item.delta && (
                        <span
                          className={clsx(
                            'ml-2',
                            item.highlight ? 'text-accent' : 'text-mute',
                          )}
                        >
                          {item.delta}
                        </span>
                      )}
                    </span>
                    <span
                      className={clsx(
                        'tabular-nums',
                        item.highlight && 'font-medium text-accent',
                      )}
                    >
                      {item.value}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full bg-panel">
                    <div
                      className={clsx(
                        'h-3 origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                        item.barClass,
                      )}
                      style={{
                        transform: `scaleX(${
                          armed ? item.value / AXIS_MAX : 0
                        })`,
                        transitionDelay: `${rowIndex * 120 + barIndex * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-5 text-[12px] leading-relaxed text-mute">
        Share of AI users who start purchase research on a stand-alone AI
        platform vs a traditional search engine. AI has overtaken search.{' '}
        <a
          href="https://www.lek.com/insights/consumer-products/thanks-ai-consumers-are-arriving-brand-and-retailer-sites-ready-buy"
          target="_blank"
          rel="noopener noreferrer"
          className="undraw text-ink"
        >
          L.E.K. Consulting, 2026
        </a>
      </figcaption>

      <div className="sr-only">
        <table>
          <caption>
            Share of AI users starting purchase research on an AI platform vs a
            traditional search engine, 2024 and 2026
          </caption>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">AI platform</th>
              <th scope="col">Traditional search</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024</td>
              <td>25%</td>
              <td>43%</td>
            </tr>
            <tr>
              <td>2026</td>
              <td>46%</td>
              <td>24%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  )
}
