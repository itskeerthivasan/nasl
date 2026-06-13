import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Why New Zealand | Natarajan Abroad Studies',
  description:
    'Work rights, PR pathways, world-class universities, and quality of life — discover why New Zealand is the smart choice for Indian students.',
}

export default function WhyNZPage() {
  return (
    <>
      <PageHero
        title="Why New Zealand?"
        breadcrumbs={[{ label: 'Why New Zealand' }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:px-6 lg:px-8">
        <p className="text-dark-grey">Full page coming soon — Sprint 2.</p>
      </section>
      <CTABand
        heading="New Zealand could be your future."
        subtext="Let Prakash show you why it's worth it."
        primaryLabel="Get Free Advice"
        primaryHref="/contact"
      />
    </>
  )
}
