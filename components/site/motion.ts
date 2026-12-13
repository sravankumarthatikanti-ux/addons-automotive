export const motionQuery = '(prefers-reduced-motion: no-preference)'
export const timing = { reveal: 0.8, stagger: 0.085, ease: 'power3.out' } as const

export function compactDevice() {
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }).connection
  return Boolean(connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? '') ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2))
}
