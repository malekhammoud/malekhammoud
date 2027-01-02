'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { Wordmark } from '@/components/Wordmark'

const clientNav = [
  { href: '#shift', label: 'Why now' },
  { href: '#proof', label: 'Proof' },
  { href: '#pilot', label: 'Pilot' },
  { href: '#faq', label: 'FAQ' },
]

const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/write-ups', label: 'Write-ups' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Résumé' },
  { href: '/contact', label: 'Contact' },
]

function Brand({ pathname }) {
  return (
    <Link
      href="/"
      aria-label="Malek Hammoud, home"
      className="flex items-center"
    >
      <Wordmark
        key={pathname}
        className="font-display text-xl font-semibold tracking-tight text-ink"
      />
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href) =>
    pathname === href || (href !== '/' && pathname?.startsWith(`${href}/`))

  // The client page gets a buyer-facing rail: no recruiter links, one action.
  if (pathname === '/ai-search') {
    return (
      <header className="sticky top-0 z-40 border-b border-rule/80 bg-surface/90 backdrop-blur-sm">
        <Container>
          <div className="flex h-[72px] items-center justify-between gap-4">
            <Link
              href="/ai-search"
              aria-label="Malek Hammoud, AI search"
              className="flex min-w-0 items-baseline gap-3"
            >
              <Wordmark
                key={pathname}
                className="font-display text-xl font-semibold tracking-tight text-ink"
              />
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-mute sm:inline">
                AI search
              </span>
            </Link>
            <div className="flex items-center gap-6">
              <nav aria-label="On this page" className="hidden items-center gap-6 md:flex">
                {clientNav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="undraw font-display text-[0.95rem] font-medium text-mute transition hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <Button href="/meet" track="ai-search-header">
                Book a call
              </Button>
            </div>
          </div>
        </Container>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-40 border-b border-rule/80 bg-surface/90 backdrop-blur-sm">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Brand pathname={pathname} />

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={clsx(
                  'undraw font-display text-[0.95rem] font-medium transition',
                  isActive(item.href)
                    ? 'text-ink undraw-active'
                    : 'text-mute hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 flex items-center gap-2 p-2 font-mono text-xs md:hidden"
          >
            {open ? 'Close' : 'Menu'}
            <span aria-hidden="true" className="flex flex-col gap-[4px]">
              <span
                className={clsx(
                  'block h-[1.5px] w-5 bg-ink transition',
                  open && 'translate-y-[5.5px] rotate-45',
                )}
              />
              <span
                className={clsx(
                  'block h-[1.5px] w-5 bg-ink transition',
                  open && 'opacity-0',
                )}
              />
              <span
                className={clsx(
                  'block h-[1.5px] w-5 bg-ink transition',
                  open && '-translate-y-[5.5px] -rotate-45',
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-rule md:hidden">
          <Container>
            <nav aria-label="Primary" className="flex flex-col py-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={clsx(
                    'undraw py-3 font-display text-xl font-medium transition',
                    isActive(item.href)
                      ? 'text-ink undraw-active'
                      : 'text-mute hover:text-ink',
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </Container>
        </div>
      )}
    </header>
  )
}
