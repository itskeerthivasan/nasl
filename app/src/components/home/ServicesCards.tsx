import Link from 'next/link'

const SERVICES = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    title: 'Course Selection',
    desc: 'We match your profile, budget, and career goals to the right New Zealand course and institution — no guesswork.',
    href: '/study-in-nz',
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Visa Application',
    desc: 'End-to-end student visa support — document checklist, application submission, and follow-up until approval.',
    href: '/study-in-nz',
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Document Prep',
    desc: 'SOPs, offer letters, financials, and every supporting document — formatted to meet NZ Immigration standards.',
    href: '/contact',
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Pre-Arrival & Settlement',
    desc: 'Accommodation, SIM, bank account, and orientation — we make sure you land in New Zealand ready to go.',
    href: '/contact',
  },
]

export function ServicesCards() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        {/* Section label + heading */}
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            What We Do
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Everything You Need, Under One Roof
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
            From choosing your course to settling into your new life in Auckland — NASL is with you at every step.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon, title, desc, href }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col rounded-xl border border-border bg-white p-6 shadow-[0_1px_8px_rgba(0,0,0,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-orange">
                {icon}
              </div>

              {/* Text */}
              <h3 className="mt-4 font-poppins text-lg font-semibold text-near-black">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-dark-grey">
                {desc}
              </p>

              {/* Arrow link */}
              <div className="mt-5 flex items-center gap-1 text-sm font-medium text-orange">
                Learn more
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
