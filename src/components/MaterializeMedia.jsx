'use client'

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

const DPR_CAP = 2
const STAGES = [
  { until: 0.24, mode: 'glyph', cols: 26, label: 'ascii' },
  { until: 0.46, mode: 'glyph', cols: 40, label: 'ascii' },
  { until: 0.68, mode: 'block', cols: 36, label: 'mosaic' },
  { until: 0.84, mode: 'block', cols: 60, label: 'mosaic' },
  { until: 0.94, mode: 'block', cols: 92, label: 'refine' },
  { until: 1.0, mode: 'block', cols: 132, label: 'resolve' },
]

const GLYPHS = ' .,:;+*x#%@'

function hash2(col, row, seed) {
  const value = Math.sin(col * 127.1 + row * 311.7 + seed * 74.7) * 43758.5453
  return value - Math.floor(value)
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(value) {
  const t = clamp(value, 0, 1)
  return t * t * (3 - 2 * t)
}

function stageAt(progress) {
  for (let index = 0; index < STAGES.length; index += 1) {
    if (progress < STAGES[index].until) return STAGES[index]
  }
  return STAGES[STAGES.length - 1]
}

/**
 * Calm, monochrome materialisation shared by every image and video.
 * The frame is revealed area-by-area (top to bottom, with deterministic
 * scatter) while its resolution sharpens: soft ASCII -> coarse mosaic ->
 * fine mosaic -> real media. No flicker, no flashes, reduced-motion skips it.
 */
export function MaterializeMedia({
  kind = 'video',
  src,
  alt = '',
  sources = [],
  poster,
  className,
  wrapperClassName,
  duration,
  ...props
}) {
  const mediaRef = useRef(null)
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState('pending') // pending | revealing | done
  const isVideo = kind === 'video'

  useEffect(() => {
    const media = mediaRef.current
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!media || !canvas || !wrap) return undefined

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduce || typeof window.IntersectionObserver !== 'function') {
      if (isVideo) media.play().catch(() => {})
      return undefined
    }

    const durationMs = duration ?? (isVideo ? 3000 : 2400)
    let stopped = false
    let raf = 0
    let startedAt = 0
    let finished = false
    let observer = null
    let loadHandler = null
    let errorHandler = null

    const ctx = canvas.getContext('2d')
    const sampleCanvas = document.createElement('canvas')
    const sampleCtx = sampleCanvas.getContext('2d', {
      willReadFrequently: true,
    })
    if (!ctx || !sampleCtx) return undefined

    const posterImage = isVideo && poster ? new window.Image() : null
    if (posterImage) {
      posterImage.decoding = 'async'
      posterImage.src = poster
    }

    const draw = (now) => {
      if (stopped) return
      const elapsed = now - startedAt
      const progress = clamp(elapsed / durationMs, 0, 1)
      const stage = stageAt(progress)
      const activation = clamp((progress - 0.02) / 0.9, 0, 1)

      const rect = wrap.getBoundingClientRect()
      const cssW = Math.max(0, rect.width)
      const cssH = Math.max(0, rect.height)
      if (cssW < 4 || cssH < 4) {
        raf = window.requestAnimationFrame(draw)
        return
      }

      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP)
      const targetW = Math.round(cssW * dpr)
      const targetH = Math.round(cssH * dpr)
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalAlpha = 1
      ctx.fillStyle = '#080808'
      ctx.fillRect(0, 0, cssW, cssH)

      const aspect = cssH / cssW
      const cols = stage.cols
      const rows =
        stage.mode === 'glyph'
          ? Math.max(4, Math.round(cols * aspect * 0.62))
          : Math.max(4, Math.round(cols * aspect))

      const objectFit = window.getComputedStyle(media).objectFit
      let bitmap = null
      try {
        sampleCanvas.width = cols
        sampleCanvas.height = rows
        let source = null
        if (isVideo) {
          if (
            media.readyState >= 2 &&
            media.videoWidth > 0 &&
            media.videoHeight > 0
          ) {
            source = media
          } else if (posterImage?.complete && posterImage.naturalWidth > 0) {
            source = posterImage
          }
        } else if (media.complete && media.naturalWidth > 0) {
          source = media
        }
        if (source) {
          const sourceW = source.videoWidth || source.naturalWidth || cols
          const sourceH = source.videoHeight || source.naturalHeight || rows
          const sourceAspect = sourceW / sourceH
          const targetAspect = cols / rows
          sampleCtx.imageSmoothingEnabled = true
          if (objectFit === 'cover' && Math.abs(sourceAspect - targetAspect) > 0.01) {
            if (sourceAspect > targetAspect) {
              const cropW = sourceH * targetAspect
              const sx = (sourceW - cropW) / 2
              sampleCtx.drawImage(source, sx, 0, cropW, sourceH, 0, 0, cols, rows)
            } else {
              const cropH = sourceW / targetAspect
              const sy = (sourceH - cropH) / 2
              sampleCtx.drawImage(source, 0, sy, sourceW, cropH, 0, 0, cols, rows)
            }
          } else {
            sampleCtx.drawImage(source, 0, 0, cols, rows)
          }
          bitmap = sampleCtx.getImageData(0, 0, cols, rows).data
        }
      } catch {
        finished = true
        setPhase('done')
        if (isVideo) media.play().catch(() => {})
        return
      }

      if (bitmap) {
        const cellW = cssW / cols
        const cellH = cssH / rows
        const fontSize =
          stage.mode === 'glyph'
            ? Math.max(8, Math.min(cellH * 0.98, cellW / 0.62))
            : 10
        const glyphFont = `${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`

        if (stage.mode === 'glyph') {
          ctx.font = glyphFont
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
        }

        const gap = stage.mode === 'block' && stage.cols <= 40 ? 0.6 : 0
        const warmth =
          stage.mode === 'glyph'
            ? 0.68 + 0.24 * progress
            : 0.78 + 0.2 * progress

        for (let row = 0; row < rows; row += 1) {
          const v = (row + 0.5) / rows
          for (let col = 0; col < cols; col += 1) {
            const u = (col + 0.5) / cols
            const rx = Math.floor(u * 24)
            const ry = Math.floor(v * 24)
            const threshold =
              0.44 * hash2(rx, ry, 7) + 0.28 * v + 0.18 * u
            const reveal = smoothstep(
              clamp((activation - threshold) / 0.16, 0, 1),
            )
            if (reveal <= 0.004) continue

            const offset = (row * cols + col) * 4
            const r = bitmap[offset] / 255
            const g = bitmap[offset + 1] / 255
            const b = bitmap[offset + 2] / 255
            const luminance = 0.299 * r + 0.587 * g + 0.114 * b

            if (stage.mode === 'glyph') {
              const density = clamp(
                Math.pow(luminance, 0.82) * (GLYPHS.length - 1),
                0,
                GLYPHS.length - 1,
              )
              const glyph = GLYPHS[Math.round(density)]
              if (glyph === ' ') continue
              const shade = Math.round(
                28 + Math.pow(luminance, 0.92) * 178,
              )
              ctx.globalAlpha = reveal * warmth
              ctx.font = glyphFont
              ctx.fillStyle = `rgb(${shade},${shade},${shade})`
              ctx.fillText(
                glyph,
                (col + 0.5) * cellW,
                (row + 0.5) * cellH + fontSize * 0.04,
              )
            } else {
              const shade = Math.round(
                7 + Math.pow(luminance, 0.94) * 212,
              )
              ctx.globalAlpha = reveal * warmth
              ctx.fillStyle = `rgb(${shade},${shade},${shade})`
              ctx.fillRect(
                col * cellW + gap / 2,
                row * cellH + gap / 2,
                cellW - gap,
                cellH - gap,
              )
            }
          }
        }
      }

      // One slow, soft band of light crossing the frame — no hard scanline.
      const scanY = progress * (cssH + 90) - 45
      const scanGradient = ctx.createLinearGradient(0, scanY - 45, 0, scanY + 45)
      scanGradient.addColorStop(0, 'rgba(237,237,237,0)')
      scanGradient.addColorStop(0.5, 'rgba(237,237,237,0.045)')
      scanGradient.addColorStop(1, 'rgba(237,237,237,0)')
      ctx.globalAlpha = 1
      ctx.fillStyle = scanGradient
      ctx.fillRect(0, scanY - 45, cssW, 90)

      if (cssW >= 240 && cssH >= 120) {
        const pct = String(Math.round(progress * 100)).padStart(3, '0')
        const label =
          cssW < 380
            ? `pixels ${pct}%`
            : `pixels ${pct}% / ${stage.label} ${cols}x${rows}`
        ctx.font =
          '10px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace'
        ctx.textAlign = 'left'
        ctx.textBaseline = 'middle'
        const labelW = ctx.measureText(label).width
        ctx.fillStyle = 'rgba(8,8,8,0.62)'
        ctx.fillRect(8, 8, labelW + 14, 20)
        ctx.strokeStyle = 'rgba(237,237,237,0.12)'
        ctx.lineWidth = 1
        ctx.strokeRect(8.5, 8.5, labelW + 13, 19)
        ctx.fillStyle = 'rgba(237,237,237,0.62)'
        ctx.fillText(label, 15, 18.5)
      }

      if (progress >= 1 && !finished) {
        finished = true
        setPhase('done')
        return
      }
      raf = window.requestAnimationFrame(draw)
    }

    const begin = () => {
      if (stopped || startedAt) return
      if (isVideo) media.play().catch(() => {})
      setPhase('revealing')
      startedAt = performance.now()
      raf = window.requestAnimationFrame(draw)
    }

    const arm = () => {
      if (stopped) return
      if (!isVideo) {
        if (media.complete) {
          if (media.naturalWidth > 0) begin()
          return
        }
        loadHandler = () => {
          loadHandler = null
          if (!stopped && media.naturalWidth > 0) begin()
        }
        errorHandler = () => {
          errorHandler = null
        }
        media.addEventListener('load', loadHandler, { once: true })
        media.addEventListener('error', errorHandler, { once: true })
        return
      }
      begin()
    }

    observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect()
          observer = null
          arm()
        }
      },
      { threshold: 0.1, rootMargin: '120px 0px 120px 0px' },
    )
    observer.observe(wrap)

    return () => {
      stopped = true
      observer?.disconnect()
      window.cancelAnimationFrame(raf)
      if (loadHandler) media.removeEventListener('load', loadHandler)
      if (errorHandler) media.removeEventListener('error', errorHandler)
    }
  }, [duration, isVideo, poster])

  return (
    <div
      ref={wrapRef}
      className={clsx(
        'relative',
        isVideo ? 'w-full' : 'inline-block max-w-full',
        wrapperClassName,
      )}
    >
      {isVideo ? (
        <video
          ref={mediaRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster || undefined}
          className={className}
          {...props}
        >
          {sources.map((source) => (
            <source
              key={source.src}
              src={source.src}
              type={
                source.type ||
                (source.src.endsWith('.webm') ? 'video/webm' : 'video/mp4')
              }
            />
          ))}
        </video>
      ) : (
        <img ref={mediaRef} src={src} alt={alt} className={className} {...props} />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={clsx(
          'pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ease-out',
          phase === 'revealing' ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  )
}
