import clsx from 'clsx'

import { TtyMark } from '@/components/TtyMark'

/**
 * "Malek Hammoud" wordmark with the TTY pixel M as the initial letter.
 * Visual "alek Hammoud" is aria-hidden; the full name stays in the DOM for
 * screen readers and search.
 */
export function Wordmark({
  className,
  markKey,
  animated = true,
  playOnView = false,
}) {
  return (
    <span className={clsx('wordmark inline-flex items-baseline', className)}>
      <span
        aria-hidden="true"
        className="inline-flex items-baseline gap-[0.075em]"
      >
        <TtyMark
          key={markKey}
          tight
          animated={animated}
          playOnView={playOnView}
          className="h-[0.69em] w-auto translate-y-[0.015em] text-current"
        />
        <span>alek Hammoud</span>
      </span>
      <span className="sr-only">Malek Hammoud</span>
    </span>
  )
}
