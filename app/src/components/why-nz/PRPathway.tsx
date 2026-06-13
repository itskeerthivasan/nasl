import Link from 'next/link'

const STEPS = [
  {
    num: 1,
    title: 'Study a Level 9 Master\'s Degree',
    desc: '1–2 years of study in a field aligned with New Zealand\'s skill shortages (IT, Engineering, Healthcare, etc.)',
  },
  {
    num: 2,
    title: 'Graduate & Apply for Post Study Work Visa',
    desc: 'Master\'s graduates receive up to a 3-year Post Study Work Visa — no job offer required to apply.',
  },
  {
    num: 3,
    title: 'Work in Your Field of Study',
    desc: 'Secure a skilled job related to your qualification. This accumulates "skilled employment" points for your PR application.',
  },
  {
    num: 4,
    title: 'Apply Under Skilled Migrant Category',
    desc: 'After working for at least 1 year in a skilled role, submit your Expression of Interest (EOI) for the Skilled Migrant Category Resident Visa.',
  },
  {
    num: 5,
    title: 'Receive Permanent Residency',
    desc: 'Once selected and approved, you and your family receive New Zealand Permanent Residency — the right to live and work in NZ indefinitely.',
  },
]

export function PRPathway() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">

          {/* Left — headline + CTA */}
          <div>
            <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
              Permanent Residency
            </span>
            <h2 className="mt-3 font-poppins text-3xl font-bold text-white md:text-4xl">
              Study → Work → PR
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
              New Zealand's study-to-PR pathway is one of the clearest and most achievable in the world for Indian students.
              A Master's degree opens the most direct route.
            </p>

            <div className="mt-6 space-y-3">
              {[
                { stat: '3 Years', label: 'Post-study work visa for Master\'s graduates' },
                { stat: '1 Year', label: 'Minimum skilled employment before PR application' },
                { stat: 'NZD 850', label: 'Student visa fee — no hidden costs' },
              ].map(({ stat, label }) => (
                <div key={stat} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-3">
                  <span className="font-poppins text-2xl font-extrabold text-orange">{stat}</span>
                  <span className="text-sm text-white/75">{label}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(249,115,22,0.4)] transition-all hover:bg-orange-dark"
            >
              Discuss Your PR Pathway
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right — pathway steps */}
          <div className="space-y-4">
            {STEPS.map(({ num, title, desc }) => (
              <div key={num} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-orange font-poppins font-bold text-white text-sm">
                    {num}
                  </div>
                  {num < STEPS.length && (
                    <div className="my-1 flex-1 border-l-2 border-dashed border-white/20" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-4">
                  <h3 className="font-poppins text-sm font-semibold text-white md:text-base">{title}</h3>
                  <p className="mt-1 text-sm text-white/65">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
