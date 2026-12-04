import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data/programmes'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((f, n) => {
        const on = open === n
        return (
          <div key={f.q} className={`overflow-hidden rounded-2xl border bg-white transition ${on ? 'border-gold shadow-md' : 'border-navy/10'}`}>
            <h3>
              <button onClick={() => setOpen(on ? -1 : n)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading font-bold text-navy">
                {f.q}<Plus className={`h-5 w-5 shrink-0 text-royal transition-transform ${on ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <div className={`grid transition-all duration-300 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <p className="overflow-hidden px-5 text-ink/75"><span className="block pb-5">{f.a}</span></p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
