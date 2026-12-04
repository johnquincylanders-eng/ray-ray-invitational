'use client'

export function PrintToolbar({ title }: { title: string }) {
  return (
    <div className="print:hidden sticky top-0 z-10 flex items-center justify-between gap-4 bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground">
      <a href="/" className="opacity-80 hover:opacity-100">
        ← Back to the weekend
      </a>
      <span className="hidden sm:inline">{title}</span>
      <button
        type="button"
        onClick={() => window.print()}
        className="rounded-sm bg-accent px-4 py-2 text-accent-foreground hover:opacity-90"
      >
        Print / Save as PDF
      </button>
    </div>
  )
}
