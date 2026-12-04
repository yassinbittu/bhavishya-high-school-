import { Link } from 'react-router-dom'
import { Instagram, MapPin, Phone, Mail } from 'lucide-react'
import { site } from '../data/site'
import { navItems } from '../data/navigation'
import Visual from './Visual'

export default function Footer() {
  const h = 'mb-4 font-heading font-bold text-gold'
  const l = 'block py-1 text-white/70 transition hover:text-white'
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="block h-14 w-14 overflow-hidden rounded-full bg-white"><Visual k="logo" className="object-contain p-0.5" /></span>
            <div><p className="font-heading font-extrabold">{site.name}</p><p className="text-sm text-gold">{site.tagline}</p></div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">An English medium school in Hanamkonda, established in {site.established}, serving students from Nursery to Class 10.</p>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="mt-5 inline-grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-navy"><Instagram className="h-5 w-5" /></a>
        </div>
        <div><h3 className={h}>Quick Links</h3>{navItems.map((n) => <Link key={n.to} to={n.to} className={l}>{n.label}</Link>)}</div>
        <div><h3 className={h}>Academic Programmes</h3>
          {['Nursery & Play School', 'Primary Education', 'Secondary Education', 'IIT Foundation', 'JEE Foundation', 'NEET Foundation', 'Medical Foundation', 'Olympiad Preparation', 'Spell Bee'].map((t) => <Link key={t} to={t.includes('Foundation') || t.includes('Olympiad') || t.includes('Spell') ? '/iit-medical-foundation' : '/academics'} className={l}>{t}</Link>)}</div>
        <div className="space-y-3 text-sm text-white/75">
          <h3 className={h}>Contact</h3>
          <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{site.address}</p>
          <div className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><div>{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-white">{p.label}</a>)}</div></div>
          <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{site.email}</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-white/60 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {site.name}, Hanamkonda. All rights reserved.</p>
          <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  )
}
