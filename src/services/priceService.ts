import { simulateNetworkDelay } from '@/lib/apiClient'
import type { FuelType, PriceReport } from '@/types'

export interface SubmitPricePayload {
  stationId: string
  fuel: FuelType
  price: number
  note?: string
  photoDataUrl?: string
}

/** Simula o envio de um novo preço para o backend, retornando o PriceReport criado. */
export async function submitPrice(payload: SubmitPricePayload, userName: string): Promise<PriceReport> {
  await simulateNetworkDelay(500, 1100)
  return {
    id: `price-${Date.now()}`,
    fuel: payload.fuel,
    price: payload.price,
    reportedAt: new Date().toISOString(),
    submittedByUserId: 'user-current',
    submittedByUserName: userName,
    confirmations: 0,
    confidence: 40,
    verified: false,
    photoUrl: payload.photoDataUrl,
    note: payload.note,
  }
}

/** Simula a confirmação de um preço já existente por outro usuário. */
export async function confirmPrice(priceId: string): Promise<{ priceId: string; confirmations: number }> {
  await simulateNetworkDelay(200, 500)
  return { priceId, confirmations: Math.floor(Math.random() * 50) + 1 }
}
