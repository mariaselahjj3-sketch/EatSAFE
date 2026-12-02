import { useCallback } from 'react'
import type { AnalysisResult } from '../types/analysis'
import { getScoreTier } from '../types/analysis'
import { stop } from '../services/voiceService'
import { speakAsPixie } from '../services/voiceService'
import ScoreMeter from './ScoreMeter'
import NutriFairyPanel from './NutriFairyPanel'
import HarmPixiePanel from './HarmPixiePanel'
import IngredientCard from './IngredientCard'
import MuteToggle from './MuteToggle'

interface Props {
  result: AnalysisResult
  onScanAgain: () => void
}

export default function ResultsPage({ result, onScanAgain }: Props) {
  const tier = getScoreTier(result.safety_score)

  // Callback so NutriFairy can trigger HarmPixie after she's done (score 50-89)
  const handleFairyEnd = useCallback(() => {
    if (tier === 'moderate' && result.harmpixie_message) {
      speakAsPixie(result.harmpixie_message)
    }
  }, [tier, result.harmpixie_message])

  function handleScanAgain() {
    stop()
    onScanAgain()
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8 flex flex-col gap-8">
      <MuteToggle />

      {/* Label summary */}
      <div className="text-center animate-fade-in-up">
        <h2 className="font-spooky text-3xl text-fairy" style={{ textShadow: '0 0 16px #c084fc' }}>
          {result.brand}
        </h2>
        {(result.calories_per_serving != null || result.serving_size) && (
          <p className="font-body text-sm text-ghost/60 mt-1">
            {result.calories_per_serving != null && `${result.calories_per_serving} cal`}
            {result.calories_per_serving != null && result.serving_size && ' · '}
            {result.serving_size && `per ${result.serving_size}`}
          </p>
        )}
      </div>

      {/* Score meter */}
      <div className="flex justify-center">
        <ScoreMeter score={result.safety_score} />
      </div>

      {/* Characters — order depends on tier */}
      {tier === 'unsafe' ? (
        // Unsafe: HarmPixie leads, NutriFairy follows
        <>
          {result.harmpixie_message && (
            <HarmPixiePanel
              message={result.harmpixie_message}
              speakFirst={true}
              onSpeakEnd={() => { /* fairy speaks below after her own mount */ }}
            />
          )}
          <NutriFairyPanel
            message={result.nutrifairy_message}
            speakFirst={false}
          />
        </>
      ) : tier === 'moderate' ? (
        // Moderate: Fairy first (she triggers pixie via onSpeakEnd), then pixie panel
        <>
          <NutriFairyPanel
            message={result.nutrifairy_message}
            speakFirst={true}
            onSpeakEnd={handleFairyEnd}
          />
          {result.harmpixie_message && (
            <HarmPixiePanel
              message={result.harmpixie_message}
              speakFirst={false}
            />
          )}
        </>
      ) : (
        // Safe: NutriFairy only
        <NutriFairyPanel
          message={result.nutrifairy_message}
          speakFirst={true}
        />
      )}

      {/* Disclaimer */}
      <div className="rounded-xl border border-yellow-500/30 bg-yellow-900/10 px-4 py-3 text-center animate-fade-in-up">
        <p className="font-body text-xs text-yellow-200/70">
          ⚠️ <strong>General information only — not medical advice.</strong> Always consult a healthcare professional for dietary guidance.
        </p>
      </div>

      {/* Harmful ingredients */}
      {result.harmful_ingredients.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="font-spooky text-xl text-pumpkin" style={{ textShadow: '0 0 10px #ff7518' }}>
            👁️ Ingredient Breakdown
          </h3>
          {result.harmful_ingredients.map((ing, i) => (
            <IngredientCard key={i} ingredient={ing} />
          ))}
        </div>
      )}

      {/* All ingredients list */}
      {result.ingredients.length > 0 && (
        <details className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
          <summary className="font-body text-sm text-ghost/60 cursor-pointer hover:text-ghost/80 transition-colors">
            📋 Full ingredients list ({result.ingredients.length} items)
          </summary>
          <p className="font-body text-xs text-ghost/50 mt-2 leading-relaxed">
            {result.ingredients.join(', ')}
          </p>
        </details>
      )}

      {/* Scan again */}
      <button
        onClick={handleScanAgain}
        className="w-full font-spooky text-xl py-4 rounded-2xl
                   bg-gradient-to-r from-purple-900 to-purple-700
                   border border-purple-500/40 text-fairy
                   hover:from-purple-800 hover:to-purple-600 hover:scale-105
                   transition-all duration-300 shadow-lg shadow-purple-900/50"
      >
        🎃 Scan Another Food
      </button>
    </div>
  )
}
