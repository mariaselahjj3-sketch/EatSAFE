# 🎃 EatSafe

> *Scan your food label. Get a spooky safety score from NutriFairy and HarmPixie!*

EatSafe is a Halloween-themed web app that lets you upload or photograph a packaged food label.
AI reads the ingredients, calories and brand name, then gives you a **safety score out of 100**
delivered through two original characters:

- **🧚 NutriFairy** — a kind, glowing fairy who explains why each ingredient is good or bad in simple words
- **💀 HarmPixie** — a mischievous spooky pixie who gives playful, theatrical warnings about harmful ingredients

Built for the **[Kiroween 2025 Hackathon](https://kiroween-2025.devpost.com/)** · Category: **Costume Contest**

---

## ✨ Features

| Feature | Detail |
|---------|--------|
| 📸 Photo / upload | Take a photo with your camera or upload from gallery |
| 🤖 AI analysis | Google Gemini 1.5 Flash reads ingredients, calories, brand |
| 🎯 Safety score | 0–100 score with animated circular gauge |
| 🧚 NutriFairy voice | Soft, high female voice (Web Speech API) |
| 💀 HarmPixie voice | Deep, low male voice (Web Speech API) |
| 🔊 Mute toggle | Persistent mute preference stored in localStorage |
| 🫀 Organ impact | Shows which organ each harmful ingredient affects |
| 🎃 Halloween UI | Dark purple theme, bats, stars, spooky fonts |
| 📱 Mobile-first | Camera capture works on phone |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Google Gemini API key (free at [aistudio.google.com](https://aistudio.google.com))

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/eatsafe.git
cd eatsafe
npm install
```

### Environment setup

```bash
cp .env.example .env
# Edit .env and add your key:
# VITE_GEMINI_API_KEY=your_key_here
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for production

```bash
npm run build
npm run preview
```

---

## 🏆 Score Tiers

| Score | Tier | Characters |
|-------|------|------------|
| 90–100 | ✅ Super Safe! | NutriFairy only |
| 50–89 | ⚠️ Okay Sometimes | Both — NutriFairy first, then HarmPixie |
| 0–49 | 💀 Danger Zone! | HarmPixie leads, NutriFairy explains |

---

## 🛠 Tech Stack

- **React 18** + **TypeScript** + **Vite 5**
- **Tailwind CSS 3** with custom Halloween design tokens
- **Google Gemini API** (`gemini-1.5-flash`) — multimodal vision + text
- **Web Speech API** — browser built-in TTS, no external service needed

---

## ⚠️ Disclaimer

General information only — not medical advice. Always consult a healthcare professional for dietary guidance.

---

## 📄 License

MIT © 2026 EatSafe Contributors
