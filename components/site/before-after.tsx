'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MaskHeading, SectionLabel } from './primitives'

export type Transformation = {
  title: string
  category: string
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
}

/**
 * Add genuine workshop projects here. The section stays hidden until at least one
 * real before/after pair is supplied — never use simulated damage images.
 */
export const transformations: Transformation[] = []

export function BeforeAfterSlider({ item }: { item: Transformation }) {
  const [pos, setPos] = useState(50)
  return (
    <figure className="flex flex-col gap-4">
      <div className="relative aspect-[16/10] overflow-hidden bg-espresso select-none">
        <Image src={item.after} alt={item.afterAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={item.before} alt={item.beforeAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
        <span aria-hidden="true" className="absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-ivory label text-ink">
            ↔
          </span>
        </span>
        <span className="label absolute top-4 left-4 bg-ink/70 px-2 py-1 text-ivory">Before</span>
        <span className="label absolute top-4 right-4 bg-ink/70 px-2 py-1 text-ivory">After</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare before and after: ${item.title}`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="flex justify-between gap-4">
        <span className="font-display text-xl font-semibold uppercase">{item.title}</span>
        <span className="label text-espresso">{item.category}</span>
      </figcaption>
    </figure>
  )
}

export function Transformations() {
  if (transformations.length === 0) return null
  return (
    <section id="transformations" aria-labelledby="transformations-title" className="bg-stone py-24 md:py-36">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 md:px-10">
        <div>
          <SectionLabel>Before & After</SectionLabel>
          <MaskHeading
            id="transformations-title"
            className="display-lg mt-6"
            lines={[{ text: 'Real' }, { text: 'Transformations.', className: 'text-coffee' }]}
          />
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          {transformations.map((t) => (
            <BeforeAfterSlider key={t.title} item={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
