import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SlidersHorizontal, Plus } from 'lucide-react'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { MapView } from '@/components/map/MapView'
import { SearchBar } from '@/components/common/SearchBar'
import { FuelSelector } from '@/components/common/FuelSelector'
import { FilterPanel } from '@/components/common/FilterPanel'
import { StationCard } from '@/components/station/StationCard'
import { StationCardSkeleton } from '@/components/ui/Skeleton'
import { NoStationsFound, ErrorState } from '@/components/common/Stateviews'
import { Modal, BottomSheet } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { useStations } from '@/hooks/useStations'
import { useFilteredStations } from '@/hooks/useFilteredStations'
import { useFiltersStore } from '@/store/filtersStore'
import { useMapStore } from '@/store/mapStore'
import type { Station } from '@/types'

export function HomePage() {
  const navigate = useNavigate()
  const { data: stations, isLoading, isError, refetch } = useStations()
  const filteredStations = useFilteredStations(stations)
  const fuel = useFiltersStore((s) => s.fuel)
  const resetFilters = useFiltersStore((s) => s.reset)
  const { selectedStationId, selectStation, userPosition } = useMapStore()

  const [filterModalOpen, setFilterModalOpen] = useState(false)
  const [listSheetOpen, setListSheetOpen] = useState(false)

  const cheapestId = useMemo(() => filteredStations[0]?.id, [filteredStations])

  const handleSelect = (station: Station) => {
    selectStation(station.id)
    setListSheetOpen(false)
  }

  return (
    <div className="relative flex h-full w-full">
      {/* Desktop sidebar */}
      <Sidebar>
        <div className="space-y-3">
          <SearchBar />
          <FuelSelector />
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {isLoading ? 'Buscando postos…' : `${filteredStations.length} postos encontrados`}
            </p>
            <button
              onClick={() => setFilterModalOpen(true)}
              className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filtros
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {isLoading && Array.from({ length: 6 }).map((_, i) => <StationCardSkeleton key={i} />)}
          {isError && <ErrorState onRetry={() => refetch()} />}
          {!isLoading && !isError && filteredStations.length === 0 && (
            <NoStationsFound onReset={resetFilters} />
          )}
          {!isLoading &&
            filteredStations.map((station) => (
              <StationCard
                key={station.id}
                station={station}
                fuel={fuel}
                active={station.id === selectedStationId}
                onSelect={(s) => {
                  selectStation(s.id)
                  navigate(`/posto/${s.id}`)
                }}
                rank={station.id === cheapestId ? 0 : undefined}
              />
            ))}
        </div>
      </Sidebar>

      {/* Map area */}
      <div className="relative flex-1">
        <MapView
          stations={filteredStations}
          fuel={fuel}
          selectedStationId={selectedStationId}
          onSelectStation={handleSelect}
          userPosition={userPosition}
        />

        {/* Mobile top panel */}
        <div className="absolute inset-x-0 top-0 z-[500] space-y-2 p-3 md:hidden">
          <SearchBar />
          <div className="flex items-center gap-2">
            <div className="flex-1 overflow-hidden">
              <FuelSelector />
            </div>
            <button
              onClick={() => setFilterModalOpen(true)}
              aria-label="Abrir filtros"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile bottom summary bar -> opens list sheet */}
        <div className="absolute inset-x-0 bottom-20 z-[500] px-3 md:hidden">
          <button
            onClick={() => setListSheetOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 shadow-[var(--shadow-card)]"
          >
            <span className="text-sm font-semibold">
              {isLoading ? 'Carregando…' : `${filteredStations.length} postos próximos`}
            </span>
            <span className="text-xs font-medium text-brand-600 dark:text-brand-300">Ver lista</span>
          </button>
        </div>

        {/* Floating submit price button (desktop) */}
        <Button
          className="absolute bottom-6 right-6 z-[500] hidden shadow-lg md:inline-flex"
          onClick={() => navigate('/enviar-preco')}
        >
          <Plus className="h-4 w-4" /> Enviar preço
        </Button>
      </div>

      <MobileBottomNav />

      <Modal open={filterModalOpen} onClose={() => setFilterModalOpen(false)} title="Filtros">
        <FilterPanel onApply={() => setFilterModalOpen(false)} />
      </Modal>

      <BottomSheet open={listSheetOpen} onClose={() => setListSheetOpen(false)} title="Postos próximos">
        <div className="space-y-2">
          {isLoading && Array.from({ length: 4 }).map((_, i) => <StationCardSkeleton key={i} />)}
          {!isLoading && filteredStations.length === 0 && <NoStationsFound onReset={resetFilters} />}
          {!isLoading &&
            filteredStations.map((station) => (
              <StationCard
                key={station.id}
                station={station}
                fuel={fuel}
                active={station.id === selectedStationId}
                onSelect={(s) => {
                  setListSheetOpen(false)
                  navigate(`/posto/${s.id}`)
                }}
              />
            ))}
        </div>
      </BottomSheet>
    </div>
  )
}
