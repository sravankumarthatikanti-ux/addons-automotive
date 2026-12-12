import type { MetadataRoute } from 'next'
import { business, services } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: business.website, priority: 1 },
    ...services.map((s) => ({ url: `${business.website}/services/${s.slug}`, priority: 0.8 })),
    { url: `${business.website}/privacy`, priority: 0.2 },
  ]
}
