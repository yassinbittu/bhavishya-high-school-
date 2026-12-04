import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { testimonials } from '../data/programmes'

export default function TestimonialSlider() {
  const [i, setI] = useState(0)
  const n = testimonials.length
  const t = testimonials[i]
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div key={i} className="animate-fadeIn rounded-3xl bg-white p-8 shadow-lg ring-1 ring-navy/10 sm:p-12">
        <Quote className="mx-auto h-10 w-10 text-gold" />
        <p className="mt-5 text-lg leading-relaxed text-ink/80 sm:text-xl">{t.text}</p>
        <div className="mt-5 flex justify-center gap-1">{Array.from({ length: t.rating }).map((_, s) => <Star key={s} className="h-5 w-5 fill-gold text-gold" />)}</div>
        <p className="mt-3 font-heading font-bold text-navy">{t.name}</p>
        <p className="text-sm text-ink/60">Parent of a {t.cls} student</p>
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow ring-1 ring-navy/10 hover:bg-gold"><ChevronLeft /></button>
        <div className="flex gap-2">{testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? 'w-8 bg-royal' : 'w-2 bg-navy/25'}`} />)}</div>
        <button onClick={() => setI((i + 1) % n)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow ring-1 ring-navy/10 hover:bg-gold"><ChevronRight /></button>
      </div>
    </div>
  )
}
