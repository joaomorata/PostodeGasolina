import { simulateNetworkDelay } from '@/lib/apiClient'
import { MOCK_STATIONS } from '@/lib/mockData'
import type { DashboardStats, FuelType } from '@/types'

export async function fetchDashboardStats(): Promise<DashboardStats> {
  await simulateNetworkDelay()
  const gasolinePrices = MOCK_STATIONS.map((s) => s.prices.gasolina_comum?.price).filter(
    (p): p is number => typeof p === 'number',
  )
  const avg = gasolinePrices.reduce((a, b) => a + b, 0) / gasolinePrices.length

  const byCity = new Map<string, number[]>()
  for (const station of MOCK_STATIONS) {
    const price = station.prices.gasolina_comum?.price
    if (price === undefined) continue
    const arr = byCity.get(station.city) ?? []
    arr.push(price)
    byCity.set(station.city, arr)
  }
  let cheapestCity = ''
  let cheapestAvg = Infinity
  for (const [city, prices] of byCity) {
    const cityAvg = prices.reduce((a, b) => a + b, 0) / prices.length
    if (cityAvg < cheapestAvg) {
      cheapestAvg = cityAvg
      cheapestCity = city
    }
  }

  return {
    totalStations: MOCK_STATIONS.length,
    onlineUsers: 1240 + Math.floor(Math.random() * 300),
    pricesSubmittedToday: 312 + Math.floor(Math.random() * 80),
    averageSavings: Number((avg * 0.08).toFixed(2)),
    cheapestCity,
    nationalAveragePrice: Number(avg.toFixed(2)),
  }
}

export interface CityAverage {
  city: string
  average: number
}

export async function fetchCityAverages(fuel: FuelType): Promise<CityAverage[]> {
  await simulateNetworkDelay()
  const byCity = new Map<string, number[]>()
  for (const station of MOCK_STATIONS) {
    const price = station.prices[fuel]?.price
    if (price === undefined) continue
    const arr = byCity.get(station.city) ?? []
    arr.push(price)
    byCity.set(station.city, arr)
  }
  return Array.from(byCity.entries())
    .map(([city, prices]) => ({
      city,
      average: Number((prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2)),
    }))
    .sort((a, b) => a.average - b.average)
}

export interface FuelPopularity {
  fuel: FuelType
  searches: number
}

export async function fetchFuelPopularity(): Promise<FuelPopularity[]> {
  await simulateNetworkDelay()
  const fuels: FuelType[] = [
    'gasolina_comum',
    'gasolina_aditivada',
    'etanol',
    'diesel_s10',
    'diesel_comum',
    'gnv',
  ]
  return fuels
    .map((fuel) => ({ fuel, searches: Math.floor(Math.random() * 5000) + 500 }))
    .sort((a, b) => b.searches - a.searches)
}
