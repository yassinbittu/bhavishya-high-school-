import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function CTABanner() {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-center sm:p-14 md:text-left">
          <span className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/90" />
          <span className="absolute -bottom-24 right-24 hidden h-52 w-52 rounded-full border-[18px] border-royal md:block" />
          <div className="relative max-w-2xl">
            <p className="font-semibold text-gold">Nursery to Class 10 · {site.announcement.split('|')[0].trim()}</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">Give Your Child the Right Start for a Bright Future!</h2>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link to="/admissions#enquiry" className="rounded-full bg-gold px-7 py-3.5 font-bold text-navy transition hover:-translate-y-0.5 hover:bg-white">Apply for Admission</Link>
              <Link to="/contact" className="rounded-full border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white hover:text-navy">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
