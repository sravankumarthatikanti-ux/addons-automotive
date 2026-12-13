'use client'

import { ArrowUpRight, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { type Service, services, serviceEnquiry } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Cta } from './cta'
import { MaskHeading, SectionLabel } from './primitives'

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
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Services · {services.length} disciplines</SectionLabel>
            <MaskHeading
              id="services-title"
              className="display-lg mt-6"
              lines={[{ text: 'Everything' }, { text: 'your car needs.', className: 'text-coffee' }]}
            />
          </div>
          <p data-reveal className="max-w-xs text-base leading-relaxed text-pretty">
            Mechanical, body, protection and detailing services — select any service for full details.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
          {services.map((s, i) => (
            <li
              key={s.slug}
              data-service
              data-delay={(i % 2) * 0.08}
              className={cn(
                'min-w-0',
                i === 0 && 'md:col-span-2',
                i < 2 ? (i ? 'xl:col-span-5' : 'xl:col-span-7') : 'xl:col-span-4',
              )}
            >
              <button
                type="button"
                onClick={() => open(s)}
                aria-haspopup="dialog"
                className={cn(
                  'group relative isolate flex h-full min-h-80 w-full flex-col justify-between overflow-hidden bg-espresso p-6 text-left text-ivory md:p-8',
                  i < 2 ? 'xl:min-h-[min(60svh,38rem)]' : 'xl:min-h-[min(32vw,29rem)]',
                )}
              >
                <span data-service-image className="absolute inset-0 -z-10">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1280px) 40vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105" />
                </span>
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#120e0bf5_0%,#120e0baf_35%,transparent_77%,#120e0b80)]" />
                <span aria-hidden="true" className="label flex items-center gap-3">
                  {s.number}<span className="h-px w-8 bg-[#dfbf90]" />
                </span>
                <span className="flex w-full flex-col gap-3 pt-16">
                  <span className={cn('display leading-[.96]', i < 2 ? 'text-4xl xl:text-6xl' : 'text-4xl')}>{s.title}</span>
                  <span className="text-sm leading-relaxed text-ivory/95">{s.short}</span>
                  <span className="mt-3 flex items-center justify-between border-t border-ivory/35 pt-3 font-mono text-[.7rem] tracking-[.15em] uppercase">
                    View service
                    <ArrowUpRight className="size-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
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
              <h3 id="service-dialog-title" className="display text-4xl sm:text-5xl">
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
              <div className="flex flex-col gap-3">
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
