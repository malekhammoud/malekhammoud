'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { Wordmark } from '@/components/Wordmark'

const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/logs', label: 'Logs' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Résumé' },
  { href: '/contact', label: 'Contact' },
]

function Brand({ pathname }) {
  return (
    <Link
      href="/"
      aria-label="Malek Hammoud — Home"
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
