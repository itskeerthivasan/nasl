import Image from 'next/image'

const TESTIMONIALS = [
  {
    image: '/images/testimonials/student-ravi.jpg',
    name: 'Ravi S.',
    course: 'Master of IT — Auckland',
    text: 'Prakash guided me through every step — from shortlisting courses to getting my visa approved. Honest, no-pressure advice that actually worked.',
    stars: 5,
  },
  {
    image: '/images/testimonials/student-priya.jpg',
    name: 'Priya K.',
    course: 'Postgrad Diploma — Wellington',
    text: 'I was confused about which level to apply for. One call with Prakash cleared everything. His guidance is straightforward and genuinely in your best interest.',
    stars: 5,
  },
  {
    image: '/images/testimonials/student-arjun.jpg',
    name: 'Arjun M.',
    course: 'Bachelor of Engineering — Christchurch',
    text: 'NASL helped me understand the real costs — visa fees, living expenses, everything. No hidden surprises. I landed in NZ fully prepared.',
    stars: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-yellow-400">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-orange">
            Success Stories
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Students Who Made It to{' '}
            <span className="text-orange">New Zealand</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-dark-grey md:text-base">
            Real stories from students Prakash guided — from their first enquiry to landing in New Zealand.
          </p>

          {/* Placeholder notice — remove before launch */}
          <div className="mx-auto mt-3 max-w-sm rounded-lg border border-yellow-200 bg-yellow-50 px-4 py-2 text-xs text-yellow-700">
            ⚠️ Placeholder testimonials — replace with real student content from client
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map(({ image, name, course, text, stars }) => (
            <div
              key={name}
              className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.07)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.11)] animate-fade-in"
            >
              {/* Stars */}
              <StarRating count={stars} />

              {/* Quote */}
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-dark-grey italic">
                "{text}"
              </blockquote>

              {/* Author */}
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-orange/20">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-near-black">{name}</div>
                  <div className="text-xs text-mid-grey">{course}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
