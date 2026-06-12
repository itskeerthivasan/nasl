import Link from 'next/link'

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeroProps {
  title: string
  breadcrumbs?: Breadcrumb[]
}

export function PageHero({ title, breadcrumbs = [] }: PageHeroProps) {
  const crumbs: Breadcrumb[] = [{ label: 'Home', href: '/' }, ...breadcrumbs]

  return (
    <section className="flex min-h-[280px] items-center bg-navy md:min-h-[400px]">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:px-6 lg:px-8">

        {/* Breadcrumb */}
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center justify-center gap-2 text-sm text-white/60">
            {crumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && (
                  <svg className="h-3 w-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
                {crumb.href && i < crumbs.length - 1 ? (
                  <Link href={crumb.href} className="transition-colors hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={i === crumbs.length - 1 ? 'text-white/80' : ''}>{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Page title */}
        <h1 className="font-poppins text-3xl font-bold text-white md:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  )
}
