import Link from 'next/link'

const REASONS = [
  {
    icon: '🇳🇿',
    title: 'NZ-Based Founder',
    desc: 'Prakash lives in Auckland. He gives you first-hand knowledge of life, work, and study in New Zealand — not theory from overseas.',
  },
  {
    icon: '🤝',
    title: 'No-Fluff Honesty',
    desc: "If a course or institution isn't right for you, we'll tell you. No commissions driving our advice — only your best outcome.",
  },
  {
    icon: '📋',
    title: 'End-to-End Support',
    desc: 'From shortlisting courses to landing in Auckland — we handle every step so you never feel lost or alone in the process.',
  },
  {
    icon: '⚡',
    title: 'Fast Turnaround',
    desc: 'Quick responses, faster document prep. We respect your time and keep things moving without unnecessary delays.',
  },
]

export function WhyPrakash() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left — text block */}
          <div>
            <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
              Why Choose NASL
            </span>
            <h2 className="mt-3 font-poppins text-3xl font-bold text-white md:text-4xl">
              Why Students Trust Prakash Natarajan
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
              Founded by an Indian who made the journey to New Zealand himself, NASL was built to give students the honest,
              practical guidance that no one gave us.
            </p>

            {/* Founder card */}
            <div className="mt-8 flex items-center gap-4 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              {/* Placeholder for founder photo */}
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-white/20 text-3xl">
                👤
              </div>
              <div>
                <div className="font-poppins text-base font-semibold text-white">
                  Prakash Natarajan
                </div>
                <div className="text-sm text-orange">Founder, NASL</div>
                <div className="mt-0.5 text-xs text-white/60">
                  NZ Company No. 9407052 · Auckland, New Zealand
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange transition-colors hover:text-orange-light"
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
                className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="text-2xl">{icon}</div>
                <h3 className="mt-3 font-poppins text-sm font-semibold text-white md:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65 md:text-sm">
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
