import { useEffect, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface NeoModalProps {
  open: boolean
  onClose: () => void
  title: string
  headerBg?: string
  maxWidthClass?: string
  headerRight?: ReactNode
  printRoot?: boolean
  children: ReactNode
}

export default function NeoModal({
  open,
  onClose,
  title,
  headerBg = 'bg-[#B6F336]',
  maxWidthClass = 'max-w-4xl',
  headerRight,
  printRoot = false,
  children,
}: NeoModalProps) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <dialog
          open
          className={`fixed inset-0 z-50 m-0 h-full w-full max-h-none max-w-none overflow-y-auto border-0 bg-transparent p-0 text-inherit ${printRoot ? 'print-resume-root' : ''}`}
          aria-modal="true"
          aria-label={title}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-[3px] no-print"
            aria-hidden="true"
          />

          {/* Centering Wrapper */}
          <div className={`flex min-h-full items-center justify-center p-3 sm:p-6 ${printRoot ? 'print:p-0' : ''}`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`relative z-10 w-full ${maxWidthClass} bg-white border-[3px] border-black shadow-[8px_8px_0px_#000] ${
                printRoot ? 'print:border-0 print:shadow-none print:max-w-full' : ''
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div
                className={`sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b-[3px] border-black no-print ${headerBg}`}
              >
                <span className="font-mono-brutal text-xs font-bold uppercase tracking-wider text-black truncate">
                  {title}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  {headerRight}
                  <button
                    type="button"
                    onClick={onClose}
                    className="size-8 flex items-center justify-center bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#FF7EA5] transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={16} strokeWidth={2.75} />
                  </button>
                </div>
              </div>

              {children}
            </motion.div>
          </div>
        </dialog>
      )}
    </AnimatePresence>
  )
}
