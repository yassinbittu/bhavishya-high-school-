import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import IconCard from '../components/IconCard'
import Visual from '../components/Visual'
import CTABanner from '../components/CTABanner'
import { foundation } from '../data/programmes'

export default function Foundation() {
  return (
    <>
      <Seo title="IIT, JEE, NEET & Medical Foundation" description="IIT Foundation, JEE Foundation, NEET Foundation, Medical Foundation, Olympiad preparation and Spell Bee at Bhavishya High School, Hanamkonda, Warangal." />
      <PageHero title="IIT & Medical Foundation" sub="Preparing young minds for tomorrow's challenges." img="science" />
      <Section>
        <SectionTitle title="Foundation Programmes" sub="Early preparation builds the concepts, speed and confidence that competitive examinations demand later." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{foundation.map((f) => <IconCard key={f.title} {...f} />)}</div>
      </Section>
      <Section tone="navy">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle light center={false} title="Strong Fundamentals, Early" sub="Our programmes focus on mathematics, physics, chemistry and biology concepts, problem-solving practice and regular assessment. Contact the school for details on batches and schedules." />
            <Link to="/admissions#enquiry" className="inline-block rounded-full bg-gold px-7 py-3.5 font-bold text-navy hover:bg-white">Enquire About Foundation</Link>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-3xl ring-1 ring-white/20"><Visual k="poster" pos="object-top" /></div>
        </div>
      </Section>
      <CTABanner />
    </>
  )
}
