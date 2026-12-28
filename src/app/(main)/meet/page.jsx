import { Container } from '@/components/Container'
import { Wordmark } from '@/components/Wordmark'
import { pageMetadata } from '@/lib/og'
import { siteConfig } from '@/lib/site'

export const metadata = {
  ...pageMetadata({
    title: 'Book a 15-minute call',
    description:
      'Book a 15-minute call with Malek Hammoud about your business and where AI search fits.',
    path: '/meet',
  }),
  robots: { index: false, follow: false },
}

export default function Meet() {
  return (
    <div className="min-h-[100svh] bg-surface">
      <Container className="py-7 sm:py-10">
        <header className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <Wordmark className="font-display text-[0.95rem] font-semibold tracking-tight text-ink" />
          <span className="text-xs text-mute">/ Product Systems Engineer</span>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
          <aside>
            <h1 className="display-wide font-display text-3xl font-bold leading-tight sm:text-4xl">
              Book a 15-minute call.
            </h1>
            <p className="mt-4 max-w-[32ch] text-base leading-relaxed text-mute">
              A short conversation about what you’re building, where AI search
              fits, and whether I can help. No deck, no pitch.
            </p>

            <dl className="mt-8 space-y-4 border-t border-rule pt-5 text-sm">
              {[
                ['Length', '15 minutes'],
                ['Where', 'Google Meet (link sent after booking)'],
                ['Time zone', 'Eastern Time (Hamilton, ON)'],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3">
                  <dt className="font-display font-semibold text-field">
                    {label}
                  </dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 max-w-[30ch] border-t border-rule pt-5 text-sm leading-relaxed text-mute">
              Prefer email?{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="undraw text-ink"
              >
                {siteConfig.email}
              </a>
            </p>
          </aside>

          <section aria-label="Booking calendar">
            <div className="overflow-hidden rounded border border-rule bg-white">
              <iframe
                src={siteConfig.bookingUrl}
                title="Book a 15-minute call with Malek Hammoud"
                className="block h-[720px] w-full border-0 bg-white sm:h-[780px]"
                style={{ colorScheme: 'light' }}
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-sm text-mute">
              Calendar not loading?{' '}
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="undraw text-ink"
              >
                Open it in a new tab
              </a>
              .
            </p>
          </section>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule pt-5 text-sm text-mute">
          <span>Malek Hammoud / Product Systems Engineer</span>
          <span>Hamilton, ON</span>
        </footer>
      </Container>
    </div>
  )
}
