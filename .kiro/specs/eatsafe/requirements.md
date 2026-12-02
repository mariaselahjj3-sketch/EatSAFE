# EatSafe — Requirements

## Overview
EatSafe is a Halloween-themed web app that lets users upload or photograph a packaged food label. The app uses AI vision to read the ingredients, calories, and brand name, then produces a safety score out of 100 and delivers the results through two whimsical characters: NutriFairy and HarmPixie.

## Requirements

### REQ-1: Food Label Input
- **REQ-1.1** The user can upload an image of a packaged food label from their device.
- **REQ-1.2** The user can take a photo directly via their device camera from within the app.
- **REQ-1.3** The app accepts common image formats: JPEG, PNG, WEBP, HEIC.
- **REQ-1.4** A loading/processing animation plays while the image is being analysed.

### REQ-2: AI Label Extraction
- **REQ-2.1** The app sends the image to an AI vision API (Google Gemini) to extract:
  - Brand name
  - Full ingredients list
  - Calorie count per serving
  - Serving size (if present)
- **REQ-2.2** If extraction confidence is low, the app shows a friendly error and asks the user to retake the photo.

### REQ-3: Safety Scoring
- **REQ-3.1** The AI evaluates each ingredient against a known list of harmful additives, artificial colours, preservatives, and high-risk compounds.
- **REQ-3.2** A safety score from 0–100 is calculated based on the number and severity of harmful ingredients relative to total ingredients.
- **REQ-3.3** Score tiers:
  | Tier | Score Range | Label |
  |------|-------------|-------|
  | Safe | 90–100 | ✅ Super Safe! |
  | Moderate | 50–89 | ⚠️ Okay Sometimes |
  | Unsafe | 0–49 | 💀 Danger Zone! |

### REQ-4: Character Responses

#### NutriFairy (kind, glowing fairy)
- **REQ-4.1** For scores 90–100: NutriFairy leads with a glowing celebration — "This is 100% safe and wonderful for your body!"
- **REQ-4.2** For scores 50–89: NutriFairy says the food is okay occasionally but cautions against making it a daily habit, explaining each moderate ingredient simply.
- **REQ-4.3** For scores below 50: NutriFairy follows HarmPixie and explains each harmful ingredient one by one in simple, kid-friendly language.

#### HarmPixie (mischievous spooky pixie)
- **REQ-4.4** For scores 50–89: HarmPixie appears with a playful spooky warning that eating this every day will slowly harm specific organs while the user sleeps.
- **REQ-4.5** For scores below 50: HarmPixie leads with a dramatic, spooky — but not genuinely frightening — warning before NutriFairy takes over.
- **REQ-4.6** HarmPixie does NOT appear for scores 90–100.
- **REQ-4.7** HarmPixie's tone is playful and theatrical, never traumatising. Example: "Muahahaha! This ingredient is plotting against your liver while you dream!"

### REQ-5: Per-Ingredient Organ Impact
- **REQ-5.1** For every harmful ingredient identified, the app displays:
  - Ingredient name
  - Which organ(s) it can affect (e.g. liver, kidneys, heart, gut, brain)
  - A short, fun, plain-English explanation of why
- **REQ-5.2** Icons representing the relevant organ are shown alongside the explanation.

### REQ-6: Halloween Visual Design
- **REQ-6.1** Dark, spooky colour palette: deep purples, blacks, burnt oranges, ghostly greens.
- **REQ-6.2** Halloween decorative elements: bats, pumpkins, cobwebs, stars, moons.
- **REQ-6.3** NutriFairy is rendered as a glowing, pastel-winged fairy character (animated CSS or SVG).
- **REQ-6.4** HarmPixie is rendered as a mischievous purple/green pixie character (animated CSS or SVG).
- **REQ-6.5** The overall atmosphere is fun and kid-friendly, not genuinely scary.
- **REQ-6.6** Fonts are spooky but readable (e.g. a Halloween-style display font for headings, clean sans-serif for body text).

### REQ-7: Disclaimer
- **REQ-7.1** A clearly visible disclaimer reads: "General information only, not medical advice." and appears on every results screen.
- **REQ-7.2** The disclaimer is also shown in the app footer on all pages.

### REQ-8: Licensing
- **REQ-8.1** The project is released under the MIT License.
- **REQ-8.2** A `LICENSE` file is present in the project root.

### REQ-10: Character Voices
- **REQ-10.1** The app uses the browser's built-in Web Speech API (`SpeechSynthesis`) — no external TTS service or API key required.
- **REQ-10.2** When NutriFairy's message panel appears, the app automatically reads her message aloud using a **female voice** with these characteristics:
  - Pitch: **1.4** (higher, lighter)
  - Rate: **0.95** (slightly slower, warm and gentle)
  - Prefers a female-labelled voice from `speechSynthesis.getVoices()`; falls back to any available voice if no female voice is found.
- **REQ-10.3** When HarmPixie's message panel appears, the app automatically reads his message aloud using a **male voice** with these characteristics:
  - Pitch: **0.6** (lower, deeper, spooky)
  - Rate: **0.85** (slower, dramatic)
  - Prefers a male-labelled voice from `speechSynthesis.getVoices()`; falls back to any available voice if no male voice is found.
- **REQ-10.4** A **mute/unmute toggle button** is persistently visible on the results screen (top-right corner). Its icon is 🔊 when sound is on and 🔇 when muted.
- **REQ-10.5** The mute preference is stored in `localStorage` so it persists across page reloads.
- **REQ-10.6** Any ongoing speech is cancelled immediately when the user presses mute or navigates away from the results screen.
- **REQ-10.7** If the browser does not support `SpeechSynthesis`, the voice feature is silently skipped — no error is shown to the user.

### REQ-9: Tech Stack
- **REQ-9.1** Front-end: React (Vite), TypeScript, Tailwind CSS.
- **REQ-9.2** AI Vision + Analysis: Google Gemini API (`gemini-1.5-flash` multimodal model).
- **REQ-9.3** No backend server required; all API calls are made directly from the browser using an environment variable for the API key.
- **REQ-9.4** Deployment-ready as a static site (Vercel / Netlify compatible).
