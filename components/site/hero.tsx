'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Pause, Play } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { business, whatsappLink } from '@/lib/site'
import { Cta } from './cta'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Optional cinematic loop: drop `hero.webm` and/or `hero.mp4` into /public/videos.
 * Until then the generated still (/public/images/hero.png) is used as the poster.
 */
const VIDEO_SOURCES = [
  { src: '/videos/hero.webm', type: 'video/webm' },
  { src: '/videos/hero.mp4', type: 'video/mp4' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoReady, setVideoReady] = useState(false)
  const [playing, setPlaying] = useState(true)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
        tl.from('[data-hero-media]', { scale: 1.18, duration: 2.2, ease: 'power2.out' })
          .from('[data-hero-label]', { autoAlpha: 0, y: 16, duration: 0.8 }, 0.3)
          .from('[data-hero-line] > span', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.4)
          .from('[data-hero-fade]', { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.1 }, 1)

        const play = () => tl.play()
        const w = window as unknown as { __aaIntroDone?: boolean }
        if (w.__aaIntroDone) play()
        else window.addEventListener('aa:intro-done', play, { once: true })

        gsap.to('[data-hero-media]', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-copy]', {
          yPercent: -18,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        return () => window.removeEventListener('aa:intro-done', play)
      })
    },
    { scope: root },
  )

  function toggleVideo() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-espresso text-ivory"
    >
      <div data-hero-media className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <video
          ref={videoRef}
          className={`absolute inset-0 size-full object-cover object-[70%_center] transition-opacity duration-1000 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
        >
          {VIDEO_SOURCES.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(53_40_32/0.88)_0%,rgb(53_40_32/0.55)_45%,rgb(53_40_32/0)_75%)] max-md:bg-[linear-gradient(0deg,rgb(53_40_32/0.92)_15%,rgb(53_40_32/0.35)_70%)]"
      />

      <div
        data-hero-copy
        className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 pt-32 pb-16 md:px-10 md:pb-24"
      >
        <p data-hero-label className="label flex items-center gap-3 text-bronze">
          <span className="h-px w-10 bg-bronze" aria-hidden="true" />
          Kukatpally · Hyderabad
        </p>

        <h1 id="hero-title" className="display display-xl max-w-[12ch]">
          <span data-hero-line className="mask-line">
            <span>Beyond</span>
          </span>
          <span data-hero-line className="mask-line">
            <span className="text-bronze">Ordinary.</span>
          </span>
          <span data-hero-line className="mask-line">
            <span>Built For More.</span>
          </span>
        </h1>

        <p data-hero-fade className="max-w-md text-base leading-relaxed text-pretty text-ivory/85 md:text-lg">
          Precision mechanical works, expert restoration, and premium automotive protection.
        </p>

        <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
          <Cta href="#booking" variant="bronze">
            Book Your Service
          </Cta>
          <Cta href={whatsappLink('Hello ADD-ONS AUTOMOTIVE, I would like to enquire about a service.')} variant="light" external>
            WhatsApp Us
          </Cta>
        </div>

        <div data-hero-fade className="flex flex-wrap items-end justify-between gap-6 border-t border-ivory/20 pt-6">
          <p className="label text-ivory/70">
            Mechanical <span className="text-bronze">/</span> Restoration{' '}
            <span className="text-bronze">/</span> Protection <span className="text-bronze">/</span> Detailing
          </p>
          <div className="flex items-center gap-6">
            {videoReady && (
              <button
                type="button"
                onClick={toggleVideo}
                className="flex size-11 items-center justify-center border border-ivory/40 transition-colors hover:bg-ivory hover:text-ink"
                aria-label={playing ? 'Pause background video' : 'Play background video'}
              >
                {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
              </button>
            )}
            <a href="#statement" className="flex items-center gap-3 label text-ivory/70">
              Scroll
              <span className="relative block h-10 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
                <span className="absolute inset-0 animate-[scroll-cue_2s_ease-in-out_infinite] bg-ivory" />
              </span>
            </a>
          </div>
        </div>
        <span className="sr-only">Call us at {business.phoneDisplay}</span>
      </div>
    </section>
  )
}
