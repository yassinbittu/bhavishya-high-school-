import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import PhotoCard from '../components/PhotoCard'
import CTABanner from '../components/CTABanner'
import { facilities } from '../data/programmes'

export default function Facilities() {
  return (
    <>
      <Seo title="Facilities" description="Learning environment at Bhavishya High School, Hanamkonda: classrooms, science learning, computer education, sports and school events." />
      <PageHero title="Facilities" sub="Our learning environment." img="classroom" />
      <Section>
        <SectionTitle title="Our Learning Environment" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{facilities.map((f) => <PhotoCard key={f.title} {...f} />)}</div>
      </Section>
      <CTABanner />
    </>
  )
}
