const RIGHTS = [
  {
    who: 'Undergraduate / Diploma students',
    level: 'Level 5–7',
    work: '20 hrs/week during semester',
    holiday: 'Full-time during semester breaks',
    spouse: '—',
  },
  {
    who: "Master's students",
    level: 'Level 9',
    work: '20 hrs/week during semester',
    holiday: 'Full-time during semester breaks',
    spouse: 'Open work visa eligible',
    highlight: true,
  },
  {
    who: 'PhD / Doctoral students',
    level: 'Level 10',
    work: 'Full-time (no restriction)',
    holiday: 'Full-time',
    spouse: 'Open work visa eligible',
  },
]

const FAQS = [
  {
    q: 'Can I work full-time?',
    a: "Most students can work 20 hours/week during study. PhD students have no work-hour restriction. During scheduled semester breaks (summer, winter) all students can work full-time.",
  },
  {
    q: 'What counts as a semester break?',
    a: "NZ semester breaks vary by institution but typically include December–February (summer) and a 2-week mid-year break. Your institution's academic calendar confirms exact dates.",
  },
  {
    q: 'Does part-time work affect my visa?',
    a: "No — working within your visa conditions is perfectly fine. Exceeding 20 hours during semester (for most students) is a visa breach, so NASL advises you on compliant work arrangements.",
  },
  {
    q: 'Can my spouse work?',
    a: "If you are studying a Level 9 Master's or Level 10 PhD programme, your spouse or partner can apply for an open work visa (no restrictions on employer or role).",
  },
]

export function WorkRightsSection() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Work Rights
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Working in New Zealand as a Student
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
            NZ Immigration allows students to work while studying. Here's exactly what you're entitled to by level.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-hidden rounded-xl border border-border md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-5 py-4 text-left font-poppins font-semibold">Study Level</th>
                <th className="px-5 py-4 text-left font-poppins font-semibold">During Semester</th>
                <th className="px-5 py-4 text-left font-poppins font-semibold">Semester Breaks</th>
                <th className="px-5 py-4 text-left font-poppins font-semibold">Spouse Visa</th>
              </tr>
            </thead>
            <tbody>
              {RIGHTS.map(({ who, level, work, holiday, spouse, highlight }, i) => (
                <tr
                  key={who}
                  className={`border-t border-border transition-colors hover:bg-surface-blue ${
                    i % 2 === 0 ? 'bg-white' : 'bg-surface-light'
                  } ${highlight ? 'font-medium' : ''}`}
                >
                  <td className="px-5 py-4">
                    <div className="font-medium text-near-black">{who}</div>
                    <div className="text-xs text-mid-grey">{level}</div>
                  </td>
                  <td className="px-5 py-4 text-dark-grey">{work}</td>
                  <td className="px-5 py-4 text-dark-grey">{holiday}</td>
                  <td className="px-5 py-4">
                    {spouse === '—' ? (
                      <span className="text-mid-grey">—</span>
                    ) : (
                      <span className="inline-block rounded-full bg-green/10 px-2.5 py-0.5 text-xs font-semibold text-green">
                        {spouse}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {RIGHTS.map(({ who, level, work, holiday, spouse }) => (
            <div key={who} className="rounded-xl border border-border bg-white p-4 space-y-3">
              <div>
                <div className="font-semibold text-near-black">{who}</div>
                <div className="text-xs text-mid-grey">{level}</div>
              </div>
              {[
                { label: 'During Semester', value: work },
                { label: 'Semester Breaks', value: holiday },
                { label: 'Spouse Visa', value: spouse },
              ].map(({ label, value }) => (
                <div key={label}>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-mid-grey">{label}</span>
                  <p className="mt-0.5 text-sm text-dark-grey">{value}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="mt-12">
          <h3 className="font-poppins text-xl font-bold text-near-black">Common Questions About Work Rights</h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="rounded-xl border border-border bg-white p-5">
                <h4 className="font-inter text-sm font-semibold text-near-black">{q}</h4>
                <p className="mt-2 text-sm leading-relaxed text-dark-grey">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
