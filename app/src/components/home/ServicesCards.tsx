import Link from 'next/link'
import Image from 'next/image'

const SERVICES = [
  {
    image: '/images/card-study-nz.png',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    num: '01',
    title: 'Course Selection',
    desc: 'We match your profile, budget, and career goals to the right New Zealand course and institution — no guesswork.',
    href: '/study-in-new-zealand',
    tag: 'Most Popular',
  },
  {
    image: '/images/services/service-visa.jpg',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    num: '02',
    title: 'Visa Application',
    desc: 'End-to-end student visa support — document checklist, application submission, and follow-up until approval.',
    href: '/study-in-new-zealand',
    tag: null,
  },
  {
    image: '/images/services/service-docs.jpg',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    num: '03',
    title: 'Document Prep',
    desc: 'SOPs, offer letters, financials, and every supporting document — formatted to meet NZ Immigration standards.',
    href: '/contact-us',
    tag: null,
  },
  {
    image: '/images/services/service-settlement.jpg',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    num: '04',
    title: 'Pre-Arrival & Settlement',
    desc: 'Accommodation, SIM, bank account, and orientation — we make sure you land in New Zealand ready to go.',
    href: '/contact-us',
    tag: null,
  },
]

export function ServicesCards() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">

        {/* Section header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-orange">
            What We Do
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Everything You Need,{' '}
            <span className="relative inline-block">
              Under One Roof
              <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-orange to-orange-light" aria-hidden="true" />
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-dark-grey md:text-base">
            From choosing your course to settling into your new life in Auckland — NASL is with you at every step.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ image, icon, num, title, desc, href, tag }) => (
            <Link
              key={title}
              href={href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_48px_rgba(0,0,0,0.13)]"
            >
              {/* Hover gradient accent top */}
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 rounded-t-2xl bg-gradient-to-r from-orange to-orange-light transition-transform duration-300 group-hover:scale-x-100 z-20" aria-hidden="true" />

              {/* Card Image Header */}
              <div className="relative h-44 w-full">
                {/* overflow-hidden only on the image itself, so the icon can float below */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 via-near-black/20 to-transparent" />

                {/* Floating Icon — sits at seam between image and card body */}
                <div className="absolute -bottom-6 left-6 z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-navy-light p-3 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                  {icon}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 pt-8">
                {/* Top row: step number */}
                <div className="flex items-center justify-between">
                  {tag ? (
                    <span className="inline-flex items-center rounded-full bg-orange/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange">
                      {tag}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="font-poppins text-2xl font-extrabold text-border group-hover:text-orange/30 transition-colors">
                    {num}
                  </span>
                </div>

                {/* Text */}
                <h3 className="mt-4 font-poppins text-lg font-semibold text-near-black">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-dark-grey">
                  {desc}
                </p>

                {/* Arrow link */}
                <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-orange">
                  Learn more
                  <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
