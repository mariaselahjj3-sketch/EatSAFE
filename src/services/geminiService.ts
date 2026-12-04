import type { AnalysisResult } from '../types/analysis'

const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

const PROMPT = `You are a fun, kid-friendly food-safety expert. Analyse the food label in the image.

Return ONLY valid JSON — no markdown, no code fences, no explanation — with this exact shape:
{
  "brand": "string",
  "calories_per_serving": number or null,
  "serving_size": "string or null",
  "ingredients": ["string"],
  "harmful_ingredients": [
    {
      "name": "string",
      "risk_level": "low" | "medium" | "high",
      "organs_affected": ["liver"|"kidneys"|"heart"|"gut"|"brain"|"skin"|"lungs"],
      "reason": "string (1-2 sentences, kid-friendly, plain English)"
    }
  ],
  "safety_score": number between 0 and 100,
  "nutrifairy_message": "string (kind, warm, encouraging, kid-friendly)",
  "harmpixie_message": "string or null"
}

Rules for safety_score:
- 90-100: food is very safe, mostly natural, no harmful additives
- 50-89: food has some concerning ingredients but is okay occasionally
- 0-49: food has several harmful additives, high sugar/sodium, or artificial chemicals

Rules for messages:
- safety_score 90-100 → nutrifairy_message celebrates the food; harmpixie_message MUST be null
- safety_score 50-89 → nutrifairy_message says it is okay sometimes but warns against daily habit; harmpixie_message is a playful spooky habit-warning (e.g. "Muahahaha! Eat this every night and I'll be whispering to your liver...")
- safety_score 0-49 → harmpixie_message is a dramatic spooky lead-in warning; nutrifairy_message explains each harmful ingredient simply

All text must be fun, suitable for children aged 8+, spooky-playful but never genuinely frightening.
Organs affected: only use values from this list: liver, kidneys, heart, gut, brain, skin, lungs.
If you cannot read the label clearly, return a safety_score of -1 and set brand to "unreadable".`

export function getMimeType(file: File): string {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  const map: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    heic: 'image/heic',
    heif: 'image/heif',
  }
  return map[ext] ?? file.type ?? 'image/jpeg'
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      // Strip the data URL prefix — Gemini wants raw base64
      resolve(result.split(',')[1])
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export async function analyseLabel(file: File): Promise<AnalysisResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined
  if (!apiKey) {
    throw new Error('MISSING_API_KEY')
  }

  const base64 = await fileToBase64(file)
  const mimeType = getMimeType(file)

  const body = {
    contents: [
      {
        parts: [
          { text: PROMPT },
          {
            inline_data: {
              mime_type: mimeType,
              data: base64,
            },
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      topP: 0.9,
      maxOutputTokens: 2048,
    },
  }

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`GEMINI_ERROR: ${response.status} — ${err}`)
  }

  const data = await response.json()
  const rawText: string =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ?? ''

  // Strip any accidental markdown fences
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim()

  let parsed: AnalysisResult
  try {
    parsed = JSON.parse(cleaned) as AnalysisResult
  } catch {
    throw new Error('PARSE_ERROR')
  }

  if (parsed.safety_score === -1 || parsed.brand === 'unreadable') {
    throw new Error('UNREADABLE_LABEL')
  }

  // Clamp score
  parsed.safety_score = Math.max(0, Math.min(100, parsed.safety_score))

  return parsed
}
