import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Rocket, Server, X } from 'lucide-react'

interface ComingSoonToastProps {
  visible: boolean
  onClose: () => void
  mode?: 'demo' | 'blog'
}

export default function ComingSoonToast({
  visible,
  onClose,
  mode = 'demo',
}: ComingSoonToastProps) {
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(onClose, 5000)
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [visible, onClose])

  const isBlog = mode === 'blog'

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-[3px] cursor-pointer"
            aria-hidden="true"
          />

          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-label={isBlog ? 'Blog coming soon' : 'Project deployment notice'}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-white border-[3px] border-black shadow-[8px_8px_0px_#000] overflow-hidden"
          >
            {/* Header Strip */}
            <div
              className={`flex items-center justify-between px-4 py-2.5 border-b-[3px] border-black ${
                isBlog ? 'bg-[#7B4DFF] text-white' : 'bg-[#B6F336] text-black'
              }`}
            >
              <span className="font-mono-brutal text-[11px] font-bold uppercase tracking-wider">
                {isBlog ? 'BLOG // COMING SOON' : 'DEPLOY_STATUS // LOCAL READY'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="size-7 flex items-center justify-center bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#FF7EA5] cursor-pointer"
                aria-label="Close notice"
              >
                <X size={14} strokeWidth={2.75} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 text-center flex flex-col items-center">
              <div
                className={`size-14 mb-4 flex items-center justify-center border-[3px] border-black shadow-[4px_4px_0px_#000] ${
                  isBlog ? 'bg-[#FF7EA5]' : 'bg-[#7B4DFF] text-white'
                }`}
              >
                {isBlog ? <BookOpen size={26} /> : <Rocket size={26} />}
              </div>

              <h3 className="font-display text-lg sm:text-xl font-black uppercase text-black mb-2">
                {isBlog ? 'ENGINEERING BLOG COMING SOON!' : 'PROJECT BUILT & READY!'}
              </h3>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F3F3EE] border-2 border-black font-mono-brutal text-[10px] font-bold uppercase tracking-wider mb-3">
                <Server size={12} />
                <span>
                  {isBlog ? 'STATUS: WRITING FIRST POSTS' : 'STATUS: PENDING PUBLIC DEPLOY'}
                </span>
              </div>

              <p className="font-mono-brutal text-xs text-black/80 leading-relaxed mb-5 max-w-sm">
                {isBlog
                  ? 'Articles on Full-Stack Engineering with Next.js, Laravel, Express.js, and Django are currently in progress.'
                  : 'This application is built and runs locally or on an internal corporate network, so a public live demo URL is not exposed.'}
              </p>

              <button
                type="button"
                onClick={onClose}
                className="nb-btn w-full bg-[#B6F336] text-black py-2.5 text-xs"
              >
                GOT IT
              </button>
            </div>

            {/* Auto-dismiss progress bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 5, ease: 'linear' }}
              className="h-1.5 bg-[#7B4DFF] origin-left border-t-2 border-black"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
