import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useThemeStore } from '@/store/themeStore'
import { ToastContainer } from '@/components/ui/Toast'

export function RootLayout() {
  const mode = useThemeStore((s) => s.mode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }, [mode])

  return (
    <div className="h-dvh w-full overflow-hidden bg-[var(--bg-app)] text-[var(--text-primary)]">
      <Outlet />
      <ToastContainer />
    </div>
  )
}
