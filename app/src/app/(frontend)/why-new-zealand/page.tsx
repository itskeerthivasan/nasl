import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import { BenefitsCards } from '@/components/why-nz/BenefitsCards'
import { WorkRightsSection } from '@/components/why-nz/WorkRightsSection'
import { PRPathway } from '@/components/why-nz/PRPathway'
import { ComparisonTable } from '@/components/why-nz/ComparisonTable'
import { QSRankings } from '@/components/why-nz/QSRankings'
import { StudentLifeGrid } from '@/components/why-nz/StudentLifeGrid'
import type { Metadata } from 'next'

const PAGE_URL = 'https://www.natarajanabroad.co.nz/why-new-zealand'

export const metadata: Metadata = {
  title: 'Why Study in New Zealand — Work Rights, PR & Lifestyle | NASL',
  description:
    'Discover why New Zealand is the smart choice for Indian students — 3-year post-study work visa, spouse open work permit, clear PR pathway, and an outstanding lifestyle.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Why Study in New Zealand — Work Rights, PR & Lifestyle | NASL',
    description:
      '3-year post-study work visa, spouse open work permit, PR pathway, and world-class education. New Zealand delivers it all.',
    url: PAGE_URL,
    siteName: 'Natarajan Abroad Studies',
    locale: 'en_NZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Why Study in New Zealand | NASL',
    description: '3yr work visa, spouse permit, PR pathway — why Indian students choose New Zealand.',
  },
}

export default function WhyNZPage() {
  return (
    <>
      <PageHero
        badge="Why Choose New Zealand"
        title="Why New Zealand"
        titleHighlight="Stands Apart"
        subtitle="World-class education, open work rights, a clear PR pathway, and a welcoming lifestyle — New Zealand delivers it all."
        stats={[
          { value: '3 Years', label: 'Post-Study Work Visa' },
          { value: '20 hrs', label: 'Part-Time Work Rights' },
          { value: 'Open', label: 'Spouse Work Permit' },
          { value: 'PR', label: 'Clear Residency Pathway' },
          { value: '#1', label: 'Safety & Quality of Life' },
          { value: 'NZQA', label: 'Globally Recognised Quals' },
        ]}
        breadcrumbs={[{ label: 'Why New Zealand' }]}
        bgImage="/images/hero-why-nz.png"
      />
      <BenefitsCards />
      <WorkRightsSection />
      <PRPathway />
      <QSRankings />
      <StudentLifeGrid />
      <ComparisonTable />
      <CTABand
        heading="Is New Zealand the Right Move for You?"
        subtext="Talk to Prakash for an honest assessment — no pressure, no commission."
        primaryLabel="Get Free Advice"
        primaryHref="/contact-us"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
