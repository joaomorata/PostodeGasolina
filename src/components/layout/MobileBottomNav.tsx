import { NavLink } from 'react-router-dom'
import { BarChart3, Heart, Map, Plus, User } from 'lucide-react'
import { clsx } from 'clsx'

const ITEMS = [
  { to: '/', label: 'Mapa', icon: Map },
  { to: '/favoritos', label: 'Favoritos', icon: Heart },
  { to: '/enviar-preco', label: 'Enviar', icon: Plus, isCta: true },
  { to: '/estatisticas', label: 'Stats', icon: BarChart3 },
  { to: '/perfil', label: 'Perfil', icon: User },
]

export function MobileBottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[900] flex items-center justify-around border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur md:hidden"
      aria-label="Navegação principal"
    >
      {ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            clsx(
              'flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium',
              item.isCta
                ? 'bg-brand-500 text-white shadow-md -mt-5 px-4 py-3'
                : isActive
                  ? 'text-brand-600 dark:text-brand-300'
                  : 'text-[var(--text-tertiary)]',
            )
          }
        >
          <item.icon className={clsx(item.isCta ? 'h-5 w-5' : 'h-5 w-5')} />
          {!item.isCta && item.label}
        </NavLink>
      ))}
    </nav>
  )
}
