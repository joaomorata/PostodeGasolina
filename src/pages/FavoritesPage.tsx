import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { PageShell } from '@/layouts/PageShell'
import { StationCard } from '@/components/station/StationCard'
import { StationCardSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/common/Stateviews'
import { Button } from '@/components/ui/Button'
import { useStations } from '@/hooks/useStations'
import { useFavoritesStore } from '@/store/favoritesStore'

export function FavoritesPage() {
  const navigate = useNavigate()
  const { data: stations, isLoading } = useStations()
  const favoriteIds = useFavoritesStore((s) => s.favoriteIds)

  const favoriteStations = (stations ?? []).filter((s) => favoriteIds.includes(s.id))

  return (
    <PageShell title="Favoritos" maxWidth="max-w-2xl">
      {isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <StationCardSkeleton key={i} />
          ))}
        </div>
      )}
      {!isLoading && favoriteStations.length === 0 && (
        <EmptyState
          icon={<Heart className="h-6 w-6" />}
          title="Você ainda não tem favoritos"
          description="Toque no coração de um posto para salvá-lo aqui e acompanhar os preços mais rápido."
          action={<Button onClick={() => navigate('/')}>Explorar postos</Button>}
        />
      )}
      <div className="space-y-2">
        {favoriteStations.map((station) => (
          <StationCard
            key={station.id}
            station={station}
            fuel="gasolina_comum"
            onSelect={(s) => navigate(`/posto/${s.id}`)}
          />
        ))}
      </div>
    </PageShell>
  )
}
