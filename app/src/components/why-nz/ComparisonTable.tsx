import { NZFlag } from '@/components/ui/NZFlag'

const ROWS = [
  {
    feature: 'Post-Study Work Visa',
    nz: '3 years (Master\'s)',
    au: '2–4 years',
    uk: '2 years',
    ca: '3 years (PGWP)',
  },
  {
    feature: 'Spouse Work Rights',
    nz: 'Open work visa (Master\'s+)',
    au: 'Dependent — limited',
    uk: 'Dependent — limited',
    ca: 'Open work permit',
  },
  {
    feature: 'Part-time Work (Semester)',
    nz: '20 hrs/week',
    au: '48 hrs/fortnight',
    uk: '20 hrs/week',
    ca: '20 hrs/week',
  },
  {
    feature: 'Average Tuition Fees',
    nz: 'NZD 27,000–55,000/yr',
    au: 'AUD 30,000–60,000/yr',
    uk: 'GBP 15,000–35,000/yr',
    ca: 'CAD 25,000–55,000/yr',
  },
  {
    feature: 'Cost of Living',
    nz: 'Moderate',
    au: 'High',
    uk: 'High',
    ca: 'Moderate–High',
  },
  {
    feature: 'PR Pathway',
    nz: 'Clear — Skilled Migrant',
    au: 'Clear — various streams',
    uk: 'Possible — complex',
    ca: 'Clear — Express Entry',
  },
  {
    feature: 'Safety & Quality of Life',
    nz: '⭐⭐⭐⭐⭐',
    au: '⭐⭐⭐⭐',
    uk: '⭐⭐⭐',
    ca: '⭐⭐⭐⭐',
  },
  {
    feature: 'English-Speaking Country',
    nz: '✅ Yes',
    au: '✅ Yes',
    uk: '✅ Yes',
    ca: '✅ Yes',
  },
]

export function ComparisonTable() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Country Comparison
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            NZ vs Australia vs UK vs Canada
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
            Wondering which country is best for your study and PR goals? Here's an honest side-by-side.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-10 hidden overflow-x-auto rounded-xl border border-border md:block">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr>
                <th className="bg-navy px-5 py-4 text-left font-poppins font-semibold text-white">Feature</th>
                <th className="bg-orange px-5 py-4 text-center font-poppins font-semibold text-white">
                  <span className="inline-flex items-center gap-1.5"><NZFlag size="sm" /> New Zealand</span>
                </th>
                <th className="bg-navy px-5 py-4 text-center font-poppins font-semibold text-white">Australia</th>
                <th className="bg-navy px-5 py-4 text-center font-poppins font-semibold text-white">UK</th>
                <th className="bg-navy px-5 py-4 text-center font-poppins font-semibold text-white">Canada</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(({ feature, nz, au, uk, ca }, i) => (
                <tr
                  key={feature}
                  className={`border-t border-border transition-colors hover:bg-surface-blue ${
                    i % 2 === 0 ? 'bg-white' : 'bg-surface-light'
                  }`}
                >
                  <td className="px-5 py-4 font-medium text-near-black">{feature}</td>
                  <td className="bg-orange/5 px-5 py-4 text-center font-semibold text-navy">{nz}</td>
                  <td className="px-5 py-4 text-center text-dark-grey">{au}</td>
                  <td className="px-5 py-4 text-center text-dark-grey">{uk}</td>
                  <td className="px-5 py-4 text-center text-dark-grey">{ca}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile — NZ-focused cards */}
        <div className="mt-8 md:hidden">
          <div className="mb-3 rounded-xl bg-orange px-4 py-2 text-center text-sm font-bold text-white">
            <span className="inline-flex items-center gap-1.5"><NZFlag size="sm" /> How New Zealand compares</span>
          </div>
          <div className="space-y-3">
            {ROWS.map(({ feature, nz, au }) => (
              <div key={feature} className="rounded-xl border border-border bg-white p-4">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-mid-grey">{feature}</div>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold text-orange">New Zealand</div>
                    <div className="mt-0.5 font-semibold text-navy">{nz}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-mid-grey">Australia</div>
                    <div className="mt-0.5 text-sm text-dark-grey">{au}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-mid-grey">
            Full comparison available on desktop view
          </p>
        </div>

        {/* Bottom callout */}
        <div className="mt-10 rounded-xl border border-navy/20 bg-navy/5 p-5 text-center">
          <p className="text-sm text-near-black">
            <strong>NASL specialises in New Zealand only.</strong>{' '}
            We know the NZ immigration system inside-out — and we give you an honest picture of whether NZ is the right fit for <em>your</em> goals.
          </p>
        </div>
      </div>
    </section>
  )
}
