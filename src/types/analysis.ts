export type OrganType =
  | 'liver'
  | 'kidneys'
  | 'heart'
  | 'gut'
  | 'brain'
  | 'skin'
  | 'lungs'

export type RiskLevel = 'low' | 'medium' | 'high'

export type ScoreTier = 'safe' | 'moderate' | 'unsafe'

export interface HarmfulIngredient {
  name: string
  risk_level: RiskLevel
  organs_affected: OrganType[]
  reason: string
}

export interface AnalysisResult {
  brand: string
  calories_per_serving: number | null
  serving_size: string | null
  ingredients: string[]
  harmful_ingredients: HarmfulIngredient[]
  safety_score: number
  nutrifairy_message: string
  harmpixie_message: string | null
}

export function getScoreTier(score: number): ScoreTier {
  if (score >= 90) return 'safe'
  if (score >= 50) return 'moderate'
  return 'unsafe'
}
