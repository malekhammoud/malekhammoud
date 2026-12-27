'use client'

import { useEffect, useRef, useState } from 'react'

const CANVAS_W = 880
const CANVAS_H = 660
const ASPECT = CANVAS_H / CANVAS_W
const COLS = 160
const ROWS = Math.round(COLS * ASPECT)
const BG = 0.03
const STAGE_BG = '#060606'
const CYCLE_MS = 5200
const MORPH_MS = 920
const STAGGER = 0.38
const GRID_GAP = 0.75

const SOURCES = [
  {
    id: 'greenguardian',
    label: 'GreenGuardian',
    src: '/images/projects/green.webp',
  },
  {
    id: 'portrait',
    label: 'Portrait',
    src: '/images/portrait.webp',
  },
  {
    id: 'drone',
    label: 'Litter Drone',
    src: '/videos/drone.poster.jpg',
  },
  {
    id: 'hackthe6ix',
    label: 'Hack the 6ix',
    src: '/images/photos/ht6ix.webp',
  },
]

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function hash(c, r, seed = 0) {
  const value =
    Math.sin(c * 127.1 + r * 311.7 + seed * 74.7) * 43758.5453
  return value - Math.floor(value)
}

function imageTarget(image, cols, rows) {
  const off = document.createElement('canvas')
  off.width = cols
  off.height = rows
  const ctx = off.getContext('2d', { willReadFrequently: true })
  if (!ctx) return new Float32Array(cols * rows * 3).fill(BG)
  const srcAspect = image.naturalWidth / image.naturalHeight
  const dstAspect = cols / rows
  let sx = 0
  let sy = 0
  let sw = image.naturalWidth
  let sh = image.naturalHeight
  if (srcAspect > dstAspect) {
    sw = sh * dstAspect
    sx = (image.naturalWidth - sw) / 2
  } else {
    sh = sw / dstAspect
    sy = (image.naturalHeight - sh) / 2
  }
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, cols, rows)
  const data = ctx.getImageData(0, 0, cols, rows).data
  const total = cols * rows
  const lums = new Float32Array(total)
  for (let i = 0; i < total; i += 1) {
    const offset = i * 4
    lums[i] =
      (0.299 * data[offset] +
        0.587 * data[offset + 1] +
        0.114 * data[offset + 2]) /
      255
  }
  // Gently stretch contrast based on each frame's tonal range, keeping color.
  const sorted = Array.from(lums).sort((a, b) => a - b)
  const lo = sorted[Math.floor(total * 0.02)]
  const hi = sorted[Math.floor(total * 0.98)]
  const gain = 0.96 / Math.max(0.25, hi - lo)
  const lift = 0.035 - lo * gain
  const values = new Float32Array(total * 3)
  for (let i = 0; i < total; i += 1) {
    const src = i * 4
    const dst = i * 3
    values[dst] = clamp((data[src] / 255) * gain + lift, 0, 1)
    values[dst + 1] = clamp((data[src + 1] / 255) * gain + lift, 0, 1)
    values[dst + 2] = clamp((data[src + 2] / 255) * gain + lift, 0, 1)
  }
  return values
}

function buildGrid() {
  const grid = document.createElement('canvas')
  grid.width = CANVAS_W
  grid.height = CANVAS_H
  const ctx = grid.getContext('2d')
  if (!ctx) return grid
  ctx.fillStyle = 'rgba(6, 6, 6, 0.3)'
  const cellW = CANVAS_W / COLS
  const cellH = CANVAS_H / ROWS
  for (let c = 1; c < COLS; c += 1) {
    ctx.fillRect(c * cellW - GRID_GAP / 2, 0, GRID_GAP, CANVAS_H)
  }
  for (let r = 1; r < ROWS; r += 1) {
    ctx.fillRect(0, r * cellH - GRID_GAP / 2, CANVAS_W, GRID_GAP)
  }
  return grid
}

export function PixelStage() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const canvasRef = useRef(null)
  const imagesRef = useRef(new Map())
  const valuesRef = useRef(null)
  const dimsRef = useRef({ cols: 0, rows: 0 })

  const source = SOURCES[index]

  useEffect(() => {
    SOURCES.forEach((item) => {
      if (imagesRef.current.has(item.id)) return
      const image = new window.Image()
      image.decoding = 'async'
      image.onload = () => imagesRef.current.set(item.id, image)
      image.src = item.src
    })
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % SOURCES.length)
    }, CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const cols = COLS
    const rows = ROWS
    const total = cols * rows
    const previous =
      valuesRef.current &&
      dimsRef.current.cols === cols &&
      dimsRef.current.rows === rows
        ? valuesRef.current
        : null
    const from = previous || new Float32Array(total * 3).fill(BG)
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const duration = reduce ? 0 : previous ? MORPH_MS : 820
    const span = 1 - STAGGER

    const off = document.createElement('canvas')
    off.width = cols
    off.height = rows
    const offCtx = off.getContext('2d')
    if (!offCtx) return undefined
    const pixels = offCtx.createImageData(cols, rows)
    for (let i = 3; i < pixels.data.length; i += 4) pixels.data[i] = 255
    const grid = buildGrid()

    const starts = new Float32Array(total)
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const i = r * cols + c
        const sweep = (c / cols + r / rows) / 2
        const order = hash(c, r, 1) * 0.62 + sweep * 0.38
        starts[i] = order * STAGGER
      }
    }

    let cancelled = false
    let raf = 0

    const start = (target) => {
      const drawn = new Float32Array(total * 3)
      const begin = performance.now()

      const frame = (now) => {
        if (cancelled) return
        const t =
          duration <= 0 ? 1 : Math.min(1, (now - begin) / duration)

        for (let i = 0; i < total; i += 1) {
          const local =
            duration <= 0 ? 1 : clamp((t - starts[i]) / span, 0, 1)
          const ease = local * local * (3 - 2 * local)
          // Pixels shift color in place, with a brief lift while changing.
          const pulse =
            local > 0 && local < 1 ? Math.sin(Math.PI * local) * 0.06 : 0
          const src = i * 3
          const dst = i * 4
          for (let ch = 0; ch < 3; ch += 1) {
            const value = clamp(
              from[src + ch] + (target[src + ch] - from[src + ch]) * ease + pulse,
              0,
              1,
            )
            drawn[src + ch] = value
            pixels.data[dst + ch] = Math.round(value * 255)
          }
        }

        offCtx.putImageData(pixels, 0, 0)
        valuesRef.current = drawn
        dimsRef.current = { cols, rows }
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(off, 0, 0, CANVAS_W, CANVAS_H)
        ctx.imageSmoothingEnabled = true
        ctx.drawImage(grid, 0, 0)

        if (t < 1) {
          raf = window.requestAnimationFrame(frame)
        }
      }

      raf = window.requestAnimationFrame(frame)
    }

    const cached = imagesRef.current.get(source.id)
    if (cached) {
      start(imageTarget(cached, cols, rows))
      return () => {
        cancelled = true
        window.cancelAnimationFrame(raf)
      }
    }

    ctx.fillStyle = STAGE_BG
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)
    const image = new window.Image()
    image.decoding = 'async'
    image.onload = () => {
      imagesRef.current.set(source.id, image)
      if (!cancelled) start(imageTarget(image, cols, rows))
    }
    image.onerror = () => {
      if (!cancelled) start(new Float32Array(total * 3).fill(BG))
    }
    image.src = source.src

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
    }
  }, [source])

  return (
    <div className="w-full">
      <div className="mb-3 font-mono text-[11px] text-mute">
        <span className="text-accent">$</span> pixel deck
      </div>

      <div
        className="plate rounded border border-deep-rule bg-deep p-1.5 shadow-print-sm"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative overflow-hidden rounded-sm border border-deep-rule bg-black">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            role="img"
            aria-label={`Pixel mosaic showing ${source.label}`}
            className="block h-auto w-full"
          />
          <div aria-hidden="true" className="pointer-events-none absolute left-2 top-2 rounded-sm border border-deep-rule bg-deep/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-silver">
            {source.label}
          </div>
        </div>
      </div>
    </div>
  )
}
