import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import { BenefitsCards } from '@/components/why-nz/BenefitsCards'
import { WorkRightsSection } from '@/components/why-nz/WorkRightsSection'
import { PRPathway } from '@/components/why-nz/PRPathway'
import { ComparisonTable } from '@/components/why-nz/ComparisonTable'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Why Study in New Zealand — Work Rights, PR & Lifestyle | NASL',
  description:
    'Discover why New Zealand is the smart choice for Indian students — 3-year post-study work visa, spouse open work permit, clear PR pathway, and an outstanding lifestyle.',
}

export default function WhyNZPage() {
  return (
    <>
      <PageHero
        title="Why New Zealand?"
        breadcrumbs={[{ label: 'Why New Zealand' }]}
      />
      <BenefitsCards />
      <WorkRightsSection />
      <PRPathway />
      <ComparisonTable />
      <CTABand
        heading="Is New Zealand the Right Move for You?"
        subtext="Talk to Prakash for an honest assessment — no pressure, no commission."
        primaryLabel="Get Free Advice"
        primaryHref="/contact"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
