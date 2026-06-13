import Link from 'next/link'
import Image from 'next/image'

interface Breadcrumb {
  label: string
  href?: string
}

interface Stat {
  value: string
  label: string
}

interface PageHeroProps {
  badge: string
  title: string
  titleHighlight?: string
  subtitle: string
  stats?: Stat[]
  breadcrumbs?: Breadcrumb[]
  bgImage?: string
}

export function PageHero({
  badge,
  title,
  titleHighlight,
  subtitle,
  stats = [],
  breadcrumbs = [],
  bgImage,
}: PageHeroProps) {
  const crumbs: Breadcrumb[] = [{ label: 'Home', href: '/' }, ...breadcrumbs]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1d40] via-navy to-[#1e4a8c]">
      
      {/* Background Image with Overlay */}
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1d40]/10 via-[#0a1d40]/60 to-[#0a1d40]" />
        </div>
      )}

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/10 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-20 left-1/4 h-64 w-64 rounded-full bg-navy-light/20 blur-[80px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-0 pt-14 md:px-6 md:pt-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-2 lg:items-center">

          {/* Left — text */}
          <div>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
              {crumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && (
                    <svg className="h-3 w-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                  {crumb.href && i < crumbs.length - 1 ? (
                    <Link href={crumb.href} className="transition-colors hover:text-white/80">{crumb.label}</Link>
                  ) : (
                    <span className={i === crumbs.length - 1 ? 'text-white/70 font-medium' : ''}>{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>

            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/12 px-4 py-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange" aria-hidden="true" />
              <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
                {badge}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-4 font-poppins text-4xl font-extrabold leading-[1.1] text-white md:text-5xl">
              {title}
              {titleHighlight && (
                <>
                  {' '}
                  <span className="bg-gradient-to-r from-orange to-orange-light bg-clip-text text-transparent">
                    {titleHighlight}
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
              {subtitle}
            </p>
          </div>

          {/* Right — stats grid (if provided) */}
          {stats.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 [&>*]:h-full">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm"
                >
                  <div className="font-poppins text-xl font-extrabold leading-tight text-orange">
                    {value}
                  </div>
                  <div className="mt-2 text-xs font-medium leading-snug text-white/65">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Wave transition */}
      <div className="relative -mt-1" aria-hidden="true">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 56L48 49C96 42 192 28 288 23.3C384 18.7 480 23.3 576 28C672 32.7 768 37.3 864 35C960 32.7 1056 23.3 1152 18.7C1248 14 1344 14 1392 14L1440 14V56H1392C1344 56 1248 56 1152 56C1056 56 960 56 864 56C768 56 672 56 576 56C480 56 384 56 288 56C192 56 96 56 48 56H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
