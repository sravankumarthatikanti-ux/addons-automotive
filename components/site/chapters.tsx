import Image from 'next/image'
import { serviceEnquiry } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Cta } from './cta'
import { type HeadingLine, MaskHeading, SectionLabel } from './primitives'

type ChapterProps = {
  id: string
  chapter: string
  lines: HeadingLine[]
  body: string
  points: string[]
  image: string
  alt: string
  enquiry: string
  bg: string
  reverse?: boolean
  portrait?: boolean
}

function Chapter({ id, chapter, lines, body, points, image, alt, enquiry, bg, reverse, portrait }: ChapterProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('overflow-hidden py-24 md:py-36', bg)}>
      <div
        className={cn(
          'mx-auto grid max-w-[1440px] items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-10',
        )}
      >
        <figure
          data-clip
          className={cn(
            'relative overflow-hidden lg:col-span-7',
            portrait ? 'aspect-[4/5] lg:aspect-[5/6]' : 'aspect-[4/3]',
            reverse && 'lg:order-2 lg:col-start-6',
          )}
        >
          <Image
            data-zoom
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </figure>
        <div className={cn('flex flex-col gap-8 lg:col-span-5', reverse ? 'lg:order-1 lg:col-start-1' : 'lg:pl-6')}>
          <SectionLabel>{chapter}</SectionLabel>
          <MaskHeading id={`${id}-title`} className="display-md" lines={lines} />
          <p data-reveal className="max-w-md text-base leading-relaxed text-pretty md:text-lg">
            {body}
          </p>
          <ul data-reveal className="flex flex-col border-t border-ink/15">
            {points.map((p) => (
              <li key={p} className="flex items-center justify-between border-b border-ink/15 py-3">
                <span className="font-display text-lg font-semibold tracking-wide uppercase">{p}</span>
                <span className="size-1.5 bg-coffee" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <div data-reveal>
            <Cta href={serviceEnquiry(enquiry)} variant="outline" external>
              Enquire on WhatsApp
            </Cta>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Restoration() {
  return (
    <Chapter
      id="restoration"
      chapter="Chapter 02 — Restoration"
      lines={[{ text: 'Restore the' }, { text: 'Original Look.', className: 'text-coffee' }]}
      body="Professional dent removal, scratch repair, painting, and accident restoration to bring your vehicle back to its best."
      points={['Dent removal', 'Scratch repair', 'Colour matching', 'Accident restoration']}
      image="/images/paint.webp"
      alt="Painter refinishing a car door panel in a paint booth"
      enquiry="Denting, Painting and Accident Repair"
      bg="bg-ivory"
      portrait
    />
  )
}

export function Ppf() {
  return (
    <Chapter
      id="ppf"
      chapter="Chapter 03 — Protection"
      lines={[{ text: 'Invisible' }, { text: 'Protection.', className: 'text-espresso outline-text' }]}
      body="Protect your paint from scratches, stone chips, and everyday road damage with premium paint protection film."
      points={['Full-body PPF', 'Partial-body PPF', 'Scratch protection', 'Surface protection']}
      image="/images/ppf.webp"
      alt="Protection film being squeegeed onto a glossy black hood"
      enquiry="Paint Protection Film (PPF)"
      bg="bg-warmgrey"
      reverse
    />
  )
}

export function Ceramic() {
  return (
    <Chapter
      id="ceramic"
      chapter="Chapter 03 — Protection"
      lines={[{ text: 'Depth.' }, { text: 'Gloss.', className: 'text-coffee' }, { text: 'Protection.' }]}
      body="Enhance your car's finish with ceramic and Teflon coating solutions designed for lasting shine and easier maintenance."
      points={['Ceramic coating', 'Teflon coating', 'Gloss enhancement']}
      image="/images/ceramic.webp"
      alt="Water beading on ceramic-coated metallic paint"
      enquiry="Ceramic and Teflon Coating"
      bg="bg-stone"
      portrait
    />
  )
}

export function Detailing() {
  return (
    <Chapter
      id="detailing"
      chapter="Chapter 04 — Perfection"
      lines={[{ text: 'Every Detail.' }, { text: 'Perfected.', className: 'text-coffee' }]}
      body="Interior and exterior detailing that brings back the feeling of a showroom finish."
      points={['Interior detailing', 'Exterior detailing', 'Deep cleaning', 'Paint polishing']}
      image="/images/detailing.webp"
      alt="Detailer brushing a leather car seat"
      enquiry="Premium Car Detailing"
      bg="bg-ivory"
      reverse
    />
  )
}
