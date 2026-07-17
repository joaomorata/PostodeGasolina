import { Bell, Info, LogOut, Moon } from 'lucide-react'
import { PageShell } from '@/layouts/PageShell'
import { Card } from '@/components/ui/Card'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { useThemeStore } from '@/store/themeStore'

export function SettingsPage() {
  const mode = useThemeStore((s) => s.mode)

  return (
    <PageShell title="Configurações" maxWidth="max-w-xl">
      <Card className="divide-y divide-[var(--border-subtle)] p-1">
        <SettingRow
          icon={<Moon className="h-4 w-4" />}
          title="Tema"
          description={mode === 'dark' ? 'Escuro' : 'Claro'}
        >
          <ThemeToggle />
        </SettingRow>
        <SettingRow
          icon={<Bell className="h-4 w-4" />}
          title="Alertas de preço"
          description="Receba notificações quando um combustível atingir seu preço-alvo"
        >
          <input
            type="checkbox"
            defaultChecked
            className="h-4 w-4 accent-brand-500"
            aria-label="Ativar alertas de preço"
          />
        </SettingRow>
        <SettingRow
          icon={<Info className="h-4 w-4" />}
          title="Sobre o Radar Combustível"
          description="Versão 1.0.0 · dados demonstrativos"
        />
      </Card>

      <button className="mt-4 flex w-full items-center gap-2 rounded-xl border border-red-200 p-3 text-sm font-medium text-red-500 hover:bg-red-50 dark:border-red-900/40 dark:hover:bg-red-900/10">
        <LogOut className="h-4 w-4" /> Sair da conta
      </button>
    </PageShell>
  )
}

function SettingRow({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3 p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface-2)] text-[var(--text-secondary)]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {description && <p className="text-xs text-[var(--text-secondary)]">{description}</p>}
      </div>
      {children}
    </div>
  )
}
