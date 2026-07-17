import { Fuel } from 'lucide-react'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm">
        <Fuel className="h-5 w-5" strokeWidth={2.2} />
      </div>
      {!compact && (
        <div className="leading-none">
          <p className="font-display text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
            Radar
          </p>
          <p className="font-display text-[15px] font-bold tracking-tight text-brand-500 -mt-0.5">
            Combustível
          </p>
        </div>
      )}
    </div>
  )
}
