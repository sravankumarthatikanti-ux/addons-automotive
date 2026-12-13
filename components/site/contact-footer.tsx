import Image from 'next/image'
import { ArrowUp, MapPin, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import { business, navLinks, services, whatsappLink } from '@/lib/site'
import { Cta } from './cta'
import { MaskHeading, SectionLabel, Wordmark } from './primitives'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <div>
            <SectionLabel>Visit · Call · Message</SectionLabel>
            <MaskHeading
              id="contact-title"
              className="display-md mt-6"
              lines={[{ text: 'Find' }, { text: 'the workshop.', className: 'text-coffee' }]}
            />
          </div>

          <dl data-reveal className="flex flex-col border-t border-ink/15">
            <div className="flex gap-4 border-b border-ink/15 py-5">
              <MapPin className="mt-1 size-5 shrink-0 text-coffee" aria-hidden="true" />
              <div>
                <dt className="label text-espresso">Address</dt>
                <dd className="mt-2 leading-relaxed">
                  <address className="not-italic">
                    {business.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
            </div>
            <div className="flex gap-4 border-b border-ink/15 py-5">
              <Phone className="mt-1 size-5 shrink-0 text-coffee" aria-hidden="true" />
              <div>
                <dt className="label text-espresso">Phone & WhatsApp</dt>
                <dd className="mt-2">
                  <a href={business.phoneHref} className="font-display text-3xl font-semibold hover:text-coffee">
                    {business.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
            <div className="py-5 pl-9">
              <dt className="label text-espresso">Workshop hours</dt>
              <dd className="mt-2 text-sm leading-relaxed">Please call to confirm current workshop hours.</dd>
            </div>
          </dl>

          <div data-reveal className="grid gap-3 sm:grid-cols-2">
            <Cta href={business.phoneHref}>Call now</Cta>
            <Cta href={whatsappLink('Hello ADD-ONS AUTOMOTIVE, I have an enquiry.')} variant="outline" external>
              WhatsApp
            </Cta>
            <Cta href={business.mapsUrl} variant="outline" external className="sm:col-span-2">
              Get directions
            </Cta>
          </div>
        </div>

        <div data-clip className="relative min-h-[420px] overflow-hidden bg-stone lg:col-span-7">
          <iframe
            title="Map showing ADD-ONS AUTOMOTIVE in Vivek Nagar, Kukatpally"
            src={business.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[0.6] sepia-[0.25]"
          />
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section data-dark aria-labelledby="final-title" className="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-espresso py-24 text-ivory md:py-32">
      <div data-clip className="absolute inset-0 -z-10 overflow-hidden">
        <Image data-parallax src="/images/hero.webp" alt="" fill sizes="100vw" className="object-cover object-[72%_center]" />
        <div className="absolute inset-0 bg-linear-to-t from-espresso via-black/50 to-black/15" />
      </div>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 md:px-10">
        <MaskHeading
          id="final-title"
          className="display-xl"
          lines={[{ text: 'Beyond' }, { text: 'Ordinary.', className: 'text-[#dfbf90]' }]}
        />
        <div data-reveal className="flex flex-col gap-3 sm:flex-row">
          <Cta href="#booking" variant="bronze">
            Book your service
          </Cta>
          <Cta href={business.phoneHref} variant="light">
            Call {business.phoneDisplay}
          </Cta>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-espresso pt-20 pb-28 text-ivory md:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-12 border-b border-bronze/30 pb-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Wordmark tone="ivory" />
            <p className="max-w-xs text-sm leading-relaxed text-ivory/75">
              Mechanical works, restoration and premium protection in Kukatpally, Hyderabad.
            </p>
            <div className="flex gap-2">
              <a
                href={business.phoneHref}
                aria-label="Call ADD-ONS AUTOMOTIVE"
                className="flex size-11 items-center justify-center border border-ivory/30 hover:bg-bronze hover:text-ink"
              >
                <Phone className="size-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp (opens in a new tab)"
                className="flex size-11 items-center justify-center border border-ivory/30 hover:bg-bronze hover:text-ink"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open in Google Maps (opens in a new tab)"
                className="flex size-11 items-center justify-center border border-ivory/30 hover:bg-bronze hover:text-ink"
              >
                <MapPin className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="label text-bronze">Explore</p>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={`/${l.href}`} className="text-ivory/80 hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="label text-bronze">Services</p>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-ivory/80 hover:text-ivory">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="label text-bronze">Visit</p>
            <address className="mt-5 text-sm leading-relaxed text-ivory/80 not-italic">
              {business.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a href={business.phoneHref} className="mt-4 block font-display text-2xl font-semibold">
              {business.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ADD-ONS AUTOMOTIVE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <a href="#home" className="flex items-center gap-2 hover:text-ivory">
              Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
