const typographyPlugin = require('@tailwindcss/typography')

const typographyStyles = require('./typography')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  // Single committed light theme — warm engineering paper with the rover
  // orange and science-fair green. Dark tokens are reserved for framed demo
  // stages (video, pixel deck, code).
  plugins: [typographyPlugin],
  theme: {
    fontSize: {
      '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.04em' }],
      xs: ['0.75rem', { lineHeight: '1.125rem', letterSpacing: '0.02em' }],
      sm: ['0.875rem', { lineHeight: '1.5rem' }],
      base: ['1rem', { lineHeight: '1.65' }],
      lg: ['1.125rem', { lineHeight: '1.65' }],
      xl: ['1.375rem', { lineHeight: '1.45' }],
      '2xl': ['1.75rem', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
      '3xl': ['2.25rem', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
      '4xl': ['3rem', { lineHeight: '1.03', letterSpacing: '-0.03em' }],
      '5xl': ['4rem', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
      '6xl': ['5rem', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
      '7xl': ['6.5rem', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      // Warm drafting paper with a green-grey cast — not cream, not steel.
      surface: '#F4F2EA',
      panel: '#E7E4D8',
      ink: '#1A1A16',
      mute: '#565A51',
      rule: '#D5D2C5',
      edge: '#8C887A',
      // The rover's chassis orange, darkened for anything that reads as text.
      accent: '#A93410',
      // Silver lives inside dark stages only.
      silver: '#D4D4D4',
      safety: '#D64B1F',
      // The science-fair poster green, used for whole surfaces and status.
      field: '#2B5436',
      'field-lift': '#C4D8BB',
      // Dark surfaces, used only for code blocks and demo stages.
      deep: '#14171A',
      'deep-rule': '#2B2F34',
      fog: '#9AA2A8',
      'accent-lift': '#F0A184',
    },
    borderRadius: {
      none: '0',
      DEFAULT: '3px',
      sm: '2px',
      md: '4px',
      full: '9999px',
    },
    extend: {
      fontFamily: {
        // Wide industrial grotesque. Headlines, the wordmark, navigation.
        display: ['var(--font-display)', 'ui-sans-serif', 'sans-serif'],
        // Serif for prose and the signature line.
        body: ['var(--font-body)', 'ui-serif', 'Georgia', 'serif'],
        // Years, specs, data, code.
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        measure: '68ch',
        copy: '46rem',
        shell: '1180px',
      },
      boxShadow: {
        // A printed edge, the way a photo sits mounted on a board.
        print: '7px 7px 0 0 rgba(43, 84, 54, 0.12)',
        'print-sm': '4px 4px 0 0 rgba(43, 84, 54, 0.12)',
      },
      transitionDuration: {
        DEFAULT: '140ms',
      },
    },
    typography: typographyStyles,
  },
}
