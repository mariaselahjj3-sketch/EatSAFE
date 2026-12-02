import UploadPanel from './UploadPanel'

interface Props {
  onFileSelected: (file: File) => void
}

export default function LandingPage({ onFileSelected }: Props) {
  return (
    <div className="flex flex-col items-center gap-10 w-full px-4 py-10">
      {/* Hero */}
      <div className="text-center space-y-3 animate-fade-in-up">
        <h1
          className="font-spooky text-6xl sm:text-7xl text-fairy"
          style={{ textShadow: '0 0 30px #c084fc, 0 0 60px #9333ea' }}
        >
          🎃 EatSafe
        </h1>
        <p className="font-body text-ghost/80 text-lg max-w-sm mx-auto leading-relaxed">
          Snap a food label. Get a <span className="text-fairy font-bold">spooky safety score</span> from two magical creatures!
        </p>
      </div>

      {/* Character preview */}
      <div className="flex items-end justify-center gap-4 sm:gap-10 w-full max-w-sm animate-fade-in-up">
        <div className="flex flex-col items-center gap-2">
          <div className="animate-float animate-glow">
            <img src="/src/assets/nutrifairy.svg" alt="NutriFairy" className="w-28 h-auto drop-shadow-[0_0_12px_#c084fc]" />
          </div>
          <span className="font-spooky text-sm text-fairy">NutriFairy</span>
        </div>

        <div className="text-center space-y-1 pb-4">
          <p className="font-body text-xs text-ghost/50">VS</p>
          <div className="text-3xl animate-twinkle">⚡</div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="animate-bob animate-evil-glow">
            <img src="/src/assets/harmpixie.svg" alt="HarmPixie" className="w-28 h-auto drop-shadow-[0_0_12px_#4ade80]" />
          </div>
          <span className="font-spooky text-sm text-pixie">HarmPixie</span>
        </div>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg animate-fade-in-up">
        {[
          { icon: '📸', title: 'Snap', desc: 'Take a photo or upload a food label image' },
          { icon: '🔮', title: 'Analyse', desc: 'AI reads every ingredient and scores the food' },
          { icon: '🧚', title: 'Discover', desc: 'NutriFairy & HarmPixie explain everything!' },
        ].map(step => (
          <div key={step.title}
               className="rounded-xl bg-white/5 border border-purple-500/20 p-4 text-center">
            <div className="text-3xl mb-2">{step.icon}</div>
            <h3 className="font-spooky text-fairy text-lg mb-1">{step.title}</h3>
            <p className="font-body text-xs text-ghost/60">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Upload panel */}
      <div className="w-full max-w-md animate-fade-in-up">
        <UploadPanel onFileSelected={onFileSelected} />
      </div>

      {/* Floating decorations */}
      <div className="fixed top-10 left-6 text-xl animate-bat-fly opacity-40 pointer-events-none">🦇</div>
      <div className="fixed top-24 right-8 text-lg animate-bat-fly opacity-30 pointer-events-none"
           style={{ animationDelay: '1s' }}>🦇</div>
      <div className="fixed bottom-24 left-4 text-sm animate-twinkle opacity-50 pointer-events-none">⭐</div>
      <div className="fixed bottom-16 right-6 text-sm animate-twinkle opacity-40 pointer-events-none"
           style={{ animationDelay: '0.8s' }}>✨</div>
    </div>
  )
}
