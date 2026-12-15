import { NextRequest, NextResponse } from 'next/server'
import { sendLeadToFub } from '@/lib/fub'

// Contact form submission endpoint. Sends the message to Follow Up Boss.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body ?? {}

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
    }

    const result = await sendLeadToFub({
      name,
      email,
      phone,
      message,
      tags: ['Contact Form'],
      page: request.headers.get('referer') || undefined,
    })

    if (!result.ok) {
      return NextResponse.json(
        { error: 'Unable to send your message. Please try again or call 702-500-1955.' },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you for contacting us. We will be in touch soon!',
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to submit contact form' }, { status: 500 })
  }
}
