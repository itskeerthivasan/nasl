const LEVELS = [
  {
    level: 'Level 7',
    course: "Bachelor's Degree (Undergraduate)",
    duration: '3–4 years',
    notes: 'Entry-level degree. Great for fresh graduates or career changers.',
  },
  {
    level: 'Level 8',
    course: 'Postgraduate Diploma / Honours Degree',
    duration: '1–2 years',
    notes: 'Specialist skills on top of a bachelor\'s. Often a bridge to Master\'s.',
  },
  {
    level: 'Level 9',
    course: "Master's Degree",
    duration: '1–2 years',
    notes: 'Most popular for Indian students. Qualifies for 3-year post-study work visa.',
    highlight: true,
  },
]

export function CourseLevelsTable() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Qualification Levels
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Which Level Is Right for You?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
            NASL helps students at Levels 7, 8, and 9. Here's what each level offers.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-hidden rounded-xl border border-border md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-5 py-4 text-left font-poppins font-semibold">Level</th>
                <th className="px-5 py-4 text-left font-poppins font-semibold">Qualification</th>
                <th className="px-5 py-4 text-left font-poppins font-semibold">Duration</th>
                <th className="px-5 py-4 text-left font-poppins font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map(({ level, course, duration, notes, highlight }, i) => (
                <tr
                  key={level}
                  className={`border-t border-border transition-colors hover:bg-surface-blue ${
                    i % 2 === 0 ? 'bg-white' : 'bg-surface-light'
                  } ${highlight ? 'ring-inset ring-2 ring-orange/30' : ''}`}
                >
                  <td className="px-5 py-4">
                    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${highlight ? 'bg-orange text-white' : 'bg-navy/10 text-navy'}`}>
                      {level}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-near-black">
                    {course}
                    {highlight && (
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-orange">★ Most popular</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-dark-grey">{duration}</td>
                  <td className="px-5 py-4 text-dark-grey">{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {LEVELS.map(({ level, course, duration, notes, highlight }) => (
            <div
              key={level}
              className={`rounded-xl border bg-white p-4 ${highlight ? 'border-orange/50 ring-1 ring-orange/30' : 'border-border'}`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${highlight ? 'bg-orange text-white' : 'bg-navy/10 text-navy'}`}>
                  {level}
                </span>
                {highlight && <span className="text-[10px] font-bold uppercase tracking-wide text-orange">★ Most popular</span>}
              </div>
              <div className="mt-3 space-y-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-mid-grey">Qualification</span>
                  <p className="mt-0.5 font-medium text-near-black">{course}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-mid-grey">Duration</span>
                  <p className="mt-0.5 text-dark-grey">{duration}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-mid-grey">Notes</span>
                  <p className="mt-0.5 text-sm text-dark-grey">{notes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
