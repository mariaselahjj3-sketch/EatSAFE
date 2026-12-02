import type { OrganType } from '../types/analysis'

const ORGAN_MAP: Record<OrganType, { emoji: string; label: string; colour: string }> = {
  liver:   { emoji: '🫀', label: 'Liver',   colour: 'text-red-400' },
  kidneys: { emoji: '🫘', label: 'Kidneys', colour: 'text-yellow-400' },
  heart:   { emoji: '❤️', label: 'Heart',   colour: 'text-pink-400' },
  gut:     { emoji: '🌀', label: 'Gut',     colour: 'text-orange-400' },
  brain:   { emoji: '🧠', label: 'Brain',   colour: 'text-purple-400' },
  skin:    { emoji: '✨', label: 'Skin',    colour: 'text-amber-300' },
  lungs:   { emoji: '🫁', label: 'Lungs',  colour: 'text-blue-400' },
}

interface Props {
  organ: OrganType
}

export default function OrganIcon({ organ }: Props) {
  const info = ORGAN_MAP[organ] ?? { emoji: '⚠️', label: organ, colour: 'text-ghost' }
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-body font-semibold px-2 py-0.5 rounded-full bg-white/10 ${info.colour}`}
      title={info.label}
    >
      <span role="img" aria-label={info.label}>{info.emoji}</span>
      {info.label}
    </span>
  )
}
