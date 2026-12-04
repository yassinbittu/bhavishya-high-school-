import ImageSlider from './ImageSlider'
import { heroKeys } from '../data/images'

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <ImageSlider
        keys={heroKeys}
        className="h-[450px] w-full sm:h-[550px] lg:h-[700px]"
      />
    </section>
  )
}