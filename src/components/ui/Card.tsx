import type { HTMLAttributes } from 'react'
import { clsx } from 'clsx'

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        'rounded-[var(--radius-card)] bg-[var(--bg-surface)] border border-[var(--border-subtle)]',
        'shadow-[var(--shadow-card)]',
        className,
      )}
      {...props}
    />
  )
}
