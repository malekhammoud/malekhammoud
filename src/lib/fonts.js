import { Archivo, Newsreader, Martian_Mono } from 'next/font/google'

// Wide industrial grotesque, highway-signage lineage. The width axis is what
// makes the headlines read as engineering signage rather than another startup
// sans; `display-wide` in site.css sets it.
export const displayFont = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-display',
})

// Serif body — reads as documentation, not marketing. Both cuts are loaded:
// the hero and log pull-quotes use the italic, and a synthesised oblique is
// not the same thing.
export const bodyFont = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-body',
  adjustFontFallback: false,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})

// Spec labels, years, figure numbers, data.
export const monoFont = Martian_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
})
