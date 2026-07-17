import { useLocation, useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { Camera, CheckCircle2, MapPin, Search } from 'lucide-react'
import { PageShell } from '@/layouts/PageShell'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useStations } from '@/hooks/useStations'
import { useSubmitPrice } from '@/hooks/usePriceMutations'
import { FUELS } from '@/constants'
import { toast } from '@/components/ui/Toast'
import { useMapStore } from '@/store/mapStore'

const submitPriceSchema = z.object({
  stationId: z.string().min(1, 'Selecione um posto'),
  fuel: z.enum(['gasolina_comum', 'gasolina_aditivada', 'etanol', 'diesel_s10', 'diesel_comum', 'gnv']),
  price: z.number().min(2, 'Preço muito baixo').max(12, 'Preço muito alto'),
  note: z.string().max(200, 'Máximo de 200 caracteres').optional(),
})

type SubmitPriceForm = z.infer<typeof submitPriceSchema>

export function SubmitPricePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const preselectedStationId = (location.state as { stationId?: string } | null)?.stationId
  const { data: stations } = useStations()
  const submitMutation = useSubmitPrice()
  const [stationQuery, setStationQuery] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const userPosition = useMapStore((s) => s.userPosition)

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SubmitPriceForm>({
    resolver: zodResolver(submitPriceSchema),
    defaultValues: {
      stationId: preselectedStationId ?? '',
      fuel: 'gasolina_comum',
      price: undefined,
      note: '',
    },
  })

  const selectedStationId = watch('stationId')
  const selectedStation = stations?.find((s) => s.id === selectedStationId)

  const matchingStations = stations
    ?.filter((s) =>
      stationQuery.trim().length > 0
        ? `${s.name} ${s.neighborhood} ${s.city}`.toLowerCase().includes(stationQuery.toLowerCase())
        : false,
    )
    .slice(0, 6)

  const onSubmit = handleSubmit((values) => {
    submitMutation.mutate(
      { stationId: values.stationId, fuel: values.fuel, price: values.price, note: values.note },
      {
        onSuccess: () => {
          setSubmitted(true)
          toast('Preço enviado com sucesso! +10 XP', 'success')
        },
        onError: () => toast('Não foi possível enviar o preço. Tente novamente.', 'error'),
      },
    )
  })

  if (submitted) {
    return (
      <PageShell title="Enviar preço">
        <Card className="flex flex-col items-center gap-4 p-10 text-center">
          <CheckCircle2 className="h-14 w-14 text-brand-500" />
          <div>
            <h2 className="font-display text-xl font-bold">Preço enviado!</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Obrigado por colaborar com a comunidade. Seu envio já está disponível para outros motoristas
              confirmarem.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setSubmitted(false)}>
              Enviar outro preço
            </Button>
            <Button onClick={() => navigate(`/posto/${selectedStationId}`)}>Ver posto</Button>
          </div>
        </Card>
      </PageShell>
    )
  }

  return (
    <PageShell title="Enviar preço">
      <form onSubmit={onSubmit} className="mx-auto max-w-lg space-y-5">
        <Card className="p-5">
          <label className="mb-2 block text-sm font-semibold">Posto</label>
          {selectedStation ? (
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] p-3">
              <div>
                <p className="text-sm font-semibold">{selectedStation.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {selectedStation.neighborhood}, {selectedStation.city}
                </p>
              </div>
              <button
                type="button"
                className="text-xs font-semibold text-brand-600 dark:text-brand-300"
                onClick={() => setValue('stationId', '')}
              >
                Trocar
              </button>
            </div>
          ) : (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                value={stationQuery}
                onChange={(e) => setStationQuery(e.target.value)}
                placeholder="Buscar posto por nome ou bairro"
                className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-brand-400"
              />
              {matchingStations && matchingStations.length > 0 && (
                <div className="mt-2 space-y-1 rounded-xl border border-[var(--border-subtle)] p-1">
                  {matchingStations.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setValue('stationId', s.id, { shouldValidate: true })
                        setStationQuery('')
                      }}
                      className="flex w-full items-center gap-2 rounded-lg p-2 text-left text-sm hover:bg-[var(--bg-surface-2)]"
                    >
                      <MapPin className="h-4 w-4 shrink-0 text-[var(--text-tertiary)]" />
                      <span className="truncate">
                        {s.name} — {s.neighborhood}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          {errors.stationId && <p className="mt-1 text-xs text-red-500">{errors.stationId.message}</p>}
        </Card>

        <Card className="p-5">
          <label className="mb-2 block text-sm font-semibold">Combustível</label>
          <Controller
            control={control}
            name="fuel"
            render={({ field }) => (
              <div className="grid grid-cols-3 gap-2">
                {FUELS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => field.onChange(f.id)}
                    className={`rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors ${
                      field.value === f.id
                        ? 'border-brand-500 bg-brand-500 text-white'
                        : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]'
                    }`}
                  >
                    {f.shortLabel}
                  </button>
                ))}
              </div>
            )}
          />
        </Card>

        <Card className="p-5">
          <label htmlFor="price" className="mb-2 block text-sm font-semibold">
            Preço (R$)
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            inputMode="decimal"
            placeholder="Ex: 5.89"
            {...register('price', { valueAsNumber: true })}
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-display text-lg font-semibold outline-none focus:ring-2 focus:ring-brand-400"
          />
          {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
        </Card>

        <Card className="p-5">
          <label className="mb-2 block text-sm font-semibold">Foto (opcional)</label>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--border-subtle)] py-6 text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
          >
            <Camera className="h-5 w-5" /> Adicionar foto da bomba
          </button>

          <label htmlFor="note" className="mb-2 mt-4 block text-sm font-semibold">
            Observações (opcional)
          </label>
          <textarea
            id="note"
            {...register('note')}
            rows={3}
            placeholder="Ex: preço válido só no pix"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-sm outline-none focus:ring-2 focus:ring-brand-400"
          />
          {errors.note && <p className="mt-1 text-xs text-red-500">{errors.note.message}</p>}
        </Card>

        <p className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
          <MapPin className="h-3.5 w-3.5" /> Sua localização aproximada ({userPosition.lat.toFixed(2)},{' '}
          {userPosition.lng.toFixed(2)}) será enviada automaticamente.
        </p>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={isSubmitting || submitMutation.isPending}
        >
          Enviar preço
        </Button>
      </form>
    </PageShell>
  )
}
