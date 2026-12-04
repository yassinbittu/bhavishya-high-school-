import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Visual from './Visual'

export default function ProgrammeCard({ p }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[16/10] overflow-hidden"><div className="h-full transition-transform duration-700 group-hover:scale-105"><Visual k={p.img} icon={p.icon} /></div></div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-extrabold text-navy">{p.title}</h3>
        <p className="mt-1 text-sm font-semibold text-royal">{p.sub}</p>
        <p className="mt-3 flex-1 text-ink/70">{p.text}</p>
        <Link to={p.to} className="mt-5 inline-flex items-center gap-2 font-bold text-navy transition hover:text-royal">Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
      </div>
    </article>
  )
}
