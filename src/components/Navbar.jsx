import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { navItems } from '../data/navigation'
import { site } from '../data/site'
import Visual from './Visual'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const link = ({ isActive }) =>
    `relative whitespace-nowrap px-2.5 py-2 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-gold after:transition-transform ${isActive ? 'text-royal after:scale-x-100' : 'text-navy hover:text-royal after:scale-x-0 hover:after:scale-x-100'}`

  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center text-[11px] font-semibold tracking-wide sm:text-xs">
          <span>{site.announcement}</span>
          <Link to="/admissions#enquiry" className="hidden shrink-0 rounded-full bg-gold px-3 py-0.5 text-navy transition hover:bg-white sm:inline">Enquire Now</Link>
        </div>
      </div>
      <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled ? 'shadow-lg shadow-navy/10' : 'border-b border-navy/10'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Bhavishya High School home">
            <span className="block h-12 w-12 shrink-0 overflow-hidden rounded-full border border-navy/10 bg-white sm:h-14 sm:w-14"><Visual k="logo" eager className="object-contain p-0.5" /></span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-heading text-base font-extrabold text-navy sm:text-lg">Bhavishya High School</span>
              <span className="block truncate text-xs font-medium text-royal sm:text-[13px]">{site.tagline}</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center xl:flex">
            {navItems.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/admissions#enquiry" className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy shadow transition hover:-translate-y-0.5 hover:bg-[#f2c35e] sm:inline-block">Enquire Now</Link>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-softblue xl:hidden"><Menu /></button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true">
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 animate-fadeIn bg-navy/60" />
          <aside className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm animate-slideDown flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy/10 p-4">
              <span className="font-heading font-extrabold text-navy">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-softblue"><X /></button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3">
              {navItems.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `block rounded-xl px-4 py-3.5 text-base font-semibold ${isActive ? 'bg-softblue text-royal' : 'text-navy hover:bg-mist'}`}>{n.label}</NavLink>
              ))}
            </nav>
            <div className="space-y-3 border-t border-navy/10 p-4">
              <Link to="/admissions#enquiry" className="block rounded-full bg-gold py-3 text-center font-bold text-navy">Enquire Now</Link>
              <a href={`tel:${site.phones[0].tel}`} className="flex items-center justify-center gap-2 rounded-full border border-navy/15 py-3 font-semibold text-navy"><Phone className="h-4 w-4" />{site.phones[0].label}</a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
