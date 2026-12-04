import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import GalleryGrid from '../components/GalleryGrid'

export default function Gallery() {
  return (
    <>
      <Seo title="Photo Gallery" description="Photographs of the Bhavishya High School campus, classrooms, science exhibitions, sports, annual day and cultural activities." />
      <PageHero title="Gallery" sub="Life at Bhavishya High School." img="campus" />
      <Section tone="mist"><GalleryGrid /></Section>
    </>
  )
}
