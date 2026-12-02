---
inclusion: always
---

# EatSafe — Project Standards & Steering

## Project Purpose
EatSafe is a Halloween-themed food label safety scanner built for the Kiroween 2025 hackathon.
It uses Google Gemini vision AI to read food labels and two original characters — NutriFairy and
HarmPixie — to deliver safety scores in a fun, kid-friendly way.

## Tech Stack
- React 18 + TypeScript (strict mode)
- Vite 5
- Tailwind CSS 3 with custom Halloween design tokens
- Google Gemini API (`gemini-1.5-flash`) — multimodal, called directly from the browser
- Web Speech API — no external TTS service

## Code Conventions
- All files in `src/` use `.tsx` for React components, `.ts` for services and types
- Component files are PascalCase; service and type files are camelCase
- No default exports from `src/types/` — only named exports
- All Tailwind class strings should use the custom tokens defined in `tailwind.config.ts`:
  `bg-haunted`, `text-fairy`, `text-pixie`, `text-pumpkin`, `text-ghost`, `text-safe-green`,
  `text-warn-amber`, `text-danger-red`
- Font classes: `font-spooky` for headings (Creepster), `font-body` for all other text (Nunito)
- Animations: prefer the custom Tailwind animation classes (`animate-float`, `animate-bob`,
  `animate-glow`, `animate-evil-glow`, `animate-twinkle`, `animate-bat-fly`, `animate-fade-in-up`)

## Character Rules (must be followed in all AI-generated messages)
- **NutriFairy**: always kind, warm, encouraging. Never scary. Uses ✨ and 🌸 emojis.
- **HarmPixie**: playful and theatrical. Spooky but NOT genuinely frightening. Uses 💀, 🦇, 👻 emojis.
- Score 90–100 → NutriFairy only. HarmPixie does NOT appear.
- Score 50–89 → NutriFairy speaks first, then HarmPixie.
- Score 0–49 → HarmPixie leads, NutriFairy follows ingredient by ingredient.

## Voice (Web Speech API)
- NutriFairy: pitch 1.4, rate 0.95, female voice preference
- HarmPixie:  pitch 0.6, rate 0.85, male voice preference
- Always guard calls with `isSupported()` from `voiceService.ts`
- Always respect the mute state via `isMuted()` before speaking

## API Key
- Gemini API key is stored in `.env` as `VITE_GEMINI_API_KEY`
- Never hardcode API keys; always use `import.meta.env.VITE_GEMINI_API_KEY`

## Disclaimer
Every results screen must include: "General information only — not medical advice."
The Footer component handles the persistent disclaimer on all pages.

## Accessibility
- All interactive elements must have `aria-label` attributes
- Maintain sufficient colour contrast against the dark `#0d0117` background
- Focus rings use the `#c084fc` fairy colour
