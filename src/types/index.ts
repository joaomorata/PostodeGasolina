// ============================================================================
// Radar Combustível — Tipos de domínio
// ============================================================================

export type FuelType =
  'gasolina_comum' | 'gasolina_aditivada' | 'etanol' | 'diesel_s10' | 'diesel_comum' | 'gnv'

export interface FuelMeta {
  id: FuelType
  label: string
  shortLabel: string
  color: string
}

export type Bandeira = 'Petrobras' | 'Shell' | 'Ipiranga' | 'Raízen' | 'Bandeira Branca' | 'ALE' | 'Vibra'

export interface PriceReport {
  id: string
  fuel: FuelType
  price: number
  reportedAt: string // ISO date
  submittedByUserId: string
  submittedByUserName: string
  confirmations: number
  confidence: number // 0-100
  verified: boolean
  photoUrl?: string
  note?: string
}

export interface PriceHistoryPoint {
  date: string // ISO date
  price: number
}

export interface StationReview {
  id: string
  userId: string
  userName: string
  userAvatar: string
  ratingPrice: number
  ratingService: number
  ratingCleanliness: number
  ratingSpeed: number
  ratingStore: number
  comment: string
  photos: string[]
  createdAt: string
}

export interface StationService {
  id: string
  label: string
  icon: string
}

export interface Station {
  id: string
  name: string
  brand: Bandeira
  address: string
  neighborhood: string
  city: string
  state: string
  cep: string
  lat: number
  lng: number
  phone: string
  openingHours: string
  isOpenNow: boolean
  photos: string[]
  rating: number
  reviewsCount: number
  services: StationService[]
  prices: Record<FuelType, PriceReport | undefined>
  priceHistory: Record<FuelType, PriceHistoryPoint[]>
  reviews: StationReview[]
  lastUpdated: string
  distanceKm?: number
}

export type AchievementId = 'primeiro_preco' | 'cem_confirmacoes' | 'mil_confirmacoes' | 'maior_colaborador'

export interface Achievement {
  id: AchievementId
  title: string
  description: string
  icon: string
  unlockedAt?: string
}

export type UserLevel =
  'Novato' | 'Motorista' | 'Explorador' | 'Especialista' | 'Fiscal' | 'Embaixador' | 'Lenda'

export interface AppUser {
  id: string
  name: string
  avatar: string
  city: string
  xp: number
  level: UserLevel
  submissionsCount: number
  confirmationsCount: number
  achievements: Achievement[]
  favoriteStationIds: string[]
}

export interface FilterState {
  fuel: FuelType
  maxDistanceKm: number
  maxPrice: number | null
  brands: Bandeira[]
  minRating: number
  openNowOnly: boolean
  services: string[]
  query: string
}

export type ThemeMode = 'light' | 'dark'

export interface PriceAlert {
  id: string
  fuel: FuelType
  targetPrice: number
  cityOrStationId: string
  active: boolean
}

export interface DashboardStats {
  totalStations: number
  onlineUsers: number
  pricesSubmittedToday: number
  averageSavings: number
  cheapestCity: string
  nationalAveragePrice: number
}
