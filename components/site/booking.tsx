'use client'

import { Check, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { business, carBrands, services, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { MaskHeading, SectionLabel } from './primitives'

type Fields = {
  name: string
  phone: string
  brand: string
  model: string
  service: string
  date: string
  time: string
  message: string
}

const empty: Fields = { name: '', phone: '', brand: '', model: '', service: '', date: '', time: '', message: '' }

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!f.brand) e.brand = 'Select your car brand.'
  if (f.model.trim().length < 1) e.model = 'Enter your car model.'
  if (!f.service) e.service = 'Select a service.'
  if (!f.date) e.date = 'Choose a preferred date.'
  if (!f.time) e.time = 'Choose a preferred time.'
  return e
}

const fieldBase =
  'min-h-12 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-base outline-none transition-colors focus:border-coffee focus-visible:outline-none aria-[invalid=true]:border-destructive'

export function Booking() {
  const [f, setF] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const today = new Date().toISOString().split('T')[0]

  function set<K extends keyof Fields>(k: K, v: string) {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`bk-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    const msg = [
      'Hello ADD-ONS AUTOMOTIVE, I would like to book a service.',
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Car: ${f.brand} ${f.model.trim()}`,
      `Service: ${f.service}`,
      `Preferred: ${f.date} at ${f.time}`,
      f.message.trim() ? `Notes: ${f.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
    setTimeout(() => setStatus('sent'), 400)
  }

  function field(
    k: keyof Fields,
    label: string,
    input: React.ReactNode,
    className?: string,
  ) {
    return (
      <div className={cn('flex flex-col gap-1', className)}>
        <label htmlFor={`bk-${k}`} className="label text-espresso">
          {label}
        </label>
        {input}
        <p id={`bk-${k}-err`} className="min-h-5 text-sm text-destructive" aria-live="polite">
          {errors[k]}
        </p>
      </div>
    )
  }

  const a11y = (k: keyof Fields) => ({
    id: `bk-${k}`,
    'aria-invalid': Boolean(errors[k]),
    'aria-describedby': `bk-${k}-err`,
  })

  return (
    <section id="booking" aria-labelledby="booking-title" className="relative bg-warmgrey py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionLabel>Book a Service</SectionLabel>
          <MaskHeading
            id="booking-title"
            className="display-lg"
            lines={[{ text: 'Your car' }, { text: 'deserves more.', className: 'text-coffee' }]}
          />
          <p data-reveal className="max-w-md text-base leading-relaxed text-pretty">
            Share a few details and we&apos;ll prepare your request in WhatsApp. Our team will confirm your
            slot once they receive it.
          </p>
          <figure data-clip className="relative hidden aspect-[4/3] overflow-hidden lg:block">
            <Image src="/images/headlight.webp" alt="" fill sizes="40vw" className="object-cover" />
          </figure>
        </div>

        <div className="lg:col-span-7">
          {status === 'sent' ? (
            <div role="status" className="flex h-full flex-col justify-center gap-6 border border-ink/20 bg-ivory p-8 md:p-12">
              <span className="flex size-14 items-center justify-center bg-coffee text-ivory">
                <Check className="size-6" aria-hidden="true" />
              </span>
              <h3 className="display text-5xl">Almost there.</h3>
              <p className="max-w-md leading-relaxed">
                We&apos;ve opened WhatsApp with your booking details. Please tap <strong>Send</strong> in WhatsApp
                to submit your request — our team will confirm your appointment there. If WhatsApp didn&apos;t
                open, call us on{' '}
                <a href={business.phoneHref} className="underline underline-offset-4">
                  {business.phoneDisplay}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setF(empty)
                  setStatus('idle')
                }}
                className="label self-start underline underline-offset-4"
              >
                Start a new request
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="grid gap-x-8 gap-y-4 bg-ivory p-6 md:grid-cols-2 md:p-10">
              {field('name', 'Full name', <input {...a11y('name')} autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} className={fieldBase} />)}
              {field(
                'phone',
                'Phone number',
                <input {...a11y('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxx xxxxx" value={f.phone} onChange={(e) => set('phone', e.target.value)} className={fieldBase} />,
              )}
              {field(
                'brand',
                'Car brand',
                <select {...a11y('brand')} value={f.brand} onChange={(e) => set('brand', e.target.value)} className={fieldBase}>
                  <option value="">Select brand</option>
                  {carBrands.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>,
              )}
              {field('model', 'Car model', <input {...a11y('model')} placeholder="e.g. Creta" value={f.model} onChange={(e) => set('model', e.target.value)} className={fieldBase} />)}
              {field(
                'service',
                'Service required',
                <select {...a11y('service')} value={f.service} onChange={(e) => set('service', e.target.value)} className={fieldBase}>
                  <option value="">Select service</option>
                  {services.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                </select>,
                'md:col-span-2',
              )}
              {field('date', 'Preferred date', <input {...a11y('date')} type="date" min={today} value={f.date} onChange={(e) => set('date', e.target.value)} className={fieldBase} />)}
              {field('time', 'Preferred time', <input {...a11y('time')} type="time" value={f.time} onChange={(e) => set('time', e.target.value)} className={fieldBase} />)}
              {field(
                'message',
                'Additional message (optional)',
                <textarea {...a11y('message')} rows={3} maxLength={500} value={f.message} onChange={(e) => set('message', e.target.value)} className={cn(fieldBase, 'resize-none')} />,
                'md:col-span-2',
              )}
              <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                <p className="text-sm leading-relaxed text-espresso">Submitting opens WhatsApp with your details pre-filled.</p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-coffee px-8 font-mono text-xs tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-espresso disabled:opacity-70"
                >
                  {status === 'sending' && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                  Book Appointment
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
