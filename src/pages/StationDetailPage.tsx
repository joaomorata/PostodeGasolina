import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Clock, Heart, MapPin, Phone, Plus, Scale, Share2, ThumbsUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { PageShell } from '@/layouts/PageShell'
import { useStation } from '@/hooks/useStations'
import { useConfirmPrice } from '@/hooks/usePriceMutations'
import { PriceTag, ConfidenceBar } from '@/components/price/PriceTag'
import { BrandMark } from '@/components/station/BrandMark'
import { StarRating } from '@/components/common/StarRating'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { PriceHistoryChart } from '@/components/price/PriceHistoryChart'
import { useFavoritesStore } from '@/store/favoritesStore'
import { useMapStore } from '@/store/mapStore'
import { FUELS } from '@/constants'
import { formatDistance, formatRelativeTime } from '@/utils/format'
import { calculateEthanolRule } from '@/services/stationService'
import { toast } from '@/components/ui/Toast'
import type { FuelType } from '@/types'
import * as Icons from 'lucide-react'

export function StationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: station, isLoading } = useStation(id)
  const isFavorite = useFavoritesStore((s) => (station ? s.isFavorite(station.id) : false))
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)
  const toggleCompare = useMapStore((s) => s.toggleCompare)
  const confirmMutation = useConfirmPrice()
  const [activeFuel, setActiveFuel] = useState<FuelType>('gasolina_comum')

  if (isLoading || !station) {
    return (
      <PageShell title="Carregando…">
        <div className="space-y-4">
          <Skeleton className="h-56 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </PageShell>
    )
  }

  const offeredFuels = FUELS.filter((f) => station.prices[f.id])
  const gasolinePrice = station.prices.gasolina_comum?.price
  const ethanolPrice = station.prices.etanol?.price
  const ethanolRule = gasolinePrice && ethanolPrice ? calculateEthanolRule(gasolinePrice, ethanolPrice) : null

  return (
    <PageShell title={station.name}>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Photos */}
          <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl sm:grid-cols-4">
            {station.photos.map((photo, i) => (
              <img
                key={photo}
                src={photo}
                alt={`Foto ${i + 1} de ${station.name}`}
                className={`h-32 w-full object-cover sm:h-40 ${i === 0 ? 'col-span-2 row-span-2 h-full sm:h-full' : ''}`}
                loading="lazy"
              />
            ))}
          </div>

          {/* Header info */}
          <Card className="p-5">
            <div className="flex items-start gap-3">
              <BrandMark brand={station.brand} size={48} />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-xl font-bold">{station.name}</h2>
                <p className="text-sm text-[var(--text-secondary)]">{station.brand}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1">
                    <StarRating value={station.rating} /> {station.rating.toFixed(1)} ({station.reviewsCount})
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {formatDistance(station.distanceKm ?? 0)}
                  </span>
                  <Badge tone={station.isOpenNow ? 'success' : 'danger'}>
                    <Clock className="h-3 w-3" /> {station.isOpenNow ? 'Aberto agora' : 'Fechado'}
                  </Badge>
                </div>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => toggleFavorite(station.id)}
                  aria-label="Favoritar"
                >
                  <Heart className={isFavorite ? 'h-4 w-4 fill-accent-500 text-accent-500' : 'h-4 w-4'} />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Compartilhar"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href)
                    toast('Link do posto copiado!', 'success')
                  }}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[var(--text-secondary)] sm:grid-cols-3">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" /> {station.address}, {station.neighborhood}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" /> {station.phone}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" /> {station.openingHours}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {station.services.map((s) => {
                const IconComp =
                  (Icons as unknown as Record<string, typeof Icons.Wrench>)[s.icon] ?? Icons.Dot
                return (
                  <Badge key={s.id}>
                    <IconComp className="h-3.5 w-3.5" /> {s.label}
                  </Badge>
                )
              })}
            </div>
          </Card>

          {/* Prices grid */}
          <Card className="p-5">
            <h3 className="mb-3 font-display text-base font-semibold">Combustíveis</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {offeredFuels.map((f) => {
                const report = station.prices[f.id]
                return (
                  <button
                    key={f.id}
                    onClick={() => setActiveFuel(f.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      activeFuel === f.id
                        ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]'
                    }`}
                  >
                    <p className="text-xs font-medium text-[var(--text-secondary)]">{f.shortLabel}</p>
                    <PriceTag report={report} size="md" />
                    {report && <ConfidenceBar confidence={report.confidence} />}
                  </button>
                )
              })}
            </div>

            {ethanolRule && (
              <div
                className={`mt-4 rounded-xl p-3 text-sm ${ethanolRule.worthIt ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300'}`}
              >
                <strong>Regra dos 70%:</strong> etanol está em {(ethanolRule.ratio * 100).toFixed(0)}% do
                preço da gasolina —{' '}
                {ethanolRule.worthIt
                  ? 'vale mais a pena abastecer com etanol.'
                  : 'compensa mais abastecer com gasolina.'}
              </div>
            )}
          </Card>

          {/* Price history chart */}
          <Card className="p-5">
            <h3 className="mb-3 font-display text-base font-semibold">
              Histórico de preços — {FUELS.find((f) => f.id === activeFuel)?.label}
            </h3>
            <PriceHistoryChart history={station.priceHistory[activeFuel] ?? []} />
          </Card>

          {/* Confirm current price CTA */}
          {station.prices[activeFuel] && (
            <Card className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="text-sm font-medium">Esse preço ainda está correto?</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Enviado por {station.prices[activeFuel]?.submittedByUserName} ·{' '}
                  {formatRelativeTime(station.prices[activeFuel]?.reportedAt ?? '')}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                isLoading={confirmMutation.isPending}
                onClick={() => {
                  confirmMutation.mutate(station.prices[activeFuel]!.id, {
                    onSuccess: () => toast('Obrigado por confirmar! +5 XP', 'success'),
                  })
                }}
              >
                <ThumbsUp className="h-4 w-4" /> Confirmar
              </Button>
            </Card>
          )}

          {/* Reviews */}
          <Card className="p-5">
            <h3 className="mb-4 font-display text-base font-semibold">
              Avaliações ({station.reviews.length})
            </h3>
            <div className="space-y-4">
              {station.reviews.slice(0, 6).map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-3 border-b border-[var(--border-subtle)] pb-4 last:border-0 last:pb-0"
                >
                  <img src={review.userAvatar} alt="" className="h-10 w-10 rounded-full" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">{review.userName}</p>
                      <span className="text-xs text-[var(--text-tertiary)]">
                        {formatRelativeTime(review.createdAt)}
                      </span>
                    </div>
                    <StarRating
                      value={
                        (review.ratingPrice +
                          review.ratingService +
                          review.ratingCleanliness +
                          review.ratingSpeed +
                          review.ratingStore) /
                        5
                      }
                    />
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{review.comment}</p>
                    {review.photos.length > 0 && (
                      <div className="mt-2 flex gap-2">
                        {review.photos.map((p) => (
                          <img key={p} src={p} alt="" className="h-16 w-16 rounded-lg object-cover" />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column - actions (desktop) */}
        <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <Card className="p-4">
            <Button
              className="w-full"
              size="lg"
              onClick={() => navigate('/enviar-preco', { state: { stationId: station.id } })}
            >
              <Plus className="h-4 w-4" /> Enviar novo preço
            </Button>
            <Button
              variant="outline"
              className="mt-2 w-full"
              onClick={() => {
                toggleCompare(station.id)
                toast('Adicionado ao comparador', 'info')
                navigate('/comparador')
              }}
            >
              <Scale className="h-4 w-4" /> Comparar posto
            </Button>
          </Card>
        </div>
      </div>
    </PageShell>
  )
}
