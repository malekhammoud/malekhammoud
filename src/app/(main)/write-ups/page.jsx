import Link from 'next/link'

import { CatalogueThumb } from '@/components/CatalogueThumb'
import { Container } from '@/components/Container'
import { TtyText } from '@/components/TtyText'
import { getAllLogs } from '@/lib/logs'
import { startHereLogs } from '@/lib/site'

export const metadata = {
  title: 'Write-ups',
  description:
    'Write-ups by Malek Hammoud on robotics, drones, computer vision, Linux, and running AI locally.',
  alternates: { canonical: '/write-ups' },
}

export const dynamic = 'force-static'

export default function WriteUpsCatalog() {
  // Pinned "Start here" write-ups lead the list; everything else stays newest first.
  const all = getAllLogs()
  const pinned = startHereLogs
    .map((slug) => all.find((log) => log.slug.toLowerCase() === slug.toLowerCase()))
    .filter(Boolean)
  const logs = [...pinned, ...all.filter((log) => !pinned.includes(log))]

  return (
    <Container>
      <header className="max-w-[62ch] pb-12 pt-14 sm:pb-16 sm:pt-20">
        <p className="mb-4 text-xs text-mute">
          <span className="text-accent">$</span> ls write-ups/
        </p>
        <h1 className="mt-3">
          <TtyText
            text={'WRITE-UPS ON\nTHE HARD PARTS.'}
            className="w-full max-w-[19rem] text-ink sm:max-w-[23rem]"
          />
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mute">
          Deep dives, hardware post-mortems, and system write-ups, written so the
          next person (usually me) doesn’t make the same mistake twice.
        </p>
        <p className="mt-5 font-mono text-xs text-mute">
          {logs.length} write-ups
        </p>
      </header>

      <ul className="border-t border-rule pb-20">
        {logs.map((log) => (
          <li key={log.slug}>
            <Link
              href={`/write-ups/${log.slug}`}
              className={
                log.thumb || log.media
                  ? 'group grid gap-6 border-b border-rule py-10 sm:grid-cols-[5.5rem_20rem_minmax(0,1fr)] sm:items-start sm:gap-8 sm:py-12'
                  : 'group grid gap-6 border-b border-rule py-10 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-start sm:gap-8 sm:py-12'
              }
            >
              <time
                dateTime={log.date}
                className="whitespace-nowrap font-mono text-xs font-medium text-accent sm:pt-2"
              >
                {log.date}
              </time>

              {(log.thumb || log.media) && (
                <div className="shrink-0">
                  <CatalogueThumb
                    thumb={log.thumb}
                    media={log.media}
                    title={log.title}
                    fallback="/images/projects/robot.webp"
                  />
                </div>
              )}

              <div className="min-w-0">
                {pinned.includes(log) && (
                  <p className="mb-2 inline-block rounded-sm border border-field/40 bg-field/[0.07] px-2 py-0.5 font-mono text-2xs text-field">
                    Start here
                  </p>
                )}
                <h2 className="font-display text-2xl font-semibold leading-tight transition group-hover:text-accent">
                  {log.title}
                </h2>
                <p className="mt-2.5 max-w-[64ch] text-[15px] leading-relaxed text-mute">
                  {log.description}
                </p>
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-mute">
                  <span>{log.category}</span>
                  <span aria-hidden="true" className="text-rule">/</span>
                  <span>{log.readTime}</span>
                  <span className="font-display text-sm font-semibold text-accent">
                    {'Read write-up ->'}
                  </span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}
