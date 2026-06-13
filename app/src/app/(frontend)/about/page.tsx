import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import { FounderProfile } from '@/components/about/FounderProfile'
import { CompanyCredibility } from '@/components/about/CompanyCredibility'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Prakash Natarajan — Founder of NASL | Natarajan Abroad Studies',
  description:
    'Meet Prakash Natarajan, NZ-based founder of Natarajan Abroad Studies Limited. Honest, direct guidance for Indian students who want to study in New Zealand.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <FounderProfile />
      <CompanyCredibility />
      <CTABand
        heading="Ready to Talk to Prakash?"
        subtext="Direct advice from the founder — no agents, no call centres, no nonsense."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
