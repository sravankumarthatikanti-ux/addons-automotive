import Image from 'next/image'
import { Cta } from './cta'
import { MaskHeading, SectionLabel } from './primitives'

export function TrustStrip() {
  const items = [
    'Complete Mechanical Works',
    'Expert Denting & Painting',
    'Accident Repair Specialists',
    'Premium PPF & Ceramic Protection',
  ]
  return (
    <section aria-label="What we specialise in" className="border-b border-ink/10 bg-stone">
      <ul className="mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <li
            key={item}
            data-reveal
            data-delay={i * 0.08}
            className="flex items-center gap-4 border-ink/10 px-5 py-6 not-last:border-b sm:not-last:border-b-0 sm:[&:nth-child(-n+2)]:border-b sm:odd:border-r lg:border-b-0! lg:not-last:border-r md:px-10"
          >
            <span className="label text-coffee">{String(i + 1).padStart(2, '0')}</span>
            <span className="font-display text-xl font-semibold tracking-wide uppercase">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Statement() {
  const words = ['PERFORMANCE.', 'PRECISION.', 'PROTECTION.']
  return (
    <section id="statement" aria-labelledby="statement-title" className="overflow-hidden bg-ivory py-24 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel>The ADD-ONS Standard</SectionLabel>
        <h2 id="statement-title" data-words className="display display-lg mt-8 flex flex-col">
          <span className="text-ink">{words[0]}</span>
          <span className="text-coffee md:pl-[12vw]">{words[1]}</span>
          <span className="outline-text-ink md:pl-[24vw]">{words[2]}</span>
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <p data-reveal className="text-lg leading-relaxed text-pretty md:col-span-6 md:col-start-7 md:text-xl">
            From complex mechanical repairs to flawless restoration and premium protection, every vehicle
            receives the attention it deserves.
          </p>
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-stone py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionLabel>About Us</SectionLabel>
          <MaskHeading
            id="about-title"
            className="display-md mt-6"
            lines={[
              { text: 'More than' },
              { text: 'a car service.', className: 'text-coffee' },
              { text: 'Automotive care,' },
              { text: 'done properly.' },
            ]}
          />
          <div data-reveal className="mt-10 flex flex-col gap-5 text-base leading-relaxed text-pretty">
            <p>
              ADD-ONS AUTOMOTIVE is a complete automotive care destination in Kukatpally, Hyderabad, built
              around one belief: every car deserves expert attention, honest workmanship, and a finish that
              goes beyond ordinary.
            </p>
            <p>
              From complete mechanical works and accident repairs to paint protection film, ceramic coating,
              and premium detailing, we bring every essential service together under one roof.
            </p>
            <p className="font-semibold">Your car. Our expertise. Results that speak for themselves.</p>
          </div>
          <div data-reveal className="mt-10">
            <Cta href="#services" variant="outline">
              Explore Services
            </Cta>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-4 lg:col-span-7">
          <figure data-clip className="relative col-span-6 aspect-[4/3] overflow-hidden">
            <Image
              data-zoom
              src="/images/workshop.webp"
              alt="Sedan on a lift in a clean, well-lit workshop"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </figure>
          <figure data-clip className="relative col-span-3 aspect-[3/4] overflow-hidden">
            <Image
              src="/images/diagnostics.webp"
              alt="Technician connecting a diagnostic tablet to a car"
              fill
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="object-cover"
            />
          </figure>
          <div data-reveal className="col-span-3 flex min-w-0 flex-col justify-end gap-3 border-l border-ink/20 pb-2 pl-3 [container-type:inline-size] sm:pl-5">
            <p className="label text-coffee">Under one roof</p>
            <p className="display text-[min(20cqw,3rem)]">Mechanical. Body. Protection. Detail.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
