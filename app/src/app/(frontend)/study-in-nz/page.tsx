import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Study in New Zealand | Natarajan Abroad Studies',
  description:
    'Discover New Zealand university courses, fees, NZQF levels, and the step-by-step admission process. NASL guides you from application to visa.',
}

export default function StudyInNZPage() {
  return (
    <>
      <PageHero
        title="Study in New Zealand"
        breadcrumbs={[{ label: 'Study in NZ' }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:px-6 lg:px-8">
        <p className="text-dark-grey">Full page coming soon — Sprint 2.</p>
      </section>
      <CTABand
        heading="Ready to study in New Zealand?"
        subtext="Talk to Prakash for honest, personalised guidance."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
