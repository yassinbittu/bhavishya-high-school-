import { useState } from 'react'
import { ZoomIn } from 'lucide-react'
import Visual from './Visual'
import Lightbox from './Lightbox'
import { IMG, availableOf, eventKeys } from '../data/images'

// Editorial mosaic: different tile sizes
const spans = ['sm:col-span-2 sm:row-span-2', '', '', 'sm:row-span-2', '', 'sm:col-span-2', '', '']

export default function EventGallery({ keys = eventKeys }) {
  const list = availableOf(keys)
  const [open, setOpen] = useState(null)
  if (!list.length) return null
  return (
    <>
      <div className="grid auto-rows-[180px] gap-3 sm:grid-cols-2 sm:auto-rows-[200px] lg:grid-cols-4 lg:gap-4">
        {list.map((k, n) => (
          <button key={k} onClick={() => setOpen(n)} aria-label={`View ${IMG[k].title}`}
            className={`group relative overflow-hidden rounded-2xl bg-navy text-left ${list.length > 2 ? spans[n % spans.length] : ''}`}>
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><Visual k={k} pos="object-top" /></div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-90 transition group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
              <span className="font-heading text-base font-bold">{IMG[k].title}</span>
              <ZoomIn className="h-5 w-5 translate-y-2 text-gold opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100" />
            </div>
          </button>
        ))}
      </div>
      {open != null && <Lightbox keys={list} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}
