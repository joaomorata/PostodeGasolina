import { Heart, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { BrandMark } from './BrandMark'
import { PriceTag } from '@/components/price/PriceTag'
import { StarRating } from '@/components/common/StarRating'
import type { FuelType, Station } from '@/types'
import { formatDistance, formatRelativeTime } from '@/utils/format'
import { useFavoritesStore } from '@/store/favoritesStore'

interface StationCardProps {
  station: Station
  fuel: FuelType
  active?: boolean
  onSelect: (station: Station) => void
  rank?: number
}

export function StationCard({ station, fuel, active, onSelect, rank }: StationCardProps) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(station.id))
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)
  const report = station.prices[fuel]

  return (
    <motion.button
      layout
      onClick={() => onSelect(station)}
      className={clsx(
        'group relative flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition-colors',
        active
          ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20'
          : 'border-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]',
      )}
    >
      {rank !== undefined && rank < 3 && (
        <span
          className={clsx(
            'absolute -left-1.5 -top-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white',
            rank === 0 ? 'bg-amber-400' : rank === 1 ? 'bg-slate-400' : 'bg-amber-700',
          )}
        >
          {rank + 1}
        </span>
      )}
      <BrandMark brand={station.brand} size={44} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
            {station.name}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleFavorite(station.id)
            }}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            aria-pressed={isFavorite}
            className="shrink-0 rounded-full p-1 text-[var(--text-tertiary)] hover:text-accent-500"
          >
            <Heart className={clsx('h-4 w-4', isFavorite && 'fill-accent-500 text-accent-500')} />
          </button>
        </div>
        <p className="truncate text-xs text-[var(--text-secondary)]">
          {station.neighborhood} · {station.city}
        </p>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <PriceTag report={report} size="sm" />
          <span className="whitespace-nowrap text-xs font-medium text-[var(--text-tertiary)]">
            {formatDistance(station.distanceKm ?? 0)}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <StarRating value={station.rating} size={12} />
            <span className="text-xs text-[var(--text-tertiary)]">({station.reviewsCount})</span>
          </div>
          <span className="flex items-center gap-0.5 text-xs text-[var(--text-tertiary)] group-hover:text-brand-500">
            Detalhes
            <ChevronRight className="h-3 w-3" />
          </span>
        </div>
        {report && (
          <p className="mt-0.5 text-[11px] text-[var(--text-tertiary)]">
            Atualizado {formatRelativeTime(report.reportedAt)}
          </p>
        )}
      </div>
    </motion.button>
  )
}
