import { Award, BadgeCheck, Sparkles, TrendingUp } from 'lucide-react'
import { PageShell } from '@/layouts/PageShell'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { MOCK_CURRENT_USER } from '@/lib/mockData'
import { XP_LEVELS } from '@/constants'

const ACHIEVEMENT_ICONS: Record<string, typeof Sparkles> = {
  Sparkles,
  BadgeCheck,
  Award,
  TrendingUp,
}

export function ProfilePage() {
  const user = MOCK_CURRENT_USER
  const currentLevelIndex = XP_LEVELS.findIndex((l) => l.level === user.level)
  const nextLevel = XP_LEVELS[currentLevelIndex + 1]
  const currentLevelMin = XP_LEVELS[currentLevelIndex]?.minXp ?? 0
  const progress = nextLevel ? ((user.xp - currentLevelMin) / (nextLevel.minXp - currentLevelMin)) * 100 : 100

  const ALL_ACHIEVEMENTS = [
    { id: 'primeiro_preco', title: 'Primeiro preço enviado', icon: 'Sparkles' },
    { id: 'cem_confirmacoes', title: '100 confirmações', icon: 'BadgeCheck' },
    { id: 'mil_confirmacoes', title: '1000 confirmações', icon: 'Award' },
    { id: 'maior_colaborador', title: 'Maior colaborador da cidade', icon: 'TrendingUp' },
  ] as const

  return (
    <PageShell title="Perfil" maxWidth="max-w-2xl">
      <Card className="flex items-center gap-4 p-5">
        <img src={user.avatar} alt="" className="h-16 w-16 rounded-full border-2 border-brand-400" />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-bold">{user.name}</h2>
          <p className="text-sm text-[var(--text-secondary)]">{user.city}</p>
          <Badge tone="success" className="mt-1">
            {user.level}
          </Badge>
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold">{user.xp} XP</span>
          {nextLevel && (
            <span className="text-[var(--text-secondary)]">
              Próximo nível: {nextLevel.level} ({nextLevel.minXp} XP)
            </span>
          )}
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Card className="p-4 text-center">
          <p className="font-display text-2xl font-bold text-brand-500">{user.submissionsCount}</p>
          <p className="text-xs text-[var(--text-secondary)]">Preços enviados</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="font-display text-2xl font-bold text-brand-500">{user.confirmationsCount}</p>
          <p className="text-xs text-[var(--text-secondary)]">Confirmações recebidas</p>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <h3 className="mb-3 font-display text-base font-semibold">Conquistas</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ALL_ACHIEVEMENTS.map((achievement) => {
            const unlocked = user.achievements.find((a) => a.id === achievement.id)
            const IconComp = ACHIEVEMENT_ICONS[achievement.icon] ?? Sparkles
            return (
              <div
                key={achievement.id}
                className={`flex flex-col items-center gap-2 rounded-xl p-3 text-center ${unlocked ? 'bg-brand-50 dark:bg-brand-900/20' : 'bg-[var(--bg-surface-2)] opacity-50'}`}
              >
                <IconComp
                  className={`h-6 w-6 ${unlocked ? 'text-brand-500' : 'text-[var(--text-tertiary)]'}`}
                />
                <p className="text-[11px] font-medium leading-tight">{achievement.title}</p>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <h3 className="mb-2 font-display text-base font-semibold">Jornada de níveis</h3>
        <div className="flex flex-wrap gap-2">
          {XP_LEVELS.map((l, i) => (
            <Badge key={l.level} tone={i <= currentLevelIndex ? 'success' : 'neutral'}>
              {l.level}
            </Badge>
          ))}
        </div>
      </Card>
    </PageShell>
  )
}
