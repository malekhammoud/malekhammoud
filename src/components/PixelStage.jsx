'use client'

import { useEffect, useRef, useState } from 'react'

const STAGE_W = 880
const STAGE_H = 660
const ASPECT = STAGE_H / STAGE_W
const ANIM_COLS = 104
const ANIM_ROWS = Math.round(ANIM_COLS * ASPECT)
const BG = 0.03
const STAGE_BG = '#060606'
const CYCLE_MS = 4600
const PIXELATE_MS = 220
const MORPH_MS = 1000
const RESOLVE_MS = 420
const STAGGER = 0.42
const GRID_GAP = 1.25

const SOURCES = [
  {
    id: 'greenguardian',
    label: 'GreenGuardian',
    src: '/images/projects/green.webp',
    alt: 'GreenGuardian rover with an orange spray arm in a field',
  },
  {
    id: 'portrait',
    label: 'Portrait',
    src: '/images/portrait.webp',
    alt: 'Portrait of Malek Hammoud',
  },
  {
    id: 'flowarch',
    label: 'Flow Arch',
    src: '/videos/flowarch.poster.jpg',
    alt: 'Flow Arch branding video still',
  },
  {
    id: 'hackthe6ix',
    label: 'Hack the 6ix',
    src: '/images/photos/ht6ix.webp',
    alt: 'Malek and teammates at Hack the 6ix with a Raspberry Pi',
  },
  {
    id: 'shadowstalker',
    label: 'Shadow Stalker',
    src: '/images/logs/shadow-stalker/wing-refined-fix.jpg',
    alt: 'Fixed-wing camera feed showing a boat detection in Shadow Stalker',
  },
  {
    id: 'hackthenorth',
    label: 'Hack the North',
    src: '/images/photos/htn.webp',
    alt: 'Team at Hack the North in front of the sign',
  },
  {
    id: 'ismytripsafe',
    label: 'IsMyTripSafe',
    src: '/images/projects/ismytripsafe.webp',
    alt: 'IsMyTripSafe destination safety report',
  },
  {
    id: 'htnbuild',
    label: 'Hack the North build',
    src: '/images/photos/htnproject.webp',
    alt: 'Hardware prototype and electronics on a table at Hack the North',
  },
  {
    id: 'cwsc',
    label: 'CWSF 2024',
    src: '/images/photos/IMG_0920.webp',
    alt: 'GreenGuardian project board at the Canada-Wide Science Fair',
  },
]

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function hash(c, r, seed = 0) {
  const value = Math.sin(c * 127.1 + r * 311.7 + seed * 74.7) * 43758.5453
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
  const values = new Float32Array(total * 3)
  for (let i = 0; i < total; i += 1) {
    const src = i * 4
    const dst = i * 3
    values[dst] = data[src] / 255
    values[dst + 1] = data[src + 1] / 255
    values[dst + 2] = data[src + 2] / 255
  }
  return values
}

function buildGrid(cols, rows) {
  const grid = document.createElement('canvas')
  grid.width = STAGE_W
  grid.height = STAGE_H
  const ctx = grid.getContext('2d')
  if (!ctx) return grid
  ctx.fillStyle = 'rgba(6, 6, 6, 0.46)'
  const cellW = STAGE_W / cols
  const cellH = STAGE_H / rows
  for (let c = 1; c < cols; c += 1) {
    ctx.fillRect(c * cellW - GRID_GAP / 2, 0, GRID_GAP, STAGE_H)
  }
  for (let r = 1; r < rows; r += 1) {
    ctx.fillRect(0, r * cellH - GRID_GAP / 2, STAGE_W, GRID_GAP)
  }
  return grid
}

/*
  Pixel deck: the settled frame is always the real image. Swaps pixelate the
  frame, morph the pixels into the next image, then resolve back to full res.
*/
export function PixelStage() {
  const [index, setIndex] = useState(0)
  const [shownIndex, setShownIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false)
  const canvasRef = useRef(null)
  const imgRef = useRef(null)
  const imagesRef = useRef(new Map())
  const valuesRef = useRef(null)
  const dimsRef = useRef({ cols: 0, rows: 0 })

  const targetSource = SOURCES[index]
  const shownSource = SOURCES[shownIndex]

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
    if (paused || stopped) return undefined
    // Reduced-motion visitors get a still image instead of a slideshow.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % SOURCES.length)
    }, CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduce) {
      let raf = window.requestAnimationFrame(() => {
        setShownIndex(index)
      })
      return () => {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const activeSource = SOURCES[index]
    const cols = ANIM_COLS
    const rows = ANIM_ROWS
    const total = cols * rows
    const previous =
      valuesRef.current &&
      dimsRef.current.cols === cols &&
      dimsRef.current.rows === rows
        ? valuesRef.current
        : null

    const off = document.createElement('canvas')
    off.width = cols
    off.height = rows
    const offCtx = off.getContext('2d')
    if (!offCtx) return undefined
    const pixels = offCtx.createImageData(cols, rows)
    for (let i = 3; i < pixels.data.length; i += 4) pixels.data[i] = 255
    const grid = buildGrid(cols, rows)

    const renderMosaic = (values) => {
      for (let i = 0; i < total; i += 1) {
        const src = i * 3
        const dst = i * 4
        pixels.data[dst] = Math.round(clamp(values[src], 0, 1) * 255)
        pixels.data[dst + 1] = Math.round(clamp(values[src + 1], 0, 1) * 255)
        pixels.data[dst + 2] = Math.round(clamp(values[src + 2], 0, 1) * 255)
      }
      offCtx.putImageData(pixels, 0, 0)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(off, 0, 0, STAGE_W, STAGE_H)
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(grid, 0, 0)
    }

    let cancelled = false
    let raf = 0
    let resolveTimer = 0

    const run = (image) => {
      const target = imageTarget(image, cols, rows)

      // First frame: keep the crisp image on screen, but cache its pixel
      // version offscreen so the next swap can pixelate it cleanly.
      if (!previous) {
        valuesRef.current = target
        dimsRef.current = { cols, rows }
        renderMosaic(target)
        canvas.style.opacity = '0'
        setShownIndex(index)
        return
      }

      const from = previous
      const starts = new Float32Array(total)
      const seed = index + 2
      const mode = index % 4
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c
          const x = c / cols
          const y = r / rows
          let sweep
          if (mode === 0) sweep = (x + y) / 2
          else if (mode === 1) sweep = 1 - (x + y) / 2
          else if (mode === 2) sweep = y
          else sweep = Math.hypot(x - 0.5, y - 0.5) / 0.707
          const order = hash(c, r, seed) * 0.55 + sweep * 0.45
          starts[i] = order * STAGGER
        }
      }
      const span = 1 - STAGGER

      renderMosaic(from)
      canvas.style.opacity = '0'
      const begin = performance.now()
      const pixelateEnd = begin + PIXELATE_MS
      const morphEnd = pixelateEnd + MORPH_MS
      let resolving = false

      const startResolve = () => {
        if (cancelled) return
        const resolveBegin = performance.now()
        const fade = (now) => {
          if (cancelled) return
          const p = clamp((now - resolveBegin) / RESOLVE_MS, 0, 1)
          const eased = 1 - Math.pow(1 - p, 2)
          canvas.style.opacity = String(1 - eased)
          if (p < 1) {
            raf = window.requestAnimationFrame(fade)
          } else {
            canvas.style.opacity = '0'
          }
        }
        raf = window.requestAnimationFrame(fade)
      }

      const frame = (now) => {
        if (cancelled) return

        if (now < pixelateEnd) {
          const p = clamp((now - begin) / PIXELATE_MS, 0, 1)
          canvas.style.opacity = String(p * p * (3 - 2 * p))
          raf = window.requestAnimationFrame(frame)
          return
        }

        canvas.style.opacity = '1'

        if (now < morphEnd) {
          const t = clamp((now - pixelateEnd) / MORPH_MS, 0, 1)
          for (let i = 0; i < total; i += 1) {
            const local = clamp((t - starts[i]) / span, 0, 1)
            const ease = local * local * (3 - 2 * local)
            const pulse =
              local > 0 && local < 1 ? Math.sin(Math.PI * local) * 0.055 : 0
            const src = i * 3
            const dst = i * 4
            for (let ch = 0; ch < 3; ch += 1) {
              const value = clamp(
                from[src + ch] +
                  (target[src + ch] - from[src + ch]) * ease +
                  pulse,
                0,
                1,
              )
              pixels.data[dst + ch] = Math.round(value * 255)
            }
          }
          offCtx.putImageData(pixels, 0, 0)
          ctx.imageSmoothingEnabled = false
          ctx.drawImage(off, 0, 0, STAGE_W, STAGE_H)
          ctx.imageSmoothingEnabled = true
          ctx.drawImage(grid, 0, 0)
          raf = window.requestAnimationFrame(frame)
          return
        }

        if (!resolving) {
          resolving = true
          renderMosaic(target)
          valuesRef.current = target
          dimsRef.current = { cols, rows }
          setShownIndex(index)

          let done = false
          const finish = () => {
            if (done || cancelled) return
            done = true
            window.clearTimeout(resolveTimer)
            startResolve()
          }

          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              if (cancelled) return
              const img = imgRef.current
              const decode =
                img && typeof img.decode === 'function'
                  ? img.decode().catch(() => undefined)
                  : Promise.resolve()
              resolveTimer = window.setTimeout(finish, 280)
              decode.then(finish)
            })
          })
        }
      }

      raf = window.requestAnimationFrame(frame)
    }

    const cached = imagesRef.current.get(activeSource.id)
    if (cached) {
      run(cached)
    } else {
      ctx.fillStyle = STAGE_BG
      ctx.fillRect(0, 0, STAGE_W, STAGE_H)
      const image = new window.Image()
      image.decoding = 'async'
      image.onload = () => {
        imagesRef.current.set(activeSource.id, image)
        if (!cancelled) run(image)
      }
      image.onerror = () => {
        if (!cancelled) setShownIndex(index)
      }
      image.src = activeSource.src
    }

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
      window.clearTimeout(resolveTimer)
      canvas.style.opacity = '0'
    }
  }, [index])

  return (
    <div className="w-full">
      <div className="mb-3 flex items-baseline justify-between gap-4 font-mono text-[11px] text-mute">
        <span>
          <span className="text-accent">$</span> pixel deck
        </span>
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
          className="undraw text-mute transition hover:text-ink motion-reduce:hidden"
        >
          {stopped ? 'play' : 'pause'}
        </button>
      </div>

      <div
        className="plate rounded border border-deep-rule bg-deep p-1.5 shadow-print-sm"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-deep-rule bg-[#060606]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={shownSource.src}
            alt={shownSource.alt}
            draggable={false}
            decoding="async"
            className="absolute inset-0 block h-full w-full object-cover"
          />
          <canvas
            ref={canvasRef}
            width={STAGE_W}
            height={STAGE_H}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-2 rounded-sm border border-deep-rule bg-deep/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-silver"
          >
            {targetSource.label}
          </div>
        </div>
      </div>
    </div>
  )
}
