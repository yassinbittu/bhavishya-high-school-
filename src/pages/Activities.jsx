import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import Visual from '../components/Visual'
import EventGallery from '../components/EventGallery'
import CTABanner from '../components/CTABanner'
import { activities } from '../data/programmes'

export default function Activities() {
  return (
    <>
      <Seo title="Activities: STEM, Robotics, Sports & Culture" description="STEM, robotics, AI-based learning, financial literacy, sports, yoga, music and cultural activities at Bhavishya High School, Hanamkonda." />
      <PageHero title="Activities" sub="Skills for life, beyond the textbook." img="stem" />
      <Section>
        <SectionTitle title="Beyond Academics" />
        <div className="space-y-6">
          {activities.map(({ icon: Icon, title, text, img }, n) => (
            <article key={title} className="grid overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-navy/10 md:grid-cols-[1fr_1.2fr]">
              <div className={`aspect-[16/10] md:aspect-auto md:min-h-[220px] ${n % 2 ? 'md:order-2' : ''}`}><Visual k={img} icon={Icon} pos="object-top" /></div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-softblue text-royal"><Icon className="h-6 w-6" /></span>
                <h3 className="font-heading text-2xl font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-lg text-ink/70">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="mist"><SectionTitle title="Moments from Our Events" /><EventGallery /></Section>
      <CTABanner />
    </>
  )
}
