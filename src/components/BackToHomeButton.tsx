import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { smoothScrollToSection } from '../utils/smoothScroll'

interface BackToHomeButtonProps {
  onBackHome: () => void
  hidden?: boolean
}

/** Compact arrow-only Neo-Brutalist Back-to-Home button with scroll progress and automatic CTA/Footer avoidance. */
export default function BackToHomeButton({
  onBackHome,
  hidden = false,
}: BackToHomeButtonProps) {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)
  const [bottomOffset, setBottomOffset] = useState(20)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const syncState = () => {
      const scrollY = window.scrollY
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      )
      setProgress(Math.min(1, Math.max(0, scrollY / maxScroll)))

      // Hide floating button once the dedicated Footer HOME cell is visible
      const footerHomeBtn = document.getElementById('footer-home-btn')
      const footerHomeVisible =
        footerHomeBtn !== null &&
        footerHomeBtn.getBoundingClientRect().top <= window.innerHeight - 20

      setVisible(scrollY > 200 && !footerHomeVisible)

      const isSm = window.innerWidth >= 640
      const baseBottom = isSm ? 24 : 16
      const rightEdge = isSm ? 24 : 16
      const buttonSize = isSm ? 44 : 40
      const buttonWidth = buttonSize
      const buttonHeight = buttonSize
      let nextBottom = baseBottom

      // Avoid Footer edge & social icons before #footer-home-btn fully enters
      const footerEl = document.querySelector('footer')
      if (footerEl) {
        const footerOverlap = window.innerHeight - footerEl.getBoundingClientRect().top
        if (footerOverlap > 0) {
          nextBottom = Math.max(nextBottom, Math.round(footerOverlap + 14))
        }
      }

      // Avoid About CTA button on ultra-narrow viewports if horizontally close
      const aboutBtn = document.getElementById('about-profile-btn')
      if (aboutBtn) {
        const rect = aboutBtn.getBoundingClientRect()
        const horizOverlap = rect.right > window.innerWidth - rightEdge - buttonWidth - 10
        const vertOverlap =
          rect.bottom > window.innerHeight - nextBottom - buttonHeight &&
          rect.top < window.innerHeight - nextBottom
        if (horizOverlap && vertOverlap) {
          nextBottom = Math.max(nextBottom, Math.round(window.innerHeight - rect.top + 10))
        }
      }

      setBottomOffset(nextBottom)
    }

    syncState()
    window.addEventListener('scroll', syncState, { passive: true })
    window.addEventListener('resize', syncState, { passive: true })
    return () => {
      window.removeEventListener('scroll', syncState)
      window.removeEventListener('resize', syncState)
    }
  }, [])

  const handleClick = () => {
    onBackHome()
    smoothScrollToSection('hero', 680)
    window.history.replaceState(null, '', '#hero')
  }

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ bottom: bottomOffset }}
          className="fixed right-4 sm:right-6 z-30 group size-10 sm:size-11 inline-flex items-center justify-center overflow-hidden border-[2.5px] border-black bg-[#FDE047] hover:bg-[#facc15] text-black nb-home-pill hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 cursor-pointer no-print"
          aria-label={t.footer.backToHomeAria}
          title={t.footer.backToHomeAria}
        >
          <span className="flex items-center justify-center pb-[2px]">
            <ArrowUp
              size={18}
              strokeWidth={2.75}
              className="transition-transform duration-150 group-hover:-translate-y-0.5"
            />
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[3px] bg-black/15"
          >
            <span
              className="block h-full bg-[#7B4DFF] transition-[width] duration-75"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
