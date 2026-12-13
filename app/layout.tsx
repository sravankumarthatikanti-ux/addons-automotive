import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, IBM_Plex_Mono, Manrope } from 'next/font/google'
import { business } from '@/lib/site'
import './globals.css'

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
})
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(business.website),
  title: {
    default: 'ADD-ONS AUTOMOTIVE | Car Repair, Mechanical Works & PPF in Kukatpally, Hyderabad',
    template: '%s | ADD-ONS AUTOMOTIVE',
  },
  description:
    'Mechanical works, car servicing, denting and painting, accident repair, paint protection film, ceramic coating and premium detailing in Kukatpally, Hyderabad.',
  keywords: [
    'car repair service in Kukatpally',
    'mechanical works in Hyderabad',
    'car mechanic in Kukatpally',
    'car servicing in Hyderabad',
    'denting and painting in Kukatpally',
    'car accident repair in Hyderabad',
    'paint protection film in Hyderabad',
    'PPF in Kukatpally',
    'ceramic coating in Hyderabad',
    'car detailing in Kukatpally',
  ],
  openGraph: {
    title: 'ADD-ONS AUTOMOTIVE — Beyond Ordinary. Built For More.',
    description:
      'Precision mechanical works, expert restoration and premium automotive protection in Kukatpally, Hyderabad.',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
    type: 'website',
    locale: 'en_IN',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#F5F1EB',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: business.name,
  url: business.website,
  telephone: '+919858049999',
  image: `${business.website}/images/og.jpg`,
  hasMap: business.mapsUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  areaServed: 'Hyderabad',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`bg-background ${barlow.variable} ${manrope.variable} ${plexMono.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
