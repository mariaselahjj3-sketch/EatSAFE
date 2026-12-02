import type { HarmfulIngredient, RiskLevel } from '../types/analysis'
import OrganIcon from './OrganIcon'

interface Props {
  ingredient: HarmfulIngredient
}

const RISK_STYLES: Record<RiskLevel, { badge: string; border: string }> = {
  low:    { badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40', border: 'border-yellow-500/20' },
  medium: { badge: 'bg-orange-500/20 text-orange-300 border-orange-500/40', border: 'border-orange-500/20' },
  high:   { badge: 'bg-red-500/20 text-red-300 border-red-500/40',          border: 'border-red-500/20' },
}

const RISK_EMOJI: Record<RiskLevel, string> = {
  low: '🟡', medium: '🟠', high: '🔴',
}

export default function IngredientCard({ ingredient }: Props) {
  const styles = RISK_STYLES[ingredient.risk_level]
  return (
    <div className={`rounded-xl border bg-white/5 p-4 ${styles.border} animate-fade-in-up`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-body font-bold text-ghost text-sm leading-tight">
          {RISK_EMOJI[ingredient.risk_level]} {ingredient.name}
        </h4>
        <span className={`shrink-0 text-xs font-body font-semibold px-2 py-0.5 rounded-full border capitalize ${styles.badge}`}>
          {ingredient.risk_level} risk
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {ingredient.organs_affected.map(organ => (
          <OrganIcon key={organ} organ={organ} />
        ))}
      </div>
      <p className="font-body text-xs text-ghost/70 leading-relaxed">
        {ingredient.reason}
      </p>
    </div>
  )
}
