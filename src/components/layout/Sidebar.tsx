import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BarChart3, Heart, Plus, Settings, User } from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Button } from '@/components/ui/Button'
import { clsx } from 'clsx'

const NAV_ITEMS = [
  { to: '/favoritos', label: 'Favoritos', icon: Heart },
  { to: '/estatisticas', label: 'Estatísticas', icon: BarChart3 },
  { to: '/perfil', label: 'Perfil', icon: User },
  { to: '/configuracoes', label: 'Configurações', icon: Settings },
]

export function Sidebar({ children }: { children: ReactNode }) {
  return (
    <aside className="hidden h-full w-[400px] shrink-0 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] md:flex">
      <div className="flex items-center justify-between px-5 pt-5">
        <Logo />
        <ThemeToggle />
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

      <div className="border-t border-[var(--border-subtle)] p-3">
        <Link to="/enviar-preco" className="mb-2 block">
          <Button className="w-full" size="lg">
            <Plus className="h-4 w-4" /> Enviar preço
          </Button>
        </Link>
        <nav className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
                )
              }
            >
              <item.icon className="h-4.5 w-4.5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}
