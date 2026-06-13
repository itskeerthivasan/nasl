'use server'

export type LeadActionState =
  | { success: true }
  | { success: false; error: string }
  | null

export async function submitLead(
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const name = (formData.get('name') as string | null)?.trim() ?? ''
  const email = (formData.get('email') as string | null)?.trim() ?? ''
  const phone = (formData.get('phone') as string | null)?.trim() ?? ''
  const course = (formData.get('course') as string | null)?.trim() ?? ''
  const message = (formData.get('message') as string | null)?.trim() ?? ''

  if (!name || !email || !message) {
    return { success: false, error: 'Please fill in all required fields.' }
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRe.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' }
  }

  // If no database is configured, log the lead and return success.
  // Leads will be captured properly once DATABASE_URI is set.
  if (!process.env.DATABASE_URI) {
    console.log('[submitLead] No DATABASE_URI — lead logged only:', { name, email, phone, course, message })
    return { success: true }
  }

  try {
    const { getPayload } = await import('payload')
    const { default: config } = await import('@payload-config')
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'leads',
      data: { name, email, phone: phone || undefined, course: course || undefined, message },
    })
    return { success: true }
  } catch (err) {
    console.error('[submitLead]', err)
    return { success: false, error: 'Something went wrong. Please try again or contact us on WhatsApp.' }
  }
}
