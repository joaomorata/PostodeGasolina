import { create } from 'zustand'

interface MapState {
  userPosition: { lat: number; lng: number }
  selectedStationId: string | null
  compareStationIds: string[]
  setUserPosition: (pos: { lat: number; lng: number }) => void
  selectStation: (id: string | null) => void
  toggleCompare: (id: string) => void
  clearCompare: () => void
}

// Posição padrão: Aracaju/SE (localização aproximada do usuário demo)
const DEFAULT_POSITION = { lat: -10.9472, lng: -37.0731 }

export const useMapStore = create<MapState>()((set, get) => ({
  userPosition: DEFAULT_POSITION,
  selectedStationId: null,
  compareStationIds: [],
  setUserPosition: (pos) => set({ userPosition: pos }),
  selectStation: (id) => set({ selectedStationId: id }),
  toggleCompare: (id) => {
    const current = get().compareStationIds
    if (current.includes(id)) {
      set({ compareStationIds: current.filter((c) => c !== id) })
    } else if (current.length < 3) {
      set({ compareStationIds: [...current, id] })
    }
  },
  clearCompare: () => set({ compareStationIds: [] }),
}))
