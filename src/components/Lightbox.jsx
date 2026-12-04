import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { IMG, imgSrc } from '../data/images'

export default function Lightbox({ keys, index, onClose, onChange }) {
  const n = keys.length
  const prev = () => onChange((index - 1 + n) % n)
  const next = () => onChange((index + 1) % n)
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next() }
    window.addEventListener('keydown', h); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = '' }
  })
  if (index == null) return null
  const k = keys[index]
  return (
    <div className="fixed inset-0 z-[60] flex animate-fadeIn flex-col bg-navy/95 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <div className="flex items-center justify-between text-white">
        <p className="font-heading font-bold">{IMG[k].title} <span className="ml-2 text-sm font-normal text-white/60">{index + 1} / {n}</span></p>
        <button onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-navy"><X /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <img key={k} src={imgSrc(k)} alt={IMG[k].alt} className="max-h-full max-w-full animate-fadeIn rounded-xl object-contain" />
        {n > 1 && <>
          <button onClick={prev} aria-label="Previous photo" className="absolute left-0 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-navy hover:bg-gold sm:left-2"><ChevronLeft /></button>
          <button onClick={next} aria-label="Next photo" className="absolute right-0 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-navy hover:bg-gold sm:right-2"><ChevronRight /></button>
        </>}
      </div>
    </div>
  )
}
