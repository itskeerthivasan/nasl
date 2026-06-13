const STEPS = [
  {
    num: 1,
    icon: '🎓',
    title: 'Choose a Course & Institution',
    detail:
      'Pick your course aligned with your academic background, career goals, and budget. NASL helps you shortlist the right institution — university, polytechnic, or private training establishment (PTE) — without bias or commission.',
    docs: [],
  },
  {
    num: 2,
    icon: '📄',
    title: 'Prepare Your Documents',
    detail:
      'Gather all required documents before applying. NASL provides a personalised document checklist so nothing is missed.',
    docs: [
      'Academic transcripts & certificates',
      'Valid passport (at least 18 months validity)',
      'Statement of Purpose (SOP) — we help write this',
      'English proficiency: IELTS (6.0+) or PTE Academic (50+)',
      'Bank statement (proof of funds)',
      'Reference letters (if required)',
    ],
  },
  {
    num: 3,
    icon: '🖥️',
    title: 'Apply Online',
    detail:
      'Submit your application via the institution\'s online portal or through NASL. We review your application before submission to maximise approval chances.',
    docs: [],
  },
  {
    num: 4,
    icon: '✉️',
    title: 'Receive Your Offer Letter',
    detail:
      'If your application is approved, the institution issues a Conditional or Unconditional Offer Letter. NASL guides you through any conditions (e.g., English requirements) to convert conditional offers.',
    docs: [],
  },
  {
    num: 5,
    icon: '🛂',
    title: 'Apply for Your Student Visa',
    detail:
      'NASL assists your student visa application with Immigration New Zealand. We prepare all documents, complete the online form, and ensure accuracy. The student visa fee is NZD 850 — there are no hidden costs.',
    docs: [
      'Offer letter from NZ institution',
      'Proof of tuition fee payment',
      'Proof of funds for living expenses (~NZD 15,000/year)',
      'Medical and chest X-ray (if required)',
      'Police clearance certificate',
      'Visa fee: NZD 850 only',
    ],
    highlight: true,
  },
]

export function AdmissionProcessFull() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Admission Process
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-white md:text-4xl">
            How to Apply — Step by Step
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/70 md:text-base">
            NASL guides you through every step. Here's exactly what the process looks like.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-12 space-y-6">
          {STEPS.map(({ num, icon, title, detail, docs, highlight }) => (
            <div
              key={num}
              className={`flex gap-5 rounded-xl p-5 md:p-6 ${
                highlight
                  ? 'border border-orange/40 bg-orange/10'
                  : 'border border-white/10 bg-white/5'
              }`}
            >
              {/* Step number */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange font-poppins font-bold text-white">
                  {num}
                </div>
                {num < STEPS.length && (
                  <div className="flex-1 border-l-2 border-dashed border-white/20" aria-hidden="true" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">{icon}</span>
                  <h3 className="font-poppins text-base font-semibold text-white md:text-lg">
                    {title}
                  </h3>
                  {highlight && (
                    <span className="rounded-full bg-orange px-2.5 py-0.5 text-[10px] font-bold text-white">
                      Visa stage
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {detail}
                </p>
                {docs.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {docs.map((doc) => (
                      <li key={doc} className="flex items-start gap-2 text-sm text-white/70">
                        <span className="mt-0.5 flex-shrink-0 text-orange">✓</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5 text-center">
          <p className="text-sm text-white/80">
            <strong className="text-white">NASL handles steps 1–5 end-to-end.</strong>{' '}
            You focus on preparing — we handle the paperwork, applications, and follow-ups.
          </p>
        </div>
      </div>
    </section>
  )
}
