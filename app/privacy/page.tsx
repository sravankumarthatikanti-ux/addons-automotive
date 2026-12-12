import type { Metadata } from 'next'
import Link from 'next/link'
import { Wordmark } from '@/components/site/primitives'
import { business } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How ADD-ONS AUTOMOTIVE handles the information you share with us.',
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 px-5 py-16 md:py-24">
      <Link href="/" aria-label="ADD-ONS AUTOMOTIVE home">
        <Wordmark />
      </Link>
      <h1 className="display display-md">Privacy Policy</h1>
      <div className="flex flex-col gap-5 leading-relaxed">
        <p>
          This website does not store booking or enquiry details on its own servers. When you submit the booking
          or enquiry form, your details are placed into a WhatsApp message that you choose to send to{' '}
          {business.name}.
        </p>
        <p>
          Information you send us by WhatsApp or phone — such as your name, phone number and vehicle details — is
          used only to respond to your enquiry and arrange your service.
        </p>
        <p>
          The contact section embeds Google Maps, which is subject to Google&apos;s own privacy policy.
        </p>
        <p>
          For any questions about your information, call us on{' '}
          <a href={business.phoneHref} className="underline underline-offset-4">
            {business.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </main>
  )
}
