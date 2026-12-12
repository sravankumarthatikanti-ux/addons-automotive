'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'aa-intro-seen'

export function announceIntroDone() {
  ;(window as unknown as { __aaIntroDone?: boolean }).__aaIntroDone = true
  window.dispatchEvent(new Event('aa:intro-done'))
}

export function Loader() {
  const [visible, setVisible] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const seen = sessionStorage.getItem(STORAGE_KEY) === '1'
    if (seen || reduce) {
      setVisible(false)
      announceIntroDone()
      return
    }
    sessionStorage.setItem(STORAGE_KEY, '1')
    const t = setTimeout(() => {
      setVisible(false)
      announceIntroDone()
    }, 1700)
    return () => clearTimeout(t)
  }, [reduce])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading ADD-ONS AUTOMOTIVE"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ivory"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden">
            <motion.p
              className="display text-[clamp(2.75rem,10vw,6rem)] text-ink"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              Add<span className="text-coffee">—</span>Ons
            </motion.p>
          </div>
          <div className="relative h-px w-48 overflow-hidden bg-ink/15">
            <motion.span
              className="absolute inset-y-0 left-0 w-full origin-left bg-coffee"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: 0.25 }}
            />
          </div>
          <motion.p
            className="label text-espresso"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.42em' }}
            transition={{ duration: 0.9, delay: 0.45 }}
          >
            Automotive
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
