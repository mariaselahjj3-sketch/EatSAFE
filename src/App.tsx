import { useState, useEffect } from 'react'
import { analyseLabel } from './services/geminiService'
import { initVoices, stop } from './services/voiceService'
import type { AnalysisResult } from './types/analysis'
import LandingPage from './components/LandingPage'
import AnalysisLoader from './components/AnalysisLoader'
import ResultsPage from './components/ResultsPage'
import Footer from './components/Footer'

type AppState = 'landing' | 'loading' | 'results' | 'error'

const ERROR_MESSAGES: Record<string, string> = {
  MISSING_API_KEY:   'No Gemini API key found. Add VITE_GEMINI_API_KEY to your .env file and restart.',
  UNREADABLE_LABEL:  "Hmm, the label was too blurry to read! Try taking a clearer photo in good lighting.",
  PARSE_ERROR:       "The spirits got confused reading that label. Please try again!",
  DEFAULT:           "The ghosts ate the signal! Check your connection and try again.",
}

export default function App() {
  const [appState, setAppState]       = useState<AppState>('landing')
  const [result, setResult]           = useState<AnalysisResult | null>(null)
  const [errorMsg, setErrorMsg]       = useState<string>('')

  useEffect(() => {
    initVoices()
  }, [])

  async function handleFileSelected(file: File) {
    setAppState('loading')
    setErrorMsg('')
    try {
      const analysis = await analyseLabel(file)
      setResult(analysis)
      setAppState('results')
    } catch (err: unknown) {
      stop()
      const msg = err instanceof Error ? err.message : 'DEFAULT'
      const key = Object.keys(ERROR_MESSAGES).find(k => msg.includes(k)) ?? 'DEFAULT'
      setErrorMsg(ERROR_MESSAGES[key])
      setAppState('error')
    }
  }

  function handleScanAgain() {
    stop()
    setResult(null)
    setAppState('landing')
  }

  return (
    <div className="min-h-screen bg-haunted text-ghost flex flex-col">
      {/* Background decorative stars */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xs animate-twinkle"
            style={{
              left:  `${5 + (i * 47) % 90}%`,
              top:   `${5 + (i * 31) % 85}%`,
              animationDelay: `${(i * 0.3) % 3}s`,
              opacity: 0.2 + (i % 4) * 0.1,
              fontSize: `${8 + (i % 3) * 4}px`,
            }}
          >
            {['✦', '✧', '⋆', '·'][i % 4]}
          </div>
        ))}
      </div>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center">
        {appState === 'landing' && (
          <LandingPage onFileSelected={handleFileSelected} />
        )}

        {appState === 'loading' && (
          <AnalysisLoader />
        )}

        {appState === 'results' && result && (
          <ResultsPage result={result} onScanAgain={handleScanAgain} />
        )}

        {appState === 'error' && (
          <div className="flex flex-col items-center gap-6 px-6 py-16 max-w-md mx-auto text-center animate-fade-in-up">
            <span className="text-7xl">👻</span>
            <h2 className="font-spooky text-3xl text-pumpkin">Uh oh, something went wrong!</h2>
            <p className="font-body text-ghost/70 text-sm leading-relaxed">{errorMsg}</p>
            <button
              onClick={handleScanAgain}
              className="font-spooky text-xl py-3 px-8 rounded-2xl
                         bg-gradient-to-r from-purple-800 to-pumpkin/80
                         text-white hover:scale-105 transition-all duration-300
                         shadow-lg shadow-purple-900/50"
            >
              🔄 Try Again
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
