import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import { Fuel, MapPin, Star } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import type { FuelType, Station } from '@/types'
import { formatCurrency, formatDistance, formatRelativeTime } from '@/utils/format'
import { BrandMark } from '@/components/station/BrandMark'
import { Button } from '@/components/ui/Button'
import 'leaflet/dist/leaflet.css'

function buildMarkerIcon(price: string, active: boolean): L.DivIcon {
  const html = renderToStaticMarkup(
    <div
      className="marker-pop"
      style={{
        background: active ? '#ea5230' : '#229a5f',
        color: 'white',
        padding: '6px 10px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: 700,
        fontFamily: 'Manrope, Inter, sans-serif',
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
        whiteSpace: 'nowrap',
        border: '2px solid white',
      }}
    >
      {price}
    </div>,
  )
  return L.divIcon({
    html,
    className: 'bg-transparent border-0',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -10],
  })
}

function FlyToStation({ station }: { station: Station | null }) {
  const map = useMap()
  useEffect(() => {
    if (station) {
      map.flyTo([station.lat, station.lng], 15, { duration: 0.8 })
    }
  }, [station, map])
  return null
}

interface MapViewProps {
  stations: Station[]
  fuel: FuelType
  selectedStationId: string | null
  onSelectStation: (station: Station) => void
  userPosition: { lat: number; lng: number }
}

export function MapView({ stations, fuel, selectedStationId, onSelectStation, userPosition }: MapViewProps) {
  const isDark = useThemeStore((s) => s.mode === 'dark')
  const mapRef = useRef<L.Map | null>(null)

  const selectedStation = useMemo(
    () => stations.find((s) => s.id === selectedStationId) ?? null,
    [stations, selectedStationId],
  )

  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'

  return (
    <MapContainer
      center={[userPosition.lat, userPosition.lng]}
      zoom={13}
      className="h-full w-full"
      zoomControl={false}
      ref={mapRef}
    >
      <TileLayer
        url={tileUrl}
        attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap contributors'
      />
      <FlyToStation station={selectedStation} />

      <Marker
        position={[userPosition.lat, userPosition.lng]}
        icon={L.divIcon({
          html: renderToStaticMarkup(
            <div style={{ position: 'relative', width: 18, height: 18 }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: '#4b6ea8',
                  opacity: 0.3,
                  transform: 'scale(2.2)',
                }}
              />
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: '#4b6ea8',
                  border: '3px solid white',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                }}
              />
            </div>,
          ),
          className: 'bg-transparent border-0',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        })}
      />

      {stations.map((station) => {
        const report = station.prices[fuel]
        if (!report) return null
        const active = station.id === selectedStationId
        return (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            icon={buildMarkerIcon(formatCurrency(report.price), active)}
            eventHandlers={{ click: () => onSelectStation(station) }}
          >
            <Popup>
              <div className="w-full">
                <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] p-3">
                  <BrandMark brand={station.brand} size={36} />
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                      {station.name}
                    </p>
                    <p className="truncate text-xs text-[var(--text-secondary)]">{station.neighborhood}</p>
                  </div>
                </div>
                <div className="space-y-2 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-brand-500">
                      {formatCurrency(report.price)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                      <MapPin className="h-3 w-3" /> {formatDistance(station.distanceKm ?? 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{' '}
                      {station.rating.toFixed(1)}
                    </span>
                    <span>Atualizado {formatRelativeTime(report.reportedAt)}</span>
                  </div>
                  <Button size="sm" className="w-full" onClick={() => onSelectStation(station)}>
                    <Fuel className="h-4 w-4" /> Ver detalhes
                  </Button>
                </div>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
