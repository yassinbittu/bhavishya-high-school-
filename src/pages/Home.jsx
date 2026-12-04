import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Quote } from 'lucide-react'
import Seo from '../components/Seo'
import Hero from '../components/Hero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import Visual from '../components/Visual'
import IconCard from '../components/IconCard'
import ProgrammeCard from '../components/ProgrammeCard'
import PhotoCard from '../components/PhotoCard'
import EventGallery from '../components/EventGallery'
import GalleryGrid from '../components/GalleryGrid'
import TestimonialSlider from '../components/TestimonialSlider'
import CTABanner from '../components/CTABanner'
import AdmissionForm from '../components/AdmissionForm'
import FAQ from '../components/FAQ'
import ContactBlock from '../components/ContactBlock'
import { site } from '../data/site'
import { isAvail } from '../data/images'
import { whyChoose, programmes, foundation, activities, facilities, vmv } from '../data/programmes'

export default function Home() {
  return (
    <>
      <Seo title="English Medium School in Hanamkonda" description="Bhavishya High School, Hanamkonda: Nursery to Class 10, IIT, JEE, NEET and Medical Foundation, STEM, robotics and holistic development. Admissions open 2026–27." />
      <Hero />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-xl ring-1 ring-navy/10"><Visual k="campus" pos="object-top" /></div>
            <div className="absolute -bottom-5 -right-2 rounded-2xl bg-gold px-6 py-4 text-navy shadow-xl sm:-right-6">
              <p className="font-heading text-xs font-bold">Established</p>
              <p className="font-heading text-4xl font-extrabold">{site.established}</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionTitle center={false} title="Welcome to Bhavishya High School" />
            <p className="-mt-4 text-lg leading-relaxed text-ink/75">{site.intro}</p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-bold text-white transition hover:bg-royal">Read More <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </Section>

      {/* <Section tone="mist">
        <SectionTitle title="Why Choose Bhavishya?" sub="A balanced approach that supports academics, curiosity and character." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{whyChoose.map((w) => <IconCard key={w.title} {...w} />)}</div>
      </Section> */}

      {/* <Section>
        <SectionTitle title="Academic Programmes" sub="A clear pathway from the first day of school to Class 10." />
        <div className="grid gap-7 md:grid-cols-3">{programmes.map((p) => <ProgrammeCard key={p.id} p={p} />)}</div>
      </Section> */}

      <Section tone="navy">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionTitle light center={false} title="Preparing Young Minds for Tomorrow's Challenges." sub="Early, structured foundation in mathematics and science helps students build the confidence for competitive examinations ahead." />
            <Link to="/iit-medical-foundation" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-navy transition hover:bg-white">Know More <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {/* <div className="grid gap-4 sm:grid-cols-2">
            {foundation.map(({ icon: Icon, title }) => (
              <div key={title} className="flex items-center gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/15 transition hover:bg-white/10">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold text-navy"><Icon className="h-5 w-5" /></span>
                <span className="font-heading font-bold">{title}</span>
              </div>
            ))}
          </div> */}
        </div>
      </Section>

      {/* <Section>
        <SectionTitle title="Beyond Academics – Skills for Life" sub="Activities that build creativity, fitness, confidence and everyday skills." />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{activities.map((a) => <PhotoCard key={a.title} {...a} img={a.img} />)}</div>
      </Section> */}

      {/* <Section tone="mist">
        <SectionTitle title="Our Learning Environment" sub="Spaces designed for learning, activity and celebration." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{facilities.map((f) => <PhotoCard key={f.title} {...f} />)}</div>
      </Section> */}

      <Section tone="soft">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-xl">
            <Visual k="chairman" pos="object-top" />
          </div>
          <div>
            <SectionTitle center={false} title="Chairman's Message" />
            <Quote className="-mt-3 h-10 w-10 text-gold" />
            <p className="mt-3 text-xl leading-relaxed text-ink/80">{site.chairmanMessage}</p>
            <p className="mt-6 font-heading text-lg font-extrabold text-navy">{site.chairman}</p>
            <p className="text-royal">Chairman, {site.name}</p>
          </div>
        </div>
      </Section>
      
      <Section>
        <SectionTitle title="School Events & Activities" sub="Moments from science exhibitions, celebrations, sports, culture and competitions." />
        <EventGallery />
        <div className="mt-8 text-center"><Link to="/gallery" className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-7 py-3 font-bold text-navy hover:bg-softblue">View Full Gallery <ArrowRight className="h-4 w-4" /></Link></div>
      </Section>

      

      {/* <Section>
        <SectionTitle title="Vision, Mission & Values" />
        <div className="grid gap-6 md:grid-cols-3">{vmv.map((v) => <IconCard key={v.title} {...v} />)}</div>
      </Section> */}

      <Section tone="mist">
        <SectionTitle title="School Gallery" sub="Browse photographs by category." />
        <GalleryGrid />
      </Section>

      {site.showTestimonials && (
        <Section tone="soft"><SectionTitle title="What Parents Say About Us" /><TestimonialSlider /></Section>
      )}

      <CTABanner />

      {/* <Section id="enquiry" tone="mist">
        <SectionTitle title="Admission Enquiry" sub="Share a few details and we will get back to you. Your enquiry opens in WhatsApp, ready to send." />
        <div className="mx-auto max-w-4xl"><AdmissionForm /></div>
      </Section> */}

      {/* <Section>
        <SectionTitle title="Frequently Asked Questions" />
        <FAQ />
      </Section> */}

      <Section tone="mist">
        <SectionTitle title="Contact Us" sub="We would love to welcome you to our campus." />
        <ContactBlock />
      </Section>
    </>
  )
}
