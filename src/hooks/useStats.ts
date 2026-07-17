import { useQuery } from '@tanstack/react-query'
import { fetchCityAverages, fetchDashboardStats, fetchFuelPopularity } from '@/services/statsService'
import type { FuelType } from '@/types'

export function useDashboardStats() {
  return useQuery({ queryKey: ['dashboard-stats'], queryFn: fetchDashboardStats, staleTime: 30_000 })
}

export function useCityAverages(fuel: FuelType) {
  return useQuery({ queryKey: ['city-averages', fuel], queryFn: () => fetchCityAverages(fuel) })
}

export function useFuelPopularity() {
  return useQuery({ queryKey: ['fuel-popularity'], queryFn: fetchFuelPopularity })
}
