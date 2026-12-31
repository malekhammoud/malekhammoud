'use client'

import { useEffect, useMemo, useState } from 'react'

import { TTY_GLYPHS } from '@/lib/tty-font-data'

/*
  Every lit pixel is its own agent. Each one holds an identity, colour and
  resting spot; when the word changes they scatter, tumble and reassemble
  into the next one. No two pixels move on the same beat.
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
        if (cell === '#') {
          blocks.push({
            x: offset + index * CHAR_ADVANCE + c,
            y: r,
          })
        }
      })
    })
  })
  return blocks.sort((a, b) => a.x - b.x || a.y - b.y)
}

const WORD_BLOCKS = WORDS.map((word) => buildBlocks(word.text))
const AGENT_COUNT = Math.max(...WORD_BLOCKS.map((blocks) => blocks.length))

function agentColor(index) {
  if ((index * 31) % 13 === 0) return '#F0A184'
  if ((index * 17) % 7 === 0) return '#D4D4D4'
  return '#F4F2EA'
}

const AGENTS = Array.from({ length: AGENT_COUNT }, (_, index) => {
  let resting = null
  let first = null
  const targets = WORD_BLOCKS.map((blocks) => {
    const block = blocks[index] || null
    if (block && !first) first = block
    if (block) resting = block
    return block
  })
  const fallback = first || { x: MAX_COLS / 2, y: 5 }
  let walker = null
  const resolved = targets.map((block) => {
    if (block) {
      walker = block
      return { x: block.x, y: block.y, on: true }
    }
    const rest = walker || fallback
    return { x: rest.x, y: rest.y, on: false }
  })
  return {
    targets: resolved,
    color: agentColor(index),
    duration: 700 + ((index * 13) % 360),
    delay: (index * 29) % 230,
    spin: 90 * (1 + ((index * 7) % 3)),
  }
})

export function AgentLoop() {
  const [wordIndex, setWordIndex] = useState(0)
  const current = WORDS[wordIndex]

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }
    const timer = window.setInterval(() => {
      setWordIndex((value) => (value + 1) % WORDS.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <figure className="text-center">
      <div className="mx-auto w-full max-w-[640px] text-surface">
        <svg
          viewBox={`0 0 ${MAX_COLS} 10`}
          aria-hidden="true"
          className="block h-auto w-full overflow-visible"
        >
          {AGENTS.map((agent, index) => {
            const target = agent.targets[wordIndex]
            const rotation =
              (index % 4) * 90 + wordIndex * agent.spin
            return (
              <rect
                key={index}
                className="pixel-agent"
                x="0"
                y="0"
                width="0.86"
                height="0.86"
                fill={agent.color}
                style={{
                  transform: `translate(${target.x}px, ${target.y}px) rotate(${rotation}deg)`,
                  opacity: target.on ? 1 : 0,
                  transition: `transform ${agent.duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${agent.delay}ms, opacity 260ms ease ${agent.delay}ms`,
                }}
              />
            )
          })}
        </svg>
      </div>

      <figcaption className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fog">
          <span
            className="agent-live-dot mr-2 inline-block align-middle"
            aria-hidden="true"
          />
          Agents running 24/7
        </p>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-silver/80">
          {current.line}
          <span
            aria-hidden="true"
            className="pixel-blink ml-1.5 inline-block h-2.5 w-1.5 translate-y-[1px] bg-accent-lift"
          />
        </p>
      </figcaption>
    </figure>
  )
}
