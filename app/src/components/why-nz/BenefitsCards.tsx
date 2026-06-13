import Image from 'next/image'

const BENEFITS = [
  {
    image: '/images/benefits/quality.jpg',
    icon: '🛂',
    title: '3-Year Post Study Work Visa',
    desc: "Master's degree (Level 9) graduates can apply for a 3-year Post Study Work Visa — giving you time to build your career in New Zealand before considering permanent residency.",
    tag: 'Level 9 students',
    tagColor: 'bg-navy text-white',
  },
  {
    image: '/images/benefits/work.jpg',
    icon: '⏰',
    title: 'Work While You Study',
    desc: 'Student visa holders can work up to 20 hours per week during the semester and full-time during semester breaks — helping offset living costs.',
    tag: 'All students',
    tagColor: 'bg-green text-white',
  },
  {
    image: '/images/benefits/pr.jpg',
    icon: '👫',
    title: 'Spouse Open Work Visa',
    desc: "If you're studying a Level 9 (Master's) or higher programme, your spouse or partner may be eligible for an open work visa — letting them work in any job in New Zealand.",
    tag: "Master's students",
    tagColor: 'bg-navy text-white',
  },
  {
    image: '/images/benefits/cost.jpg',
    icon: '🏠',
    title: 'Pathway to Permanent Residency',
    desc: 'Working in a skilled role related to your field of study in New Zealand strengthens your PR application under the Skilled Migrant Category. Many students achieve PR within 2–3 years of graduating.',
    tag: 'Long-term pathway',
    tagColor: 'bg-orange text-white',
  },
  {
    image: '/images/benefits/nature.jpg',
    icon: '🌿',
    title: 'Peaceful Lifestyle & Safety',
    desc: 'New Zealand is consistently ranked among the safest, most liveable countries in the world. Clean air, stunning landscapes, low crime, and a strong work-life balance make it an exceptional place to study and live.',
    tag: 'Quality of life',
    tagColor: 'bg-teal text-white',
  },
  {
    image: '/images/benefits/degree.jpg',
    icon: '🎓',
    title: 'Globally Recognised Degrees',
    desc: "All eight of New Zealand's universities are internationally accredited. Your NZ qualification is recognised by employers and immigration authorities in NZ, Australia, the UK, and beyond — a degree that travels with you.",
    tag: 'Global recognition',
    tagColor: 'bg-navy text-white',
  },
]

export function BenefitsCards() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        
        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Key Benefits
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            6 Reasons New Zealand Stands Out
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
            New Zealand offers one of the most student-friendly immigration systems in the world — here's what that means for you.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ image, icon, title, desc, tag, tagColor }) => (
            <div
              key={title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)]"
            >
              {/* Image Header */}
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 via-near-black/20 to-transparent" />
                <span className="absolute bottom-3 right-3 text-2xl bg-white/20 backdrop-blur-md p-1.5 rounded-full select-none" aria-hidden="true">
                  {icon}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 justify-between">
                <div>
                  <h3 className="font-poppins text-base font-semibold text-near-black">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-dark-grey">
                    {desc}
                  </p>
                </div>
                <div className="mt-5">
                  <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${tagColor}`}>
                    {tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
