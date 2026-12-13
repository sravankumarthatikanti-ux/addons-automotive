'use client'

import { ArrowRight, ArrowUpRight, CalendarCheck, MapPin, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { business, navLinks, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Wordmark } from './primitives'

const contactLinks = [
  { label: 'Call', href: business.phoneHref, icon: Phone },
  {
    label: 'WhatsApp',
    href: whatsappLink('Hello ADD-ONS AUTOMOTIVE, I would like to enquire about a service.'),
    icon: MessageCircle,
  },
  { label: 'Directions', href: business.mapsUrl, icon: MapPin },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const menuRef = useRef<HTMLDialogElement>(null)
  const closeMenu = () => menuRef.current?.close()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((s): s is HTMLElement => Boolean(s))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 80rem)')
    const closeOnDesktop = () => {
      if (mq.matches) menuRef.current?.close()
    }
    mq.addEventListener('change', closeOnDesktop)
    return () => mq.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header
      data-navbar
      className={cn(
        'fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,backdrop-filter,border-color] duration-500',
        scrolled ? 'border-b border-ink/10 bg-ivory/90 backdrop-blur-md' : 'border-b border-ivory/20 text-ivory',
      )}
    >
      <nav
        aria-label="Primary"
        className={cn(
          'relative z-10 mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 transition-[padding] duration-500 md:px-[5vw] 2xl:px-20',
          scrolled ? 'py-2 md:py-3' : 'py-3 md:py-5',
        )}
      >
        <a href="#home" aria-label="ADD-ONS AUTOMOTIVE home" className="flex min-h-11 items-center">
          <Wordmark tone={scrolled ? 'ink' : 'ivory'} className="transition-colors duration-500" />
        </a>

        <ul className={cn('hidden items-center gap-[1.5vw] xl:flex', scrolled ? 'text-ink' : 'text-ivory')}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-active={active === l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className="nav-link font-mono whitespace-nowrap text-[0.66rem] tracking-[0.12em] uppercase"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={business.phoneHref}
            className={cn(
              'hidden min-h-11 items-center gap-2 font-mono text-xs tracking-wider whitespace-nowrap md:flex',
              scrolled ? 'text-ink' : 'text-ivory',
            )}
          >
            <Phone aria-hidden="true" className="size-4" />
            {business.phoneDisplay}
          </a>
          <a
            href="#booking"
            className="hidden min-h-11 items-center border border-current px-5 font-mono text-[0.7rem] tracking-[0.16em] uppercase transition-colors hover:bg-coffee hover:text-ivory md:inline-flex"
          >
            Book Service
          </a>
          <button
            type="button"
            onClick={() => {
              menuRef.current?.showModal()
              menuRef.current?.querySelector('nav')?.scrollTo(0, 0)
              setOpen(true)
            }}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className={cn(
              'relative -mr-2 flex size-12 items-center justify-center transition-colors duration-500 xl:hidden',
              scrolled ? 'text-ink' : 'text-ivory',
            )}
          >
            <span aria-hidden="true" className="burger-line -translate-y-1" />
            <span aria-hidden="true" className="burger-line origin-right translate-y-1 scale-x-60" />
          </button>
        </div>
      </nav>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-ivory text-ink backdrop:bg-ivory"
      >
        <div className="mx-auto flex h-full max-w-3xl flex-col pt-[env(safe-area-inset-top)]">
          <div className="flex shrink-0 items-center justify-between border-b border-ink/15 px-5 py-2 md:px-10">
            <Wordmark />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="-mr-2 flex min-h-12 items-center gap-2 px-2 font-mono text-xs tracking-widest uppercase hover:text-coffee"
            >
              Close <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] md:px-10"
          >
            <ul className="flex flex-auto flex-col">
              {navLinks.map(({ href, label }, i) => (
                <li key={href} style={{ '--row': i } as React.CSSProperties} className="flex flex-1 border-b border-ink/15">
                  <a
                    href={href}
                    onClick={closeMenu}
                    aria-current={active === href ? 'location' : undefined}
                    className="group flex min-h-11 w-full items-center gap-3 py-1.5 hover:text-coffee aria-[current=location]:text-coffee sm:gap-5"
                  >
                    <span aria-hidden="true" className="font-mono text-xs tracking-wider text-coffee">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="display text-[clamp(1.375rem,min(7.5vw,5dvh),3rem)] leading-none">
                      {label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto size-5 shrink-0 text-coffee/60 group-hover:text-coffee group-aria-[current=location]:text-coffee"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="shrink-0 pt-[clamp(1rem,3dvh,2rem)]">
              <a
                href="#booking"
                onClick={closeMenu}
                className="flex min-h-12 items-center justify-center gap-3 bg-coffee px-4 font-mono text-xs tracking-[0.14em] text-ivory uppercase hover:bg-espresso"
              >
                <CalendarCheck aria-hidden="true" className="size-4" />
                Book a Service
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <div className="mt-2 grid grid-cols-3 divide-x divide-ink/15 border border-ink/15">
                {contactLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('https:') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex min-h-14 flex-col items-center justify-center gap-1 font-mono text-[0.625rem] tracking-wider uppercase hover:bg-stone/50 sm:flex-row sm:gap-2 sm:text-xs"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                    {href.startsWith('https:') && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  )
}
