import { Star } from 'lucide-react'
import { clsx } from 'clsx'

export function StarRating({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Avaliação ${value.toFixed(1)} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = value >= i + 1
        const half = !filled && value > i && value < i + 1
        return (
          <Star
            key={i}
            width={size}
            height={size}
            className={clsx(
              filled || half
                ? 'fill-amber-400 text-amber-400'
                : 'fill-transparent text-[var(--border-subtle)]',
            )}
            strokeWidth={1.5}
          />
        )
      })}
    </div>
  )
}
