'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Study in NZ', href: '/study-in-new-zealand' },
  { label: 'Why NZ', href: '/why-new-zealand' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact Us', href: '/contact-us' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border bg-white transition-all duration-200 ${
        scrolled ? 'bg-white/95 shadow-sm backdrop-blur-sm' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-[72px]">

          {/* Logo wordmark */}
          <Link href="/" className="flex-shrink-0">
            <span className="block font-poppins text-xl font-bold leading-tight text-navy">
              NATARAJAN
            </span>
            <span className="block font-poppins text-xs font-medium leading-tight text-orange">
              Abroad Studies Ltd
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? 'border-b-2 border-orange pb-0.5 text-orange'
                      : 'text-dark-grey hover:text-orange'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact-us"
            className="hidden rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-dark md:inline-flex"
          >
            Get Free Advice
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-md p-2 text-dark-grey hover:bg-surface-light md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down panel */}
      {menuOpen && (
        <div className="border-t border-border bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-orange/10 text-orange'
                      : 'text-dark-grey hover:bg-surface-light hover:text-orange'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
            <Link
              href="/contact-us"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-orange px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-orange-dark"
            >
              Get Free Advice
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
