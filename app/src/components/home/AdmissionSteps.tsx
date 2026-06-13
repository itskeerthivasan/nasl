import Link from 'next/link'

const STEPS = [
  {
    num: 1,
    title: 'Choose Your Course',
    desc: 'We help you shortlist courses that match your goals, budget, and eligibility.',
  },
  {
    num: 2,
    title: 'Prepare Documents',
    desc: 'Academic transcripts, SOP, financials — we guide you through every document.',
  },
  {
    num: 3,
    title: 'Apply Online',
    desc: 'We submit your application to the institution and track its progress.',
  },
  {
    num: 4,
    title: 'Receive Offer Letter',
    desc: 'Once accepted, you receive an official offer letter from the institution.',
  },
  {
    num: 5,
    title: 'Get Your Visa',
    desc: 'We prepare and lodge your student visa application with Immigration NZ.',
  },
]

export function AdmissionSteps() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        {/* Section label + heading */}
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            How It Works
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Your Path to New Zealand in 5 Steps
          </h2>
        </div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="mt-12">
          {/* Desktop: horizontal */}
          <div className="hidden lg:flex">
            {STEPS.map(({ num, title, desc }, i) => (
              <div key={num} className="relative flex flex-1 flex-col items-center text-center">
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div className="absolute left-1/2 top-6 h-px w-full border-t-2 border-dashed border-border" aria-hidden="true" />
                )}

                {/* Number circle */}
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-navy font-poppins text-lg font-bold text-white shadow-md">
                  {num}
                </div>

                {/* Text */}
                <h3 className="mt-4 px-3 font-poppins text-sm font-semibold text-near-black md:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 px-4 text-xs leading-relaxed text-dark-grey">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="flex flex-col gap-0 lg:hidden">
            {STEPS.map(({ num, title, desc }, i) => (
              <div key={num} className="flex gap-4">
                {/* Left: circle + line */}
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-navy font-poppins font-bold text-white">
                    {num}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="my-1 flex-1 border-l-2 border-dashed border-border" aria-hidden="true" />
                  )}
                </div>

                {/* Right: text */}
                <div className="pb-6 pt-1.5">
                  <h3 className="font-poppins text-sm font-semibold text-near-black">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-dark-grey">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA below steps */}
        <div className="mt-10 text-center">
          <Link
            href="/study-in-nz"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange transition-colors hover:text-orange-dark"
          >
            See full admission guide
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
