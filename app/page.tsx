import { Transformations } from '@/components/site/before-after'
import { Booking } from '@/components/site/booking'
import { Ceramic, Detailing, Ppf, Restoration } from '@/components/site/chapters'
import { Contact, FinalCta, Footer } from '@/components/site/contact-footer'
import { FloatingActions } from '@/components/site/floating-actions'
import { Gallery } from '@/components/site/gallery'
import { Hero } from '@/components/site/hero'
import { Loader } from '@/components/site/loader'
import { Mechanical } from '@/components/site/mechanical'
import { Navbar } from '@/components/site/navbar'
import { Process, Reviews } from '@/components/site/reviews-process'
import { ScrollFx } from '@/components/site/scroll-fx'
import { Services } from '@/components/site/services'
import { About, Statement, TrustStrip } from '@/components/site/statement-about'

export default function Home() {
  return (
    <ScrollFx>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-coffee focus:px-4 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <Loader />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Statement />
        <About />
        <Mechanical />
        <Restoration />
        <Ppf />
        <Ceramic />
        <Detailing />
        <Services />
        <Transformations />
        <Gallery />
        <Reviews />
        <Process />
        <Booking />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <FloatingActions afterHero />
    </ScrollFx>
  )
}
