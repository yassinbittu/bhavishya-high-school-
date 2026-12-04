import Visual from './Visual'

export default function PhotoCard({ img, icon: Icon, title, text }) {
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy">
      <div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><Visual k={img} icon={Icon} pos="object-top" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <Icon className="mb-2 h-6 w-6 text-gold" />
        <h3 className="font-heading text-lg font-bold">{title}</h3>
        <p className="mt-1 text-sm text-white/80">{text}</p>
      </div>
    </article>
  )
}
