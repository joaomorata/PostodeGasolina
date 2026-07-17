import type { Bandeira } from '@/types'

const BRAND_COLORS: Record<Bandeira, string> = {
  Petrobras: '#0a8a3e',
  Shell: '#eabb00',
  Ipiranga: '#0056a4',
  Raízen: '#e2231a',
  'Bandeira Branca': '#6b7280',
  ALE: '#e2231a',
  Vibra: '#00a19a',
}

const BRAND_INITIALS: Record<Bandeira, string> = {
  Petrobras: 'PB',
  Shell: 'SH',
  Ipiranga: 'IP',
  Raízen: 'RZ',
  'Bandeira Branca': 'BB',
  ALE: 'AL',
  Vibra: 'VB',
}

export function BrandMark({ brand, size = 32 }: { brand: Bandeira; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg font-display text-[10px] font-bold text-white"
      style={{ backgroundColor: BRAND_COLORS[brand], width: size, height: size }}
      title={brand}
    >
      {BRAND_INITIALS[brand]}
    </div>
  )
}

export { BRAND_COLORS }
