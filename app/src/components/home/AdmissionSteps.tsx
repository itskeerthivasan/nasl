import Link from 'next/link'

const STEPS = [
  {
    num: '01',
    title: 'Choose Your Course',
    desc: 'We match your profile, goals, and budget to the right NZ course and institution.',
    outcome: 'Shortlist in hand',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Prepare Documents',
    desc: 'Transcripts, SOP, financials, IELTS/PTE — every document guided to NZ standards.',
    outcome: 'Documents ready',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Apply Online',
    desc: 'We submit your application and track progress — you stay updated at every stage.',
    outcome: 'Application submitted',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Receive Offer',
    desc: 'Once accepted, you get an official offer letter from the NZ institution — visa-ready.',
    outcome: 'Offer received',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Get Your Visa',
    desc: 'We lodge your student visa with Immigration NZ. Flat fee: NZD 850. No hidden charges.',
    outcome: 'Visa approved ✈',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
]

export function AdmissionSteps() {
  return (
    <section className="relative overflow-hidden bg-[#07172e]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-orange/6 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-blue-600/6 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">

        {/* Header */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange/25 bg-orange/10 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-orange">
            How It Works
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-white md:text-4xl">
            Your Path to New Zealand{' '}
            <span className="bg-gradient-to-r from-orange to-orange-light bg-clip-text text-transparent">in 5 Steps</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/50 md:text-base">
            From first enquiry to landing in Auckland — clear, guided, no guesswork.
          </p>
        </div>

        {/* ── Desktop: 5-column grid ── */}
        <div className="hidden lg:grid lg:grid-cols-5 lg:gap-4">
          {STEPS.map((step, i) => (
            <div key={step.num} className="group relative flex flex-col">

              {/* Arrow between cards */}
              {i < STEPS.length - 1 && (
                <div className="absolute -right-3 top-12 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#07172e]">
                  <svg className="h-3.5 w-3.5 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}

              {/* Card */}
              <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-orange/30 hover:bg-white/7">

                {/* Step number — big, gradient */}
                <div className="font-poppins text-5xl font-black leading-none bg-gradient-to-br from-orange via-orange-light to-[#fbbf24] bg-clip-text text-transparent">
                  {step.num}
                </div>

                {/* Icon pill */}
                <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/8 text-white/70 group-hover:border-orange/30 group-hover:bg-orange/10 group-hover:text-orange transition-all duration-300">
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="mt-4 font-poppins text-sm font-bold leading-snug text-white">
                  {step.title}
                </h3>

                {/* Desc */}
                <p className="mt-2 flex-1 text-[11px] leading-relaxed text-white/45">
                  {step.desc}
                </p>

                {/* Outcome */}
                <div className="mt-5 flex items-center gap-2 border-t border-white/8 pt-4">
                  <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange" />
                  <span className="text-[10px] font-semibold text-orange">{step.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Mobile / tablet: vertical timeline ── */}
        <div className="flex flex-col lg:hidden">
          {STEPS.map((step, i) => (
            <div key={step.num} className="flex gap-5">
              {/* Left: number + line */}
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 font-poppins text-2xl font-black leading-none bg-gradient-to-b from-orange to-orange-light bg-clip-text text-transparent w-10 text-center">
                  {step.num}
                </div>
                {i < STEPS.length - 1 && (
                  <div className="my-2 w-px flex-1 bg-gradient-to-b from-orange/30 to-transparent" />
                )}
              </div>

              {/* Right: card */}
              <div className="mb-5 flex-1 rounded-2xl border border-white/8 bg-white/4 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/8 text-white/70">
                    {step.icon}
                  </div>
                  <h3 className="font-poppins text-sm font-bold text-white">{step.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-white/45">{step.desc}</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-orange" />
                  <span className="text-[10px] font-semibold text-orange">{step.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/study-in-new-zealand"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange to-orange-light px-8 py-3.5 text-sm font-semibold text-white shadow-cta-lg transition-all hover:scale-[1.02] hover:shadow-cta-xl"
          >
            See Full Admission Guide
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  )
}
