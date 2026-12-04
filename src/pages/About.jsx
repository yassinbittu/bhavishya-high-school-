import { Quote } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import Visual from '../components/Visual'
import IconCard from '../components/IconCard'
import CTABanner from '../components/CTABanner'
import { site } from '../data/site'
import { vmv, whyChoose } from '../data/programmes'

export default function About() {
  return (
    <>
      <Seo title="About Us" description="About Bhavishya High School, Hanamkonda: established 2015, English medium, Nursery to Class 10, with a focus on academics, foundation programmes and holistic growth." />
      <PageHero title="About Us" sub="A school that believes education goes beyond textbooks." img="campus" />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle center={false} title={`Our Story: Since ${site.established}`} />
            <p className="-mt-4 text-lg leading-relaxed text-ink/75">{site.intro}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">Today Bhavishya High School is an English medium school in Hanamkonda serving students from Nursery to Class 10, with IIT and Medical Foundation programmes alongside STEM, sports, music and cultural activities.</p>
          </div>
          <div className="aspect-[4/5] max-h-[560px] overflow-hidden rounded-3xl shadow-xl"><Visual k="campus" pos="object-top" /></div>
        </div>
      </Section>
      <Section tone="soft">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-xl"><Visual k="chairman" pos="object-top" /></div>
          <div>
            <SectionTitle center={false} title="Message from the Chairman" />
            <Quote className="-mt-3 h-10 w-10 text-gold" />
            <p className="mt-3 text-xl leading-relaxed text-ink/80">{site.chairmanMessage}</p>
            <p className="mt-6 font-heading text-lg font-extrabold text-navy">{site.chairman}</p>
            <p className="text-royal">Chairman</p>
          </div>
        </div>
      </Section>
      <Section>
        <SectionTitle title="Vision, Mission & Values" />
        <div className="grid gap-6 md:grid-cols-3">{vmv.map((v) => <IconCard key={v.title} {...v} />)}</div>
      </Section>
      <Section tone="navy">
        <SectionTitle light title="Our Philosophy" sub="Every child learns differently. We combine strong academics, practical exposure, technology and character building so that each student can grow with confidence." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{whyChoose.map((w) => <IconCard key={w.title} dark {...w} />)}</div>
      </Section>
      <CTABanner />
    </>
  )
}
