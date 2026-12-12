'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { business, navLinks } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Wordmark } from './primitives'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const toggleRef = useRef<HTMLButtonElement>(null)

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
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,padding] duration-500',
        solid
          ? 'border-b border-ink/10 bg-ivory/85 py-3 backdrop-blur-md'
          : 'border-b border-transparent py-5',
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <a href="#home" aria-label="ADD-ONS AUTOMOTIVE home" onClick={() => setOpen(false)}>
          <Wordmark tone={solid ? 'ink' : 'ivory'} className="transition-colors duration-500" />
        </a>

        <ul className={cn('hidden items-center gap-7 xl:flex', solid ? 'text-ink' : 'text-ivory')}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-active={active === l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className="nav-link font-mono text-[0.7rem] tracking-[0.16em] uppercase"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className={cn(
              'hidden items-center gap-2 font-mono text-xs tracking-wider md:flex',
              solid ? 'text-ink' : 'text-ivory',
            )}
          >
            <Phone aria-hidden="true" className="size-4" />
            {business.phoneDisplay}
          </a>
          <a
            href="#booking"
            className="hidden min-h-11 items-center bg-coffee px-5 font-mono text-[0.7rem] tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-espresso sm:inline-flex"
          >
            Book Service
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={cn(
              'flex size-11 items-center justify-center xl:hidden',
              solid ? 'text-ink' : 'text-ivory',
            )}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 flex flex-col justify-between overflow-y-auto bg-ivory px-5 pt-8 pb-10 xl:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  className="border-b border-ink/10"
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="display text-5xl text-ink">{l.label}</span>
                    <span className="label text-espresso">{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-center bg-coffee font-mono text-xs tracking-[0.16em] text-ivory uppercase"
              >
                Book Service
              </a>
              <a
                href={business.phoneHref}
                className="flex min-h-12 items-center justify-center gap-2 border border-ink font-mono text-xs tracking-[0.16em] uppercase"
              >
                <Phone aria-hidden="true" className="size-4" /> {business.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
