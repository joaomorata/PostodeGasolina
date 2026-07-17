import { useQuery } from '@tanstack/react-query'
import { fetchStationById, fetchStations } from '@/services/stationService'
import { useMapStore } from '@/store/mapStore'

export function useStations() {
  const userPosition = useMapStore((s) => s.userPosition)
  return useQuery({
    queryKey: ['stations', userPosition],
    queryFn: () => fetchStations(userPosition),
    staleTime: 60_000,
  })
}

export function useStation(id: string | undefined) {
  const userPosition = useMapStore((s) => s.userPosition)
  return useQuery({
    queryKey: ['station', id, userPosition],
    queryFn: () => fetchStationById(id as string, userPosition),
    enabled: Boolean(id),
    staleTime: 60_000,
  })
}
