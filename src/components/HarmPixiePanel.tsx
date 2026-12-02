import { useEffect } from 'react'
import { speakAsPixie } from '../services/voiceService'

interface Props {
  message: string
  /** When false, HarmPixie waits — parent calls triggerSpeak via speakFirst timing */
  speakFirst?: boolean
  onSpeakEnd?: () => void
}

export default function HarmPixiePanel({ message, speakFirst = false, onSpeakEnd }: Props) {
  useEffect(() => {
    if (!speakFirst) return
    const timer = setTimeout(() => {
      speakAsPixie(message, onSpeakEnd)
    }, 300)
    return () => clearTimeout(timer)
  }, [message, speakFirst, onSpeakEnd])

  return (
    <div className="flex flex-col sm:flex-row-reverse items-center gap-6 animate-fade-in-up">
      {/* Character */}
      <div className="shrink-0 animate-bob animate-evil-glow">
        <img
          src="/src/assets/harmpixie.svg"
          alt="HarmPixie"
          className="w-36 h-auto drop-shadow-[0_0_16px_#4ade80]"
        />
      </div>

      {/* Speech bubble */}
      <div className="relative flex-1">
        {/* Tail pointing right on sm+ */}
        <div className="hidden sm:block absolute right-0 top-1/2 translate-x-3 -translate-y-1/2
                        w-0 h-0 border-t-8 border-b-8 border-l-[14px]
                        border-t-transparent border-b-transparent border-l-green-900/80" />
        <div className="rounded-2xl bg-green-900/40 border border-pixie/30
                        backdrop-blur-sm p-4 shadow-lg shadow-green-900/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-pixie font-spooky text-lg">💀 HarmPixie warns…</span>
          </div>
          <p className="font-body text-sm text-ghost/90 leading-relaxed">{message}</p>
        </div>
      </div>
    </div>
  )
}
