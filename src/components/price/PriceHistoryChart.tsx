import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { clsx } from 'clsx'
import type { PriceHistoryPoint } from '@/types'
import { formatCurrency, formatDateShort } from '@/utils/format'

type Range = '7d' | '30d' | '90d' | '1y'

const RANGE_DAYS: Record<Range, number> = { '7d': 7, '30d': 30, '90d': 90, '1y': 365 }
const RANGE_LABELS: Record<Range, string> = {
  '7d': '7 dias',
  '30d': '30 dias',
  '90d': '90 dias',
  '1y': '1 ano',
}

export function PriceHistoryChart({ history }: { history: PriceHistoryPoint[] }) {
  const [range, setRange] = useState<Range>('30d')

  const filtered = useMemo(() => {
    const days = RANGE_DAYS[range]
    const cutoff = Date.now() - days * 86_400_000
    return history.filter((p) => new Date(p.date).getTime() >= cutoff)
  }, [history, range])

  if (history.length === 0) {
    return (
      <p className="text-sm text-[var(--text-secondary)]">Sem histórico disponível para este combustível.</p>
    )
  }

  return (
    <div>
      <div className="mb-3 flex gap-1.5">
        {(Object.keys(RANGE_DAYS) as Range[]).map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={clsx(
              'rounded-full px-3 py-1 text-xs font-medium transition-colors',
              range === r
                ? 'bg-brand-500 text-white'
                : 'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:brightness-95',
            )}
          >
            {RANGE_LABELS[r]}
          </button>
        ))}
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filtered} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#229a5f" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#229a5f" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={formatDateShort}
              tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
              axisLine={false}
              tickLine={false}
              minTickGap={30}
            />
            <YAxis
              domain={['dataMin - 0.2', 'dataMax + 0.2']}
              tickFormatter={(v: number) => `R$${v.toFixed(1)}`}
              tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip
              formatter={(value) => [formatCurrency(Number(value)), 'Preço']}
              labelFormatter={(label) => formatDateShort(String(label))}
              contentStyle={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#229a5f"
              strokeWidth={2}
              fill="url(#priceGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
