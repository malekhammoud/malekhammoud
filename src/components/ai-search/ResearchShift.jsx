'use client'

import { useEffect, useRef, useState } from 'react'

/*
  Two-point slope chart: share of AI users who start purchase research on an
  AI platform vs a traditional search engine, 2024 to 2026. The lines cross
  between the two years; that crossing is the whole argument.
*/

const W = 440
const H = 250
const Y_TOP = 26
const Y_BASE = 200
const AXIS_MAX = 60
const X_2024 = 88
const X_2026 = 350

const yOf = (value) => Y_BASE - (value / AXIS_MAX) * (Y_BASE - Y_TOP)

const SERIES = [
  {
    key: 'ai',
    label: 'AI platform',
    color: '#A93410',
    values: [25, 46],
  },
  {
    key: 'search',
    label: 'Traditional search',
    color: '#565A51',
    values: [43, 24],
  },
]

const GRID_VALUES = [0, 20, 40, 60]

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
    <figure ref={figureRef} className="min-w-0 border-t-2 border-ink pt-4">
      <h3 className="font-display text-lg font-semibold leading-snug text-ink">
        Where AI users start purchase research
      </h3>

      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[10px] text-ink">
        {SERIES.map((series) => (
          <span key={series.key} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[2px] w-4"
              style={{ backgroundColor: series.color }}
            />
            {series.label}
          </span>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        className="mt-4 h-auto w-full max-w-[560px] overflow-visible"
      >
        {GRID_VALUES.map((value) => (
          <g key={value}>
            <line
              x1={46}
              x2={396}
              y1={yOf(value)}
              y2={yOf(value)}
              stroke="#D5D2C5"
              strokeWidth="1"
            />
            <text
              x={34}
              y={yOf(value) + 3.5}
              textAnchor="end"
              className="font-mono"
              fontSize="11"
              fill="#565A51"
            >
              {value}%
            </text>
          </g>
        ))}

        {SERIES.map((series) => (
          <path
            key={series.key}
            d={`M ${X_2024} ${yOf(series.values[0])} L ${X_2026} ${yOf(
              series.values[1],
            )}`}
            fill="none"
            stroke={series.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={armed ? 0 : 1}
            className="transition-[stroke-dashoffset] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
        ))}

        {SERIES.map((series) => (
          <g
            key={series.key}
            className={`transition-opacity duration-300 delay-700 motion-reduce:transition-none ${
              armed ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              cx={X_2024}
              cy={yOf(series.values[0])}
              r="4.5"
              fill="#F4F2EA"
              stroke={series.color}
              strokeWidth="2.5"
            />
            <circle
              cx={X_2026}
              cy={yOf(series.values[1])}
              r="4.5"
              fill="#F4F2EA"
              stroke={series.color}
              strokeWidth="2.5"
            />
            <text
              x={X_2024 - 12}
              y={yOf(series.values[0]) + 4}
              textAnchor="end"
              className="font-mono"
              fontSize="13"
              fill={series.color}
            >
              {series.values[0]}%
            </text>
            <text
              x={X_2026 + 12}
              y={yOf(series.values[1]) + 4}
              textAnchor="start"
              className="font-mono"
              fontSize="13"
              fontWeight="600"
              fill={series.color}
            >
              {series.values[1]}%
            </text>
          </g>
        ))}

        <text
          x={X_2024}
          y={232}
          textAnchor="middle"
          className="font-mono"
          fontSize="12"
          fill="#565A51"
        >
          2024
        </text>
        <text
          x={X_2026}
          y={232}
          textAnchor="middle"
          className="font-mono"
          fontSize="12"
          fill="#565A51"
        >
          2026
        </text>
      </svg>

      <figcaption className="mt-4 text-[12px] leading-relaxed text-mute">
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
