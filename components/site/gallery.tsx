'use client'

import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motionQuery, timing } from './motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { MaskHeading, SectionLabel } from './primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const categories = ['All', 'Mechanical', 'Denting & Painting', 'PPF', 'Ceramic', 'Detailing'] as const
type Category = (typeof categories)[number]

const items: { src: string; alt: string; category: Exclude<Category, 'All'>; tall?: boolean }[] = [
  { src: '/images/engine.webp', alt: 'Engine bay being serviced with a torque wrench', category: 'Mechanical' },
  { src: '/images/paint.webp', alt: 'Car door being painted in a booth', category: 'Denting & Painting', tall: true },
  { src: '/images/ppf.webp', alt: 'Protection film applied to a black hood', category: 'PPF' },
  { src: '/images/brakes.webp', alt: 'Brake disc and caliper', category: 'Mechanical', tall: true },
  { src: '/images/ceramic.webp', alt: 'Water beading on coated paint', category: 'Ceramic', tall: true },
  { src: '/images/detailing.webp', alt: 'Leather seat being detailed', category: 'Detailing' },
  { src: '/images/wash.webp', alt: 'Snow foam wash on a sports car', category: 'Detailing' },
  { src: '/images/headlight.webp', alt: 'Headlight of a freshly finished car', category: 'Ceramic' },
  { src: '/images/suspension.webp', alt: 'Suspension work in progress', category: 'Mechanical' },
]

export function Gallery() {
  const [filter, setFilter] = useState<Category>('All')
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const visible = filter === 'All' ? items : items.filter((i) => i.category === filter)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(motionQuery, () => {
      const cards = Array.from(grid.current!.children)
      cards.forEach((el, i) => {
        gsap.fromTo(el, { clipPath: 'inset(0% 0% 18% 0%)', y: 16, opacity: .3 }, {
          clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, ease: timing.ease,
          duration: .68, delay: (i % 3) * timing.stagger, immediateRender: false,
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 96%', once: true },
        })
      })
    })
    return () => mm.revert()
  }, { scope: grid, dependencies: [filter], revertOnUpdate: true })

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

        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {visible.length} {visible.length === 1 ? 'image' : 'images'} in {filter}
        </p>
        <ul ref={grid} className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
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
                  className="object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-black/85 to-transparent px-5 pt-16 pb-5 text-left text-ivory">
                  <span>
                    <span className="label">{item.category}</span>
                    <span className="grid grid-rows-[1fr] text-sm transition-[grid-template-rows] duration-300 pointer-fine:grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                      <span className="overflow-hidden">{item.alt}</span>
                    </span>
                  </span>
                  <Maximize2 className="size-5 shrink-0" aria-hidden="true" />
                </span>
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
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
            </div>
            <div className="flex flex-col items-center justify-between gap-4 text-ivory sm:flex-row">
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
