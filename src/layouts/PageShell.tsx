import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { Sidebar } from '@/components/layout/Sidebar'
import { Button } from '@/components/ui/Button'

interface PageShellProps {
  title?: string
  children: ReactNode
  showBack?: boolean
  maxWidth?: string
}

export function PageShell({ title, children, showBack = true, maxWidth = 'max-w-5xl' }: PageShellProps) {
  const navigate = useNavigate()

  return (
    <div className="flex h-full w-full">
      <Sidebar>
        <SecondaryNavHint />
      </Sidebar>

      <div className="flex h-full flex-1 flex-col overflow-hidden">
        <header className="flex items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden">
          {showBack && (
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Voltar">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <Logo compact />
          {title && <h1 className="flex-1 truncate font-display text-base font-semibold">{title}</h1>}
          <ThemeToggle />
        </header>

        {title && (
          <div className="hidden items-center justify-between border-b border-[var(--border-subtle)] px-8 py-5 md:flex">
            <h1 className="font-display text-2xl font-bold">{title}</h1>
          </div>
        )}

        <main
          className={`flex-1 overflow-y-auto px-4 py-5 pb-24 md:px-8 md:py-6 md:pb-6 ${maxWidth} mx-auto w-full`}
        >
          {children}
        </main>
      </div>

      <MobileBottomNav />
    </div>
  )
}

function SecondaryNavHint() {
  return (
    <p className="px-1 pt-2 text-xs text-[var(--text-tertiary)]">
      Use o mapa para encontrar postos próximos e comparar preços em tempo real.
    </p>
  )
}
