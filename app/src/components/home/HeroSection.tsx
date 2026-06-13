import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-gradient-to-br from-navy via-navy to-[#0d2550]">
      {/* Subtle dot-pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left — text */}
          <div className="text-center lg:text-left">
            {/* Section label */}
            <span className="inline-block font-inter text-xs font-bold uppercase tracking-widest text-orange">
              New Zealand Study Abroad
            </span>

            {/* Headline */}
            <h1 className="mt-3 font-poppins text-4xl font-extrabold leading-[1.15] text-white md:text-5xl xl:text-[56px]">
              Stay Confident —{' '}
              <span className="text-orange">Success is Guaranteed.</span>
            </h1>

            {/* Tagline */}
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 md:text-lg lg:max-w-none">
              Expert New Zealand study visa guidance from an NZ-based founder. Honest advice, no sugar-coating,
              real outcomes.
            </p>

            {/* Trust pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {[
                '✓ NZ-Registered Consultancy',
                '✓ NZ-Based Founder',
                '✓ No Hidden Fees',
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
              <Link
                href="https://wa.me/64000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,211,102,0.5)] transition-all hover:bg-green hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)]"
              >
                {/* WhatsApp icon */}
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat on WhatsApp
              </Link>
              <Link
                href="/study-in-nz"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/60 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                Explore Courses
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right — avatar placeholder */}
          <div className="flex items-center justify-center">
            <div className="relative flex flex-col items-center">

              {/* Avatar container — WebM goes here once generated */}
              <div className="relative flex h-80 w-64 items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/5 md:h-96 md:w-72">
                <div className="text-center">
                  <div className="text-5xl">🧑‍🎓</div>
                  <p className="mt-3 text-xs text-white/40">Avatar WebM<br />coming soon</p>
                </div>

                {/* Google rating badge */}
                <div className="animate-float-slow absolute -left-6 bottom-20 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-lg">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <div>
                    <div className="text-xs font-semibold text-yellow-500">★★★★★</div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-poppins text-base font-bold leading-none text-near-black">4.8</span>
                      <span className="text-[10px] text-mid-grey">rating</span>
                    </div>
                  </div>
                </div>

                {/* JD rating badge */}
                <div className="animate-float-med absolute -right-6 bottom-8 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-lg">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange text-[9px] font-bold text-white">JD</div>
                  <div>
                    <div className="text-xs font-semibold text-yellow-500">★★★★☆</div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-poppins text-base font-bold leading-none text-near-black">4.7</span>
                      <span className="text-[10px] text-mid-grey">rating</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Avatar toggle — placeholder until WebM files arrive */}
              <div className="mt-6 flex gap-1.5 rounded-full bg-white/10 p-1 backdrop-blur-sm">
                <button className="rounded-full bg-navy px-5 py-2 text-xs font-semibold text-white shadow">
                  👦 Boy
                </button>
                <button className="rounded-full px-5 py-2 text-xs font-semibold text-white/60">
                  👧 Girl
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="h-6 w-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
