import axios, { AxiosError } from 'axios'
import { FUELS } from '@/constants'
import type { Bandeira, FuelType, PriceHistoryPoint, PriceReport, Station } from '@/types'
import { haversineDistanceKm } from '@/utils/geo'

/**
 * Provider de dados REAIS e GRATUITOS de postos de combustível.
 *
 * - Overpass API (OpenStreetMap): localização, nome, endereço e bandeira dos postos. Sem chave de API.
 * - Nominatim (OpenStreetMap): geocodificação de endereço/cidade em texto livre. Sem chave de API.
 *
 * OSM não tem preços/avaliações/fotos — esses campos vêm vazios/neutros e continuam
 * sendo alimentados pela comunidade dentro do próprio app (ver stationService.ts).
 */

const overpassClient = axios.create({
  baseURL: 'https://overpass-api.de/api',
  timeout: 15_000,
})

const nominatimClient = axios.create({
  baseURL: 'https://nominatim.openstreetmap.org',
  timeout: 10_000,
  headers: {
    // Boa prática do Nominatim: identificar a aplicação (uso público, sem chave).
    'User-Agent': 'radar-combustivel/1.0',
  },
})

interface OverpassElement {
  type: 'node' | 'way' | 'relation'
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
}

interface OverpassResponse {
  elements: OverpassElement[]
}

/** Mapeia a tag `brand` do OSM para o enum Bandeira do app; usa "Bandeira Branca" quando não reconhece. */
function normalizeBrand(rawBrand?: string): Bandeira {
  const known: Bandeira[] = ['Petrobras', 'Shell', 'Ipiranga', 'Raízen', 'ALE', 'Vibra']
  const match = known.find((b) => rawBrand?.toLowerCase().includes(b.toLowerCase()))
  return match ?? 'Bandeira Branca'
}

/** Cria os records vazios de preços/histórico exigidos pelo tipo Station (sem dados reais de preço). */
function emptyPriceRecords(): {
  prices: Record<FuelType, PriceReport | undefined>
  priceHistory: Record<FuelType, PriceHistoryPoint[]>
} {
  const prices = {} as Record<FuelType, PriceReport | undefined>
  const priceHistory = {} as Record<FuelType, PriceHistoryPoint[]>
  for (const fuel of FUELS) {
    prices[fuel.id] = undefined
    priceHistory[fuel.id] = []
  }
  return { prices, priceHistory }
}

/** Converte um elemento do Overpass para o tipo Station usado pelo app. */
function mapElementToStation(el: OverpassElement, userLat: number, userLng: number): Station | null {
  const lat = el.lat ?? el.center?.lat
  const lng = el.lon ?? el.center?.lon
  if (lat === undefined || lng === undefined) return null

  const tags = el.tags ?? {}
  const street = tags['addr:street']
  const number = tags['addr:housenumber']
  const { prices, priceHistory } = emptyPriceRecords()

  return {
    id: `osm-${el.type}-${el.id}`,
    name: tags.name ?? tags.brand ?? 'Posto sem nome cadastrado',
    brand: normalizeBrand(tags.brand),
    address: [street, number].filter(Boolean).join(', ') || 'Endereço não informado',
    neighborhood: tags['addr:suburb'] ?? '',
    city: tags['addr:city'] ?? '',
    state: tags['addr:state'] ?? '',
    cep: tags['addr:postcode'] ?? '',
    lat,
    lng,
    phone: tags.phone ?? tags['contact:phone'] ?? '',
    openingHours: tags.opening_hours ?? 'Não informado',
    isOpenNow: tags.opening_hours === '24/7',
    photos: [],
    rating: 0,
    reviewsCount: 0,
    services: [],
    prices,
    priceHistory,
    reviews: [],
    lastUpdated: new Date().toISOString(),
    distanceKm: haversineDistanceKm(userLat, userLng, lat, lng),
  }
}

/** Busca postos de combustível reais (OpenStreetMap) num raio em metros ao redor de uma coordenada. */
export async function fetchRealStationsNearby(
  lat: number,
  lng: number,
  radiusMeters = 5000,
): Promise<Station[]> {
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"="fuel"](around:${radiusMeters},${lat},${lng});
      way["amenity"="fuel"](around:${radiusMeters},${lat},${lng});
    );
    out center tags;
  `.trim()

  const stations = await withRetry(async () => {
    const { data } = await overpassClient.post<OverpassResponse>('/interpreter', query, {
      headers: { 'Content-Type': 'text/plain' },
    })
    return data
  })

  return stations.elements
    .map((el) => mapElementToStation(el, lat, lng))
    .filter((s): s is Station => s !== null)
    .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0))
}

/** Geocodifica cidade/endereço em texto livre (Nominatim) e retorna a primeira coordenada encontrada. */
export async function geocodeAddress(query: string): Promise<{ lat: number; lng: number } | null> {
  const trimmed = query.trim()
  if (!trimmed) return null

  const data = await withRetry(async () => {
    const { data } = await nominatimClient.get('/search', {
      params: { q: trimmed, format: 'json', limit: 1, countrycodes: 'br' },
    })
    return data as Array<{ lat: string; lon: string }>
  })
const firstResult = data[0]

if (!firstResult) return null

return {
  lat: parseFloat(firstResult.lat),
  lng: parseFloat(firstResult.lon),
}
}

/** Busca postos reais a partir de um texto de endereço/cidade (geocodifica e então busca ao redor). */
export async function fetchRealStationsByAddress(
  address: string,
  radiusMeters = 5000,
): Promise<Station[]> {
  const coords = await geocodeAddress(address)
  if (!coords) throw new Error('Endereço não encontrado. Tente ser mais específico (bairro, cidade, UF).')
  return fetchRealStationsNearby(coords.lat, coords.lng, radiusMeters)
}

/** Retry com backoff exponencial para erros transitórios (429 / 5xx / rede indisponível). */
async function withRetry<T>(fn: () => Promise<T>, retries = 3, baseDelayMs = 500): Promise<T> {
  try {
    return await fn()
  } catch (err) {
    const isRetryable =
      axios.isAxiosError(err) &&
      (err.response?.status === 429 || err.response === undefined || (err.response?.status ?? 0) >= 500)

    if (retries > 0 && isRetryable) {
      const attempt = 3 - retries
      const delay = baseDelayMs * 2 ** attempt
      await new Promise((resolve) => setTimeout(resolve, delay))
      return withRetry(fn, retries - 1, baseDelayMs)
    }
    throw err
  }
}

/** Traduz erros do Overpass/Nominatim em mensagens amigáveis para exibir na UI (ex.: via Toast). */
export function describeFuelProviderError(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const axiosErr = err as AxiosError
    if (axiosErr.response?.status === 429) {
      return 'Muitas buscas em pouco tempo. Aguarde alguns segundos e tente novamente.'
    }
    if (!axiosErr.response) {
      return 'Sem conexão com o serviço de mapas (OpenStreetMap). Verifique sua internet.'
    }
    return 'O serviço de localização de postos está indisponível no momento.'
  }
  if (err instanceof Error) return err.message
  return 'Erro inesperado ao buscar postos próximos.'
}
