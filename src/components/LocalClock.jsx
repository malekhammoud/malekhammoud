'use client'

import { useEffect, useState } from 'react'

/**
 * The clock in the footer is the one thing on the site that moves without
 * being asked. It renders as a plain label on the server, then resolves to
 * Malek's local time after mount so hydration never disagrees.
 */
export function LocalClock() {
  const [time, setTime] = useState(null)

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Toronto',
    })

    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span suppressHydrationWarning>
      {time ? `It’s ${time} in Hamilton, ON` : 'Hamilton, ON'}
    </span>
  )
}
