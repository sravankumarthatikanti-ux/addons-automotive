import { cn } from '@/lib/utils'

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p data-reveal className={cn('label text-espresso', className)}>
      {children}
    </p>
  )
}

export type HeadingLine = { text: string; className?: string }

export function MaskHeading({
  lines,
  as: Tag = 'h2',
  className,
  id,
}: {
  lines: HeadingLine[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  id?: string
}) {
  return (
    <Tag id={id} data-lines className={cn('display', className)}>
      {lines.map((line) => (
        <span key={line.text} className="mask-line">
          <span className={line.className}>{line.text}</span>
        </span>
      ))}
    </Tag>
  )
}

export function Wordmark({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'ivory' }) {
  return (
    <span
      className={cn(
        'inline-flex flex-col leading-none',
        tone === 'ink' ? 'text-ink' : 'text-ivory',
        className,
      )}
    >
      <span className="font-display text-2xl font-extrabold tracking-tight uppercase">
        Add<span className="text-bronze">—</span>Ons
      </span>
      <span className="label mt-0.5 text-[0.6rem] tracking-[0.42em] opacity-80">Automotive</span>
    </span>
  )
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex gap-0.5 text-bronze', className)} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4 fill-current">
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </span>
  )
}
