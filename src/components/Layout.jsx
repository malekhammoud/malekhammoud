'use client'

import { usePathname } from 'next/navigation'

import { ClientFooter } from '@/components/ClientFooter'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

export function Layout({ children }) {
  const pathname = usePathname()
  const bare = pathname === '/meet'
  const isAiSearch = pathname === '/ai-search'

  return (
    <>
      {!bare && (
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-surface"
        >
          Skip to content
        </a>
      )}
      {!bare && <Header />}
      <main id="main" className="flex-auto">
        {children}
      </main>
      {!bare && (isAiSearch ? <ClientFooter /> : <Footer />)}
    </>
  )
}
