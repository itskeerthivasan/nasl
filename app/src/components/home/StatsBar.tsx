const STATS = [
  { number: '500+', label: 'Students Guided' },
  { number: '100%', label: 'Honest Guidance' },
  { number: 'NZD 850', label: 'Visa Fee Only' },
  { number: '3 Years', label: 'Post-Study Work Visa' },
]

export function StatsBar() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl divide-x divide-border px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          {STATS.map(({ number, label }) => (
            <div key={label} className="px-6 py-10 text-center first:pl-0 last:pr-0">
              <div className="font-poppins text-4xl font-extrabold text-orange md:text-5xl">
                {number}
              </div>
              <div className="mt-2 text-sm font-medium text-mid-grey">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
