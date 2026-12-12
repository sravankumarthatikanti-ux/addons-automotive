'use client'

import { ArrowUpRight, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { type Service, services, serviceEnquiry } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Cta } from './cta'
import { MaskHeading, SectionLabel } from './primitives'

const spans = [
  'md:col-span-7 md:row-span-2',
  'md:col-span-5',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-6',
  'md:col-span-6',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
]

export function Services() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Service | null>(null)

  function open(s: Service) {
    setSelected(s)
    dialogRef.current?.showModal()
  }

  return (
    <section id="services" aria-labelledby="services-title" className="bg-ivory py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Services · 11 disciplines</SectionLabel>
            <MaskHeading
              id="services-title"
              className="display-lg mt-6"
              lines={[{ text: 'Everything' }, { text: 'your car needs.', className: 'text-coffee' }]}
            />
          </div>
          <p data-reveal className="max-w-sm text-base leading-relaxed text-pretty">
            Mechanical, body, protection and detailing services — select any service for full details.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal data-delay={(i % 3) * 0.06} className={cn(spans[i])}>
              <button
                type="button"
                onClick={() => open(s)}
                aria-haspopup="dialog"
                className={cn(
                  'group relative flex w-full flex-col justify-end overflow-hidden bg-espresso text-left text-ivory',
                  i === 0 ? 'aspect-[4/5] md:aspect-auto md:h-full md:min-h-[640px]' : 'aspect-[4/3]',
                )}
              >
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes={i === 0 ? '(min-width: 768px) 58vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
                  className="object-cover opacity-80 transition-[transform,opacity] duration-700 ease-out group-hover:scale-105 group-hover:opacity-60"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(0deg,rgb(53_40_32/0.95)_8%,rgb(53_40_32/0.1)_65%)]"
                />
                <span
                  aria-hidden="true"
                  className="display absolute top-4 left-5 text-6xl text-ivory/25 md:text-7xl"
                >
                  {s.number}
                </span>
                <span className="relative flex items-end justify-between gap-4 p-5 md:p-6">
                  <span className="flex flex-col gap-2">
                    <span className={cn('display', i === 0 ? 'text-5xl md:text-6xl' : 'text-3xl')}>{s.title}</span>
                    <span className="text-sm leading-relaxed text-ivory/80">{s.short}</span>
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center border border-ivory/40 transition-colors group-hover:bg-bronze group-hover:text-ink">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close()
        }}
        className="m-auto max-h-[90svh] w-[min(960px,92vw)] overflow-y-auto bg-ivory p-0 text-ink backdrop:bg-espresso/80 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto">
              <Image src={selected.image} alt={selected.alt} fill sizes="(min-width: 768px) 480px, 92vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-6 p-6 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <span className="label text-coffee">Service {selected.number}</span>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close service details"
                  className="-mt-2 -mr-2 flex size-11 items-center justify-center hover:bg-stone"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <h3 id="service-dialog-title" className="display text-5xl">
                {selected.title}
              </h3>
              <p className="leading-relaxed">{selected.description}</p>
              <ul className="flex flex-col border-t border-ink/15">
                {selected.items.map((it) => (
                  <li key={it} className="border-b border-ink/15 py-2.5 text-sm">
                    {it}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Cta href={serviceEnquiry(selected.title)} external>
                  WhatsApp Enquiry
                </Cta>
                <Link
                  href={`/services/${selected.slug}`}
                  className="inline-flex min-h-12 items-center justify-center border border-ink px-6 font-mono text-xs tracking-[0.16em] uppercase transition-colors hover:bg-ink hover:text-ivory"
                >
                  Full details
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
