let activeRafId: number | null = null

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
}

function cancelActiveScroll() {
  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId)
    activeRafId = null
  }
}

export function smoothScrollToY(targetY: number, duration = 680) {
  cancelActiveScroll()

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || duration <= 0) {
    window.scrollTo(0, targetY)
    return
  }

  const startY = window.scrollY
  const delta = targetY - startY
  if (Math.abs(delta) < 2) {
    window.scrollTo(0, targetY)
    return
  }

  const startTime = performance.now()

  const interrupt = () => {
    cancelActiveScroll()
    cleanup()
  }

  const cleanup = () => {
    window.removeEventListener('wheel', interrupt)
    window.removeEventListener('touchstart', interrupt)
    window.removeEventListener('keydown', interrupt)
  }

  window.addEventListener('wheel', interrupt, { passive: true, once: true })
  window.addEventListener('touchstart', interrupt, { passive: true, once: true })
  window.addEventListener('keydown', interrupt, { passive: true, once: true })

  const step = (now: number) => {
    const elapsed = now - startTime
    const progress = Math.min(1, elapsed / duration)
    const eased = easeInOutQuart(progress)
    window.scrollTo(0, startY + delta * eased)

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step)
    } else {
      activeRafId = null
      cleanup()
    }
  }

  activeRafId = requestAnimationFrame(step)
}

export function smoothScrollToSection(sectionId: string, duration = 680) {
  if (sectionId === 'hero' || sectionId === 'home') {
    smoothScrollToY(0, duration)
    return
  }

  const target = document.getElementById(sectionId)
  if (!target) return

  const header = document.querySelector('header')
  const headerOffset = header ? header.getBoundingClientRect().height : 59
  const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset)
  smoothScrollToY(targetY, duration)
}
