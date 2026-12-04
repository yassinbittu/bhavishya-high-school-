import { useMemo, useState } from 'react'
import Visual from './Visual'
import Lightbox from './Lightbox'
import { IMG, availableOf, galleryKeys, galleryCategories } from '../data/images'

export default function GalleryGrid() {
  const all = availableOf(galleryKeys)
  const cats = ['All', ...galleryCategories.filter((c) => all.some((k) => IMG[k].category === c))]
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const list = useMemo(() => (cat === 'All' ? all : all.filter((k) => IMG[k].category === cat)), [cat, all])
  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery categories">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${cat === c ? 'bg-navy text-white shadow' : 'bg-white text-navy ring-1 ring-navy/15 hover:bg-softblue'}`}>{c}</button>
        ))}
      </div>
      <div key={cat} className="grid animate-fadeIn gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((k, n) => (
          <button key={k} onClick={() => setOpen(n)} aria-label={`View ${IMG[k].title}`} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-105"><Visual k={k} pos="object-top" /></div>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <div className="text-left text-white"><p className="font-heading font-bold">{IMG[k].title}</p><p className="text-xs text-gold">{IMG[k].category}</p></div>
            </div>
          </button>
        ))}
      </div>
      {open != null && <Lightbox keys={list} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}
