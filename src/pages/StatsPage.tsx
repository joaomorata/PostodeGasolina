import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts'
import { Users, Fuel, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { PageShell } from '@/layouts/PageShell'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useCityAverages, useDashboardStats, useFuelPopularity } from '@/hooks/useStats'
import { FUEL_MAP } from '@/constants'
import { formatCurrency } from '@/utils/format'
import type { FuelType } from '@/types'

export function StatsPage() {
  const { data: stats, isLoading } = useDashboardStats()
  const [fuel] = useState<FuelType>('gasolina_comum')
  const { data: cityAverages } = useCityAverages(fuel)
  const { data: fuelPopularity } = useFuelPopularity()

  return (
    <PageShell title="Estatísticas" maxWidth="max-w-4xl">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatCard
          icon={<Fuel className="h-4 w-4" />}
          label="Postos cadastrados"
          value={stats?.totalStations}
          isLoading={isLoading}
        />
        <StatCard
          icon={<Users className="h-4 w-4" />}
          label="Usuários online"
          value={stats?.onlineUsers}
          isLoading={isLoading}
        />
        <StatCard
          icon={<TrendingUp className="h-4 w-4" />}
          label="Preços enviados hoje"
          value={stats?.pricesSubmittedToday}
          isLoading={isLoading}
        />
        <StatCard
          icon={<Wallet className="h-4 w-4" />}
          label="Economia média"
          value={stats ? formatCurrency(stats.averageSavings) : undefined}
          isLoading={isLoading}
        />
        <StatCard
          icon={<TrendingDown className="h-4 w-4" />}
          label="Cidade mais barata"
          value={stats?.cheapestCity}
          isLoading={isLoading}
        />
        <StatCard
          icon={<Fuel className="h-4 w-4" />}
          label="Preço médio nacional"
          value={stats ? formatCurrency(stats.nationalAveragePrice) : undefined}
          isLoading={isLoading}
        />
      </div>

      <Card className="mt-5 p-5">
        <h3 className="mb-1 font-display text-base font-semibold">
          Preço médio de Gasolina Comum por cidade
        </h3>
        <p className="mb-4 text-xs text-[var(--text-secondary)]">
          Comparação entre as cidades cobertas pelo Radar Combustível
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cityAverages ?? []} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={false} />
              <XAxis
                type="number"
                tickFormatter={(v: number) => `R$${v.toFixed(1)}`}
                tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="city"
                width={110}
                tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [formatCurrency(Number(value)), 'Média']}
                contentStyle={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="average" radius={[0, 6, 6, 0]}>
                {(cityAverages ?? []).map((entry, i) => (
                  <Cell key={entry.city} fill={i === 0 ? '#229a5f' : '#96c9ac'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="mt-5 p-5">
        <h3 className="mb-1 font-display text-base font-semibold">Combustível mais pesquisado</h3>
        <p className="mb-4 text-xs text-[var(--text-secondary)]">Últimos 30 dias, todas as cidades</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fuelPopularity ?? []} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
              <XAxis
                dataKey="fuel"
                tickFormatter={(f: FuelType) => FUEL_MAP[f].shortLabel}
                tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [Number(value), 'Buscas']}
                labelFormatter={(f) => FUEL_MAP[f as FuelType]?.label}
                contentStyle={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="searches" radius={[6, 6, 0, 0]}>
                {(fuelPopularity ?? []).map((entry) => (
                  <Cell key={entry.fuel} fill={FUEL_MAP[entry.fuel].color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </PageShell>
  )
}

function StatCard({
  icon,
  label,
  value,
  isLoading,
}: {
  icon: React.ReactNode
  label: string
  value: string | number | undefined
  isLoading: boolean
}) {
  return (
    <Card className="p-4">
      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
        {icon}
      </div>
      {isLoading ? (
        <Skeleton className="h-6 w-16" />
      ) : (
        <p className="font-display text-xl font-bold">{value}</p>
      )}
      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{label}</p>
    </Card>
  )
}
