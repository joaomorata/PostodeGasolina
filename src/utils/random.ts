/** Gerador pseudo-aleatório determinístico (mulberry32) para dados mock reproduzíveis. */
export function createRng(seed: number) {
  let a = seed
  return function rng() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function pick<T>(rng: () => number, arr: readonly T[]): T {
  const item = arr[Math.floor(rng() * arr.length)]
  if (item === undefined) throw new Error('pick: empty array')
  return item
}

export function pickMany<T>(rng: () => number, arr: readonly T[], count: number): T[] {
  const copy = [...arr]
  const result: T[] = []
  for (let i = 0; i < count && copy.length > 0; i++) {
    const idx = Math.floor(rng() * copy.length)
    result.push(copy.splice(idx, 1)[0] as T)
  }
  return result
}

export function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min
}

export function randFloat(rng: () => number, min: number, max: number, decimals = 2): number {
  const value = rng() * (max - min) + min
  return Number(value.toFixed(decimals))
}

export function offsetCoordinate(rng: () => number, base: number, spreadKm: number): number {
  const spreadDeg = spreadKm / 111
  return base + (rng() - 0.5) * 2 * spreadDeg
}
