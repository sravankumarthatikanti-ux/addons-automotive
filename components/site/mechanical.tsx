import Image from 'next/image'
import { serviceEnquiry } from '@/lib/site'
import { Cta } from './cta'
import { MaskHeading, SectionLabel } from './primitives'

const panels = [
  {
    title: 'Engine Repair',
    text: 'Engine repair and maintenance, oil and filter replacement, and general mechanical troubleshooting.',
    image: '/images/engine.webp',
    alt: 'Mechanic using a torque wrench in an engine bay',
  },
  {
    title: 'Brake Systems',
    text: 'Brake system inspection and repair for confident, consistent stopping.',
    image: '/images/brakes.webp',
    alt: 'Ventilated brake disc and bronze caliper on a lifted car',
  },
  {
    title: 'Suspension & Steering',
    text: 'Suspension and steering works for a composed, comfortable ride.',
    image: '/images/suspension.webp',
    alt: 'Front suspension strut being worked on',
  },
  {
    title: 'Clutch & Transmission',
    text: 'Clutch repair and gearbox and transmission repair.',
    image: '/images/workshop.webp',
    alt: 'Car raised on a lift for underbody work',
  },
  {
    title: 'Diagnostics & Electrical',
    text: 'Computerized vehicle diagnostics, battery and electrical works, and car AC service and repair.',
    image: '/images/diagnostics.webp',
    alt: 'Diagnostic tablet connected to a car',
  },
  {
    title: 'EV Diagnostics',
    text: 'Maintenance and diagnostics for supported electric vehicles.',
    image: '/images/ev.webp',
    alt: 'Electric car connected to a charger in the workshop',
  },
]

export function Mechanical() {
  return (
    <section id="mechanical" data-dark aria-labelledby="mechanical-title" className="bg-[#211c18] text-ivory">
      <div className="mechanical-stage">
        <div className="mechanical-track">
          <div className="mechanical-intro flex flex-col justify-center gap-6">
            <SectionLabel className="text-bronze">Chapter 01 — Performance</SectionLabel>
            <MaskHeading
              id="mechanical-title"
              className="display-md"
              lines={[{ text: 'Mechanical' }, { text: 'Excellence.', className: 'text-bronze' }]}
            />
            <p className="max-w-md leading-relaxed text-pretty text-ivory/85">
              Complete mechanical solutions for engines, brakes, suspension, transmission, electrical systems,
              diagnostics, and more.
            </p>
            <div>
              <Cta href={serviceEnquiry('Mechanical Works')} variant="bronze" external>
                Enquire about mechanical works
              </Cta>
            </div>
          </div>
          {panels.map((p, i) => (
            <article key={p.title} className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden bg-espresso">
              <div className="absolute inset-0 -z-10" data-panel-picture>
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/95 via-black/35 to-transparent" />
              <div className="relative flex flex-col gap-3 p-6 md:p-8">
                <span className="label text-[#dfbf90]">{String(i + 1).padStart(2, '0')} / {String(panels.length).padStart(2, '0')}</span>
                <h3 className="display text-4xl">{p.title}</h3>
                <p className="text-sm leading-relaxed text-ivory/95">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div aria-hidden="true" className="mechanical-meter"><div className="h-full origin-left bg-bronze" /></div>
      </div>
    </section>
  )
}
