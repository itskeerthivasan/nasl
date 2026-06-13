import Link from 'next/link'
import Image from 'next/image'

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
    <section className="relative overflow-hidden bg-orange">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-background.jpg"
          alt="New Zealand scenic landscape background"
          fill
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange/95 via-orange/90 to-orange/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 text-center md:px-6 md:py-20 lg:px-8">
        <h2 className="font-poppins text-2xl font-bold text-white md:text-4xl">
          {heading}
        </h2>
        {subtext && (
          <p className="mx-auto mt-3 max-w-xl text-base text-white/90 md:text-lg font-medium">
            {subtext}
          </p>
        )}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={primaryHref}
            className="rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-orange shadow-md transition-all hover:bg-white/90 hover:shadow-lg hover:scale-[1.02]"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="rounded-lg border-2 border-white/80 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:scale-[1.02]"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
