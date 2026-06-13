'use client'

import { useActionState } from 'react'
import { submitLead, type LeadActionState } from '@/actions/submitLead'

const COURSES = [
  'Information Technology (IT)',
  'Business & Management',
  'Engineering',
  'Healthcare & Nursing',
  'Data Science & Analytics',
  'Hospitality & Tourism',
  'Food Science & Technology',
  'Teaching',
  'Other / Not sure yet',
]

const inputClass =
  'w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-near-black placeholder-mid-grey transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15'

const labelClass = 'block font-inter text-xs font-semibold uppercase tracking-wide text-dark-grey mb-1.5'

export function ContactForm() {
  const [state, formAction, isPending] = useActionState<LeadActionState, FormData>(submitLead, null)

  if (state?.success) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-green/30 bg-green/5 px-8 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green text-3xl text-white">
          ✓
        </div>
        <h3 className="mt-5 font-poppins text-xl font-bold text-near-black">Message Sent!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-dark-grey">
          Thank you! Prakash will be in touch with you soon. For a faster response, you can also{' '}
          <a
            href="https://wa.me/64000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-whatsapp underline"
          >
            chat on WhatsApp
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state && !state.success && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Arjun Kumar"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number <span className="text-mid-grey font-normal normal-case">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="course" className={labelClass}>
            Course of Interest <span className="text-mid-grey font-normal normal-case">(optional)</span>
          </label>
          <select id="course" name="course" className={inputClass}>
            <option value="">Select a course…</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell Prakash about your study goals, current qualifications, and any questions you have…"
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-orange py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(249,115,22,0.4)] transition-all hover:bg-orange-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Sending…' : 'Send Message →'}
      </button>

      <p className="text-center text-xs text-mid-grey">
        Your details are saved securely and never shared. We'll respond within 24 hours.
      </p>
    </form>
  )
}
