import { useState } from 'react'
import { isMuted, setMuted } from '../services/voiceService'

export default function MuteToggle() {
  const [muted, setMutedState] = useState(() => isMuted())

  function toggle() {
    const next = !muted
    setMuted(next)
    setMutedState(next)
  }

  return (
    <button
      onClick={toggle}
      aria-label={muted ? 'Unmute character voices' : 'Mute character voices'}
      title={muted ? 'Unmute' : 'Mute'}
      className="fixed top-4 right-4 z-50 w-11 h-11 flex items-center justify-center rounded-full
                 bg-purple-900/70 border border-purple-500/40 backdrop-blur-sm
                 hover:bg-purple-800/80 hover:border-purple-400/60
                 transition-all duration-200 shadow-lg text-xl"
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}
