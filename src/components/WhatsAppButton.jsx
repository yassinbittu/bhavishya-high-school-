import { MessageCircle } from 'lucide-react'
import { waLink } from '../data/site'

export default function WhatsAppButton() {
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 left-4 z-30 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 font-semibold text-white shadow-xl transition hover:scale-105 sm:left-6">
      <MessageCircle className="h-6 w-6" /><span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
