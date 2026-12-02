# EatSafe — Design

## Architecture

EatSafe is a purely client-side React/TypeScript SPA. No backend is needed. The browser sends the food label image directly to the Google Gemini API and receives a structured JSON response that the UI renders.

```
User Device
  │
  ├─ Upload / Camera → FileReader (base64)
  │
  └─ React App (Vite + Tailwind)
        │
        ├─ GeminiService  ──────────────→  Google Gemini API
        │   • sends image + prompt              (gemini-1.5-flash)
        │   • parses JSON response         ←──────────────────────
        │
        ├─ ScoringEngine
        │   • maps ingredients → risk
        │   • computes 0–100 score
        │
        ├─ VoiceService  ───────────────→  Web Speech API (browser built-in)
        │   • speakAsFairy(text)                pitch 1.4 / rate 0.95 / female
        │   • speakAsPixie(text)                pitch 0.6 / rate 0.85 / male
        │   • stop()                            cancels any active utterance
        │   • isMuted / setMuted()              persisted in localStorage
        │
        └─ UI Components
            ├─ LandingPage
            ├─ UploadPanel
            ├─ AnalysisLoader
            ├─ ResultsPage
            │   ├─ ScoreMeter
            │   ├─ NutriFairyPanel
            │   ├─ HarmPixiePanel
            │   └─ IngredientCard (× n)
            └─ Footer (disclaimer)
```

## Gemini Prompt Design

A single structured prompt is sent with the image. The model returns JSON only.

```
You are a food-safety expert. Analyse the food label in the image.

Return ONLY valid JSON with this exact shape:
{
  "brand": "string",
  "calories_per_serving": number | null,
  "serving_size": "string | null",
  "ingredients": ["string"],
  "harmful_ingredients": [
    {
      "name": "string",
      "risk_level": "low" | "medium" | "high",
      "organs_affected": ["liver"|"kidneys"|"heart"|"gut"|"brain"|"skin"|"lungs"],
      "reason": "string (1-2 sentences, kid-friendly)"
    }
  ],
  "safety_score": number (0-100),
  "nutrifairy_message": "string (kind, encouraging, kid-friendly)",
  "harmpixie_message": "string | null (spooky-playful, only if score < 90)"
}

Rules:
- safety_score 90-100 → harmpixie_message must be null
- safety_score 50-89 → harmpixie_message is a playful habit-warning
- safety_score 0-49  → harmpixie_message is a dramatic spooky lead-in
- All text must be fun, simple, and suitable for children aged 8+
- Never use genuinely frightening language
```

## Component Tree

```
App
├── LandingPage          ← hero, tagline, upload CTA
│   └── UploadPanel      ← drag-drop zone + camera button
├── AnalysisLoader       ← full-screen spooky loading animation
└── ResultsPage
    ├── MuteToggle       ← 🔊/🔇 button, top-right, persisted in localStorage
    ├── LabelSummary     ← brand, calories, serving size
    ├── ScoreMeter       ← animated circular gauge 0-100
    ├── NutriFairyPanel  ← fairy character + her message (auto-speaks on mount)
    ├── HarmPixiePanel   ← pixie character + his message (auto-speaks on mount, conditional)
    ├── IngredientList
    │   └── IngredientCard (× harmful ingredients)
    │       ├── OrganIcons
    │       └── Explanation
    ├── DisclaimerBanner
    └── ScanAgainButton
Footer                   ← always visible, disclaimer text
```

## Data Flow

1. User selects/captures image → stored as `File` in React state.
2. `FileReader` converts to base64 string.
3. `GeminiService.analyse(base64)` constructs the multipart request and calls the Gemini REST API.
4. Response JSON is validated and stored in `analysisResult` state.
5. `ResultsPage` reads `analysisResult` and renders all panels.

## Scoring Tiers & UI Mapping

| Score | Tier | Meter colour | Characters shown |
|-------|------|-------------|-----------------|
| 90–100 | Safe | Emerald green glow | NutriFairy only |
| 50–89 | Moderate | Amber/orange glow | Both |
| 0–49 | Unsafe | Blood red / crimson | HarmPixie leads, then NutriFairy |

## Visual Design Tokens

| Token | Value |
|-------|-------|
| `bg-haunted` | `#0d0117` (near-black purple) |
| `accent-pumpkin` | `#ff7518` |
| `accent-ghost` | `#e8e8f0` |
| `accent-fairy` | `#c084fc` (lavender glow) |
| `accent-pixie` | `#4ade80` (eerie green) |
| `safe-green` | `#22c55e` |
| `warn-amber` | `#f59e0b` |
| `danger-red` | `#ef4444` |

**Fonts**
- Display / headings: `Creepster` (Google Fonts) — spooky but readable
- Body: `Nunito` (Google Fonts) — round, friendly

## File Structure

```
eatsafe/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/           ← SVG character illustrations
│   │   ├── nutrifairy.svg
│   │   └── harmpixie.svg
│   ├── components/
│   │   ├── LandingPage.tsx
│   │   ├── UploadPanel.tsx
│   │   ├── AnalysisLoader.tsx
│   │   ├── ResultsPage.tsx
│   │   ├── ScoreMeter.tsx
│   │   ├── NutriFairyPanel.tsx
│   │   ├── HarmPixiePanel.tsx
│   │   ├── IngredientCard.tsx
│   │   ├── OrganIcon.tsx
│   │   └── Footer.tsx
│   ├── services/
│   │   ├── geminiService.ts
│   │   └── voiceService.ts    ← Web Speech API wrapper
│   ├── types/
│   │   └── analysis.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
├── package.json
└── LICENSE
```

## Environment Variables

```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

The key is accessed in the browser via `import.meta.env.VITE_GEMINI_API_KEY`. Users must add this to a `.env` file before running the app.

## Voice Service Design

`src/services/voiceService.ts` wraps the Web Speech API into a clean, typed interface.

### Voice Selection Logic

Voices are loaded asynchronously on first use via `speechSynthesis.onvoiceschanged`. The service picks the best available voice per character:

```
NutriFairy (female):
  Priority 1 → voice whose name contains "female" or "woman" (case-insensitive)
  Priority 2 → voice whose name contains common female names: Samantha, Victoria,
               Karen, Moira, Fiona, Google UK English Female, Microsoft Zira
  Priority 3 → first available voice (safe fallback)

HarmPixie (male):
  Priority 1 → voice whose name contains "male" or "man"
  Priority 2 → voice whose name contains: Daniel, David, Alex, Tom,
               Google UK English Male, Microsoft David
  Priority 3 → first available voice (safe fallback)
```

### Speech Parameters

| Character | Pitch | Rate | Volume | Effect |
|-----------|-------|------|--------|--------|
| NutriFairy | 1.4 | 0.95 | 1.0 | High, soft, warm |
| HarmPixie | 0.6 | 0.85 | 1.0 | Low, slow, dramatic |

### API Shape

```typescript
// voiceService.ts exports:

speakAsFairy(text: string): void
// Cancels any current speech, then speaks text with fairy voice settings.
// No-ops if muted or SpeechSynthesis unavailable.

speakAsPixie(text: string): void
// Cancels any current speech, then speaks text with pixie voice settings.
// No-ops if muted or SpeechSynthesis unavailable.

stop(): void
// Immediately cancels any active utterance.

isMuted(): boolean
// Reads mute state from localStorage key 'eatsafe_muted'.

setMuted(muted: boolean): void
// Writes to localStorage and cancels speech if muting.

isSupported(): boolean
// Returns true if window.speechSynthesis exists.
```

### Mute Toggle Behaviour

- `MuteToggle` component reads `isMuted()` on mount and re-renders on click.
- Clicking while speech is active calls `stop()` then `setMuted(true)`.
- Icon: `🔊` (sound on) / `🔇` (muted). Positioned fixed top-right on results screen.
- `aria-label` alternates between "Mute character voices" and "Unmute character voices".

### Timing

- NutriFairy speaks when her panel mounts (after a 300 ms delay to let the animation settle).
- HarmPixie speaks when his panel mounts (after a 300 ms delay).
- If both panels are on screen (score 50–89), NutriFairy speaks first; HarmPixie speaks after her utterance ends (`onend` event), so they don't overlap.
- Speech is cancelled on `ScanAgainButton` click.

## Error States

| Scenario | Handling |
|----------|----------|
| No text/label detected in image | NutriFairy shows "Hmm, I couldn't read that label — try a clearer photo!" |
| API key missing | Full-screen message with setup instructions |
| Network error | Retry button with spooky "the ghosts ate the signal" message |
| Unsupported file type | Inline validation message before upload |
