import Image from 'next/image'
import { business } from '@/lib/site'
import { Cta } from './cta'
import { MaskHeading, SectionLabel, Stars } from './primitives'

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-stone py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel>Google Reviews</SectionLabel>
          <MaskHeading
            id="reviews-title"
            className="display-lg mt-6"
            lines={[{ text: 'Trusted by' }, { text: 'car owners.', className: 'text-coffee' }]}
          />
          <p data-reveal className="mt-8 max-w-md text-base leading-relaxed text-pretty md:text-lg">
            Read what our customers say about their experience with ADD-ONS AUTOMOTIVE on Google.
          </p>
          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Cta href={business.mapsUrl} external>
              Read all Google reviews
            </Cta>
            <Cta href={business.mapsUrl} variant="outline" external>
              Write a review
            </Cta>
          </div>
        </div>

        <div data-reveal className="flex flex-col justify-between gap-10 border-t border-ink/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div className="flex flex-col gap-4">
            <p className="display text-[clamp(6rem,14vw,11rem)] text-ink">
              {business.previewRating.toFixed(1)}
              <span className="sr-only"> out of 5</span>
            </p>
            <Stars />
            <p className="label text-espresso">Preview rating · pending verification</p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed">
            Individual reviews are shown on Google. We display only verified feedback from real customers.
          </p>
        </div>
      </div>
    </section>
  )
}

const steps = [
  { title: 'Inspect', text: 'We assess the condition of your vehicle and listen to your concerns.' },
  { title: 'Diagnose', text: 'We identify the exact service or repair your car needs.' },
  { title: 'Restore', text: 'Our team carries out the required work with care and precision.' },
  { title: 'Deliver', text: 'Your vehicle is checked, cleaned, and returned with confidence.' },
]

export function Process() {
  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden bg-espresso py-24 text-ivory md:py-36">
      <div className="absolute inset-0 opacity-25" aria-hidden="true">
        <Image data-parallax="8" src="/images/headlight.png" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel className="text-bronze">How we work</SectionLabel>
        <MaskHeading
          id="process-title"
          className="display-lg mt-6"
          lines={[{ text: 'Four steps.' }, { text: 'No shortcuts.', className: 'text-bronze' }]}
        />
        <ol className="mt-16 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal data-delay={i * 0.1} className="flex flex-col gap-6 bg-espresso p-6 md:p-8">
              <span className="label text-bronze">Step {String(i + 1).padStart(2, '0')}</span>
              <h3 className="display text-5xl">{s.title}</h3>
              <p className="text-sm leading-relaxed text-ivory/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
