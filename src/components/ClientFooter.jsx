import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { CopyEmail } from '@/components/CopyEmail'
import { Wordmark } from '@/components/Wordmark'
import { siteConfig } from '@/lib/site'

/*
  Footer for the client-facing /ai-search page. No student bio or internship
  line here: a buyer needs to see a practice, not a portfolio.
*/
export function ClientFooter() {
  return (
    <footer className="mt-auto border-t border-rule">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <Wordmark
              animated={false}
              className="display-wide font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            />
            <p className="mt-3 max-w-sm text-base leading-relaxed text-mute">
              AI search optimization that turns answers into customers.
              Independent practice by Malek Hammoud.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:justify-end">
            <CopyEmail className="undraw font-display text-sm font-medium text-ink transition hover:text-accent" />
            <Link
              href="/"
              className="undraw font-display text-sm font-medium text-ink transition hover:text-accent"
            >
              Portfolio
            </Link>
            <Button href="/meet" track="ai-search-footer">
              Book a 15-minute call
            </Button>
          </div>
        </div>

        <div className="mt-10 border-t border-rule pt-5 font-mono text-2xs text-mute">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.name} ·{' '}
            {siteConfig.location}
          </span>
        </div>
      </Container>
    </footer>
  )
}
