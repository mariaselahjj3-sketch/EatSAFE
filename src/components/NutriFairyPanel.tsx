import { useEffect } from 'react'
import { speakAsFairy } from '../services/voiceService'

interface Props {
  message: string
  /** When true, NutriFairy speaks first and calls onSpeakEnd when done */
  speakFirst?: boolean
  onSpeakEnd?: () => void
}

export default function NutriFairyPanel({ message, speakFirst = true, onSpeakEnd }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (speakFirst) {
        speakAsFairy(message, onSpeakEnd)
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [message, speakFirst, onSpeakEnd])

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 animate-fade-in-up">
      {/* Character */}
      <div className="shrink-0 animate-float animate-glow">
        <img
          src="/src/assets/nutrifairy.svg"
          alt="NutriFairy"
          className="w-36 h-auto drop-shadow-[0_0_16px_#c084fc]"
        />
      </div>

      {/* Speech bubble */}
      <div className="relative flex-1">
        {/* Tail pointing left on sm+ */}
        <div className="hidden sm:block absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2
                        w-0 h-0 border-t-8 border-b-8 border-r-[14px]
                        border-t-transparent border-b-transparent border-r-purple-800/80" />
        <div className="rounded-2xl bg-purple-900/60 border border-purple-500/40
                        backdrop-blur-sm p-4 shadow-lg shadow-purple-900/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-fairy font-spooky text-lg">✨ NutriFairy says…</span>
          </div>
          <p className="font-body text-sm text-ghost/90 leading-relaxed">{message}</p>
        </div>
      </div>
    </div>
  )
}
