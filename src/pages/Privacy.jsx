import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import { site } from '../data/site'

export default function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" description="Privacy policy of Bhavishya High School website." />
      <PageHero title="Privacy Policy" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-ink/80">
          <p>Bhavishya High School collects the details you submit through our enquiry forms (such as student and parent names, phone number, email and address) only to respond to your admission or general enquiry.</p>
          <p>We do not sell your information. Details sent via WhatsApp or email are handled according to those services' own policies.</p>
          <p>To ask about or request removal of your information, write to <a className="font-semibold text-royal" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <p className="text-sm text-ink/50">This is a starting draft. Have it reviewed and finalised by the school before publishing.</p>
        </div>
      </Section>
    </>
  )
}
