import { Fragment } from 'react'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { CopyEmail } from '@/components/CopyEmail'
import { Wordmark } from '@/components/Wordmark'
import { contactLinks, siteConfig } from '@/lib/site'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-rule">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <Wordmark
              playOnView
              className="display-wide font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            />
            <p className="mt-3 max-w-sm text-base leading-relaxed text-mute">
              First-year CS at McMaster in {siteConfig.location}. Open to select
              client projects and a Summer 2027 internship.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
            {contactLinks.map((link) => (
              <Fragment key={link.label}>
                <li>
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
                {link.label === 'Contact' && (
                  <li>
                    <CopyEmail className="undraw font-display text-sm font-medium text-ink transition hover:text-accent" />
                  </li>
                )}
              </Fragment>
            ))}
          </ul>
        </div>

        <div className="mt-12 border-t border-rule pt-6 font-mono text-2xs text-mute">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </span>
        </div>
      </Container>
    </footer>
  )
}
