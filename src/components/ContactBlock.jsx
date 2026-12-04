import { MapPin, Phone, Mail, Instagram, MessageCircle, Navigation } from 'lucide-react'
import { site, waLink, mapsLink } from '../data/site'

export default function ContactBlock() {
  const row = 'flex gap-4'
  const ic = 'mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-softblue text-royal'
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6 rounded-3xl bg-white p-7 shadow-md ring-1 ring-navy/10 sm:p-9">
        <div className={row}><span className={ic}><MapPin className="h-5 w-5" /></span><div><h3 className="font-heading font-bold text-navy">Address</h3><p className="text-ink/75">{site.address}</p></div></div>
        <div className={row}><span className={ic}><Phone className="h-5 w-5" /></span><div><h3 className="font-heading font-bold text-navy">Phone</h3>
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block text-ink/75 hover:text-royal">{p.label}</a>)}</div></div>
        <div className={row}><span className={ic}><Mail className="h-5 w-5" /></span><div><h3 className="font-heading font-bold text-navy">Email</h3><a href={`mailto:${site.email}`} className="break-all text-ink/75 hover:text-royal">{site.email}</a></div></div>
        <div className={row}><span className={ic}><Instagram className="h-5 w-5" /></span><div><h3 className="font-heading font-bold text-navy">Instagram</h3><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-ink/75 hover:text-royal">{site.instagram}</a></div></div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={`tel:${site.phones[0].tel}`} className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 font-bold text-white hover:bg-royal"><Phone className="h-4 w-4" />Call Now</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white hover:brightness-95"><MessageCircle className="h-4 w-4" />WhatsApp Us</a>
          <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-navy hover:bg-[#f2c35e]"><Navigation className="h-4 w-4" />Get Directions</a>
        </div>
      </div>
      <div className="min-h-[320px] overflow-hidden rounded-3xl shadow-md ring-1 ring-navy/10">
        <iframe title="Bhavishya High School location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[320px] w-full"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
      </div>
    </div>
  )
}
