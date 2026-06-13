import Link from 'next/link'
import Image from 'next/image'

const REASONS = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'NZ-Based Founder',
    desc: 'Prakash lives in Auckland. First-hand knowledge of life, work, and study in New Zealand — not theory from overseas.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'No-Fluff Honesty',
    desc: "If a course isn't right for you, we'll say so. No commissions driving our advice — only your best outcome.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'End-to-End Support',
    desc: 'From shortlisting courses to landing in Auckland — we handle every step so you never feel lost.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Fast Turnaround',
    desc: 'Quick responses, faster document prep. We respect your time and keep things moving without unnecessary delays.',
  },
]

export function WhyPrakash() {
  return (
    <section className="relative overflow-hidden bg-white">

      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left — text block */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-navy/5 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-navy">
              Why Choose NASL
            </span>
            <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
              Why Students Trust{' '}
              <span className="text-orange">Prakash Natarajan</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-dark-grey md:text-base">
              Founded by an Indian who made the journey to New Zealand himself, NASL was built
              to give students the honest, practical guidance that no one gave us.
            </p>

            {/* Founder card */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-orange/40">
                <Image
                  src="/images/founder-photo.jpg"
                  alt="Prakash Natarajan"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-poppins text-base font-semibold text-near-black">
                  Prakash Natarajan
                </div>
                <div className="text-sm font-medium text-orange">Founder & Director, NASL</div>
                <div className="mt-0.5 text-xs text-mid-grey">
                  Company No. 9407052 · Auckland, New Zealand
                </div>
              </div>
            </div>

            {/* Stats pills row */}
            <div className="mt-6 flex flex-wrap gap-2">
              {['500+ Students', 'NZ-Based', 'Est. 2026'].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-dark-grey"
                >
                  {pill}
                </span>
              ))}
            </div>

            <Link
              href="/about-us"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-2.5 text-sm font-semibold text-white shadow-cta transition-all hover:bg-orange-dark hover:shadow-cta-lg"
            >
              Meet Prakash
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right — reasons grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {REASONS.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-2xl border border-border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange/30 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange to-orange-light text-white shadow-md transition-transform duration-200 group-hover:scale-110">
                  {icon}
                </div>
                <h3 className="mt-4 font-poppins text-sm font-semibold text-near-black md:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-dark-grey md:text-sm">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
