export default function Section({ id, tone = 'white', children, className = '' }) {
  const tones = { white: 'bg-white', mist: 'bg-mist', soft: 'bg-softblue', navy: 'bg-navy text-white' }
  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-24 ${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">{children}</div>
    </section>
  )
}
