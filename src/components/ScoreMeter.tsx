import { useEffect, useRef } from 'react'
import { getScoreTier } from '../types/analysis'

interface Props {
  score: number
}

const RADIUS = 70
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ScoreMeter({ score }: Props) {
  const circleRef = useRef<SVGCircleElement>(null)
  const tier = getScoreTier(score)

  const strokeColour =
    tier === 'safe'     ? '#22c55e' :
    tier === 'moderate' ? '#f59e0b' :
                          '#ef4444'

  const tierLabel =
    tier === 'safe'     ? '✅ Super Safe!' :
    tier === 'moderate' ? '⚠️ Okay Sometimes' :
                          '💀 Danger Zone!'

  const dashOffset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE

  useEffect(() => {
    const el = circleRef.current
    if (!el) return
    // Start fully empty, animate to target
    el.style.strokeDashoffset = String(CIRCUMFERENCE)
    el.style.transition = 'none'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)'
        el.style.strokeDashoffset = String(dashOffset)
      })
    })
  }, [score, dashOffset])

  return (
    <div className="flex flex-col items-center gap-3 animate-fade-in-up">
      <div className="relative w-44 h-44">
        {/* Background ring */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          <circle
            cx="80" cy="80" r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="12"
          />
          {/* Score ring */}
          <circle
            ref={circleRef}
            cx="80" cy="80" r={RADIUS}
            fill="none"
            stroke={strokeColour}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
            style={{ filter: `drop-shadow(0 0 10px ${strokeColour})` }}
          />
        </svg>
        {/* Score number in centre */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-spooky text-5xl" style={{ color: strokeColour, textShadow: `0 0 20px ${strokeColour}` }}>
            {score}
          </span>
          <span className="font-body text-xs text-ghost/60">/ 100</span>
        </div>
      </div>
      <span
        className="font-spooky text-xl px-4 py-1 rounded-full border"
        style={{
          color: strokeColour,
          borderColor: strokeColour,
          boxShadow: `0 0 12px ${strokeColour}40`,
        }}
      >
        {tierLabel}
      </span>
    </div>
  )
}
