export default function IconCard({ icon: Icon, title, text, dark = false }) {
  return (
    <div className={`rounded-2xl p-7 transition hover:-translate-y-1 ${dark ? 'bg-white/5 ring-1 ring-white/15 hover:bg-white/10' : 'bg-white shadow-md ring-1 ring-navy/10 hover:shadow-xl'}`}>
      <span className={`grid h-12 w-12 place-items-center rounded-xl ${dark ? 'bg-gold text-navy' : 'bg-softblue text-royal'}`}><Icon className="h-6 w-6" /></span>
      <h3 className={`mt-5 font-heading text-lg font-bold ${dark ? 'text-white' : 'text-navy'}`}>{title}</h3>
      <p className={`mt-2 leading-relaxed ${dark ? 'text-white/70' : 'text-ink/70'}`}>{text}</p>
    </div>
  )
}
