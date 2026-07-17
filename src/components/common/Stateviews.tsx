import type { ReactNode } from 'react'
import { Fuel, SearchX, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <div className="rounded-full bg-[var(--bg-surface-2)] p-4 text-[var(--text-tertiary)]">
        {icon ?? <SearchX className="h-6 w-6" />}
      </div>
      <p className="font-display text-base font-semibold text-[var(--text-primary)]">{title}</p>
      {description && <p className="max-w-xs text-sm text-[var(--text-secondary)]">{description}</p>}
      {action}
    </div>
  )
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyState
      icon={<WifiOff className="h-6 w-6" />}
      title="Algo deu errado"
      description="Não conseguimos carregar os dados agora. Verifique sua conexão e tente novamente."
      action={
        onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Tentar novamente
          </Button>
        )
      }
    />
  )
}

export function NoStationsFound({ onReset }: { onReset?: () => void }) {
  return (
    <EmptyState
      icon={<Fuel className="h-6 w-6" />}
      title="Nenhum posto encontrado"
      description="Tente ampliar a distância ou remover alguns filtros para ver mais resultados."
      action={
        onReset && (
          <Button variant="secondary" size="sm" onClick={onReset}>
            Limpar filtros
          </Button>
        )
      }
    />
  )
}
