import { Metadata } from 'next'
import { PrintButton } from '@/components/PrintButton'
import { agentInfo } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Printable Lone Mountain Buyer Checklist | Dr. Jan Duffy',
  description: 'A one-page checklist for buying a home in Lone Mountain, Northwest Las Vegas, from pre-approval to closing day.',
  robots: { index: false, follow: true },
}

const sections = [
  {
    title: 'Before you tour',
    items: [
      'Set your monthly comfort number: payment, HOA dues, insurance and utilities together.',
      'Gather pay stubs, W-2s or tax returns, recent bank statements and a photo ID for your lender.',
      'Get a pre-approval letter so sellers take your offer seriously.',
      'Read and sign a written buyer agreement. It spells out what I do for you and how I am paid. Ask any question before you sign.',
    ],
  },
  {
    title: 'While you look',
    items: [
      'Split your list into must-haves and nice-to-haves (single story, garage size, lot size, pool).',
      'Ask for the HOA rules, dues and any planned assessments for each home.',
      'Drive the commute at rush hour from the home to work.',
      'Read the Nevada Seller’s Real Property Disclosure for every home you like.',
    ],
  },
  {
    title: 'Making an offer',
    items: [
      'Review recent nearby sales with me before you pick a price.',
      'Decide your earnest money amount and closing date.',
      'Choose how many days you need for inspections and loan approval.',
    ],
  },
  {
    title: 'Under contract to closing',
    items: [
      'Book the home inspection right away. Ask about roof, A/C and sewer line checks.',
      'Lock your interest rate with your lender.',
      'Get homeowners insurance quotes early.',
      'Before you wire any money, call the title company at a number you already trust. Never use wiring instructions sent by email.',
      'Do a final walk-through, then sign and get your keys.',
    ],
  },
]

export default function BuyerChecklistPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 print:py-0">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-luxury-navy">Lone Mountain Buyer Checklist</h1>
          <p className="mt-2 text-luxury-charcoal">From pre-approval to keys, one step at a time.</p>
        </div>
        <PrintButton />
      </div>

      {sections.map((s) => (
        <section key={s.title} className="mb-8 break-inside-avoid">
          <h2 className="text-xl font-bold text-luxury-navy mb-3">{s.title}</h2>
          <ul className="space-y-2">
            {s.items.map((item) => (
              <li key={item} className="flex gap-3 text-luxury-charcoal">
                <span aria-hidden="true" className="mt-1 h-4 w-4 flex-none rounded border-2 border-luxury-navy" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="mt-10 border-t border-luxury-stone pt-6 text-sm text-luxury-charcoal">
        <p className="font-semibold text-luxury-navy">Questions? Call or text {agentInfo.name} at {agentInfo.phone}.</p>
        <p className="mt-1">
          {agentInfo.title}, {agentInfo.brokerage}. License {agentInfo.license}. Equal Housing Opportunity.
        </p>
      </div>
    </div>
  )
}
