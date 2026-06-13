import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Natarajan Abroad Studies',
  description:
    'Meet Prakash Natarajan — NZ-based founder of Natarajan Abroad Studies Limited, dedicated to giving Indian students honest, clear guidance to study in New Zealand.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:px-6 lg:px-8">
        <p className="text-dark-grey">Full page coming soon — Sprint 3.</p>
      </section>
      <CTABand
        heading="Have questions? Prakash is here."
        subtext="Direct, honest answers — no middlemen."
        primaryLabel="Contact Prakash"
        primaryHref="/contact"
      />
    </>
  )
}
