// Sends a website lead to Follow Up Boss as an event (POST /v1/events),
// FUB's supported way to add website leads. Used by every form on this site.

const FUB_EVENTS_URL = 'https://api.followupboss.com/v1/events'
const SYSTEM = 'homesatlonemountain.com'

// Only these tags can be set from the browser, so a form can't add
// arbitrary tags to a contact.
export const ALLOWED_FORM_TAGS = [
  'Guide - Lone Mountain Buyer Checklist',
  'Contact Form',
  'Buyer Inquiry',
  'Seller Inquiry',
  'Home Value Request',
] as const

export type FubLead = {
  name?: string
  email?: string
  phone?: string
  message?: string
  type?: 'General Inquiry' | 'Seller Inquiry' | 'Property Inquiry' | 'Registration'
  tags?: unknown
  source?: string
  page?: string
}

export type FubResult = { ok: boolean; status: number; configured: boolean }

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export function cleanTags(tags: unknown): string[] {
  if (!Array.isArray(tags)) return []
  return tags.filter((t): t is string =>
    typeof t === 'string' && (ALLOWED_FORM_TAGS as readonly string[]).includes(t)
  )
}

export async function sendLeadToFub(lead: FubLead): Promise<FubResult> {
  const apiKey = process.env.FUB_API_KEY || process.env.FOLLOW_UP_BOSS_API_KEY
  if (!apiKey) {
    console.error('[fub] FUB_API_KEY is not set; lead not sent')
    return { ok: false, status: 503, configured: false }
  }

  const name = text(lead.name, 120)
  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean)
  const email = text(lead.email, 200)
  const phone = text(lead.phone, 40).replace(/[^\d+]/g, '')
  const message = text(lead.message, 2000)
  const page = text(lead.page, 300)

  const payload = {
    source: SYSTEM,
    system: SYSTEM,
    type: lead.type || 'General Inquiry',
    message: message || 'Website form submission',
    ...(page && { description: `Page: ${page}` }),
    person: {
      ...(firstName && { firstName }),
      ...(rest.length > 0 && { lastName: rest.join(' ') }),
      ...(email && { emails: [{ value: email }] }),
      ...(phone && { phones: [{ value: phone }] }),
      tags: ['Website Lead', SYSTEM, ...cleanTags(lead.tags)],
    },
  }

  const res = await fetch(FUB_EVENTS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    console.error('[fub] lead not accepted:', res.status, (await res.text()).slice(0, 300))
  }
  // 204 = FUB accepted it but the lead flow for this source is archived.
  return { ok: res.ok, status: res.status, configured: true }
}
