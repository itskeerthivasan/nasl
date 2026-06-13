import { PageHero } from '@/components/layout/PageHero'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Natarajan Abroad Studies',
  description:
    'Get in touch with Prakash Natarajan. Send us a message, call, or chat on WhatsApp. We\'re based in Auckland, New Zealand.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:px-6 lg:px-8">
        <p className="text-dark-grey">Contact form coming soon — Sprint 3.</p>
      </section>
    </>
  )
}
