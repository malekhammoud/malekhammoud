import Link from 'next/link'

import { Container } from '@/components/Container'
import { LocalClock } from '@/components/LocalClock'
import { contactLinks, siteConfig } from '@/lib/site'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-rule">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="display-wide font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Malek Hammoud
            </p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-mute">
              Software that has to work, built in {siteConfig.location.split(' · ')[0]}.
              Looking for a Summer 2027 internship.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="undraw font-display text-sm font-medium text-ink transition hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 font-mono text-2xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </span>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
            <LocalClock />
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>Set in Archivo, Newsreader &amp; Martian Mono</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
