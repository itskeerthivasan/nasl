import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import { NZQFSection } from '@/components/study-in-nz/NZQFSection'
import { CourseLevelsTable } from '@/components/study-in-nz/CourseLevelsTable'
import { CoursesFeesTable } from '@/components/study-in-nz/CoursesFeesTable'
import { AdmissionProcessFull } from '@/components/study-in-nz/AdmissionProcessFull'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Study in New Zealand — Courses, Fees & Admission | NASL',
  description:
    'Explore courses, fees, NZQF levels, and the step-by-step admission process for studying in New Zealand. NASL guides Indian students from application to visa.',
}

export default function StudyInNZPage() {
  return (
    <>
      <PageHero
        title="Study in New Zealand"
        breadcrumbs={[{ label: 'Study in NZ' }]}
      />
      <NZQFSection />
      <CourseLevelsTable />
      <CoursesFeesTable />
      <AdmissionProcessFull />
      <CTABand
        heading="Ready to Start Your Application?"
        subtext="Prakash will guide you from course selection to your student visa — one step at a time."
        primaryLabel="Contact Us Today"
        primaryHref="/contact"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
