import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import ContactBlock from '../components/ContactBlock'
import { site } from '../data/site'

export default function Contact() {
  const [v, setV] = useState({ name: '', phone: '', message: '' })
  const [done, setDone] = useState(false)
  const ok = v.name.trim() && /^[6-9]\d{9}$/.test(v.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')) && v.message.trim()
  const f = 'w-full rounded-xl border border-navy/15 px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/20'
  const submit = (e) => {
    e.preventDefault()
    if (!ok) return
    // Backend hook: POST to your API here. Until then the message is sent via email app.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Website enquiry from ' + v.name)}&body=${encodeURIComponent(`${v.message}\n\nName: ${v.name}\nPhone: ${v.phone}`)}`
    setDone(true)
  }
  return (
    <>
      <Seo title="Contact Us" description="Contact Bhavishya High School, Kanakadurga Colony, Vijayapal Colony, Wadepally, Hanamkonda 506001. Call +91 90636 63360 or email the school." />
      <PageHero title="Contact Us" sub="We would love to hear from you." img="campus" />
      <Section><ContactBlock /></Section>
      <Section tone="mist">
        <SectionTitle title="Send Us a Message" />
        <form onSubmit={submit} className="mx-auto max-w-2xl space-y-5 rounded-3xl bg-white p-7 shadow-lg ring-1 ring-navy/10 sm:p-10">
          {done && <p className="flex items-center gap-2 rounded-xl bg-green-50 p-4 font-semibold text-green-700"><CheckCircle2 className="h-5 w-5" />Your email app has opened with your message. Please press send.</p>}
          <div><label htmlFor="cname" className="mb-1.5 block text-sm font-semibold text-navy">Your Name *</label><input id="cname" className={f} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></div>
          <div><label htmlFor="cphone" className="mb-1.5 block text-sm font-semibold text-navy">Mobile Number *</label><input id="cphone" type="tel" className={f} value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })} /></div>
          <div><label htmlFor="cmsg" className="mb-1.5 block text-sm font-semibold text-navy">Message *</label><textarea id="cmsg" rows={4} className={f} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} /></div>
          <button disabled={!ok} className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 font-bold text-navy transition hover:bg-[#f2c35e] disabled:cursor-not-allowed disabled:opacity-50"><Send className="h-4 w-4" />Send Message</button>
          {!ok && <p className="text-sm text-ink/60">Enter your name, a valid 10-digit mobile number and a message to enable sending.</p>}
        </form>
      </Section>
    </>
  )
}
