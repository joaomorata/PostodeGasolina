import { create } from 'zustand'
import type { FilterState } from '@/types'

interface FiltersActions {
  setFuel: (fuel: FilterState['fuel']) => void
  setMaxDistanceKm: (km: number) => void
  setMaxPrice: (price: number | null) => void
  toggleBrand: (brand: FilterState['brands'][number]) => void
  setMinRating: (rating: number) => void
  setOpenNowOnly: (value: boolean) => void
  toggleService: (serviceId: string) => void
  setQuery: (query: string) => void
  reset: () => void
}

const initialState: FilterState = {
  fuel: 'gasolina_comum',
  maxDistanceKm: 15,
  maxPrice: null,
  brands: [],
  minRating: 0,
  openNowOnly: false,
  services: [],
  query: '',
}

export const useFiltersStore = create<FilterState & FiltersActions>()((set, get) => ({
  ...initialState,
  setFuel: (fuel) => set({ fuel }),
  setMaxDistanceKm: (maxDistanceKm) => set({ maxDistanceKm }),
  setMaxPrice: (maxPrice) => set({ maxPrice }),
  toggleBrand: (brand) =>
    set({
      brands: get().brands.includes(brand)
        ? get().brands.filter((b) => b !== brand)
        : [...get().brands, brand],
    }),
  setMinRating: (minRating) => set({ minRating }),
  setOpenNowOnly: (openNowOnly) => set({ openNowOnly }),
  toggleService: (serviceId) =>
    set({
      services: get().services.includes(serviceId)
        ? get().services.filter((s) => s !== serviceId)
        : [...get().services, serviceId],
    }),
  setQuery: (query) => set({ query }),
  reset: () => set(initialState),
}))
