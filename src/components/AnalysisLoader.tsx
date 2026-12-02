import { useEffect, useState } from 'react'

const MESSAGES = [
  '🧚 NutriFairy is reading your label…',
  '💀 HarmPixie is sniffing for danger…',
  '🔮 The cauldron is bubbling with data…',
  '🦇 Bats are carrying your ingredients to the lab…',
  '🕷️ Checking every single ingredient…',
  '🌙 The moon is computing your safety score…',
  '👻 Ghosts are cross-referencing the additives…',
  '🎃 Almost done — the pumpkin is thinking…',
]

export default function AnalysisLoader() {
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(i => (i + 1) % MESSAGES.length)
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center
                    bg-haunted/95 backdrop-blur-md gap-8">
      {/* Spinning cauldron */}
      <div className="relative">
        <span className="text-8xl animate-spin" style={{ animationDuration: '3s', display: 'block' }}>🔮</span>
        <div className="absolute inset-0 rounded-full animate-pulse-ring"
             style={{ background: 'radial-gradient(circle, #9333ea40, transparent 70%)' }} />
      </div>

      {/* Floating bats */}
      <div className="absolute top-20 left-10 text-2xl animate-bat-fly opacity-60">🦇</div>
      <div className="absolute top-32 right-16 text-xl animate-bat-fly opacity-50"
           style={{ animationDelay: '1.2s' }}>🦇</div>
      <div className="absolute bottom-32 left-20 text-lg animate-bat-fly opacity-40"
           style={{ animationDelay: '0.6s' }}>🦇</div>

      {/* Twinkling stars */}
      {['top-16 left-1/4', 'top-24 right-1/3', 'bottom-20 right-1/4', 'bottom-28 left-1/3'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} text-sm animate-twinkle`}
             style={{ animationDelay: `${i * 0.4}s` }}>✨</div>
      ))}

      {/* Message */}
      <p
        key={msgIdx}
        className="font-spooky text-2xl text-fairy text-center px-8 animate-fade-in-up"
        style={{ textShadow: '0 0 20px #c084fc' }}
      >
        {MESSAGES[msgIdx]}
      </p>

      <p className="font-body text-xs text-ghost/40">This may take a few seconds…</p>
    </div>
  )
}
