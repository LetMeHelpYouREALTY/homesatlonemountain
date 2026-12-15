import { NextRequest, NextResponse } from 'next/server'
import { sendLeadToFub } from '@/lib/fub'

// Lead capture endpoint for buyer, seller and home value requests.
const TYPE: Record<string, 'General Inquiry' | 'Seller Inquiry'> = {
  buyer: 'General Inquiry',
  seller: 'Seller Inquiry',
  valuation: 'Seller Inquiry',
  general: 'General Inquiry',
}
const TAG: Record<string, string> = {
  buyer: 'Buyer Inquiry',
  seller: 'Seller Inquiry',
  valuation: 'Home Value Request',
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, leadType = 'general', propertyAddress, message } = body ?? {}

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const result = await sendLeadToFub({
      name,
      email,
      phone,
      message: [message, propertyAddress && `Property: ${propertyAddress}`].filter(Boolean).join('\n'),
      type: TYPE[leadType] || 'General Inquiry',
      tags: TAG[leadType] ? [TAG[leadType]] : [],
      page: request.headers.get('referer') || undefined,
    })

    if (!result.ok) {
      return NextResponse.json(
        { error: 'Unable to send your request. Please try again or call 702-500-1955.' },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Dr. Jan Duffy will contact you shortly.',
    })
  } catch (error) {
    console.error('Lead capture error:', error)
    return NextResponse.json({ error: 'Failed to capture lead' }, { status: 500 })
  }
}
