import { CalendarCheck, MessageCircle, Phone } from 'lucide-react'
import { business, whatsappLink } from '@/lib/site'

export function FloatingActions() {
  const wa = whatsappLink('Hello ADD-ONS AUTOMOTIVE, I would like to enquire about a service.')
  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center bg-coffee text-ivory shadow-lg transition-transform hover:-translate-y-1 hover:bg-espresso md:flex"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>

      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <a href={business.phoneHref} className="flex min-h-14 flex-col items-center justify-center gap-1 label text-[0.6rem] text-ink">
          <Phone className="size-4" aria-hidden="true" /> Call
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 flex-col items-center justify-center gap-1 border-x border-ink/10 label text-[0.6rem] text-ink"
        >
          <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
        </a>
        <a href="#booking" className="flex min-h-14 flex-col items-center justify-center gap-1 bg-coffee label text-[0.6rem] text-ivory">
          <CalendarCheck className="size-4" aria-hidden="true" /> Book
        </a>
      </nav>
    </>
  )
}
