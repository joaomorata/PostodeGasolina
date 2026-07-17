import { Search, X } from 'lucide-react'
import { useFiltersStore } from '@/store/filtersStore'

export function SearchBar({
  placeholder = 'Buscar por posto, endereço, bairro ou CEP',
}: {
  placeholder?: string
}) {
  const query = useFiltersStore((s) => s.query)
  const setQuery = useFiltersStore((s) => s.setQuery)

  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Buscar postos"
        className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-10 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none transition-shadow focus:ring-2 focus:ring-brand-400"
      />
      {query && (
        <button
          onClick={() => setQuery('')}
          aria-label="Limpar busca"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
