import { useMemo } from 'react'
import { applyStationFilters } from '@/services/stationService'
import { useFiltersStore } from '@/store/filtersStore'
import type { Station } from '@/types'

export function useFilteredStations(stations: Station[] | undefined) {
  const filters = useFiltersStore()

  return useMemo(() => {
    if (!stations) return []
    return applyStationFilters(stations, filters)
  }, [stations, filters])
}
