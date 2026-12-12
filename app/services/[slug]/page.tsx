import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Cta } from '@/components/site/cta'
import { Footer } from '@/components/site/contact-footer'
import { FloatingActions } from '@/components/site/floating-actions'
import { Wordmark } from '@/components/site/primitives'
import { business, services, serviceEnquiry } from '@/lib/site'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  if (!s) return {}
  return {
    title: `${s.title} in Kukatpally, Hyderabad`,
    description: `${s.description} ADD-ONS AUTOMOTIVE, Vivek Nagar, Kukatpally.`,
    openGraph: { images: [s.image] },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  if (!s) notFound()
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <>
      <header className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" aria-label="ADD-ONS AUTOMOTIVE home">
            <Wordmark />
          </Link>
          <Link href="/#services" className="label hover:text-coffee">
            ← All services
          </Link>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <p className="label text-espresso">Service {s.number} · Kukatpally, Hyderabad</p>
            <h1 className="display display-lg text-balance">{s.title}</h1>
            <p className="max-w-lg text-lg leading-relaxed text-pretty">{s.description}</p>
            <ul className="flex flex-col border-t border-ink/15">
              {s.items.map((it) => (
                <li key={it} className="flex items-center justify-between border-b border-ink/15 py-3">
                  <span className="font-display text-lg font-semibold tracking-wide uppercase">{it}</span>
                  <span className="size-1.5 bg-coffee" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Cta href={serviceEnquiry(s.title)} external>
                WhatsApp Enquiry
              </Cta>
              <Cta href={business.phoneHref} variant="outline">
                Call {business.phoneDisplay}
              </Cta>
            </div>
          </div>
          <figure className="relative aspect-[4/5] overflow-hidden lg:col-span-6">
            <Image src={s.image} alt={s.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </figure>
        </section>

        <section aria-labelledby="more-title" className="bg-stone py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <h2 id="more-title" className="display display-md">
              More services
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="group flex flex-col gap-4">
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <Image src={o.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span className="display text-3xl group-hover:text-coffee">{o.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
