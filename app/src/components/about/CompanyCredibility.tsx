import { NZFlag } from '@/components/ui/NZFlag'

const DETAILS = [
  { label: 'Company Name', value: 'Natarajan Abroad Studies Limited' },
  { label: 'Company Number', value: '9407052' },
  { label: 'NZBN', value: '9429053461957' },
  { label: 'Entity Type', value: 'NZ Limited Company' },
  { label: 'Status', value: 'Registered ✅' },
  { label: 'Incorporated', value: '20 February 2026' },
  { label: 'Registered Address', value: '6C Kaweka Street, New Lynn, Auckland 0600, New Zealand' },
  { label: 'Source', value: 'NZ Companies Office Register' },
]

const TRUST_POINTS = [
  {
    icon: '🏛️',
    title: 'Registered in New Zealand',
    desc: 'NASL is a legally registered NZ Limited Company — not an overseas agency claiming to represent NZ.',
  },
  {
    icon: <NZFlag size="md" />,
    title: 'NZ-Based Founder',
    desc: 'Prakash lives and works in Auckland. He gives you ground-level advice — not information from 10,000 km away.',
  },
  {
    icon: '🔍',
    title: 'Fully Verifiable',
    desc: 'Our company details are publicly listed on the NZ Companies Office register. You can verify us in seconds.',
  },
]

const RegisterSealSVG = () => (
  <svg viewBox="0 0 200 200" className="w-40 h-40 filter drop-shadow-[0_0_20px_rgba(249,115,22,0.25)] animate-pulse-slow">
    {/* Outer ring */}
    <circle cx="100" cy="100" r="95" fill="none" stroke="#F97316" strokeWidth="2.5" strokeDasharray="4 3"/>
    <circle cx="100" cy="100" r="90" fill="#1B3F7A" stroke="#F97316" strokeWidth="2"/>
    <circle cx="100" cy="100" r="84" fill="none" stroke="#F59E0B" strokeWidth="1" opacity="0.5"/>
    <circle cx="100" cy="100" r="66" fill="#111827" stroke="#F97316" strokeWidth="1.5"/>

    {/* Text Path definition */}
    <path id="sealOuterPath" d="M 100, 185 A 85,85 0 1,1 100.1,185" fill="none" />
    <path id="sealInnerPath" d="M 100, 163 A 63,63 0 1,1 100.1,163" fill="none" />

    {/* Text Elements */}
    <text className="font-poppins text-[9.5px] font-bold fill-white tracking-widest">
      <textPath href="#sealOuterPath" startOffset="50%" textAnchor="middle">
        NATARAJAN ABROAD STUDIES LIMITED
      </textPath>
    </text>

    <text className="font-poppins text-[8px] font-extrabold fill-orange tracking-widest">
      <textPath href="#sealInnerPath" startOffset="50%" textAnchor="middle">
        • NEW ZEALAND REGISTERED COMPANY •
      </textPath>
    </text>

    {/* Center Seal markings */}
    <g transform="translate(100, 100)">
      {/* Small Star */}
      <polygon points="0,-16 4,-5 15,-5 6,2 9,12 0,6 -9,12 -6,2 -15,-5 -4,-5" fill="#F59E0B" transform="scale(0.65)"/>
      <text y="14" textAnchor="middle" className="font-poppins text-[10px] font-black fill-white tracking-wider">EST. 2026</text>
      <text y="24" textAnchor="middle" className="font-poppins text-[8px] font-bold fill-orange">NZBN 942905346</text>
      <text y="-22" textAnchor="middle" className="font-poppins text-[7px] font-medium fill-white/50 tracking-wider">CO. NO. 9407052</text>
    </g>
  </svg>
)

export function CompanyCredibility() {
  return (
    <section className="bg-navy relative overflow-hidden">
      {/* Decorative subtle background grid */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" aria-hidden="true" />
      
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/15 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Official Credentials
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-white md:text-4xl">
            A Consultancy You Can <span className="text-orange">Verify</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
            We believe in full transparency. Here are our official registration details — publicly verifiable on the NZ Companies Office website.
          </p>
        </div>

        {/* Top Section: Seal + Details Dashboard */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          
          {/* Seal Card */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm lg:col-span-1">
            <RegisterSealSVG />
            <h3 className="mt-6 font-poppins text-lg font-bold text-white leading-tight">Registered NZ Entity</h3>
            <p className="mt-2 text-xs text-white/60 leading-relaxed max-w-xs">
              Registered on February 20, 2026. Governed under New Zealand company law.
            </p>
            <div className="mt-6 h-px w-full bg-white/10" />
            <a
              href="https://www.companiesoffice.govt.nz/companies/app/ui/pages/companies/9407052"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-xs font-semibold text-white shadow-cta transition-all hover:bg-orange-dark hover:scale-[1.02]"
            >
              Verify on Companies Office Website
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Details Table */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm lg:col-span-2 flex flex-col">
            <div className="bg-white/10 px-6 py-4 border-b border-white/10">
              <h3 className="font-poppins text-sm font-semibold text-white tracking-wide uppercase">Company Registration Data</h3>
            </div>
            <div className="divide-y divide-white/10 flex-1 flex flex-col justify-between">
              {DETAILS.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1 px-6 py-3.5 sm:flex-row sm:items-start sm:gap-4 hover:bg-white/[0.02] transition-colors">
                  <span className="w-44 flex-shrink-0 text-xs font-semibold uppercase tracking-wider text-white/40">
                    {label}
                  </span>
                  <span className="text-sm font-medium text-white/90">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: 3-Column Trust Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TRUST_POINTS.map(({ icon, title, desc }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm hover:border-orange/20 transition-all hover:-translate-y-1">
              <div className="text-3xl select-none" aria-hidden="true">{icon}</div>
              <div>
                <h3 className="font-poppins text-sm font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">{desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
