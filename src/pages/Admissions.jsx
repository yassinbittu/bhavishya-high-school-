import { MessageCircle } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import AdmissionForm from '../components/AdmissionForm'
import FAQ from '../components/FAQ'
import { waLink } from '../data/site'

const offered = ['Nursery / Play School', 'LKG', 'UKG', 'Classes 1 – 5', 'Classes 6 – 10']

export default function Admissions() {
  return (
    <>
      <Seo title="Admissions 2026–27" description="Admissions open 2026–27 at Bhavishya High School, Hanamkonda. Nursery to Class 10, English medium. Send an admission enquiry online or on WhatsApp." />
      <PageHero title="Admissions" sub="Admissions open for 2026–27." img="campus" />
      <Section>
        <SectionTitle title="Start Your Child's Journey" sub="For admission details, eligibility and documents, please send an enquiry or contact the school office. Our team will guide you." />
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">{offered.map((c) => <span key={c} className="rounded-full bg-softblue px-5 py-2.5 font-semibold text-navy">{c}</span>)}</div>
        <div className="mt-8 text-center"><a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-white hover:brightness-95"><MessageCircle className="h-5 w-5" />Enquire on WhatsApp</a></div>
      </Section>
      <Section id="enquiry" tone="mist"><SectionTitle title="Admission Enquiry Form" /><div className="mx-auto max-w-4xl"><AdmissionForm /></div></Section>
      <Section><SectionTitle title="Frequently Asked Questions" /><FAQ /></Section>
    </>
  )
}
