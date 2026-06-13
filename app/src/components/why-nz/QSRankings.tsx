const UNIVERSITIES = [
  { rank: 85,  name: 'University of Auckland',         location: 'Auckland',      known: 'Engineering, Law, Business' },
  { rank: 173, name: 'University of Otago',             location: 'Dunedin',       known: 'Medicine, Dentistry, Sciences' },
  { rank: 176, name: 'Victoria University of Wellington', location: 'Wellington', known: 'Law, Public Policy, Architecture' },
  { rank: 196, name: 'University of Canterbury',        location: 'Christchurch',  known: 'Engineering, Sciences, Arts' },
  { rank: 216, name: 'Massey University',               location: 'Palmerston North / Auckland', known: 'Agriculture, Vet Science, Business' },
  { rank: 258, name: 'AUT (Auckland University of Technology)', location: 'Auckland', known: 'IT, Health, Business, Design' },
]

export function QSRankings() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/8 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-navy">
            QS World Rankings 2025
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            World-Class Universities,{' '}
            <span className="text-orange">Globally Recognised</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-dark-grey md:text-base">
            New Zealand's top universities consistently rank in the QS World Top 300 — your NZ qualification is recognised by employers worldwide.
          </p>
        </div>

        {/* Rankings table — desktop */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-border shadow-sm md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-navy to-navy-light text-white">
                <th className="px-6 py-4 text-left font-semibold">QS Rank</th>
                <th className="px-6 py-4 text-left font-semibold">University</th>
                <th className="px-6 py-4 text-left font-semibold">Location</th>
                <th className="px-6 py-4 text-left font-semibold">Known For</th>
              </tr>
            </thead>
            <tbody>
              {UNIVERSITIES.map(({ rank, name, location, known }, i) => (
                <tr
                  key={name}
                  className={`border-t border-border transition-colors hover:bg-surface-light ${i % 2 === 0 ? 'bg-white' : 'bg-surface-light/50'}`}
                >
                  <td className="px-6 py-4">
                    <span className="inline-flex h-9 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-orange to-orange-light font-poppins text-sm font-extrabold text-white shadow-sm">
                      #{rank}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-near-black">{name}</td>
                  <td className="px-6 py-4 text-dark-grey">{location}</td>
                  <td className="px-6 py-4 text-dark-grey">{known}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 flex flex-col gap-4 md:hidden">
          {UNIVERSITIES.map(({ rank, name, location, known }) => (
            <div key={name} className="flex gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange to-orange-light font-poppins text-xs font-extrabold text-white shadow-sm">
                #{rank}
              </div>
              <div>
                <div className="font-semibold text-near-black">{name}</div>
                <div className="mt-0.5 text-xs text-mid-grey">{location}</div>
                <div className="mt-1 text-xs text-dark-grey">{known}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-mid-grey">
          Source: QS World University Rankings 2025. Rankings subject to annual update.
        </p>
      </div>
    </section>
  )
}
