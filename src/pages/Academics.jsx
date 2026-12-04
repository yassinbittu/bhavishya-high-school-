import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import Visual from '../components/Visual'
import IconCard from '../components/IconCard'
import CTABanner from '../components/CTABanner'
import { programmes } from '../data/programmes'
import { Lightbulb, MessagesSquare, FlaskConical, MonitorSmartphone } from 'lucide-react'

const anchors = { early: 'early-years', primary: 'primary', secondary: 'secondary' }
const points = {
  early: ['Nursery', 'Play School', 'LKG', 'UKG'],
  primary: ['Classes 1 to 5', 'English medium instruction', 'Activity-rich lessons'],
  secondary: ['Classes 6 to 10', 'Foundation programmes available', 'Exam readiness'],
}
const methods = [
  { icon: Lightbulb, title: 'Concept-first Teaching', text: 'Understanding ideas before memorising answers.' },
  { icon: FlaskConical, title: 'Learning by Doing', text: 'Experiments, projects and exhibitions.' },
  { icon: MonitorSmartphone, title: 'Technology-enabled', text: 'Digital tools that make lessons visual and interactive.' },
  { icon: MessagesSquare, title: 'Regular Feedback', text: 'Ongoing assessment and parent communication.' },
]

export default function Academics() {
  return (
    <>
      <Seo title="Academics: Nursery to Class 10" description="Academic programmes at Bhavishya High School, Hanamkonda: Nursery to UKG, Primary Classes 1–5 and Secondary Classes 6–10, English medium." />
      <PageHero title="Academics" sub="A structured journey from Nursery to Class 10." img="classroom" />
      {programmes.map((p, n) => (
        <Section key={p.id} id={anchors[p.id]} tone={n % 2 ? 'mist' : 'white'}>
          <div className={`grid items-center gap-12 lg:grid-cols-2 ${n % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
            <div>
              <SectionTitle center={false} title={p.title} />
              <p className="-mt-4 text-lg text-ink/75">{p.text}</p>
              <ul className="mt-6 space-y-3">{points[p.id].map((t) => <li key={t} className="flex items-center gap-3 font-semibold text-navy"><span className="grid h-6 w-6 place-items-center rounded-full bg-gold"><Check className="h-4 w-4" /></span>{t}</li>)}</ul>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-3xl shadow-xl"><Visual k={p.img} icon={p.icon} /></div>
          </div>
        </Section>
      ))}
      <Section tone="soft">
        <SectionTitle title="Our Academic Approach & Learning Methods" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{methods.map((m) => <IconCard key={m.title} {...m} />)}</div>
      </Section>
      <CTABanner />
    </>
  )
}
