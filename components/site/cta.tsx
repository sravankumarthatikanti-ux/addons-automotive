'use client'

import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { compactDevice, motionQuery } from './motion'

type Variant = 'primary' | 'outline' | 'light' | 'bronze'

const variants: Record<Variant, string> = {
  primary: 'bg-coffee text-ivory [--wipe:var(--espresso)]',
  outline: 'border border-ink text-ink [--wipe:var(--ink)] hover:text-ivory',
  light: 'border border-ivory/70 text-ivory [--wipe:var(--ivory)] hover:text-ink',
  bronze: 'bg-[#dfbf90] text-ink [--wipe:var(--ivory)]',
}

export function Cta({
  href,
  children,
  variant = 'primary',
  className,
  external,
  arrow = true,
  onClick,
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  className?: string
  external?: boolean
  arrow?: boolean
  onClick?: () => void
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const bounds = useRef<DOMRect | null>(null)

  function onEnter(e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType === 'mouse' && !compactDevice() &&
        matchMedia(motionQuery + ' and (hover: hover) and (min-width: 1024px)').matches) {
      bounds.current = e.currentTarget.getBoundingClientRect()
    }
  }

  function onMove(e: React.PointerEvent<HTMLAnchorElement>) {
    const r = bounds.current
    if (!r || !ref.current) return
    const x = (e.clientX - r.left - r.width / 2) * 0.045
    const y = (e.clientY - r.top - r.height / 2) * 0.12
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }
  function onLeave() {
    bounds.current = null
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'site-cta group relative isolate inline-flex overflow-hidden min-h-12 items-center justify-center gap-3 px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] uppercase transition-[background-color,color,transform] duration-300 ease-out',
        variants[variant],
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}
