# EatSafe — Implementation Tasks

## Task 1: Project Scaffold
- [ ] Initialise a Vite + React + TypeScript project inside the workspace root
- [ ] Install dependencies: `tailwindcss`, `@tailwindcss/vite`, `autoprefixer`
- [ ] Configure Tailwind with custom Halloween design tokens (colours, fonts)
- [ ] Add Google Fonts (`Creepster`, `Nunito`) via `index.html`
- [ ] Create `.env.example` with `VITE_GEMINI_API_KEY=`
- [ ] Add `LICENSE` file (MIT)
- [ ] Set up `tsconfig.json` with strict mode

## Task 2: Type Definitions
- [ ] Create `src/types/analysis.ts` defining:
  - `HarmfulIngredient` interface (name, risk_level, organs_affected, reason)
  - `AnalysisResult` interface (brand, calories, serving_size, ingredients, harmful_ingredients, safety_score, nutrifairy_message, harmpixie_message)
  - `ScoreTier` type (`'safe' | 'moderate' | 'unsafe'`)
  - `OrganType` union type for all supported organs

## Task 3: Gemini Service
- [ ] Create `src/services/geminiService.ts`
- [ ] Implement `analyseLabel(imageBase64: string, mimeType: string): Promise<AnalysisResult>`
- [ ] Build the structured prompt string (as defined in the design doc)
- [ ] Call `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`
- [ ] Parse and validate the JSON response; throw descriptive errors on failure
- [ ] Export a `getMimeType(file: File): string` helper

## Task 4: SVG Character Assets
- [ ] Create `src/assets/nutrifairy.svg` — glowing pastel fairy with wings, wand, sparkles
- [ ] Create `src/assets/harmpixie.svg` — mischievous purple/green pixie with pointed ears and a wicked grin
- [ ] Add CSS keyframe animations: NutriFairy floats/pulses gently; HarmPixie bobs and glows eerily

## Task 5: Core UI Components
- [ ] **Footer** (`src/components/Footer.tsx`) — disclaimer text, MIT credit, always visible
- [ ] **OrganIcon** (`src/components/OrganIcon.tsx`) — returns an emoji/SVG icon for each organ type
- [ ] **ScoreMeter** (`src/components/ScoreMeter.tsx`) — animated circular gauge, colour changes by tier, shows score number in centre
- [ ] **IngredientCard** (`src/components/IngredientCard.tsx`) — displays one harmful ingredient with organ icons, risk badge, and plain-English explanation
- [ ] **NutriFairyPanel** (`src/components/NutriFairyPanel.tsx`) — fairy SVG + speech bubble with her message
- [ ] **HarmPixiePanel** (`src/components/HarmPixiePanel.tsx`) — pixie SVG + speech bubble with her message (renders nothing when `harmpixie_message` is null)

## Task 6: Upload Panel
- [ ] Create `src/components/UploadPanel.tsx`
- [ ] Drag-and-drop zone with pumpkin/cauldron illustration
- [ ] "Take Photo" button that opens the device camera (`<input type="file" accept="image/*" capture="environment">`)
- [ ] "Upload from Gallery" button
- [ ] File type validation (JPEG, PNG, WEBP, HEIC only)
- [ ] Preview thumbnail of the selected image before submission
- [ ] "Analyse This!" CTA button that triggers the Gemini call

## Task 7: Analysis Loader
- [ ] Create `src/components/AnalysisLoader.tsx`
- [ ] Full-screen overlay with animated bats/stars
- [ ] Rotating spooky messages: "The fairies are reading your label…", "HarmPixie is sniffing for danger…", etc.

## Task 8: Results Page
- [ ] Create `src/components/ResultsPage.tsx`
- [ ] Show `LabelSummary` (brand, calories, serving size)
- [ ] Render `ScoreMeter` with animated fill on mount
- [ ] Conditional rendering logic:
  - Score 90–100 → NutriFairyPanel only
  - Score 50–89 → NutriFairyPanel then HarmPixiePanel
  - Score 0–49 → HarmPixiePanel first, then NutriFairyPanel
- [ ] Map `harmful_ingredients` → `IngredientCard` list
- [ ] Show `DisclaimerBanner` above the ingredient list
- [ ] "Scan Another Food" button that resets state to the upload screen

## Task 9: Landing Page & App Shell
- [ ] Create `src/components/LandingPage.tsx` — hero section with app name, tagline, and character previews
- [ ] Create `src/App.tsx` — manages top-level state: `'landing' | 'uploading' | 'loading' | 'results' | 'error'`
- [ ] Wire up all page transitions
- [ ] Handle API key missing state with a setup guide card
- [ ] Handle network/parse error state with retry option

## Task 10: Halloween Styling Pass
- [ ] Apply full Halloween theme across all components via Tailwind utility classes and the custom tokens
- [ ] Add CSS animations: floating bats in the background, twinkling stars, glowing text effects
- [ ] Ensure the design is fully responsive (mobile-first: upload via camera on phone)
- [ ] Add smooth page-transition animations between states
- [ ] Verify accessibility: sufficient contrast ratios, focus indicators, aria-labels on interactive elements

## Task 11: Web Speech API Voice Service
- [ ] Create `src/services/voiceService.ts` with the full typed API (`speakAsFairy`, `speakAsPixie`, `stop`, `isMuted`, `setMuted`, `isSupported`)
- [ ] Implement voice selection logic: search `speechSynthesis.getVoices()` for female/male voices by name, with safe fallbacks
- [ ] Set NutriFairy speech params: pitch 1.4, rate 0.95, female voice preference
- [ ] Set HarmPixie speech params: pitch 0.6, rate 0.85, male voice preference
- [ ] Handle the async `onvoiceschanged` event so voices are ready before first use
- [ ] Guard all calls with `isSupported()` check — no errors if browser lacks SpeechSynthesis
- [ ] Wire `speakAsFairy()` into `NutriFairyPanel` — fires 300 ms after mount
- [ ] Wire `speakAsPixie()` into `HarmPixiePanel` — fires after NutriFairy finishes (via `utterance.onend`) when both panels are visible, or 300 ms after mount when HarmPixie is alone
- [ ] Cancel speech in `ScanAgainButton` click handler via `stop()`
- [ ] Create `src/components/MuteToggle.tsx` — fixed position top-right, 🔊/🔇 icon, `aria-label`, reads/writes `localStorage`
- [ ] Persist mute state in `localStorage` key `eatsafe_muted`
- [ ] Add `MuteToggle` to `ResultsPage`
