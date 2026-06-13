import Link from 'next/link'
import Image from 'next/image'

const TRUST_ITEMS = [
  'NZ-Registered Consultancy (Co. No. 9407052)',
  'NZ-Based Founder — Real, First-Hand Experience',
  'No Hidden Fees · Zero Commission Pressure',
]

const AVATAR = {
  webm: '/avatars/boy.webm',
  alt: 'South Indian male student, white vesti and shirt, thumbs-up',
}

export function HeroSection() {

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1d40] via-navy to-[#1e4a8c]">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-home.png"
          alt="Indian Students studying in New Zealand campus"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1d40]/20 via-[#0a1d40]/75 to-[#0a1d40]" />
      </div>

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange/10 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-navy-light/25 blur-[90px]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-64 w-64 rounded-full bg-orange/5 blur-[80px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-0 pt-20 md:px-6 md:pt-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 pb-20 lg:grid-cols-2 lg:gap-16">

          {/* ── Left: Text ── */}
          <div className="text-center lg:text-left">

            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/12 px-4 py-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange" aria-hidden="true" />
              <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
                New Zealand Study Abroad Experts
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-5 font-poppins text-5xl font-extrabold leading-[1.1] text-white md:text-6xl xl:text-[64px]">
              Study in{' '}
              <span className="bg-gradient-to-r from-orange via-orange-light to-orange bg-clip-text text-transparent">
                New Zealand.
              </span>
              <br />
              The Smart Way.
            </h1>

            {/* Tagline */}
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/70 md:text-lg lg:mx-0">
              Expert guidance from an NZ-based founder. Honest advice, full support — from application to landing in Auckland.
            </p>

            {/* Trust checklist */}
            <ul className="mt-6 flex flex-col items-center gap-2.5 lg:items-start">
              {TRUST_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-orange/20">
                    <svg className="h-3 w-3 text-orange" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm text-white/80">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA row */}
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
              {/* Primary — orange gradient */}
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange to-orange-light px-8 py-3.5 text-sm font-semibold text-white shadow-cta-lg transition-all hover:shadow-cta-xl hover:scale-[1.02]"
              >
                Get Free Advice
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Secondary — WhatsApp */}
              <Link
                href="https://wa.me/64000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/8 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/15"
              >
                <svg className="h-5 w-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat on WhatsApp
              </Link>
            </div>

            {/* Ratings row */}
            <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
              {/* Google */}
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <div>
                  <div className="flex gap-0.5 text-yellow-400 text-xs">★★★★★</div>
                  <div className="text-[11px] font-semibold text-white">4.8 Google</div>
                </div>
              </div>
              <div className="h-6 w-px bg-white/20" aria-hidden="true" />
              {/* JD */}
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange text-[10px] font-bold text-white">JD</div>
                <div>
                  <div className="flex gap-0.5 text-yellow-400 text-xs">★★★★☆</div>
                  <div className="text-[11px] font-semibold text-white">4.7 JustDial</div>
                </div>
              </div>
              <div className="h-6 w-px bg-white/20" aria-hidden="true" />
              <div className="text-[11px] text-white/60">500+ happy students</div>
            </div>
          </div>

          {/* ── Right: Avatar + floating cards ── */}
          {/* px-20 gives cards room to sit without overflowing the section's overflow-hidden */}
          <div className="relative flex items-center justify-center px-20 pb-8">

            {/* Floating card — top left */}
            <div className="animate-float-slow absolute left-0 top-12 z-20 hidden sm:block">
              <div className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-navy-light text-white">
                  <svg className="h-5 w-5 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-poppins text-lg font-extrabold leading-none text-near-black">500+</div>
                  <div className="text-[10px] font-medium text-mid-grey">Students Guided</div>
                </div>
              </div>
            </div>

            {/* Floating card — top right */}
            <div className="animate-float-med absolute right-0 top-28 z-20 hidden sm:block">
              <div className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange to-orange-light text-white">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-poppins text-lg font-extrabold leading-none text-near-black">3 Years</div>
                  <div className="text-[10px] font-medium text-mid-grey">Work Visa After Study</div>
                </div>
              </div>
            </div>

            {/* Floating card — bottom left */}
            <div className="animate-float-slow absolute bottom-0 left-0 z-20 hidden sm:block">
              <div className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal to-green text-white text-lg">
                  💵
                </div>
                <div>
                  <div className="font-poppins text-base font-extrabold leading-none text-near-black">NZD 850</div>
                  <div className="text-[10px] font-medium text-mid-grey">Visa Fee — No Hidden Costs</div>
                </div>
              </div>
            </div>

            {/* Avatar */}
            <div className="relative w-full max-w-[360px] md:max-w-[480px]">
              {/* Soft glow beneath the avatar */}
              <div className="pointer-events-none absolute bottom-8 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-orange/20 blur-3xl" aria-hidden="true" />

              {/* Video */}
              <div className="relative h-[420px] md:h-[520px]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={AVATAR.alt}
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
                  suppressHydrationWarning
                >
                  <source src={AVATAR.webm} type="video/webm" />
                </video>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Wave bottom transition */}
      <div className="relative -mt-1" aria-hidden="true">
        <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full text-white" preserveAspectRatio="none">
          <path d="M0 64L48 56C96 48 192 32 288 26.7C384 21.3 480 26.7 576 32C672 37.3 768 42.7 864 40C960 37.3 1056 26.7 1152 21.3C1248 16 1344 16 1392 16L1440 16V64H1392C1344 64 1248 64 1152 64C1056 64 960 64 864 64C768 64 672 64 576 64C480 64 384 64 288 64C192 64 96 64 48 64H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
