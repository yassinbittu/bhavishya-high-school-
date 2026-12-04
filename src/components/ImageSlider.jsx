
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ImageSlider({ keys = [], className = '' }) {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((prev) => (prev + 1) % keys.length)
  }

  const previous = () => {
    setCurrent((prev) => (prev - 1 + keys.length) % keys.length)
  }

  useEffect(() => {
    if (keys.length <= 1) return

    const timer = setInterval(next, 4500)
    return () => clearInterval(timer)
  }, [keys.length])

  if (!keys.length) return null

  return (
    <div className={`group relative w-full overflow-hidden ${className}`}>

      {keys.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`Bhavishya High School ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${current === index ? 'opacity-100' : 'opacity-0'
            }`}
        />
      ))}

      <button
        onClick={previous}
        aria-label="Previous image"
        className="absolute left-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-gold"
      >
        <ChevronLeft size={26} />
      </button>

      <button
        onClick={next}
        aria-label="Next image"
        className="absolute right-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-gold"
      >
        <ChevronRight size={26} />
      </button>

      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {keys.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all ${current === index
                ? 'w-8 bg-gold'
                : 'w-2.5 bg-white shadow'
              }`}
          />
        ))}
      </div>

    </div>
  )
}
