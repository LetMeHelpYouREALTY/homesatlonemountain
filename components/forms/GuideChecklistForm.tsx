'use client'

import { useState } from 'react'
import Link from 'next/link'

const TIMELINES = ['Within 3 months', '3 to 6 months', '6 to 12 months', 'Just researching']

export function GuideChecklistForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [timeline, setTimeline] = useState(TIMELINES[3])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          message: `Asked for the printable Lone Mountain buyer checklist. Timeline: ${timeline}.`,
          propertyInterest: 'buying',
          tags: ['Guide - Lone Mountain Buyer Checklist'],
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-lg border border-luxury-gold/40 bg-white p-6 text-center">
        <h3 className="text-xl font-bold text-luxury-navy">Your checklist is ready</h3>
        <p className="mt-2 text-luxury-charcoal">
          Open it, then print it or save it as a PDF. Dr. Jan will follow up with you personally.
        </p>
        <Link
          href="/buyers/checklist"
          className="mt-4 inline-flex items-center gap-2 bg-luxury-navy text-white px-6 py-3 rounded-lg font-semibold hover:bg-luxury-navy-light transition-colors"
        >
          Open the printable checklist
        </Link>
      </div>
    )
  }

  const input =
    'w-full px-4 py-3 rounded-lg border border-luxury-stone bg-white text-luxury-navy focus:outline-none focus:ring-2 focus:ring-luxury-gold'

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="gc-name" className="mb-1 block text-sm font-medium text-luxury-navy">Name *</label>
        <input id="gc-name" required value={name} onChange={(e) => setName(e.target.value)} className={input} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="gc-email" className="mb-1 block text-sm font-medium text-luxury-navy">Email *</label>
        <input id="gc-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="gc-phone" className="mb-1 block text-sm font-medium text-luxury-navy">Phone (optional)</label>
        <input id="gc-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="gc-timeline" className="mb-1 block text-sm font-medium text-luxury-navy">When are you hoping to move?</label>
        <select id="gc-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={input}>
          {TIMELINES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        {status === 'error' && (
          <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            That didn&apos;t go through. Please try again or call{' '}
            <a href="tel:+17025001955" className="font-semibold underline">702-500-1955</a>.
          </p>
        )}
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-2 bg-luxury-navy text-white px-6 py-3 rounded-lg font-semibold hover:bg-luxury-navy-light transition-colors disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Get the printable checklist'}
        </button>
        <p className="mt-2 text-xs text-luxury-charcoal">
          Dr. Jan may email or call you about your move. No spam, and you can opt out anytime.
        </p>
      </div>
    </form>
  )
}
