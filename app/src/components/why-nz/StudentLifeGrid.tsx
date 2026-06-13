import Image from 'next/image'

const LIFE_CARDS = [
  {
    image: '/images/life/campus-life.jpg',
    emoji: '🏫',
    title: 'Campus Life',
    desc: 'Vibrant, multicultural campuses with world-class facilities — libraries, labs, sports complexes, and student hubs.',
  },
  {
    image: '/images/life/nature-adventure.jpg',
    emoji: '🏔️',
    title: 'Nature & Adventure',
    desc: "Hiking, beaches, geothermal parks — New Zealand's stunning landscape is right on your doorstep.",
  },
  {
    image: '/images/life/city-living.jpg',
    emoji: '🏙️',
    title: 'City Living',
    desc: "Auckland and Wellington offer safe, clean, cosmopolitan living — rated among the world's most liveable cities.",
  },
  {
    image: '/images/life/global-community.jpg',
    emoji: '🌏',
    title: 'Global Community',
    desc: 'Study alongside students from 100+ countries in one of the most welcoming, inclusive societies in the world.',
  },
]

export function StudentLifeGrid() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Life in New Zealand
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            More Than a Degree —{' '}
            <span className="text-orange">A Life Well Lived</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-dark-grey md:text-base">
            New Zealand offers a lifestyle that complements your studies — safe cities, stunning nature, and a welcoming culture for international students.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LIFE_CARDS.map(({ image, emoji, title, desc }) => (
            <div
              key={title}
              className="group overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_16px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.14)]"
            >
              {/* Card Image */}
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 via-near-black/20 to-transparent" />
                <span className="absolute bottom-3 right-3 text-2xl bg-white/20 backdrop-blur-md p-1.5 rounded-full select-none" aria-hidden="true">
                  {emoji}
                </span>
              </div>

              {/* Text */}
              <div className="p-4">
                <h3 className="font-poppins text-base font-semibold text-near-black">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-dark-grey">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
