const DETAILS = [
  { label: 'Company Name', value: 'Natarajan Abroad Studies Limited' },
  { label: 'Company Number', value: '9407052' },
  { label: 'NZBN', value: '9429053461957' },
  { label: 'Entity Type', value: 'NZ Limited Company' },
  { label: 'Status', value: 'Registered ✅' },
  { label: 'Incorporated', value: '20 February 2026' },
  { label: 'Registered Address', value: '6C Kaweka Street, New Lynn, Auckland 0600, New Zealand' },
  { label: 'Source', value: 'NZ Companies Office' },
]

const TRUST_POINTS = [
  {
    icon: '🏛️',
    title: 'Registered in New Zealand',
    desc: 'NASL is a legally registered NZ Limited Company — not an overseas agency claiming to represent NZ.',
  },
  {
    icon: '🇳🇿',
    title: 'NZ-Based Founder',
    desc: 'Prakash lives and works in Auckland. He gives you ground-level advice — not information from 10,000 km away.',
  },
  {
    icon: '🔍',
    title: 'Fully Verifiable',
    desc: 'Our company details are publicly listed on the NZ Companies Office register. You can verify us in seconds.',
  },
]

export function CompanyCredibility() {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Our Credentials
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-white md:text-4xl">
            A Consultancy You Can Verify
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/70 md:text-base">
            We believe in full transparency. Here are our official registration details — publicly verifiable on the NZ Companies Office website.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* Registration details table */}
          <div className="overflow-hidden rounded-xl border border-white/10">
            <div className="bg-white/10 px-5 py-3">
              <h3 className="font-poppins text-sm font-semibold text-white">Company Registration Details</h3>
            </div>
            <div className="divide-y divide-white/10">
              {DETAILS.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-start sm:gap-4">
                  <span className="w-40 flex-shrink-0 text-xs font-semibold uppercase tracking-wide text-white/50">
                    {label}
                  </span>
                  <span className="text-sm text-white/90">{value}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 bg-white/5 px-5 py-3">
              <a
                href="https://www.companiesoffice.govt.nz/companies/app/ui/pages/companies/9407052"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-orange transition-colors hover:text-orange-light"
              >
                Verify on NZ Companies Office →
              </a>
            </div>
          </div>

          {/* Trust points */}
          <div className="space-y-5">
            {TRUST_POINTS.map(({ icon, title, desc }) => (
              <div key={title} className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="text-3xl" aria-hidden="true">{icon}</div>
                <div>
                  <h3 className="font-poppins text-base font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
