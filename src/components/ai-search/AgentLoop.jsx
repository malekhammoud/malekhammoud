'use client'

import { useEffect, useMemo, useState } from 'react'

import { TTY_GLYPHS } from '@/lib/tty-font-data'

/*
  The always-on agents as a pixel display: chunky pixel glyphs assemble one
  word at a time, the way the site's wordmark and closing headline do.
*/

const WORDS = [
  { text: 'RESEARCH', line: 'Scanning the questions buyers ask.' },
  { text: 'THINK', line: 'Reading what changed in the answers.' },
  { text: 'TEST', line: 'Running the answers again.' },
  { text: 'REPEAT', line: 'Never stopping.' },
]

const CHAR_ADVANCE = 9
const MAX_COLS = 8 * CHAR_ADVANCE - 1

function buildBlocks(text) {
  const cols = text.length * CHAR_ADVANCE - 1
  const offset = Math.floor((MAX_COLS - cols) / 2)
  const blocks = []
  ;[...text].forEach((char, index) => {
    const glyph = TTY_GLYPHS[char] || TTY_GLYPHS[' ']
    glyph.forEach((row, r) => {
      ;[...row].forEach((cell, c) => {
        if (cell !== '#') return
        blocks.push({
          x: offset + index * CHAR_ADVANCE + c,
          y: r,
          delay: Math.round(
            index * 24 + c * 5 + r * 7 + ((c * 17 + r * 13) % 37),
          ),
        })
      })
    })
  })
  return blocks
}

function PixelWord({ text }) {
  const blocks = useMemo(() => buildBlocks(text), [text])
  return (
    <svg
      viewBox={`0 0 ${MAX_COLS} 10`}
      aria-hidden="true"
      className="mx-auto block h-auto w-full max-w-[560px]"
    >
      {blocks.map((block, index) => (
        <rect
          key={`${block.x}-${block.y}-${index}`}
          className="pixel-word-block"
          x={block.x}
          y={block.y}
          width="0.86"
          height="0.86"
          fill="currentColor"
          style={{ '--pixel-delay': `${block.delay}ms` }}
        />
      ))}
    </svg>
  )
}

export function AgentLoop() {
  const [index, setIndex] = useState(0)
  const current = WORDS[index]

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % WORDS.length)
    }, 2300)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <figure className="relative overflow-hidden border border-deep-rule bg-[#101318] text-silver">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-deep-rule px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] sm:px-5">
        <span className="text-fog">Always-on agents</span>
        <span className="inline-flex items-center gap-2.5 text-silver">
          <span className="agent-live-dot" aria-hidden="true" />
          Running 24/7
        </span>
      </div>

      <div className="px-4 py-8 text-surface sm:px-6 sm:py-10">
        <div className="mx-auto max-w-[560px]">
          <PixelWord key={current.text} text={current.text} />
        </div>

        <p className="mt-5 text-center font-mono text-[11px] leading-relaxed text-fog">
          {current.line}
          <span
            aria-hidden="true"
            className="pixel-blink ml-1.5 inline-block h-2.5 w-1.5 translate-y-[1px] bg-accent-lift"
          />
        </p>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-hidden="true"
        >
          {WORDS.map((word, wordIndex) => (
            <span
              key={word.text}
              className={`h-2 w-2 transition-colors duration-200 ${
                wordIndex === index ? 'bg-accent-lift' : 'bg-deep-rule'
              }`}
            />
          ))}
        </div>
      </div>

      <figcaption className="border-t border-deep-rule px-4 py-3 font-mono text-[10px] leading-relaxed text-fog sm:px-5">
        They research, think and test around the clock. I make the call on what
        to fix.
      </figcaption>
    </figure>
  )
}
