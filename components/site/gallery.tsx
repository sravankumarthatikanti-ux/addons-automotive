'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { MaskHeading, SectionLabel } from './primitives'

const categories = ['All', 'Mechanical', 'Denting & Painting', 'PPF', 'Ceramic', 'Detailing'] as const
type Category = (typeof categories)[number]

const items: { src: string; alt: string; category: Exclude<Category, 'All'>; tall?: boolean }[] = [
  { src: '/images/engine.png', alt: 'Engine bay being serviced with a torque wrench', category: 'Mechanical' },
  { src: '/images/paint.png', alt: 'Car door being painted in a booth', category: 'Denting & Painting', tall: true },
  { src: '/images/ppf.png', alt: 'Protection film applied to a black hood', category: 'PPF' },
  { src: '/images/brakes.png', alt: 'Brake disc and caliper', category: 'Mechanical', tall: true },
  { src: '/images/ceramic.png', alt: 'Water beading on coated paint', category: 'Ceramic', tall: true },
  { src: '/images/detailing.png', alt: 'Leather seat being detailed', category: 'Detailing' },
  { src: '/images/wash.png', alt: 'Snow foam wash on a sports car', category: 'Detailing' },
  { src: '/images/headlight.png', alt: 'Headlight of a freshly finished car', category: 'Ceramic' },
  { src: '/images/suspension.png', alt: 'Suspension work in progress', category: 'Mechanical' },
]

export function Gallery() {
  const [filter, setFilter] = useState<Category>('All')
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const visible = filter === 'All' ? items : items.filter((i) => i.category === filter)

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i === null ? i : (i + 1) % visible.length))
      if (e.key === 'ArrowLeft') setIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, visible.length])

  function openAt(i: number) {
    setIndex(i)
    dialogRef.current?.showModal()
  }

  const current = index !== null ? visible[index] : null

  return (
    <section id="works" aria-labelledby="works-title" className="bg-ivory py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Our Works</SectionLabel>
            <MaskHeading
              id="works-title"
              className="display-lg mt-6"
              lines={[{ text: 'Craft,' }, { text: 'up close.', className: 'text-coffee' }]}
            />
          </div>
          <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  'min-h-11 border px-4 font-mono text-[0.7rem] tracking-[0.14em] uppercase transition-colors',
                  filter === c ? 'border-coffee bg-coffee text-ivory' : 'border-ink/25 hover:border-ink',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p data-reveal className="label mt-8 text-espresso">
          Studio concept imagery for design preview · genuine workshop photography to follow
        </p>

        <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item, i) => (
            <li key={item.src + item.category} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => openAt(i)}
                aria-label={`View larger: ${item.alt}`}
                className={cn(
                  'group relative block w-full overflow-hidden bg-stone',
                  item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]',
                )}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="label absolute bottom-3 left-3 bg-ivory px-2 py-1 text-ink">{item.category}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close()
        }}
        className="m-auto h-[90svh] w-[min(1200px,94vw)] max-w-none bg-transparent p-0 backdrop:bg-espresso/95"
      >
        {current && (
          <div className="relative flex size-full flex-col gap-3">
            <div className="relative flex-1">
              <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 text-ivory">
              <p className="text-sm">
                {current.alt} <span className="label ml-2 text-bronze">{current.category}</span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length))}
                  className="flex size-11 items-center justify-center border border-ivory/40 hover:bg-ivory hover:text-ink"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setIndex((i) => (i === null ? i : (i + 1) % visible.length))}
                  className="flex size-11 items-center justify-center border border-ivory/40 hover:bg-ivory hover:text-ink"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Close image viewer"
                  onClick={() => dialogRef.current?.close()}
                  className="flex size-11 items-center justify-center border border-ivory/40 hover:bg-ivory hover:text-ink"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
