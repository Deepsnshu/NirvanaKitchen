import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/917303090998?text=Hello%20Nirvana%20Team%2C%20I%20would%20like%20to%20enquire%20about%20commercial%20kitchen%20equipment.'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nirvana sales desk on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold shadow-xl hover:shadow-2xl transition-all duration-200 px-3.5 py-3 sm:px-4 sm:py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <MessageCircle className="w-5 h-5 flex-shrink-0 fill-current" />
      <span className="hidden sm:inline text-xs sm:text-sm tracking-tight">
        WhatsApp Quote
      </span>
    </a>
  )
}
