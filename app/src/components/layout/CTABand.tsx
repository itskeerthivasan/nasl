import Link from 'next/link'

interface CTABandProps {
  heading: string
  subtext?: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
}

export function CTABand({
  heading,
  subtext,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTABandProps) {
  return (
    <section className="bg-orange">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center md:px-6 md:py-20 lg:px-8">
        <h2 className="font-poppins text-2xl font-bold text-white md:text-4xl">
          {heading}
        </h2>
        {subtext && (
          <p className="mx-auto mt-3 max-w-xl text-base text-white/85 md:text-lg">
            {subtext}
          </p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={primaryHref}
            className="rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-orange shadow-md transition-all hover:bg-orange/10 hover:text-white hover:shadow-lg"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="rounded-lg border-2 border-white/70 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
