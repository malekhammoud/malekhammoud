'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

/* TTY pixel M from the Linux console 8x16 bitmap font. */
const ROWS = [
  '##....##',
  '###..###',
  '########',
  '########',
  '##.##.##',
  '##....##',
  '##....##',
  '##....##',
  '##....##',
  '##....##',
]

const PITCH = 13
const BLOCK = 11
const GAP = PITCH - BLOCK
const COLS = ROWS[0].length
const ROW_COUNT = ROWS.length
const TRACK_RADIUS = 40
const TRACK_PUSH = 26

function buildBlocks(padX, padY, offset) {
  const blocks = []
  ROWS.forEach((row, r) => {
    ;[...row].forEach((ch, c) => {
      if (ch !== '#') return
      const hash = ((c * 37 + r * 53 + 11) % 29) / 29
      const fromCenterX = c - 3.5
      const fromCenterY = r - 4.5
      const baseAngle = Math.atan2(fromCenterY, fromCenterX)
      const angle = baseAngle + (hash - 0.5) * 0.75
      const distance = 26 + hash * 24
      const radius = Math.hypot(fromCenterX, fromCenterY)
      blocks.push({
        c,
        r,
        seed: hash,
        x: padX + c * PITCH + offset,
        y: padY + r * PITCH + offset,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        rot: (hash > 0.5 ? 1 : -1) * (24 + ((c * 7 + r * 5) % 28)),
        delay: 60 + radius * 42 + ((c * 13 + r * 17) % 5) * 18,
      })
    })
  })
  return blocks
}

const BADGE = {
  width: COLS * PITCH + 28,
  height: ROW_COUNT * PITCH + 24,
  blocks: buildBlocks(14, 12, GAP / 2),
}

const TIGHT = {
  width: COLS * PITCH - GAP,
  height: ROW_COUNT * PITCH - GAP,
  blocks: buildBlocks(0, 0, 0),
}

export function TtyMark({
  className,
  label,
  animated = true,
  tight = false,
  playOnView = false,
}) {
  const ref = useRef(null)
  const blockRefs = useRef([])
  const [started, setStarted] = useState(!playOnView)
  const variant = tight ? TIGHT : BADGE

  useEffect(() => {
    if (!playOnView || started) return undefined
    const el = ref.current
    if (!el) return undefined
    if (typeof window.IntersectionObserver !== 'function') return undefined
    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25, rootMargin: '90px 0px 90px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [playOnView, started])

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }
    const host = el.closest('.wordmark') || el
    const blocks = variant.blocks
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
      const bounds = el.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const vx =
        ((clientX - bounds.left) / bounds.width) * variant.width
      const vy =
        ((clientY - bounds.top) / bounds.height) * variant.height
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
          falloff * falloff * TRACK_PUSH * (0.65 + block.seed * 0.7)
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
        const jitter = (block.seed - 0.5) * 0.8
        const cosJ = Math.cos(jitter)
        const sinJ = Math.sin(jitter)
        const dx = (ux * cosJ - uy * sinJ) * force
        const dy = (ux * sinJ + uy * cosJ) * force
        const rot = block.rot * (0.35 + falloff * 0.65)
        const scale = 1 - 0.14 * falloff
        const node = rects[i]
        if (node) {
          node.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`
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
      host.classList.add('is-tracking')
      if (!raf) raf = window.requestAnimationFrame(apply)
    }

    const onLeave = () => {
      pending = null
      if (raf) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
      release()
      host.classList.remove('is-tracking')
    }

    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointercancel', onLeave)
    return () => {
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointercancel', onLeave)
      if (raf) window.cancelAnimationFrame(raf)
      release()
      host.classList.remove('is-tracking')
    }
  }, [variant])

  const playing = animated && started

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${variant.width} ${variant.height}`}
      className={clsx(
        'tty-mark block shrink-0 select-none overflow-visible',
        playing && 'is-playing',
        className,
      )}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <g>
        {variant.blocks.map((block, index) => (
          <rect
            key={index}
            ref={(node) => {
              blockRefs.current[index] = node
            }}
            className="tty-mark-block"
            x={block.x}
            y={block.y}
            width={BLOCK}
            height={BLOCK}
            fill="currentColor"
            style={{
              '--tty-dx': `${block.dx.toFixed(2)}px`,
              '--tty-dy': `${block.dy.toFixed(2)}px`,
              '--tty-rot': `${block.rot}deg`,
              '--tty-delay': `${Math.round(block.delay)}ms`,
            }}
          />
        ))}
      </g>
    </svg>
  )
}
