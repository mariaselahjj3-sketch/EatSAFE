# How Kiro Was Used to Build EatSafe

## Overview

EatSafe was built entirely inside Kiro IDE using a combination of **spec-driven development**,
**steering docs**, **agent hooks**, and **vibe coding** in chat.

---

## Spec-Driven Development

The entire project was designed using Kiro's Spec workflow before a single line of code was written.
Three spec files live in `.kiro/specs/eatsafe/`:

- **`requirements.md`** — 11 requirement groups covering label input, AI extraction, scoring,
  character rules, organ impact, Halloween design, voice, and licensing.
- **`design.md`** — Full architecture diagram, Gemini prompt design, component tree, data flow,
  Tailwind design tokens, voice service API shape (including speech timing and voice selection logic),
  and error state handling.
- **`tasks.md`** — 11 implementation tasks with granular checklists, used to track progress
  and guide Kiro through each build phase.

The spec-driven approach forced clear thinking about character rules (who speaks first, when HarmPixie
is silent, how voices chain via `utterance.onend`) before any code existed. This prevented
logic errors that would have been painful to fix later.

## Steering Docs

`.kiro/steering/eatsafe-standards.md` is an always-active steering file that injects project
conventions into every Kiro interaction:

- Custom Tailwind token names so Kiro never uses hardcoded hex values
- Character tone rules (NutriFairy is never scary; HarmPixie is theatrical not traumatising)
- Voice service usage patterns (`isSupported()`, `isMuted()` guards)
- The disclaimer requirement so it never gets dropped from a component

This made every code generation consistent with the design without having to repeat instructions.

## Agent Hooks

`.kiro/hooks/lint-on-save.json` runs `tsc && vite build` after every `.ts` / `.tsx` save,
surfacing type errors immediately in the Kiro chat. This caught the missing `vite-env.d.ts`
reference within seconds of the first build attempt.

## Vibe Coding

The two SVG character illustrations (NutriFairy and HarmPixie) were designed conversationally
in Kiro chat. Reference images were attached directly to the chat message. Kiro translated the
3D pixie references (droopy bell hat, iridescent wings, gnarled staff, pointed ears, wicked grin)
into a full SVG with layered gradients, filters, and spooky Halloween recolouring — all in one
turn, without any manual SVG editing.

The voice feature requirements were also gathered conversationally: the user specified Web Speech
API only, female voice for NutriFairy, male voice for HarmPixie, and a mute toggle. Kiro
immediately updated all three spec files and then implemented `voiceService.ts` with the correct
pitch/rate values, async voice loading, localStorage persistence, and the `utterance.onend`
chaining so the two characters never speak over each other.

## Most Impressive Code Generation

The `geminiService.ts` prompt engineering was the most complex single generation. The structured
prompt needed to:
1. Return strictly valid JSON (no markdown fences)
2. Encode all three scoring tier rules into the message generation logic
3. Ensure `harmpixie_message` is always null for safe foods
4. Use only the allowed organ type values
5. Keep all language kid-friendly for ages 8+
6. Handle the unreadable label case via a sentinel value (`safety_score: -1`)

Kiro generated the full prompt, the fetch call, the JSON fence-stripping, error classification
(`MISSING_API_KEY`, `UNREADABLE_LABEL`, `PARSE_ERROR`), and score clamping in a single pass.

---

*Built with Kiro for Kiroween 2025 🎃*
