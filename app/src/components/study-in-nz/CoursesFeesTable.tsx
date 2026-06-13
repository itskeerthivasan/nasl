const COURSES = [
  { icon: '💻', name: 'Information Technology (IT)', fees: 'NZD 29,000 – 45,000 / year' },
  { icon: '📊', name: 'Business & Management', fees: 'NZD 30,000 – 42,000 / year' },
  { icon: '⚙️', name: 'Engineering (Civil / Electrical / Mechanical / Software)', fees: 'NZD 33,000 – 55,000 / year' },
  { icon: '🏥', name: 'Healthcare & Nursing', fees: 'NZD 28,000 – 50,000 / year' },
  { icon: '📈', name: 'Data Science & Analytics', fees: 'NZD 29,000 – 50,000 / year' },
  { icon: '🍽️', name: 'Hospitality & Tourism', fees: 'NZD 27,000 – 40,000 / year' },
  { icon: '🔬', name: 'Food Science & Technology', fees: 'NZD 35,000 – 50,000 / year' },
  { icon: '📚', name: 'Teaching (Early Childhood / Primary / Secondary)', fees: 'NZD 32,000 – 46,000 / year' },
]

export function CoursesFeesTable() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Courses & Fees
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Popular Courses & Indicative Annual Fees
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-dark-grey md:text-base">
            Fees vary by institution, level, and year of study. These are indicative ranges. Contact Prakash for institution-specific fees for your chosen course.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-hidden rounded-xl border border-border md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-5 py-4 text-left font-poppins font-semibold">Course</th>
                <th className="px-5 py-4 text-right font-poppins font-semibold">Average Annual Fees (NZD)</th>
              </tr>
            </thead>
            <tbody>
              {COURSES.map(({ icon, name, fees }, i) => (
                <tr
                  key={name}
                  className={`border-t border-border transition-colors hover:bg-surface-blue ${
                    i % 2 === 0 ? 'bg-white' : 'bg-surface-light'
                  }`}
                >
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-3">
                      <span className="text-xl" aria-hidden="true">{icon}</span>
                      <span className="font-medium text-near-black">{name}</span>
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right font-semibold text-navy">{fees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-3 md:hidden">
          {COURSES.map(({ icon, name, fees }) => (
            <div key={name} className="rounded-xl border border-border bg-white p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl" aria-hidden="true">{icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-near-black">{name}</p>
                  <p className="mt-1 text-sm font-semibold text-navy">{fees}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer + CTA */}
        <div className="mt-8 flex flex-col items-center gap-4 rounded-xl border border-orange/30 bg-orange/5 px-6 py-4 text-center sm:flex-row sm:text-left">
          <div className="text-2xl">💬</div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-near-black">Need exact fees for a specific course?</p>
            <p className="mt-0.5 text-sm text-dark-grey">Prakash will give you precise, up-to-date figures for your chosen institution.</p>
          </div>
          <a
            href="https://wa.me/64000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 rounded-lg bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
