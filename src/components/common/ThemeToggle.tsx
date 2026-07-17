import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { useThemeStore } from '@/store/themeStore'

export function ThemeToggle() {
  const { mode, toggle } = useThemeStore()
  const isDark = mode === 'dark'

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
      aria-pressed={isDark}
      className="relative flex h-9 w-16 items-center rounded-full bg-[var(--bg-surface-2)] px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-elevated)] shadow-sm"
        style={{ marginLeft: isDark ? 'calc(100% - 1.75rem)' : 0 }}
      >
        {isDark ? <Moon className="h-4 w-4 text-brand-400" /> : <Sun className="h-4 w-4 text-accent-500" />}
      </motion.span>
    </button>
  )
}
