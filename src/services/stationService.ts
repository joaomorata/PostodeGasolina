import { simulateNetworkDelay } from '@/lib/apiClient'
import { MOCK_STATIONS } from '@/lib/mockData'
import { fetchRealStationsNearby } from '@/services/fuelStationProvider'
import type { FilterState, Station } from '@/types'
import { haversineDistanceKm } from '@/utils/geo'

export interface UserPosition {
  lat: number
  lng: number
}

/**
 * Liga a busca de postos reais (OpenStreetMap/Overpass, gratuito) no lugar dos dados mock.
 * Defina VITE_USE_REAL_STATIONS=true no .env para ativar.
 * Preços/avaliações continuam vindo do próprio app (OSM não tem esses dados).
 */
const USE_REAL_STATIONS = import.meta.env.VITE_USE_REAL_STATIONS === 'true'
const REAL_STATIONS_RADIUS_METERS = 8000

/** Retorna todos os postos com a distância calculada a partir da posição do usuário. */
export async function fetchStations(userPosition: UserPosition): Promise<Station[]> {
  if (USE_REAL_STATIONS) {
    try {
      const realStations = await fetchRealStationsNearby(
        userPosition.lat,
        userPosition.lng,
        REAL_STATIONS_RADIUS_METERS,
      )
      if (realStations.length > 0) return realStations
    } catch {
      // Se o serviço gratuito falhar (rate limit, indisponibilidade), cai para os dados mock
      // em vez de quebrar a tela do usuário.
    }
  }

  await simulateNetworkDelay()
  return MOCK_STATIONS.map((station) => ({
    ...station,
    distanceKm: haversineDistanceKm(userPosition.lat, userPosition.lng, station.lat, station.lng),
  }))
}

export async function fetchStationById(id: string, userPosition: UserPosition): Promise<Station | null> {
  await simulateNetworkDelay(150, 400)
  const station = MOCK_STATIONS.find((s) => s.id === id)
  if (!station) return null
  return {
    ...station,
    distanceKm: haversineDistanceKm(userPosition.lat, userPosition.lng, station.lat, station.lng),
  }
}

/** Aplica os filtros de busca sobre a lista de postos (regra de negócio pura, sem I/O). */
export function applyStationFilters(stations: Station[], filters: FilterState): Station[] {
  return stations
    .filter((station) => {
      const priceReport = station.prices[filters.fuel]
      if (!priceReport) return false
      if (filters.maxPrice !== null && priceReport.price > filters.maxPrice) return false
      if ((station.distanceKm ?? Infinity) > filters.maxDistanceKm) return false
      if (filters.brands.length > 0 && !filters.brands.includes(station.brand)) return false
      if (station.rating < filters.minRating) return false
      if (filters.openNowOnly && !station.isOpenNow) return false
      if (filters.services.length > 0) {
        const stationServiceIds = station.services.map((s) => s.id)
        if (!filters.services.every((sid) => stationServiceIds.includes(sid))) return false
      }
      if (filters.query.trim().length > 0) {
        const q = filters.query.trim().toLowerCase()
        const haystack =
          `${station.name} ${station.address} ${station.city} ${station.neighborhood} ${station.cep}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
    .sort((a, b) => (a.prices[filters.fuel]?.price ?? 0) - (b.prices[filters.fuel]?.price ?? 0))
}

/** Regra dos 70%: etanol compensa quando seu preço é até 70% do preço da gasolina comum. */
export function calculateEthanolRule(
  gasolinePrice: number,
  ethanolPrice: number,
): {
  ratio: number
  worthIt: boolean
} {
  const ratio = gasolinePrice > 0 ? ethanolPrice / gasolinePrice : 0
  return { ratio, worthIt: ratio <= 0.7 }
}
