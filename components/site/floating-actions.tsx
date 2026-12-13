'use client'

import { CalendarCheck, MessageCircle, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const FIELD = 'input, select, textarea'

export function FloatingActions({ afterHero = false }: { afterHero?: boolean }) {
  const wa = whatsappLink('Hello ADD-ONS AUTOMOTIVE, I would like to enquire about a service.')
  const [hidden, setHidden] = useState(false)
  const [inHero, setInHero] = useState(afterHero)

  useEffect(() => {
    const hero = afterHero && document.getElementById('home')
    const heroObserver = new IntersectionObserver(([entry]) => setInHero(entry.isIntersecting))
    if (hero) heroObserver.observe(hero)

    let typing = false
    let nearBooking = false
    const sync = () => setHidden(typing || nearBooking)

    const onFocusIn = (e: FocusEvent) => {
      typing = e.target instanceof Element && e.target.matches(FIELD)
      sync()
    }
    const onFocusOut = () => {
      typing = false
      sync()
    }
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)

    const form = document.querySelector('#booking form, #booking [role="status"]')
    const io = form
      ? new IntersectionObserver(([e]) => {
          nearBooking = e.isIntersecting
          sync()
        }, { rootMargin: '0px 0px -10% 0px' })
      : null
    if (form && io) io.observe(form)

    return () => {
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
      io?.disconnect()
      heroObserver.disconnect()
    }
  }, [afterHero])

  if (inHero) return null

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
        inert={hidden}
        data-quick-actions
        className={cn(
          'fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 grid grid-cols-[1fr_1.35fr_1fr] gap-1 bg-espresso/95 p-1 text-ivory shadow-[0_12px_32px_-12px_rgb(53_40_32/0.6)] backdrop-blur-md transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden',
          hidden && 'pointer-events-none translate-y-[calc(100%+2rem)] opacity-0',
        )}
      >
        <a href={business.phoneHref} className="flex min-h-12 items-center justify-center gap-1 font-mono text-[0.65rem] tracking-[0.09em] uppercase active:bg-ivory/10">
          <Phone className="size-4" aria-hidden="true" /> Call
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-1 font-mono text-[0.65rem] tracking-[0.09em] uppercase active:bg-ivory/10"
        >
          <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a href="#booking" className="flex min-h-12 items-center justify-center gap-2 bg-bronze font-mono text-[0.68rem] tracking-[0.14em] text-ink uppercase active:bg-ivory">
          <CalendarCheck className="size-4" aria-hidden="true" /> Book
        </a>
      </nav>
    </>
  )
}
