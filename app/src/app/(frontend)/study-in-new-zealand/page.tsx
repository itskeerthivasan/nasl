import { PageHero } from '@/components/layout/PageHero'
import { CTABand } from '@/components/layout/CTABand'
import { NZQFSection } from '@/components/study-in-nz/NZQFSection'
import { CourseLevelsTable } from '@/components/study-in-nz/CourseLevelsTable'
import { CoursesFeesTable } from '@/components/study-in-nz/CoursesFeesTable'
import { AdmissionProcessFull } from '@/components/study-in-nz/AdmissionProcessFull'
import type { Metadata } from 'next'

const PAGE_URL = 'https://www.natarajanabroad.co.nz/study-in-new-zealand'

export const metadata: Metadata = {
  title: 'Study in New Zealand — Courses, Fees & Admission | NASL',
  description:
    'Explore courses, fees, NZQF levels, and the step-by-step admission process for studying in New Zealand. NASL guides Indian students from application to visa.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Study in New Zealand — Courses, Fees & Admission | NASL',
    description:
      'Explore courses, fees, NZQF levels, and the step-by-step admission process for studying in New Zealand.',
    url: PAGE_URL,
    siteName: 'Natarajan Abroad Studies',
    locale: 'en_NZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study in New Zealand — Courses, Fees & Admission | NASL',
    description: 'NZQF levels, course fees, admission steps, and visa guide for Indian students.',
  },
}

export default function StudyInNZPage() {
  return (
    <>
      <PageHero
        badge="NZ Education Guide"
        title="Study in"
        titleHighlight="New Zealand"
        subtitle="Everything you need — NZQF levels, course fees, admission steps, and your student visa. One place, zero confusion."
        stats={[
          { value: 'NZD 850', label: 'Student Visa Fee' },
          { value: '3 Years', label: 'Post-Study Work Visa' },
          { value: '20 hrs', label: 'Part-Time Work Allowed' },
          { value: 'L7–L9', label: 'NASL Focus Levels' },
          { value: '8 Fields', label: 'Course Areas We Cover' },
          { value: '100%', label: 'Honest Guidance' },
        ]}
        breadcrumbs={[{ label: 'Study in NZ' }]}
        bgImage="/images/hero-study-nz.png"
      />
      <NZQFSection />
      <CourseLevelsTable />
      <CoursesFeesTable />
      <AdmissionProcessFull />
      <CTABand
        heading="Ready to Start Your Application?"
        subtext="Prakash will guide you from course selection to your student visa — one step at a time."
        primaryLabel="Contact Us Today"
        primaryHref="/contact-us"
        secondaryLabel="Chat on WhatsApp"
        secondaryHref="https://wa.me/64000000000"
      />
    </>
  )
}
