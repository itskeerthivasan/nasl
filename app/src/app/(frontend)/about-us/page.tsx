import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import { FounderProfile } from '@/components/about/FounderProfile'
import { CompanyCredibility } from '@/components/about/CompanyCredibility'
import { YouTubeSection } from '@/components/home/YouTubeSection'
import type { Metadata } from 'next'

const PAGE_URL = 'https://www.natarajanabroad.co.nz/about-us'

export const metadata: Metadata = {
  title: 'About Prakash Natarajan — Founder of NASL | Natarajan Abroad Studies',
  description:
    'Meet Prakash Natarajan, NZ-based founder of Natarajan Abroad Studies Limited. Honest, direct guidance for Indian students who want to study in New Zealand.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'About Prakash Natarajan — Founder of NASL',
    description:
      'NZ-based founder who made the journey himself. Honest guidance, no commissions — NASL was built to give students the truth about studying in New Zealand.',
    url: PAGE_URL,
    siteName: 'Natarajan Abroad Studies',
    locale: 'en_NZ',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Prakash Natarajan | NASL',
    description: 'NZ-based founder. Honest guidance, zero commission pressure.',
  },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About NASL"
        title="The Consultant Who"
        titleHighlight="Made the Journey"
        subtitle="Prakash Natarajan moved to New Zealand himself. NASL was built to give Indian students the honest, practical guidance no one gave him."
        stats={[
          { value: 'Auckland', label: 'NZ-Based Office' },
          { value: 'Co. 9407052', label: 'NZ Registered Company' },
          { value: '500+', label: 'Students Guided' },
          { value: 'Zero', label: 'Commission Pressure' },
          { value: 'Direct', label: 'Founder Access' },
          { value: '2026', label: 'Est. New Zealand' },
        ]}
        breadcrumbs={[{ label: 'About Us' }]}
        bgImage="/images/hero-about.png"
      />
      <FounderProfile />
      <CompanyCredibility />
      <YouTubeSection />
      <CTABand
        heading="Ready to Talk to Prakash?"
        subtext="Direct advice from the founder — no agents, no call centres, no nonsense."
        primaryLabel="Contact Us"
        primaryHref="/contact-us"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
