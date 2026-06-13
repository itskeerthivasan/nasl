import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { StatsBar } from '@/components/home/StatsBar'
import { ServicesCards } from '@/components/home/ServicesCards'
import { AdmissionSteps } from '@/components/home/AdmissionSteps'
import { WhyPrakash } from '@/components/home/WhyPrakash'
import { CTABand } from '@/components/layout/CTABand'
import { YouTubeSection } from '@/components/home/YouTubeSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'

const SITE_URL = 'https://www.natarajanabroad.co.nz'

export const metadata: Metadata = {
  title: 'Natarajan Abroad Studies | Study in New Zealand',
  description:
    'Expert New Zealand study abroad consultancy. NASL helps students navigate university admissions, visas, and settlement in New Zealand. Talk to Prakash today.',
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'Natarajan Abroad Studies | Study in New Zealand',
    description:
      'Expert NZ study abroad consultancy. Honest guidance from an NZ-based founder. Navigate admissions, visas, and settlement — talk to Prakash today.',
    url: SITE_URL,
    siteName: 'Natarajan Abroad Studies',
    locale: 'en_NZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Natarajan Abroad Studies | Study in New Zealand',
    description: 'Expert NZ study abroad consultancy. Honest guidance from an NZ-based founder.',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesCards />
      <AdmissionSteps />
      <WhyPrakash />
      <TestimonialsSection />
      <YouTubeSection />
      <CTABand
        heading="Ready to Start Your New Zealand Journey?"
        subtext="Talk to Prakash for free — honest advice, clear next steps, no pressure."
        primaryLabel="Contact Us Today"
        primaryHref="/contact-us"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
