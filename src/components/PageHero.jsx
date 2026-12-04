import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Visual from './Visual'

export default function PageHero({ title, sub, img = 'campus' }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div className="absolute inset-0 -z-10 opacity-25"><Visual k={img} pos="object-top" eager /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/60" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1 text-sm text-white/70">
          <Link to="/" className="hover:text-gold">Home</Link><ChevronRight className="h-4 w-4" /><span className="text-gold">{title}</span>
        </nav>
        <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-white/80">{sub}</p>}
      </div>
    </section>
  )
}
