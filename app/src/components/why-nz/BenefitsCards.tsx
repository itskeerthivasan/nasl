const BENEFITS = [
  {
    icon: '🛂',
    bg: 'bg-surface-blue',
    title: '3-Year Post Study Work Visa',
    desc: "Master's degree (Level 9) graduates can apply for a 3-year Post Study Work Visa — giving you time to build your career in New Zealand before considering permanent residency.",
    tag: 'Level 9 students',
    tagColor: 'bg-navy text-white',
  },
  {
    icon: '⏰',
    bg: 'bg-[#F0FDF4]',
    title: 'Work While You Study',
    desc: 'Student visa holders can work up to 20 hours per week during the semester and full-time during semester breaks — helping offset living costs.',
    tag: 'All students',
    tagColor: 'bg-green text-white',
  },
  {
    icon: '👫',
    bg: 'bg-surface-blue',
    title: 'Spouse Open Work Visa',
    desc: "If you're studying a Level 9 (Master's) or higher programme, your spouse or partner may be eligible for an open work visa — letting them work in any job in New Zealand.",
    tag: "Master's students",
    tagColor: 'bg-navy text-white',
  },
  {
    icon: '🏠',
    bg: 'bg-[#F0FDF4]',
    title: 'Pathway to Permanent Residency',
    desc: 'Working in a skilled role related to your field of study in New Zealand strengthens your PR application under the Skilled Migrant Category. Many students achieve PR within 2–3 years of graduating.',
    tag: 'Long-term pathway',
    tagColor: 'bg-orange text-white',
  },
  {
    icon: '🌿',
    bg: 'bg-surface-blue',
    title: 'Peaceful Lifestyle & Safety',
    desc: 'New Zealand is consistently ranked among the safest, most liveable countries in the world. Clean air, stunning landscapes, low crime, and a strong work-life balance make it an exceptional place to study and live.',
    tag: 'Quality of life',
    tagColor: 'bg-teal text-white',
  },
]

export function BenefitsCards() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="text-center">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Key Benefits
          </span>
          <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Why New Zealand Stands Out
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
            New Zealand offers one of the most student-friendly immigration systems in the world — here's what that means for you.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon, bg, title, desc, tag, tagColor }) => (
            <div
              key={title}
              className={`${bg} flex flex-col rounded-2xl p-6 md:p-8`}
            >
              <div className="text-4xl" aria-hidden="true">{icon}</div>
              <div className="mt-4 flex-1">
                <h3 className="font-poppins text-lg font-semibold text-near-black">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-grey">
                  {desc}
                </p>
              </div>
              <div className="mt-5">
                <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${tagColor}`}>
                  {tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
