import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { NZFlag } from '@/components/ui/NZFlag'

export function FounderProfile() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left — photo */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative group">
              {/* Image Frame Glow */}
              <div className="absolute inset-0 scale-105 rounded-2xl bg-orange/20 blur-xl transition-all duration-300 group-hover:scale-110" aria-hidden="true" />
              
              <div className="relative h-80 w-64 overflow-hidden rounded-2xl bg-surface-light shadow-lg md:h-[450px] md:w-[320px] border border-border">
                <Image
                  src="/images/founder-photo.jpg"
                  alt="Prakash Natarajan - Founder of NASL"
                  fill
                  priority
                  sizes="(max-width: 768px) 256px, 320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* NZ-Based badge */}
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-navy px-4 py-3 shadow-lg border border-white/10 flex items-center gap-2 animate-float-med">
                <NZFlag size="lg" />
                <div className="text-left">
                  <div className="font-poppins text-xs font-bold text-white leading-none">Auckland</div>
                  <div className="text-[10px] text-white/60 mt-0.5">Based Founder</div>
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

            <blockquote className="mt-6 border-l-4 border-orange pl-5 text-sm leading-relaxed text-dark-grey md:text-base italic">
              "My name is Prakash Natarajan, Founder of Natarajan Abroad Studies Limited — a registered education
              consultancy in New Zealand. I live in New Zealand and share real, up-to-date insights as an active
              YouTuber. What I offer is simple — honest guidance, current information, and a genuine commitment to
              finding the right path for you. No sugar-coating. No misleading advice. Just the truth about what it
              takes to study in New Zealand — and how to get there. Thinking of studying in New Zealand? Contact me
              today — I'll guide you to where you truly belong."
            </blockquote>

            {/* Key facts */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {([
                { icon: <NZFlag size="sm" />, label: 'Based in Auckland, NZ' },
                { icon: '🎓', label: 'Education specialist' },
                { icon: '▶️', label: 'Active YouTuber' },
                { icon: '✅', label: 'Registered consultancy' },
              ] as { icon: React.ReactNode; label: string }[]).map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 rounded-lg bg-surface-light px-3 py-2 border border-border">
                  <span className="flex-shrink-0 text-lg leading-none" aria-hidden="true">{icon}</span>
                  <span className="text-sm font-semibold text-near-black">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-white shadow-cta transition-all hover:bg-orange-dark hover:scale-[1.02]"
              >
                Contact Prakash
              </Link>
              <a
                href="https://wa.me/64000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border-2 border-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp transition-all hover:bg-whatsapp hover:text-white flex items-center gap-2"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp Prakash
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
