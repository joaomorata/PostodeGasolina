import { clsx } from 'clsx'
import { FUELS } from '@/constants'
import { useFiltersStore } from '@/store/filtersStore'

export function FuelSelector() {
  const fuel = useFiltersStore((s) => s.fuel)
  const setFuel = useFiltersStore((s) => s.setFuel)

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
      {FUELS.map((f) => (
        <button
          key={f.id}
          onClick={() => setFuel(f.id)}
          className={clsx(
            'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
            fuel === f.id
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
          )}
        >
          {f.shortLabel}
        </button>
      ))}
    </div>
  )
}
