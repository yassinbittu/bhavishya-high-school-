import { GraduationCap } from 'lucide-react'
import { IMG, imgSrc } from '../data/images'

// Shows the real photo when available; otherwise a branded icon panel (never placeholder text).
export default function Visual({ k, icon: Icon = GraduationCap, eager = false, pos = 'object-center', className = '' }) {
  const m = IMG[k]
  if (m?.available) {
    return (
      <img
        src={imgSrc(k)}
        alt={m.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${pos} ${className}`}
      />
    )
  }
  return (
    <div role="img" aria-label={m?.alt || 'Bhavishya High School'} className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy via-[#173d63] to-royal">
      <Icon className="h-14 w-14 text-gold/80" strokeWidth={1.4} />
    </div>
  )
}
