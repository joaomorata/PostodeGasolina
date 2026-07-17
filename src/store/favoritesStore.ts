import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { FAVORITES_STORAGE_KEY } from '@/constants'
import { MOCK_CURRENT_USER } from '@/lib/mockData'

interface FavoritesState {
  favoriteIds: string[]
  isFavorite: (stationId: string) => boolean
  toggleFavorite: (stationId: string) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: MOCK_CURRENT_USER.favoriteStationIds,
      isFavorite: (stationId) => get().favoriteIds.includes(stationId),
      toggleFavorite: (stationId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(stationId)
            ? state.favoriteIds.filter((id) => id !== stationId)
            : [...state.favoriteIds, stationId],
        })),
    }),
    { name: FAVORITES_STORAGE_KEY },
  ),
)
