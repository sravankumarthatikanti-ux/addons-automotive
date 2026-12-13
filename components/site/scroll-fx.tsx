'use client'

import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRef } from 'react'
import { compactDevice, motionQuery, timing } from './motion'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

const { reveal, stagger, ease } = timing
const elements = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)
const enter = (trigger: Element) => ({ trigger, start: 'top 92%', once: true })

function opening() {
  if (location.hash || window.scrollY > 30) return
  let first = !compactDevice()
  try {
    first = first && !sessionStorage.getItem('aa-intro-seen')
  } catch {
    first = false
  }

  const scene = gsap.timeline({ defaults: { ease } })
  let letters: SplitText | undefined
  if (first) {
    letters = SplitText.create('[data-intro-name]', { type: 'chars' })
    scene.set('[data-intro]', { autoAlpha: 1 })
      .from(letters.chars, { yPercent: 90, opacity: 0, duration: .32, stagger: .06 }, 0)
      .fromTo('[data-glint]', { xPercent: -90, opacity: 1 }, { xPercent: 100, duration: .6, ease: 'sine.inOut' }, .14)
      .to('[data-intro]', { opacity: 0, duration: .35 }, .57)
      .set('[data-intro]', { visibility: 'hidden' })
      .fromTo('[data-hero-media]', { clipPath: 'inset(40% 0% 40% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: .77, ease: 'power4.out', clearProps: 'clipPath',
      }, .55)
    // Defer the flag until playback actually begins, including React strict mode remounts.
    scene.call(() => {
      try { sessionStorage.setItem('aa-intro-seen', '1') } catch { /* storage disabled */ }
    }, [], .12)
  }
  const start = first ? .61 : 0
  scene.from('[data-camera]', { scale: 1.07, duration: 1.3 }, start)
    .fromTo('[data-light]', { xPercent: -70, opacity: 1 }, { xPercent: 80, opacity: 0, duration: 1.45, ease: 'sine.inOut' }, start)
    .from('[data-navbar] > nav', { y: -15, opacity: 0, duration: .52, clearProps: 'transform,opacity' }, start)
    .from('[data-hero-label]', { y: 12, opacity: 0, duration: .5 }, start)
    .from('.hero-title .mask-line > span', { yPercent: 108, duration: .74, stagger, ease: 'power4.out' }, start + .05)
    .from('[data-hero-detail], .hero-actions a', { y: 14, opacity: 0, stagger: .07, duration: .48, clearProps: 'transform,opacity' }, start + .34)

  const skip = () => scene.progress(1)
  window.addEventListener('pointerdown', skip, { once: true })
  window.addEventListener('keydown', skip, { once: true })
  window.addEventListener('scroll', skip, { once: true, passive: true })
  return () => {
    window.removeEventListener('pointerdown', skip)
    window.removeEventListener('keydown', skip)
    window.removeEventListener('scroll', skip)
    letters?.revert()
  }
}

function camera() {
  const hero = elements('#home')[0]
  const layer = elements('[data-camera]')[0]
  const x = gsap.quickTo(layer, 'x', { duration: .55, ease })
  const y = gsap.quickTo(layer, 'y', { duration: .55, ease })
  const move = (event: PointerEvent) => {
    x((event.clientX / innerWidth - .5) * 14)
    y((event.clientY / innerHeight - .5) * 9)
  }
  const reset = () => { x(0); y(0) }
  hero.addEventListener('pointermove', move)
  hero.addEventListener('pointerleave', reset)
  return () => {
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', reset)
  }
}

function mechanicalRail() {
  const section = elements('#mechanical')[0]
  const track = elements('.mechanical-track')[0]
  section.setAttribute('data-rail', '')
  // CSS sticky keeps normal document scrolling and anchor navigation intact.
  const distance = () => Math.max(0, track.scrollWidth - section.clientWidth)
  const measure = () => section.style.setProperty('--travel', distance() + 'px')
  measure()
  const pan = gsap.to(track, {
    x: () => -distance(), ease: 'none',
    scrollTrigger: {
      trigger: section, start: 'top top', end: 'bottom bottom', scrub: true,
      invalidateOnRefresh: true, onRefreshInit: measure, refreshPriority: 1,
    },
  })
  gsap.fromTo('.mechanical-meter > div', { scaleX: .06 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
  })
  elements('[data-panel-picture]').forEach((image) => {
    gsap.fromTo(image, { scale: 1.12, xPercent: -3 }, {
      scale: 1.02, xPercent: 0, ease: 'none',
      scrollTrigger: { trigger: image.parentElement, containerAnimation: pan, start: 'left right', end: 'right center', scrub: true },
    })
  })
  return () => {
    section.removeAttribute('data-rail')
    section.style.removeProperty('--travel')
  }
}

function processTimeline() {
  const steps = elements('[data-step]')
  const line = elements('[data-process-line]')[0]
  if (!line) return
  let current = -1
  const activate = (index: number) => {
    if (current === index) return
    current = index
    steps.forEach((step, i) => step.toggleAttribute('data-current', i === index))
  }
  activate(0)
  gsap.from(line, {
    scaleY: 0, ease: 'none',
    scrollTrigger: {
      trigger: line.parentElement, start: 'top 62%', end: 'bottom 62%', scrub: true,
      onUpdate: ({ progress }) => activate(Math.min(steps.length - 1, Math.floor(progress * steps.length))),
    },
  })
  steps.forEach(step => {
    gsap.from(step.querySelectorAll('div > *'), {
      y: 22, opacity: .45, stagger, ease, duration: reveal, immediateRender: false, scrollTrigger: enter(step),
    })
  })
  return () => steps.forEach(step => step.removeAttribute('data-current'))
}

function sections(light: boolean) {
  elements('[data-lines]').forEach(heading => {
    gsap.from(heading.querySelectorAll('.mask-line > span'), {
      yPercent: 105, ease: 'power4.out', stagger, duration: reveal,
      immediateRender: false, scrollTrigger: enter(heading),
    })
  })
  elements('[data-reveal]:not(p, dl, ul), p.label[data-reveal]').forEach(el => {
    gsap.from(el, {
      y: 16, opacity: .6, delay: Number(el.dataset.delay ?? 0), ease, duration: .65,
      immediateRender: false, scrollTrigger: enter(el),
    })
  })
  elements('[data-clip], [data-service]').forEach((frame, i) => {
    const card = frame.hasAttribute('data-service')
    const mask = card || light ? 'inset(12% 0 0 0)' : i % 2 ? 'inset(0 0 0 35%)' : 'inset(0 35% 0 0)'
    gsap.fromTo(frame, { clipPath: mask }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease, duration: .9, delay: Number(frame.dataset.delay ?? 0),
      immediateRender: false, scrollTrigger: enter(frame), clearProps: 'clipPath',
    })
  })
  gsap.from('[data-words] > span', {
    xPercent: -5, opacity: .4, ease, duration: .95, stagger: .12,
    immediateRender: false, scrollTrigger: enter(elements('[data-words]')[0]),
  })
}

function depth() {
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
  })
    .to('[data-hero-media]', { yPercent: 12, scale: 1.09 }, 0)
    .to('[data-hero-copy]', { yPercent: -10, opacity: .18 }, 0)
  elements('[data-zoom], [data-parallax], [data-service-image]').forEach(el => {
    const backdrop = el.hasAttribute('data-parallax')
    gsap.fromTo(el, { scale: 1.13, yPercent: backdrop ? -5 : 0 }, {
      scale: backdrop ? 1.13 : 1, yPercent: backdrop ? 5 : 0, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })
}

export function ScrollFx({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const light = compactDevice()
    const mm = gsap.matchMedia()
    if (!light) {
      mm.add(motionQuery + ' and (min-width: 1024px) and (min-height: 640px) and (pointer: fine)', mechanicalRail)
      mm.add(motionQuery + ' and (min-width: 1024px) and (hover: hover) and (pointer: fine)', () => {
        depth()
        return camera()
      })
    }
    mm.add(motionQuery, () => {
      const stopIntro = opening()
      const stopProcess = processTimeline()
      sections(light || !matchMedia('(min-width: 1024px) and (pointer: fine)').matches)
      gsap.fromTo('[data-progress]', { scaleX: 0 }, {
        scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true },
      })
      return () => { stopIntro?.(); stopProcess?.() }
    })

    // Filter changes, responsive text and booking confirmation can change page height.
    let frame = 0
    let lastHeight = root.current!.offsetHeight
    const observer = new ResizeObserver(([entry]) => {
      const height = Math.round(entry.contentRect.height)
      if (height === lastHeight || document.querySelector('dialog[open]')) return
      lastHeight = height
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    observer.observe(root.current!)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      mm.revert()
    }
  }, { scope: root })

  return (
    <div ref={root} data-homepage>
      <div data-progress aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-bronze" style={{ transform: 'scaleX(0)' }} />
      {children}
    </div>
  )
}
