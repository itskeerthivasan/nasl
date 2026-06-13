import Link from 'next/link'

export function FounderProfile() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left — photo */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              {/* Photo placeholder — replace src with /images/founder-prakash.webp when received */}
              <div className="flex h-80 w-64 items-center justify-center overflow-hidden rounded-2xl bg-surface-light shadow-lg md:h-96 md:w-72">
                <div className="text-center text-mid-grey">
                  <div className="text-6xl">👤</div>
                  <p className="mt-3 text-sm">Founder photo<br />coming soon</p>
                </div>
              </div>
              {/* NZ-Based badge */}
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-navy px-4 py-2 shadow-lg">
                <div className="text-center">
                  <div className="text-xl">🇳🇿</div>
                  <div className="mt-0.5 font-poppins text-xs font-bold text-white">NZ-Based</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — bio */}
          <div>
            <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
              Meet the Founder
            </span>
            <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
              Prakash Natarajan
            </h2>
            <p className="mt-1 text-base font-medium text-orange">
              Founder, Natarajan Abroad Studies Limited
            </p>

            <blockquote className="mt-6 border-l-4 border-orange pl-5 text-sm leading-relaxed text-dark-grey md:text-base">
              "My name is Prakash Natarajan, Founder of Natarajan Abroad Studies Limited — a registered education
              consultancy in New Zealand. I live in New Zealand and share real, up-to-date insights as an active
              YouTuber. What I offer is simple — honest guidance, current information, and a genuine commitment to
              finding the right path for you. No sugar-coating. No misleading advice. Just the truth about what it
              takes to study in New Zealand — and how to get there. Thinking of studying in New Zealand? Contact me
              today — I'll guide you to where you truly belong."
            </blockquote>

            {/* Key facts */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { icon: '🇳🇿', label: 'Based in Auckland, NZ' },
                { icon: '🎓', label: 'Education specialist' },
                { icon: '▶️', label: 'Active YouTuber' },
                { icon: '✅', label: 'Registered consultancy' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 rounded-lg bg-surface-light px-3 py-2">
                  <span className="text-lg" aria-hidden="true">{icon}</span>
                  <span className="text-sm font-medium text-near-black">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(249,115,22,0.4)] transition-all hover:bg-orange-dark"
              >
                Contact Prakash
              </Link>
              <a
                href="https://wa.me/64000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border-2 border-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp transition-all hover:bg-whatsapp hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
