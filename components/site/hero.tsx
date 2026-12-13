'use client'

import { ArrowDown, MessageCircle, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { whatsappLink } from '@/lib/site'
import { Cta } from './cta'
import { compactDevice, motionQuery } from './motion'

function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const [source, setSource] = useState('')
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const motion = matchMedia(motionQuery)
    const portrait = matchMedia('(max-aspect-ratio: 6/5)')
    const choose = () => {
      setReady(false)
      setSource(motion.matches && !compactDevice()
        ? portrait.matches ? '/videos/hero-mobile.mp4' : '/videos/hero-desktop.mp4'
        : '')
    }
    const timer = window.setTimeout(choose, 650)
    motion.addEventListener('change', choose)
    portrait.addEventListener('change', choose)
    return () => {
      clearTimeout(timer)
      motion.removeEventListener('change', choose)
      portrait.removeEventListener('change', choose)
    }
  }, [])

  useEffect(() => {
    const film = video.current
    if (!film) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) void film.play().catch(() => {})
      else film.pause()
    })
    io.observe(film)
    return () => io.disconnect()
  }, [source, paused])

  return (
    <>
      <div data-hero-media className="absolute inset-0">
        <div data-camera className="absolute inset-0">
          <picture>
            <source media="(max-aspect-ratio: 6/5)" srcSet="/images/hero-mobile.webp" />
            {/* The two art-directed posters have different compositions. Fetch only the matching one. */}
            <img className="hero-frame" src="/images/hero.webp" alt="" fetchPriority="high" width="1344" height="756" />
          </picture>
          {source && (
            <video
              key={source}
              ref={video}
              src={source}
              className={`hero-frame transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
              muted loop playsInline disablePictureInPicture aria-hidden="true" tabIndex={-1}
              onPlaying={() => setReady(true)}
              onError={() => setReady(false)}
            />
          )}
        </div>
        <div className="hero-shade absolute inset-0" />
        <div data-light aria-hidden="true" className="pointer-events-none absolute inset-0" />
      </div>
      {source && ready && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="film-toggle absolute z-10 grid size-11 place-items-center rounded-full border border-ivory/50 bg-ink/30 transition-colors hover:bg-ivory hover:text-ink"
          aria-label={paused ? 'Play background video' : 'Pause background video'}
        >
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
      )}
    </>
  )
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-svh overflow-hidden bg-[#191613] text-ivory">
      <HeroFilm />
      <div className="hero-inner relative mx-auto flex w-full max-w-[1680px] flex-col">
        <div data-hero-copy className="hero-copy flex flex-1 flex-col">
          <div className="hero-type">
            <p data-hero-label className="flex items-center gap-3 font-mono text-[.68rem] tracking-[.19em] uppercase text-[#ebd3ab] sm:text-xs">
              <span className="h-px w-9 bg-bronze" aria-hidden="true" />
              Kukatpally · Hyderabad
            </p>
            <h1 id="hero-title" className="display hero-title" aria-label="Beyond ordinary. Built for more.">
              <span className="mask-line"><span>Beyond</span></span>
              <span className="mask-line"><span className="text-[#dfbf90]">Ordinary.</span></span>
              <span className="mask-line"><span>Built For More.</span></span>
            </h1>
            <p data-hero-detail className="hero-summary max-w-[37ch] text-pretty text-ivory/95">
              Precision mechanical works, expert restoration, and premium automotive protection.
            </p>
          </div>
          <div className="hero-actions flex flex-wrap gap-3">
            <Cta href="#booking" variant="bronze">Book Service</Cta>
            <Cta
              href={whatsappLink('Hello ADD-ONS AUTOMOTIVE, I would like to enquire about a service.')}
              variant="light" arrow={false} external className="bg-ink/25"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </Cta>
          </div>
        </div>
        <div data-hero-detail className="hero-index flex items-center justify-between border-t border-ivory/30 font-mono text-[.675rem] tracking-[.18em] uppercase">
          <p className="flex items-center gap-[1.15vw]">
            Mechanical <i /> Restoration <i /> Protection <i /> Detailing
          </p>
          <a href="#statement" className="flex min-h-11 items-center gap-3">
            Scroll <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
