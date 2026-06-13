import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { StatsBar } from '@/components/home/StatsBar'
import { ServicesCards } from '@/components/home/ServicesCards'
import { AdmissionSteps } from '@/components/home/AdmissionSteps'
import { WhyPrakash } from '@/components/home/WhyPrakash'
import { CTABand } from '@/components/layout/CTABand'

export const metadata: Metadata = {
  title: 'Natarajan Abroad Studies | Study in New Zealand',
  description:
    'Expert New Zealand study abroad consultancy. NASL helps students navigate university admissions, visas, and settlement in New Zealand. Talk to Prakash today.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesCards />
      <AdmissionSteps />
      <WhyPrakash />
      <CTABand
        heading="Ready to Start Your New Zealand Journey?"
        subtext="Talk to Prakash for free — honest advice, clear next steps, no pressure."
        primaryLabel="Contact Us Today"
        primaryHref="/contact"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
