const LEVELS = [
  { level: '10', title: 'Doctoral Degree', color: 'bg-navy', text: 'text-white', border: 'border-navy' },
  { level: '9', title: "Master's Degree", color: 'bg-navy/80', text: 'text-white', border: 'border-navy/80' },
  { level: '8', title: 'Postgraduate Diploma / Honours', color: 'bg-navy/60', text: 'text-white', border: 'border-navy/60' },
  { level: '7', title: "Bachelor's Degree", color: 'bg-navy/40', text: 'text-white', border: 'border-navy/40' },
  { level: '5–6', title: 'Diploma / Advanced Diploma', color: 'bg-surface-blue', text: 'text-near-black', border: 'border-surface-blue' },
  { level: '1–4', title: 'Certificate (Foundation)', color: 'bg-surface-light', text: 'text-near-black', border: 'border-border' },
]

const NASL_FOCUS = ['7', '8', '9']

export function NZQFSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">

          {/* Left — explanation */}
          <div>
            <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
              New Zealand Qualifications
            </span>
            <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
              Understanding the NZQF
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-dark-grey md:text-base">
              The New Zealand Qualifications Framework (NZQF) is a unified system that classifies all
              NZ qualifications from foundation certificates to doctoral degrees into 10 levels.
              The higher the level, the more advanced the qualification.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">
                  L7
                </div>
                <div>
                  <div className="font-poppins text-sm font-semibold text-near-black">Bachelor's Degree (Level 7)</div>
                  <p className="mt-0.5 text-sm text-dark-grey">3–4 year undergraduate qualification. Entry requires equivalent of NZ Year 13 or higher.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">
                  L8
                </div>
                <div>
                  <div className="font-poppins text-sm font-semibold text-near-black">Postgraduate Diploma / Honours (Level 8)</div>
                  <p className="mt-0.5 text-sm text-dark-grey">1–2 years. Builds specialist skills on top of a bachelor's degree.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">
                  L9
                </div>
                <div>
                  <div className="font-poppins text-sm font-semibold text-near-black">Master's Degree (Level 9)</div>
                  <p className="mt-0.5 text-sm text-dark-grey">1–2 years. Qualifies for a 3-year Post Study Work Visa — the most popular pathway for Indian students.</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border-l-4 border-orange bg-orange/5 px-4 py-3">
              <p className="text-sm font-medium text-near-black">
                💡 <strong>NASL tip:</strong> Most Indian students target Level 9 (Master's) — it offers the longest post-study work visa and the clearest PR pathway.
              </p>
            </div>
          </div>

          {/* Right — visual pyramid */}
          <div>
            <div className="font-inter text-xs font-bold uppercase tracking-widest text-mid-grey mb-4 text-center">
              NZQF Level Chart
            </div>
            <div className="space-y-1.5">
              {LEVELS.map(({ level, title, color, text, border }) => {
                const isHighlighted = NASL_FOCUS.includes(level)
                return (
                  <div
                    key={level}
                    className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${color} ${border} ${isHighlighted ? 'ring-2 ring-orange ring-offset-1' : ''}`}
                  >
                    <span className={`flex-shrink-0 font-poppins text-sm font-bold ${text} w-10 text-center`}>
                      L{level}
                    </span>
                    <span className={`text-sm font-medium ${text}`}>{title}</span>
                    {isHighlighted && (
                      <span className="ml-auto flex-shrink-0 rounded-full bg-orange px-2.5 py-0.5 text-[10px] font-bold text-white">
                        NASL
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
            <p className="mt-3 text-center text-xs text-mid-grey">
              Orange ring = qualifications NASL helps with
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
