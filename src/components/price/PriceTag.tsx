import { BadgeCheck } from 'lucide-react'
import { clsx } from 'clsx'
import type { PriceReport } from '@/types'
import { formatCurrency, formatRelativeTime } from '@/utils/format'

export function PriceTag({
  report,
  size = 'md',
}: {
  report: PriceReport | undefined
  size?: 'sm' | 'md' | 'lg'
}) {
  if (!report) {
    return <span className="text-sm text-[var(--text-tertiary)]">Sem dados</span>
  }

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  }

  return (
    <div className="flex items-baseline gap-1.5">
      <span className={clsx('font-display font-bold text-[var(--text-primary)]', sizeClasses[size])}>
        {formatCurrency(report.price)}
      </span>
      {report.verified && (
        <span title="Preço verificado pela comunidade">
          <BadgeCheck className="h-4 w-4 text-brand-500" />
        </span>
      )}
      {size !== 'sm' && (
        <span className="text-xs text-[var(--text-tertiary)]">{formatRelativeTime(report.reportedAt)}</span>
      )}
    </div>
  )
}

export function ConfidenceBar({ confidence }: { confidence: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
        <div
          className={clsx(
            'h-full rounded-full transition-all',
            confidence >= 70 ? 'bg-brand-500' : confidence >= 40 ? 'bg-amber-400' : 'bg-red-400',
          )}
          style={{ width: `${confidence}%` }}
        />
      </div>
      <span className="text-xs font-medium text-[var(--text-tertiary)]">{confidence}%</span>
    </div>
  )
}
