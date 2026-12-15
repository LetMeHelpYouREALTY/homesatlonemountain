'use client'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex items-center gap-2 bg-luxury-navy text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-luxury-navy-light transition-colors"
    >
      Print or save as PDF
    </button>
  )
}
