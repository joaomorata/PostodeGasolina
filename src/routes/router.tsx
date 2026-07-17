import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { Skeleton } from '@/components/ui/Skeleton'

const StationDetailPage = lazy(() =>
  import('@/pages/StationDetailPage').then((m) => ({ default: m.StationDetailPage })),
)
const SubmitPricePage = lazy(() =>
  import('@/pages/SubmitPricePage').then((m) => ({ default: m.SubmitPricePage })),
)
const ComparatorPage = lazy(() =>
  import('@/pages/ComparatorPage').then((m) => ({ default: m.ComparatorPage })),
)
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage').then((m) => ({ default: m.FavoritesPage })))
const ProfilePage = lazy(() => import('@/pages/ProfilePage').then((m) => ({ default: m.ProfilePage })))
const StatsPage = lazy(() => import('@/pages/StatsPage').then((m) => ({ default: m.StatsPage })))
const SettingsPage = lazy(() => import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })))

function RouteFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center p-8">
      <Skeleton className="h-40 w-full max-w-md" />
    </div>
  )
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'posto/:id', element: withSuspense(StationDetailPage) },
      { path: 'enviar-preco', element: withSuspense(SubmitPricePage) },
      { path: 'comparador', element: withSuspense(ComparatorPage) },
      { path: 'favoritos', element: withSuspense(FavoritesPage) },
      { path: 'perfil', element: withSuspense(ProfilePage) },
      { path: 'estatisticas', element: withSuspense(StatsPage) },
      { path: 'configuracoes', element: withSuspense(SettingsPage) },
    ],
  },
])
