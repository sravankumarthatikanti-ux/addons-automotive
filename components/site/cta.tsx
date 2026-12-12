'use client'

import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'light' | 'bronze'

const variants: Record<Variant, string> = {
  primary: 'bg-coffee text-ivory hover:bg-espresso',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-ivory',
  light: 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink',
  bronze: 'bg-bronze text-ink hover:bg-ivory',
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

  function onMove(e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * 0.18
    const y = (e.clientY - r.top - r.height / 2) * 0.3
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] uppercase transition-[background-color,color,transform] duration-300 ease-out',
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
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
