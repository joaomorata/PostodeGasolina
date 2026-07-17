import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="relative z-10 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-[var(--radius-card)] bg-[var(--bg-elevated)] shadow-2xl border border-[var(--border-subtle)]"
          >
            {title && (
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-4">
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">{title}</h2>
                <button
                  onClick={onClose}
                  aria-label="Fechar"
                  className="rounded-full p-1.5 text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
            <div className="p-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

/** Usado em mobile para filtros, menus e detalhes rápidos. */
export function BottomSheet({ open, onClose, title, children }: BottomSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[1200] flex items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-[var(--bg-elevated)] pb-[env(safe-area-inset-bottom)] shadow-2xl"
          >
            <div className="sticky top-0 bg-[var(--bg-elevated)] pt-3">
              <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-[var(--border-subtle)]" />
              {title && (
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 pb-3">
                  <h2 className="font-display text-lg font-semibold">{title}</h2>
                  <button
                    onClick={onClose}
                    aria-label="Fechar"
                    className="rounded-full p-1.5 text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
            <div className="p-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
