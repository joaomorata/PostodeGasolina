import { Check } from 'lucide-react'
import { clsx } from 'clsx'
import { BRANDS, STATION_SERVICES } from '@/constants'
import { useFiltersStore } from '@/store/filtersStore'
import { Button } from '@/components/ui/Button'
import type { Bandeira } from '@/types'

export function FilterPanel({ onApply }: { onApply?: () => void }) {
  const filters = useFiltersStore()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">Distância máxima</h3>
        <input
          type="range"
          min={1}
          max={50}
          value={filters.maxDistanceKm}
          onChange={(e) => filters.setMaxDistanceKm(Number(e.target.value))}
          className="w-full accent-brand-500"
        />
        <p className="mt-1 text-xs text-[var(--text-secondary)]">Até {filters.maxDistanceKm} km</p>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">Preço máximo</h3>
        <input
          type="range"
          min={3}
          max={8}
          step={0.1}
          value={filters.maxPrice ?? 8}
          onChange={(e) => filters.setMaxPrice(Number(e.target.value))}
          className="w-full accent-brand-500"
        />
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          {filters.maxPrice ? `Até R$ ${filters.maxPrice.toFixed(2)}` : 'Sem limite'}
        </p>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">Bandeira</h3>
        <div className="flex flex-wrap gap-1.5">
          {BRANDS.map((brand) => (
            <FilterChip
              key={brand}
              label={brand}
              active={filters.brands.includes(brand as Bandeira)}
              onClick={() => filters.toggleBrand(brand as Bandeira)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">Avaliação mínima</h3>
        <div className="flex gap-1.5">
          {[0, 3, 3.5, 4, 4.5].map((r) => (
            <FilterChip
              key={r}
              label={r === 0 ? 'Todas' : `${r}+`}
              active={filters.minRating === r}
              onClick={() => filters.setMinRating(r)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">Serviços</h3>
        <div className="flex flex-wrap gap-1.5">
          {STATION_SERVICES.map((service) => (
            <FilterChip
              key={service.id}
              label={service.label}
              active={filters.services.includes(service.id)}
              onClick={() => filters.toggleService(service.id)}
            />
          ))}
        </div>
      </div>

      <label className="flex items-center justify-between rounded-xl bg-[var(--bg-surface-2)] px-3.5 py-3">
        <span className="text-sm font-medium text-[var(--text-primary)]">Aberto agora</span>
        <input
          type="checkbox"
          checked={filters.openNowOnly}
          onChange={(e) => filters.setOpenNowOnly(e.target.checked)}
          className="h-4 w-4 accent-brand-500"
        />
      </label>

      <div className="flex gap-2 pt-1">
        <Button variant="secondary" className="flex-1" onClick={() => filters.reset()}>
          Limpar tudo
        </Button>
        <Button className="flex-1" onClick={onApply}>
          <Check className="h-4 w-4" /> Aplicar filtros
        </Button>
      </div>
    </div>
  )
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
        active
          ? 'border-brand-500 bg-brand-500 text-white'
          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
      )}
    >
      {label}
    </button>
  )
}
