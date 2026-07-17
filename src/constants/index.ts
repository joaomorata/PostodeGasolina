import type { FuelMeta, FuelType, UserLevel } from '@/types'

export const FUELS: FuelMeta[] = [
  { id: 'gasolina_comum', label: 'Gasolina Comum', shortLabel: 'Gasolina', color: '#e8804a' },
  { id: 'gasolina_aditivada', label: 'Gasolina Aditivada', shortLabel: 'Aditivada', color: '#d9622f' },
  { id: 'etanol', label: 'Etanol', shortLabel: 'Etanol', color: '#3f9d5e' },
  { id: 'diesel_s10', label: 'Diesel S10', shortLabel: 'S10', color: '#4b6ea8' },
  { id: 'diesel_comum', label: 'Diesel Comum', shortLabel: 'Diesel', color: '#5d7fb8' },
  { id: 'gnv', label: 'GNV', shortLabel: 'GNV', color: '#8a5fc7' },
]

export const FUEL_MAP: Record<FuelType, FuelMeta> = FUELS.reduce(
  (acc, f) => ({ ...acc, [f.id]: f }),
  {} as Record<FuelType, FuelMeta>,
)

export const BRANDS = ['Petrobras', 'Shell', 'Ipiranga', 'Raízen', 'Bandeira Branca', 'ALE', 'Vibra'] as const

export const STATION_SERVICES = [
  { id: 'loja', label: 'Loja de conveniência', icon: 'ShoppingBag' },
  { id: 'banheiro', label: 'Banheiro', icon: 'DoorOpen' },
  { id: 'troca_oleo', label: 'Troca de óleo', icon: 'Wrench' },
  { id: 'calibragem', label: 'Calibragem grátis', icon: 'Gauge' },
  { id: 'caixa_eletronico', label: 'Caixa eletrônico', icon: 'Landmark' },
  { id: 'wifi', label: 'Wi-Fi grátis', icon: 'Wifi' },
  { id: 'restaurante', label: 'Restaurante', icon: 'UtensilsCrossed' },
  { id: 'lavagem', label: 'Lava-rápido', icon: 'Droplets' },
]

export const CITIES: { city: string; state: string; lat: number; lng: number }[] = [
  { city: 'São Paulo', state: 'SP', lat: -23.5505, lng: -46.6333 },
  { city: 'Rio de Janeiro', state: 'RJ', lat: -22.9068, lng: -43.1729 },
  { city: 'Belo Horizonte', state: 'MG', lat: -19.9167, lng: -43.9345 },
  { city: 'Curitiba', state: 'PR', lat: -25.4284, lng: -49.2733 },
  { city: 'Porto Alegre', state: 'RS', lat: -30.0346, lng: -51.2177 },
  { city: 'Salvador', state: 'BA', lat: -12.9777, lng: -38.5016 },
  { city: 'Fortaleza', state: 'CE', lat: -3.7172, lng: -38.5433 },
  { city: 'Recife', state: 'PE', lat: -8.0476, lng: -34.877 },
  { city: 'Brasília', state: 'DF', lat: -15.7939, lng: -47.8828 },
  { city: 'Aracaju', state: 'SE', lat: -10.9472, lng: -37.0731 },
  { city: 'Goiânia', state: 'GO', lat: -16.6869, lng: -49.2648 },
  { city: 'Florianópolis', state: 'SC', lat: -27.5954, lng: -48.548 },
  { city: 'Manaus', state: 'AM', lat: -3.119, lng: -60.0217 },
  { city: 'Belém', state: 'PA', lat: -1.4558, lng: -48.5039 },
  { city: 'Vitória', state: 'ES', lat: -20.3155, lng: -40.3128 },
]

export const XP_LEVELS: { level: UserLevel; minXp: number }[] = [
  { level: 'Novato', minXp: 0 },
  { level: 'Motorista', minXp: 100 },
  { level: 'Explorador', minXp: 500 },
  { level: 'Especialista', minXp: 1500 },
  { level: 'Fiscal', minXp: 4000 },
  { level: 'Embaixador', minXp: 10000 },
  { level: 'Lenda', minXp: 25000 },
]

export const THEME_STORAGE_KEY = 'radar-combustivel:theme'
export const FAVORITES_STORAGE_KEY = 'radar-combustivel:favorites'
