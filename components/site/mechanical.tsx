'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useRef } from 'react'
import { serviceEnquiry } from '@/lib/site'
import { Cta } from './cta'
import { MaskHeading, SectionLabel } from './primitives'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const panels = [
  {
    title: 'Engine Repair',
    text: 'Engine repair and maintenance, oil and filter replacement, and general mechanical troubleshooting.',
    image: '/images/engine.png',
    alt: 'Mechanic using a torque wrench in an engine bay',
  },
  {
    title: 'Brake Systems',
    text: 'Brake system inspection and repair for confident, consistent stopping.',
    image: '/images/brakes.png',
    alt: 'Ventilated brake disc and bronze caliper on a lifted car',
  },
  {
    title: 'Suspension & Steering',
    text: 'Suspension and steering works for a composed, comfortable ride.',
    image: '/images/suspension.png',
    alt: 'Front suspension strut being worked on',
  },
  {
    title: 'Clutch & Transmission',
    text: 'Clutch repair and gearbox and transmission repair.',
    image: '/images/workshop.png',
    alt: 'Car raised on a lift for underbody work',
  },
  {
    title: 'Diagnostics & Electrical',
    text: 'Computerized vehicle diagnostics, battery and electrical works, and car AC service and repair.',
    image: '/images/diagnostics.png',
    alt: 'Diagnostic tablet connected to a car',
  },
  {
    title: 'EV Diagnostics',
    text: 'Maintenance and diagnostics for supported electric vehicles.',
    image: '/images/ev.png',
    alt: 'Electric car connected to a charger in the workshop',
  },
]

export function Mechanical() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current
        if (!el) return
        const distance = () => el.scrollWidth - window.innerWidth
        gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="mechanical"
      ref={root}
      aria-labelledby="mechanical-title"
      className="overflow-hidden bg-espresso text-ivory lg:flex lg:h-screen lg:items-center"
    >
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 py-24 [scrollbar-width:none] md:px-10 lg:snap-none lg:overflow-visible lg:py-0"
      >
        <div className="flex w-[85vw] shrink-0 snap-start flex-col justify-center gap-8 sm:w-[60vw] lg:w-[38vw] lg:pr-10">
          <SectionLabel className="text-bronze">Chapter 01 — Performance</SectionLabel>
          <MaskHeading
            id="mechanical-title"
            className="display-md"
            lines={[{ text: 'Mechanical' }, { text: 'Excellence.', className: 'text-bronze' }]}
          />
          <p className="max-w-md text-base leading-relaxed text-pretty text-ivory/80">
            Complete mechanical solutions for engines, brakes, suspension, transmission, electrical systems,
            diagnostics, and more.
          </p>
          <div>
            <Cta href={serviceEnquiry('Mechanical Works')} variant="bronze" external>
              Enquire about mechanical works
            </Cta>
          </div>
          <p className="label hidden text-metal lg:block" aria-hidden="true">
            Scroll to explore →
          </p>
        </div>

        {panels.map((p, i) => (
          <article
            key={p.title}
            className="group relative flex h-[70vh] max-h-[640px] w-[80vw] shrink-0 snap-start flex-col justify-end overflow-hidden sm:w-[50vw] lg:h-[72vh] lg:w-[30vw]"
          >
            <Image
              src={p.image}
              alt={p.alt}
              fill
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(0deg,rgb(53_40_32/0.95)_10%,rgb(53_40_32/0)_60%)]"
            />
            <div className="relative flex flex-col gap-3 p-6">
              <span className="label text-bronze">{String(i + 1).padStart(2, '0')} / {String(panels.length).padStart(2, '0')}</span>
              <h3 className="display text-4xl">{p.title}</h3>
              <p className="text-sm leading-relaxed text-ivory/80">{p.text}</p>
            </div>
          </article>
        ))}
        <div className="w-1 shrink-0 lg:w-10" aria-hidden="true" />
      </div>
    </section>
  )
}
