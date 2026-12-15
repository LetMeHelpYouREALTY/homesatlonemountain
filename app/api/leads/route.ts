import { NextRequest, NextResponse } from 'next/server'
import { sendLeadToFub } from '@/lib/fub'

const EVENT_TYPE_MAP: Record<string, 'General Inquiry' | 'Seller Inquiry'> = {
  buying: 'General Inquiry',
  selling: 'Seller Inquiry',
  both: 'General Inquiry',
}

const FAIL = 'Unable to send your request. Please try again or call 702-500-1955.'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message, propertyInterest = 'both', tags } = body ?? {}

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 })
    }

    const result = await sendLeadToFub({
      name,
      email,
      phone,
      message,
      tags,
      type: EVENT_TYPE_MAP[propertyInterest] || 'General Inquiry',
      page: request.headers.get('referer') || undefined,
    })

    if (!result.ok) {
      return NextResponse.json({ error: FAIL }, { status: result.configured ? 502 : 503 })
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Dr. Jan Duffy will contact you shortly.',
    })
  } catch (error) {
    console.error('Lead capture error:', error)
    return NextResponse.json({ error: FAIL }, { status: 500 })
  }
}
