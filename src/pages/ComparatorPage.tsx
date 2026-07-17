import { useNavigate } from 'react-router-dom'
import { Trash2, Plus } from 'lucide-react'
import { PageShell } from '@/layouts/PageShell'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandMark } from '@/components/station/BrandMark'
import { StarRating } from '@/components/common/StarRating'
import { PriceTag } from '@/components/price/PriceTag'
import { EmptyState } from '@/components/common/Stateviews'
import { useStations } from '@/hooks/useStations'
import { useMapStore } from '@/store/mapStore'
import { FUELS } from '@/constants'
import { formatDistance } from '@/utils/format'
import { Scale } from 'lucide-react'

export function ComparatorPage() {
  const navigate = useNavigate()
  const { data: stations } = useStations()
  const { compareStationIds, toggleCompare, clearCompare } = useMapStore()

  const selectedStations = (stations ?? []).filter((s) => compareStationIds.includes(s.id))

  if (selectedStations.length === 0) {
    return (
      <PageShell title="Comparador">
        <EmptyState
          icon={<Scale className="h-6 w-6" />}
          title="Nenhum posto selecionado"
          description="Escolha até 3 postos na página de detalhes para comparar preço, distância, avaliações e serviços lado a lado."
          action={<Button onClick={() => navigate('/')}>Explorar postos</Button>}
        />
      </PageShell>
    )
  }

  return (
    <PageShell title="Comparador">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-[var(--text-secondary)]">
          {selectedStations.length} de 3 postos selecionados
        </p>
        <Button variant="ghost" size="sm" onClick={clearCompare}>
          <Trash2 className="h-4 w-4" /> Limpar
        </Button>
      </div>

      <div className="overflow-x-auto">
        <div
          className="grid min-w-[640px] gap-4"
          style={{ gridTemplateColumns: `repeat(${selectedStations.length}, minmax(0, 1fr))` }}
        >
          {selectedStations.map((station) => (
            <Card key={station.id} className="p-4">
              <div className="flex items-start justify-between">
                <BrandMark brand={station.brand} size={40} />
                <button
                  onClick={() => toggleCompare(station.id)}
                  aria-label="Remover da comparação"
                  className="text-[var(--text-tertiary)] hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 truncate font-display text-sm font-semibold">{station.name}</p>
              <p className="truncate text-xs text-[var(--text-secondary)]">
                {station.neighborhood}, {station.city}
              </p>

              <div className="mt-4 space-y-3 divide-y divide-[var(--border-subtle)]">
                <Row label="Distância">{formatDistance(station.distanceKm ?? 0)}</Row>
                <Row label="Avaliação">
                  <StarRating value={station.rating} />
                </Row>
                {FUELS.map((f) => (
                  <Row key={f.id} label={f.shortLabel}>
                    <PriceTag report={station.prices[f.id]} size="sm" />
                  </Row>
                ))}
                <Row label="Serviços">{station.services.length}</Row>
              </div>

              <Button className="mt-4 w-full" size="sm" onClick={() => navigate(`/posto/${station.id}`)}>
                Ver detalhes
              </Button>
            </Card>
          ))}

          {selectedStations.length < 3 && (
            <button
              onClick={() => navigate('/')}
              className="flex min-h-[300px] flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-2 border-dashed border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)]"
            >
              <Plus className="h-6 w-6" />
              <span className="text-sm font-medium">Adicionar posto</span>
            </button>
          )}
        </div>
      </div>
    </PageShell>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between pt-3 first:pt-0">
      <span className="text-xs text-[var(--text-secondary)]">{label}</span>
      <span className="text-sm font-medium">{children}</span>
    </div>
  )
}
