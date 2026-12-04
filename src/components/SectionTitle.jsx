export default function SectionTitle({ title, sub, light = false, center = true }) {
  return (
    <div className={`mb-10 max-w-3xl md:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className={`font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      <span className={`mt-4 block h-1 w-14 rounded-full bg-gold ${center ? 'mx-auto' : ''}`} />
      {sub && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-ink/70'}`}>{sub}</p>}
    </div>
  )
}
