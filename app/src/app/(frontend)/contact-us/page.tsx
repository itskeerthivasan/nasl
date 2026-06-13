import { PageHero } from '@/components/layout/PageHero'
import { ContactForm } from '@/components/contact/ContactForm'
import { ContactInfo } from '@/components/contact/ContactInfo'
import { MapEmbed } from '@/components/contact/MapEmbed'
import type { Metadata } from 'next'

const PAGE_URL = 'https://www.natarajanabroad.co.nz/contact-us'

export const metadata: Metadata = {
  title: 'Contact Prakash Natarajan | Natarajan Abroad Studies',
  description:
    'Get in touch with Prakash Natarajan for honest, personalised guidance on studying in New Zealand. Send a message, call, or chat on WhatsApp.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Contact Natarajan Abroad Studies',
    description:
      'Free consultation with Prakash Natarajan. Send a message or chat on WhatsApp — response within 24 hours.',
    url: PAGE_URL,
    siteName: 'Natarajan Abroad Studies',
    locale: 'en_NZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact NASL | Free NZ Study Consultation',
    description: 'Free consultation — response within 24 hours. WhatsApp or contact form.',
  },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="Let's Start Your"
        titleHighlight="NZ Journey"
        subtitle="Free consultation, no pressure. Send a message, book a call, or jump straight to WhatsApp — Prakash responds within 24 hours."
        stats={[
          { value: 'Free', label: 'Initial Consultation' },
          { value: '24 hrs', label: 'Response Guarantee' },
          { value: 'WhatsApp', label: 'Instant Chat Support' },
          { value: 'Auckland', label: 'NZ Office' },
        ]}
        breadcrumbs={[{ label: 'Contact Us' }]}
        bgImage="/images/hero-contact.png"
      />

      {/* Form + Info panel */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
          <div className="mb-10 text-center">
            <span className="font-inter text-xs font-bold uppercase tracking-widest text-orange">
              Get in Touch
            </span>
            <h2 className="mt-2 font-poppins text-3xl font-bold text-near-black md:text-4xl">
              Let's Start Your NZ Journey
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-dark-grey md:text-base">
              Fill in the form and Prakash will get back to you within 24 hours. Or jump straight to WhatsApp for a faster response.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Form — 2/3 width */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            {/* Info panel — 1/3 width */}
            <div>
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      <MapEmbed />
    </>
  )
}
