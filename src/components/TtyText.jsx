'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import clsx from 'clsx'

import { TTY_GLYPHS } from '@/lib/tty-font-data'

const CHAR_ADVANCE = 9
const LINE_GAP = 2
const BLOCK = 0.86
const TRACK_RADIUS = 6
const TRACK_PUSH = 1.55

function buildLayout(text) {
  const lines = String(text || '')
    .toUpperCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[\u2014\u2013]/g, '-')
    .split('\n')
  const grids = lines.map((line) => {
    const cols = Math.max(1, line.length * CHAR_ADVANCE - 1)
    const grid = Array.from({ length: 10 }, () => new Array(cols).fill(false))
    ;[...line].forEach((char, index) => {
      const glyph = TTY_GLYPHS[char] || TTY_GLYPHS['?'] || TTY_GLYPHS[' ']
      glyph.forEach((row, r) => {
        ;[...row].forEach((cell, c) => {
          if (cell === '#') grid[r][index * CHAR_ADVANCE + c] = true
        })
      })
    })
    return grid
  })

  const width = Math.max(...grids.map((grid) => grid[0].length), 1)
  const height = grids.length * 10 + (grids.length - 1) * LINE_GAP
  const blocks = []
  grids.forEach((grid, lineIndex) => {
    grid.forEach((row, r) => {
      row.forEach((on, c) => {
        if (!on) return
        const y = lineIndex * (10 + LINE_GAP) + r
        const delay =
          c * 2.5 + y * 6 + ((c * 17 + r * 31 + lineIndex * 13) % 89)
        const n1 = Math.sin(c * 12.9898 + y * 78.233) * 43758.5453
        const seed = n1 - Math.floor(n1)
        const n2 =
          Math.sin(c * 39.346 + y * 11.135 + 5.3) * 24634.6345
        const h2 = n2 - Math.floor(n2)
        blocks.push({
          x: c,
          y,
          delay: Math.round(delay),
          seed,
          spin: (h2 > 0.5 ? 1 : -1) * (18 + ((c * 7 + y * 5) % 34)),
        })
      })
    })
  })
  return { width, height, blocks }
}

export function TtyText({ text, className, playOnView = false }) {
  const layout = useMemo(() => buildLayout(text), [text])
  const wrapRef = useRef(null)
  const svgRef = useRef(null)
  const blockRefs = useRef([])
  const [armed, setArmed] = useState(!playOnView)

  useEffect(() => {
    if (!playOnView || armed) return undefined
    const wrap = wrapRef.current
    if (!wrap) return undefined
    if (typeof window.IntersectionObserver !== 'function') {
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
      { threshold: 0.25 },
    )
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [playOnView, armed])

  useEffect(() => {
    const wrap = wrapRef.current
    const svg = svgRef.current
    if (!wrap || !svg) return undefined
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }
    const blocks = layout.blocks
    const rects = blockRefs.current
    let active = new Set()
    let raf = 0
    let pending = null

    const release = () => {
      for (const index of active) {
        const node = rects[index]
        if (node) node.style.transform = ''
      }
      active = new Set()
    }

    const apply = () => {
      raf = 0
      if (!pending) return
      const { x: clientX, y: clientY } = pending
      pending = null
      const bounds = svg.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const vx =
        ((clientX - bounds.left) / bounds.width) * layout.width
      const vy =
        ((clientY - bounds.top) / bounds.height) * layout.height
      const next = new Set()

      for (let i = 0; i < blocks.length; i += 1) {
        const block = blocks[i]
        const bx = block.x + BLOCK / 2
        const by = block.y + BLOCK / 2
        const ox = bx - vx
        const oy = by - vy
        const dist = Math.hypot(ox, oy)
        if (dist >= TRACK_RADIUS) continue
        const falloff = 1 - dist / TRACK_RADIUS
        const force =
          falloff * falloff * TRACK_PUSH * (0.7 + block.seed * 0.65)
        let ux
        let uy
        if (dist > 0.001) {
          ux = ox / dist
          uy = oy / dist
        } else {
          const angle = block.seed * Math.PI * 2
          ux = Math.cos(angle)
          uy = Math.sin(angle)
        }
        const jitter = (block.seed - 0.5) * 0.9
        const cosJ = Math.cos(jitter)
        const sinJ = Math.sin(jitter)
        const dx = (ux * cosJ - uy * sinJ) * force
        const dy = (ux * sinJ + uy * cosJ) * force
        const rot = block.spin * (0.35 + falloff * 0.65)
        const scale = 1 - 0.12 * falloff
        const node = rects[i]
        if (node) {
          node.style.transform = `translate(${dx.toFixed(3)}px, ${dy.toFixed(3)}px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`
        }
        next.add(i)
      }

      for (const index of active) {
        if (next.has(index)) continue
        const node = rects[index]
        if (node) node.style.transform = ''
      }
      active = next
    }

    const onMove = (event) => {
      pending = { x: event.clientX, y: event.clientY }
      wrap.classList.add('is-tracking')
      if (!raf) raf = window.requestAnimationFrame(apply)
    }

    const onLeave = () => {
      pending = null
      if (raf) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
      release()
      wrap.classList.remove('is-tracking')
    }

    wrap.addEventListener('pointermove', onMove, { passive: true })
    wrap.addEventListener('pointerleave', onLeave)
    wrap.addEventListener('pointercancel', onLeave)
    return () => {
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
      wrap.removeEventListener('pointercancel', onLeave)
      if (raf) window.cancelAnimationFrame(raf)
      release()
      wrap.classList.remove('is-tracking')
    }
  }, [layout])

  return (
    <span
      ref={wrapRef}
      className={clsx(
        'tty-text block select-none',
        armed && 'is-armed',
        className,
      )}
    >
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        aria-hidden="true"
        preserveAspectRatio="xMinYMin meet"
        className="block h-auto w-full overflow-visible"
      >
        {layout.blocks.map((block, index) => (
          <rect
            key={index}
            ref={(node) => {
              blockRefs.current[index] = node
            }}
            className="tty-text-block"
            x={block.x}
            y={block.y}
            width={BLOCK}
            height={BLOCK}
            fill="currentColor"
            style={{ '--tty-text-delay': `${block.delay}ms` }}
          />
        ))}
      </svg>
    </span>
  )
}
