import axios from 'axios'

/**
 * Cliente HTTP base. Hoje os services consomem dados mock localmente,
 * mas esta instância já está pronta para apontar para uma API real
 * (basta trocar VITE_API_URL e remover os mocks dos services).
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
})

/** Simula latência de rede para dar realismo ao mock (skeleton loading, etc). */
export function simulateNetworkDelay(minMs = 300, maxMs = 800): Promise<void> {
  const ms = Math.floor(Math.random() * (maxMs - minMs)) + minMs
  return new Promise((resolve) => setTimeout(resolve, ms))
}
